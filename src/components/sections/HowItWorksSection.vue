<script setup lang="ts">
import { computed, ref } from 'vue'
import { ArrowRight, CheckCircle2, ChevronLeft, ChevronRight } from 'lucide-vue-next'
import { WORKFLOW_STEPS } from '@/data/landingContent'
import { useScrollReveal } from '@/composables/useScrollReveal'
import ActionButton from '@/components/buttons/ActionButton.vue'

const emit = defineEmits<{
  openAuth: [mode: 'login' | 'signup']
}>()

const { setRevealRef, isRevealed } = useScrollReveal()
const activeIndex = ref(0)

const activeStep = computed(() => WORKFLOW_STEPS[activeIndex.value]!)

function prevStep() {
  activeIndex.value = (activeIndex.value - 1 + WORKFLOW_STEPS.length) % WORKFLOW_STEPS.length
}

function nextStep() {
  activeIndex.value = (activeIndex.value + 1) % WORKFLOW_STEPS.length
}
</script>

<template>
  <section
    id="how-it-works"
    :ref="setRevealRef"
    :data-revealed="isRevealed"
    class="reveal-section scroll-mt-24 px-2 py-4 md:scroll-mt-28 md:px-6"
  >
    <div class="mx-auto grid max-w-[1340px] grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
      <!-- Left: Heading + Desktop Interactive Accordion / Mobile Step Switcher -->
      <div class="lg:col-span-6">
        <h2 class="type-h2 text-[#0a3f48]">
          FROM SOURCING TO SETTLEMENT. ONE CONNECTED WORKFLOW.
        </h2>
        <p class="type-body-lg mt-4 text-[#1f5862]">
          Follow every stage of an international purchase from initial supplier engagement through
          quotations, eligible payment coordination and fulfilment tracking.
        </p>

        <!-- Desktop & Tablet Accordion (Neema Dynamic Routing pattern) -->
        <div class="mt-8 hidden space-y-2 md:block">
          <div
            v-for="(step, idx) in WORKFLOW_STEPS"
            :key="step.number"
            class="border-l-2 pl-5 transition-colors duration-200"
            :class="activeIndex === idx ? 'border-[#81f271]' : 'border-[#0a3f48]/15'"
          >
            <button
              type="button"
              class="flex w-full items-center justify-between py-2.5 text-left"
              :aria-expanded="activeIndex === idx"
              @click="activeIndex = idx"
            >
              <span
                class="text-xl font-semibold transition-colors lg:text-2xl"
                :class="activeIndex === idx ? 'text-[#0a3f48]' : 'text-[#1f5862]/60 hover:text-[#0a3f48]'"
              >
                <span class="mr-2.5 font-mono text-sm text-[#1f5862]/70">{{ step.number }}</span>
                {{ step.title }}
              </span>
            </button>

            <div v-if="activeIndex === idx" class="pb-3 pr-2">
              <p class="text-base font-medium text-[#0a3f48]">{{ step.summary }}</p>
              <p class="mt-1.5 text-sm leading-relaxed text-[#1f5862]">{{ step.detail }}</p>
            </div>
          </div>
        </div>

        <!-- Mobile Active Step Copy -->
        <div class="mt-6 rounded-2xl border border-[#0a3f48]/15 bg-[#e5fcd3]/45 p-5 md:hidden">
          <div class="flex items-center justify-between">
            <span class="text-xs font-bold uppercase tracking-wider text-[#1f5862]">
              Step {{ activeStep.number }} of 0{{ WORKFLOW_STEPS.length }}
            </span>
            <span class="rounded-full bg-[#0a3f48] px-3 py-0.5 text-xs font-semibold text-[#81f271]">
              {{ activeStep.statusBadge }}
            </span>
          </div>
          <h3 class="mt-2 text-xl font-semibold text-[#0a3f48]">{{ activeStep.title }}</h3>
          <p class="mt-1.5 text-sm leading-relaxed text-[#1f5862]">{{ activeStep.detail }}</p>
        </div>

        <div class="mt-8 hidden md:block">
          <ActionButton variant="primary" size="lg" to="/platform/trade-management">
            <span>See How It Works</span>
            <ArrowRight class="h-4 w-4" />
          </ActionButton>
        </div>
      </div>

      <!-- Right: Dark Interactive Storyboard Card -->
      <div class="lg:col-span-6">
        <div
          class="rounded-section relative flex min-h-[380px] flex-col justify-between bg-[#032329] p-6 text-white shadow-xl md:min-h-[520px] md:p-9"
          style="
            background-image: radial-gradient(
              circle at 80% 18%,
              rgba(32, 214, 155, 0.22) 0%,
              rgba(3, 35, 41, 0) 58%
            );
          "
        >
          <div class="flex items-center justify-between gap-3">
            <span class="font-mono text-xs font-semibold uppercase tracking-widest text-[#b1debe]">
              Stage {{ activeStep.number }} / 05
            </span>
            <span
              class="rounded-full border border-[#81f271]/40 bg-[#0a3f48] px-3.5 py-1 text-xs font-semibold text-[#81f271]"
            >
              {{ activeStep.statusBadge }}
            </span>
          </div>

          <!-- Connected Flow Visualization -->
          <div class="my-8 space-y-4">
            <div class="flex items-center justify-between gap-2">
              <button
                v-for="(step, idx) in WORKFLOW_STEPS"
                :key="step.number"
                type="button"
                class="flex h-10 w-10 items-center justify-center rounded-full border text-xs font-bold transition md:h-11 md:w-11"
                :class="
                  idx === activeIndex
                    ? 'border-[#81f271] bg-[#81f271] text-[#032329] scale-110'
                    : idx < activeIndex
                      ? 'border-[#20d69b]/60 bg-[#0a3f48] text-[#81f271]'
                      : 'border-white/20 bg-[#07353d] text-white/60 hover:border-white/40'
                "
                :aria-label="`Inspect stage ${step.number}: ${step.title}`"
                @click="activeIndex = idx"
              >
                {{ step.number }}
              </button>
            </div>

            <div class="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
              <div
                class="h-full rounded-full bg-gradient-to-r from-[#20d69b] to-[#81f271] transition-all duration-300"
                :style="{ width: `${((activeIndex + 1) / WORKFLOW_STEPS.length) * 100}%` }"
              />
            </div>

            <div class="rounded-2xl border border-[#87aeb5]/35 bg-[#0a3f48]/75 p-5 backdrop-blur-md">
              <div class="flex items-start gap-3">
                <CheckCircle2 class="mt-0.5 h-5 w-5 shrink-0 text-[#81f271]" />
                <div>
                  <p class="text-xs font-semibold uppercase tracking-wider text-[#b1debe]">
                    {{ activeStep.artifactLabel }}
                  </p>
                  <h3 class="mt-1 text-xl font-semibold text-white">{{ activeStep.title }}</h3>
                  <p class="mt-2 text-sm leading-relaxed text-[#eef8fa]/90">
                    {{ activeStep.detail }}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <p class="text-xs leading-relaxed text-[#b1debe]/85">
            Note: Payment quotes and payout routes apply only where eligible for the selected
            corridor, customer, purpose and compliance checks.
          </p>
        </div>

        <!-- Mobile Carousel Controls (Neema pattern) -->
        <div class="mt-4 flex items-center justify-between md:hidden">
          <button
            type="button"
            class="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#0a3f48]/20 text-[#0a3f48]"
            aria-label="Previous workflow stage"
            @click="prevStep"
          >
            <ChevronLeft class="h-5 w-5" />
          </button>

          <div class="flex items-center gap-2">
            <button
              v-for="(step, idx) in WORKFLOW_STEPS"
              :key="step.number"
              type="button"
              class="h-2.5 rounded-full transition-all"
              :class="idx === activeIndex ? 'w-7 bg-[#0a3f48]' : 'w-2.5 bg-[#0a3f48]/25'"
              :aria-label="`Go to stage ${idx + 1}`"
              @click="activeIndex = idx"
            />
          </div>

          <button
            type="button"
            class="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#0a3f48]/20 text-[#0a3f48]"
            aria-label="Next workflow stage"
            @click="nextStep"
          >
            <ChevronRight class="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  </section>
</template>
