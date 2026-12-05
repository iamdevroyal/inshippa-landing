<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  FileScan,
  PackageCheck,
  SearchCheck,
  ShieldAlert,
  Sparkles,
  Wallet,
} from 'lucide-vue-next'
import { ORBIT_CAPABILITIES } from '@/data/orbitContent'

const activeId = ref(ORBIT_CAPABILITIES[0]!.id)

const activeCap = computed(
  () => ORBIT_CAPABILITIES.find((c) => c.id === activeId.value) ?? ORBIT_CAPABILITIES[0]!,
)

const iconMap = {
  'file-scan': FileScan,
  'search-check': SearchCheck,
  'shield-alert': ShieldAlert,
  wallet: Wallet,
  'package-check': PackageCheck,
  sparkles: Sparkles,
  'bar-chart-3': BarChart3,
}

function getIcon(name: string) {
  return iconMap[name as keyof typeof iconMap] ?? Sparkles
}
</script>

<template>
  <section id="orbit-capabilities" class="scroll-mt-24 px-2 md:scroll-mt-28 md:px-6">
    <div class="mx-auto max-w-[1340px]">
      <div class="max-w-[780px]">
        <span
          class="inline-flex items-center rounded-full bg-[#e5fcd3] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#0a3f48]"
        >
          Seven Specialised Capabilities
        </span>
        <h2 class="type-h2 mt-3 text-[#0a3f48]">
          SPECIALISED TRADE INTELLIGENCE ACROSS EVERY STAGE.
        </h2>
        <p class="type-body-lg mt-3 text-[#1f5862]">
          Select any Orbit engine below to inspect its workflow capabilities, cross-agent
          collaboration and operational boundaries.
        </p>
      </div>

      <div class="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <!-- Left: Interactive 7-Card Selector Grid -->
        <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-7">
          <button
            v-for="cap in ORBIT_CAPABILITIES"
            :key="cap.id"
            type="button"
            class="flex flex-col justify-between rounded-2xl border p-5 text-left transition"
            :class="[
              cap.id === 'analytics' ? 'sm:col-span-2' : '',
              activeId === cap.id
                ? 'border-[#032329] bg-[#032329] text-white shadow-lg'
                : 'border-[#0a3f48]/15 bg-[#f6faf9] text-[#032329] hover:border-[#0a3f48]/40 hover:bg-[#e5fcd3]/40',
            ]"
            :aria-pressed="activeId === cap.id"
            @click="activeId = cap.id"
          >
            <div class="flex items-start justify-between gap-3">
              <div class="flex items-center gap-3">
                <span
                  class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition"
                  :class="
                    activeId === cap.id
                      ? 'bg-[#81f271] text-[#032329]'
                      : 'bg-[#0a3f48] text-[#81f271]'
                  "
                >
                  <component :is="getIcon(cap.icon)" class="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <span
                    class="block font-mono text-[11px] font-bold uppercase tracking-wider"
                    :class="activeId === cap.id ? 'text-[#81f271]' : 'text-[#1f5862]'"
                  >
                    Capability {{ cap.code }}
                  </span>
                  <h3 class="text-base font-semibold leading-snug">
                    {{ cap.shortTitle }}
                  </h3>
                </div>
              </div>
              <ArrowRight
                class="mt-1 h-4 w-4 shrink-0 transition"
                :class="activeId === cap.id ? 'text-[#81f271]' : 'text-[#0a3f48]/45'"
                aria-hidden="true"
              />
            </div>

            <p
              class="mt-3 text-xs leading-relaxed sm:text-sm"
              :class="activeId === cap.id ? 'text-[#eef8fa]/90' : 'text-[#1f5862]'"
            >
              {{ cap.description }}
            </p>
          </button>
        </div>

        <!-- Right: Selected Capability Detail Inspector -->
        <aside
          aria-live="polite"
          class="flex flex-col justify-between rounded-3xl border border-[#87aeb5]/30 bg-[#032329] p-6 text-white shadow-xl md:p-8 lg:col-span-5"
        >
          <div>
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="font-mono text-xs font-bold uppercase tracking-wider text-[#81f271]">
                Orbit {{ activeCap.code }} · Deep Dive
              </span>
              <span
                class="rounded-full border border-[#81f271]/35 bg-[#0a3f48] px-3 py-0.5 text-[11px] font-semibold text-[#81f271]"
              >
                {{ activeCap.statusBadge }}
              </span>
            </div>

            <h3 class="type-h3-dark mt-4 text-white">{{ activeCap.title }}</h3>
            <p class="mt-2 text-sm leading-relaxed text-[#b1debe]">
              {{ activeCap.description }}
            </p>

            <h4 class="mt-6 text-xs font-semibold uppercase tracking-wider text-[#81f271]">
              Key Intelligence Capabilities
            </h4>
            <ul class="mt-3 space-y-2.5 text-sm text-[#eef8fa]/95">
              <li
                v-for="item in activeCap.capabilities"
                :key="item"
                class="flex items-start gap-2.5"
              >
                <CheckCircle2
                  class="mt-0.5 h-4 w-4 shrink-0 text-[#81f271]"
                  aria-hidden="true"
                />
                <span>{{ item }}</span>
              </li>
            </ul>
          </div>

          <div class="mt-6 space-y-4 border-t border-white/10 pt-5">
            <div>
              <p class="text-[11px] font-semibold uppercase tracking-wider text-[#b1debe]">
                Collaborates Across Shared Context With
              </p>
              <div class="mt-2 flex flex-wrap gap-1.5">
                <span
                  v-for="peer in activeCap.collaboratesWith"
                  :key="peer"
                  class="rounded-full border border-white/15 bg-[#0a3f48] px-3 py-1 text-xs font-medium text-white"
                >
                  {{ peer }}
                </span>
              </div>
            </div>

            <div class="rounded-2xl border border-[#81f271]/25 bg-[#07353d]/80 p-3.5 text-xs leading-relaxed text-[#b1debe]">
              <strong class="text-white">Operational boundary:</strong> {{ activeCap.boundaryNote }}
            </div>
          </div>
        </aside>
      </div>
    </div>
  </section>
</template>
