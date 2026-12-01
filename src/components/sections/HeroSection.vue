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
  <section id="top" class="rounded-section hero-radial-bg relative text-white">
    <SiteHeader @open-auth="emit('openAuth', $event)" />

    <div class="mx-auto max-w-[1385px] px-4 pb-6 pt-12 text-center md:px-12 md:pb-10 md:pt-16">
      <h1 class="type-display mx-auto max-w-[780px] text-white">
        YOUR GATEWAY TO<br />GLOBAL TRADE.
      </h1>

      <p class="type-hero-subtitle mx-auto mt-5 max-w-[680px] text-[#b1debe]">
        Connect with suppliers, organise international purchases and manage cross-border trade
        payments through one connected platform.
      </p>

      <div class="relative z-20 mt-7 flex flex-wrap items-center justify-center gap-3 md:mt-8">
        <ActionButton variant="primary" size="lg" @click="emit('openAuth', 'signup')">
          <span>Get Started</span>
          <ArrowRight class="h-4 w-4" />
        </ActionButton>
        <ActionButton variant="secondary" size="lg" to="/platform">
          Explore the Platform
        </ActionButton>
      </div>

      <!-- Globe Visual + Frosted Capability Cards anchored across lower hero -->
      <div class="relative mt-4 md:mt-6">
        <GlobeVideo />

        <div
          id="global-reach"
          class="relative z-10 -mt-6 grid grid-cols-2 gap-3 text-left md:-mt-10 md:gap-4 lg:-mt-16 lg:grid-cols-4"
        >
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
