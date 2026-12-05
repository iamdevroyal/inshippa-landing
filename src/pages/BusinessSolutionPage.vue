<script setup lang="ts">
import { ArrowRight, CheckCircle2, ShieldCheck, Users } from 'lucide-vue-next'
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
      eyebrow="Solutions · Business"
      title="A MORE CONNECTED WAY TO MANAGE GLOBAL TRADE."
      subtitle="Bring supplier relationships, commercial sourcing, quotations, purchase coordination, payment workflows and trade records into one business environment."
      @open-auth="openAuth"
    >
      <template #actions>
        <ActionButton variant="primary" size="lg" @click="openAuth('signup', 'business')">
          <span>Get Started</span>
          <ArrowRight class="h-4 w-4" />
        </ActionButton>
        <ActionButton variant="secondary" size="lg" to="/contact">
          Talk to Our Team
        </ActionButton>
      </template>
    </SubpageHero>

    <!-- Supplier Relationships + Commercial Coordination + Business Controls -->
    <section class="px-2 md:px-6">
      <div class="mx-auto grid max-w-[1340px] grid-cols-1 gap-5 md:grid-cols-3">
        <article class="rounded-3xl bg-[#032329] p-7 text-white">
          <Users class="h-6 w-6 text-[#81f271]" />
          <h2 class="type-h3-card mt-4 text-white">Supplier Relationships</h2>
          <ul class="mt-4 space-y-2 text-sm text-[#eef8fa]/90">
            <li
              v-for="item in [
                'Business supplier onboarding',
                'Existing supplier invitations',
                'Structured Supplier Network',
                'Opt-in public discovery where available',
                'Centralised supplier information management',
              ]"
              :key="item"
              class="flex items-start gap-2"
            >
              <CheckCircle2 class="mt-0.5 h-4 w-4 shrink-0 text-[#81f271]" />
              <span>{{ item }}</span>
            </li>
          </ul>
        </article>

        <article class="rounded-3xl bg-[#e5fcd3] p-7 text-[#032329]">
          <h2 class="type-h3-card text-[#0a3f48]">Commercial Coordination</h2>
          <ul class="mt-4 space-y-2 text-sm text-[#1f5862]">
            <li
              v-for="item in [
                'Structured quotations & private negotiations',
                'Consolidated buyer offer comparison',
                'Full or split purchase awards',
                'Separate supplier orders',
                'Supplier-specific payment & fulfilment logs',
              ]"
              :key="item"
              class="flex items-start gap-2"
            >
              <CheckCircle2 class="mt-0.5 h-4 w-4 shrink-0 text-[#0a3f48]" />
              <span>{{ item }}</span>
            </li>
          </ul>
        </article>

        <article class="rounded-3xl border border-[#0a3f48]/15 bg-white p-7 text-[#032329]">
          <ShieldCheck class="h-6 w-6 text-[#0a3f48]" />
          <h2 class="type-h3-card mt-4 text-[#0a3f48]">Business Controls</h2>
          <ul class="mt-4 space-y-2 text-sm text-[#1f5862]">
            <li
              v-for="item in [
                'Business verification (KYB)',
                'Team participation, roles & permissions',
                'Internal purchase approval workflows',
                'End-to-end transaction visibility & reporting',
              ]"
              :key="item"
              class="flex items-start gap-2"
            >
              <CheckCircle2 class="mt-0.5 h-4 w-4 shrink-0 text-[#0a3f48]" />
              <span>{{ item }}</span>
            </li>
          </ul>
          <p class="mt-4 text-xs text-[#2b5c64]">
            Connected eligible payment workflows link directly to each supplier-specific order,
            supported by
            <RouterLink to="/orbit" class="font-semibold text-[#0a3f48] underline underline-offset-2">
              Inshippa Orbit
            </RouterLink>
            analytics and proactive discrepancy checks.
          </p>
        </article>
      </div>
    </section>

    <!-- Multi-Supplier Sourcing Section -->
    <div class="px-2 md:px-6">
      <div class="mx-auto max-w-[1340px]">
        <h2 class="type-h2 text-[#0a3f48]">SOURCE FROM MULTIPLE SUPPLIERS WITHOUT LOSING CONTROL.</h2>
        <p class="type-body-lg mt-3 max-w-[720px] text-[#1f5862]">
          Deal Arena gives business teams one parent sourcing project with isolated private supplier
          lanes and split-award order generation.
        </p>
      </div>
    </div>

    <DealArenaSection />

    <CtaBannerSection
      headline="BRING YOUR SUPPLIER OPERATIONS INTO ONE BUSINESS WORKSPACE."
      primary-label="Get Started"
      @primary-click="openAuth('signup', 'business')"
    />
  </LandingLayout>
</template>
