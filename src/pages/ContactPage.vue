<script setup lang="ts">
import { ref } from 'vue'
import { CheckCircle2, Send } from 'lucide-vue-next'
import { useAuthModal } from '@/composables/useAuthModal'
import LandingLayout from '@/layouts/LandingLayout.vue'
import SubpageHero from '@/components/sections/SubpageHero.vue'
import ActionButton from '@/components/buttons/ActionButton.vue'

const { openAuth } = useAuthModal()

const enquiryTypes = [
  'General enquiry',
  'Business account',
  'Payment and corridor enquiry',
  'Supplier Network',
  'Partnership',
  'Media',
  'Other',
]

const fullName = ref('')
const businessName = ref('')
const workEmail = ref('')
const country = ref('')
const enquiryType = ref(enquiryTypes[0]!)
const message = ref('')
const submitted = ref(false)

function handleSubmit() {
  submitted.value = true
}
</script>

<template>
  <LandingLayout>
    <SubpageHero
      eyebrow="Contact"
      title="LET'S TALK ABOUT YOUR GLOBAL TRADE NEEDS."
      subtitle="Whether you are exploring Inshippa for personal purchases, managing commercial supplier relationships or interested in working with us, our team would like to hear from you."
      @open-auth="openAuth"
    />

    <section class="px-2 md:px-6">
      <div class="mx-auto grid max-w-[1340px] grid-cols-1 gap-8 lg:grid-cols-12">
        <!-- Validated Enquiry Form -->
        <div class="rounded-3xl border border-[#0a3f48]/15 bg-white p-6 md:p-10 lg:col-span-7">
          <div v-if="submitted" class="py-8 text-center">
            <span
              class="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#81f271] text-[#032329]"
            >
              <CheckCircle2 class="h-6 w-6" />
            </span>
            <h2 class="mt-4 text-2xl font-semibold text-[#0a3f48]">Enquiry Captured (Preview)</h2>
            <p class="mx-auto mt-2 max-w-[460px] text-sm leading-relaxed text-[#1f5862]">
              Thank you, {{ fullName }}. Your {{ enquiryType }} enquiry has been validated locally.
              Live submission delivery and spam protection will connect to the Inshippa API
              endpoint before production launch.
            </p>
            <div class="mt-6">
              <ActionButton variant="primary" @click="submitted = false">
                Send Another Enquiry
              </ActionButton>
            </div>
          </div>

          <form v-else class="space-y-4" @submit.prevent="handleSubmit">
            <h2 class="text-2xl font-semibold text-[#0a3f48]">Send an Enquiry</h2>

            <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label for="c-name" class="block text-xs font-semibold text-[#0a3f48]">
                  Full name *
                </label>
                <input
                  id="c-name"
                  v-model="fullName"
                  type="text"
                  required
                  placeholder="Your full name"
                  class="mt-1.5 w-full rounded-xl border border-[#0a3f48]/20 px-3.5 py-2.5 text-sm text-[#032329]"
                />
              </div>

              <div>
                <label for="c-biz" class="block text-xs font-semibold text-[#0a3f48]">
                  Business name (optional)
                </label>
                <input
                  id="c-biz"
                  v-model="businessName"
                  type="text"
                  placeholder="Company or trading name"
                  class="mt-1.5 w-full rounded-xl border border-[#0a3f48]/20 px-3.5 py-2.5 text-sm text-[#032329]"
                />
              </div>
            </div>

            <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label for="c-email" class="block text-xs font-semibold text-[#0a3f48]">
                  Work email *
                </label>
                <input
                  id="c-email"
                  v-model="workEmail"
                  type="email"
                  required
                  placeholder="name@company.com"
                  class="mt-1.5 w-full rounded-xl border border-[#0a3f48]/20 px-3.5 py-2.5 text-sm text-[#032329]"
                />
              </div>

              <div>
                <label for="c-country" class="block text-xs font-semibold text-[#0a3f48]">
                  Country *
                </label>
                <input
                  id="c-country"
                  v-model="country"
                  type="text"
                  required
                  placeholder="Country"
                  class="mt-1.5 w-full rounded-xl border border-[#0a3f48]/20 px-3.5 py-2.5 text-sm text-[#032329]"
                />
              </div>
            </div>

            <div>
              <label for="c-type" class="block text-xs font-semibold text-[#0a3f48]">
                Enquiry type *
              </label>
              <select
                id="c-type"
                v-model="enquiryType"
                required
                class="mt-1.5 w-full rounded-xl border border-[#0a3f48]/20 bg-white px-3.5 py-2.5 text-sm text-[#032329]"
              >
                <option v-for="t in enquiryTypes" :key="t" :value="t">{{ t }}</option>
              </select>
            </div>

            <div>
              <label for="c-msg" class="block text-xs font-semibold text-[#0a3f48]">
                Message *
              </label>
              <textarea
                id="c-msg"
                v-model="message"
                rows="4"
                required
                placeholder="Describe your sourcing, supplier or cross-border payment requirements"
                class="mt-1.5 w-full rounded-xl border border-[#0a3f48]/20 px-3.5 py-2.5 text-sm text-[#032329]"
              />
            </div>

            <div class="pt-2">
              <ActionButton type="submit" variant="primary" size="lg">
                <Send class="h-4 w-4" />
                <span>Send Enquiry</span>
              </ActionButton>
            </div>
          </form>
        </div>

        <!-- Other Enquiries & Closing Note (no invented addresses or socials) -->
        <aside class="flex flex-col justify-between rounded-3xl bg-[#032329] p-7 text-white md:p-9 lg:col-span-5">
          <div>
            <span class="text-xs font-semibold uppercase tracking-wider text-[#81f271]">
              Other Enquiries
            </span>
            <h2 class="type-h3-dark mt-3 text-white">WE LOOK FORWARD TO CONNECTING.</h2>
            <p class="type-body mt-3 text-[#b1debe]">
              Email Address: hello@inshippa.com
            </p>
            <p class="type-body mt-3 text-[#b1debe]">
              Phone: +2347035148792
            </p>
            <p class="type-body mt-3 text-[#b1debe]">
              Verified company official social channels will be published here
              once finalised for public release.
            </p>
          </div>
          <div class="mt-8 rounded-2xl border border-white/10 bg-[#0a3f48]/60 p-5 text-xs leading-relaxed text-[#eef8fa]">
            Please include your country, account context (Personal or Business) and whether your
            enquiry relates to supplier onboarding, Deal Arena or corridor availability.
          </div>
        </aside>
      </div>
    </section>
  </LandingLayout>
</template>
