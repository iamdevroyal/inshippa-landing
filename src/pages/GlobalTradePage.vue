<script setup lang="ts">
import { ArrowRight } from 'lucide-vue-next'
import { useAuthModal } from '@/composables/useAuthModal'
import LandingLayout from '@/layouts/LandingLayout.vue'
import SubpageHero from '@/components/sections/SubpageHero.vue'
import GlobeVideo from '@/components/media/GlobeVideo.vue'
import GlobalTradeSection from '@/components/sections/GlobalTradeSection.vue'
import ActionButton from '@/components/buttons/ActionButton.vue'
import CtaBannerSection from '@/components/sections/CtaBannerSection.vue'

const { openAuth } = useAuthModal()

const corridorStages = [
  { step: '01', title: 'Buyer Requirement', text: 'Define quantities, specifications and target terms.' },
  { step: '02', title: 'Supplier Engagement', text: 'Connect privately with invited or opt-in suppliers.' },
  { step: '03', title: 'Quotation & Terms', text: 'Compare offers and align on unit pricing and delivery.' },
  { step: '04', title: 'Purchase Documentation', text: 'Attach proforma invoices, POs and commercial docs.' },
  { step: '05', title: 'Payment Coordination', text: 'Select an eligible route where supported and verified.' },
  { step: '06', title: 'Fulfilment Updates', text: 'Follow milestones alongside connected trade records.' },
]
</script>

<template>
  <LandingLayout>
    <SubpageHero
      eyebrow="Global Trade Network"
      title="THE WORLD OF TRADE, MORE CONNECTED."
      subtitle="Connect supplier relationships, international purchases, currencies and trade workflows through one global platform."
      centered
      @open-auth="openAuth"
    >
      <template #actions>
        <ActionButton variant="primary" size="lg" @click="openAuth('signup')">
          <span>Get Started</span>
          <ArrowRight class="h-4 w-4" />
        </ActionButton>
        <ActionButton variant="secondary" size="lg" to="/platform/payments">
          Explore Payment Coordination
        </ActionButton>
      </template>
    </SubpageHero>

    <!-- Large Interactive Globe Storytelling Container -->
    <section class="rounded-section bg-[#032329] px-5 py-10 text-center text-white md:px-12 md:py-14">
      <div class="mx-auto max-w-[960px]">
        <h2 class="type-h2 text-white">TRADE CONNECTS MARKETS. INSHIPPA CONNECTS THE WORKFLOW.</h2>
        <p class="type-body-lg mx-auto mt-3 max-w-[720px] text-[#b1debe]">
          Buyers and suppliers operate across different countries, currencies and commercial
          requirements. The globe illustrates cross-border supplier, currency and document movement—not
          a live coverage guarantee.
        </p>
        <div class="mt-6">
          <GlobeVideo />
        </div>
      </div>
    </section>

    <!-- Illustrative Trade Corridor (Nigeria-China clearly labelled illustrative) -->
    <section class="px-2 md:px-6">
      <div class="mx-auto max-w-[1340px]">
        <div class="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span
              class="inline-flex rounded-full bg-[#e5fcd3] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#0a3f48]"
            >
              Illustrative Sourcing Workflow — Not Proof of a Live Route
            </span>
            <h2 class="type-h2 mt-3 text-[#0a3f48]">
              ILLUSTRATIVE CORRIDOR EXAMPLE: NIGERIA – CHINA.
            </h2>
          </div>
        </div>

        <div class="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <article
            v-for="stage in corridorStages"
            :key="stage.step"
            class="security-mint-card p-6"
          >
            <span class="font-mono text-xs font-bold text-[#1f5862]">STAGE {{ stage.step }}</span>
            <h3 class="mt-2 text-lg font-semibold text-[#0a3f48]">{{ stage.title }}</h3>
            <p class="mt-1.5 text-sm text-[#1f5862]">{{ stage.text }}</p>
          </article>
        </div>
      </div>
    </section>

    <GlobalTradeSection />

    <CtaBannerSection
      headline="CONNECT YOUR NEXT INTERNATIONAL PURCHASE."
      primary-label="Get Started"
      @primary-click="openAuth('signup')"
    />
  </LandingLayout>
</template>
