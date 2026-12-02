<script setup lang="ts">
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { ArrowLeft, ArrowRight, CheckCircle2, Eye, EyeOff, KeyRound, Mail } from 'lucide-vue-next'
import AuthSplitLayout from '@/components/auth/AuthSplitLayout.vue'

const step = ref<'email' | 'verify' | 'done'>('email')
const email = ref('')
const otp = ref('')
const newPassword = ref('')
const confirmPassword = ref('')
const showPassword = ref(false)
const attempted = ref<'email' | 'verify' | null>(null)

const emailError = computed(() => {
  const emailTrim = email.value.trim()
  if (!emailTrim || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrim)) {
    return 'Please enter the email address associated with your account.'
  }
  return ''
})

const verifyErrors = computed(() => {
  const errs: Record<string, string> = {}
  if (!/^\d{6}$/.test(otp.value.trim())) {
    errs.otp = 'Enter the 6-digit verification code sent to your email.'
  }
  if (newPassword.value.length < 8) {
    errs.newPassword = 'New password must be at least 8 characters.'
  }
  if (confirmPassword.value !== newPassword.value) {
    errs.confirmPassword = 'Passwords do not match.'
  }
  return errs
})

function handleRequestOtp() {
  attempted.value = 'email'
  if (emailError.value) return
  attempted.value = null
  step.value = 'verify'
}

function handleConfirmReset() {
  attempted.value = 'verify'
  if (Object.keys(verifyErrors.value).length > 0) return
  attempted.value = null
  step.value = 'done'
}
</script>

