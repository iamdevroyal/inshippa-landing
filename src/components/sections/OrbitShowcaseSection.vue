<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  ArrowRight,
  BarChart3,
  BellRing,
  FileScan,
  GitMerge,
  Network,
  Orbit,
  PackageCheck,
  SearchCheck,
  ShieldAlert,
  Sparkles,
  Wallet,
  Zap,
} from 'lucide-vue-next'
import { ORBIT_CAPABILITIES, ORBIT_CHARACTERISTICS } from '@/data/orbitContent'
import { useScrollReveal } from '@/composables/useScrollReveal'
import ActionButton from '@/components/buttons/ActionButton.vue'
import OrbitNetworkVisual from '@/components/orbit/OrbitNetworkVisual.vue'

const { setRevealRef, isRevealed } = useScrollReveal()

const activeCapId = ref(ORBIT_CAPABILITIES[0]!.id)

const activeCap = computed(
  () => ORBIT_CAPABILITIES.find((c) => c.id === activeCapId.value) ?? ORBIT_CAPABILITIES[0]!,
)

const charIcons = {
  network: Network,
  'git-merge': GitMerge,
  'bell-ring': BellRing,
  zap: Zap,
}

const capIcons = {
  'file-scan': FileScan,
  'search-check': SearchCheck,
  'shield-alert': ShieldAlert,
  wallet: Wallet,
  'package-check': PackageCheck,
  sparkles: Sparkles,
  'bar-chart-3': BarChart3,
}
</script>

<template>
  <section
    id="orbit"
    :ref="setRevealRef"
    :data-revealed="isRevealed"
    class="reveal-section rounded-section scroll-mt-24 bg-[#032329] px-5 py-10 text-white md:scroll-mt-28 md:px-12 md:py-14"
    style="
      background-image:
        radial-gradient(circle at 18% 18%, rgba(129, 242, 113, 0.12) 0%, rgba(3, 35, 41, 0) 48%),
        radial-gradient(ellipse 65% 55% at 85% 75%, rgba(32, 214, 155, 0.14) 0%, rgba(3, 35, 41, 0) 60%);
    "
  >
    <div class="mx-auto max-w-[1280px]">
      <div class="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
        <!-- Left Copy + Compact 4 Characteristics -->
        <div class="lg:col-span-6">
          <span
            class="inline-flex items-center gap-2 rounded-full border border-[#81f271]/35 bg-[#0a3f48] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#81f271]"
          >
            <Orbit class="h-3.5 w-3.5" aria-hidden="true" />
            Inshippa Orbit
          </span>

          <h2 class="type-h2 mt-4 text-white">THE INTELLIGENCE BEHIND EVERY TRADE.</h2>
          <p class="type-body-lg mt-3 text-[#b1debe]">
            Connect sourcing, documents, payments and fulfilment with AI built around your trade context.
          </p>

          <div class="mt-6 grid grid-cols-2 gap-2.5">
            <div
              v-for="item in ORBIT_CHARACTERISTICS"
              :key="item.id"
              class="flex items-center gap-2.5 rounded-2xl border border-white/12 bg-[#07353d]/75 px-3.5 py-3"
            >
              <span
                class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0a3f48] text-[#81f271]"
              >
                <component
                  :is="charIcons[item.icon as keyof typeof charIcons] ?? Network"
                  class="h-4 w-4"
                  aria-hidden="true"
                />
              </span>
              <span class="text-xs font-semibold leading-tight text-white sm:text-sm">
                {{ item.title.replace(' Intelligence', '') }}
              </span>
            </div>
          </div>

          <div class="mt-7 flex flex-wrap items-center gap-3">
            <ActionButton variant="primary" to="/orbit">
              <span>Explore Inshippa Orbit</span>
              <ArrowRight class="h-4 w-4" aria-hidden="true" />
            </ActionButton>
          </div>
        </div>

        <!-- Right Interactive Orbital Visual -->
        <div class="lg:col-span-6">
          <OrbitNetworkVisual compact />
        </div>
      </div>

      <!-- Condensed 7-Capability Interactive Switcher Bar -->
      <div class="mt-8 rounded-2xl border border-white/10 bg-[#07353d]/55 p-4 md:p-5">
        <div class="flex flex-wrap gap-2" role="tablist" aria-label="Orbit seven capabilities">
          <button
            v-for="cap in ORBIT_CAPABILITIES"
            :key="cap.id"
            type="button"
            role="tab"
            :aria-selected="activeCapId === cap.id"
            class="inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition"
            :class="
              activeCapId === cap.id
                ? 'border-[#81f271] bg-[#81f271] text-[#032329]'
                : 'border-white/15 bg-[#032329]/75 text-[#eef8fa] hover:border-[#81f271]/50'
            "
            @click="activeCapId = cap.id"
          >
            <component
              :is="capIcons[cap.icon as keyof typeof capIcons] ?? Sparkles"
              class="h-3.5 w-3.5"
              aria-hidden="true"
            />
            <span>{{ cap.shortTitle }}</span>
          </button>
        </div>

        <div class="mt-3.5 flex flex-col justify-between gap-3 border-t border-white/10 pt-3.5 sm:flex-row sm:items-center">
          <p class="text-xs leading-relaxed text-[#eef8fa]/90 sm:text-sm">
            <strong class="text-[#81f271]">{{ activeCap.title }}:</strong>
            {{ activeCap.description }}
          </p>
          <RouterLink
            to="/orbit#orbit-capabilities"
            class="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#81f271] underline underline-offset-4 hover:text-white"
          >
            <span>Details</span>
            <ArrowRight class="h-3.5 w-3.5" aria-hidden="true" />
          </RouterLink>
        </div>
      </div>
    </div>
  </section>
</template>
