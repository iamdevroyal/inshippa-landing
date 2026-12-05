<script setup lang="ts">
import { ArrowRight, CheckCircle2 } from 'lucide-vue-next'
import { useAuthModal } from '@/composables/useAuthModal'
import LandingLayout from '@/layouts/LandingLayout.vue'
import SubpageHero from '@/components/sections/SubpageHero.vue'
import HowItWorksSection from '@/components/sections/HowItWorksSection.vue'
import ActionButton from '@/components/buttons/ActionButton.vue'
import CtaBannerSection from '@/components/sections/CtaBannerSection.vue'

const { openAuth } = useAuthModal()

const recordItems = [
  'Supplier information',
  'Quotations',
  'Purchase requirements',
  'Orders and awards',
  'Invoices and purchase orders',
  'Payment status and references',
  'Trade documents',
  'Fulfilment updates',
]
</script>

<template>
  <LandingLayout>
    <SubpageHero
      eyebrow="Trade Management"
      title="KEEP EVERY PART OF THE TRANSACTION CONNECTED."
      subtitle="Organise purchase records, supplier documents, payment updates and fulfilment information around the trade transaction."
      @open-auth="openAuth"
    >
      <template #actions>
        <ActionButton variant="primary" size="lg" to="/platform">
          <span>Explore the Platform</span>
          <ArrowRight class="h-4 w-4" />
        </ActionButton>
      </template>
    </SubpageHero>

    <!-- One Organised Trade Record -->
    <section class="px-2 md:px-6">
      <div class="mx-auto grid max-w-[1340px] grid-cols-1 gap-6 lg:grid-cols-12">
        <div class="rounded-3xl bg-[#e5fcd3] p-7 text-[#032329] md:p-9 lg:col-span-7">
          <h2 class="type-h3-dark text-[#0a3f48]">ONE ORGANISED TRADE RECORD.</h2>
          <p class="type-body mt-2.5 text-[#1f5862]">
            Every purchase record keeps commercial context, documents and payment references
            together:
          </p>
          <div class="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <div
              v-for="item in recordItems"
              :key="item"
              class="flex items-center gap-2.5 rounded-xl bg-white/80 px-4 py-3 text-sm font-semibold text-[#0a3f48]"
            >
              <CheckCircle2 class="h-4 w-4 shrink-0 text-[#0a3f48]" />
              <span>{{ item }}</span>
            </div>
          </div>
        </div>

        <div class="flex flex-col justify-between rounded-3xl bg-[#032329] p-7 text-white md:p-9 lg:col-span-5">
          <div>
            <h2 class="type-h3-dark text-white">SEPARATE RECORDS + ORBIT DOCUMENT INTELLIGENCE.</h2>
            <p class="type-body mt-3 text-[#b1debe]">
              When a multi-supplier sourcing project results in split awards, each awarded supplier
              receives an independent order, beneficiary record, payment log and document set—while
              Orbit extracts multilingual PDFs, reconciles packing lists and flags missing paperwork
              before fulfilment stalls.
            </p>
          </div>
          <div class="mt-6">
            <ActionButton variant="primary" to="/orbit">
              <span>Explore Document & Logistics AI</span>
              <ArrowRight class="h-4 w-4" />
            </ActionButton>
          </div>
        </div>
      </div>
    </section>

    <HowItWorksSection @open-auth="openAuth" />

    <CtaBannerSection
      headline="BRING YOUR TRADE RECORDS TOGETHER."
      primary-label="Get Started"
      @primary-click="openAuth('signup')"
    />
  </LandingLayout>
</template>
