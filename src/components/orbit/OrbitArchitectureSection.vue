<script setup lang="ts">
import { computed, ref } from 'vue'
import { ArrowDown, Cpu, Database, Layers, Orbit, Sparkles } from 'lucide-vue-next'
import { ORBIT_ARCHITECTURE_LAYERS } from '@/data/orbitContent'

const activeLayerId = ref(ORBIT_ARCHITECTURE_LAYERS[1]!.id)

const activeLayer = computed(
  () =>
    ORBIT_ARCHITECTURE_LAYERS.find((layer) => layer.id === activeLayerId.value) ??
    ORBIT_ARCHITECTURE_LAYERS[1]!,
)

const layerIcons = {
  'orbit-layer': Orbit,
  'orchestrator-layer': Cpu,
  'capabilities-layer': Sparkles,
  'context-layer': Database,
  'core-layer': Layers,
}

function getLayerIcon(id: string) {
  return layerIcons[id as keyof typeof layerIcons] ?? Layers
}
</script>

<template>
  <section
    id="orbit-architecture"
    class="rounded-section scroll-mt-24 bg-[#032329] px-5 py-12 text-white md:scroll-mt-28 md:px-12 md:py-16"
    style="
      background-image: radial-gradient(
        ellipse 60% 50% at 50% 0%,
        rgba(32, 214, 155, 0.16) 0%,
        rgba(3, 35, 41, 1) 75%
      );
    "
  >
    <div class="mx-auto max-w-[1280px]">
      <div class="max-w-[780px]">
        <span
          class="inline-flex items-center rounded-full border border-[#81f271]/35 bg-[#0a3f48] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#81f271]"
        >
          How Orbit Works Together
        </span>
        <h2 class="type-h2 mt-4 text-white">
          ONE COLLABORATIVE ARCHITECTURE. NEVER ISOLATED CHATBOTS.
        </h2>
        <p class="type-body-lg mt-3 text-[#b1debe]">
          Orbit connects multi-agent coordination directly to shared commercial, document and
          payment context—grounded inside Inshippa's core platform workflows.
        </p>
      </div>

      <div class="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        <!-- Layered Vertical Architecture Diagram -->
        <div class="space-y-2.5 lg:col-span-7">
          <div v-for="(layer, idx) in ORBIT_ARCHITECTURE_LAYERS" :key="layer.id">
            <button
              type="button"
              class="flex w-full items-center justify-between gap-4 rounded-2xl border p-4 text-left transition md:p-5"
              :class="
                activeLayerId === layer.id
                  ? 'border-[#81f271] bg-[#0a3f48] shadow-lg'
                  : 'border-white/15 bg-[#07353d]/70 hover:border-white/35'
              "
              :aria-pressed="activeLayerId === layer.id"
              @click="activeLayerId = layer.id"
            >
              <div class="flex items-start gap-3.5">
                <span
                  class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition"
                  :class="
                    activeLayerId === layer.id
                      ? 'bg-[#81f271] text-[#032329]'
                      : 'bg-[#032329] text-[#81f271]'
                  "
                >
                  <component :is="getLayerIcon(layer.id)" class="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <div class="flex flex-wrap items-center gap-2">
                    <span class="font-mono text-[11px] font-bold text-[#81f271]">
                      LAYER {{ layer.step }}
                    </span>
                    <span class="text-xs font-medium text-[#b1debe]">· {{ layer.role }}</span>
                  </div>
                  <h3 class="mt-0.5 text-sm font-bold tracking-wide text-white md:text-base">
                    {{ layer.name }}
                  </h3>
                </div>
              </div>

              <div class="hidden shrink-0 flex-wrap justify-end gap-1.5 sm:flex">
                <span
                  v-for="tag in layer.items.slice(0, 2)"
                  :key="tag"
                  class="rounded-full bg-[#032329]/85 px-2.5 py-0.5 text-[11px] text-[#b1debe]"
                >
                  {{ tag }}
                </span>
              </div>
            </button>

            <div
              v-if="idx < ORBIT_ARCHITECTURE_LAYERS.length - 1"
              class="flex justify-center py-1"
              aria-hidden="true"
            >
              <ArrowDown class="h-4 w-4 text-[#81f271]/70" />
            </div>
          </div>
        </div>

        <!-- Architecture Explanation Sidecar -->
        <aside class="space-y-5 lg:col-span-5">
          <div class="rounded-3xl border border-[#81f271]/35 bg-[#07353d]/90 p-6 md:p-7">
            <span class="font-mono text-xs font-bold uppercase tracking-wider text-[#81f271]">
              Selected Layer {{ activeLayer.step }}
            </span>
            <h3 class="mt-2 text-xl font-bold text-white">{{ activeLayer.name }}</h3>
            <p class="mt-1 text-xs font-semibold uppercase tracking-wider text-[#b1debe]">
              {{ activeLayer.role }}
            </p>
            <p class="mt-4 text-sm leading-relaxed text-[#eef8fa]/90">
              {{ activeLayer.detail }}
            </p>
            <div class="mt-5 flex flex-wrap gap-2">
              <span
                v-for="chip in activeLayer.items"
                :key="chip"
                class="rounded-full border border-[#81f271]/30 bg-[#032329] px-3 py-1 text-xs font-medium text-[#81f271]"
              >
                {{ chip }}
              </span>
            </div>
          </div>

          <!-- Three Key Layer Summaries required by AI.md Section 4 -->
          <div class="space-y-3 rounded-3xl border border-white/10 bg-[#032329]/75 p-5 text-xs leading-relaxed text-[#b1debe]">
            <div>
              <strong class="text-white">Intelligence Orchestrator:</strong> Coordinates specialised
              capabilities, sequences multi-step checks and routes outputs cleanly.
            </div>
            <div>
              <strong class="text-white">Shared Trade Context:</strong> Supplies permissioned access
              to buyer, supplier, quotation, order, payment and fulfilment records.
            </div>
            <div>
              <strong class="text-white">Core Platform Integration:</strong> Connects intelligence
              directly into Deal Arena, Supplier Network and Inshippa Pay workflows.
            </div>
          </div>
        </aside>
      </div>
    </div>
  </section>
</template>
