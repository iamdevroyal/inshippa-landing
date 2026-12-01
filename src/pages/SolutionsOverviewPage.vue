<script setup lang="ts">
import { ArrowRight, Building2, Check, User } from 'lucide-vue-next'
import { useAuthModal } from '@/composables/useAuthModal'
import LandingLayout from '@/layouts/LandingLayout.vue'
import SubpageHero from '@/components/sections/SubpageHero.vue'
import ActionButton from '@/components/buttons/ActionButton.vue'
import CtaBannerSection from '@/components/sections/CtaBannerSection.vue'

const { openAuth } = useAuthModal()

const personalFeatures = [
  'Public supplier discovery',
  'Existing supplier engagement',
  'Purchase enquiries',
  'Quotations and purchase coordination',
  'Eligible payment workflows',
  'Purchase history',
]

const businessFeatures = [
  'Business verification (KYB)',
  'Supplier Network management',
  'Multi-Supplier Deal Arena',
  'Supplier quotations and private negotiations',
  'Split awards and separate supplier orders',
  'Team roles and approval workflows',
  'Trade documentation and reporting',
]
</script>

<template>
  <LandingLayout>
    <SubpageHero
      eyebrow="Solutions Overview"
      title="BUILT FOR THE WAY YOU BUY AND DO BUSINESS."
      subtitle="Whether you are organising an individual international purchase or managing commercial supplier relationships, Inshippa provides a connected environment for supplier engagement, purchase coordination and eligible payments."
      @open-auth="openAuth"
    />

    <!-- Personal & Business Cards + Comparison Table -->
    <section class="px-2 md:px-6">
      <div class="mx-auto grid max-w-[1340px] grid-cols-1 gap-6 md:grid-cols-2">
        <article class="flex flex-col justify-between rounded-3xl bg-[#e5fcd3] p-7 text-[#032329] md:p-10">
          <div>
            <span
              class="inline-flex items-center gap-2 rounded-full bg-[#0a3f48] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-white"
            >
              <User class="h-3.5 w-3.5" />
              Personal
            </span>
            <h2 class="type-h3-dark mt-5 text-[#0a3f48]">FOR INDIVIDUAL BUYERS.</h2>
            <p class="type-body mt-2.5 text-[#1f5862]">
              A simpler way to discover suppliers, engage suppliers you already know, request
              quotations, organise purchases and follow eligible payment workflows.
            </p>
            <ul class="mt-6 space-y-2.5">
              <li
                v-for="item in personalFeatures"
                :key="item"
                class="flex items-center gap-2.5 text-sm font-medium text-[#032329]"
              >
                <Check class="h-4 w-4 shrink-0 text-[#0a3f48]" />
                <span>{{ item }}</span>
              </li>
            </ul>
          </div>
          <div class="mt-8">
            <ActionButton variant="primary" to="/solutions/personal">
              <span>Explore Personal</span>
              <ArrowRight class="h-4 w-4" />
            </ActionButton>
          </div>
        </article>

        <article class="flex flex-col justify-between rounded-3xl bg-[#032329] p-7 text-white md:p-10">
          <div>
            <span
              class="inline-flex items-center gap-2 rounded-full bg-[#0a3f48] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#81f271]"
            >
              <Building2 class="h-3.5 w-3.5" />
              Business
            </span>
            <h2 class="type-h3-dark mt-5 text-white">FOR BUSINESSES AND COMMERCIAL BUYERS.</h2>
            <p class="type-body mt-2.5 text-[#b1debe]">
              A structured environment for supplier relationships, business verification,
              multi-supplier sourcing, quotation comparison, commercial approvals, payment
              coordination and trade records.
            </p>
            <ul class="mt-6 space-y-2.5">
              <li
                v-for="item in businessFeatures"
                :key="item"
                class="flex items-center gap-2.5 text-sm font-medium text-[#eef8fa]"
              >
                <Check class="h-4 w-4 shrink-0 text-[#81f271]" />
                <span>{{ item }}</span>
              </li>
            </ul>
          </div>
          <div class="mt-8">
            <ActionButton variant="primary" to="/solutions/business">
              <span>Explore Business</span>
              <ArrowRight class="h-4 w-4" />
            </ActionButton>
          </div>
        </article>
      </div>

      <div
        class="mx-auto mt-6 max-w-[1340px] rounded-2xl border border-[#0a3f48]/15 bg-[#f5f4f8] p-5 text-sm text-[#1f5862]"
      >
        <strong class="text-[#0a3f48]">Choose your experience:</strong> Inshippa supports strictly
        two account types—<strong>Personal</strong> and <strong>Business</strong> (there is no
        separate Business Lite account). A Personal user may later upgrade to a Business account as
        commercial needs grow.
      </div>
    </section>

    <CtaBannerSection
      headline="START WITH THE WAY YOU TRADE TODAY."
      primary-label="Get Started"
      @primary-click="openAuth('signup')"
    />
  </LandingLayout>
</template>
