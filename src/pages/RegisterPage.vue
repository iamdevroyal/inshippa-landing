<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  Compass,
  Eye,
  EyeOff,
  Globe2,
  Layers,
  ShieldCheck,
  Sparkles,
  User,
  Users,
} from 'lucide-vue-next'
import type { AccountType } from '@/types/landing'
import { useAuthModal } from '@/composables/useAuthModal'

type PersonalStartPath = 'existing-supplier' | 'public-discovery' | 'both'
type BusinessEntityType = 'llc' | 'enterprise' | 'evaluating'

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

const DIAL_CODES = [
  { code: '+234', flag: 'NG', label: 'Nigeria (+234)' },
  { code: '+233', flag: 'GH', label: 'Ghana (+233)' },
  { code: '+254', flag: 'KE', label: 'Kenya (+254)' },
  { code: '+27', flag: 'ZA', label: 'South Africa (+27)' },
  { code: '+44', flag: 'GB', label: 'United Kingdom (+44)' },
  { code: '+1', flag: 'US', label: 'United States (+1)' },
  { code: '+86', flag: 'CN', label: 'China (+86)' },
  { code: '+971', flag: 'AE', label: 'UAE (+971)' },
] as const

const COUNTRIES = [
  'Nigeria',
  'Ghana',
  'Kenya',
  'South Africa',
  'United Kingdom',
  'United States',
  'United Arab Emirates',
  'China',
  'Other',
] as const

const BUSINESS_INDUSTRIES = [
  'Electronics & electrical goods',
  'Fashion & textiles',
  'Building materials & hardware',
  'Machinery & industrial equipment',
  'FMCG & packaging products',
  'Agro commodities / processing',
  'Other commercial goods',
] as const

const PERSONAL_CATEGORIES = [
  'Electronics & accessories',
  'Fashion & personal apparel',
  'Home & lifestyle goods',
  'Small commercial trial batch',
  'Other personal purchase',
] as const

const BUSINESS_FOCUS_OPTIONS = [
  'Invite existing suppliers',
  'Multi-supplier Deal Arena',
  'Eligible payment coordination',
  'Team roles & approvals',
  'Trade documents & PO records',
] as const

const route = useRoute()
const { openAuth } = useAuthModal()

const activeSlide = ref(0)
let slideTimer: ReturnType<typeof setInterval> | undefined

const currentStep = ref<1 | 2 | 3>(1)
const submitted = ref(false)
const attemptedStep = ref<number | null>(null)

// Step 1 fields (initialise deterministically for SSR hydration; sync URL query on mount)
const accountType = ref<AccountType>('business')
const fullName = ref('')
const email = ref('')
const dialCode = ref('+234')
const phoneNumber = ref('')

// Step 2 fields (Personal)
const personalStartPath = ref<PersonalStartPath>('existing-supplier')
const personalCountry = ref('Nigeria')
const personalCategory = ref<string>(PERSONAL_CATEGORIES[0])

// Step 2 fields (Business)
const businessName = ref('')
const industry = ref<string>('')
const businessCountry = ref('Nigeria')
const businessEntityType = ref<BusinessEntityType>('llc')
const businessFocus = ref<string[]>(['Invite existing suppliers', 'Multi-supplier Deal Arena'])

// Step 3 fields
const password = ref('')
const confirmPassword = ref('')
const showPassword = ref(false)
const agreedToLegal = ref(false)

watch(
  () => route.query.account,
  (val) => {
    if (val === 'personal' || val === 'business') {
      accountType.value = val
    }
  },
)

onMounted(() => {
  if (route.query.account === 'personal' || route.query.account === 'business') {
    accountType.value = route.query.account
  }
  slideTimer = setInterval(() => {
    activeSlide.value = (activeSlide.value + 1) % SHOWCASE_SLIDES.length
  }, 6500)
})

onBeforeUnmount(() => {
  if (slideTimer) clearInterval(slideTimer)
})

function toggleBusinessFocus(item: string) {
  if (businessFocus.value.includes(item)) {
    if (businessFocus.value.length > 1) {
      businessFocus.value = businessFocus.value.filter((entry) => entry !== item)
    }
  } else {
    businessFocus.value = [...businessFocus.value, item]
  }
}

const step1Errors = computed(() => {
  const errs: Record<string, string> = {}
  if (fullName.value.trim().length < 2) {
    errs.fullName = 'Please enter your full name (at least 2 characters).'
  }
  const emailTrim = email.value.trim()
  if (!emailTrim || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrim)) {
    errs.email = 'Please enter a valid email address.'
  }
  const digits = phoneNumber.value.replace(/\D/g, '')
  if (digits.length < 7) {
    errs.phoneNumber = 'Please enter a valid mobile or business phone number.'
  }
  return errs
})

const step2Errors = computed(() => {
  const errs: Record<string, string> = {}
  if (accountType.value === 'business') {
    if (businessName.value.trim().length < 2) {
      errs.businessName = 'Registered or trading business name is required.'
    }
    if (!industry.value) {
      errs.industry = 'Please select your primary trade industry.'
    }
    if (!businessCountry.value) {
      errs.businessCountry = 'Please select a registration country.'
    }
  }
  return errs
})

const step3Errors = computed(() => {
  const errs: Record<string, string> = {}
  if (password.value.length < 8) {
    errs.password = 'Password must be at least 8 characters.'
  }
  if (confirmPassword.value !== password.value) {
    errs.confirmPassword = 'Passwords do not match.'
  }
  if (!agreedToLegal.value) {
    errs.agreedToLegal = 'Please accept the Terms of Service and Privacy Policy to continue.'
  }
  return errs
})

