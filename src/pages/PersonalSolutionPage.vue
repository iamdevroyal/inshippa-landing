<script setup lang="ts">
import { ArrowRight, CheckCircle2, Search, UserPlus } from 'lucide-vue-next'
import { useAuthModal } from '@/composables/useAuthModal'
import LandingLayout from '@/layouts/LandingLayout.vue'
import SubpageHero from '@/components/sections/SubpageHero.vue'
import ActionButton from '@/components/buttons/ActionButton.vue'
import CtaBannerSection from '@/components/sections/CtaBannerSection.vue'

const { openAuth } = useAuthModal()
</script>

<template>
  <LandingLayout>
    <SubpageHero
      eyebrow="Solutions · Personal"
      title="YOUR INTERNATIONAL PURCHASES, MADE MORE ORGANIZED."
      subtitle="Find suppliers, engage businesses you already know, request quotations and organise international purchases from one connected experience."
      @open-auth="openAuth"
    >
      <template #actions>
        <ActionButton variant="primary" size="lg" @click="openAuth('signup', 'personal')">
          <span>Get Started</span>
          <ArrowRight class="h-4 w-4" />
        </ActionButton>
        <ActionButton variant="secondary" size="lg" to="/solutions/business">
          Compare with Business
        </ActionButton>
      </template>
    </SubpageHero>

    <section class="px-2 md:px-6">
      <div class="mx-auto grid max-w-[1340px] grid-cols-1 gap-6 md:grid-cols-2">
        <article class="rounded-3xl bg-[#e5fcd3] p-7 text-[#032329] md:p-9">
          <Search class="h-7 w-7 text-[#0a3f48]" />
          <h2 class="type-h3-dark mt-4 text-[#0a3f48]">Discover Public Suppliers</h2>
          <p class="type-body mt-2.5 text-[#1f5862]">
            Browse opt-in public supplier profiles where available, review products and send clear
            purchase enquiries without fragmented guesswork.
          </p>
        </article>

        <article class="rounded-3xl bg-[#032329] p-7 text-white md:p-9">
          <UserPlus class="h-7 w-7 text-[#81f271]" />
          <h2 class="type-h3-dark mt-4 text-white">ALREADY HAVE A SUPPLIER? BRING THEM IN.</h2>
          <p class="type-body mt-2.5 text-[#b1debe]">
            You can engage suppliers you already know outside the public marketplace—keeping
            quotations, documents and eligible payment steps organised in one place.
          </p>
        </article>
      </div>
    </section>

    <section class="px-2 md:px-6">
      <div class="mx-auto grid max-w-[1340px] grid-cols-1 gap-6 lg:grid-cols-12">
        <div class="rounded-3xl border border-[#0a3f48]/15 bg-white p-7 md:p-9 lg:col-span-7">
          <h2 class="type-h3-dark text-[#0a3f48]">Organise a Purchase</h2>
          <div class="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div
              v-for="item in [
                'Purchase enquiries',
                'Supplier quotations',
                'Structured purchase information',
                'Eligible payment coordination',
                'Transaction updates',
                'Full purchase history',
              ]"
              :key="item"
              class="flex items-center gap-2.5 rounded-xl bg-[#e5fcd3]/55 px-4 py-3 text-sm font-semibold text-[#0a3f48]"
            >
              <CheckCircle2 class="h-4 w-4 shrink-0 text-[#0a3f48]" />
              <span>{{ item }}</span>
            </div>
          </div>
        </div>

        <div class="rounded-3xl bg-[#0a3f48] p-7 text-white md:p-9 lg:col-span-5">
          <h2 class="type-h3-dark text-white">THE ESSENTIALS WITHOUT THE COMPLEXITY.</h2>
          <p class="type-body mt-3 text-[#b1debe]">
            Personal provides a straightforward purchasing experience. When your operations require
            multi-supplier sourcing, team approvals or Business KYB, you can transition to the
            Business experience.
          </p>
        </div>
      </div>
    </section>

    <CtaBannerSection
      headline="START ORGANISING YOUR INTERNATIONAL PURCHASES."
      primary-label="Get Started"
      @primary-click="openAuth('signup', 'personal')"
    />
  </LandingLayout>
</template>
