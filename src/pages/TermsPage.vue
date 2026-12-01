<script setup lang="ts">
import { useAuthModal } from '@/composables/useAuthModal'
import LandingLayout from '@/layouts/LandingLayout.vue'
import SubpageHero from '@/components/sections/SubpageHero.vue'
import ActionButton from '@/components/buttons/ActionButton.vue'

const { openAuth } = useAuthModal()
</script>

<template>
  <LandingLayout>
    <SubpageHero
      eyebrow="Legal · Awaiting Approved Document"
      title="TERMS OF SERVICE."
      subtitle="This route is reserved for Inshippa's approved Terms of Service and is awaiting formal legal publication."
      @open-auth="openAuth"
    />

    <section class="px-2 md:px-6">
      <div class="mx-auto max-w-[920px] rounded-3xl border border-[#0a3f48]/15 bg-[#f5f4f8] p-7 md:p-10">
        <h2 class="text-xl font-semibold text-[#0a3f48]">Awaiting Approved Legal Publication</h2>
        <p class="mt-3 text-sm leading-relaxed text-[#1f5862]">
          Inshippa does not publish improvised legal terms from marketing copy. The official
          approved Terms of Service document will be published on this route prior to public launch.
        </p>
        <div class="mt-6">
          <ActionButton variant="primary" to="/contact">Contact Team with Questions</ActionButton>
        </div>
      </div>
    </section>
  </LandingLayout>
</template>