<template>
  <AuthSplitLayout support-prompt="Trouble recovering your account?" badge-label="Account Recovery">
    <!-- Completed Recovery Preview -->
    <section v-if="step === 'done'" aria-live="polite" class="space-y-6 py-4">
      <div class="flex items-center gap-3">
        <span
          class="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#81f271] text-[#032329]"
        >
          <CheckCircle2 class="h-6 w-6" aria-hidden="true" />
        </span>
        <div>
          <span class="text-xs font-semibold uppercase tracking-wider text-[#1f5862]">
            Recovery Preview Complete
          </span>
          <h1 class="type-h2 text-[#0a3f48]">PASSWORD RESET REQUEST VERIFIED.</h1>
        </div>
      </div>

      <p class="text-sm leading-relaxed text-[#1f5862]">
        This static marketing preview simulated the verification code and password reset sequence for
        <strong class="text-[#032329]">{{ email }}</strong>. Live OTP email dispatch and credential
        updates activate once the Inshippa authentication service is wired in.
      </p>

      <div class="flex flex-wrap items-center gap-3 pt-1">
        <RouterLink to="/login" class="btn-lime-pill text-sm md:text-[15px]">
          <span>Return to Log in</span>
          <ArrowRight class="h-4 w-4" aria-hidden="true" />
        </RouterLink>
        <RouterLink
          to="/contact"
          class="inline-flex items-center justify-center rounded-full border border-[#0a3f48]/25 px-5 py-2.5 text-sm font-semibold text-[#0a3f48] transition hover:bg-[#e5fcd3]/50"
        >
          Contact Support
        </RouterLink>
      </div>
    </section>

    <!-- Step 1 & Step 2 Form -->
    <div v-else class="space-y-5">
      <RouterLink
        to="/login"
        class="inline-flex items-center gap-1.5 rounded-full border border-[#0a3f48]/15 px-3 py-1.5 text-xs font-semibold text-[#0a3f48] transition hover:bg-[#e5fcd3]/60"
      >
        <ArrowLeft class="h-3.5 w-3.5" aria-hidden="true" />
        Back to log in
      </RouterLink>

      <!-- Step 1: Request OTP -->
      <form v-if="step === 'email'" class="space-y-5" novalidate @submit.prevent="handleRequestOtp">
        <div>
          <h1 class="type-h2 text-[#0a3f48]">Forgot your password?</h1>
          <p class="mt-1.5 text-sm leading-relaxed text-[#1f5862]">
            Enter the email linked to your Inshippa identity. We'll send a one-time verification code
            so you can set a new password safely.
          </p>
        </div>

        <div>
          <label for="forgot-email" class="block text-xs font-semibold text-[#0a3f48]">
            Email address
          </label>
          <div class="relative mt-1.5">
            <input
              id="forgot-email"
              v-model="email"
              type="email"
              autocomplete="email"
              placeholder="name@company.com"
              class="w-full rounded-xl border px-3.5 py-2.5 pr-10 text-sm text-[#032329] placeholder-[#1f5862]/45 focus:outline-none focus:ring-2"
              :class="
                attempted === 'email' && emailError
                  ? 'border-red-500 focus:ring-red-200'
                  : 'border-[#0a3f48]/20 focus:border-[#0a3f48] focus:ring-[#81f271]/40'
              "
            />
            <Mail
              class="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#1f5862]/60"
              aria-hidden="true"
            />
          </div>
          <p v-if="attempted === 'email' && emailError" role="alert" class="mt-1 text-xs text-red-600">
            {{ emailError }}
          </p>
        </div>

        <button
          type="submit"
          class="btn-lime-pill w-full justify-center py-3 text-sm md:text-[15px]"
        >
          <span>Continue</span>
          <ArrowRight class="h-4 w-4" aria-hidden="true" />
        </button>
      </form>

      <!-- Step 2: Enter Verification Code & New Password -->
      <form v-else class="space-y-5" novalidate @submit.prevent="handleConfirmReset">
        <div>
          <span
            class="inline-flex items-center gap-1.5 rounded-full bg-[#e5fcd3] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#0a3f48]"
          >
            <KeyRound class="h-3 w-3" aria-hidden="true" />
            Code Step · Preview Mode
          </span>
          <h1 class="type-h2 mt-3 text-[#0a3f48]">Enter verification code & new password</h1>
          <p class="mt-1.5 text-sm leading-relaxed text-[#1f5862]">
            Enter the 6-digit verification code for <strong class="text-[#032329]">{{ email }}</strong>
            and choose your new password.
          </p>
        </div>

        <div>
          <label for="forgot-otp" class="block text-xs font-semibold text-[#0a3f48]">
            6-digit verification code
          </label>
          <input
            id="forgot-otp"
            v-model="otp"
            type="text"
            inputmode="numeric"
            maxlength="6"
            placeholder="000000"
            class="mt-1.5 w-full rounded-xl border px-3.5 py-2.5 font-mono text-sm tracking-[0.35em] text-[#032329] placeholder-[#1f5862]/45 focus:outline-none focus:ring-2"
            :class="
              attempted === 'verify' && verifyErrors.otp
                ? 'border-red-500 focus:ring-red-200'
                : 'border-[#0a3f48]/20 focus:border-[#0a3f48] focus:ring-[#81f271]/40'
            "
          />
          <p v-if="attempted === 'verify' && verifyErrors.otp" role="alert" class="mt-1 text-xs text-red-600">
            {{ verifyErrors.otp }}
          </p>
        </div>

        <div>
          <label for="forgot-password" class="block text-xs font-semibold text-[#0a3f48]">
            New password
          </label>
          <div class="relative mt-1.5">
            <input
              id="forgot-password"
              v-model="newPassword"
              :type="showPassword ? 'text' : 'password'"
              autocomplete="new-password"
              placeholder="Minimum 8 characters"
              class="w-full rounded-xl border px-3.5 py-2.5 pr-11 text-sm text-[#032329] placeholder-[#1f5862]/45 focus:outline-none focus:ring-2"
              :class="
                attempted === 'verify' && verifyErrors.newPassword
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
          <p
            v-if="attempted === 'verify' && verifyErrors.newPassword"
            role="alert"
            class="mt-1 text-xs text-red-600"
          >
            {{ verifyErrors.newPassword }}
          </p>
        </div>

        <div>
          <label for="forgot-password-confirm" class="block text-xs font-semibold text-[#0a3f48]">
            Confirm new password
          </label>
          <input
            id="forgot-password-confirm"
            v-model="confirmPassword"
            :type="showPassword ? 'text' : 'password'"
            autocomplete="new-password"
            placeholder="Re-enter new password"
            class="mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm text-[#032329] placeholder-[#1f5862]/45 focus:outline-none focus:ring-2"
            :class="
              attempted === 'verify' && verifyErrors.confirmPassword
                ? 'border-red-500 focus:ring-red-200'
                : 'border-[#0a3f48]/20 focus:border-[#0a3f48] focus:ring-[#81f271]/40'
            "
          />
          <p
            v-if="attempted === 'verify' && verifyErrors.confirmPassword"
            role="alert"
            class="mt-1 text-xs text-red-600"
          >
            {{ verifyErrors.confirmPassword }}
          </p>
        </div>

        <div class="flex items-center gap-3 pt-1">
          <button
            type="button"
            class="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#0a3f48]/25 px-5 py-2.5 text-sm font-semibold text-[#0a3f48] transition hover:bg-[#e5fcd3]/50"
            @click="step = 'email'; attempted = null"
          >
            <ArrowLeft class="h-4 w-4" aria-hidden="true" />
            Change email
          </button>
          <button
            type="submit"
            class="btn-lime-pill flex-1 justify-center py-3 text-sm md:text-[15px]"
          >
            <span>Update Password</span>
            <ArrowRight class="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </form>
    </div>
  </AuthSplitLayout>
</template>
