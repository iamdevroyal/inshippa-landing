<script setup lang="ts">
import { ArrowRight, CheckCircle2 } from 'lucide-vue-next'
import { useAuthModal } from '@/composables/useAuthModal'
import LandingLayout from '@/layouts/LandingLayout.vue'
import SubpageHero from '@/components/sections/SubpageHero.vue'
import ActionButton from '@/components/buttons/ActionButton.vue'
import CtaBannerSection from '@/components/sections/CtaBannerSection.vue'

const { openAuth } = useAuthModal()

const steps = [
  'Identify the supplier and purchase.',
  'Provide the required payment information.',
  'Obtain an available payment quote where supported.',
  'Complete applicable funding and compliance requirements.',
  'Initiate the eligible payout route.',
  'Follow payment status and confirmation.',
  'Reconcile the payment with the trade record.',
]
</script>

<template>
  <LandingLayout>
    <SubpageHero
      eyebrow="Inshippa Pay"
      title="CROSS-BORDER PAYMENTS, CONNECTED TO THE TRADE TRANSACTION."
      subtitle="Coordinate eligible international supplier payments within a structured purchasing workflow. Inshippa Pay connects payment activity to the relevant supplier, purchase and trade records."
      @open-auth="openAuth"
    >
      <template #actions>
        <ActionButton variant="primary" size="lg" to="/platform">
          <span>Explore the Platform</span>
          <ArrowRight class="h-4 w-4" />
        </ActionButton>
        <ActionButton variant="secondary" size="lg" to="/contact">
          Contact Our Team
        </ActionButton>
      </template>
    </SubpageHero>

    <!-- Payments Within Context + 7-step coordination -->
    <section class="px-2 md:px-6">
      <div class="mx-auto grid max-w-[1340px] grid-cols-1 gap-8 lg:grid-cols-12">
        <div class="lg:col-span-5">
          <h2 class="type-h2 text-[#0a3f48]">PAYMENTS SHOULD NOT EXIST IN ISOLATION.</h2>
          <p class="type-body-lg mt-4 text-[#1f5862]">
            An international supplier payment belongs to a commercial transaction—with a buyer, a
            supplier, agreed terms, payment instructions and supporting documents.
          </p>
          <div class="mt-6 rounded-2xl bg-[#e5fcd3] p-6 text-[#032329]">
            <h3 class="text-lg font-semibold text-[#0a3f48]">
              Designed to Work with Multiple Payment Routes
            </h3>
            <p class="mt-2 text-sm leading-relaxed text-[#1f5862]">
              Inshippa is built around a provider-neutral payment orchestration approach. Eligible
              payment routes can be selected according to applicable corridor support, transaction
              requirements and provider availability.
            </p>
          </div>
        </div>

        <div class="rounded-section bg-[#032329] p-6 text-white md:p-9 lg:col-span-7">
          <span class="text-xs font-semibold uppercase tracking-wider text-[#81f271]">
            Payment Coordination Workflow
          </span>
          <ol class="mt-5 space-y-3">
            <li
              v-for="(step, idx) in steps"
              :key="step"
              class="flex items-center gap-4 rounded-2xl border border-white/10 bg-[#0a3f48]/60 px-4 py-3.5"
            >
              <span
                class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#81f271] text-xs font-bold text-[#032329]"
              >
                0{{ idx + 1 }}
              </span>
              <span class="text-sm font-medium text-[#eef8fa] md:text-base">{{ step }}</span>
            </li>
          </ol>
        </div>
      </div>
    </section>

    <!-- Transaction Visibility & Corridor Availability -->
    <section class="px-2 md:px-6">
      <div class="mx-auto grid max-w-[1340px] grid-cols-1 gap-6 md:grid-cols-2">
        <article class="rounded-3xl border border-[#0a3f48]/12 bg-white p-7 md:p-9">
          <h2 class="type-h3-dark text-[#0a3f48]">KNOW WHERE YOUR PAYMENT STANDS.</h2>
          <ul class="mt-4 space-y-2.5 text-sm text-[#1f5862] md:text-base">
            <li
              v-for="item in [
                'Quote and funding status',
                'Processing status visibility',
                'Supplier-credit confirmation where available',
                'Failed or returned payment handling',
                'Payment history and trade reconciliation',
              ]"
              :key="item"
              class="flex items-start gap-2.5"
            >
              <CheckCircle2 class="mt-1 h-4 w-4 shrink-0 text-[#0a3f48]" />
              <span>{{ item }}</span>
            </li>
          </ul>
          <p class="mt-4 text-xs text-[#2b5c64]">
            Submission of a payout is tracked separately and is never equated with confirmed
            supplier receipt unless confirmed.
          </p>
        </article>

        <article class="bento-card-dark flex flex-col justify-between p-7 text-white md:p-9">
          <div>
            <h2 class="type-h3-dark text-white">PAYMENT AVAILABILITY DEPENDS ON THE ROUTE.</h2>
            <p class="type-body mt-3 text-[#b1debe]">
              International payment capabilities depend on supported corridors, currencies,
              transaction purpose, beneficiary requirements, applicable compliance processes and
              payment-provider availability. Orbit Payment Intelligence assists by matching approved
              invoices against payment instructions and surfacing anomalies prior to payout submission.
            </p>
          </div>
          <div class="mt-6 flex flex-wrap gap-3">
            <ActionButton variant="primary" to="/contact">
              <span>Ask About Your Corridor</span>
              <ArrowRight class="h-4 w-4" />
            </ActionButton>
            <ActionButton variant="secondary" to="/orbit">
              Orbit Payment Intelligence
            </ActionButton>
          </div>
        </article>
      </div>
    </section>

    <CtaBannerSection
      headline="CONNECT PAYMENT COORDINATION TO YOUR TRADE WORKFLOW."
      primary-label="Talk to Our Team"
      primary-to="/contact"
    />
  </LandingLayout>
</template>
