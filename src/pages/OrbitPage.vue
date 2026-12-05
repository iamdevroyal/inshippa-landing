<script setup lang="ts">
import {
  AlertTriangle,
  ArrowRight,
  BellRing,
  CheckCircle2,
  GitMerge,
  Info,
  Network,
  Zap,
} from 'lucide-vue-next'
import { useAuthModal } from '@/composables/useAuthModal'
import {
  ORBIT_AUDIENCE_SEGMENTS,
  ORBIT_CHARACTERISTICS,
  ORBIT_PRACTICAL_BENEFITS,
  ORBIT_PROACTIVE_ALERTS,
} from '@/data/orbitContent'
import LandingLayout from '@/layouts/LandingLayout.vue'
import SubpageHero from '@/components/sections/SubpageHero.vue'
import ActionButton from '@/components/buttons/ActionButton.vue'
import CtaBannerSection from '@/components/sections/CtaBannerSection.vue'
import OrbitNetworkVisual from '@/components/orbit/OrbitNetworkVisual.vue'
import OrbitCapabilitiesGrid from '@/components/orbit/OrbitCapabilitiesGrid.vue'
import OrbitArchitectureSection from '@/components/orbit/OrbitArchitectureSection.vue'
import OrbitWorkflowStory from '@/components/orbit/OrbitWorkflowStory.vue'

const { openAuth } = useAuthModal()

const characteristicIcons = {
  network: Network,
  'git-merge': GitMerge,
  'bell-ring': BellRing,
  zap: Zap,
}

function getCharIcon(name: string) {
  return characteristicIcons[name as keyof typeof characteristicIcons] ?? Network
}

function severityStyle(severity: 'attention' | 'review' | 'info') {
  if (severity === 'attention') {
    return {
      badge: 'bg-amber-400/20 text-amber-200 border-amber-300/35',
      icon: AlertTriangle,
    }
  }
  if (severity === 'review') {
    return {
      badge: 'bg-[#81f271]/20 text-[#81f271] border-[#81f271]/35',
      icon: BellRing,
    }
  }
  return {
    badge: 'bg-white/10 text-[#b1debe] border-white/20',
    icon: Info,
  }
}
</script>

