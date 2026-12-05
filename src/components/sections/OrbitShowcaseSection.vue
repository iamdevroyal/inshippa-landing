<script setup lang="ts">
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
    class="reveal-section rounded-section scroll-mt-24 bg-[#032329] px-5 py-12 text-white md:scroll-mt-28 md:px-12 md:py-16"
    style="
      background-image:
        radial-gradient(circle at 18% 18%, rgba(129, 242, 113, 0.12) 0%, rgba(3, 35, 41, 0) 48%),
        radial-gradient(ellipse 65% 55% at 85% 75%, rgba(32, 214, 155, 0.14) 0%, rgba(3, 35, 41, 0) 60%);
    "
  >
    <div class="mx-auto max-w-[1280px]">
      <div class="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
        <!-- Left Copy + 4 Characteristics -->
        <div class="lg:col-span-7">
          <span
            class="inline-flex items-center gap-2 rounded-full border border-[#81f271]/35 bg-[#0a3f48] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#81f271]"
          >
            <Orbit class="h-3.5 w-3.5" aria-hidden="true" />
            Inshippa Orbit · Trade Intelligence Ecosystem
          </span>

          <h2 class="type-h2 mt-4 text-white">THE INTELLIGENCE BEHIND EVERY TRADE.</h2>
          <p class="type-body-lg mt-3 text-[#b1debe]">
            Meet Inshippa Orbit, the intelligence and automation ecosystem connecting sourcing,
            suppliers, documents, payments and fulfilment. It helps businesses understand their trade
            activities, identify important discrepancies and coordinate international transactions with
            greater clarity.
          </p>

          <div class="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <article
              v-for="item in ORBIT_CHARACTERISTICS"
              :key="item.id"
              class="rounded-2xl border border-white/12 bg-[#07353d]/75 p-4"
            >
              <div class="flex items-center gap-2.5">
                <span
                  class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0a3f48] text-[#81f271]"
                >
                  <component
                    :is="charIcons[item.icon as keyof typeof charIcons] ?? Network"
                    class="h-4 w-4"
                    aria-hidden="true"
                  />
                </span>
                <h3 class="text-sm font-semibold text-white">{{ item.title }}</h3>
              </div>
              <p class="mt-2 text-xs leading-relaxed text-[#eef8fa]/85">
                {{ item.description }}
              </p>
            </article>
          </div>
        </div>

        <!-- Right Interactive Orbital Visual -->
        <div class="lg:col-span-5">
          <OrbitNetworkVisual compact />
        </div>
      </div>

      <!-- Condensed 7 Specialised Orbit Capabilities -->
      <div class="mt-10 border-t border-white/10 pt-8">
        <div class="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p class="text-xs font-semibold uppercase tracking-wider text-[#81f271]">
              Seven Coordinated Intelligence Capabilities
            </p>
            <p class="mt-1 text-sm text-[#b1debe]">
              Collaborative engines working over shared buyer, supplier, document and payment context.
            </p>
          </div>
          <ActionButton variant="primary" to="/orbit" class="shrink-0">
            <span>Explore Inshippa Orbit</span>
            <ArrowRight class="h-4 w-4" aria-hidden="true" />
          </ActionButton>
        </div>

        <div class="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <article
            v-for="cap in ORBIT_CAPABILITIES"
            :key="cap.id"
            class="flex flex-col justify-between rounded-2xl border border-white/12 bg-[#07353d]/60 p-4 transition hover:border-[#81f271]/45"
          >
            <div>
              <div class="flex items-center justify-between gap-2">
                <span
                  class="flex h-8 w-8 items-center justify-center rounded-full bg-[#0a3f48] text-[#81f271]"
                >
                  <component
                    :is="capIcons[cap.icon as keyof typeof capIcons] ?? Sparkles"
                    class="h-4 w-4"
                    aria-hidden="true"
                  />
                </span>
                <span class="font-mono text-[11px] font-semibold text-[#b1debe]">
                  {{ cap.code }} · {{ cap.statusBadge.split('·')[0]?.trim() }}
                </span>
              </div>
              <h3 class="mt-3 text-sm font-semibold text-white">{{ cap.shortTitle }}</h3>
              <p class="mt-1 text-xs leading-relaxed text-[#eef8fa]/80">
                {{ cap.description }}
              </p>
            </div>
          </article>

          <RouterLink
            to="/orbit"
            class="flex flex-col justify-between rounded-2xl border border-[#81f271]/40 bg-[#0a3f48]/85 p-4 text-left transition hover:bg-[#0a3f48]"
          >
            <div>
              <span class="text-xs font-bold uppercase tracking-wider text-[#81f271]">
                Architecture & Live Scenarios
              </span>
              <h3 class="mt-2 text-base font-semibold text-white">
                See how the Orbit orchestrator connects all seven capabilities
              </h3>
              <p class="mt-1.5 text-xs leading-relaxed text-[#b1debe]">
                Inspect the 7-stage Nigeria–China workflow & proactive trade alerts.
              </p>
            </div>
            <span class="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#81f271]">
              <span>Go to /orbit</span>
              <ArrowRight class="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </RouterLink>
        </div>
      </div>
    </div>
  </section>
</template>
