<script setup lang="ts">
import SiteFooter from '@/components/footer/SiteFooter.vue'
import AccessibilityWidget from '@/components/navigation/AccessibilityWidget.vue'

const emit = defineEmits<{
  openAuth: [mode: 'login' | 'signup']
  openContact: []
  openLegal: []
}>()
</script>

<template>
  <div class="page-shell min-h-screen bg-white">
    <main class="mx-auto flex max-w-[1385px] flex-col gap-16 pb-16 md:gap-28 md:pb-28">
      <slot />
    </main>

    <SiteFooter
      @open-auth="emit('openAuth', $event)"
      @open-contact="emit('openContact')"
      @open-legal="emit('openLegal')"
    />

    <AccessibilityWidget />
  </div>
</template>
