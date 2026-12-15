<script setup lang="ts">
import { computed, ref } from 'vue'
import { ArrowRight, ChevronDown, FileText, Globe2 } from 'lucide-vue-next'
import {
  TRADE_DESTINATION_COUNTRIES,
  TRADE_DOCUMENTS,
  TRADE_ORIGIN_COUNTRIES,
  TRADE_ORIGIN_CURRENCIES,
  TRADE_ROUTE_PRESETS,
  TRADE_SETTLEMENT_CURRENCIES,
} from '@/data/landingContent'
import { useScrollReveal } from '@/composables/useScrollReveal'
import ActionButton from '@/components/buttons/ActionButton.vue'

const { setRevealRef, isRevealed } = useScrollReveal()

const initial = TRADE_ROUTE_PRESETS[0]!
const originMarket = ref(initial.originMarket)
const destinationMarket = ref(initial.destinationMarket)
const originCurrency = ref(initial.originCurrency)
const settlementCurrency = ref(initial.settlementCurrency)
const documentFocus = ref(initial.documentFocus)

function applyPreset(presetId: string) {
  const preset = TRADE_ROUTE_PRESETS.find((p) => p.id === presetId)
  if (!preset) return
  originMarket.value = preset.originMarket
  destinationMarket.value = preset.destinationMarket
  originCurrency.value = preset.originCurrency
  settlementCurrency.value = preset.settlementCurrency
  documentFocus.value = preset.documentFocus
}

function handleOriginCountryChange() {
  const match = TRADE_ORIGIN_COUNTRIES.find((c) => c.name === originMarket.value)
  if (match) originCurrency.value = match.defaultCurrency
}

function handleDestinationCountryChange() {
  const match = TRADE_DESTINATION_COUNTRIES.find((c) => c.name === destinationMarket.value)
  if (match) settlementCurrency.value = match.defaultCurrency
}

const matchingPreset = computed(() =>
  TRADE_ROUTE_PRESETS.find(
    (p) =>
      p.originMarket === originMarket.value &&
      p.destinationMarket === destinationMarket.value &&
      p.originCurrency === originCurrency.value &&
      p.settlementCurrency === settlementCurrency.value,
  ),
)

