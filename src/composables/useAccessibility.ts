import { ref, watchEffect } from 'vue'

const textScale = ref<number>(1)
const highContrast = ref<boolean>(false)
const reducedMotion = ref<boolean>(
  typeof window !== 'undefined'
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
    : false,
)

export function useAccessibility() {
  watchEffect(() => {
    if (typeof document === 'undefined') return
    const root = document.documentElement
    root.style.setProperty('--a11y-text-scale', String(textScale.value))
    root.classList.toggle('a11y-high-contrast', highContrast.value)
    root.classList.toggle('a11y-reduced-motion', reducedMotion.value)
  })

  function cycleTextScale() {
    if (textScale.value === 1) textScale.value = 1.08
    else if (textScale.value === 1.08) textScale.value = 1.16
    else textScale.value = 1
  }

  function resetAll() {
    textScale.value = 1
    highContrast.value = false
    reducedMotion.value =
      typeof window !== 'undefined'
        ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
        : false
  }

  return {
    textScale,
    highContrast,
    reducedMotion,
    cycleTextScale,
    resetAll,
  }
}
