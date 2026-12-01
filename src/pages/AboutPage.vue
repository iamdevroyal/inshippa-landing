<script setup lang="ts">
import { useAuthModal } from '@/composables/useAuthModal'
import LandingLayout from '@/layouts/LandingLayout.vue'
import SubpageHero from '@/components/sections/SubpageHero.vue'
import CtaBannerSection from '@/components/sections/CtaBannerSection.vue'

const { openAuth } = useAuthModal()

const principles = [
  {
    title: 'Connection',
    copy: 'Bring the people and activities involved in trade together.',
  },
  {
    title: 'Transparency',
    copy: 'Make important transaction information easier to follow.',
  },
  {
    title: 'Coordination',
    copy: 'Organise supplier engagement, purchasing and payment workflows around the transaction.',
  },
  {
    title: 'Trust',
    copy: 'Respect privacy, distinguish verification statuses and support responsible transaction processes.',
  },
]
</script>

<template>
  <LandingLayout>
    <SubpageHero
      eyebrow="About Inshippa"
      title="RETHINKING HOW THE WORLD CONNECTS TO TRADE."
      subtitle="Inshippa is being built to make international purchasing more connected, organised and transparent."
      @open-auth="openAuth"
    />

    <section class="px-2 md:px-6">
      <div class="mx-auto grid max-w-[1340px] grid-cols-1 gap-6 md:grid-cols-3">
        <article class="rounded-3xl bg-[#032329] p-7 text-white md:p-8">
          <span class="text-xs font-semibold uppercase tracking-wider text-[#81f271]">
            The Problem
          </span>
          <h2 class="type-h3-card mt-3 text-white">INTERNATIONAL TRADE IS STILL TOO FRAGMENTED.</h2>
          <p class="mt-3 text-sm leading-relaxed text-[#b1debe]">
            Finding a supplier, negotiating a purchase, exchanging documents, arranging payment and
            following fulfilment often involve disconnected systems and communication channels—leaving
            fragmented information and limited visibility across the transaction.
          </p>
        </article>

        <article class="rounded-3xl bg-[#e5fcd3] p-7 text-[#032329] md:p-8">
          <span class="text-xs font-semibold uppercase tracking-wider text-[#1f5862]">
            Our Vision
          </span>
          <h2 class="type-h3-card mt-3 text-[#0a3f48]">
            A WORLD WHERE GLOBAL TRADE IS MORE CONNECTED.
          </h2>
          <p class="mt-3 text-sm leading-relaxed text-[#1f5862]">
            We envision an environment where buyers and suppliers can organise their commercial
            relationships, purchasing activities and payment workflows through connected digital
            infrastructure.
          </p>
        </article>

        <article class="rounded-3xl border border-[#0a3f48]/15 bg-white p-7 text-[#032329] md:p-8">
          <span class="text-xs font-semibold uppercase tracking-wider text-[#1f5862]">
            Our Mission
          </span>
          <h2 class="type-h3-card mt-3 text-[#0a3f48]">
            MAKING INTERNATIONAL TRADE MORE ACCESSIBLE AND ORGANIZED.
          </h2>
          <p class="mt-3 text-sm leading-relaxed text-[#1f5862]">
            Our mission is to simplify the way individuals and businesses connect with suppliers,
            organise purchases and coordinate international trade transactions.
          </p>
        </article>
      </div>
    </section>

    <section class="px-2 md:px-6">
      <div class="mx-auto max-w-[1340px]">
        <h2 class="type-h2 text-[#0a3f48]">OUR PRODUCT PHILOSOPHY.</h2>
        <div class="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <article
            v-for="item in principles"
            :key="item.title"
            class="security-mint-card p-6"
          >
            <h3 class="text-xl font-semibold text-[#0a3f48]">{{ item.title }}</h3>
            <p class="mt-2.5 text-sm leading-relaxed text-[#1f5862]">{{ item.copy }}</p>
          </article>
        </div>
      </div>
    </section>

    <CtaBannerSection
      headline="JOIN US IN CONNECTING THE WORLD OF TRADE."
      primary-label="Get Started"
      @primary-click="openAuth('signup')"
    />
  </LandingLayout>
</template>
