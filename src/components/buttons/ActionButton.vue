<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'

const props = withDefaults(
  defineProps<{
    variant?: 'primary' | 'secondary' | 'outline'
    href?: string
    to?: string
    type?: 'button' | 'submit'
    size?: 'md' | 'lg'
  }>(),
  {
    variant: 'primary',
    type: 'button',
    size: 'md',
  },
)

const emit = defineEmits<{
  click: [event: MouseEvent]
}>()

const classes = computed(() => [
  props.variant === 'primary'
    ? 'btn-lime-pill'
    : props.variant === 'outline'
      ? 'inline-flex max-w-full items-center justify-center gap-2 rounded-full border border-[#0a3f48]/25 bg-white px-5 py-2.5 font-semibold text-[#0a3f48] transition hover:border-[#0a3f48]/50 hover:bg-[#e5fcd3]/55'
      : 'btn-ghost-pill',
  props.size === 'lg'
    ? 'text-sm px-5 py-2.5 md:text-base md:px-7 md:py-3.5'
    : 'text-sm md:text-[15px]',
])
</script>

<template>
  <RouterLink v-if="to" :to="to" :class="classes" @click="emit('click', $event)">
    <slot />
  </RouterLink>
  <a v-else-if="href" :href="href" :class="classes" @click="emit('click', $event)">
    <slot />
  </a>
  <button v-else :type="type" :class="classes" @click="emit('click', $event)">
    <slot />
  </button>
</template>
