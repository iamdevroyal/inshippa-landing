<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import {
  ArrowLeftRight,
  BookOpen,
  Briefcase,
  Building2,
  ChevronDown,
  Code2,
  Compass,
  CreditCard,
  FileText,
  FolderKanban,
  GitFork,
  Globe2,
  HelpCircle,
  Info,
  Layers,
  Mail,
  Menu,
  Orbit,
  ShieldCheck,
  Sparkles,
  User,
  Users,
  X,
} from 'lucide-vue-next'
import { PRIMARY_NAV_GROUPS, type PrimaryNavGroup } from '@/data/navigation'
import ActionButton from '@/components/buttons/ActionButton.vue'

const emit = defineEmits<{
  openAuth: [mode: 'login' | 'signup']
}>()

const route = useRoute()
const isScrolled = ref(false)
const openGroupId = ref<string | null>(null)
const isMobileMenuOpen = ref(false)
const expandedMobileGroup = ref<string | null>('platform')
let closeTimer: number | null = null
let hoverOpenedAt = 0

const iconMap = {
  layers: Layers,
  users: Users,
  'git-fork': GitFork,
  'credit-card': CreditCard,
  'folder-kanban': FolderKanban,
  sparkles: Sparkles,
  user: User,
  building: Building2,
  globe: Globe2,
  'file-text': FileText,
  'arrow-left-right': ArrowLeftRight,
  'shield-check': ShieldCheck,
  'book-open': BookOpen,
  'help-circle': HelpCircle,
  compass: Compass,
  code: Code2,
  info: Info,
  briefcase: Briefcase,
  mail: Mail,
  orbit: Orbit,
}

function resolveIcon(name: string) {
  return iconMap[name as keyof typeof iconMap] ?? Layers
}

function isGroupActive(group: PrimaryNavGroup) {
  return group.matchPrefixes.some((p) => route.path === p || route.path.startsWith(`${p}/`))
}

function handleScroll() {
  isScrolled.value = window.scrollY > 420
}

function openDropdown(id: string) {
  if (closeTimer) {
    window.clearTimeout(closeTimer)
    closeTimer = null
  }
  if (openGroupId.value !== id) {
    hoverOpenedAt = Date.now()
  }
  openGroupId.value = id
}

function scheduleCloseDropdown() {
  closeTimer = window.setTimeout(() => {
    openGroupId.value = null
  }, 140)
}

function toggleDropdownClick(id: string) {
  if (openGroupId.value === id && Date.now() - hoverOpenedAt < 400) {
    return
  }
  openGroupId.value = openGroupId.value === id ? null : id
}

function closeAllMenus() {
  openGroupId.value = null
  isMobileMenuOpen.value = false
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape') closeAllMenus()
}

watch(
  () => route.fullPath,
  () => {
    closeAllMenus()
  },
)

const isMounted = ref(false)

