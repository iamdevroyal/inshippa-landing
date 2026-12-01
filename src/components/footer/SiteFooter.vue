<script setup lang="ts">
import { FOOTER_COLUMNS } from '@/data/landingContent'

const emit = defineEmits<{
  openAuth: [mode: 'login' | 'signup']
  openContact: []
  openLegal: []
}>()

function handleAction(action: 'auth' | 'contact' | 'legal' | undefined, event: MouseEvent) {
  if (!action) return
  event.preventDefault()
  if (action === 'auth') emit('openAuth', 'signup')
  else if (action === 'contact') emit('openContact')
  else if (action === 'legal') emit('openLegal')
}
</script>

<template>
  <!-- Full-bleed dark teal footer matching Neema's edge-to-edge bg-darker footer -->
  <footer class="-mx-2 bg-[#032329] px-6 py-12 text-white md:-mx-5 md:px-12 md:py-14">
    <div class="mx-auto max-w-[1385px]">
      <div class="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div class="lg:col-span-4">
          <a href="#top" class="inline-flex items-center" aria-label="Inshippa home">
            <img
              src="/assets/inshippa-logo-horizontal.svg"
              alt="Inshippa"
              class="h-9 w-auto"
            />
          </a>
          <p class="mt-4 max-w-[340px] text-sm leading-relaxed text-[#b1debe]">
            Your gateway to global trade—connecting suppliers, international purchase coordination,
            private multi-supplier sourcing and eligible cross-border payment workflows.
          </p>
        </div>

        <div class="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
          <div v-for="col in FOOTER_COLUMNS" :key="col.heading">
            <h3 class="text-xs font-semibold uppercase tracking-wider text-[#81f271]">
              {{ col.heading }}
            </h3>
            <ul class="mt-4 space-y-2.5">
              <li v-for="link in col.links" :key="link.label">
                <a
                  :href="link.href"
                  class="text-sm text-[#eef8fa]/85 transition hover:text-[#81f271]"
                  @click="handleAction(link.action, $event)"
                >
                  {{ link.label }}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div
        class="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs leading-relaxed text-[#b1debe]/85 md:flex-row md:items-center"
      >
        <p>
          © 2026 Inshippa. Global trade coordination platform. Payment route availability depends on
          corridor, customer eligibility, purpose and compliance checks.
        </p>
        <button
          type="button"
          class="underline transition hover:text-white"
          @click="emit('openLegal')"
        >
          Platform & Disclosure Notice
        </button>
      </div>
    </div>
  </footer>
</template>
