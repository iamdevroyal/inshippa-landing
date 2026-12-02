import { ref } from 'vue'
import { useRouter } from 'vue-router'
import type { AccountType } from '@/types/landing'
import type { ModalKind } from '@/components/modals/ActionModal.vue'

const modalKind = ref<ModalKind>(null)
const defaultAccount = ref<AccountType>('business')

export function useAuthModal() {
  const router = useRouter()

  function openAuth(mode: 'login' | 'signup', accountType?: AccountType) {
    if (accountType) defaultAccount.value = accountType
    if (mode === 'signup') {
      modalKind.value = null
      void router.push({
        path: '/register',
        query: accountType ? { account: accountType } : undefined,
      })
      return
    }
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
