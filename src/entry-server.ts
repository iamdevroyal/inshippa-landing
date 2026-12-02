import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import App from './App.vue'
import { createAppRouter } from './router'
import { renderSeoHeadHtml, resolveRouteSeo } from './seo/head'

export { publicRoutes } from './router/routes'
export { SEO_SITE_CONFIG } from './seo/config'

export async function renderRoute(url: string) {
  const app = createSSRApp(App)
  const router = createAppRouter(true)
  app.use(router)

  await router.push(url)
  await router.isReady()

  const ctx: Record<string, unknown> = {}
  const appHtml = await renderToString(app, ctx)
  const current = router.currentRoute.value
  const seo = resolveRouteSeo(current.path, current.meta.seo)
  const headHtml = renderSeoHeadHtml(seo)

  return {
    appHtml,
    headHtml,
    seo,
  }
}
