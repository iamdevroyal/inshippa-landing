<script setup lang="ts">
import { ArrowRight } from 'lucide-vue-next'
import { useAuthModal } from '@/composables/useAuthModal'
import LandingLayout from '@/layouts/LandingLayout.vue'
import SubpageHero from '@/components/sections/SubpageHero.vue'
import ActionButton from '@/components/buttons/ActionButton.vue'

const { openAuth } = useAuthModal()
</script>

<template>
  <LandingLayout>
    <SubpageHero
      eyebrow="404 · Page Not Found"
      title="THIS PAGE COULD NOT BE FOUND."
      subtitle="The requested URL does not match an active Inshippa page. Return to the homepage or explore the Platform overview."
      centered
      @open-auth="openAuth"
    >
      <template #actions>
        <ActionButton variant="primary" size="lg" to="/">
          <span>Return to Homepage</span>
          <ArrowRight class="h-4 w-4" />
        </ActionButton>
        <ActionButton variant="secondary" size="lg" to="/platform">
          Explore Platform
        </ActionButton>
      </template>
    </SubpageHero>
  </LandingLayout>
</template>
