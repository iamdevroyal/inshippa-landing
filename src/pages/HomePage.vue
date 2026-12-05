<script setup lang="ts">
import { useAuthModal } from '@/composables/useAuthModal'
import LandingLayout from '@/layouts/LandingLayout.vue'
import HeroSection from '@/components/sections/HeroSection.vue'
import PlatformIntroSection from '@/components/sections/PlatformIntroSection.vue'
import OrbitShowcaseSection from '@/components/sections/OrbitShowcaseSection.vue'
import HowItWorksSection from '@/components/sections/HowItWorksSection.vue'
import DealArenaSection from '@/components/sections/DealArenaSection.vue'
import GlobalTradeSection from '@/components/sections/GlobalTradeSection.vue'
import AccountExperiencesSection from '@/components/sections/AccountExperiencesSection.vue'
import TrustComplianceSection from '@/components/sections/TrustComplianceSection.vue'
import ClosingCtaSection from '@/components/sections/ClosingCtaSection.vue'

const { openAuth } = useAuthModal()
</script>

<template>
  <LandingLayout>
    <HeroSection @open-auth="openAuth" />
    <PlatformIntroSection />
    <OrbitShowcaseSection />
    <HowItWorksSection @open-auth="openAuth" />
    <DealArenaSection />
    <GlobalTradeSection />
    <AccountExperiencesSection @open-auth="openAuth" />
    <TrustComplianceSection />
    <ClosingCtaSection @open-auth="openAuth" />
  </LandingLayout>
</template>