const routeNote = computed(() => {
  if (matchingPreset.value) return matchingPreset.value.note
  return `Illustrative route (${originMarket.value} ${originCurrency.value} → ${destinationMarket.value} ${settlementCurrency.value}): corridor availability depends on customer KYB, transaction purpose, compliance checks and approved payment partners.`
})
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
      <!-- Top split header row -->
      <div class="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
        <div class="max-w-[420px]">
          <h2 class="type-h2 text-white">CONNECTED TO THE WORLD OF TRADE.</h2>
        </div>

        <p class="type-body max-w-[420px] text-[#eef8fa]/90">
          Keep cross-border purchasing, documents and eligible supplier payouts aligned.
        </p>

        <div class="shrink-0">
          <ActionButton variant="primary" to="/global-trade">
            <span>Explore Global Trade</span>
            <ArrowRight class="h-4 w-4" aria-hidden="true" />
          </ActionButton>
        </div>
      </div>

      <!-- Dark Frosted Interactive Trade Corridor Sentence Builder -->
      <div
        class="mt-10 rounded-2xl border border-[#87aeb5]/35 bg-[#032329]/70 p-5 backdrop-blur-xl sm:p-6 md:p-10"
      >
        <div class="flex flex-wrap items-center gap-2.5">
          <span class="text-xs font-semibold uppercase tracking-wider text-[#b1debe]">
            Quick Corridors
          </span>
          <div class="flex flex-wrap gap-2">
            <button
              v-for="preset in TRADE_ROUTE_PRESETS"
              :key="preset.id"
              type="button"
              class="rounded-full border px-3.5 py-1 text-xs font-semibold transition"
              :class="
                matchingPreset?.id === preset.id
                  ? 'border-[#81f271] bg-[#81f271] text-[#032329]'
                  : 'border-white/20 bg-[#0a3f48]/70 text-white/85 hover:border-white/40'
              "
              @click="applyPreset(preset.id)"
            >
              {{ preset.corridorLabel }}
            </button>
          </div>
        </div>

        <!-- Sentence Row 1: Origin Country -> Destination Country -->
        <div
          class="mt-6 flex flex-wrap items-center gap-x-2.5 gap-y-3 text-base font-medium md:gap-x-3 md:gap-y-4 md:text-2xl"
        >
          <span class="text-white">Coordinate purchase from</span>

          <div class="corridor-pill relative text-sm md:text-lg">
            <Globe2 class="h-4 w-4 shrink-0 text-[#0a3f48]" aria-hidden="true" />
            <label for="gt-origin-country" class="sr-only">Origin country</label>
            <select
              id="gt-origin-country"
              v-model="originMarket"
              class="cursor-pointer appearance-none bg-transparent pr-5 text-[#032329] focus:outline-none"
              @change="handleOriginCountryChange"
            >
              <option
                v-for="country in TRADE_ORIGIN_COUNTRIES"
                :key="country.name"
                :value="country.name"
              >
                {{ country.name }}
              </option>
            </select>
            <ChevronDown
              class="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 opacity-65"
              aria-hidden="true"
            />
          </div>

          <span class="text-white">to</span>

          <div class="corridor-pill relative text-sm md:text-lg">
            <Globe2 class="h-4 w-4 shrink-0 text-[#0a3f48]" aria-hidden="true" />
            <label for="gt-dest-country" class="sr-only">Destination country</label>
            <select
              id="gt-dest-country"
              v-model="destinationMarket"
              class="cursor-pointer appearance-none bg-transparent pr-5 text-[#032329] focus:outline-none"
              @change="handleDestinationCountryChange"
            >
              <option
                v-for="country in TRADE_DESTINATION_COUNTRIES"
                :key="country.name"
                :value="country.name"
              >
                {{ country.name }}
              </option>
            </select>
            <ChevronDown
              class="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 opacity-65"
              aria-hidden="true"
            />
          </div>
        </div>

        <!-- Sentence Row 2: Pay Currency -> Settlement Currency -->
        <div
          class="mt-3.5 flex flex-wrap items-center gap-x-2.5 gap-y-3 text-base font-medium md:mt-4 md:gap-x-3 md:gap-y-4 md:text-2xl"
        >
          <span class="text-white">settling</span>

          <div class="corridor-pill relative text-sm md:text-lg">
            <label for="gt-origin-currency" class="sr-only">Funding currency</label>
            <select
              id="gt-origin-currency"
              v-model="originCurrency"
              class="cursor-pointer appearance-none bg-transparent pr-5 text-[#032329] focus:outline-none"
            >
              <option
                v-for="curr in TRADE_ORIGIN_CURRENCIES"
                :key="curr.code"
                :value="curr.code"
              >
                {{ curr.code }}
              </option>
            </select>
            <ChevronDown
              class="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 opacity-65"
              aria-hidden="true"
            />
          </div>

          <span class="text-[#81f271]" aria-hidden="true">→</span>

          <div class="corridor-pill relative text-sm md:text-lg">
            <label for="gt-settlement-currency" class="sr-only">Supplier settlement currency</label>
            <select
              id="gt-settlement-currency"
              v-model="settlementCurrency"
              class="cursor-pointer appearance-none bg-transparent pr-5 text-[#032329] focus:outline-none"
            >
              <option
                v-for="curr in TRADE_SETTLEMENT_CURRENCIES"
                :key="curr.code"
                :value="curr.code"
              >
                {{ curr.code }}
              </option>
            </select>
            <ChevronDown
              class="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 opacity-65"
              aria-hidden="true"
            />
          </div>
        </div>

        <hr class="my-6 border-white/15" />

        <div class="flex flex-wrap items-center justify-between gap-4">
          <div class="flex flex-wrap items-center gap-2.5 text-base font-medium md:gap-3 md:text-2xl">
            <span class="text-white">linked with</span>
            <div class="corridor-pill relative text-sm md:text-lg">
              <FileText class="h-4 w-4 shrink-0 text-[#0a3f48]" aria-hidden="true" />
              <label for="gt-doc-type" class="sr-only">Linked trade document</label>
              <select
                id="gt-doc-type"
                v-model="documentFocus"
                class="cursor-pointer appearance-none bg-transparent pr-5 text-[#032329] focus:outline-none"
              >
                <option v-for="doc in TRADE_DOCUMENTS" :key="doc" :value="doc">
                  {{ doc }}
                </option>
              </select>
              <ChevronDown
                class="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 opacity-65"
                aria-hidden="true"
              />
            </div>
          </div>

          <p class="max-w-[540px] text-xs leading-relaxed text-[#b1debe] md:text-sm">
            {{ routeNote }}
            <RouterLink to="/orbit" class="ml-1 font-semibold text-[#81f271] underline underline-offset-2">
              Orbit Payment Intelligence
            </RouterLink>
            validates approved invoices before eligible settlement.
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
