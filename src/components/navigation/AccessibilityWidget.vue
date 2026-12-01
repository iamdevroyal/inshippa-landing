<script setup lang="ts">
import { ref } from 'vue'
import { Accessibility, RotateCcw, X } from 'lucide-vue-next'
import { useAccessibility } from '@/composables/useAccessibility'

const isOpen = ref(false)
const { textScale, highContrast, reducedMotion, cycleTextScale, resetAll } = useAccessibility()
</script>

<template>
  <div class="fixed bottom-6 right-6 z-40">
    <div
      v-if="isOpen"
      id="inshippa-a11y-panel"
      role="dialog"
      aria-label="Accessibility preferences"
      class="mb-3 w-72 rounded-2xl border border-[#87aeb5]/40 bg-[#032329] p-4 text-white shadow-2xl"
    >
      <div class="flex items-center justify-between">
        <span class="text-sm font-semibold text-[#81f271]">Display & Accessibility</span>
        <button
          type="button"
          class="rounded-full p-1 text-white/70 hover:bg-white/10 hover:text-white"
          aria-label="Close accessibility panel"
          @click="isOpen = false"
        >
          <X class="h-4 w-4" />
        </button>
      </div>

      <div class="mt-3 space-y-2.5 text-sm">
        <button
          type="button"
          class="flex w-full items-center justify-between rounded-xl bg-[#0a3f48] px-3.5 py-2.5 text-left transition hover:bg-[#1f5862]"
          @click="cycleTextScale"
        >
          <span>Text size</span>
          <span class="font-semibold text-[#81f271]">{{ Math.round(textScale * 100) }}%</span>
        </button>

        <button
          type="button"
          class="flex w-full items-center justify-between rounded-xl bg-[#0a3f48] px-3.5 py-2.5 text-left transition hover:bg-[#1f5862]"
          :aria-pressed="reducedMotion"
          @click="reducedMotion = !reducedMotion"
        >
          <span>Reduce motion</span>
          <span class="font-semibold" :class="reducedMotion ? 'text-[#81f271]' : 'text-white/70'">
            {{ reducedMotion ? 'On' : 'Off' }}
          </span>
        </button>

        <button
          type="button"
          class="flex w-full items-center justify-between rounded-xl bg-[#0a3f48] px-3.5 py-2.5 text-left transition hover:bg-[#1f5862]"
          :aria-pressed="highContrast"
          @click="highContrast = !highContrast"
        >
          <span>Higher contrast</span>
          <span class="font-semibold" :class="highContrast ? 'text-[#81f271]' : 'text-white/70'">
            {{ highContrast ? 'On' : 'Off' }}
          </span>
        </button>

        <button
          type="button"
          class="flex w-full items-center justify-center gap-1.5 rounded-xl border border-white/15 py-2 text-xs font-medium text-[#b1debe] hover:bg-white/5"
          @click="resetAll"
        >
          <RotateCcw class="h-3.5 w-3.5" />
          Reset settings
        </button>
      </div>
    </div>

    <button
      type="button"
      class="flex h-14 w-14 items-center justify-center rounded-full bg-[#81f271] text-[#032329] shadow-lg transition hover:scale-105 hover:bg-[#9cf68e] md:h-16 md:w-16"
      aria-label="Accessibility options"
      :aria-expanded="isOpen"
      aria-controls="inshippa-a11y-panel"
      @click="isOpen = !isOpen"
    >
      <Accessibility class="h-6 w-6 md:h-7 md:w-7" />
    </button>
  </div>
</template>
