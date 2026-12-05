<script setup lang="ts">
import { ArrowRight, CreditCard, FolderKanban, GitFork, Users } from 'lucide-vue-next'
import { useAuthModal } from '@/composables/useAuthModal'
import LandingLayout from '@/layouts/LandingLayout.vue'
import SubpageHero from '@/components/sections/SubpageHero.vue'
import ActionButton from '@/components/buttons/ActionButton.vue'
import CtaBannerSection from '@/components/sections/CtaBannerSection.vue'

const { openAuth } = useAuthModal()

const modules = [
  {
    title: 'Supplier Network',
    copy: 'Bring existing suppliers into your workflow and discover suppliers who choose to make their profiles publicly available.',
    cta: 'Explore Supplier Network',
    to: '/platform/supplier-network',
    icon: Users,
    variant: 'dark',
  },
  {
    title: 'Deal Arena',
    copy: 'Create sourcing projects, invite suppliers, manage private negotiations and compare multiple offers.',
    cta: 'Explore Deal Arena',
    to: '/platform/deal-arena',
    icon: GitFork,
    variant: 'dark',
  },
  {
    title: 'Inshippa Pay',
    copy: 'Coordinate eligible international payments through available payment infrastructure linked to supplier orders.',
    cta: 'Explore Inshippa Pay',
    to: '/platform/payments',
    icon: CreditCard,
    variant: 'mint',
  },
  {
    title: 'Trade Management',
    copy: 'Organise quotations, purchase records, transaction documents, payment progress and fulfilment updates.',
    cta: 'Explore Trade Management',
    to: '/platform/trade-management',
    icon: FolderKanban,
    variant: 'mint',
  },
]
</script>

