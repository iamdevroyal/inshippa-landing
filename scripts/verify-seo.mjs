import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '..')
const distDir = path.join(rootDir, 'dist')

const errors = []
const warnings = []

function fail(message) {
  errors.push(message)
}

function warn(message) {
  warnings.push(message)
}

function stripTags(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function getMatches(html, regex) {
  return Array.from(html.matchAll(regex))
}

function getMetaContent(tag) {
  const match = tag.match(/content=["']([^"']*)["']/i)
  return match ? match[1].trim() : ''
}

function getLinkHref(tag) {
  const match = tag.match(/href=["']([^"']*)["']/i)
  return match ? match[1].trim() : ''
}

function routeToDistFile(routePath) {
  if (routePath === '/') {
    return path.join(distDir, 'index.html')
  }
  const clean = routePath.replace(/^\/+|\/+$/g, '')
  return path.join(distDir, clean, 'index.html')
}

function loadExpectedRoutesAndOrigin() {
  const configText = fs.readFileSync(path.join(rootDir, 'src', 'seo', 'config.ts'), 'utf-8')
  const originMatch = configText.match(/origin:\s*['"]([^'"]+)['"]/)
  if (!originMatch) {
    throw new Error('Could not parse SEO_SITE_CONFIG.origin from src/seo/config.ts')
  }

  const routesText = fs.readFileSync(path.join(rootDir, 'src', 'router', 'routes.ts'), 'utf-8')
  const publicBlockMatch = routesText.match(
    /export const publicRoutes[\s\S]*?=([\s\S]*?)export const routes/,
  )
  if (!publicBlockMatch) {
    throw new Error('Could not locate publicRoutes in src/router/routes.ts')
  }

  const block = publicBlockMatch[1]
  const pathMatches = Array.from(block.matchAll(/^ {4}path:\s*['"]([^'"]+)['"]/gm))
  const routes = pathMatches.map((m, idx) => {
    const start = m.index ?? 0
    const end = idx + 1 < pathMatches.length ? (pathMatches[idx + 1].index ?? block.length) : block.length
    const chunk = block.slice(start, end)
    return {
      path: m[1],
      meta: {
        seo: {
          noindex: /\bnoindex:\s*true\b/.test(chunk),
          omitFromSitemap: /\bomitFromSitemap:\s*true\b/.test(chunk),
        },
      },
    }
  })

  return {
    publicRoutes: routes,
    expectedOrigin: originMatch[1].replace(/\/+$/, ''),
  }
}

async function run() {
  if (!fs.existsSync(distDir)) {
    fail('Missing dist/ build directory. Run npm run build first.')
    reportAndExit()
  }

  const { publicRoutes, expectedOrigin } = loadExpectedRoutesAndOrigin()
  if (publicRoutes.length === 0) {
    fail('Parsed 0 public routes from src/router/routes.ts')
    reportAndExit()
  }

  // 1. Verify required static discovery & edge config outputs in dist/
  const requiredFiles = [
    'robots.txt',
    'sitemap.xml',
    'llms.txt',
    '404.html',
    '_headers',
    '_redirects',
    'favicon/inshippa-icon.svg',
    'images/og-inshippa.png',
  ]

  for (const rel of requiredFiles) {
    const abs = path.join(distDir, rel)
    if (!fs.existsSync(abs) || fs.statSync(abs).size === 0) {
      fail(`Missing or empty required build artifact: dist/${rel}`)
    }
  }

  // 2. Validate every public route prerendered HTML without executing JavaScript
  const seenCanonicals = new Map()
  const indexableCanonicals = new Set()

  for (const route of publicRoutes) {
    const filePath = routeToDistFile(route.path)
    if (!fs.existsSync(filePath)) {
      fail(`Missing prerendered HTML for route ${route.path}: expected ${path.relative(rootDir, filePath)}`)
      continue
    }

    const html = fs.readFileSync(filePath, 'utf-8')
    const relFile = path.relative(rootDir, filePath)

    if (html.includes('<!--app-html-->') || html.includes('<!--app-head-start-->')) {
      fail(`${relFile} still contains unreplaced SSR template markers`)
    }

    // <html lang="...">
    if (!/<html[^>]+lang=["']en["']/i.test(html)) {
      fail(`${relFile} is missing <html lang="en">`)
    }

    // Single <title>
    const titles = getMatches(html, /<title>([\s\S]*?)<\/title>/gi)
    if (titles.length !== 1 || !titles[0][1].trim()) {
      fail(`${relFile} must have exactly one non-empty <title> (found ${titles.length})`)
    }

    // Single meta[name="description"]
    const descriptions = getMatches(html, /<meta\s+[^>]*name=["']description["'][^>]*>/gi)
    if (descriptions.length !== 1 || !getMetaContent(descriptions[0][0])) {
      fail(`${relFile} must have exactly one non-empty meta[name="description"] (found ${descriptions.length})`)
    }

    // Single canonical link
    const canonicals = getMatches(html, /<link\s+[^>]*rel=["']canonical["'][^>]*>/gi)
    if (canonicals.length !== 1) {
      fail(`${relFile} must have exactly one <link rel="canonical"> (found ${canonicals.length})`)
    } else {
      const href = getLinkHref(canonicals[0][0])
      const expectedCanonical = route.path === '/' ? `${expectedOrigin}/` : `${expectedOrigin}${route.path}`
      if (href !== expectedCanonical) {
        fail(`${relFile} canonical mismatch: expected "${expectedCanonical}", got "${href}"`)
      }
      if (seenCanonicals.has(href)) {
        fail(`Duplicate canonical URL "${href}" across ${seenCanonicals.get(href)} and ${relFile}`)
      }
      seenCanonicals.set(href, relFile)
      if (!route.meta?.seo?.noindex) {
        indexableCanonicals.add(href)
      }
    }

    // Robots directive check
    const robotsTags = getMatches(html, /<meta\s+[^>]*name=["']robots["'][^>]*>/gi)
    if (robotsTags.length !== 1) {
      fail(`${relFile} must have exactly one meta[name="robots"] (found ${robotsTags.length})`)
    } else {
      const robotsContent = getMetaContent(robotsTags[0][0]).toLowerCase()
      const expectsNoindex = Boolean(route.meta?.seo?.noindex)
      if (!expectsNoindex && robotsContent.includes('noindex')) {
        fail(`${relFile} is accidentally marked noindex ("${robotsContent}")`)
      }
      if (expectsNoindex && !robotsContent.includes('noindex')) {
        fail(`${relFile} is configured noindex but rendered "${robotsContent}"`)
      }
    }

    // Open Graph & Twitter tags
    for (const ogProp of ['og:title', 'og:description', 'og:url', 'og:image', 'og:type', 'og:site_name']) {
      const matches = getMatches(html, new RegExp(`<meta\\s+[^>]*property=["']${ogProp}["'][^>]*>`, 'gi'))
      if (matches.length !== 1 || !getMetaContent(matches[0][0])) {
        fail(`${relFile} must include non-empty ${ogProp}`)
      }
    }
    for (const twName of ['twitter:card', 'twitter:title', 'twitter:description', 'twitter:image']) {
      const matches = getMatches(html, new RegExp(`<meta\\s+[^>]*name=["']${twName}["'][^>]*>`, 'gi'))
      if (matches.length !== 1 || !getMetaContent(matches[0][0])) {
        fail(`${relFile} must include non-empty ${twName}`)
      }
    }

    // JSON-LD structured data validation
    const jsonLdScripts = getMatches(
      html,
      /<script\s+[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi,
    )
    if (!route.meta?.seo?.noindex && jsonLdScripts.length === 0) {
      fail(`${relFile} is missing JSON-LD structured data`)
    } else {
      for (const scriptMatch of jsonLdScripts) {
        try {
          JSON.parse(scriptMatch[1])
        } catch (err) {
          fail(`${relFile} contains invalid JSON-LD: ${err instanceof Error ? err.message : String(err)}`)
        }
      }
    }

    // Semantic HTML and non-JS content presence
    const mainMatch = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)
    if (!mainMatch) {
      fail(`${relFile} is missing a <main> landmark in prerendered HTML`)
    } else {
      const textLen = stripTags(mainMatch[1]).length
      if (textLen < 120) {
        fail(`${relFile} <main> text is too short before JS (${textLen} chars)`)
      }
    }

    const h1Matches = getMatches(html, /<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)
    if (h1Matches.length !== 1 || !stripTags(h1Matches[0][1])) {
      fail(`${relFile} must render exactly one non-empty <h1> before JS (found ${h1Matches.length})`)
    }
  }

  // 3. Validate dist/404.html is noindex, nofollow and contains branded UI
  const notFoundPath = path.join(distDir, '404.html')
  if (fs.existsSync(notFoundPath)) {
    const html404 = fs.readFileSync(notFoundPath, 'utf-8')
    const robots404 = getMatches(html404, /<meta\s+[^>]*name=["']robots["'][^>]*>/gi)
    const content404 = robots404.length ? getMetaContent(robots404[0][0]).toLowerCase() : ''
    if (!content404.includes('noindex') || !content404.includes('nofollow')) {
      fail(`dist/404.html must include meta robots="noindex, nofollow" (found "${content404}")`)
    }
    const h1404 = getMatches(html404, /<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)
    if (h1404.length !== 1) {
      fail(`dist/404.html must render exactly one <h1> (found ${h1404.length})`)
    }
  }

  // 4. Validate dist/sitemap.xml
  const sitemapPath = path.join(distDir, 'sitemap.xml')
  if (fs.existsSync(sitemapPath)) {
    const sitemap = fs.readFileSync(sitemapPath, 'utf-8')
    const locs = getMatches(sitemap, /<loc>([^<]+)<\/loc>/gi).map((m) => m[1].trim())
    if (locs.length !== indexableCanonicals.size) {
      fail(`dist/sitemap.xml URL count (${locs.length}) does not match indexable routes (${indexableCanonicals.size})`)
    }
    const seenLocs = new Set()
    for (const loc of locs) {
      if (!loc.startsWith(`${expectedOrigin}/`)) {
        fail(`dist/sitemap.xml contains non-canonical URL origin: ${loc}`)
      }
      if (loc !== `${expectedOrigin}/` && loc.endsWith('/')) {
        fail(`dist/sitemap.xml contains trailing slash on non-root URL: ${loc}`)
      }
      if (!indexableCanonicals.has(loc)) {
        fail(`dist/sitemap.xml contains URL not present in indexable route registry: ${loc}`)
      }
      if (seenLocs.has(loc)) {
        fail(`dist/sitemap.xml contains duplicate <loc>: ${loc}`)
      }
      seenLocs.add(loc)
    }
  }

  // 5. Validate dist/robots.txt
  const robotsPath = path.join(distDir, 'robots.txt')
  if (fs.existsSync(robotsPath)) {
    const robots = fs.readFileSync(robotsPath, 'utf-8')
    if (!robots.includes(`Sitemap: ${expectedOrigin}/sitemap.xml`)) {
      fail(`dist/robots.txt must declare Sitemap: ${expectedOrigin}/sitemap.xml`)
    }
    if (/^\s*Disallow:\s*\/\s*$/m.test(robots)) {
      fail('dist/robots.txt must not block "/" in production artifact')
    }
  }

  // 6. Validate Cloudflare preview noindex protection across Workers & Pages configs
  const wranglerPath = path.join(rootDir, 'wrangler.jsonc')
  const edgeHandlerPath = path.join(rootDir, 'edge', 'seoEdgeHandler.ts')
  const workerPath = path.join(rootDir, 'worker', 'index.ts')
  const pagesMiddlewarePath = path.join(rootDir, 'functions', '_middleware.ts')
  if (!fs.existsSync(wranglerPath)) {
    fail('Missing wrangler.jsonc for Cloudflare Workers Static Assets deployment')
  } else {
    const wranglerText = fs.readFileSync(wranglerPath, 'utf-8')
    if (!wranglerText.includes('"404-page"')) {
      warn('wrangler.jsonc should set assets.not_found_handling to "404-page"')
    }
    if (!wranglerText.includes('"drop-trailing-slash"')) {
      warn('wrangler.jsonc should set assets.html_handling to "drop-trailing-slash"')
    }
  }

  if (!fs.existsSync(edgeHandlerPath)) {
    fail('Missing edge/seoEdgeHandler.ts for shared Cloudflare canonical redirects & preview noindex headers')
  } else {
    const edgeText = fs.readFileSync(edgeHandlerPath, 'utf-8')
    if (!edgeText.includes('X-Robots-Tag') || !edgeText.includes('noindex, nofollow')) {
      fail('edge/seoEdgeHandler.ts must apply X-Robots-Tag: noindex, nofollow on non-production preview hosts')
    }
    if (!edgeText.includes('/robots.txt')) {
      fail('edge/seoEdgeHandler.ts must serve Disallow: / robots.txt on non-production preview hosts')
    }
  }

  if (!fs.existsSync(workerPath)) {
    fail('Missing worker/index.ts entry point')
  }
  if (!fs.existsSync(pagesMiddlewarePath)) {
    fail('Missing functions/_middleware.ts for Cloudflare Pages preview noindex & canonical redirects')
  }

  reportAndExit(publicRoutes.length)
}

function reportAndExit(routeCount = 0) {
  for (const warning of warnings) {
    console.warn(`WARN: ${warning}`)
  }

  if (errors.length > 0) {
    console.error('\nSEO verification failed with errors:')
    for (const err of errors) {
      console.error(`  - ${err}`)
    }
    process.exit(1)
  }

  console.log(
    `SEO verification passed: ${routeCount} public routes + 404.html, sitemap.xml, robots.txt, llms.txt, _headers, _redirects, and Cloudflare Worker guards verified.`,
  )
}

run()
