<script setup lang="ts">
import { useAuthModal } from '@/composables/useAuthModal'
import LandingLayout from '@/layouts/LandingLayout.vue'
import SubpageHero from '@/components/sections/SubpageHero.vue'
import LegalDocumentSection from '@/components/sections/LegalDocumentSection.vue'
import CtaBannerSection from '@/components/sections/CtaBannerSection.vue'
import privacyMarkdown from '@/data/privacy.md?raw'

const { openAuth } = useAuthModal()
</script>

<template>
  <LandingLayout>
    <SubpageHero
      eyebrow="Legal · Privacy"
      title="INSHIPPA PRIVACY POLICY."
      subtitle="How Inshippa collects, uses, stores, shares and protects personal information across our website, Personal and Business accounts, Supplier Network, Deal Arena and Inshippa Pay workflows."
      @open-auth="openAuth"
    />

    <LegalDocumentSection :markdown="privacyMarkdown" />

    <CtaBannerSection
      headline="HAVE A PRIVACY QUESTION?"
      copy="Contact the Inshippa team regarding your privacy rights, account records or data protection inquiries."
      primary-label="Contact Us"
      primary-to="/contact"
    />
  </LandingLayout>
</template>
