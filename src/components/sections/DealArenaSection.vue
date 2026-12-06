<script setup lang="ts">
import { ref } from 'vue'
import { useScrollReveal } from '@/composables/useScrollReveal'
import { ArrowRight, Eye, EyeOff, GitFork, Lock, Split } from 'lucide-vue-next'
import { DEAL_ARENA_LANES } from '@/data/landingContent'
import ActionButton from '@/components/buttons/ActionButton.vue'

const { setRevealRef, isRevealed } = useScrollReveal()
const perspective = ref<'buyer' | 'supplier'>('buyer')
</script>

<template>
  <section
    id="deal-arena"
    :ref="setRevealRef"
    :data-revealed="isRevealed"
    class="reveal-section rounded-section scroll-mt-24 bg-[#032329] px-5 py-12 text-white md:scroll-mt-28 md:px-12 md:py-16"
    style="
      background-image: radial-gradient(
        ellipse 60% 50% at 50% 0%,
        rgba(31, 88, 98, 0.55) 0%,
        rgba(3, 35, 41, 1) 75%
      );
    "
  >
    <div class="mx-auto max-w-[1280px]">
      <div class="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div class="max-w-[740px]">
          <span
            class="inline-flex items-center gap-2 rounded-full border border-[#81f271]/35 bg-[#0a3f48] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#81f271]"
          >
            <GitFork class="h-3.5 w-3.5" />
            Multi-Supplier Deal Arena
          </span>
          <h2 class="type-h2 mt-4 text-white">
            ONE PROJECT. MULTIPLE SUPPLIERS. PRIVATE LANES.
          </h2>
          <p class="type-body-lg mt-3 text-[#b1debe]">
            Compare private supplier offers, award full or split orders, and reconcile quotes with Orbit.
          </p>
        </div>

        <!-- Buyer vs Supplier Private Lane Perspective Toggle -->
        <div
          class="inline-flex max-w-full flex-wrap shrink-0 self-start rounded-full border border-white/15 bg-[#07353d] p-1"
          role="tablist"
          aria-label="Deal Arena view perspective"
        >
          <button
            type="button"
            role="tab"
            :aria-selected="perspective === 'buyer'"
            class="rounded-full px-3 py-1.5 text-xs font-semibold transition md:px-4 md:py-2 md:text-sm"
            :class="
              perspective === 'buyer'
                ? 'bg-[#81f271] text-[#032329]'
                : 'text-white/80 hover:text-white'
            "
            @click="perspective = 'buyer'"
          >
            <Eye class="mr-1 inline h-3.5 w-3.5" />
            Buyer Comparison View
          </button>
          <button
            type="button"
            role="tab"
            :aria-selected="perspective === 'supplier'"
            class="rounded-full px-3 py-1.5 text-xs font-semibold transition md:px-4 md:py-2 md:text-sm"
            :class="
              perspective === 'supplier'
                ? 'bg-[#81f271] text-[#032329]'
                : 'text-white/80 hover:text-white'
            "
            @click="perspective = 'supplier'"
          >
            <Lock class="mr-1 inline h-3.5 w-3.5" />
            Supplier A Private View
          </button>
        </div>
      </div>

      <!-- Parent Sourcing Project Anchor -->
      <div class="mt-8 rounded-3xl border border-[#87aeb5]/30 bg-[#07353d]/65 p-5 md:p-7">
        <div
          class="mx-auto max-w-[520px] rounded-2xl border border-[#81f271]/45 bg-[#0a3f48] px-4 py-3 text-center"
        >
          <p class="text-[11px] font-semibold uppercase tracking-widest text-[#81f271]">
            Parent Sourcing Project #SP-104
          </p>
          <p class="mt-0.5 text-sm font-semibold text-white md:text-base">
            1 buyer requirement · 3 isolated supplier lanes · Split award
          </p>
        </div>

        <!-- Connector stem -->
        <div class="mx-auto my-2 hidden h-5 w-px bg-[#81f271]/40 md:block" aria-hidden="true" />

        <!-- 3 Independent Private Supplier Lanes -->
        <div class="mt-4 grid grid-cols-1 gap-4 md:mt-0 md:grid-cols-3 md:gap-5">
          <article
            v-for="(lane, idx) in DEAL_ARENA_LANES"
            :key="lane.id"
            class="relative flex flex-col justify-between rounded-2xl border p-4 transition md:p-5"
            :class="
              perspective === 'supplier' && idx > 0
                ? 'border-white/10 bg-[#032329]/85 opacity-55'
                : lane.status !== 'Quoted'
                  ? 'border-[#81f271]/45 bg-[#0a3f48]/90'
                  : 'border-white/15 bg-[#032329]/75'
            "
          >
            <!-- Masked Overlay for Supplier Private View -->
            <template v-if="perspective === 'supplier' && idx > 0">
              <div class="flex min-h-[160px] flex-col items-center justify-center text-center">
                <span
                  class="flex h-10 w-10 items-center justify-center rounded-full bg-[#0a3f48] text-[#81f271]"
                >
                  <EyeOff class="h-4 w-4" />
                </span>
                <h3 class="mt-2.5 text-sm font-semibold text-white">
                  {{ lane.supplierLabel }} Hidden
                </h3>
                <p class="mt-1 text-xs text-[#b1debe]">Private quotes stay isolated per supplier.</p>
              </div>
            </template>

            <template v-else>
              <div>
                <div class="flex items-center justify-between gap-2">
                  <span class="text-sm font-semibold text-white">{{ lane.supplierLabel }}</span>
                  <span
                    class="rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
                    :class="
                      lane.status !== 'Quoted'
                        ? 'bg-[#81f271] text-[#032329]'
                        : 'bg-white/10 text-[#eef8fa]'
                    "
                  >
                    {{ lane.status }}
                  </span>
                </div>
                <p class="mt-0.5 text-xs text-[#b1debe]">{{ lane.region }}</p>

                <dl class="mt-3 space-y-1.5 border-t border-white/10 pt-3 text-xs">
                  <div class="flex justify-between">
                    <dt class="text-[#b1debe]">Quote</dt>
                    <dd class="font-semibold text-white">{{ lane.unitPrice }}</dd>
                  </div>
                  <div class="flex justify-between">
                    <dt class="text-[#b1debe]">Lead Time</dt>
                    <dd class="font-medium text-[#eef8fa]">{{ lane.leadTime }}</dd>
                  </div>
                  <div class="flex justify-between">
                    <dt class="text-[#b1debe]">MOQ</dt>
                    <dd class="font-medium text-[#eef8fa]">{{ lane.moq }}</dd>
                  </div>
                </dl>
              </div>

              <div class="mt-3 rounded-xl bg-[#032329]/80 px-3 py-2">
                <p class="text-xs font-semibold text-[#81f271]">{{ lane.awardAllocation }}</p>
              </div>
            </template>
          </article>
        </div>

        <!-- Bottom Outcome Strip -->
        <div
          class="mt-4 flex flex-col items-start justify-between gap-3 rounded-2xl border border-white/10 bg-[#032329]/85 px-5 py-3.5 md:flex-row md:items-center"
        >
          <div class="flex items-center gap-3">
            <span
              class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0a3f48] text-[#81f271]"
            >
              <Split class="h-4 w-4" />
            </span>
            <p class="text-xs leading-relaxed text-[#eef8fa] md:text-sm">
              Separate orders (<code class="text-[#81f271]">#PO-104A</code>,
              <code class="text-[#81f271]">#PO-104B</code>) reconciled by
              <RouterLink to="/orbit" class="text-[#81f271] underline underline-offset-2">
                Inshippa Orbit
              </RouterLink>.
            </p>
          </div>
          <ActionButton variant="primary" to="/platform/deal-arena" class="shrink-0">
            <span>Explore Deal Arena</span>
            <ArrowRight class="h-4 w-4" />
          </ActionButton>
        </div>
      </div>
    </div>
  </section>
</template>
