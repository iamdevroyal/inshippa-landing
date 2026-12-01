<script setup lang="ts">
import { computed, ref } from 'vue'
import { BookOpen, ChevronDown, Search } from 'lucide-vue-next'
import { useAuthModal } from '@/composables/useAuthModal'
import LandingLayout from '@/layouts/LandingLayout.vue'
import SubpageHero from '@/components/sections/SubpageHero.vue'
import CtaBannerSection from '@/components/sections/CtaBannerSection.vue'

const { openAuth } = useAuthModal()

const featuredTopics = [
  { title: 'Trade Guides', summary: 'Foundational walkthroughs on international purchasing stages and supplier coordination.' },
  { title: 'Product Guides', summary: 'How Supplier Network, Deal Arena, Inshippa Pay and Trade Records fit together.' },
  { title: 'Supplier Management', summary: 'Inviting existing partners and understanding opt-in public discovery.' },
  { title: 'Importing & Sourcing', summary: 'Structuring specifications, quantities, MOQs and multi-supplier comparisons.' },
  { title: 'Payment Coordination', summary: 'How eligible cross-border workflows link to specific supplier orders.' },
  { title: 'Trade Documentation', summary: 'Organising quotations, proforma invoices, purchase orders and fulfilment logs.' },
]

const guideCategories = [
  'Getting started with Inshippa',
  'Finding and managing suppliers',
  'Organising international purchases',
  'Using Deal Arena',
  'Understanding payment workflows',
  'Managing trade records',
]

const faqCategories = [
  'All',
  'Getting Started',
  'Personal Accounts',
  'Business Accounts',
  'Supplier Network',
  'Deal Arena',
  'Payments',
  'Verification and Trust',
  'Trade Records',
]

const faqs = [
  {
    category: 'Getting Started',
    q: 'What is Inshippa?',
    a: 'Inshippa is a global trade payments and coordination platform that brings supplier relationships, sourcing, quotations, purchase coordination, eligible payment workflows and trade records into one workspace.',
  },
  {
    category: 'Personal Accounts',
    q: 'Who is the Personal experience built for?',
    a: 'Personal is designed for individual buyers and smaller-scale importers who want to discover suppliers or engage suppliers they already know, request quotations, organise purchases and follow eligible payments.',
  },
  {
    category: 'Business Accounts',
    q: 'Can a Personal account upgrade to Business later?',
    a: 'Yes. Inshippa offers two account types—Personal and Business—and Personal users can transition to Business when commercial sourcing, approvals or team workflows are needed.',
  },
  {
    category: 'Supplier Network',
    q: 'Do I have to use a public marketplace to work with my existing suppliers?',
    a: 'No. Inshippa supports an existing-supplier-first approach: you can invite trading partners privately without relying on public marketplace discovery.',
  },
  {
    category: 'Deal Arena',
    q: 'Can competing suppliers see each other’s quotes inside Deal Arena?',
    a: 'No. Deal Arena is not a public auction. Each supplier operates in an isolated private engagement lane and cannot view competitors’ quotations, messages or awards.',
  },
  {
    category: 'Payments',
    q: 'Are all international payment corridors guaranteed live?',
    a: 'No. Payment availability depends on supported corridors, currencies, transaction purpose, beneficiary requirements, compliance checks and payment-provider availability.',
  },
  {
    category: 'Verification and Trust',
    q: 'Does a public supplier listing mean the supplier is verified or payment-eligible?',
    a: 'No. Public listing, supplier verification and payment eligibility are separate statuses and are never presented as equivalent.',
  },
  {
    category: 'Trade Records',
    q: 'How do split awards affect order and payment records?',
    a: 'When a buyer splits an award across multiple suppliers in Deal Arena, each awarded supplier receives its own separate order, payment record and fulfilment log linked back to the parent sourcing project.',
  },
]

const searchQuery = ref('')
const activeCategory = ref('All')
const openFaqIndex = ref<number | null>(0)

const filteredFaqs = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  return faqs.filter((item) => {
    const matchesCat = activeCategory.value === 'All' || item.category === activeCategory.value
    const matchesQuery =
      !q ||
      item.q.toLowerCase().includes(q) ||
      item.a.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q)
    return matchesCat && matchesQuery
  })
})
</script>