onMounted(() => {
  isMounted.value = true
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
  <header class="relative z-40 flex w-full items-center justify-between gap-4 px-4 pt-4 md:px-10 md:pt-6">
    <RouterLink to="/" class="flex shrink-0 items-center" aria-label="Inshippa home">
      <img
        src="/assets/inshippa-logo-horizontal.svg"
        alt="Inshippa"
        decoding="sync"
        class="h-10 w-auto md:h-12"
      />
    </RouterLink>

    <!-- Desktop Segmented Pill Nav (Option A: 5 groups + direct Orbit pill) -->
    <nav
      aria-label="Primary"
      class="hidden items-center gap-0.5 rounded-full border border-white/15 bg-[#032329]/75 p-1 backdrop-blur-md lg:flex"
    >
      <template v-for="(group, idx) in PRIMARY_NAV_GROUPS" :key="group.id">
        <div
          class="relative"
          @mouseenter="openDropdown(group.id)"
          @mouseleave="scheduleCloseDropdown"
        >
          <button
            type="button"
            class="type-nav inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-2 text-[13px] transition xl:px-4 xl:text-sm"
            :class="
              isGroupActive(group) || openGroupId === group.id
                ? 'bg-[#0a3f48] text-white shadow-sm'
                : 'text-white/85 hover:text-white'
            "
            :aria-expanded="openGroupId === group.id"
            :aria-controls="`nav-menu-${group.id}`"
            @click="toggleDropdownClick(group.id)"
          >
            <span>{{ group.label }}</span>
            <ChevronDown
              class="h-3.5 w-3.5 transition-transform duration-200"
              :class="{ 'rotate-180': openGroupId === group.id }"
            />
          </button>

          <!-- Dropdown Card -->
          <div
            v-if="openGroupId === group.id"
            :id="`nav-menu-${group.id}`"
            class="absolute left-1/2 top-full z-50 mt-3 w-[340px] -translate-x-1/2 rounded-2xl border border-[#87aeb5]/35 bg-[#032329]/95 p-3 shadow-2xl backdrop-blur-xl"
            :class="{ 'w-[560px]': group.items.length >= 4 }"
          >
            <div
              class="grid gap-1.5"
              :class="group.items.length >= 4 ? 'grid-cols-2' : 'grid-cols-1'"
            >
              <RouterLink
                v-for="link in group.items"
                :key="link.to"
                :to="link.to"
                class="group flex items-start gap-3 rounded-xl border border-transparent p-3 transition hover:border-[#81f271]/30 hover:bg-[#0a3f48]/80"
                active-class="border-[#81f271]/40 bg-[#0a3f48]/90"
                @click="closeAllMenus"
              >
                <span
                  class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0a3f48] text-[#81f271] transition group-hover:bg-[#81f271] group-hover:text-[#032329]"
                >
                  <component :is="resolveIcon(link.icon)" class="h-4 w-4" />
                </span>
                <span>
                  <span class="block text-sm font-semibold text-white">{{ link.label }}</span>
                  <span class="mt-0.5 block text-xs leading-relaxed text-[#b1debe]">
                    {{ link.description }}
                  </span>
                </span>
              </RouterLink>
            </div>
          </div>
        </div>

        <RouterLink
          v-if="idx === 0"
          to="/orbit"
          class="type-nav inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-2 text-[13px] transition xl:px-4 xl:text-sm"
          :class="
            route.path === '/orbit'
              ? 'bg-[#81f271] text-[#032329] shadow-sm'
              : 'text-[#81f271] hover:bg-[#0a3f48]/80 hover:text-white'
          "
          @click="closeAllMenus"
        >
          <Orbit class="h-3.5 w-3.5" aria-hidden="true" />
          <span>Orbit</span>
        </RouterLink>
      </template>
    </nav>

    <!-- Desktop Account Actions -->
    <div class="hidden shrink-0 items-center gap-2.5 md:flex">
      <!-- <button
        type="button"
        class="type-nav rounded-full px-4 py-2 text-white/90 transition hover:bg-white/10 hover:text-white"
        @click="emit('openAuth', 'login')"
      >
        Log in
      </button> -->
      <ActionButton variant="primary" @click="emit('openAuth', 'signup')">
        Get Started
      </ActionButton>
    </div>

    <!-- Mobile & Tablet Hamburger Trigger -->
    <button
      type="button"
      class="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#0a3f48]/85 text-white transition hover:bg-[#1f5862] lg:hidden"
      :aria-expanded="isMobileMenuOpen"
      aria-label="Toggle navigation menu"
      @click="isMobileMenuOpen = !isMobileMenuOpen"
    >
      <X v-if="isMobileMenuOpen" class="h-5 w-5" />
      <Menu v-else class="h-5 w-5" />
    </button>
  </header>

  <!-- Sticky Floating Header (appears on scroll) -->
  <div
    aria-label="Sticky navigation"
    class="fixed inset-x-2 top-3 z-50 mx-auto max-w-[1385px] transition-all duration-300 md:inset-x-5"
    :class="stickyNavClasses"
  >
    <div
      class="flex items-center justify-between gap-3 rounded-2xl border border-[#87aeb5]/30 bg-[#0a3f48]/95 px-4 py-2.5 shadow-xl backdrop-blur-xl md:px-10 md:py-3"
    >
      <RouterLink to="/" class="flex shrink-0 items-center" aria-label="Inshippa home">
        <img
          src="/assets/inshippa-logo-horizontal.svg"
          alt="Inshippa"
          decoding="sync"
          class="h-8 w-auto sm:h-9 md:h-10"
        />
      </RouterLink>

      <nav
        aria-label="Sticky primary links"
        class="hidden items-center gap-0.5 rounded-full border border-white/10 bg-[#032329]/60 p-1 lg:flex"
      >
        <template v-for="(group, idx) in PRIMARY_NAV_GROUPS" :key="group.id">
          <RouterLink
            :to="group.basePath"
            class="type-nav whitespace-nowrap rounded-full px-2.5 py-1.5 text-[13px] transition xl:px-3.5 xl:text-sm"
            :class="
              isGroupActive(group)
                ? 'bg-[#0a3f48] text-white'
                : 'text-white/85 hover:text-white'
            "
          >
            {{ group.label }}
          </RouterLink>
          <RouterLink
            v-if="idx === 0"
            to="/orbit"
            class="type-nav inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-1.5 text-[13px] transition xl:px-3.5 xl:text-sm"
            :class="
              route.path === '/orbit'
                ? 'bg-[#81f271] text-[#032329]'
                : 'text-[#81f271] hover:bg-[#0a3f48]/80 hover:text-white'
            "
          >
            <Orbit class="h-3.5 w-3.5" aria-hidden="true" />
            <span>Orbit</span>
          </RouterLink>
        </template>
      </nav>

      <div class="flex shrink-0 items-center gap-2">
        <!-- <button
          type="button"
          class="hidden rounded-full px-3.5 py-1.5 text-sm font-semibold text-white/90 transition hover:bg-white/10 hover:text-white md:inline-flex"
          @click="emit('openAuth', 'login')"
        >
          Log in
        </button> -->
        <ActionButton variant="primary" class="hidden md:inline-flex" @click="emit('openAuth', 'signup')">
          Get Started
        </ActionButton>
        <button
          type="button"
          class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#032329]/80 text-white lg:hidden"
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
  <Teleport v-if="isMounted" to="body">
    <div
      v-if="isMobileMenuOpen"
      class="fixed inset-0 z-50 flex flex-col bg-[#032329] p-5 text-white lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
    >
      <div class="flex items-center justify-between">
        <RouterLink to="/" @click="closeAllMenus">
          <img src="/assets/inshippa-logo-horizontal.svg" alt="Inshippa" class="h-10 w-auto" />
        </RouterLink>
        <button
          type="button"
          class="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#0a3f48] text-white"
          aria-label="Close navigation menu"
          @click="isMobileMenuOpen = false"
        >
          <X class="h-5 w-5" />
        </button>
      </div>

      <nav class="mt-6 flex-1 space-y-2.5 overflow-y-auto pr-1">
        <RouterLink
          to="/orbit"
          class="flex min-h-[48px] items-center justify-between rounded-2xl border border-[#81f271]/40 bg-[#0a3f48]/75 px-4 py-3 text-base font-semibold text-[#81f271]"
          @click="closeAllMenus"
        >
          <span class="inline-flex items-center gap-2">
            <Orbit class="h-4 w-4" aria-hidden="true" />
            <span>Inshippa Orbit</span>
          </span>
          <span class="rounded-full bg-[#81f271] px-2.5 py-0.5 text-[11px] font-bold text-[#032329]">
            AI Intelligence
          </span>
        </RouterLink>

        <div
          v-for="group in PRIMARY_NAV_GROUPS"
          :key="group.id"
          class="rounded-2xl border border-white/10 bg-[#0a3f48]/45"
        >
          <button
            type="button"
            class="flex min-h-[48px] w-full items-center justify-between px-4 py-3 text-left text-base font-semibold text-white"
            :aria-expanded="expandedMobileGroup === group.id"
            @click="expandedMobileGroup = expandedMobileGroup === group.id ? null : group.id"
          >
            <span>{{ group.label }}</span>
            <ChevronDown
              class="h-4 w-4 text-[#81f271] transition-transform"
              :class="{ 'rotate-180': expandedMobileGroup === group.id }"
            />
          </button>

          <div v-if="expandedMobileGroup === group.id" class="space-y-1 px-3 pb-3">
            <RouterLink
              v-for="link in group.items"
              :key="link.to"
              :to="link.to"
              class="block rounded-xl bg-[#032329]/75 px-3.5 py-2.5 text-sm font-medium text-[#eef8fa]"
              active-class="border border-[#81f271]/50 text-[#81f271]"
              @click="closeAllMenus"
            >
              {{ link.label }}
            </RouterLink>
          </div>
        </div>
      </nav>

      <div class="mt-4 grid grid-cols-2 gap-3 pt-2">
        <ActionButton
          variant="secondary"
          class="w-full"
          @click="isMobileMenuOpen = false; emit('openAuth', 'login')"
        >
          Log in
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
