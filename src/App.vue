<script setup lang="ts">
import { RouterView } from 'vue-router'
import { useAuthModal } from '@/composables/useAuthModal'
import ActionModal from '@/components/modals/ActionModal.vue'

const { modalKind, defaultAccount, closeModal } = useAuthModal()
</script>

<template>
  <RouterView />
  <ActionModal :kind="modalKind" :default-account="defaultAccount" @close="closeModal" />
</template>
