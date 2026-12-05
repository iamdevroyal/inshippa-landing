<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  BarChart3,
  FileScan,
  PackageCheck,
  SearchCheck,
  ShieldAlert,
  Sparkles,
  Wallet,
} from 'lucide-vue-next'

withDefaults(
  defineProps<{
    compact?: boolean
  }>(),
  {
    compact: false,
  },
)

interface OrbitNode {
  id: string
  label: string
  role: string
  touchpoint: string
  icon: 'file-scan' | 'search-check' | 'shield-alert' | 'wallet' | 'package-check' | 'sparkles' | 'bar-chart-3'
  positionClass: string
}

const NODES: OrbitNode[] = [
  {
    id: 'document',
    label: 'Document',
    role: 'Reads & structures bilingual quotes, invoices & packing lists.',
    touchpoint: 'Feeds Trading Docs → Deal Arena & Pay',
    icon: 'file-scan',
    positionClass: 'left-1/2 top-2 -translate-x-1/2',
  },
  {
    id: 'sourcing',
    label: 'Sourcing',
    role: 'Normalises multi-supplier quotes, MOQs & specifications.',
    touchpoint: 'Powers Supplier Network & Deal Arena',
    icon: 'search-check',
    positionClass: 'right-3 top-14 sm:right-6 sm:top-16',
  },
  {
    id: 'risk',
    label: 'Risk & Compliance',
    role: 'Flags altered beneficiary accounts, doc gaps & duplicates.',
    touchpoint: 'Surfaces indicators for compliance review',
    icon: 'shield-alert',
    positionClass: 'right-2 bottom-16 sm:right-5 sm:bottom-20',
  },
  {
    id: 'payment',
    label: 'Payment',
    role: 'Matches approved invoices to eligible payout obligations.',
    touchpoint: 'Links orders into Inshippa Pay workflows',
    icon: 'wallet',
    positionClass: 'left-1/2 bottom-2 -translate-x-1/2',
  },
  {
    id: 'logistics',
    label: 'Fulfilment',
    role: 'Reconciles packing lists & monitors planned shipment milestones.',
    touchpoint: 'Connects post-payment order tracking',
    icon: 'package-check',
    positionClass: 'left-2 bottom-16 sm:left-5 sm:bottom-20',
  },
  {
    id: 'analytics',
    label: 'Analytics',
    role: 'Transforms historical orders into spend & supplier trends.',
    touchpoint: 'Informs repeat procurement cycles',
    icon: 'bar-chart-3',
    positionClass: 'left-3 top-14 sm:left-6 sm:top-16',
  },
]

const CONCIERGE_CORE: OrbitNode = {
  id: 'concierge',
  label: 'Trade Concierge',
  role: 'Natural-language trade assistant grounded in your active orders, suppliers & corridors.',
  touchpoint: 'Coordinates via Intelligence Orchestrator',
  icon: 'sparkles',
  positionClass: '',
}

const selectedId = ref<string>('concierge')

const iconMap = {
  'file-scan': FileScan,
  'search-check': SearchCheck,
  'shield-alert': ShieldAlert,
  wallet: Wallet,
  'package-check': PackageCheck,
  sparkles: Sparkles,
  'bar-chart-3': BarChart3,
}

const activeNode = computed(
  () =>
    NODES.find((n) => n.id === selectedId.value) ??
    (selectedId.value === CONCIERGE_CORE.id ? CONCIERGE_CORE : CONCIERGE_CORE),
)
</script>

<template>
  <div
    class="relative rounded-3xl border border-[#87aeb5]/30 bg-[#032329]/85 p-5 text-white shadow-xl backdrop-blur-md"
    :class="compact ? 'md:p-6' : 'md:p-7'"
  >
    <div class="flex items-center justify-between gap-2 text-xs">
      <span class="inline-flex items-center gap-1.5 font-semibold uppercase tracking-wider text-[#81f271]">
        <Sparkles class="h-3.5 w-3.5" aria-hidden="true" />
        Orbit Shared Trade Context
      </span>
      <span class="rounded-full bg-[#0a3f48] px-2.5 py-0.5 text-[11px] font-medium text-[#b1debe]">
        Interactive Map
      </span>
    </div>

    <!-- Orbital Network Stage -->
    <div
      class="relative mx-auto mt-4 w-full max-w-[360px]"
      :class="compact ? 'h-[270px] sm:h-[290px]' : 'h-[300px] sm:h-[330px]'"
    >
      <!-- Concentric Orbital Rings -->
      <div
        aria-hidden="true"
        class="pointer-events-none absolute inset-4 rounded-full border border-dashed border-[#81f271]/25"
      />
      <div
        aria-hidden="true"
        class="pointer-events-none absolute inset-12 rounded-full border border-[#87aeb5]/25"
      />

      <!-- Center Orchestrator & Concierge Core -->
      <button
        type="button"
        class="absolute left-1/2 top-1/2 flex h-28 w-28 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border p-3 text-center shadow-lg transition sm:h-32 sm:w-32"
        :class="
          selectedId === 'concierge'
            ? 'border-[#81f271] bg-gradient-to-br from-[#0e5763] to-[#032329] ring-2 ring-[#81f271]/40'
            : 'border-[#81f271]/45 bg-gradient-to-br from-[#0a3f48] to-[#032329] hover:border-[#81f271]'
        "
        :aria-pressed="selectedId === 'concierge'"
        @click="selectedId = 'concierge'"
      >
        <span class="text-[10px] font-bold uppercase tracking-widest text-[#81f271]">Orbit Core</span>
        <span class="mt-0.5 text-xs font-semibold leading-tight text-white">
          Orchestrator &amp; Concierge
        </span>
      </button>

      <!-- Orbiting Capability Nodes -->
      <button
        v-for="node in NODES"
        :key="node.id"
        type="button"
        class="absolute z-10 flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-[11px] font-semibold transition sm:px-3"
        :class="[
          node.positionClass,
          selectedId === node.id
            ? 'border-[#81f271] bg-[#81f271] text-[#032329] shadow-md'
            : 'border-white/20 bg-[#07353d]/95 text-[#eef8fa] hover:border-[#81f271]/60',
        ]"
        :aria-pressed="selectedId === node.id"
        @click="selectedId = node.id"
      >
        <component :is="iconMap[node.icon]" class="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>{{ node.label }}</span>
      </button>
    </div>

    <!-- Active Node Detail Readout -->
    <div class="mt-3 rounded-2xl border border-white/10 bg-[#07353d]/85 p-3.5 text-left">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <span class="text-xs font-semibold text-[#81f271]">
          Orbit {{ activeNode.label }} Intelligence
        </span>
        <span class="text-[11px] text-[#b1debe]">{{ activeNode.touchpoint }}</span>
      </div>
      <p class="mt-1 text-xs leading-relaxed text-[#eef8fa]/90 sm:text-sm">
        {{ activeNode.role }}
      </p>
    </div>
  </div>
</template>
