<script setup lang="ts">
import { useAuthModal } from '@/composables/useAuthModal'
import LandingLayout from '@/layouts/LandingLayout.vue'
import SubpageHero from '@/components/sections/SubpageHero.vue'
import LegalDocumentSection from '@/components/sections/LegalDocumentSection.vue'
import CtaBannerSection from '@/components/sections/CtaBannerSection.vue'
import termsMarkdown from '@/data/terms.md?raw'

const { openAuth } = useAuthModal()
</script>

<template>
  <LandingLayout>
    <SubpageHero
      eyebrow="Legal · Terms"
      title="INSHIPPA TERMS OF SERVICE."
      subtitle="The terms governing access to and use of the Inshippa website, Personal and Business accounts, Supplier Network, Deal Arena, Inshippa Pay coordination workflows and trade records."
      @open-auth="openAuth"
    />

    <LegalDocumentSection :markdown="termsMarkdown" />

    <CtaBannerSection
      headline="QUESTIONS ABOUT OUR TERMS?"
      copy="Reach out to our team if you need clarification on Business onboarding, Supplier Network participation or platform workflows."
      primary-label="Contact Us"
      primary-to="/contact"
    />
  </LandingLayout>
</template>
