export interface BreadcrumbItem {
  name: string
  path: string
}

export interface FaqSchemaItem {
  question: string
  answer: string
}

export interface RouteSeoMeta {
  title: string
  description: string
  robots?: string
  ogType?: 'website' | 'article'
  ogImage?: string
  locale?: string
  schemaType?: 'WebPage' | 'AboutPage' | 'ContactPage' | 'CollectionPage' | 'FAQPage'
  breadcrumbs?: BreadcrumbItem[]
  faqs?: FaqSchemaItem[]
  noindex?: boolean
  omitFromSitemap?: boolean
  priority?: string
  changefreq?: 'weekly' | 'monthly' | 'yearly'
}

export interface ResolvedSeoData {
  title: string
  description: string
  canonicalUrl: string
  robots: string
  ogType: 'website' | 'article'
  ogImageUrl: string
  locale: string
  structuredData: Record<string, unknown>[]
}
