interface AssetsBinding {
  fetch(input: RequestInfo | URL, init?: RequestInit): Promise<Response>
}

interface Env {
  ASSETS: AssetsBinding
  PRODUCTION_HOSTNAME?: string
}

const DEFAULT_PRODUCTION_HOST = 'inshippa.com'

const SECURITY_HEADERS: Record<string, string> = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
}

function isProductionHost(hostname: string, env: Env): boolean {
  const prodHost = (env.PRODUCTION_HOSTNAME || DEFAULT_PRODUCTION_HOST).toLowerCase()
  return hostname.toLowerCase() === prodHost
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url)
    const prodHost = (env.PRODUCTION_HOSTNAME || DEFAULT_PRODUCTION_HOST).toLowerCase()
    const host = url.hostname.toLowerCase()

    // 1. Canonicalise www -> apex and http -> https in a single 301 hop
    if (host === `www.${prodHost}` || (host === prodHost && url.protocol === 'http:')) {
      const target = new URL(request.url)
      target.protocol = 'https:'
      target.hostname = prodHost
      return Response.redirect(target.toString(), 301)
    }

    const isProd = isProductionHost(host, env)

    // 2. Protect preview / *.workers.dev deployments from search engine indexing
    if (!isProd && url.pathname === '/robots.txt') {
      return new Response('User-agent: *\nDisallow: /\n', {
        status: 200,
        headers: {
          'Content-Type': 'text/plain; charset=utf-8',
          'Cache-Control': 'no-store',
          'X-Robots-Tag': 'noindex, nofollow',
          ...SECURITY_HEADERS,
        },
      })
    }

    // 3. Serve static asset (prerendered HTML, 404.html, sitemap, robots, llms.txt)
    const assetResponse = await env.ASSETS.fetch(request)
    const headers = new Headers(assetResponse.headers)

    for (const [key, value] of Object.entries(SECURITY_HEADERS)) {
      headers.set(key, value)
    }

    const contentType = headers.get('Content-Type') || ''
    if (contentType.includes('text/html')) {
      headers.set('Cache-Control', 'public, max-age=0, must-revalidate')
    } else if (
      url.pathname === '/sitemap.xml' ||
      url.pathname === '/robots.txt' ||
      url.pathname === '/llms.txt'
    ) {
      headers.set('Cache-Control', 'public, max-age=3600, must-revalidate')
    }

    if (!isProd) {
      headers.set('X-Robots-Tag', 'noindex, nofollow')
    } else if (assetResponse.status !== 404) {
      headers.delete('X-Robots-Tag')
    }

    return new Response(assetResponse.body, {
      status: assetResponse.status,
      statusText: assetResponse.statusText,
      headers,
    })
  },
}
