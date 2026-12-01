<script setup lang="ts">
import { ref } from 'vue'
import type { AccountType } from '@/types/landing'
import LandingLayout from '@/layouts/LandingLayout.vue'
import HeroSection from '@/components/sections/HeroSection.vue'
import PlatformIntroSection from '@/components/sections/PlatformIntroSection.vue'
import HowItWorksSection from '@/components/sections/HowItWorksSection.vue'
import DealArenaSection from '@/components/sections/DealArenaSection.vue'
import GlobalTradeSection from '@/components/sections/GlobalTradeSection.vue'
import AccountExperiencesSection from '@/components/sections/AccountExperiencesSection.vue'
import TrustComplianceSection from '@/components/sections/TrustComplianceSection.vue'
import ClosingCtaSection from '@/components/sections/ClosingCtaSection.vue'
import ActionModal, { type ModalKind } from '@/components/modals/ActionModal.vue'

const activeModal = ref<ModalKind>(null)
const defaultAccount = ref<AccountType>('business')

function openAuth(mode: 'login' | 'signup', accountType?: AccountType) {
  if (accountType) defaultAccount.value = accountType
  activeModal.value = mode
}
</script>

<template>
  <LandingLayout
    @open-auth="openAuth"
    @open-contact="activeModal = 'contact'"
    @open-legal="activeModal = 'legal'"
  >
    <HeroSection @open-auth="openAuth" />
    <PlatformIntroSection />
    <HowItWorksSection @open-auth="openAuth" />
    <DealArenaSection />
    <GlobalTradeSection />
    <AccountExperiencesSection @open-auth="openAuth" />
    <TrustComplianceSection />
    <ClosingCtaSection
      @open-auth="openAuth"
      @open-contact="activeModal = 'contact'"
    />
  </LandingLayout>

  <ActionModal
    :kind="activeModal"
    :default-account="defaultAccount"
    @close="activeModal = null"
  />
</template>
