<script setup lang="ts">
import { computed, ref } from 'vue'
import { ArrowRight, CheckCircle2, ChevronLeft, ChevronRight, Sparkles } from 'lucide-vue-next'
import { ORBIT_WORKFLOW_STAGES } from '@/data/orbitContent'

const activeIndex = ref(0)

const activeStage = computed(() => ORBIT_WORKFLOW_STAGES[activeIndex.value]!)

function prevStage() {
  activeIndex.value = (activeIndex.value - 1 + ORBIT_WORKFLOW_STAGES.length) % ORBIT_WORKFLOW_STAGES.length
}

function nextStage() {
  activeIndex.value = (activeIndex.value + 1) % ORBIT_WORKFLOW_STAGES.length
}
</script>

<template>
  <section id="orbit-workflow" class="scroll-mt-24 px-2 md:scroll-mt-28 md:px-6">
    <div class="mx-auto max-w-[1340px]">
      <div class="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div class="max-w-[780px]">
          <span
            class="inline-flex items-center rounded-full bg-[#e5fcd3] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#0a3f48]"
          >
            Illustrative End-to-End Scenario
          </span>
          <h2 class="type-h2 mt-3 text-[#0a3f48]">
            NIGERIA TO CHINA MULTI-SUPPLIER TRADE WITH ORBIT.
          </h2>
          <p class="type-body-lg mt-3 text-[#1f5862]">
            Follow how a Nigerian importer sourcing products across multiple Chinese suppliers moves
            from requirements through Deal Arena, payment coordination and fulfilment tracking.
          </p>
        </div>

        <span
          class="shrink-0 self-start rounded-full border border-[#0a3f48]/15 bg-[#f6faf9] px-3.5 py-1.5 text-xs font-semibold text-[#1f5862]"
        >
          Validation focus scenario · Corridor & provider gates apply
        </span>
      </div>

      <!-- 7-Stage Step Selector -->
      <div class="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
        <button
          v-for="(item, idx) in ORBIT_WORKFLOW_STAGES"
          :key="item.number"
          type="button"
          class="rounded-2xl border p-3.5 text-left transition"
          :class="
            activeIndex === idx
              ? 'border-[#032329] bg-[#032329] text-white shadow-md'
              : 'border-[#0a3f48]/15 bg-white text-[#0a3f48] hover:border-[#0a3f48]/35 hover:bg-[#e5fcd3]/45'
          "
          :aria-pressed="activeIndex === idx"
          @click="activeIndex = idx"
        >
          <span
            class="block font-mono text-[11px] font-bold"
            :class="activeIndex === idx ? 'text-[#81f271]' : 'text-[#1f5862]'"
          >
            {{ item.number }}
          </span>
          <span class="mt-1 block text-xs font-semibold sm:text-sm">{{ item.stage }}</span>
        </button>
      </div>

      <!-- Stage Detail Card -->
      <div
        class="mt-5 grid grid-cols-1 gap-5 rounded-3xl border border-[#0a3f48]/15 bg-[#f6faf9] p-6 md:p-8 lg:grid-cols-12"
      >
        <div class="lg:col-span-5">
          <div class="flex flex-wrap items-center gap-2">
            <span class="rounded-full bg-[#0a3f48] px-3 py-0.5 font-mono text-xs font-bold text-[#81f271]">
              Stage {{ activeStage.number }} / 07 · {{ activeStage.stage }}
            </span>
            <span class="rounded-full bg-[#e5fcd3] px-3 py-0.5 text-[11px] font-semibold text-[#0a3f48]">
              {{ activeStage.statusLabel }}
            </span>
          </div>

          <h3 class="type-h3-dark mt-4 text-[#0a3f48]">{{ activeStage.title }}</h3>

          <div class="mt-5 flex flex-wrap gap-2">
            <span
              v-for="cap in activeStage.capabilitiesUsed"
              :key="cap"
              class="inline-flex items-center gap-1.5 rounded-full border border-[#0a3f48]/20 bg-white px-3 py-1 text-xs font-semibold text-[#0a3f48]"
            >
              <Sparkles class="h-3.5 w-3.5 text-[#0a3f48]" aria-hidden="true" />
              {{ cap }}
            </span>
          </div>

          <div class="mt-6 flex items-center gap-2">
            <button
              type="button"
              class="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#0a3f48]/20 bg-white text-[#0a3f48] transition hover:bg-[#e5fcd3]"
              aria-label="Previous workflow stage"
              @click="prevStage"
            >
              <ChevronLeft class="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              class="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#0a3f48]/20 bg-white text-[#0a3f48] transition hover:bg-[#e5fcd3]"
              aria-label="Next workflow stage"
              @click="nextStage"
            >
              <ChevronRight class="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
          <article class="rounded-2xl border border-[#0a3f48]/12 bg-white p-5">
            <div class="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1f5862]">
              <CheckCircle2 class="h-4 w-4 text-[#0a3f48]" aria-hidden="true" />
              Inshippa Platform Action
            </div>
            <p class="mt-3 text-sm leading-relaxed text-[#032329]">
              {{ activeStage.platformAction }}
            </p>
          </article>

          <article class="rounded-2xl border border-[#81f271]/40 bg-[#032329] p-5 text-white">
            <div class="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#81f271]">
              <ArrowRight class="h-4 w-4" aria-hidden="true" />
              Inshippa Orbit Assistance
            </div>
            <p class="mt-3 text-sm leading-relaxed text-[#eef8fa]/95">
              {{ activeStage.orbitAction }}
            </p>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>
