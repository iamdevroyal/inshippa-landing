<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import {
  ChevronDown,
  CreditCard,
  FileText,
  Layers,
  Menu,
  Network,
  ShieldCheck,
  Briefcase,
  X,
} from 'lucide-vue-next'
import { NAV_ITEMS, PLATFORM_MENU_LINKS } from '@/data/landingContent'
import ActionButton from '@/components/buttons/ActionButton.vue'

const emit = defineEmits<{
  openAuth: [mode: 'login' | 'signup']
}>()

const isScrolled = ref(false)
const isPlatformOpen = ref(false)
const isMobileMenuOpen = ref(false)
let closeTimer: number | null = null
let hoverOpenedAt = 0

const iconMap = {
  network: Network,
  layers: Layers,
  'credit-card': CreditCard,
  'file-text': FileText,
  briefcase: Briefcase,
  'shield-check': ShieldCheck,
}

function resolveIcon(name: string) {
  return iconMap[name as keyof typeof iconMap] ?? Network
}

function handleScroll() {
  isScrolled.value = window.scrollY > 520
}

function openPlatformMenu() {
  if (closeTimer) {
    window.clearTimeout(closeTimer)
    closeTimer = null
  }
  if (!isPlatformOpen.value) {
    hoverOpenedAt = Date.now()
  }
  isPlatformOpen.value = true
}

function togglePlatformClick() {
  // Prevent @mouseenter + immediate @click from cancelling each other out
  if (isPlatformOpen.value && Date.now() - hoverOpenedAt < 400) {
    return
  }
  isPlatformOpen.value = !isPlatformOpen.value
}

function scheduleClosePlatformMenu() {
  closeTimer = window.setTimeout(() => {
    isPlatformOpen.value = false
  }, 140)
}

function closeMenus() {
  isPlatformOpen.value = false
  isMobileMenuOpen.value = false
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape') closeMenus()
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
  window.addEventListener('keydown', onKeydown)
  handleScroll()
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', handleScroll)
  window.removeEventListener('keydown', onKeydown)
})

const stickyNavClasses = computed(() =>
  isScrolled.value
    ? 'translate-y-0 opacity-100 pointer-events-auto'
    : '-translate-y-4 opacity-0 pointer-events-none',
)
</script>

