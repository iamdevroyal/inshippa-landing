<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'
import { RouterLink } from 'vue-router'
import { CheckCircle2, X } from 'lucide-vue-next'
import type { AccountType } from '@/types/landing'
import ActionButton from '@/components/buttons/ActionButton.vue'

export type ModalKind = 'signup' | 'login' | 'contact' | 'legal' | null

const props = defineProps<{
  kind: ModalKind
  defaultAccount?: AccountType
}>()

const emit = defineEmits<{
  close: []
}>()

const isMounted = ref(false)
const selectedAccount = ref<AccountType>(props.defaultAccount ?? 'business')
const submitted = ref(false)
const emailInput = ref('')
const companyOrName = ref('')

onMounted(() => {
  isMounted.value = true
})

watch(
  () => props.kind,
  () => {
    submitted.value = false
    if (props.defaultAccount) selectedAccount.value = props.defaultAccount
  },
)

function handleSubmit() {
  submitted.value = true
}
</script>

<template>
  <Teleport v-if="isMounted" to="body">
    <div
      v-if="kind"
      class="fixed inset-0 z-50 flex items-center justify-center bg-[#032329]/80 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      @click.self="emit('close')"
    >
      <div
        class="relative w-full max-w-[500px] rounded-3xl border border-[#87aeb5]/35 bg-[#032329] p-6 text-white shadow-2xl md:p-8"
      >
        <button
          type="button"
          class="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-[#0a3f48] text-white/80 hover:text-white"
          aria-label="Close dialog"
          @click="emit('close')"
        >
          <X class="h-4 w-4" />
        </button>

        <template v-if="kind === 'legal'">
          <span class="text-xs font-semibold uppercase tracking-wider text-[#81f271]">
            Platform Disclosure Notice
          </span>
          <h3 class="mt-2 text-2xl font-semibold text-white">Transparency & Scope</h3>
          <div class="mt-4 space-y-3 text-sm leading-relaxed text-[#eef8fa]/90">
            <p>
              Inshippa is a trade coordination and payments platform connecting supplier networks,
              multi-supplier sourcing workflows, trade records and eligible cross-border payment
              processes.
            </p>
            <p>
              Public supplier listing is opt-in and separate from verification or payment eligibility.
              Payment route availability depends on corridor, customer, purpose, compliance checks and
              provider support.
            </p>
            <p class="text-xs text-[#b1debe]">
              Dedicated legal, privacy and terms pages will link here once hosted alongside the
              Inshippa application deployment.
            </p>
          </div>
        </template>

        <template v-else-if="submitted">
          <div class="py-4 text-center">
            <span
              class="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#81f271] text-[#032329]"
            >
              <CheckCircle2 class="h-6 w-6" />
            </span>
            <h3 class="mt-4 text-2xl font-semibold text-white">Request Recorded</h3>
            <p class="mt-2 text-sm leading-relaxed text-[#b1debe]">
              This static marketing preview captured your selection ({{ selectedAccount }} account).
              Live onboarding and authentication will connect directly when the Inshippa application
              and API endpoints are wired in.
            </p>
            <div class="mt-6">
              <ActionButton variant="primary" @click="emit('close')">Done</ActionButton>
            </div>
          </div>
        </template>

        <template v-else>
          <span class="text-xs font-semibold uppercase tracking-wider text-[#81f271]">
            {{
              kind === 'login'
                ? 'Account Access'
                : kind === 'contact'
                  ? 'Inshippa Team'
                  : 'Create Your Account'
            }}
          </span>
          <h3 class="mt-2 text-2xl font-semibold text-white">
            {{
              kind === 'login'
                ? 'Log in to Inshippa'
                : kind === 'contact'
                  ? 'Talk to Our Team'
                  : 'Get Started with Inshippa'
            }}
          </h3>
          <p class="mt-1.5 text-sm text-[#b1debe]">
            {{
              kind === 'contact'
                ? 'Tell us about your supplier sourcing or cross-border trade workflow.'
                : 'Choose Personal or Business to preview your account onboarding path.'
            }}
          </p>

          <form class="mt-5 space-y-4" @submit.prevent="handleSubmit">
            <div v-if="kind !== 'contact'" class="grid grid-cols-2 gap-2.5">
              <button
                v-for="acct in (['personal', 'business'] as const)"
                :key="acct"
                type="button"
                class="rounded-xl border px-3.5 py-2.5 text-sm font-semibold capitalize transition"
                :class="
                  selectedAccount === acct
                    ? 'border-[#81f271] bg-[#0a3f48] text-[#81f271]'
                    : 'border-white/15 bg-[#07353d]/50 text-white/80 hover:border-white/30'
                "
                @click="selectedAccount = acct"
              >
                {{ acct }}
              </button>
            </div>

            <div>
              <label class="block text-xs font-semibold text-[#b1debe]" for="modal-name">
                {{ selectedAccount === 'business' ? 'Name or Company' : 'Full Name' }}
              </label>
              <input
                id="modal-name"
                v-model="companyOrName"
                type="text"
                required
                placeholder="Your name"
                class="mt-1.5 w-full rounded-xl border border-white/15 bg-[#07353d] px-3.5 py-2.5 text-sm text-white placeholder-white/40"
              />
            </div>

            <div>
              <label class="block text-xs font-semibold text-[#b1debe]" for="modal-email">
                Work or Personal Email
              </label>
              <input
                id="modal-email"
                v-model="emailInput"
                type="email"
                required
                placeholder="name@company.com"
                class="mt-1.5 w-full rounded-xl border border-white/15 bg-[#07353d] px-3.5 py-2.5 text-sm text-white placeholder-white/40"
              />
            </div>

            <div class="pt-1">
              <ActionButton type="submit" variant="primary" class="w-full">
                {{
                  kind === 'login'
                    ? 'Continue to Account Preview'
                    : kind === 'contact'
                      ? 'Submit Enquiry'
                      : `Continue (${selectedAccount === 'business' ? 'Business' : 'Personal'})`
                }}
              </ActionButton>
            </div>

            <p v-if="kind === 'login'" class="text-center text-xs text-[#b1debe]">
              New to Inshippa?
              <RouterLink
                :to="{ path: '/register', query: { account: selectedAccount } }"
                class="font-semibold text-[#81f271] underline underline-offset-4 hover:text-white"
                @click="emit('close')"
              >
                Create your account
              </RouterLink>
            </p>
          </form>
        </template>
      </div>
    </div>
  </Teleport>
</template>
