<script setup lang="ts">
import { ArrowRight } from 'lucide-vue-next'
import { HERO_CAPABILITY_CARDS } from '@/data/landingContent'
import SiteHeader from '@/components/navigation/SiteHeader.vue'
import ActionButton from '@/components/buttons/ActionButton.vue'
import GlobeVideo from '@/components/media/GlobeVideo.vue'
import CapabilityStatCard from '@/components/cards/CapabilityStatCard.vue'

const emit = defineEmits<{
  openAuth: [mode: 'login' | 'signup']
}>()
</script>

<template>
  <section id="top" class="rounded-section hero-radial-bg relative overflow-hidden text-white">
    <SiteHeader @open-auth="emit('openAuth', $event)" />

    <div class="mx-auto max-w-[1385px] px-4 pb-6 pt-8 text-center md:px-10 md:pb-8 md:pt-12">
      <h1 class="type-display mx-auto max-w-[780px] text-white">
        YOUR GATEWAY TO<br />GLOBAL TRADE.
      </h1>

      <p class="type-hero-subtitle mx-auto mt-4 max-w-[700px] text-[#b1debe]">
        Coordinate global trade, facilitate eligible cross-border supplier payments and automate
        sourcing, documents and fulfilment tracking with Inshippa Orbit.
      </p>

      <div class="relative z-20 mt-6 flex flex-wrap items-center justify-center gap-3 md:mt-7">
        <ActionButton variant="primary" size="lg" @click="emit('openAuth', 'signup')">
          <span>Get Started</span>
          <ArrowRight class="h-4 w-4" />
        </ActionButton>
        <ActionButton variant="secondary" size="lg" to="/platform">
          Explore Inshippa
        </ActionButton>
      </div>
    </div>

    <!-- Full-width hero globe stage + capability cards overlaid across lower globe (Neema proportions) -->
    <div class="relative -mt-2 md:-mt-4">
      <GlobeVideo mode="hero" />

      <div
        id="global-reach"
        class="relative z-20 mx-auto -mt-28 max-w-[1385px] px-4 pb-6 text-left sm:-mt-32 md:-mt-40 md:px-10 md:pb-8 lg:-mt-44"
      >
        <div class="grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
          <CapabilityStatCard
            v-for="card in HERO_CAPABILITY_CARDS"
            :key="card.id"
            :item="card"
          />
        </div>
      </div>
    </div>
  </section>
</template>
