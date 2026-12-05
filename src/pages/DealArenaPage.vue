<script setup lang="ts">
import { ArrowRight, CheckCircle2 } from 'lucide-vue-next'
import { useAuthModal } from '@/composables/useAuthModal'
import LandingLayout from '@/layouts/LandingLayout.vue'
import SubpageHero from '@/components/sections/SubpageHero.vue'
import DealArenaSection from '@/components/sections/DealArenaSection.vue'
import ActionButton from '@/components/buttons/ActionButton.vue'
import CtaBannerSection from '@/components/sections/CtaBannerSection.vue'

const { openAuth } = useAuthModal()
</script>

<template>
  <LandingLayout>
    <SubpageHero
      eyebrow="Deal Arena"
      title="ONE SOURCING PROJECT. MULTIPLE SUPPLIERS. BETTER CONTROL."
      subtitle="Manage complex supplier sourcing through one organised workspace. Invite multiple suppliers, compare quotations, negotiate privately and award purchases across one or several suppliers."
      @open-auth="openAuth"
    >
      <template #actions>
        <ActionButton variant="primary" size="lg" to="/solutions/business">
          <span>Explore Business</span>
          <ArrowRight class="h-4 w-4" />
        </ActionButton>
        <ActionButton variant="secondary" size="lg" to="/platform/trade-management">
          See How It Works
        </ActionButton>
      </template>
    </SubpageHero>

    <!-- Sourcing Challenge + Create Project -->
    <section class="px-2 md:px-6">
      <div class="mx-auto grid max-w-[1340px] grid-cols-1 gap-6 md:grid-cols-2">
        <article class="rounded-3xl border border-[#0a3f48]/12 bg-[#e5fcd3] p-7 text-[#032329] md:p-9">
          <h2 class="type-h3-dark text-[#0a3f48]">COMPLEX SOURCING DESERVES A BETTER WORKFLOW.</h2>
          <p class="type-body mt-3 text-[#1f5862]">
            When a purchase involves multiple suppliers, product lines, quotations and commercial
            discussions, managing everything across disconnected channels becomes hard to control.
            Deal Arena gives the buyer one parent sourcing project with separate supplier
            engagements—assisted by Orbit quotation comparison and document reconciliation.
          </p>
          <div class="mt-5">
            <ActionButton variant="outline" to="/orbit">
              <span>See Orbit Sourcing & Document Intelligence</span>
              <ArrowRight class="h-4 w-4" />
            </ActionButton>
          </div>
        </article>

        <article class="rounded-3xl bg-[#032329] p-7 text-white md:p-9">
          <h2 class="type-h3-dark text-white">START WITH ONE CLEAR REQUIREMENT.</h2>
          <ul class="mt-4 space-y-2.5 text-sm text-[#eef8fa]">
            <li
              v-for="item in [
                'Products or services required',
                'Quantities and technical specifications',
                'Relevant commercial terms',
                'Delivery or fulfilment expectations',
                'Invited existing or discovered suppliers',
              ]"
              :key="item"
              class="flex items-center gap-2.5"
            >
              <CheckCircle2 class="h-4 w-4 shrink-0 text-[#81f271]" />
              <span>{{ item }}</span>
            </li>
          </ul>
        </article>
      </div>
    </section>

    <!-- Full Interactive Private Lane Visual Showcase -->
    <DealArenaSection />

    <!-- Consolidated Comparison, Full/Split Awards, Separate Transactions -->
    <section class="px-2 md:px-6">
      <div class="mx-auto grid max-w-[1340px] grid-cols-1 gap-5 md:grid-cols-3">
        <article class="security-mint-card p-6 md:p-7">
          <h3 class="type-h3-card text-[#0a3f48]">Compare Offers in One Consolidated View</h3>
          <p class="type-body mt-2.5 text-[#1f5862]">
            Evaluate unit price, total price, MOQ, commercial terms, delivery timelines and
            supporting documents side by side without exposing competing suppliers.
          </p>
        </article>

        <article class="security-mint-card p-6 md:p-7">
          <h3 class="type-h3-card text-[#0a3f48]">Full or Split Awards Across Suppliers</h3>
          <p class="type-body mt-2.5 text-[#1f5862]">
            Award the entire requirement to a single supplier or split product lines and quantities
            across multiple suppliers in one project.
          </p>
        </article>

        <article class="security-mint-card p-6 md:p-7">
          <h3 class="type-h3-card text-[#0a3f48]">Separate Orders. One Project View.</h3>
          <p class="type-body mt-2.5 text-[#1f5862]">
            Each awarded supplier gets its own order, beneficiary, payment workflow, documents and
            fulfilment log while the parent project consolidates progress.
          </p>
        </article>
      </div>
    </section>

    <CtaBannerSection
      headline="BRING YOUR NEXT SOURCING PROJECT INTO DEAL ARENA."
      primary-label="Get Started"
      @primary-click="openAuth('signup', 'business')"
    />
  </LandingLayout>
</template>
