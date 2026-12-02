<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { ArrowLeft, Check, Sparkles } from 'lucide-vue-next'

interface ShowcaseSlide {
  badge: string
  title: string
  description: string
  points: string[]
}

const SHOWCASE_SLIDES: ShowcaseSlide[] = [
  {
    badge: '01 / Supplier Relationships First',
    title: 'Work with suppliers you know—or discover public profiles.',
    description:
      'Inshippa supports existing supplier relationships from day one. Marketplace listing is never a prerequisite to organise purchases or coordinate eligible payment workflows.',
    points: [
      'Invite existing trading partners privately',
      'Browse opt-in public supplier listings',
      'Verification and payment eligibility stay distinct',
    ],
  },
  {
    badge: '02 / One Identity, Two Experiences',
    title: 'Start Personal, or launch a verified Business workspace.',
    description:
      'Personal handles straightforward international purchases without procurement complexity. Business unlocks Deal Arena, private supplier lanes, KYB, team roles and trade records.',
    points: [
      'Progressive upgrade from Personal to Business',
      'Separate records across personal and business activity',
      'Manage one or multiple Business workspaces',
    ],
  },
  {
    badge: '03 / Deal Arena & Inshippa Pay',
    title: 'Separate supplier quotes, orders and payment visibility.',
    description:
      'Engage multiple suppliers in isolated private lanes, award full or split orders, keep documents linked and track eligible cross-border payout status clearly.',
    points: [
      'Isolated private lanes prevent supplier leakage',
      'Independent order, invoice and payout records',
      'Corridor-gated routes with upfront cost visibility',
    ],
  },
]

withDefaults(
  defineProps<{
    supportPrompt?: string
    badgeLabel?: string
  }>(),
  {
    supportPrompt: 'Having trouble signing in?',
    badgeLabel: 'Global Trade Portal',
  },
)

const activeSlide = ref(0)
let slideTimer: ReturnType<typeof setInterval> | undefined

onMounted(() => {
  slideTimer = setInterval(() => {
    activeSlide.value = (activeSlide.value + 1) % SHOWCASE_SLIDES.length
  }, 6500)
})

onBeforeUnmount(() => {
  if (slideTimer) clearInterval(slideTimer)
})

const currentSlide = computed(() => SHOWCASE_SLIDES[activeSlide.value]!)
</script>