<template>
  <LandingLayout>
    <SubpageHero
      eyebrow="Resources & Knowledge Centre"
      title="KNOW MORE ABOUT GLOBAL TRADE."
      subtitle="Practical knowledge, product guidance and insights to help you understand supplier relationships, international purchasing and cross-border trade coordination."
      @open-auth="openAuth"
    />

    <!-- Featured Content Topic Areas (no fake articles or publication dates) -->
    <section class="px-2 md:px-6">
      <div class="mx-auto max-w-[1340px]">
        <div class="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 class="type-h2 text-[#0a3f48]">EXPLORE TOPIC AREAS.</h2>
            <p class="type-body mt-2 text-[#1f5862]">
              Editorial topics structured for buyers, sourcing teams and suppliers. Dedicated
              articles will publish here as each guide series is released.
            </p>
          </div>
        </div>

        <div class="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <article
            v-for="topic in featuredTopics"
            :key="topic.title"
            class="security-mint-card flex flex-col justify-between p-6"
          >
            <div>
              <BookOpen class="h-5 w-5 text-[#0a3f48]" />
              <h3 class="mt-4 text-lg font-semibold text-[#0a3f48]">{{ topic.title }}</h3>
              <p class="mt-2 text-sm leading-relaxed text-[#1f5862]">{{ topic.summary }}</p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- Guides Categories -->
    <section id="guides" class="scroll-mt-24 px-2 md:scroll-mt-28 md:px-6">
      <div class="mx-auto max-w-[1340px] rounded-3xl bg-[#032329] p-7 text-white md:p-10">
        <span class="text-xs font-semibold uppercase tracking-wider text-[#81f271]">
          Guides & Insights Directory
        </span>
        <h2 class="type-h3-dark mt-2 text-white">STRUCTURED LEARNING PATHS.</h2>
        <div class="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <div
            v-for="(cat, idx) in guideCategories"
            :key="cat"
            class="rounded-2xl border border-white/10 bg-[#0a3f48]/60 p-4"
          >
            <span class="font-mono text-xs text-[#81f271]">0{{ idx + 1 }}</span>
            <p class="mt-1 font-semibold text-white">{{ cat }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Searchable & Categorised FAQs -->
    <section id="faqs" class="scroll-mt-24 px-2 md:scroll-mt-28 md:px-6">
      <div class="mx-auto max-w-[1340px]">
        <h2 class="type-h2 text-[#0a3f48]">FREQUENTLY ASKED QUESTIONS.</h2>

        <div class="mt-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div class="relative w-full md:max-w-[360px]">
            <Search class="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-[#1f5862]" />
            <input
              v-model="searchQuery"
              type="search"
              placeholder="Search FAQs..."
              aria-label="Search frequently asked questions"
              class="w-full rounded-full border border-[#0a3f48]/20 bg-white py-2.5 pl-10 pr-4 text-sm text-[#032329]"
            />
          </div>

          <div class="flex flex-wrap gap-2">
            <button
              v-for="cat in faqCategories"
              :key="cat"
              type="button"
              class="rounded-full px-3.5 py-1.5 text-xs font-semibold transition"
              :class="
                activeCategory === cat
                  ? 'bg-[#0a3f48] text-white'
                  : 'bg-[#e5fcd3] text-[#0a3f48] hover:bg-[#b9f7b0]'
              "
              @click="activeCategory = cat"
            >
              {{ cat }}
            </button>
          </div>
        </div>

        <div class="mt-6 space-y-3">
          <div
            v-for="(faq, idx) in filteredFaqs"
            :key="faq.q"
            class="rounded-2xl border border-[#0a3f48]/15 bg-white"
          >
            <button
              type="button"
              class="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
              :aria-expanded="openFaqIndex === idx"
              @click="openFaqIndex = openFaqIndex === idx ? null : idx"
            >
              <div>
                <span class="block text-[11px] font-semibold uppercase tracking-wider text-[#1f5862]">
                  {{ faq.category }}
                </span>
                <span class="mt-0.5 block text-base font-semibold text-[#0a3f48]">{{ faq.q }}</span>
              </div>
              <ChevronDown
                class="h-5 w-5 shrink-0 text-[#0a3f48] transition-transform"
                :class="{ 'rotate-180': openFaqIndex === idx }"
              />
            </button>
            <div v-if="openFaqIndex === idx" class="border-t border-[#0a3f48]/10 px-5 py-4 text-sm leading-relaxed text-[#1f5862]">
              {{ faq.a }}
            </div>
          </div>

          <p v-if="filteredFaqs.length === 0" class="rounded-2xl bg-[#f5f4f8] p-6 text-sm text-[#1f5862]">
            No FAQ entries matched your search filter.
          </p>
        </div>
      </div>
    </section>

    <CtaBannerSection
      headline="HAVE A QUESTION ABOUT YOUR TRADE WORKFLOW?"
      primary-label="Contact Us"
      primary-to="/contact"
    />
  </LandingLayout>
</template>
