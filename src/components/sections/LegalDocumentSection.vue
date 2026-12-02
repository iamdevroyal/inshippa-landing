<script setup lang="ts">
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { ChevronDown, FileText } from 'lucide-vue-next'
import { parseLegalMarkdown } from '@/utils/legalMarkdown'

const props = defineProps<{
  markdown: string
}>()

const doc = computed(() => parseLegalMarkdown(props.markdown))
const mobileTocOpen = ref(false)
</script>

<template>
  <section class="px-2 md:px-6">
    <div class="mx-auto grid max-w-[1340px] grid-cols-1 gap-8 lg:grid-cols-12">
      <!-- Desktop Sticky Table of Contents -->
      <aside class="lg:col-span-4">
        <!-- Mobile Jump-to-Section Accordion -->
        <div class="rounded-2xl border border-[#0a3f48]/15 bg-[#e5fcd3]/55 p-4 lg:hidden">
          <button
            type="button"
            class="flex w-full items-center justify-between text-left text-sm font-semibold text-[#0a3f48]"
            :aria-expanded="mobileTocOpen"
            @click="mobileTocOpen = !mobileTocOpen"
          >
            <span class="inline-flex items-center gap-2">
              <FileText class="h-4 w-4 text-[#0a3f48]" />
              Jump to Section ({{ doc.sections.length }})
            </span>
            <ChevronDown
              class="h-4 w-4 transition-transform"
              :class="{ 'rotate-180': mobileTocOpen }"
            />
          </button>

          <nav v-if="mobileTocOpen" aria-label="Document sections" class="mt-3 max-h-72 space-y-1 overflow-y-auto border-t border-[#0a3f48]/10 pt-3">
            <a
              v-for="sec in doc.sections"
              :key="sec.id"
              :href="`#${sec.id}`"
              class="block rounded-lg px-2.5 py-1.5 text-xs font-medium text-[#1f5862] hover:bg-white/80 hover:text-[#0a3f48]"
              @click="mobileTocOpen = false"
            >
              {{ sec.heading }}
            </a>
          </nav>
        </div>

        <!-- Desktop Sticky TOC -->
        <div
          class="sticky top-24 hidden max-h-[calc(100vh-7.5rem)] overflow-y-auto rounded-3xl border border-[#0a3f48]/12 bg-[#032329] p-6 text-white lg:block"
        >
          <p class="text-xs font-semibold uppercase tracking-wider text-[#81f271]">
            Table of Contents
          </p>
          <nav aria-label="Document sections" class="mt-4 space-y-1">
            <a
              v-for="sec in doc.sections"
              :key="sec.id"
              :href="`#${sec.id}`"
              class="block rounded-xl px-3 py-2 text-xs font-medium leading-snug text-[#eef8fa]/85 transition hover:bg-[#0a3f48] hover:text-[#81f271]"
            >
              {{ sec.heading }}
            </a>
          </nav>
        </div>
      </aside>

      <!-- Document Body -->
      <article class="space-y-8 lg:col-span-8">
        <!-- Metadata + Introduction Card -->
        <div class="rounded-3xl border border-[#0a3f48]/12 bg-[#e5fcd3]/45 p-6 md:p-8">
          <div v-if="doc.meta.length" class="mb-4 flex flex-wrap gap-3">
            <div
              v-for="(metaLine, idx) in doc.meta"
              :key="idx"
              class="rounded-full bg-[#0a3f48] px-3.5 py-1 text-xs text-white"
            >
              <template v-for="(seg, sIdx) in metaLine" :key="sIdx">
                <strong v-if="seg.bold" class="text-[#81f271]">{{ seg.text }}</strong>
                <span v-else>{{ seg.text }}</span>
              </template>
            </div>
          </div>

          <div class="space-y-3 text-sm leading-relaxed text-[#1f5862] md:text-base">
            <template v-for="(block, bIdx) in doc.intro" :key="bIdx">
              <p v-if="block.type === 'paragraph'">
                <template v-for="(seg, sIdx) in block.segments" :key="sIdx">
                  <strong v-if="seg.bold" class="font-semibold text-[#0a3f48]">{{ seg.text }}</strong>
                  <RouterLink
                    v-else-if="seg.routeTo"
                    :to="seg.routeTo"
                    class="font-semibold text-[#0a3f48] underline"
                  >
                    {{ seg.text }}
                  </RouterLink>
                  <a
                    v-else-if="seg.href"
                    :href="seg.href"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="font-semibold text-[#0a3f48] underline"
                  >
                    {{ seg.text }}
                  </a>
                  <span v-else>{{ seg.text }}</span>
                </template>
              </p>
            </template>
          </div>
        </div>

        <!-- Numbered Legal Sections -->
        <div
          v-for="sec in doc.sections"
          :id="sec.id"
          :key="sec.id"
          class="scroll-mt-24 rounded-3xl border border-[#0a3f48]/12 bg-white p-6 md:scroll-mt-28 md:p-8"
        >
          <h2 class="text-xl font-semibold leading-snug text-[#0a3f48] md:text-2xl">
            {{ sec.heading }}
          </h2>

          <div class="mt-4 space-y-3.5 text-sm leading-relaxed text-[#1f5862] md:text-base">
            <template v-for="(block, bIdx) in sec.blocks" :key="bIdx">
              <h3
                v-if="block.type === 'subheading'"
                class="pt-3 text-base font-semibold text-[#0a3f48] md:text-lg"
              >
                {{ block.title }}
              </h3>

              <p v-else-if="block.type === 'paragraph'">
                <template v-for="(seg, sIdx) in block.segments" :key="sIdx">
                  <strong v-if="seg.bold" class="font-semibold text-[#0a3f48]">{{ seg.text }}</strong>
                  <RouterLink
                    v-else-if="seg.routeTo"
                    :to="seg.routeTo"
                    class="font-semibold text-[#0a3f48] underline"
                  >
                    {{ seg.text }}
                  </RouterLink>
                  <a
                    v-else-if="seg.href"
                    :href="seg.href"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="font-semibold text-[#0a3f48] underline"
                  >
                    {{ seg.text }}
                  </a>
                  <span v-else>{{ seg.text }}</span>
                </template>
              </p>

              <component
                :is="block.ordered ? 'ol' : 'ul'"
                v-else-if="block.type === 'list'"
                class="space-y-1.5 pl-5"
                :class="block.ordered ? 'list-decimal' : 'list-disc'"
              >
                <li v-for="(itemSegs, iIdx) in block.items" :key="iIdx">
                  <template v-for="(seg, sIdx) in itemSegs" :key="sIdx">
                    <strong v-if="seg.bold" class="font-semibold text-[#0a3f48]">{{ seg.text }}</strong>
                    <RouterLink
                      v-else-if="seg.routeTo"
                      :to="seg.routeTo"
                      class="font-semibold text-[#0a3f48] underline"
                    >
                      {{ seg.text }}
                    </RouterLink>
                    <a
                      v-else-if="seg.href"
                      :href="seg.href"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="font-semibold text-[#0a3f48] underline"
                    >
                      {{ seg.text }}
                    </a>
                    <span v-else>{{ seg.text }}</span>
                  </template>
                </li>
              </component>
            </template>
          </div>
        </div>
      </article>
    </div>
  </section>
</template>
