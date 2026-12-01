<script setup lang="ts">
import { ArrowRight, CheckCircle2, FolderKanban, Layers, Lock, Users, Wallet } from 'lucide-vue-next'
import { PLATFORM_BENTO_CARDS } from '@/data/landingContent'
import { useScrollReveal } from '@/composables/useScrollReveal'
import ActionButton from '@/components/buttons/ActionButton.vue'

const { setRevealRef, isRevealed } = useScrollReveal()

const topCards = PLATFORM_BENTO_CARDS.slice(0, 2)
const bottomCards = PLATFORM_BENTO_CARDS.slice(2)

const iconMap = {
  users: Users,
  layers: Layers,
  wallet: Wallet,
  'folder-kanban': FolderKanban,
  'check-circle': CheckCircle2,
}

function getIcon(name: string) {
  return iconMap[name as keyof typeof iconMap] ?? Users
}

function cardClass(variant: string) {
  if (variant === 'lime') return 'bento-card-lime text-[#032329]'
  if (variant === 'mint-mid') return 'bento-card-mint-mid text-[#032329]'
  if (variant === 'mint-pale') return 'bento-card-mint-pale text-[#032329]'
  return 'bento-card-dark text-white'
}
</script>

<template>
  <section
    id="platform"
    :ref="setRevealRef"
    :data-revealed="isRevealed"
    class="reveal-section scroll-mt-24 space-y-6 md:scroll-mt-28 md:space-y-8"
  >
    <!-- Subtle capability ribbon matching Neema's rounded dark strip -->
    <div
      class="rounded-section border border-[#87aeb5]/20 bg-[#032329] px-5 py-5 text-center md:px-10 md:py-7"
    >
      <p class="text-xs font-semibold uppercase tracking-[0.18em] text-[#b1debe]">
        One Connected Trade Architecture
      </p>
      <div class="mt-4 flex flex-wrap items-center justify-center gap-2.5 md:gap-3">
        <span
          v-for="pill in [
            'Supplier Network',
            'Private Deal Arena',
            'Split-Award Orders',
            'Inshippa Pay Workflows',
            'Connected Trade Records',
          ]"
          :key="pill"
          class="rounded-full border border-[#87aeb5]/30 bg-[#0a3f48]/80 px-4 py-1.5 text-xs font-semibold text-[#eef8fa] md:text-sm"
        >
          {{ pill }}
        </span>
      </div>
    </div>

    <!-- Introducing the Platform Bento Container -->
    <div class="px-1 pt-4 md:px-2 md:pt-8">
      <div class="max-w-[820px]">
        <h2 class="type-h2 text-[#0a3f48]">
          EVERYTHING CONNECTED.<br />FROM SUPPLIER TO SETTLEMENT.
        </h2>
        <p class="type-body-lg mt-4 text-[#2b5c64]">
          International trade involves more than finding a supplier and sending money. Inshippa
          brings the important parts of the transaction into one organised experience.
        </p>
      </div>

      <!-- Top 2-column dark bento cards -->
      <div class="mt-8 grid grid-cols-1 gap-4 md:mt-10 md:grid-cols-2 md:gap-5">
        <article
          v-for="(card, index) in topCards"
          :key="card.id"
          :class="cardClass(card.variant)"
          class="flex flex-col justify-between p-6 md:p-8"
        >
          <!-- Bespoke Inshippa Visual Artwork -->
          <div
            class="relative mb-6 flex min-h-[210px] items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#032329]/85 p-5"
          >
            <!-- Card 0 Visual: Supplier Network (Existing + Opt-in Public) -->
            <div v-if="index === 0" class="w-full max-w-[380px] space-y-3">
              <div
                class="flex items-center justify-between rounded-xl border border-[#81f271]/40 bg-[#0a3f48] px-4 py-3"
              >
                <div>
                  <span class="block text-xs font-semibold text-[#81f271]">Private Invite</span>
                  <span class="text-sm font-semibold text-white">Existing Trading Partner</span>
                </div>
                <span class="rounded-full bg-[#81f271] px-2.5 py-0.5 text-[11px] font-bold text-[#032329]">
                  Direct
                </span>
              </div>
              <div class="grid grid-cols-2 gap-2.5">
                <div class="rounded-xl border border-white/15 bg-[#07353d] p-3">
                  <span class="block text-[11px] text-[#b1debe]">Public Discovery</span>
                  <span class="mt-0.5 block text-xs font-semibold text-white">Opt-In Listing</span>
                </div>
                <div class="rounded-xl border border-white/15 bg-[#07353d] p-3">
                  <span class="block text-[11px] text-[#b1debe]">Status Controls</span>
                  <span class="mt-0.5 block text-xs font-semibold text-white">
                    Separate Verification
                  </span>
                </div>
              </div>
            </div>

            <!-- Card 1 Visual: Deal Arena Private Lanes -->
            <div v-else class="w-full max-w-[380px] space-y-2.5">
              <div class="rounded-xl border border-[#81f271]/45 bg-[#0a3f48] px-4 py-2.5 text-center">
                <span class="text-xs font-semibold uppercase tracking-wider text-[#81f271]">
                  Parent Project #SP-104
                </span>
              </div>
              <div class="grid grid-cols-3 gap-2">
                <div
                  v-for="lane in ['Lane A', 'Lane B', 'Lane C']"
                  :key="lane"
                  class="rounded-xl border border-white/15 bg-[#07353d] p-3 text-center"
                >
                  <Lock class="mx-auto h-3.5 w-3.5 text-[#81f271]" />
                  <span class="mt-1.5 block text-xs font-semibold text-white">{{ lane }}</span>
                  <span class="block text-[10px] text-[#b1debe]">Private Quote</span>
                </div>
              </div>
            </div>
          </div>

          <div>
            <div class="flex items-center gap-3">
              <span
                class="flex h-10 w-10 items-center justify-center rounded-full bg-[#0a3f48] text-[#81f271]"
              >
                <component :is="getIcon(card.icon)" class="h-5 w-5" />
              </span>
              <span
                v-if="card.eyebrow"
                class="text-xs font-semibold uppercase tracking-wider text-[#b1debe]"
              >
                {{ card.eyebrow }}
              </span>
            </div>
            <h3 class="type-h3-dark mt-4 text-white">{{ card.title }}</h3>
            <p class="type-body mt-2.5 text-white/85">{{ card.description }}</p>
          </div>
        </article>
      </div>

      <!-- Bottom 3-column stepped lime -> mint -> pale mint cards (Neema pattern) -->
      <div class="mt-4 grid grid-cols-1 gap-4 md:mt-5 md:grid-cols-3 md:gap-5">
        <article
          v-for="card in bottomCards"
          :key="card.id"
          :class="cardClass(card.variant)"
          class="flex flex-col justify-between p-6 md:p-7"
        >
          <div>
            <span
              class="flex h-11 w-11 items-center justify-center rounded-full bg-[#0a3f48] text-[#81f271]"
            >
              <component :is="getIcon(card.icon)" class="h-5 w-5" />
            </span>
            <h3 class="type-h3-card mt-5 text-[#07353d]">{{ card.title }}</h3>
            <p class="mt-2.5 text-sm leading-relaxed text-[#032329]/90 md:text-base">
              {{ card.description }}
            </p>
          </div>
        </article>
      </div>

      <div class="mt-7 flex justify-start">
        <ActionButton variant="primary" size="lg" to="/platform">
          <span>Explore the Platform</span>
          <ArrowRight class="h-4 w-4" />
        </ActionButton>
      </div>
    </div>
  </section>
</template>
