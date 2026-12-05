<script setup lang="ts">
import { ArrowRight, Check, Lock, Search, UserPlus } from 'lucide-vue-next'
import { useAuthModal } from '@/composables/useAuthModal'
import LandingLayout from '@/layouts/LandingLayout.vue'
import SubpageHero from '@/components/sections/SubpageHero.vue'
import ActionButton from '@/components/buttons/ActionButton.vue'
import CtaBannerSection from '@/components/sections/CtaBannerSection.vue'

const { openAuth } = useAuthModal()

const profileFields = [
  'Trading name',
  'Business category',
  'Location',
  'Products and services',
  'Public business description',
  'Designated public contact details',
  'Applicable verification status',
]
</script>

<template>
  <LandingLayout>
    <SubpageHero
      eyebrow="Supplier Network"
      title="YOUR SUPPLIERS. YOUR NETWORK. YOUR GLOBAL REACH."
      subtitle="Bring existing suppliers onto Inshippa or discover suppliers who choose to make their businesses publicly visible. Organise supplier relationships around the purchases and sourcing activities that matter to you."
      @open-auth="openAuth"
    >
      <template #actions>
        <ActionButton variant="primary" size="lg" to="/platform">
          <span>Explore Inshippa</span>
          <ArrowRight class="h-4 w-4" />
        </ActionButton>
        <ActionButton variant="secondary" size="lg" to="/platform/trade-management">
          Learn How It Works
        </ActionButton>
      </template>

      <template #visual>
        <div class="rounded-2xl border border-[#87aeb5]/35 bg-[#07353d]/80 p-5 text-left">
          <div class="flex items-center justify-between rounded-xl bg-[#032329] p-4">
            <div>
              <p class="text-xs font-semibold text-[#81f271]">Private Supplier Relationship</p>
              <p class="text-sm font-semibold text-white">Invited Existing Partner</p>
            </div>
            <UserPlus class="h-5 w-5 text-[#81f271]" />
          </div>
          <div class="mt-3 flex items-center justify-between rounded-xl bg-[#032329] p-4">
            <div>
              <p class="text-xs font-semibold text-[#b1debe]">Opt-In Public Profile</p>
              <p class="text-sm font-semibold text-white">Public Supplier Discovery</p>
            </div>
            <Search class="h-5 w-5 text-[#b1debe]" />
          </div>
        </div>
      </template>
    </SubpageHero>

    <!-- Existing & Public Discovery Split -->
    <section class="px-2 md:px-6">
      <div class="mx-auto grid max-w-[1340px] grid-cols-1 gap-6 md:grid-cols-2">
        <article class="rounded-3xl bg-[#032329] p-7 text-white md:p-10">
          <span class="text-xs font-semibold uppercase tracking-wider text-[#81f271]">
            Existing Relationships
          </span>
          <h2 class="type-h3-dark mt-3 text-white">START WITH THE SUPPLIERS YOU ALREADY KNOW.</h2>
          <p class="type-body mt-3 text-[#b1debe]">
            You do not have to find a supplier through a marketplace to use Inshippa. Invite
            suppliers you already work with and organise your commercial engagement through the
            platform.
          </p>
          <ul class="mt-6 space-y-2.5 text-sm text-[#eef8fa]">
            <li
              v-for="item in [
                'Direct supplier invitations',
                'Supplier onboarding and workspace claiming',
                'Private supplier relationships invisible to third parties',
                'Supplier engagement anchored inside each purchase workflow',
              ]"
              :key="item"
              class="flex items-start gap-2.5"
            >
              <Check class="mt-0.5 h-4 w-4 shrink-0 text-[#81f271]" />
              <span>{{ item }}</span>
            </li>
          </ul>
        </article>

        <article class="rounded-3xl border border-[#0a3f48]/12 bg-[#e5fcd3] p-7 text-[#032329] md:p-10">
          <span class="text-xs font-semibold uppercase tracking-wider text-[#1f5862]">
            Opt-In Discovery
          </span>
          <h2 class="type-h3-dark mt-3 text-[#0a3f48]">DISCOVER SUPPLIERS OPEN TO NEW BUSINESS.</h2>
          <p class="type-body mt-3 text-[#1f5862]">
            Explore public supplier profiles from businesses that have chosen to participate in
            Inshippa's supplier discovery experience.
          </p>
          <div class="mt-5 flex flex-wrap gap-2">
            <span
              v-for="field in profileFields"
              :key="field"
              class="rounded-full border border-[#0a3f48]/15 bg-white/80 px-3 py-1 text-xs font-semibold text-[#0a3f48]"
            >
              {{ field }}
            </span>
          </div>
          <p class="mt-5 rounded-2xl bg-[#0a3f48] p-4 text-xs leading-relaxed text-[#eef8fa]">
            <strong class="text-[#81f271]">Important status distinction:</strong> Public
            visibility, supplier verification and payment eligibility are separate statuses. A public
            listing is not a guarantee of product quality, stock, authenticity or payment eligibility.
          </p>
        </article>
      </div>
    </section>

    <!-- Supplier Control & Connected to Deal Arena -->
    <section class="px-2 md:px-6">
      <div class="mx-auto grid max-w-[1340px] grid-cols-1 gap-6 md:grid-cols-2">
        <article class="rounded-3xl border border-[#0a3f48]/15 bg-white p-7 md:p-9">
          <Lock class="h-7 w-7 text-[#0a3f48]" />
          <h2 class="type-h3-dark mt-4 text-[#0a3f48]">SUPPLIERS CONTROL THEIR PUBLIC PRESENCE.</h2>
          <p class="type-body mt-3 text-[#1f5862]">
            Supplier participation in public discovery is optional. Suppliers choose which profile
            information to make public and can change or withdraw visibility at any time.
          </p>
          <p class="type-body mt-3 text-[#1f5862]">
            Commercial conversations, private buyer relationships, quotations, bank details, identity
            documents and transaction records remain private by default.
          </p>
        </article>

        <article class="bento-card-dark flex flex-col justify-between p-7 text-white md:p-9">
          <div>
            <span class="text-xs font-semibold uppercase tracking-wider text-[#81f271]">
              Next Step in Sourcing
            </span>
            <h2 class="type-h3-dark mt-3 text-white">
              FROM SUPPLIER DISCOVERY TO COMMERCIAL ENGAGEMENT.
            </h2>
            <p class="type-body mt-3 text-[#b1debe]">
              Once connected, suppliers can participate in relevant buyer engagements, respond to
              sourcing requirements and manage private commercial conversations inside Deal Arena—with
              Orbit Sourcing Intelligence helping match capabilities and surface supplier profile
              insights.
            </p>
          </div>
          <div class="mt-6 flex flex-wrap gap-3">
            <ActionButton variant="primary" to="/platform/deal-arena">
              <span>Explore Deal Arena</span>
              <ArrowRight class="h-4 w-4" />
            </ActionButton>
            <ActionButton variant="secondary" to="/orbit">
              Orbit Sourcing
            </ActionButton>
          </div>
        </article>
      </div>
    </section>

    <CtaBannerSection
      headline="BRING YOUR SUPPLIERS INTO ONE CONNECTED NETWORK."
      primary-label="Get Started"
      @primary-click="openAuth('signup')"
    />
  </LandingLayout>
</template>
