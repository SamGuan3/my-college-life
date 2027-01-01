import { ref } from 'vue'

export interface ToastItem {
  id: number
  message: string
  type: 'success' | 'error' | 'info'
}

const toasts = ref<ToastItem[]>([])
let nextId = 1

export function useToast() {
  const showToast = (message: string, type: ToastItem['type'] = 'success', duration = 2600) => {
    const id = nextId++
    toasts.value.push({ id, message, type })
    window.setTimeout(() => {
      toasts.value = toasts.value.filter((item) => item.id !== id)
    }, duration)
  }

  const copyText = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text)
      showToast(`已复制${label}：${text}`, 'success')
    } catch {
      showToast(`复制失败，请手动复制：${text}`, 'error')
    }
  }

  return {
    toasts,
    showToast,
    copyText
  }
}
