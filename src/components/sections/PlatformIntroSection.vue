<script setup lang="ts">
import {
  ArrowLeftRight,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  CreditCard,
  FileScan,
  FolderKanban,
  GitFork,
  Layers,
  Lock,
  Orbit,
  PackageCheck,
  SearchCheck,
  ShieldAlert,
  Split,
  Users,
  Wallet,
} from 'lucide-vue-next'
import { RouterLink } from 'vue-router'
import { PLATFORM_BENTO_CARDS } from '@/data/landingContent'
import { PLATFORM_PILLARS, RIBBON_CAPABILITIES } from '@/data/orbitContent'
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
  'git-fork': GitFork,
  split: Split,
  'credit-card': CreditCard,
  'file-scan': FileScan,
  'search-check': SearchCheck,
  'shield-alert': ShieldAlert,
  'package-check': PackageCheck,
  sparkles: Orbit,
  'bar-chart-3': BarChart3,
  'arrow-left-right': ArrowLeftRight,
}

const pillarIconMap = {
  coordination: GitFork,
  financial: ArrowLeftRight,
  orbit: Orbit,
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
    <!-- Interactive Capability Carousel Ribbon -->
    <div
      class="rounded-section overflow-hidden border border-[#87aeb5]/20 bg-[#032329] py-5 text-center md:py-7"
    >
      <div class="px-5 md:px-10">
        <p class="text-xs font-semibold uppercase tracking-[0.18em] text-[#b1debe]">
          One Connected Trade Architecture · Coordination · Financial Infrastructure · Orbit AI
        </p>
      </div>

      <div
        class="orbit-ribbon-viewport relative mt-4 w-full overflow-hidden"
        aria-label="Platform and Orbit capabilities carousel"
      >
        <div
          aria-hidden="true"
          class="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#032329] to-transparent md:w-16"
        />
        <div
          aria-hidden="true"
          class="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#032329] to-transparent md:w-16"
        />

        <div class="orbit-ribbon-track flex w-max gap-3 px-4">
          <template v-for="copy in [0, 1]" :key="copy">
            <div
              v-for="item in RIBBON_CAPABILITIES"
              :key="`${copy}-${item.label}`"
              :aria-hidden="copy === 1 ? 'true' : undefined"
              class="flex shrink-0 items-center gap-2.5 rounded-full border border-[#87aeb5]/30 bg-[#0a3f48]/85 px-4 py-2 text-xs font-semibold text-[#eef8fa] shadow-sm transition hover:border-[#81f271]/60 md:text-sm"
            >
              <span
                class="flex h-6 w-6 items-center justify-center rounded-full bg-[#032329] text-[#81f271]"
              >
                <component :is="getIcon(item.icon)" class="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span>{{ item.label }}</span>
              <span
                class="rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider"
                :class="
                  item.tag === 'Orbit AI'
                    ? 'bg-[#81f271] text-[#032329]'
                    : 'bg-[#032329]/80 text-[#b1debe]'
                "
              >
                {{ item.tag }}
              </span>
            </div>
          </template>
        </div>
      </div>
    </div>

    <!-- Three Connected Pillars Overview -->
    <div class="px-1 pt-2 md:px-2 md:pt-4">
      <div class="max-w-[860px]">
        <h2 class="type-h2 text-[#0a3f48]">
          TRADE INFRASTRUCTURE, PAYMENTS AND INTELLIGENCE IN ONE SYSTEM.
        </h2>
        <p class="type-body-lg mt-4 text-[#2b5c64]">
          Inshippa coordinates international sourcing and trade records, facilitates eligible
          cross-border payments, and brings trade-wide intelligence through Inshippa Orbit.
        </p>
      </div>

      <div class="mt-7 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <article
          v-for="pillar in PLATFORM_PILLARS"
          :key="pillar.id"
          class="flex flex-col justify-between rounded-3xl border p-6 transition md:p-7"
          :class="
            pillar.id === 'orbit'
              ? 'border-[#81f271]/50 bg-[#032329] text-white shadow-lg'
              : 'border-[#0a3f48]/12 bg-[#f6faf9] text-[#032329]'
          "
        >
          <div>
            <div class="flex items-center justify-between gap-2">
              <span
                class="text-xs font-semibold uppercase tracking-wider"
                :class="pillar.id === 'orbit' ? 'text-[#81f271]' : 'text-[#1f5862]'"
              >
                {{ pillar.eyebrow }}
              </span>
              <span
                class="flex h-9 w-9 items-center justify-center rounded-full"
                :class="
                  pillar.id === 'orbit'
                    ? 'bg-[#81f271] text-[#032329]'
                    : 'bg-[#0a3f48] text-[#81f271]'
                "
              >
                <component :is="pillarIconMap[pillar.id]" class="h-4 w-4" aria-hidden="true" />
              </span>
            </div>

            <h3
              class="mt-4 text-xl font-semibold"
              :class="pillar.id === 'orbit' ? 'text-white' : 'text-[#0a3f48]'"
            >
              {{ pillar.title }}
            </h3>
            <p
              class="mt-2 text-sm leading-relaxed"
              :class="pillar.id === 'orbit' ? 'text-[#eef8fa]/85' : 'text-[#1f5862]'"
            >
              {{ pillar.summary }}
            </p>

            <ul class="mt-4 space-y-1.5 text-xs">
              <li
                v-for="pt in pillar.points"
                :key="pt"
                class="flex items-center gap-2"
                :class="pillar.id === 'orbit' ? 'text-[#b1debe]' : 'text-[#032329]'"
              >
                <CheckCircle2
                  class="h-3.5 w-3.5 shrink-0"
                  :class="pillar.id === 'orbit' ? 'text-[#81f271]' : 'text-[#0a3f48]'"
                  aria-hidden="true"
                />
                <span>{{ pt }}</span>
              </li>
            </ul>
          </div>

          <div class="mt-6">
            <RouterLink
              :to="pillar.to"
              class="inline-flex items-center gap-1.5 text-xs font-semibold underline underline-offset-4 transition"
              :class="
                pillar.id === 'orbit'
                  ? 'text-[#81f271] hover:text-white'
                  : 'text-[#0a3f48] hover:text-[#032329]'
              "
            >
              <span>{{ pillar.ctaLabel }}</span>
              <ArrowRight class="h-3.5 w-3.5" aria-hidden="true" />
            </RouterLink>
          </div>
        </article>
      </div>
    </div>

    <!-- Introducing the Platform Bento Container -->
    <div class="px-1 pt-2 md:px-2 md:pt-4">
      <!-- Top 2-column dark bento cards -->
      <div class="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
        <article
          v-for="(card, index) in topCards"
          :key="card.id"
          :class="cardClass(card.variant)"
          class="flex flex-col justify-between p-6 md:p-8"
        >
          <div
            class="relative mb-6 flex min-h-[210px] items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#032329]/85 p-5"
          >
            <!-- Card 0 Visual: Supplier Network -->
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
                  <span class="block text-[11px] text-[#b1debe]">Orbit Sourcing</span>
                  <span class="mt-0.5 block text-xs font-semibold text-white">Capability Match</span>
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
              <div class="flex items-center justify-between rounded-xl border border-[#81f271]/45 bg-[#0a3f48] px-4 py-2.5">
                <span class="text-xs font-semibold uppercase tracking-wider text-[#81f271]">
                  Project #SP-104
                </span>
                <span class="text-[11px] font-medium text-[#eef8fa]">Orbit Quote Analysis</span>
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

      <!-- Bottom 3-column stepped lime -> mint -> pale mint cards -->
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

      <div class="mt-7 flex flex-wrap items-center gap-3">
        <ActionButton variant="primary" size="lg" to="/platform">
          <span>Explore the Platform</span>
          <ArrowRight class="h-4 w-4" />
        </ActionButton>
        <ActionButton variant="outline" size="lg" to="/orbit">
          Discover Inshippa Orbit
        </ActionButton>
      </div>
    </div>
  </section>
</template>

<style scoped>
@keyframes orbitRibbonMarquee {
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(-50%);
  }
}

.orbit-ribbon-track {
  animation: orbitRibbonMarquee 34s linear infinite;
  will-change: transform;
}

.orbit-ribbon-viewport:hover .orbit-ribbon-track,
.orbit-ribbon-viewport:focus-within .orbit-ribbon-track {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  .orbit-ribbon-track {
    animation: none;
    flex-wrap: wrap;
    width: auto;
    justify-content: center;
  }
}
</style>
