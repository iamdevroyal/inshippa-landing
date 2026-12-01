<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useAccessibility } from '@/composables/useAccessibility'

const { reducedMotion } = useAccessibility()
const videoEl = ref<HTMLVideoElement | null>(null)
const systemReduced = ref(false)
let mql: MediaQueryList | null = null

function syncPlayback() {
  const el = videoEl.value
  if (!el) return
  if (reducedMotion.value || systemReduced.value) {
    el.pause()
  } else {
    el.play().catch(() => {
      // Ignore browser autoplay restrictions if blocked; poster remains visible.
    })
  }
}

onMounted(() => {
  if (typeof window !== 'undefined') {
    mql = window.matchMedia('(prefers-reduced-motion: reduce)')
    systemReduced.value = mql.matches
    mql.addEventListener('change', (e) => {
      systemReduced.value = e.matches
      syncPlayback()
    })
  }
  syncPlayback()
})

watch(reducedMotion, () => {
  syncPlayback()
})

onBeforeUnmount(() => {
  mql = null
})
</script>

<template>
  <div class="relative mx-auto w-full max-w-[920px] select-none">
    <!-- Static fallback when reduced-motion is preferred -->
    <img
      v-if="reducedMotion || systemReduced"
      src="/videos/inshippa-globe-poster.webp"
      alt="Inshippa global trade globe showing cross-border supplier, document and currency routes"
      class="mx-auto block h-auto w-full object-contain"
    />
    <video
      v-else
      ref="videoEl"
      autoplay
      muted
      loop
      playsinline
      preload="metadata"
      poster="/videos/inshippa-globe-poster.webp"
      aria-label="Animated 3D globe showing cross-border trade, currency and document workflows across global hubs"
      class="mx-auto block h-auto w-full object-contain"
    >
      <source src="/videos/inshippa-globe.webm" type="video/webm" />
      <source src="/videos/inshippa-globe.mp4" type="video/mp4" />
    </video>

    <!-- Soft radial edge vignette blending the video seamlessly into #032329 -->
    <div
      aria-hidden="true"
      class="pointer-events-none absolute inset-0"
      style="
        background: radial-gradient(
          ellipse 64% 64% at 50% 50%,
          rgba(3, 35, 41, 0) 56%,
          rgba(3, 35, 41, 0.72) 82%,
          rgba(3, 35, 41, 1) 100%
        );
      "
    />
  </div>
</template>
