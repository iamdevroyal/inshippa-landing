import { ref } from 'vue'
import type { AccountType } from '@/types/landing'
import type { ModalKind } from '@/components/modals/ActionModal.vue'

const modalKind = ref<ModalKind>(null)
const defaultAccount = ref<AccountType>('business')

export function useAuthModal() {
  function openAuth(mode: 'login' | 'signup', accountType?: AccountType) {
    if (accountType) defaultAccount.value = accountType
    modalKind.value = mode
  }

  function openLegal() {
    modalKind.value = 'legal'
  }

  function closeModal() {
    modalKind.value = null
  }

  return {
    modalKind,
    defaultAccount,
    openAuth,
    openLegal,
    closeModal,
  }
}
