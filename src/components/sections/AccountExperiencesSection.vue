<script setup lang="ts">
import { ArrowRight, Building2, Check, User } from 'lucide-vue-next'
import { ACCOUNT_EXPERIENCES } from '@/data/landingContent'
import { useScrollReveal } from '@/composables/useScrollReveal'
import ActionButton from '@/components/buttons/ActionButton.vue'

const emit = defineEmits<{
  openAuth: [mode: 'login' | 'signup', accountType?: 'personal' | 'business']
}>()

const { setRevealRef, isRevealed } = useScrollReveal()
</script>

<template>
  <section
    id="experiences"
    :ref="setRevealRef"
    :data-revealed="isRevealed"
    class="reveal-section scroll-mt-24 px-2 py-4 md:scroll-mt-28 md:px-6"
  >
    <div class="mx-auto max-w-[1340px]">
      <div class="max-w-[760px]">
        <h2 class="type-h2 text-[#0a3f48]">
          TWO EXPERIENCES. DESIGNED FOR HOW YOU TRADE.
        </h2>
        <p class="type-body-lg mt-4 text-[#1f5862]">
          Whether you are sourcing individually or managing commercial purchasing across teams,
          Inshippa supports both Personal and Business accounts.
        </p>
      </div>

      <div class="mt-8 grid grid-cols-1 gap-5 md:mt-10 md:grid-cols-2 md:gap-6">
        <article
          v-for="exp in ACCOUNT_EXPERIENCES"
          :key="exp.type"
          class="flex flex-col justify-between rounded-3xl p-7 md:p-10"
          :class="
            exp.type === 'business'
              ? 'bg-[#032329] text-white shadow-xl'
              : 'border border-[#0a3f48]/12 bg-[#e5fcd3] text-[#032329]'
          "
        >
          <div>
            <div class="flex items-center justify-between gap-3">
              <span
                class="inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-semibold uppercase tracking-wider"
                :class="
                  exp.type === 'business'
                    ? 'bg-[#0a3f48] text-[#81f271]'
                    : 'bg-[#0a3f48] text-white'
                "
              >
                <Building2 v-if="exp.type === 'business'" class="h-3.5 w-3.5" />
                <User v-else class="h-3.5 w-3.5" />
                {{ exp.badge }}
              </span>
            </div>

            <h3
              class="type-h3-dark mt-5"
              :class="exp.type === 'business' ? 'text-white' : 'text-[#0a3f48]'"
            >
              {{ exp.title }}
            </h3>
            <p
              class="type-body mt-2.5"
              :class="exp.type === 'business' ? 'text-[#b1debe]' : 'text-[#1f5862]'"
            >
              {{ exp.subtitle }}
            </p>

            <ul class="mt-6 space-y-3">
              <li
                v-for="point in exp.highlights"
                :key="point"
                class="flex items-start gap-3 text-sm leading-relaxed md:text-base"
              >
                <span
                  class="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
                  :class="
                    exp.type === 'business'
                      ? 'bg-[#81f271] text-[#032329]'
                      : 'bg-[#0a3f48] text-[#81f271]'
                  "
                >
                  <Check class="h-3.5 w-3.5" />
                </span>
                <span :class="exp.type === 'business' ? 'text-[#eef8fa]' : 'text-[#032329]'">
                  {{ point }}
                </span>
              </li>
            </ul>
          </div>

          <div class="mt-8">
            <ActionButton
              variant="primary"
              :to="exp.type === 'personal' ? '/solutions/personal' : '/solutions/business'"
            >
              <span>{{ exp.type === 'personal' ? 'Explore Personal' : 'Explore Business' }}</span>
              <ArrowRight class="h-4 w-4" />
            </ActionButton>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