const showError = (step: number, field: string) => {
  if (attemptedStep.value !== step) return ''
  if (step === 1) return step1Errors.value[field] || ''
  if (step === 2) return step2Errors.value[field] || ''
  return step3Errors.value[field] || ''
}

function goToStep(target: 1 | 2 | 3) {
  if (submitted.value) return
  if (target < currentStep.value) {
    attemptedStep.value = null
    currentStep.value = target
  }
}

function handleStep1Next() {
  attemptedStep.value = 1
  if (Object.keys(step1Errors.value).length > 0) return
  attemptedStep.value = null
  currentStep.value = 2
}

function handleStep2Next() {
  attemptedStep.value = 2
  if (Object.keys(step2Errors.value).length > 0) return
  attemptedStep.value = null
  currentStep.value = 3
}

function handleSubmit() {
  attemptedStep.value = 3
  if (Object.keys(step3Errors.value).length > 0) return
  attemptedStep.value = null
  submitted.value = true
}

function resetFlow() {
  submitted.value = false
  currentStep.value = 1
  attemptedStep.value = null
}

const currentSlide = computed(() => SHOWCASE_SLIDES[activeSlide.value]!)

const selectedPersonalPathLabel = computed(() => {
  if (personalStartPath.value === 'existing-supplier') return 'Work with an existing supplier'
  if (personalStartPath.value === 'public-discovery') return 'Discover opt-in public suppliers'
  return 'Both existing suppliers and public discovery'
})

const selectedBusinessEntityLabel = computed(() => {
  if (businessEntityType.value === 'llc') return 'Limited Liability / Incorporated Company'
  if (businessEntityType.value === 'enterprise') return 'Registered Enterprise / Sole Proprietorship'
  return 'Commercial team evaluating fit prior to KYB'
})
</script>

