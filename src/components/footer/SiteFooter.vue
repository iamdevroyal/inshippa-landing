<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { GLOBAL_FOOTER_COLUMNS } from '@/data/navigation'
</script>

<template>
  <!-- Full-bleed dark teal footer matching Neema's edge-to-edge bg-darker footer -->
  <footer class="-mx-2 bg-[#032329] px-6 py-12 text-white md:-mx-5 md:px-12 md:py-16">
    <div class="mx-auto max-w-[1385px]">
      <div class="grid grid-cols-1 gap-10 xl:grid-cols-12">
        <div class="xl:col-span-4">
          <RouterLink to="/" class="inline-flex items-center" aria-label="Inshippa home">
            <img
              src="/assets/inshippa-logo-horizontal.svg"
              alt="Inshippa"
              class="h-11 w-auto md:h-12"
            />
          </RouterLink>
          <p class="mt-4 max-w-[340px] text-sm leading-relaxed text-[#b1debe]">
            Connecting buyers and suppliers, international purchases and cross-border trade workflows in
            one platform.
          </p>
          <p class="mt-3 text-xs font-semibold uppercase tracking-wider text-[#81f271]">
            Your Gateway to Global Trade.
          </p>
        </div>

        <div class="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-5 xl:col-span-8">
          <div v-for="col in GLOBAL_FOOTER_COLUMNS" :key="col.heading">
            <h3 class="text-xs font-semibold uppercase tracking-wider text-[#81f271]">
              {{ col.heading }}
            </h3>
            <ul class="mt-4 space-y-2.5">
              <li v-for="link in col.links" :key="link.to + link.label">
                <RouterLink
                  :to="link.to"
                  class="text-sm text-[#eef8fa]/85 transition hover:text-[#81f271]"
                >
                  {{ link.label }}
                </RouterLink>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div
        class="mt-12 mb-6 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs leading-relaxed text-[#b1debe]/85 md:flex-row md:items-center"
      >
        <p>
          © 2026 Inshippa. Global trade payments and coordination platform. Payment route
          availability depends on corridor, customer eligibility, purpose and compliance processes.
        </p>
        <div class="flex items-center gap-5 shrink-0">
          <RouterLink to="/privacy" class="underline transition hover:text-white">
            Privacy Policy
          </RouterLink>
          <RouterLink to="/terms" class="underline transition hover:text-white">
            Terms of Service
          </RouterLink>
        </div>
      </div>
    </div>
  </footer>
</template>
