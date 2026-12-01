<script setup lang="ts">
import { ArrowLeftRight, FileCheck, GitBranch, Globe } from 'lucide-vue-next'
import type { CapabilityHighlight } from '@/types/landing'

defineProps<{
  item: CapabilityHighlight
}>()

const iconMap = {
  globe: Globe,
  'git-branch': GitBranch,
  'arrow-left-right': ArrowLeftRight,
  'file-check': FileCheck,
}

function getIcon(name: string) {
  return iconMap[name as keyof typeof iconMap] ?? Globe
}
</script>

<template>
  <article class="glass-stat-card flex h-full flex-col justify-between p-4 md:p-5">
    <div class="flex items-start justify-between gap-3">
      <h2 class="type-stat-title text-[#b1debe]">
        {{ item.title }}
      </h2>
      <span
        class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#032329]/80 text-[#81f271]"
      >
        <component :is="getIcon(item.icon)" class="h-4 w-4" />
      </span>
    </div>
    <p class="mt-2.5 text-xs leading-relaxed text-[#eef8fa] md:text-sm">
      {{ item.description }}
    </p>
  </article>
</template>