<template>
  <LandingLayout>
    <SubpageHero
      eyebrow="Platform Overview"
      title="ONE PLATFORM FOR THE COMPLETE TRADE TRANSACTION."
      subtitle="From supplier discovery and sourcing to payment coordination and trade records, Inshippa brings the important parts of international purchasing together."
      @open-auth="openAuth"
    >
      <template #actions>
        <ActionButton variant="primary" size="lg" @click="openAuth('signup')">
          <span>Get Started</span>
          <ArrowRight class="h-4 w-4" />
        </ActionButton>
        <ActionButton variant="secondary" size="lg" to="/solutions">
          Explore Solutions
        </ActionButton>
      </template>

      <template #visual>
        <div class="rounded-2xl border border-[#87aeb5]/35 bg-[#07353d]/80 p-5 text-left">
          <p class="text-xs font-semibold uppercase tracking-wider text-[#81f271]">
            Connected Transaction Flow
          </p>
          <div class="mt-4 space-y-2.5 text-sm">
            <div class="flex items-center justify-between rounded-xl bg-[#032329] px-4 py-3">
              <span class="font-medium text-white">1. Supplier Engagement</span>
              <span class="text-xs text-[#81f271]">Supplier Network</span>
            </div>
            <div class="flex items-center justify-between rounded-xl bg-[#032329] px-4 py-3">
              <span class="font-medium text-white">2. Multi-Supplier Sourcing</span>
              <span class="text-xs text-[#81f271]">Deal Arena</span>
            </div>
            <div class="flex items-center justify-between rounded-xl bg-[#032329] px-4 py-3">
              <span class="font-medium text-white">3. Eligible Payment Route</span>
              <span class="text-xs text-[#81f271]">Inshippa Pay</span>
            </div>
            <div class="flex items-center justify-between rounded-xl bg-[#032329] px-4 py-3">
              <span class="font-medium text-white">4. Documents & Fulfilment</span>
              <span class="text-xs text-[#81f271]">Trade Management</span>
            </div>
          </div>
        </div>
      </template>
    </SubpageHero>

    <!-- Why Inshippa -->
    <section class="px-2 md:px-6">
      <div class="mx-auto max-w-[900px]">
        <h2 class="type-h2 text-[#0a3f48]">TRADE IS MORE THAN A PAYMENT.</h2>
        <p class="type-body-lg mt-4 text-[#1f5862]">
          A supplier transaction involves multiple decisions and interactions. Buyers need to
          identify suppliers, obtain quotations, agree on commercial terms, organise payments and
          follow fulfilment.
        </p>
        <p class="type-body mt-3 text-[#1f5862]">
          When these activities are disconnected across messaging threads, spreadsheets and separate
          payment tools, visibility and coordination become harder. Inshippa provides a connected
          environment for organising these activities around the purchase itself.
        </p>
      </div>
    </section>

    <!-- Four Substantial Platform Modules -->
    <section class="px-2 md:px-6">
      <div class="mx-auto grid max-w-[1340px] grid-cols-1 gap-5 md:grid-cols-2">
        <article
          v-for="mod in modules"
          :key="mod.title"
          class="flex flex-col justify-between rounded-3xl p-7 md:p-9"
          :class="
            mod.variant === 'dark'
              ? 'bento-card-dark text-white'
              : 'border border-[#0a3f48]/10 bg-[#e5fcd3] text-[#032329]'
          "
        >
          <div>
            <span
              class="flex h-12 w-12 items-center justify-center rounded-full"
              :class="
                mod.variant === 'dark'
                  ? 'bg-[#0a3f48] text-[#81f271]'
                  : 'bg-[#0a3f48] text-[#81f271]'
              "
            >
              <component :is="mod.icon" class="h-5 w-5" />
            </span>
            <h3
              class="type-h3-dark mt-5"
              :class="mod.variant === 'dark' ? 'text-white' : 'text-[#0a3f48]'"
            >
              {{ mod.title }}
            </h3>
            <p
              class="type-body mt-2.5"
              :class="mod.variant === 'dark' ? 'text-[#b1debe]' : 'text-[#1f5862]'"
            >
              {{ mod.copy }}
            </p>
          </div>
          <div class="mt-7">
            <ActionButton variant="primary" :to="mod.to">
              <span>{{ mod.cta }}</span>
              <ArrowRight class="h-4 w-4" />
            </ActionButton>
          </div>
        </article>
      </div>

      <!-- Inshippa Orbit Intelligence Layer -->
      <div
        class="mx-auto mt-5 flex max-w-[1340px] flex-col items-start justify-between gap-6 rounded-3xl border border-[#81f271]/40 bg-[#032329] p-7 text-white md:flex-row md:items-center md:p-9"
      >
        <div class="max-w-[760px]">
          <span class="text-xs font-semibold uppercase tracking-wider text-[#81f271]">
            Intelligence Layer · Inshippa Orbit
          </span>
          <h3 class="type-h3-dark mt-2 text-white">POWERED BY INSHIPPA ORBIT TRADE INTELLIGENCE.</h3>
          <p class="type-body mt-2.5 text-[#b1debe]">
            Orbit connects Document, Sourcing, Risk & Compliance, Payment, Logistics, Concierge and
            Trade Analytics capabilities across every platform module—reading multilingual trade files
            and flagging discrepancies for team review.
          </p>
        </div>
        <ActionButton variant="primary" to="/orbit" class="shrink-0">
          <span>Explore Inshippa Orbit</span>
          <ArrowRight class="h-4 w-4" />
        </ActionButton>
      </div>
    </section>

    <!-- Two Account Experiences -->
    <section class="rounded-section bg-[#032329] px-6 py-12 text-white md:px-12 md:py-14">
      <div class="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div class="max-w-[700px]">
          <span class="text-xs font-semibold uppercase tracking-wider text-[#81f271]">
            Two Account Experiences
          </span>
          <h2 class="type-h2 mt-2 text-white">PERSONAL AND BUSINESS ON ONE PLATFORM.</h2>
          <p class="type-body mt-3 text-[#b1debe]">
            Personal and Business accounts serve different purchasing and commercial needs while
            belonging to the same connected Inshippa infrastructure.
          </p>
        </div>
        <ActionButton variant="primary" size="lg" to="/solutions" class="shrink-0">
          <span>Compare Solutions</span>
          <ArrowRight class="h-4 w-4" />
        </ActionButton>
      </div>
    </section>

    <CtaBannerSection
      headline="BRING YOUR INTERNATIONAL PURCHASES INTO ONE CONNECTED WORKFLOW."
      primary-label="Get Started"
      @primary-click="openAuth('signup')"
    />
  </LandingLayout>
</template>
