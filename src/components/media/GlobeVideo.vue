<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useAccessibility } from '@/composables/useAccessibility'

withDefaults(
  defineProps<{
    mode?: 'full' | 'hero'
  }>(),
  {
    mode: 'full',
  },
)

const { reducedMotion } = useAccessibility()
const videoEl = ref<HTMLVideoElement | null>(null)
const videoReady = ref(false)
const systemReduced = ref(false)
let mql: MediaQueryList | null = null

function syncPlayback() {
  const el = videoEl.value
  if (!el) return
  if (reducedMotion.value || systemReduced.value) {
    el.pause()
  } else {
    el.play().catch(() => {
      // Poster image underneath remains visible if autoplay is blocked.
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
  <!-- Hero Mode: wide panoramic globe dome rising from the lower half of the hero (Neema framing) -->
  <div
    v-if="mode === 'hero'"
    class="relative mx-auto h-[290px] w-full select-none overflow-hidden sm:h-[340px] md:h-[380px] lg:h-[410px]"
    style="
      -webkit-mask-image: linear-gradient(
        to bottom,
        transparent 0%,
        rgba(0, 0, 0, 0.85) 14%,
        #000000 32%,
        #000000 88%,
        rgba(0, 0, 0, 0.65) 100%
      );
      mask-image: linear-gradient(
        to bottom,
        transparent 0%,
        rgba(0, 0, 0, 0.85) 14%,
        #000000 32%,
        #000000 88%,
        rgba(0, 0, 0, 0.65) 100%
      );
    "
  >
    <div
      class="relative mx-auto h-full w-full max-w-[1385px]"
      style="
        -webkit-mask-image: radial-gradient(
          ellipse 54% 92% at 50% 62%,
          #000000 58%,
          rgba(0, 0, 0, 0.45) 82%,
          transparent 100%
        );
        mask-image: radial-gradient(
          ellipse 54% 92% at 50% 62%,
          #000000 58%,
          rgba(0, 0, 0, 0.45) 82%,
          transparent 100%
        );
      "
    >
      <img
        src="/videos/inshippa-globe-poster.webp"
        alt="Inshippa global trade globe showing cross-border supplier, document and currency routes"
        decoding="sync"
        class="h-full w-full origin-top scale-[1.68] object-cover object-[50%_6%] sm:scale-[1.52] md:scale-[1.48] lg:scale-[1.58]"
      />

      <video
        v-if="!(reducedMotion || systemReduced)"
        ref="videoEl"
        autoplay
        muted
        loop
        playsinline
        preload="auto"
        poster="/videos/inshippa-globe-poster.webp"
        aria-label="Animated 3D globe showing cross-border trade, currency and document workflows across global hubs"
        class="absolute inset-0 z-10 h-full w-full origin-top scale-[1.68] object-cover object-[50%_6%] transition-opacity duration-300 sm:scale-[1.52] md:scale-[1.48] lg:scale-[1.58]"
        :class="videoReady ? 'opacity-100' : 'opacity-0'"
        @loadeddata="videoReady = true"
        @canplay="videoReady = true"
      >
        <source src="/videos/inshippa-globe.webm" type="video/webm" />
        <source src="/videos/inshippa-globe.mp4" type="video/mp4" />
      </video>
    </div>
  </div>

  <!-- Full Mode: complete rotating sphere for Global Trade page -->
  <div
    v-else
    class="relative mx-auto aspect-video w-full max-w-[960px] select-none overflow-hidden"
    style="
      -webkit-mask-image: radial-gradient(
        ellipse 58% 60% at 50% 50%,
        #000000 58%,
        rgba(0, 0, 0, 0.55) 78%,
        transparent 98%
      );
      mask-image: radial-gradient(
        ellipse 58% 60% at 50% 50%,
        #000000 58%,
        rgba(0, 0, 0, 0.55) 78%,
        transparent 98%
      );
    "
  >
    <img
      src="/videos/inshippa-globe-poster.webp"
      alt="Inshippa global trade globe showing cross-border supplier, document and currency routes"
      decoding="sync"
      class="absolute inset-0 h-full w-full object-contain"
    />

    <video
      v-if="!(reducedMotion || systemReduced)"
      ref="videoEl"
      autoplay
      muted
      loop
      playsinline
      preload="auto"
      poster="/videos/inshippa-globe-poster.webp"
      aria-label="Animated 3D globe showing cross-border trade, currency and document workflows across global hubs"
      class="relative z-10 h-full w-full object-contain transition-opacity duration-300"
      :class="videoReady ? 'opacity-100' : 'opacity-0'"
      @loadeddata="videoReady = true"
      @canplay="videoReady = true"
    >
      <source src="/videos/inshippa-globe.webm" type="video/webm" />
      <source src="/videos/inshippa-globe.mp4" type="video/mp4" />
    </video>
  </div>
</template>
