import { watch, onUnmounted, type Ref } from 'vue'

export function useModalEffects(isOpen: Ref<boolean>, onClose: () => void) {
  const handleKeydown = (event: KeyboardEvent) => {
    if (event.key === 'Escape' && isOpen.value) {
      onClose()
    }
  }

  const syncBodyLock = (locked: boolean) => {
    document.body.style.overflow = locked ? 'hidden' : ''
  }

  watch(
    isOpen,
    (open) => {
      syncBodyLock(open)
      if (open) {
        window.addEventListener('keydown', handleKeydown)
      } else {
        window.removeEventListener('keydown', handleKeydown)
      }
    },
    { immediate: true }
  )

  onUnmounted(() => {
    syncBodyLock(false)
    window.removeEventListener('keydown', handleKeydown)
  })
}
