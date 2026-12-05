<script setup lang="ts">
import { computed, ref } from 'vue'
import { ArrowRight, ChevronDown, FileText, Globe2 } from 'lucide-vue-next'
import { TRADE_ROUTE_PRESETS } from '@/data/landingContent'
import { useScrollReveal } from '@/composables/useScrollReveal'
import ActionButton from '@/components/buttons/ActionButton.vue'

const { setRevealRef, isRevealed } = useScrollReveal()
const selectedId = ref(TRADE_ROUTE_PRESETS[0]!.id)

const selectedPreset = computed(
  () => TRADE_ROUTE_PRESETS.find((p) => p.id === selectedId.value) ?? TRADE_ROUTE_PRESETS[0]!,
)
</script>

<template>
  <section
    id="global-trade"
    :ref="setRevealRef"
    :data-revealed="isRevealed"
    class="reveal-section rounded-section relative scroll-mt-24 overflow-hidden bg-[#032329] px-5 py-12 text-white md:scroll-mt-28 md:px-12 md:py-16"
    style="
      background-image:
        radial-gradient(circle at 82% 24%, rgba(32, 214, 155, 0.2) 0%, rgba(3, 35, 41, 0) 52%),
        linear-gradient(155deg, #073942 0%, #032329 70%);
    "
  >
    <div class="relative z-10 mx-auto max-w-[1280px]">
      <!-- Top split header row matching Neema's Global Transactions section -->
      <div class="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
        <div class="max-w-[420px]">
          <h2 class="type-h2 text-white">CONNECTED TO THE WORLD OF TRADE.</h2>
        </div>

        <p class="type-body max-w-[420px] text-[#eef8fa]/90">
          Designed for global trade coordination—keeping cross-border supplier purchasing,
          currencies, trade documentation and eligible payment records aligned.
        </p>

        <div class="shrink-0">
          <ActionButton variant="primary" to="/global-trade">
            <span>Explore Global Trade</span>
            <ArrowRight class="h-4 w-4" />
          </ActionButton>
        </div>
      </div>

      <!-- Dark Frosted Trade Corridor Sentence Card (Neema Global Transactions visual pattern) -->
      <div
        class="mt-10 rounded-2xl border border-[#87aeb5]/35 bg-[#032329]/70 p-6 backdrop-blur-xl md:p-10"
      >
        <div class="flex flex-wrap items-center gap-3">
          <span class="text-xs font-semibold uppercase tracking-wider text-[#b1debe]">
            Workflow Preview
          </span>
          <div class="flex flex-wrap gap-2">
            <button
              v-for="preset in TRADE_ROUTE_PRESETS"
              :key="preset.id"
              type="button"
              class="rounded-full border px-3.5 py-1 text-xs font-semibold transition"
              :class="
                preset.id === selectedId
                  ? 'border-[#81f271] bg-[#81f271] text-[#032329]'
                  : 'border-white/20 bg-[#0a3f48]/70 text-white/85 hover:border-white/40'
              "
              @click="selectedId = preset.id"
            >
              {{ preset.corridorLabel }}
            </button>
          </div>
        </div>

        <div class="mt-6 flex flex-wrap items-center gap-x-2.5 gap-y-3 text-base font-medium md:gap-x-3 md:gap-y-4 md:text-2xl">
          <span class="text-white">Coordinate purchase to</span>
          <span class="corridor-pill text-sm md:text-lg">
            <Globe2 class="h-4 w-4 text-[#0a3f48]" />
            <span>{{ selectedPreset.destinationMarket }}</span>
            <ChevronDown class="h-4 w-4 opacity-60" />
          </span>
          <span class="text-white">across</span>
          <span class="corridor-pill text-sm md:text-lg">
            <span>{{ selectedPreset.originCurrency }} → {{ selectedPreset.settlementCurrency }}</span>
          </span>
        </div>

        <hr class="my-6 border-white/15" />

        <div class="flex flex-wrap items-center justify-between gap-4">
          <div class="flex flex-wrap items-center gap-2.5 text-base font-medium md:gap-3 md:text-2xl">
            <span class="text-white">linked with</span>
            <span class="corridor-pill text-sm md:text-lg">
              <FileText class="h-4 w-4 text-[#0a3f48]" />
              <span>{{ selectedPreset.documentFocus }}</span>
            </span>
          </div>

          <p class="max-w-[520px] text-xs leading-relaxed text-[#b1debe] md:text-sm">
            {{ selectedPreset.note }}
            <RouterLink to="/orbit" class="ml-1 font-semibold text-[#81f271] underline underline-offset-2">
              Orbit Payment Intelligence
            </RouterLink>
            validates approved invoices against payment instructions before eligible settlement.
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
