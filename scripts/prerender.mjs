import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '..')
const distDir = path.join(rootDir, 'dist')
const ssrDir = path.join(rootDir, 'dist-ssr')

const templatePath = path.join(distDir, 'index.html')
const template = fs.readFileSync(templatePath, 'utf-8')

const entryUrl = pathToFileURL(path.join(ssrDir, 'entry-server.js')).href
const { renderRoute, publicRoutes, SEO_SITE_CONFIG } = await import(entryUrl)

function routeToOutputFile(routePath) {
  if (routePath === '/') {
    return path.join(distDir, 'index.html')
  }
  const clean = routePath.replace(/^\/+|\/+$/g, '')
  return path.join(distDir, clean, 'index.html')
}

function injectHtml(baseTemplate, headHtml, appHtml) {
  return baseTemplate
    .replace(/<!--app-head-start-->[\s\S]*?<!--app-head-end-->/, headHtml)
    .replace('<!--app-html-->', appHtml)
}

async function run() {
  const today = new Date().toISOString().slice(0, 10)
  const sitemapEntries = []

  for (const route of publicRoutes) {
    const { appHtml, headHtml, seo } = await renderRoute(route.path)
    const html = injectHtml(template, headHtml, appHtml)
    const outFile = routeToOutputFile(route.path)

    fs.mkdirSync(path.dirname(outFile), { recursive: true })
    fs.writeFileSync(outFile, html, 'utf-8')
    console.log(`Prerendered: ${route.path} -> ${path.relative(rootDir, outFile)}`)

    const meta = route.meta?.seo
    if (!meta?.noindex && !meta?.omitFromSitemap) {
      sitemapEntries.push({
        loc: seo.canonicalUrl,
        lastmod: today,
        changefreq: meta?.changefreq || 'monthly',
        priority: meta?.priority || '0.7',
      })
    }
  }

  // Prerender genuine 404.html (served with HTTP 404 via wrangler not_found_handling: 404-page)
  const notFound = await renderRoute('/__404__')
  const notFoundHtml = injectHtml(template, notFound.headHtml, notFound.appHtml)
  fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml, 'utf-8')
  console.log('Prerendered: /404.html')

  // Generate sitemap.xml from canonical route registry
  const sitemapXml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...sitemapEntries.map(
      (entry) => `  <url>
    <loc>${entry.loc}</loc>
    <lastmod>${entry.lastmod}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`,
    ),
    '</urlset>',
    '',
  ].join('\n')
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf-8')
  console.log(`Generated: dist/sitemap.xml (${sitemapEntries.length} URLs)`)

  // Generate robots.txt
  const robotsTxt = [
    'User-agent: *',
    'Allow: /',
    '',
    `Sitemap: ${SEO_SITE_CONFIG.origin}/sitemap.xml`,
    '',
  ].join('\n')
  fs.writeFileSync(path.join(distDir, 'robots.txt'), robotsTxt, 'utf-8')
  console.log('Generated: dist/robots.txt')

  // Generate llms.txt (grounded in approved product facts only)
  const llmsTxt = [
    '# Inshippa',
    '',
    '> Your Gateway to Global Trade. Inshippa is a global trade payments and coordination platform connecting supplier relationships, multi-supplier sourcing (Deal Arena), trade records and eligible cross-border payment workflows for Personal and Business buyers.',
    '',
    '## Core Platform Capabilities',
    '- **Inshippa Orbit** (/orbit): AI-powered trade intelligence and automation ecosystem uniting Document, Sourcing, Risk & Compliance, Payment, Logistics & Fulfilment, Trade Concierge and Trade Analytics capabilities over shared workspace trade context (distinguishing active workflow design from planned provider-gated integrations).',
    '- **Supplier Network** (/platform/supplier-network): Invite existing trading partners privately or browse opt-in public supplier listings. Public listing, verification and payment eligibility are separate statuses.',
    '- **Deal Arena** (/platform/deal-arena): Multi-supplier sourcing within one parent project. Each supplier participates in an isolated private lane; buyers compare offers and award full or split orders into separate supplier-specific order and payment records.',
    '- **Inshippa Pay** (/platform/payments): Coordinate eligible cross-border payment workflows linked to supplier orders. Availability depends on corridor, customer, purpose, compliance checks and provider support.',
    '- **Trade Management** (/platform/trade-management): Organise quotations, purchase orders, invoices, documents, payment updates and fulfilment tracking.',
    '',
    '## Account Types',
    '- **Personal** (/solutions/personal): Individual buyers discovering suppliers or engaging known suppliers for international purchases.',
    '- **Business** (/solutions/business): Commercial teams using Business KYB, Supplier Network, Deal Arena, approvals and reporting.',
    '',
    '## Public Pages',
    ...sitemapEntries.map((e) => `- ${e.loc}`),
    '',
  ].join('\n')
  fs.writeFileSync(path.join(distDir, 'llms.txt'), llmsTxt, 'utf-8')
  console.log('Generated: dist/llms.txt')

  // Clean temporary SSR bundle
  fs.rmSync(ssrDir, { recursive: true, force: true })
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})
