<script setup lang="ts">
import { ArrowRight, CheckCircle2 } from 'lucide-vue-next'
import { useAuthModal } from '@/composables/useAuthModal'
import LandingLayout from '@/layouts/LandingLayout.vue'
import SubpageHero from '@/components/sections/SubpageHero.vue'
import ActionButton from '@/components/buttons/ActionButton.vue'
import CtaBannerSection from '@/components/sections/CtaBannerSection.vue'

const { openAuth } = useAuthModal()

const productAreas = [
  'Global trade infrastructure',
  'Supplier networks',
  'Procurement and sourcing workflows',
  'Cross-border payment coordination',
  'Shipping and Logistics cordination',
  'Trade intelligence and automation',
]
</script>

<template>
  <LandingLayout>
    <SubpageHero
      eyebrow="Careers"
      title="HELP BUILD THE FUTURE OF GLOBAL TRADE."
      subtitle="We are working towards a more connected way for people and businesses to organise international trade. If you are interested in building technology that solves meaningful problems, we would like to hear from you."
      @open-auth="openAuth"
    />

    <section class="px-2 md:px-6">
      <div class="mx-auto grid max-w-[1340px] grid-cols-1 gap-6 md:grid-cols-2">
        <article class="rounded-3xl bg-[#032329] p-7 text-white md:p-9">
          <h2 class="type-h3-dark text-white">WHAT WE ARE BUILDING.</h2>
          <ul class="mt-5 space-y-3 text-sm text-[#eef8fa] md:text-base">
            <li
              v-for="area in productAreas"
              :key="area"
              class="flex items-center gap-3"
            >
              <CheckCircle2 class="h-4 w-4 shrink-0 text-[#81f271]" />
              <span>{{ area }}</span>
            </li>
          </ul>
        </article>

        <article class="rounded-3xl bg-[#e5fcd3] p-7 text-[#032329] md:p-9">
          <h2 class="type-h3-dark text-[#0a3f48]">OPEN OPPORTUNITIES & INTEREST.</h2>
          <p class="type-body mt-3 text-[#1f5862]">
            There are no published role listings at this time. If you are interested in contributing
            across engineering, product, trade operations or partnerships, share an expression of
            interest through our contact page.
          </p>
          <div class="mt-6">
            <ActionButton variant="primary" to="/contact">
              <span>Express Interest</span>
              <ArrowRight class="h-4 w-4" />
            </ActionButton>
          </div>
        </article>
      </div>
    </section>

    <CtaBannerSection
      headline="LET'S BUILD SOMETHING MEANINGFUL."
      primary-label="Contact Us"
      primary-to="/contact"
    />
  </LandingLayout>
</template>