<template>
  <!-- Hero Top Header -->
  <header class="relative z-40 flex w-full items-center justify-between px-4 pt-4 md:px-12 md:pt-7">
    <a href="#top" class="flex shrink-0 items-center" aria-label="Inshippa home">
      <img
        src="/assets/inshippa-logo-horizontal.svg"
        alt="Inshippa"
        decoding="sync"
        class="h-8 w-auto md:h-10"
      />
    </a>

    <!-- Desktop Navigation -->
    <nav aria-label="Primary" class="hidden items-center gap-1 lg:flex">
      <div
        v-for="item in NAV_ITEMS"
        :key="item.label"
        class="relative"
        @mouseenter="item.hasMenu ? openPlatformMenu() : undefined"
        @mouseleave="item.hasMenu ? scheduleClosePlatformMenu() : undefined"
      >
        <button
          v-if="item.hasMenu"
          type="button"
          class="type-nav inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-white/90 transition hover:bg-white/10 hover:text-white"
          :aria-expanded="isPlatformOpen"
          aria-controls="platform-mega-menu"
          @click="togglePlatformClick"
        >
          <span>{{ item.label }}</span>
          <ChevronDown
            class="h-4 w-4 transition-transform duration-200"
            :class="{ 'rotate-180': isPlatformOpen }"
          />
        </button>
        <a
          v-else
          :href="item.href"
          class="type-nav inline-flex items-center rounded-full px-4 py-2 text-white/90 transition hover:bg-white/10 hover:text-white"
        >
          {{ item.label }}
        </a>

        <!-- Platform Mega Menu -->
        <div
          v-if="item.hasMenu && isPlatformOpen"
          id="platform-mega-menu"
          class="absolute left-1/2 top-full z-50 mt-3 w-[640px] -translate-x-1/2 rounded-2xl border border-[#87aeb5]/35 bg-[#032329]/95 p-4 shadow-2xl backdrop-blur-xl"
        >
          <div class="grid grid-cols-2 gap-2.5">
            <a
              v-for="link in PLATFORM_MENU_LINKS"
              :key="link.title"
              :href="link.href"
              class="group flex items-start gap-3 rounded-xl border border-transparent p-3 transition hover:border-[#81f271]/30 hover:bg-[#0a3f48]/80"
              @click="closeMenus"
            >
              <span
                class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0a3f48] text-[#81f271] transition group-hover:bg-[#81f271] group-hover:text-[#032329]"
              >
                <component :is="resolveIcon(link.icon)" class="h-4 w-4" />
              </span>
              <span>
                <span class="block text-sm font-semibold text-white">{{ link.title }}</span>
                <span class="mt-0.5 block text-xs leading-relaxed text-[#b1debe]">
                  {{ link.description }}
                </span>
              </span>
            </a>
          </div>
        </div>
      </div>
    </nav>

    <!-- Desktop Account Actions -->
    <div class="hidden items-center gap-3 md:flex">
      <button
        type="button"
        class="type-nav rounded-full px-4 py-2 text-white/90 transition hover:bg-white/10 hover:text-white"
        @click="emit('openAuth', 'login')"
      >
        Login
      </button>
      <ActionButton variant="primary" @click="emit('openAuth', 'signup')">
        Get Started
      </ActionButton>
    </div>

    <!-- Mobile Hamburger Trigger -->
    <button
      type="button"
      class="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#0a3f48]/80 text-white transition hover:bg-[#1f5862] lg:hidden"
      :aria-expanded="isMobileMenuOpen"
      aria-label="Toggle navigation menu"
      @click="isMobileMenuOpen = !isMobileMenuOpen"
    >
      <X v-if="isMobileMenuOpen" class="h-5 w-5" />
      <Menu v-else class="h-5 w-5" />
    </button>
  </header>

  <!-- Sticky Floating Header (appears after scrolling past the hero, matching Neema's sectionheader) -->
  <div
    aria-label="Sticky navigation"
    class="fixed inset-x-2 top-3 z-50 mx-auto max-w-[1385px] transition-all duration-300 md:inset-x-5"
    :class="stickyNavClasses"
  >
    <div
      class="flex items-center justify-between rounded-2xl border border-[#87aeb5]/30 bg-[#0a3f48]/95 px-4 py-2.5 shadow-xl backdrop-blur-xl md:px-10 md:py-3"
    >
      <a href="#top" class="flex shrink-0 items-center" aria-label="Inshippa top">
        <img
          src="/assets/inshippa-logo-horizontal.svg"
          alt="Inshippa"
          class="h-7 w-auto md:h-8"
        />
      </a>

      <nav aria-label="Sticky links" class="hidden items-center gap-1 lg:flex">
        <a
          v-for="item in NAV_ITEMS"
          :key="item.label"
          :href="item.href"
          class="type-nav rounded-full px-3.5 py-1.5 text-sm text-white/90 transition hover:bg-white/10 hover:text-white"
        >
          {{ item.label }}
        </a>
      </nav>

      <div class="flex items-center gap-2.5">
        <button
          type="button"
          class="hidden rounded-full px-3.5 py-1.5 text-sm font-semibold text-white/90 transition hover:bg-white/10 hover:text-white md:inline-flex"
          @click="emit('openAuth', 'login')"
        >
          Login
        </button>
        <ActionButton variant="primary" class="hidden md:inline-flex" @click="emit('openAuth', 'signup')">
          Get Started
        </ActionButton>
        <button
          type="button"
          class="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#032329]/80 text-white lg:hidden"
          aria-label="Open menu"
          @click="isMobileMenuOpen = !isMobileMenuOpen"
        >
          <X v-if="isMobileMenuOpen" class="h-5 w-5" />
          <Menu v-else class="h-5 w-5" />
        </button>
      </div>
    </div>
  </div>

  <!-- Mobile & Tablet Navigation Drawer -->
  <Teleport to="body">
    <div
      v-if="isMobileMenuOpen"
      class="fixed inset-0 z-50 flex flex-col bg-[#032329] p-5 text-white lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
    >
      <div class="flex items-center justify-between">
        <img src="/assets/inshippa-logo-horizontal.svg" alt="Inshippa" class="h-8 w-auto" />
        <button
          type="button"
          class="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#0a3f48] text-white"
          aria-label="Close navigation menu"
          @click="isMobileMenuOpen = false"
        >
          <X class="h-5 w-5" />
        </button>
      </div>

      <nav class="mt-8 flex flex-1 flex-col gap-2 overflow-y-auto">
        <a
          v-for="item in NAV_ITEMS"
          :key="item.label"
          :href="item.href"
          class="flex min-h-[48px] items-center justify-between rounded-2xl border border-white/10 bg-[#0a3f48]/45 px-5 py-3 text-lg font-semibold text-white transition hover:border-[#81f271]/50"
          @click="isMobileMenuOpen = false"
        >
          <span>{{ item.label }}</span>
        </a>

        <div class="mt-4 rounded-2xl border border-white/10 bg-[#07353d]/70 p-4">
          <p class="text-xs font-semibold uppercase tracking-wider text-[#b1debe]">Platform Modules</p>
          <div class="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
            <a
              v-for="link in PLATFORM_MENU_LINKS"
              :key="link.title"
              :href="link.href"
              class="rounded-xl bg-[#032329]/70 px-3.5 py-2.5 text-sm font-medium text-white/95"
              @click="isMobileMenuOpen = false"
            >
              {{ link.title }}
            </a>
          </div>
        </div>
      </nav>

      <div class="mt-4 grid grid-cols-2 gap-3 pt-2">
        <ActionButton
          variant="secondary"
          class="w-full"
          @click="isMobileMenuOpen = false; emit('openAuth', 'login')"
        >
          Login
        </ActionButton>
        <ActionButton
          variant="primary"
          class="w-full"
          @click="isMobileMenuOpen = false; emit('openAuth', 'signup')"
        >
          Get Started
        </ActionButton>
      </div>
    </div>
  </Teleport>
</template>
