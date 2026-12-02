import { createApp, createSSRApp } from 'vue'
import '@fontsource/anton/400.css'
import '@fontsource/plus-jakarta-sans/400.css'
import '@fontsource/plus-jakarta-sans/500.css'
import '@fontsource/plus-jakarta-sans/600.css'
import '@fontsource/plus-jakarta-sans/700.css'
import '@fontsource/comfortaa/500.css'
import '@fontsource/comfortaa/600.css'
import '@fontsource/comfortaa/700.css'
import './style.css'
import App from './App.vue'
import { createAppRouter } from './router'

const rootEl = document.getElementById('app')
const isPrerenderedDom = Boolean(rootEl && rootEl.children.length > 0)

const app = isPrerenderedDom ? createSSRApp(App) : createApp(App)
const router = createAppRouter(false)

app.use(router)

router.isReady().then(() => {
  app.mount('#app', isPrerenderedDom)
})
