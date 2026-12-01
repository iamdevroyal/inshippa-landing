<script setup lang="ts">
import { ArrowRight, MessageSquare } from 'lucide-vue-next'
import { useScrollReveal } from '@/composables/useScrollReveal'
import ActionButton from '@/components/buttons/ActionButton.vue'

const emit = defineEmits<{
  openAuth: [mode: 'login' | 'signup']
  openContact: []
}>()

const { setRevealRef, isRevealed } = useScrollReveal()
</script>

<template>
  <section
    id="get-started"
    :ref="setRevealRef"
    :data-revealed="isRevealed"
    class="reveal-section rounded-section hero-radial-bg scroll-mt-24 px-6 py-14 text-center text-white md:scroll-mt-28 md:px-12 md:py-20"
  >
    <div class="mx-auto max-w-[780px]">
      <h2 class="type-display-closing text-white">
        READY TO CONNECT YOUR WORLD OF TRADE?
      </h2>
      <p class="type-hero-subtitle mx-auto mt-5 max-w-[640px] text-[#b1debe]">
        Bring your suppliers, international purchases and cross-border trade workflows into one
        connected platform.
      </p>

      <div class="mt-8 flex flex-wrap items-center justify-center gap-3.5">
        <ActionButton variant="primary" size="lg" @click="emit('openAuth', 'signup')">
          <span>Get Started</span>
          <ArrowRight class="h-4 w-4" />
        </ActionButton>
        <ActionButton variant="secondary" size="lg" @click="emit('openContact')">
          <MessageSquare class="h-4 w-4" />
          <span>Talk to Our Team</span>
        </ActionButton>
      </div>
    </div>
  </section>
</template>
