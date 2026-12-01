import { onBeforeUnmount, onMounted, ref, type ComponentPublicInstance } from 'vue'

export function useScrollReveal() {
  const targetEl = ref<HTMLElement | null>(null)
  const isRevealed = ref(false)
  let observer: IntersectionObserver | null = null

  function setRevealRef(el: Element | ComponentPublicInstance | null) {
    if (el instanceof HTMLElement) {
      targetEl.value = el
    }
  }

  onMounted(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      (window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
        document.documentElement.classList.contains('a11y-reduced-motion'))

    if (prefersReduced || !('IntersectionObserver' in window)) {
      isRevealed.value = true
      return
    }

    if (!targetEl.value) {
      isRevealed.value = true
      return
    }

    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            isRevealed.value = true
            observer?.disconnect()
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' },
    )

    observer.observe(targetEl.value)
  })

  onBeforeUnmount(() => {
    observer?.disconnect()
  })

  return { setRevealRef, isRevealed }
}
