<script setup lang="ts">
import { ArrowRight } from 'lucide-vue-next'
import ActionButton from '@/components/buttons/ActionButton.vue'
import { useScrollReveal } from '@/composables/useScrollReveal'

withDefaults(
  defineProps<{
    headline: string
    copy?: string
    primaryLabel?: string
    primaryTo?: string
    secondaryLabel?: string
    secondaryTo?: string
  }>(),
  {
    primaryLabel: 'Get Started',
  },
)

const emit = defineEmits<{
  primaryClick: []
}>()

const { setRevealRef, isRevealed } = useScrollReveal()
</script>

<template>
  <section
    :ref="setRevealRef"
    :data-revealed="isRevealed"
    class="reveal-section rounded-section hero-radial-bg px-6 py-14 text-center text-white md:px-12 md:py-20"
  >
    <div class="mx-auto max-w-[780px]">
      <h2 class="type-display-closing text-white">{{ headline }}</h2>
      <p v-if="copy" class="type-hero-subtitle mx-auto mt-4 max-w-[640px] text-[#b1debe]">
        {{ copy }}
      </p>
      <div class="mt-8 flex flex-wrap items-center justify-center gap-3.5">
        <ActionButton
          v-if="primaryTo"
          variant="primary"
          size="lg"
          :to="primaryTo"
        >
          <span>{{ primaryLabel }}</span>
          <ArrowRight class="h-4 w-4" />
        </ActionButton>
        <ActionButton
          v-else
          variant="primary"
          size="lg"
          @click="emit('primaryClick')"
        >
          <span>{{ primaryLabel }}</span>
          <ArrowRight class="h-4 w-4" />
        </ActionButton>

        <ActionButton
          v-if="secondaryLabel && secondaryTo"
          variant="secondary"
          size="lg"
          :to="secondaryTo"
        >
          {{ secondaryLabel }}
        </ActionButton>
      </div>
    </div>
  </section>
</template>
