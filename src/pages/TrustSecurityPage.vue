<script setup lang="ts">
import { ArrowRight, CheckCircle2, EyeOff, FileCheck2, ShieldAlert } from 'lucide-vue-next'
import { useAuthModal } from '@/composables/useAuthModal'
import LandingLayout from '@/layouts/LandingLayout.vue'
import SubpageHero from '@/components/sections/SubpageHero.vue'
import TrustComplianceSection from '@/components/sections/TrustComplianceSection.vue'
import ActionButton from '@/components/buttons/ActionButton.vue'
import CtaBannerSection from '@/components/sections/CtaBannerSection.vue'

const { openAuth } = useAuthModal()
</script>

<template>
  <LandingLayout>
    <SubpageHero
      eyebrow="Trust & Security"
      title="TRUST IS BUILT INTO THE WAY TRADE IS ORGANIZED."
      subtitle="International trade involves important commercial decisions and sensitive information. Inshippa is designed to support clearer supplier relationships, organised records and controlled transaction workflows."
      @open-auth="openAuth"
    >
      <template #actions>
        <ActionButton variant="primary" size="lg" to="/platform">
          <span>Explore the Platform</span>
          <ArrowRight class="h-4 w-4" />
        </ActionButton>
      </template>
    </SubpageHero>

    <!-- Supplier Transparency: 3 Separate Statuses -->
    <section class="px-2 md:px-6">
      <div class="mx-auto max-w-[1340px]">
        <h2 class="type-h2 text-[#0a3f48]">SEPARATE STATUSES. NEVER EQUATED.</h2>
        <p class="type-body-lg mt-3 max-w-[780px] text-[#1f5862]">
          Public supplier listing, supplier verification and payment eligibility are independent
          statuses and are never presented as equivalent.
        </p>

        <div class="mt-7 grid grid-cols-1 gap-5 md:grid-cols-3">
          <article class="rounded-3xl bg-[#e5fcd3] p-6 text-[#032329] md:p-7">
            <h3 class="type-h3-card text-[#0a3f48]">1. Public Supplier Listing</h3>
            <p class="mt-2.5 text-sm leading-relaxed text-[#1f5862]">
              Optional visibility chosen by the supplier. Does not guarantee product authenticity,
              quality, inventory or payment eligibility.
            </p>
          </article>
          <article class="rounded-3xl bg-[#032329] p-6 text-white md:p-7">
            <h3 class="type-h3-card text-white">2. Supplier Verification</h3>
            <p class="mt-2.5 text-sm leading-relaxed text-[#b1debe]">
              Structured business and identity review workflows where applicable—kept distinct from
              marketing visibility.
            </p>
          </article>
          <article class="rounded-3xl border border-[#0a3f48]/15 bg-white p-6 text-[#032329] md:p-7">
            <h3 class="type-h3-card text-[#0a3f48]">3. Payment Eligibility</h3>
            <p class="mt-2.5 text-sm leading-relaxed text-[#1f5862]">
              Determined per corridor, currency, customer, purpose, compliance screening and
              supported payment provider availability.
            </p>
          </article>
        </div>
      </div>
    </section>

    <!-- Privacy & Access + Transaction Integrity + Compliance Workflows -->
    <section class="px-2 md:px-6">
      <div class="mx-auto grid max-w-[1340px] grid-cols-1 gap-6 md:grid-cols-3">
        <article class="rounded-3xl border border-[#0a3f48]/15 bg-white p-7">
          <EyeOff class="h-6 w-6 text-[#0a3f48]" />
          <h3 class="mt-4 text-xl font-semibold text-[#0a3f48]">Privacy and Access</h3>
          <ul class="mt-4 space-y-2 text-sm text-[#1f5862]">
            <li class="flex items-start gap-2">
              <CheckCircle2 class="mt-0.5 h-4 w-4 shrink-0 text-[#0a3f48]" />
              <span>Supplier public visibility is optional and configurable.</span>
            </li>
            <li class="flex items-start gap-2">
              <CheckCircle2 class="mt-0.5 h-4 w-4 shrink-0 text-[#0a3f48]" />
              <span>Private supplier engagements are hidden from competitors.</span>
            </li>
            <li class="flex items-start gap-2">
              <CheckCircle2 class="mt-0.5 h-4 w-4 shrink-0 text-[#0a3f48]" />
              <span>Commercial records and bank details stay private by default.</span>
            </li>
          </ul>
        </article>

        <article class="rounded-3xl border border-[#0a3f48]/15 bg-white p-7">
          <FileCheck2 class="h-6 w-6 text-[#0a3f48]" />
          <h3 class="mt-4 text-xl font-semibold text-[#0a3f48]">Transaction Integrity</h3>
          <ul class="mt-4 space-y-2 text-sm text-[#1f5862]">
            <li class="flex items-start gap-2">
              <CheckCircle2 class="mt-0.5 h-4 w-4 shrink-0 text-[#0a3f48]" />
              <span>Payment status visibility and supplier-specific records.</span>
            </li>
            <li class="flex items-start gap-2">
              <CheckCircle2 class="mt-0.5 h-4 w-4 shrink-0 text-[#0a3f48]" />
              <span>Supporting documents, confirmation and reconciliation.</span>
            </li>
            <li class="flex items-start gap-2">
              <CheckCircle2 class="mt-0.5 h-4 w-4 shrink-0 text-[#0a3f48]" />
              <span>Human review for relevant transaction exceptions.</span>
            </li>
          </ul>
        </article>

        <article class="flex flex-col justify-between rounded-3xl bg-[#032329] p-7 text-white">
          <div>
            <ShieldAlert class="h-6 w-6 text-[#81f271]" />
            <h3 class="mt-4 text-xl font-semibold text-white">Compliance Workflows & Orbit Oversight</h3>
            <p class="mt-3 text-sm leading-relaxed text-[#b1debe]">
              Transactions may require verification, screening, supporting documentation and
              additional review depending on the parties, corridor and transaction. Orbit Risk &
              Compliance highlights document and beneficiary discrepancies for human review—without
              independently certifying suppliers or replacing compliance decisions.
            </p>
          </div>
          <div class="mt-6">
            <ActionButton variant="secondary" to="/orbit">
              Inspect Orbit Risk Controls
            </ActionButton>
          </div>
        </article>
      </div>
    </section>

    <TrustComplianceSection />

    <CtaBannerSection
      headline="A MORE TRANSPARENT WAY TO ORGANISE TRADE."
      primary-label="Explore the Platform"
      primary-to="/platform"
    />
  </LandingLayout>
</template>
