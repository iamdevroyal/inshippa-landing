<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { ArrowRight, Building2, CheckCircle2, Eye, EyeOff, ShieldCheck, User } from 'lucide-vue-next'
import AuthSplitLayout from '@/components/auth/AuthSplitLayout.vue'
import type { AccountType } from '@/types/landing'

const route = useRoute()

const preferredWorkspace = ref<AccountType>('business')
const email = ref('')
const password = ref('')
const showPassword = ref(false)
const attempted = ref(false)
const submitted = ref(false)

onMounted(() => {
  if (route.query.account === 'personal' || route.query.account === 'business') {
    preferredWorkspace.value = route.query.account
  }
})

const errors = computed(() => {
  const errs: Record<string, string> = {}
  const emailTrim = email.value.trim()
  if (!emailTrim || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrim)) {
    errs.email = 'Please enter a valid email address.'
  }
  if (!password.value || password.value.length < 6) {
    errs.password = 'Please enter your password (minimum 6 characters).'
  }
  return errs
})

function handleSubmit() {
  attempted.value = true
  if (Object.keys(errors.value).length > 0) return
  attempted.value = false
  submitted.value = true
}

function resetPreview() {
  submitted.value = false
  password.value = ''
}
</script>

<template>
  <AuthSplitLayout support-prompt="Having trouble logging in?" badge-label="Account Access">
    <section v-if="submitted" aria-live="polite" class="space-y-6 py-4">
      <div class="flex items-center gap-3">
        <span
          class="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#81f271] text-[#032329]"
        >
          <CheckCircle2 class="h-6 w-6" aria-hidden="true" />
        </span>
        <div>
          <span class="text-xs font-semibold uppercase tracking-wider text-[#1f5862]">
            Account Access Preview
          </span>
          <h1 class="type-h2 text-[#0a3f48]">
            READY TO OPEN YOUR {{ preferredWorkspace === 'business' ? 'BUSINESS' : 'PERSONAL' }} WORKSPACE.
          </h1>
        </div>
      </div>

      <p class="text-sm leading-relaxed text-[#1f5862]">
        This static marketing preview verified your sign-in input for
        <strong class="text-[#032329]">{{ email }}</strong>. Live session authentication, MFA and
        Personal/Business workspace switching connect directly when the Inshippa application endpoints
        go live.
      </p>

      <div class="rounded-2xl border border-[#0a3f48]/15 bg-[#e5fcd3]/45 p-5 text-sm text-[#1f5862]">
        <p class="font-semibold text-[#032329]">Shared Identity Architecture</p>
        <p class="mt-1 text-xs leading-relaxed">
          One Inshippa login accesses both your Personal purchase history and any Business workspaces
          where you are an authorised owner or team member, while keeping personal and business
          records separated.
        </p>
      </div>

      <div class="flex flex-wrap items-center gap-3 pt-1">
        <RouterLink
          :to="preferredWorkspace === 'business' ? '/platform/deal-arena' : '/solutions/personal'"
          class="btn-lime-pill text-sm md:text-[15px]"
        >
          <span>{{ preferredWorkspace === 'business' ? 'Explore Deal Arena' : 'Explore Personal' }}</span>
          <ArrowRight class="h-4 w-4" aria-hidden="true" />
        </RouterLink>
        <button
          type="button"
          class="text-xs font-semibold text-[#1f5862] underline underline-offset-4 hover:text-[#032329]"
          @click="resetPreview"
        >
          Use a different email
        </button>
      </div>
    </section>

    <form v-else class="space-y-5" novalidate @submit.prevent="handleSubmit">
      <div>
        <span
          class="inline-flex items-center rounded-full bg-[#e5fcd3] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#0a3f48]"
        >
          One Shared Identity
        </span>
        <h1 class="type-h2 mt-3 text-[#0a3f48]">Log in to your Inshippa account</h1>
        <p class="mt-1.5 text-sm leading-relaxed text-[#1f5862]">
          Access your Personal purchase history, Supplier Network and authorised Business workspaces
          through one sign-in.
        </p>
      </div>

      <!-- Optional Context Selector (grounded in Personal + Business shared identity) -->
      <div>
        <span class="mb-2 block text-xs font-semibold text-[#0a3f48]">
          Starting workspace view
        </span>
        <div class="grid grid-cols-2 gap-2.5" role="radiogroup" aria-label="Workspace view">
          <button
            type="button"
            role="radio"
            :aria-checked="preferredWorkspace === 'personal'"
            class="flex items-center justify-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-semibold transition sm:text-sm"
            :class="
              preferredWorkspace === 'personal'
                ? 'border-[#0a3f48] bg-[#e5fcd3]/65 text-[#032329]'
                : 'border-[#0a3f48]/15 bg-white text-[#1f5862] hover:border-[#0a3f48]/35'
            "
            @click="preferredWorkspace = 'personal'"
          >
            <User class="h-4 w-4 text-[#0a3f48]" aria-hidden="true" />
            <span>Personal</span>
          </button>
          <button
            type="button"
            role="radio"
            :aria-checked="preferredWorkspace === 'business'"
            class="flex items-center justify-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-semibold transition sm:text-sm"
            :class="
              preferredWorkspace === 'business'
                ? 'border-[#0a3f48] bg-[#e5fcd3]/65 text-[#032329]'
                : 'border-[#0a3f48]/15 bg-white text-[#1f5862] hover:border-[#0a3f48]/35'
            "
            @click="preferredWorkspace = 'business'"
          >
            <Building2 class="h-4 w-4 text-[#0a3f48]" aria-hidden="true" />
            <span>Business Workspace</span>
          </button>
        </div>
      </div>

      <div>
        <label for="login-email" class="block text-xs font-semibold text-[#0a3f48]">
          Email address
        </label>
        <input
          id="login-email"
          v-model="email"
          type="email"
          autocomplete="email"
          placeholder="name@company.com"
          class="mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm text-[#032329] placeholder-[#1f5862]/45 focus:outline-none focus:ring-2"
          :class="
            attempted && errors.email
              ? 'border-red-500 focus:ring-red-200'
              : 'border-[#0a3f48]/20 focus:border-[#0a3f48] focus:ring-[#81f271]/40'
          "
        />
        <p v-if="attempted && errors.email" role="alert" class="mt-1 text-xs text-red-600">
          {{ errors.email }}
        </p>
      </div>

      <div>
        <div class="flex items-center justify-between gap-2">
          <label for="login-password" class="block text-xs font-semibold text-[#0a3f48]">
            Password
          </label>
          <RouterLink
            to="/forgot-password"
            class="text-xs font-semibold text-[#0a3f48] underline underline-offset-4 hover:text-[#032329]"
          >
            Forgot password?
          </RouterLink>
        </div>
        <div class="relative mt-1.5">
          <input
            id="login-password"
            v-model="password"
            :type="showPassword ? 'text' : 'password'"
            autocomplete="current-password"
            placeholder="Enter your password"
            class="w-full rounded-xl border px-3.5 py-2.5 pr-11 text-sm text-[#032329] placeholder-[#1f5862]/45 focus:outline-none focus:ring-2"
            :class="
              attempted && errors.password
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
        <p v-if="attempted && errors.password" role="alert" class="mt-1 text-xs text-red-600">
          {{ errors.password }}
        </p>
      </div>

      <button
        type="submit"
        class="btn-lime-pill w-full justify-center py-3 text-sm md:text-[15px]"
      >
        <span>Continue</span>
        <ArrowRight class="h-4 w-4" aria-hidden="true" />
      </button>

      <div class="flex items-start gap-2.5 rounded-2xl border border-[#0a3f48]/10 bg-[#f6faf9] p-3.5 text-xs leading-relaxed text-[#1f5862]">
        <ShieldCheck class="mt-0.5 h-4 w-4 shrink-0 text-[#0a3f48]" aria-hidden="true" />
        <p>
          Need to protect a shared account? Notify Inshippa immediately if you suspect unauthorised
          access or compromised login credentials.
        </p>
      </div>

      <p class="text-center text-xs text-[#1f5862]">
        New to Inshippa?
        <RouterLink
          :to="{ path: '/register', query: { account: preferredWorkspace } }"
          class="font-semibold text-[#0a3f48] underline underline-offset-4 hover:text-[#032329]"
        >
          Create an account
        </RouterLink>
      </p>
    </form>
  </AuthSplitLayout>
</template>
