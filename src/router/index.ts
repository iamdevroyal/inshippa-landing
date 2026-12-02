import { createMemoryHistory, createRouter as _createRouter, createWebHistory } from 'vue-router'
import { routes } from './routes'
import { applySeoToDom, resolveRouteSeo } from '@/seo/head'

export function createAppRouter(isServer = false) {
  const router = _createRouter({
    history: isServer ? createMemoryHistory() : createWebHistory(),
    routes,
    scrollBehavior(to, _from, savedPosition) {
      if (savedPosition) return savedPosition
      if (to.hash) {
        return { el: to.hash, behavior: 'smooth', top: 96 }
      }
      return { top: 0 }
    },
  })

  if (!isServer) {
    router.afterEach((to) => {
      const seo = resolveRouteSeo(to.path, to.meta.seo)
      applySeoToDom(seo)
    })
  }

  return router
}

export { routes }
export { publicRoutes } from './routes'