<template>
  <div class="min-h-screen bg-[#f6faf9] lg:grid lg:grid-cols-12 lg:gap-4 lg:p-4">
    <!-- Left Showcase Panel (Desktop) -->
    <aside
      aria-label="Inshippa platform highlights"
      class="hero-radial-bg relative hidden flex-col justify-between overflow-hidden rounded-3xl p-8 text-white shadow-xl lg:col-span-5 lg:flex xl:col-span-4 xl:p-10"
    >
      <div class="relative z-10 flex items-center justify-between gap-4">
        <RouterLink to="/" class="inline-flex items-center" aria-label="Inshippa home">
          <img
            src="/assets/inshippa-logo-horizontal.svg"
            alt="Inshippa"
            class="h-10 w-auto"
          />
        </RouterLink>
        <span
          class="rounded-full border border-white/15 bg-[#032329]/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#b1debe]"
        >
          {{ badgeLabel }}
        </span>
      </div>

      <div class="relative z-10 my-auto py-8">
        <span
          class="inline-flex items-center gap-1.5 rounded-full border border-[#81f271]/35 bg-[#0a3f48] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#81f271]"
        >
          <Sparkles class="h-3.5 w-3.5" aria-hidden="true" />
          {{ currentSlide.badge }}
        </span>

        <h2 class="type-h2 mt-5 text-white">
          {{ currentSlide.title }}
        </h2>
        <p class="mt-3 text-sm leading-relaxed text-[#eef8fa]/85 xl:text-base">
          {{ currentSlide.description }}
        </p>

        <ul class="mt-6 space-y-2.5">
          <li
            v-for="point in currentSlide.points"
            :key="point"
            class="flex items-start gap-2.5 text-xs leading-relaxed text-[#b1debe] xl:text-sm"
          >
            <span
              class="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#81f271] text-[#032329]"
            >
              <Check class="h-3 w-3" aria-hidden="true" />
            </span>
            <span>{{ point }}</span>
          </li>
        </ul>

        <!-- Distinct Trust Statuses Callout -->
        <div class="mt-8 rounded-2xl border border-[#87aeb5]/25 bg-[#032329]/80 p-4 backdrop-blur-md">
          <p class="text-[11px] font-semibold uppercase tracking-wider text-[#81f271]">
            Separate Verification & Eligibility Controls
          </p>
          <div class="mt-2.5 flex flex-wrap items-center gap-1.5 text-[11px] font-medium text-[#eef8fa]">
            <span class="rounded-full bg-[#0a3f48] px-2.5 py-1">1. Registered Profile</span>
            <span class="text-[#81f271]" aria-hidden="true">→</span>
            <span class="rounded-full bg-[#0a3f48] px-2.5 py-1">2. Scoped Verification / KYB</span>
            <span class="text-[#81f271]" aria-hidden="true">→</span>
            <span class="rounded-full bg-[#0a3f48] px-2.5 py-1">3. Eligible Corridor Check</span>
          </div>
        </div>
      </div>

      <div class="relative z-10 flex items-center justify-between gap-4 border-t border-white/10 pt-5">
        <div class="flex items-center gap-2" role="tablist" aria-label="Platform highlights">
          <button
            v-for="(slide, idx) in SHOWCASE_SLIDES"
            :key="slide.badge"
            type="button"
            role="tab"
            :aria-selected="activeSlide === idx"
            :aria-label="`Go to highlight ${idx + 1}`"
            class="h-2.5 rounded-full transition-all"
            :class="activeSlide === idx ? 'w-8 bg-[#81f271]' : 'w-2.5 bg-white/30 hover:bg-white/55'"
            @click="activeSlide = idx"
          />
        </div>

        <RouterLink
          to="/contact"
          class="text-xs font-semibold text-[#b1debe] underline underline-offset-4 transition hover:text-white"
        >
          Need help getting started?
        </RouterLink>
      </div>
    </aside>

    <!-- Main Auth / Onboarding Surface -->
    <main
      class="flex min-h-screen flex-col justify-between rounded-none bg-white px-4 py-6 shadow-sm sm:px-8 lg:min-h-[calc(100vh-2rem)] lg:col-span-7 lg:rounded-3xl lg:px-12 lg:py-8 xl:col-span-8"
    >
      <!-- Mobile Brand Header -->
      <div class="mx-auto flex w-full max-w-[540px] items-center justify-between pb-6 lg:hidden">
        <RouterLink to="/" class="inline-flex items-center" aria-label="Inshippa home">
          <img
            src="/assets/inshippa-logo-horizontal-light.svg"
            alt="Inshippa"
            class="h-9 w-auto"
          />
        </RouterLink>
        <RouterLink
          to="/"
          class="inline-flex items-center gap-1.5 rounded-full border border-[#0a3f48]/15 px-3 py-1.5 text-xs font-semibold text-[#0a3f48] transition hover:bg-[#e5fcd3]/60"
        >
          <ArrowLeft class="h-3.5 w-3.5" aria-hidden="true" />
          Back to site
        </RouterLink>
      </div>

      <!-- Centered Form Content -->
      <div class="mx-auto my-auto w-full max-w-[540px] py-2">
        <slot />
      </div>

      <!-- Support & Legal Footer -->
      <footer
        class="mx-auto mt-8 flex w-full max-w-[540px] flex-wrap items-center justify-between gap-3 border-t border-[#0a3f48]/10 pt-4 text-xs text-[#1f5862]"
      >
        <span>
          {{ supportPrompt }}
          <RouterLink to="/contact" class="font-semibold text-[#0a3f48] underline underline-offset-2">
            Talk to our team
          </RouterLink>
        </span>
        <div class="flex items-center gap-4">
          <RouterLink to="/privacy" class="hover:text-[#032329] hover:underline">Privacy</RouterLink>
          <RouterLink to="/terms" class="hover:text-[#032329] hover:underline">Terms</RouterLink>
        </div>
      </footer>
    </main>
  </div>
</template>
