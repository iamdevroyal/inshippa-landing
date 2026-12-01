<script setup lang="ts">
import SiteHeader from '@/components/navigation/SiteHeader.vue'

withDefaults(
  defineProps<{
    eyebrow?: string
    title: string
    subtitle: string
    centered?: boolean
  }>(),
  {
    centered: false,
  },
)

const emit = defineEmits<{
  openAuth: [mode: 'login' | 'signup']
}>()
</script>

<template>
  <section class="rounded-section hero-radial-bg relative text-white">
    <SiteHeader @open-auth="emit('openAuth', $event)" />

    <div
      class="mx-auto max-w-[1385px] px-5 pb-12 pt-10 md:px-12 md:pb-16 md:pt-14"
      :class="centered ? 'text-center' : 'text-left'"
    >
      <div
        class="grid grid-cols-1 items-center gap-8"
        :class="$slots.visual ? 'lg:grid-cols-12 lg:gap-12' : ''"
      >
        <div :class="$slots.visual ? 'lg:col-span-7' : centered ? 'mx-auto max-w-[820px]' : 'max-w-[820px]'">
          <span
            v-if="eyebrow"
            class="inline-flex items-center rounded-full border border-[#81f271]/35 bg-[#0a3f48] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#81f271]"
          >
            {{ eyebrow }}
          </span>

          <h1 class="type-display-closing mt-4 text-white">
            {{ title }}
          </h1>

          <p
            class="type-hero-subtitle mt-4 text-[#b1debe]"
            :class="centered ? 'mx-auto max-w-[680px]' : 'max-w-[680px]'"
          >
            {{ subtitle }}
          </p>

          <div
            v-if="$slots.actions"
            class="mt-7 flex flex-wrap items-center gap-3"
            :class="centered ? 'justify-center' : 'justify-start'"
          >
            <slot name="actions" />
          </div>
        </div>

        <div v-if="$slots.visual" class="lg:col-span-5">
          <slot name="visual" />
        </div>
      </div>
    </div>
  </section>
</template>