<template>
  <LandingLayout>
    <!-- Section 1: Orbit Hero -->
    <SubpageHero
      eyebrow="Inshippa Orbit · AI Trade Intelligence"
      title="GLOBAL TRADE, WITH INTELLIGENCE BUILT IN."
      subtitle="Meet Inshippa Orbit, the intelligence and automation ecosystem powering Inshippa. From understanding trade documents and evaluating suppliers to monitoring payments and coordinating fulfilment, Orbit connects international trade into one intelligent environment."
      @open-auth="openAuth"
    >
      <template #actions>
        <ActionButton variant="primary" size="lg" to="/platform">
          <span>Explore Inshippa</span>
          <ArrowRight class="h-4 w-4" aria-hidden="true" />
        </ActionButton>
        <ActionButton variant="secondary" size="lg" href="#orbit-architecture">
          See How Orbit Works
        </ActionButton>
      </template>

      <template #visual>
        <OrbitNetworkVisual />
      </template>
    </SubpageHero>

    <!-- Section 2: Introducing Orbit (4 Defining Characteristics) -->
    <section class="px-2 md:px-6">
      <div class="mx-auto max-w-[1340px]">
        <div class="max-w-[820px]">
          <span
            class="inline-flex items-center rounded-full bg-[#e5fcd3] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#0a3f48]"
          >
            Beyond Generic Chat Assistants
          </span>
          <h2 class="type-h2 mt-3 text-[#0a3f48]">
            NOT JUST AI ASSISTANCE. INTELLIGENCE ACROSS THE ENTIRE TRADE LIFECYCLE.
          </h2>
          <p class="type-body-lg mt-4 text-[#1f5862]">
            Conventional AI tools wait for isolated prompts with zero operational context. Inshippa
            Orbit understands buyer-supplier relationships, collaborates across specialised agents,
            spots discrepancies early and assists teams with authorised trade workflows.
          </p>
        </div>

        <div class="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <article
            v-for="item in ORBIT_CHARACTERISTICS"
            :key="item.id"
            class="security-mint-card flex flex-col justify-between p-6"
          >
            <div>
              <span
                class="flex h-11 w-11 items-center justify-center rounded-full bg-[#0a3f48] text-[#81f271]"
              >
                <component :is="getCharIcon(item.icon)" class="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 class="mt-5 text-lg font-semibold text-[#0a3f48]">{{ item.title }}</h3>
              <p class="mt-2 text-sm leading-relaxed text-[#1f5862]">
                {{ item.description }}
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- Section 3: Seven Orbit Intelligence Capabilities -->
    <OrbitCapabilitiesGrid />

    <!-- Section 4: How Orbit Works Together -->
    <OrbitArchitectureSection />

    <!-- Section 5: Real Trade Workflow (Nigerian Importer -> Multiple Chinese Suppliers) -->
    <OrbitWorkflowStory />

    <!-- Section 6: Proactive Intelligence Notification Cards -->
    <section class="rounded-section bg-[#032329] px-5 py-12 text-white md:px-12 md:py-16">
      <div class="mx-auto max-w-[1280px]">
        <div class="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div class="max-w-[760px]">
            <span
              class="inline-flex items-center gap-1.5 rounded-full border border-[#81f271]/35 bg-[#0a3f48] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#81f271]"
            >
              <BellRing class="h-3.5 w-3.5" aria-hidden="true" />
              Proactive Intelligence
            </span>
            <h2 class="type-h2 mt-4 text-white">IT DOESN'T JUST ANSWER. IT PAYS ATTENTION.</h2>
            <p class="type-body-lg mt-3 text-[#b1debe]">
              Illustrative examples of how Orbit surfaces document changes, beneficiary mismatches,
              payment discrepancies and logistics delays for team confirmation as integrations are
              enabled.
            </p>
          </div>
          <span
            class="shrink-0 self-start rounded-full border border-white/15 bg-[#0a3f48] px-3.5 py-1.5 text-xs font-semibold text-[#eef8fa]"
          >
            Human-in-the-loop review · No autonomous payouts
          </span>
        </div>

        <div class="mt-9 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          <article
            v-for="alert in ORBIT_PROACTIVE_ALERTS"
            :key="alert.id"
            class="flex flex-col justify-between rounded-2xl border border-[#87aeb5]/25 bg-[#07353d]/80 p-5"
          >
            <div>
              <div class="flex items-center justify-between gap-2">
                <span
                  class="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold"
                  :class="severityStyle(alert.severity).badge"
                >
                  <component
                    :is="severityStyle(alert.severity).icon"
                    class="h-3 w-3"
                    aria-hidden="true"
                  />
                  {{ alert.availabilityLabel }}
                </span>
                <span class="font-mono text-[11px] text-[#b1debe]">{{ alert.recordRef }}</span>
              </div>

              <h3 class="mt-3.5 text-base font-semibold text-white">{{ alert.title }}</h3>
              <p class="mt-1.5 text-xs leading-relaxed text-[#eef8fa]/90 sm:text-sm">
                <strong class="text-white">Event:</strong> {{ alert.whatHappened }}
              </p>
            </div>

            <div class="mt-4 space-y-2 border-t border-white/10 pt-3.5 text-xs">
              <p class="text-[#81f271]">
                <strong>Detected by:</strong> {{ alert.detectedBy }}
              </p>
              <p class="leading-relaxed text-[#b1debe]">
                <strong class="text-white">Recommended action:</strong> {{ alert.recommendedAction }}
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- Section 7: Built for Businesses Engaged in Global Trade -->
    <section class="px-2 md:px-6">
      <div class="mx-auto grid max-w-[1340px] grid-cols-1 gap-8 lg:grid-cols-12">
        <div class="lg:col-span-5">
          <span
            class="inline-flex items-center rounded-full bg-[#e5fcd3] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#0a3f48]"
          >
            Who Orbit Serves
          </span>
          <h2 class="type-h2 mt-3 text-[#0a3f48]">BUILT FOR REAL GLOBAL TRADE TEAMS.</h2>
          <p class="type-body-lg mt-3 text-[#1f5862]">
            Designed to remove repetitive manual coordination across every business stage—from
            individual importers verifying their first batch to multi-supplier procurement teams.
          </p>

          <ul class="mt-6 space-y-2.5">
            <li
              v-for="benefit in ORBIT_PRACTICAL_BENEFITS"
              :key="benefit"
              class="flex items-start gap-2.5 text-sm leading-relaxed text-[#032329]"
            >
              <CheckCircle2 class="mt-0.5 h-4 w-4 shrink-0 text-[#0a3f48]" aria-hidden="true" />
              <span>{{ benefit }}</span>
            </li>
          </ul>
        </div>

        <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
          <article
            v-for="entry in ORBIT_AUDIENCE_SEGMENTS"
            :key="entry.segment"
            class="rounded-2xl border border-[#0a3f48]/15 bg-[#e5fcd3]/55 p-5"
          >
            <h3 class="text-base font-semibold text-[#0a3f48]">{{ entry.segment }}</h3>
            <p class="mt-1.5 text-xs leading-relaxed text-[#1f5862] sm:text-sm">
              {{ entry.focus }}
            </p>
          </article>
        </div>
      </div>
    </section>

    <!-- Section 8: Closing CTA -->
    <CtaBannerSection
      headline="BRING INTELLIGENCE INTO EVERY TRADE DECISION."
      copy="Coordinate your international trade with the financial infrastructure and intelligence to make every transaction more informed."
      primary-label="Get Started"
      secondary-label="Explore Inshippa"
      secondary-to="/platform"
      @primary-click="openAuth('signup')"
    />
  </LandingLayout>
</template>
