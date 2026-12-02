import { SEO_SITE_CONFIG } from './config'
import type { ResolvedSeoData, RouteSeoMeta } from './types'

export function normalizeCanonicalPath(path: string): string {
  if (!path || path === '/') return '/'
  const stripped = path.split('#')[0]!.split('?')[0]!.replace(/\/+$/, '')
  return stripped || '/'
}

export function buildCanonicalUrl(path: string): string {
  const normalized = normalizeCanonicalPath(path)
  return normalized === '/' ? `${SEO_SITE_CONFIG.origin}/` : `${SEO_SITE_CONFIG.origin}${normalized}`
}

export function resolveRouteSeo(path: string, meta?: RouteSeoMeta): ResolvedSeoData {
  const title = meta?.title || SEO_SITE_CONFIG.defaultTitle
  const description = meta?.description || SEO_SITE_CONFIG.defaultDescription
  const canonicalUrl = buildCanonicalUrl(path)
  const robots = meta?.noindex ? 'noindex, nofollow' : meta?.robots || 'index, follow'
  const ogType = meta?.ogType || 'website'
  const ogImagePath = meta?.ogImage || SEO_SITE_CONFIG.defaultOgImage
  const ogImageUrl = ogImagePath.startsWith('http')
    ? ogImagePath
    : `${SEO_SITE_CONFIG.origin}${ogImagePath}`
  const locale = meta?.locale || SEO_SITE_CONFIG.defaultLocale

  const structuredData: Record<string, unknown>[] = []

  // Organization & WebSite schema on homepage
  if (normalizeCanonicalPath(path) === '/') {
    structuredData.push({
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: SEO_SITE_CONFIG.siteName,
      url: `${SEO_SITE_CONFIG.origin}/`,
      logo: `${SEO_SITE_CONFIG.origin}/assets/inshippa-icon.svg`,
      description: SEO_SITE_CONFIG.defaultDescription,
    })
    structuredData.push({
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: SEO_SITE_CONFIG.siteName,
      url: `${SEO_SITE_CONFIG.origin}/`,
    })
  }

  // Page-level WebPage schema
  if (!meta?.noindex) {
    structuredData.push({
      '@context': 'https://schema.org',
      '@type': meta?.schemaType || 'WebPage',
      name: title,
      description,
      url: canonicalUrl,
      isPartOf: {
        '@type': 'WebSite',
        name: SEO_SITE_CONFIG.siteName,
        url: `${SEO_SITE_CONFIG.origin}/`,
      },
    })
  }

  // BreadcrumbList schema
  if (meta?.breadcrumbs && meta.breadcrumbs.length > 0) {
    structuredData.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: meta.breadcrumbs.map((crumb, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: crumb.name,
        item: buildCanonicalUrl(crumb.path),
      })),
    })
  }

  // FAQPage schema where structured FAQs exist
  if (meta?.faqs && meta.faqs.length > 0) {
    structuredData.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: meta.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    })
  }

  return {
    title,
    description,
    canonicalUrl,
    robots,
    ogType,
    ogImageUrl,
    locale,
    structuredData,
  }
}

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

function escapeJsonLd(obj: Record<string, unknown>): string {
  return JSON.stringify(obj).replace(/</g, '\\u003c')
}

export function renderSeoHeadHtml(seo: ResolvedSeoData): string {
  const lines = [
    `<title>${escapeHtmlAttr(seo.title)}</title>`,
    `<meta name="description" content="${escapeHtmlAttr(seo.description)}" />`,
    `<meta name="robots" content="${escapeHtmlAttr(seo.robots)}" />`,
    `<link rel="canonical" href="${escapeHtmlAttr(seo.canonicalUrl)}" />`,
    `<meta property="og:site_name" content="${escapeHtmlAttr(SEO_SITE_CONFIG.siteName)}" />`,
    `<meta property="og:type" content="${escapeHtmlAttr(seo.ogType)}" />`,
    `<meta property="og:locale" content="${escapeHtmlAttr(seo.locale)}" />`,
    `<meta property="og:title" content="${escapeHtmlAttr(seo.title)}" />`,
    `<meta property="og:description" content="${escapeHtmlAttr(seo.description)}" />`,
    `<meta property="og:url" content="${escapeHtmlAttr(seo.canonicalUrl)}" />`,
    `<meta property="og:image" content="${escapeHtmlAttr(seo.ogImageUrl)}" />`,
    `<meta name="twitter:card" content="${SEO_SITE_CONFIG.twitterCard}" />`,
    `<meta name="twitter:title" content="${escapeHtmlAttr(seo.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtmlAttr(seo.description)}" />`,
    `<meta name="twitter:image" content="${escapeHtmlAttr(seo.ogImageUrl)}" />`,
  ]

  for (const schema of seo.structuredData) {
    lines.push(`<script type="application/ld+json" data-inshippa-seo="true">${escapeJsonLd(schema)}</script>`)
  }

  return lines.join('\n  ')
}

function upsertMeta(selector: string, attrs: Record<string, string>) {
  let el = document.head.querySelector(selector) as HTMLMetaElement | null
  if (!el) {
    el = document.createElement('meta')
    for (const [k, v] of Object.entries(attrs)) {
      if (k !== 'content') el.setAttribute(k, v)
    }
    document.head.appendChild(el)
  }
  el.setAttribute('content', attrs.content ?? '')
}

function upsertCanonical(href: string) {
  let el = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', 'canonical')
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

export function applySeoToDom(seo: ResolvedSeoData): void {
  if (typeof document === 'undefined') return

  document.title = seo.title
  upsertMeta('meta[name="description"]', { name: 'description', content: seo.description })
  upsertMeta('meta[name="robots"]', { name: 'robots', content: seo.robots })
  upsertCanonical(seo.canonicalUrl)

  upsertMeta('meta[property="og:site_name"]', { property: 'og:site_name', content: SEO_SITE_CONFIG.siteName })
  upsertMeta('meta[property="og:type"]', { property: 'og:type', content: seo.ogType })
  upsertMeta('meta[property="og:locale"]', { property: 'og:locale', content: seo.locale })
  upsertMeta('meta[property="og:title"]', { property: 'og:title', content: seo.title })
  upsertMeta('meta[property="og:description"]', { property: 'og:description', content: seo.description })
  upsertMeta('meta[property="og:url"]', { property: 'og:url', content: seo.canonicalUrl })
  upsertMeta('meta[property="og:image"]', { property: 'og:image', content: seo.ogImageUrl })

  upsertMeta('meta[name="twitter:card"]', { name: 'twitter:card', content: SEO_SITE_CONFIG.twitterCard })
  upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: seo.title })
  upsertMeta('meta[name="twitter:description"]', { name: 'twitter:description', content: seo.description })
  upsertMeta('meta[name="twitter:image"]', { name: 'twitter:image', content: seo.ogImageUrl })

  // Replace JSON-LD scripts cleanly without leaving stale route schema
  document.head.querySelectorAll('script[data-inshippa-seo="true"]').forEach((node) => node.remove())
  for (const schema of seo.structuredData) {
    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.setAttribute('data-inshippa-seo', 'true')
    script.textContent = JSON.stringify(schema)
    document.head.appendChild(script)
  }
}
