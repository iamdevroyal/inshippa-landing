<script setup lang="ts">
import SiteFooter from '@/components/footer/SiteFooter.vue'
import AccessibilityWidget from '@/components/navigation/AccessibilityWidget.vue'
</script>

<template>
  <div class="page-shell min-h-screen bg-white">
    <main class="mx-auto flex max-w-[1385px] flex-col gap-16 pb-16 md:gap-24 md:pb-24">
      <slot />
    </main>

    <SiteFooter />

    <AccessibilityWidget />
  </div>
</template>
