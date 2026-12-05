<script setup lang="ts">
import { Activity, ArrowRight, BadgeCheck, FileStack, Lock } from 'lucide-vue-next'
import { TRUST_PILLARS } from '@/data/landingContent'
import { useScrollReveal } from '@/composables/useScrollReveal'
import ActionButton from '@/components/buttons/ActionButton.vue'

const { setRevealRef, isRevealed } = useScrollReveal()

const iconMap = {
  'badge-check': BadgeCheck,
  activity: Activity,
  'file-stack': FileStack,
  lock: Lock,
}

function getIcon(name: string) {
  return iconMap[name as keyof typeof iconMap] ?? Lock
}
</script>

<template>
  <section
    id="trust"
    :ref="setRevealRef"
    :data-revealed="isRevealed"
    class="reveal-section scroll-mt-24 px-2 py-4 md:scroll-mt-28 md:px-6"
  >
    <div class="mx-auto grid max-w-[1340px] grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
      <!-- Left intro column (Neema Security at the Core layout) -->
      <div class="lg:col-span-5">
        <h2 class="type-h2 text-[#0a3f48]">BUILT AROUND TRANSPARENCY AND CONTROL.</h2>
        <p class="type-body-lg mt-4 text-[#1f5862]">
          Clear distinctions between supplier listing, business verification and payment route
          eligibility—paired with Orbit discrepancy alerts and human compliance oversight at every step.
        </p>
        <div class="mt-7 flex flex-wrap items-center gap-3">
          <ActionButton variant="primary" to="/trust">
            <span>Explore Trust & Security</span>
            <ArrowRight class="h-4 w-4" />
          </ActionButton>
          <ActionButton variant="outline" to="/orbit">
            Orbit Risk Controls
          </ActionButton>
        </div>
      </div>

      <!-- Right 2x2 pale-mint card grid -->
      <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
        <article
          v-for="pillar in TRUST_PILLARS"
          :key="pillar.id"
          class="security-mint-card flex flex-col justify-between p-6 md:p-7"
        >
          <div>
            <span
              class="flex h-11 w-11 items-center justify-center rounded-full bg-[#0a3f48] text-[#81f271]"
            >
              <component :is="getIcon(pillar.icon)" class="h-5 w-5" />
            </span>
            <h3 class="mt-5 text-lg font-semibold leading-snug text-[#0a3f48] md:text-xl">
              {{ pillar.title }}
            </h3>
            <p class="mt-2 text-sm leading-relaxed text-[#1f5862] md:text-base">
              {{ pillar.description }}
            </p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
