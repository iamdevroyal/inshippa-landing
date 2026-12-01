<script setup lang="ts">
import { ArrowRight, Code2 } from 'lucide-vue-next'
import { useAuthModal } from '@/composables/useAuthModal'
import LandingLayout from '@/layouts/LandingLayout.vue'
import SubpageHero from '@/components/sections/SubpageHero.vue'
import ActionButton from '@/components/buttons/ActionButton.vue'

const { openAuth } = useAuthModal()

const plannedAreas = [
  'Developer overview',
  'API introduction',
  'Authentication',
  'Payment workflows',
  'Webhooks and transaction status',
  'Integration guides',
  'Sandbox information',
  'API reference & Support',
]
</script>

<template>
  <LandingLayout>
    <SubpageHero
      eyebrow="Future Developer Hub"
      title="INSHIPPA DEVELOPER HUB — COMING SOON."
      subtitle="Public API documentation, sandbox access and technical integration guides are not yet published. Contact our team to discuss upcoming integration needs."
      @open-auth="openAuth"
    >
      <template #actions>
        <ActionButton variant="primary" size="lg" to="/contact">
          <span>Submit Developer Interest</span>
          <ArrowRight class="h-4 w-4" />
        </ActionButton>
      </template>
    </SubpageHero>

    <section class="px-2 md:px-6">
      <div class="mx-auto max-w-[1340px] rounded-3xl bg-[#e5fcd3] p-7 text-[#032329] md:p-10">
        <div class="flex items-center gap-3">
          <Code2 class="h-6 w-6 text-[#0a3f48]" />
          <h2 class="type-h3-card text-[#0a3f48]">Planned Documentation Areas</h2>
        </div>
        <p class="mt-2 text-sm text-[#1f5862]">
          No live endpoints, sandbox access or technical integration guarantees are active yet.
        </p>
        <div class="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div
            v-for="area in plannedAreas"
            :key="area"
            class="rounded-xl bg-white/85 px-4 py-3 text-sm font-semibold text-[#0a3f48]"
          >
            {{ area }}
          </div>
        </div>
      </div>
    </section>
  </LandingLayout>
</template>
