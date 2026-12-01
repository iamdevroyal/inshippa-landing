<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'

const props = withDefaults(
  defineProps<{
    variant?: 'primary' | 'secondary'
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
  props.variant === 'primary' ? 'btn-lime-pill' : 'btn-ghost-pill',
  props.size === 'lg' ? 'text-base md:text-lg px-6 py-3 md:px-7 md:py-3.5' : 'text-sm md:text-base',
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