<template>
  <div class="min-h-screen bg-[#f6faf9] lg:grid lg:grid-cols-12 lg:gap-4 lg:p-4">
    <!-- Left Showcase Panel (Desktop) -->
    <aside
      aria-label="Inshippa onboarding highlights"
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
          Global Trade Onboarding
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
        <div class="flex items-center gap-2" role="tablist" aria-label="Onboarding highlights">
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
          Need help onboarding?
        </RouterLink>
      </div>
    </aside>

    <!-- Main Registration Form Surface -->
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

      <!-- Centered Onboarding Container -->
      <div class="mx-auto my-auto w-full max-w-[540px] py-2">
        <!-- Completed Preview State -->
        <section v-if="submitted" aria-live="polite" class="space-y-6 py-4">
          <div class="flex items-center gap-3">
            <span
              class="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#81f271] text-[#032329]"
            >
              <CheckCircle2 class="h-6 w-6" aria-hidden="true" />
            </span>
            <div>
              <span class="text-xs font-semibold uppercase tracking-wider text-[#1f5862]">
                Onboarding Profile Recorded
              </span>
              <h1 class="type-h2 text-[#0a3f48]">
                YOUR {{ accountType === 'business' ? 'BUSINESS' : 'PERSONAL' }} PROFILE IS READY TO REVIEW.
              </h1>
            </div>
          </div>

          <p class="text-sm leading-relaxed text-[#1f5862]">
            This static preview captured your {{ accountType === 'business' ? 'Business' : 'Personal' }}
            onboarding selections for <strong class="text-[#032329]">{{ email }}</strong>. Live account
            creation, email verification, KYB submission and corridor checks connect when the Inshippa
            application APIs go live.
          </p>

          <div class="rounded-2xl border border-[#0a3f48]/15 bg-[#e5fcd3]/45 p-5">
            <h2 class="text-xs font-bold uppercase tracking-wider text-[#0a3f48]">
              Configured Workspace Summary
            </h2>
            <dl class="mt-3 space-y-2 text-sm">
              <div class="flex flex-wrap justify-between gap-2">
                <dt class="text-[#1f5862]">Experience</dt>
                <dd class="font-semibold capitalize text-[#032329]">Inshippa {{ accountType }}</dd>
              </div>
              <div class="flex flex-wrap justify-between gap-2">
                <dt class="text-[#1f5862]">Primary Contact</dt>
                <dd class="font-semibold text-[#032329]">{{ fullName }} ({{ dialCode }} {{ phoneNumber }})</dd>
              </div>
              <template v-if="accountType === 'business'">
                <div class="flex flex-wrap justify-between gap-2">
                  <dt class="text-[#1f5862]">Business Name</dt>
                  <dd class="font-semibold text-[#032329]">{{ businessName }}</dd>
                </div>
                <div class="flex flex-wrap justify-between gap-2">
                  <dt class="text-[#1f5862]">Industry & Country</dt>
                  <dd class="font-semibold text-[#032329]">{{ industry }} · {{ businessCountry }}</dd>
                </div>
                <div class="flex flex-wrap justify-between gap-2">
                  <dt class="text-[#1f5862]">Entity Structure</dt>
                  <dd class="font-semibold text-[#032329]">{{ selectedBusinessEntityLabel }}</dd>
                </div>
              </template>
              <template v-else>
                <div class="flex flex-wrap justify-between gap-2">
                  <dt class="text-[#1f5862]">Supplier Path</dt>
                  <dd class="font-semibold text-[#032329]">{{ selectedPersonalPathLabel }}</dd>
                </div>
                <div class="flex flex-wrap justify-between gap-2">
                  <dt class="text-[#1f5862]">Country & Focus</dt>
                  <dd class="font-semibold text-[#032329]">{{ personalCountry }} · {{ personalCategory }}</dd>
                </div>
              </template>
            </dl>
          </div>

          <div class="flex flex-wrap items-center gap-3 pt-1">
            <RouterLink
              :to="accountType === 'business' ? '/platform/deal-arena' : '/platform/supplier-network'"
              class="btn-lime-pill text-sm md:text-[15px]"
            >
              <span>{{ accountType === 'business' ? 'Explore Deal Arena' : 'Explore Supplier Network' }}</span>
              <ArrowRight class="h-4 w-4" aria-hidden="true" />
            </RouterLink>
            <RouterLink
              to="/contact"
              class="inline-flex items-center justify-center rounded-full border border-[#0a3f48]/25 px-5 py-2.5 text-sm font-semibold text-[#0a3f48] transition hover:bg-[#e5fcd3]/50"
            >
              Talk to Our Team
            </RouterLink>
            <button
              type="button"
              class="text-xs font-semibold text-[#1f5862] underline underline-offset-4 hover:text-[#032329]"
              @click="resetFlow"
            >
              Edit onboarding details
            </button>
          </div>
        </section>

        <!-- Multi-Step Onboarding Form -->
        <template v-else>
          <!-- 3-Segment Stepper Bar (Brydge-inspired, zero overlapping edge controls) -->
          <div class="mb-6">
            <div class="flex items-center justify-between gap-3 text-xs font-semibold">
              <span class="text-[#0a3f48]">
                Step 0{{ currentStep }} of 03
                <span class="ml-1.5 font-normal text-[#1f5862]">
                  —
                  {{
                    currentStep === 1
                      ? 'Experience & Identity'
                      : currentStep === 2
                        ? accountType === 'business'
                          ? 'Business Profile'
                          : 'Purchase Path'
                        : 'Security & Confirmation'
                  }}
                </span>
              </span>
              <span
                class="rounded-full px-2.5 py-0.5 text-[11px] font-semibold capitalize"
                :class="
                  accountType === 'business'
                    ? 'bg-[#032329] text-[#81f271]'
                    : 'bg-[#e5fcd3] text-[#0a3f48]'
                "
              >
                {{ accountType }} Path
              </span>
            </div>

            <div class="mt-2.5 grid grid-cols-3 gap-2" role="navigation" aria-label="Registration steps">
              <button
                v-for="step in ([1, 2, 3] as const)"
                :key="step"
                type="button"
                :disabled="step > currentStep"
                :aria-label="`Step ${step}`"
                class="h-2 rounded-full transition-colors"
                :class="
                  step < currentStep
                    ? 'cursor-pointer bg-[#81f271] hover:bg-[#6ee45d]'
                    : step === currentStep
                      ? 'bg-[#0a3f48]'
                      : 'cursor-default bg-[#0a3f48]/15'
                "
                @click="goToStep(step)"
              />
            </div>
          </div>

          <!-- STEP 1: Experience Selection & Primary Identity -->
          <form v-if="currentStep === 1" class="space-y-5" novalidate @submit.prevent="handleStep1Next">
            <div>
              <h1 class="type-h2 text-[#0a3f48]">Create your Inshippa account</h1>
              <p class="mt-1.5 text-sm leading-relaxed text-[#1f5862]">
                Choose Personal for individual international purchases or Business for commercial
                procurement, Deal Arena and KYB verification. One identity supports both experiences.
              </p>
            </div>

            <!-- Rich Radio Cards: Personal vs Business -->
            <fieldset>
              <legend class="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#0a3f48]">
                Select account experience
              </legend>
              <div class="grid grid-cols-1 gap-3 sm:grid-cols-2" role="radiogroup">
                <button
                  type="button"
                  role="radio"
                  :aria-checked="accountType === 'personal'"
                  class="flex items-start justify-between gap-3 rounded-2xl border p-4 text-left transition"
                  :class="
                    accountType === 'personal'
                      ? 'border-[#0a3f48] bg-[#e5fcd3]/55 shadow-sm'
                      : 'border-[#0a3f48]/15 bg-white hover:border-[#0a3f48]/35'
                  "
                  @click="accountType = 'personal'"
                >
                  <div class="space-y-1">
                    <div class="flex items-center gap-2 text-sm font-semibold text-[#032329]">
                      <User class="h-4 w-4 text-[#0a3f48]" aria-hidden="true" />
                      <span>Personal</span>
                    </div>
                    <p class="text-xs leading-relaxed text-[#1f5862]">
                      Direct purchases with known or public suppliers—simpler workflow without full
                      team procurement tools.
                    </p>
                  </div>
                  <span
                    class="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition"
                    :class="
                      accountType === 'personal'
                        ? 'border-[#0a3f48] bg-[#0a3f48] text-[#81f271]'
                        : 'border-[#0a3f48]/25 bg-white'
                    "
                  >
                    <Check v-if="accountType === 'personal'" class="h-3 w-3" aria-hidden="true" />
                  </span>
                </button>

                <button
                  type="button"
                  role="radio"
                  :aria-checked="accountType === 'business'"
                  class="flex items-start justify-between gap-3 rounded-2xl border p-4 text-left transition"
                  :class="
                    accountType === 'business'
                      ? 'border-[#0a3f48] bg-[#e5fcd3]/55 shadow-sm'
                      : 'border-[#0a3f48]/15 bg-white hover:border-[#0a3f48]/35'
                  "
                  @click="accountType = 'business'"
                >
                  <div class="space-y-1">
                    <div class="flex items-center gap-2 text-sm font-semibold text-[#032329]">
                      <Building2 class="h-4 w-4 text-[#0a3f48]" aria-hidden="true" />
                      <span>Business</span>
                    </div>
                    <p class="text-xs leading-relaxed text-[#1f5862]">
                      Importers & companies needing Business KYB, Supplier Network, Deal Arena and
                      team approvals.
                    </p>
                  </div>
                  <span
                    class="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition"
                    :class="
                      accountType === 'business'
                        ? 'border-[#0a3f48] bg-[#0a3f48] text-[#81f271]'
                        : 'border-[#0a3f48]/25 bg-white'
                    "
                  >
                    <Check v-if="accountType === 'business'" class="h-3 w-3" aria-hidden="true" />
                  </span>
                </button>
              </div>
            </fieldset>

            <div>
              <label for="reg-fullname" class="block text-xs font-semibold text-[#0a3f48]">
                Your full name
              </label>
              <input
                id="reg-fullname"
                v-model="fullName"
                type="text"
                autocomplete="name"
                placeholder="e.g. Adaobi Okafor"
                class="mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm text-[#032329] placeholder-[#1f5862]/45 focus:outline-none focus:ring-2"
                :class="
                  showError(1, 'fullName')
                    ? 'border-red-500 focus:ring-red-200'
                    : 'border-[#0a3f48]/20 focus:border-[#0a3f48] focus:ring-[#81f271]/40'
                "
              />
              <p v-if="showError(1, 'fullName')" role="alert" class="mt-1 text-xs text-red-600">
                {{ showError(1, 'fullName') }}
              </p>
            </div>

            <div>
              <label for="reg-email" class="block text-xs font-semibold text-[#0a3f48]">
                {{ accountType === 'business' ? 'Work email address' : 'Personal or work email address' }}
              </label>
              <input
                id="reg-email"
                v-model="email"
                type="email"
                autocomplete="email"
                :placeholder="accountType === 'business' ? 'name@company.com' : 'name@example.com'"
                class="mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm text-[#032329] placeholder-[#1f5862]/45 focus:outline-none focus:ring-2"
                :class="
                  showError(1, 'email')
                    ? 'border-red-500 focus:ring-red-200'
                    : 'border-[#0a3f48]/20 focus:border-[#0a3f48] focus:ring-[#81f271]/40'
                "
              />
              <p v-if="showError(1, 'email')" role="alert" class="mt-1 text-xs text-red-600">
                {{ showError(1, 'email') }}
              </p>
            </div>

            <div>
              <label for="reg-phone" class="block text-xs font-semibold text-[#0a3f48]">
                {{ accountType === 'business' ? 'Business phone number' : 'Mobile phone number' }}
              </label>
              <div
                class="mt-1.5 flex overflow-hidden rounded-xl border bg-white focus-within:ring-2"
                :class="
                  showError(1, 'phoneNumber')
                    ? 'border-red-500 focus-within:ring-red-200'
                    : 'border-[#0a3f48]/20 focus-within:border-[#0a3f48] focus-within:ring-[#81f271]/40'
                "
              >
                <label for="reg-dialcode" class="sr-only">Country dial code</label>
                <select
                  id="reg-dialcode"
                  v-model="dialCode"
                  class="shrink-0 border-r border-[#0a3f48]/15 bg-[#f6faf9] px-2.5 py-2.5 text-xs font-semibold text-[#032329] focus:outline-none sm:text-sm"
                >
                  <option v-for="item in DIAL_CODES" :key="item.code" :value="item.code">
                    {{ item.flag }} {{ item.code }}
                  </option>
                </select>
                <input
                  id="reg-phone"
                  v-model="phoneNumber"
                  type="tel"
                  autocomplete="tel-national"
                  placeholder="801 234 5678"
                  class="min-w-0 flex-1 px-3.5 py-2.5 text-sm text-[#032329] placeholder-[#1f5862]/45 focus:outline-none"
                />
              </div>
              <p v-if="showError(1, 'phoneNumber')" role="alert" class="mt-1 text-xs text-red-600">
                {{ showError(1, 'phoneNumber') }}
              </p>
            </div>

            <button
              type="submit"
              class="btn-lime-pill w-full justify-center py-3 text-sm md:text-[15px]"
            >
              <span>
                {{
                  accountType === 'business'
                    ? 'Continue to Business Profile'
                    : 'Continue to Purchase Setup'
                }}
              </span>
              <ArrowRight class="h-4 w-4" aria-hidden="true" />
            </button>

            <p class="text-center text-xs text-[#1f5862]">
              Already have an Inshippa account?
              <button
                type="button"
                class="font-semibold text-[#0a3f48] underline underline-offset-4 hover:text-[#032329]"
                @click="openAuth('login', accountType)"
              >
                Log in
              </button>
            </p>
          </form>

          <!-- STEP 2A: Business Context -->
          <form
            v-else-if="currentStep === 2 && accountType === 'business'"
            class="space-y-5"
            novalidate
            @submit.prevent="handleStep2Next"
          >
            <div>
              <h1 class="type-h2 text-[#0a3f48]">Tell us about your business</h1>
              <p class="mt-1.5 text-sm leading-relaxed text-[#1f5862]">
                Set up your commercial workspace context. Business verification (KYB) and corridor
                checks remain separate steps before eligible payment workflows activate.
              </p>
            </div>

            <div>
              <label for="reg-biz-name" class="block text-xs font-semibold text-[#0a3f48]">
                Registered or trading business name
              </label>
              <input
                id="reg-biz-name"
                v-model="businessName"
                type="text"
                autocomplete="organization"
                placeholder="e.g. Horizon Industrial Imports Ltd"
                class="mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm text-[#032329] placeholder-[#1f5862]/45 focus:outline-none focus:ring-2"
                :class="
                  showError(2, 'businessName')
                    ? 'border-red-500 focus:ring-red-200'
                    : 'border-[#0a3f48]/20 focus:border-[#0a3f48] focus:ring-[#81f271]/40'
                "
              />
              <p v-if="showError(2, 'businessName')" role="alert" class="mt-1 text-xs text-red-600">
                {{ showError(2, 'businessName') }}
              </p>
            </div>

            <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label for="reg-industry" class="block text-xs font-semibold text-[#0a3f48]">
                  Primary trade industry
                </label>
                <select
                  id="reg-industry"
                  v-model="industry"
                  class="mt-1.5 w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-[#032329] focus:outline-none focus:ring-2"
                  :class="
                    showError(2, 'industry')
                      ? 'border-red-500 focus:ring-red-200'
                      : 'border-[#0a3f48]/20 focus:border-[#0a3f48] focus:ring-[#81f271]/40'
                  "
                >
                  <option value="" disabled>Select industry...</option>
                  <option v-for="item in BUSINESS_INDUSTRIES" :key="item" :value="item">
                    {{ item }}
                  </option>
                </select>
                <p v-if="showError(2, 'industry')" role="alert" class="mt-1 text-xs text-red-600">
                  {{ showError(2, 'industry') }}
                </p>
              </div>

              <div>
                <label for="reg-biz-country" class="block text-xs font-semibold text-[#0a3f48]">
                  Registration country
                </label>
                <select
                  id="reg-biz-country"
                  v-model="businessCountry"
                  class="mt-1.5 w-full rounded-xl border border-[#0a3f48]/20 bg-white px-3.5 py-2.5 text-sm text-[#032329] focus:border-[#0a3f48] focus:outline-none focus:ring-2 focus:ring-[#81f271]/40"
                >
                  <option v-for="country in COUNTRIES" :key="country" :value="country">
                    {{ country }}
                  </option>
                </select>
              </div>
            </div>

            <!-- Business Type Radio Cards (KYB clarity) -->
            <fieldset>
              <legend class="mb-2 block text-xs font-semibold text-[#0a3f48]">
                Business registration structure
              </legend>
              <div class="space-y-2.5" role="radiogroup">
                <button
                  type="button"
                  role="radio"
                  :aria-checked="businessEntityType === 'llc'"
                  class="flex w-full items-center justify-between gap-3 rounded-2xl border p-3.5 text-left transition"
                  :class="
                    businessEntityType === 'llc'
                      ? 'border-[#0a3f48] bg-[#e5fcd3]/55'
                      : 'border-[#0a3f48]/15 bg-white hover:border-[#0a3f48]/35'
                  "
                  @click="businessEntityType = 'llc'"
                >
                  <div class="flex items-start gap-3">
                    <Building2 class="mt-0.5 h-4 w-4 shrink-0 text-[#0a3f48]" aria-hidden="true" />
                    <div>
                      <span class="block text-sm font-semibold text-[#032329]">
                        Limited Liability / Incorporated Company
                      </span>
                      <span class="mt-0.5 block text-xs text-[#1f5862]">
                        Registered corporate entity with incorporation documents, directors and beneficial ownership for KYB.
                      </span>
                    </div>
                  </div>
                  <span
                    class="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border"
                    :class="
                      businessEntityType === 'llc'
                        ? 'border-[#0a3f48] bg-[#0a3f48] text-[#81f271]'
                        : 'border-[#0a3f48]/25 bg-white'
                    "
                  >
                    <Check v-if="businessEntityType === 'llc'" class="h-3 w-3" aria-hidden="true" />
                  </span>
                </button>

                <button
                  type="button"
                  role="radio"
                  :aria-checked="businessEntityType === 'enterprise'"
                  class="flex w-full items-center justify-between gap-3 rounded-2xl border p-3.5 text-left transition"
                  :class="
                    businessEntityType === 'enterprise'
                      ? 'border-[#0a3f48] bg-[#e5fcd3]/55'
                      : 'border-[#0a3f48]/15 bg-white hover:border-[#0a3f48]/35'
                  "
                  @click="businessEntityType = 'enterprise'"
                >
                  <div class="flex items-start gap-3">
                    <User class="mt-0.5 h-4 w-4 shrink-0 text-[#0a3f48]" aria-hidden="true" />
                    <div>
                      <span class="block text-sm font-semibold text-[#032329]">
                        Registered Enterprise / Sole Proprietorship
                      </span>
                      <span class="mt-0.5 block text-xs text-[#1f5862]">
                        Commercial enterprise or distributor trading under a registered business name.
                      </span>
                    </div>
                  </div>
                  <span
                    class="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border"
                    :class="
                      businessEntityType === 'enterprise'
                        ? 'border-[#0a3f48] bg-[#0a3f48] text-[#81f271]'
                        : 'border-[#0a3f48]/25 bg-white'
                    "
                  >
                    <Check v-if="businessEntityType === 'enterprise'" class="h-3 w-3" aria-hidden="true" />
                  </span>
                </button>

                <button
                  type="button"
                  role="radio"
                  :aria-checked="businessEntityType === 'evaluating'"
                  class="flex w-full items-center justify-between gap-3 rounded-2xl border p-3.5 text-left transition"
                  :class="
                    businessEntityType === 'evaluating'
                      ? 'border-[#0a3f48] bg-[#e5fcd3]/55'
                      : 'border-[#0a3f48]/15 bg-white hover:border-[#0a3f48]/35'
                  "
                  @click="businessEntityType = 'evaluating'"
                >
                  <div class="flex items-start gap-3">
                    <Layers class="mt-0.5 h-4 w-4 shrink-0 text-[#0a3f48]" aria-hidden="true" />
                    <div>
                      <span class="block text-sm font-semibold text-[#032329]">
                        Commercial Team Evaluating Workspace
                      </span>
                      <span class="mt-0.5 block text-xs text-[#1f5862]">
                        Exploring Supplier Network and Deal Arena workflows before formal KYB document submission.
                      </span>
                    </div>
                  </div>
                  <span
                    class="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border"
                    :class="
                      businessEntityType === 'evaluating'
                        ? 'border-[#0a3f48] bg-[#0a3f48] text-[#81f271]'
                        : 'border-[#0a3f48]/25 bg-white'
                    "
                  >
                    <Check v-if="businessEntityType === 'evaluating'" class="h-3 w-3" aria-hidden="true" />
                  </span>
                </button>
              </div>
            </fieldset>

            <div>
              <span class="mb-2 block text-xs font-semibold text-[#0a3f48]">
                Primary capabilities you want to set up
              </span>
              <div class="flex flex-wrap gap-2">
                <button
                  v-for="item in BUSINESS_FOCUS_OPTIONS"
                  :key="item"
                  type="button"
                  class="rounded-full border px-3 py-1.5 text-xs font-semibold transition"
                  :class="
                    businessFocus.includes(item)
                      ? 'border-[#032329] bg-[#032329] text-[#81f271]'
                      : 'border-[#0a3f48]/20 bg-[#f6faf9] text-[#1f5862] hover:border-[#0a3f48]/45'
                  "
                  @click="toggleBusinessFocus(item)"
                >
                  {{ item }}
                </button>
              </div>
            </div>

            <div class="flex items-center gap-3 pt-1">
              <button
                type="button"
                class="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#0a3f48]/25 px-5 py-2.5 text-sm font-semibold text-[#0a3f48] transition hover:bg-[#e5fcd3]/50"
                @click="goToStep(1)"
              >
                <ArrowLeft class="h-4 w-4" aria-hidden="true" />
                Back
              </button>
              <button
                type="submit"
                class="btn-lime-pill flex-1 justify-center py-3 text-sm md:text-[15px]"
              >
                <span>Continue to Security</span>
                <ArrowRight class="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </form>

          <!-- STEP 2B: Personal Context -->
          <form
            v-else-if="currentStep === 2 && accountType === 'personal'"
            class="space-y-5"
            novalidate
            @submit.prevent="handleStep2Next"
          >
            <div>
              <h1 class="type-h2 text-[#0a3f48]">How will you start with Inshippa?</h1>
              <p class="mt-1.5 text-sm leading-relaxed text-[#1f5862]">
                Personal accounts support existing supplier relationships and opt-in public discovery—you
                can always establish a Business workspace later without losing your login.
              </p>
            </div>

            <fieldset>
              <legend class="mb-2 block text-xs font-semibold text-[#0a3f48]">
                Select your starting supplier path
              </legend>
              <div class="space-y-2.5" role="radiogroup">
                <button
                  type="button"
                  role="radio"
                  :aria-checked="personalStartPath === 'existing-supplier'"
                  class="flex w-full items-center justify-between gap-3 rounded-2xl border p-3.5 text-left transition"
                  :class="
                    personalStartPath === 'existing-supplier'
                      ? 'border-[#0a3f48] bg-[#e5fcd3]/55'
                      : 'border-[#0a3f48]/15 bg-white hover:border-[#0a3f48]/35'
                  "
                  @click="personalStartPath = 'existing-supplier'"
                >
                  <div class="flex items-start gap-3">
                    <Users class="mt-0.5 h-4 w-4 shrink-0 text-[#0a3f48]" aria-hidden="true" />
                    <div>
                      <span class="block text-sm font-semibold text-[#032329]">
                        Engage a supplier I already know
                      </span>
                      <span class="mt-0.5 block text-xs text-[#1f5862]">
                        Enter or invite an existing supplier directly—marketplace listing is not required.
                      </span>
                    </div>
                  </div>
                  <span
                    class="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border"
                    :class="
                      personalStartPath === 'existing-supplier'
                        ? 'border-[#0a3f48] bg-[#0a3f48] text-[#81f271]'
                        : 'border-[#0a3f48]/25 bg-white'
                    "
                  >
                    <Check v-if="personalStartPath === 'existing-supplier'" class="h-3 w-3" aria-hidden="true" />
                  </span>
                </button>

                <button
                  type="button"
                  role="radio"
                  :aria-checked="personalStartPath === 'public-discovery'"
                  class="flex w-full items-center justify-between gap-3 rounded-2xl border p-3.5 text-left transition"
                  :class="
                    personalStartPath === 'public-discovery'
                      ? 'border-[#0a3f48] bg-[#e5fcd3]/55'
                      : 'border-[#0a3f48]/15 bg-white hover:border-[#0a3f48]/35'
                  "
                  @click="personalStartPath = 'public-discovery'"
                >
                  <div class="flex items-start gap-3">
                    <Compass class="mt-0.5 h-4 w-4 shrink-0 text-[#0a3f48]" aria-hidden="true" />
                    <div>
                      <span class="block text-sm font-semibold text-[#032329]">
                        Discover opt-in public suppliers
                      </span>
                      <span class="mt-0.5 block text-xs text-[#1f5862]">
                        Browse publicly discoverable profiles, send enquiries and request clear quotations.
                      </span>
                    </div>
                  </div>
                  <span
                    class="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border"
                    :class="
                      personalStartPath === 'public-discovery'
                        ? 'border-[#0a3f48] bg-[#0a3f48] text-[#81f271]'
                        : 'border-[#0a3f48]/25 bg-white'
                    "
                  >
                    <Check v-if="personalStartPath === 'public-discovery'" class="h-3 w-3" aria-hidden="true" />
                  </span>
                </button>

                <button
                  type="button"
                  role="radio"
                  :aria-checked="personalStartPath === 'both'"
                  class="flex w-full items-center justify-between gap-3 rounded-2xl border p-3.5 text-left transition"
                  :class="
                    personalStartPath === 'both'
                      ? 'border-[#0a3f48] bg-[#e5fcd3]/55'
                      : 'border-[#0a3f48]/15 bg-white hover:border-[#0a3f48]/35'
                  "
                  @click="personalStartPath = 'both'"
                >
                  <div class="flex items-start gap-3">
                    <Globe2 class="mt-0.5 h-4 w-4 shrink-0 text-[#0a3f48]" aria-hidden="true" />
                    <div>
                      <span class="block text-sm font-semibold text-[#032329]">
                        Both existing suppliers & public discovery
                      </span>
                      <span class="mt-0.5 block text-xs text-[#1f5862]">
                        Keep trusted partner purchases alongside opt-in supplier discovery.
                      </span>
                    </div>
                  </div>
                  <span
                    class="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border"
                    :class="
                      personalStartPath === 'both'
                        ? 'border-[#0a3f48] bg-[#0a3f48] text-[#81f271]'
                        : 'border-[#0a3f48]/25 bg-white'
                    "
                  >
                    <Check v-if="personalStartPath === 'both'" class="h-3 w-3" aria-hidden="true" />
                  </span>
                </button>
              </div>
            </fieldset>

            <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label for="reg-personal-country" class="block text-xs font-semibold text-[#0a3f48]">
                  Country of residence
                </label>
                <select
                  id="reg-personal-country"
                  v-model="personalCountry"
                  class="mt-1.5 w-full rounded-xl border border-[#0a3f48]/20 bg-white px-3.5 py-2.5 text-sm text-[#032329] focus:border-[#0a3f48] focus:outline-none focus:ring-2 focus:ring-[#81f271]/40"
                >
                  <option v-for="country in COUNTRIES" :key="country" :value="country">
                    {{ country }}
                  </option>
                </select>
              </div>

              <div>
                <label for="reg-personal-cat" class="block text-xs font-semibold text-[#0a3f48]">
                  Intended purchase focus
                </label>
                <select
                  id="reg-personal-cat"
                  v-model="personalCategory"
                  class="mt-1.5 w-full rounded-xl border border-[#0a3f48]/20 bg-white px-3.5 py-2.5 text-sm text-[#032329] focus:border-[#0a3f48] focus:outline-none focus:ring-2 focus:ring-[#81f271]/40"
                >
                  <option v-for="cat in PERSONAL_CATEGORIES" :key="cat" :value="cat">
                    {{ cat }}
                  </option>
                </select>
              </div>
            </div>

            <div class="rounded-2xl border border-[#0a3f48]/12 bg-[#f6faf9] p-3.5 text-xs leading-relaxed text-[#1f5862]">
              <strong class="text-[#032329]">Note:</strong> Personal accounts must not be used to bypass
              business KYB verification. If purchasing becomes a commercial activity, you can upgrade to
              a separate Business workspace anytime.
            </div>

            <div class="flex items-center gap-3 pt-1">
              <button
                type="button"
                class="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#0a3f48]/25 px-5 py-2.5 text-sm font-semibold text-[#0a3f48] transition hover:bg-[#e5fcd3]/50"
                @click="goToStep(1)"
              >
                <ArrowLeft class="h-4 w-4" aria-hidden="true" />
                Back
              </button>
              <button
                type="submit"
                class="btn-lime-pill flex-1 justify-center py-3 text-sm md:text-[15px]"
              >
                <span>Continue to Security</span>
                <ArrowRight class="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </form>

          <!-- STEP 3: Password, Trust Boundaries & Legal Acceptance -->
          <form v-else class="space-y-5" novalidate @submit.prevent="handleSubmit">
            <div>
              <h1 class="type-h2 text-[#0a3f48]">Secure your account & confirm</h1>
              <p class="mt-1.5 text-sm leading-relaxed text-[#1f5862]">
                Review your {{ accountType === 'business' ? 'Business' : 'Personal' }} setup details,
                create your password and confirm Inshippa terms.
              </p>
            </div>

            <!-- Compact Live Summary -->
            <div class="rounded-2xl border border-[#0a3f48]/15 bg-[#e5fcd3]/40 p-4 text-xs">
              <div class="flex items-center justify-between gap-2">
                <span class="font-bold uppercase tracking-wider text-[#0a3f48]">
                  {{ accountType === 'business' ? 'Business Workspace' : 'Personal Account' }}
                </span>
                <button
                  type="button"
                  class="font-semibold text-[#0a3f48] underline underline-offset-2"
                  @click="goToStep(1)"
                >
                  Change
                </button>
              </div>
              <p class="mt-1.5 text-[#032329]">
                <strong>{{ fullName }}</strong> · {{ email }} · {{ dialCode }} {{ phoneNumber }}
              </p>
              <p v-if="accountType === 'business'" class="mt-0.5 text-[#1f5862]">
                {{ businessName }} — {{ industry }} ({{ businessCountry }})
              </p>
              <p v-else class="mt-0.5 text-[#1f5862]">
                {{ selectedPersonalPathLabel }} · {{ personalCountry }}
              </p>
            </div>

            <div>
              <label for="reg-password" class="block text-xs font-semibold text-[#0a3f48]">
                Create password
              </label>
              <div class="relative mt-1.5">
                <input
                  id="reg-password"
                  v-model="password"
                  :type="showPassword ? 'text' : 'password'"
                  autocomplete="new-password"
                  placeholder="Minimum 8 characters"
                  class="w-full rounded-xl border px-3.5 py-2.5 pr-11 text-sm text-[#032329] placeholder-[#1f5862]/45 focus:outline-none focus:ring-2"
                  :class="
                    showError(3, 'password')
                      ? 'border-red-500 focus:ring-red-200'
                      : 'border-[#0a3f48]/20 focus:border-[#0a3f48] focus:ring-[#81f271]/40'
                  "
                />
                <button
                  type="button"
                  class="absolute inset-y-0 right-0 flex items-center px-3 text-[#1f5862] hover:text-[#032329]"
                  :aria-label="showPassword ? 'Hide password' : 'Show password'"
                  @click="showPassword = !showPassword"
                >
                  <EyeOff v-if="showPassword" class="h-4 w-4" aria-hidden="true" />
                  <Eye v-else class="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <p v-if="showError(3, 'password')" role="alert" class="mt-1 text-xs text-red-600">
                {{ showError(3, 'password') }}
              </p>
            </div>

            <div>
              <label for="reg-password-confirm" class="block text-xs font-semibold text-[#0a3f48]">
                Confirm password
              </label>
              <input
                id="reg-password-confirm"
                v-model="confirmPassword"
                :type="showPassword ? 'text' : 'password'"
                autocomplete="new-password"
                placeholder="Re-enter password"
                class="mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm text-[#032329] placeholder-[#1f5862]/45 focus:outline-none focus:ring-2"
                :class="
                  showError(3, 'confirmPassword')
                    ? 'border-red-500 focus:ring-red-200'
                    : 'border-[#0a3f48]/20 focus:border-[#0a3f48] focus:ring-[#81f271]/40'
                "
              />
              <p v-if="showError(3, 'confirmPassword')" role="alert" class="mt-1 text-xs text-red-600">
                {{ showError(3, 'confirmPassword') }}
              </p>
            </div>

            <!-- Trust & Eligibility Clarity -->
            <div class="flex items-start gap-2.5 rounded-2xl border border-[#0a3f48]/12 bg-[#f6faf9] p-3.5 text-xs leading-relaxed text-[#1f5862]">
              <ShieldCheck class="mt-0.5 h-4 w-4 shrink-0 text-[#0a3f48]" aria-hidden="true" />
              <p>
                Registration establishes your user profile. Business verification (KYB), supplier
                beneficiary checks, and Inshippa Pay routes depend on corridor, customer eligibility,
                purpose and partner compliance review.
              </p>
            </div>

            <div>
              <label class="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-[#1f5862]">
                <input
                  v-model="agreedToLegal"
                  type="checkbox"
                  class="mt-0.5 h-4 w-4 rounded border-[#0a3f48]/30 text-[#0a3f48] focus:ring-[#81f271]"
                />
                <span>
                  I agree to the
                  <RouterLink to="/terms" class="font-semibold text-[#0a3f48] underline underline-offset-2">
                    Terms of Service
                  </RouterLink>
                  and acknowledge the
                  <RouterLink to="/privacy" class="font-semibold text-[#0a3f48] underline underline-offset-2">
                    Privacy Policy
                  </RouterLink>.
                </span>
              </label>
              <p v-if="showError(3, 'agreedToLegal')" role="alert" class="mt-1 text-xs text-red-600">
                {{ showError(3, 'agreedToLegal') }}
              </p>
            </div>

            <div class="flex items-center gap-3 pt-1">
              <button
                type="button"
                class="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#0a3f48]/25 px-5 py-2.5 text-sm font-semibold text-[#0a3f48] transition hover:bg-[#e5fcd3]/50"
                @click="goToStep(2)"
              >
                <ArrowLeft class="h-4 w-4" aria-hidden="true" />
                Back
              </button>
              <button
                type="submit"
                class="btn-lime-pill flex-1 justify-center py-3 text-sm md:text-[15px]"
              >
                <span>Complete {{ accountType === 'business' ? 'Business' : 'Personal' }} Setup</span>
                <ArrowRight class="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </form>
        </template>
      </div>

      <!-- Subtle Legal & Support Footer -->
      <footer
        class="mx-auto mt-8 flex w-full max-w-[540px] flex-wrap items-center justify-between gap-3 border-t border-[#0a3f48]/10 pt-4 text-xs text-[#1f5862]"
      >
        <span>
          Having trouble registering?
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
