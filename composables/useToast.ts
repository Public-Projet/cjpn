import { useState } from '#app'

export interface Toast {
  id: string
  message: string
  type: 'success' | 'error' | 'warning' | 'info'
  duration?: number
}

export const useToast = () => {
  const toasts = useState<Toast[]>('toasts', () => [])

  const add = (toast: Omit<Toast, 'id'>) => {
    const id = Math.random().toString(36).substring(2, 9)
    const newToast = { ...toast, id }
    toasts.value.push(newToast)

    if (toast.duration !== 0) {
      setTimeout(() => {
        remove(id)
      }, toast.duration || 5000)
    }
  }

  const remove = (id: string) => {
    toasts.value = toasts.value.filter((t) => t.id !== id)
  }

  const success = (message: string, duration?: number) => {
    add({ message, type: 'success', duration })
  }

  const error = (message: string, duration?: number) => {
    add({ message, type: 'error', duration })
  }

  const warning = (message: string, duration?: number) => {
    add({ message, type: 'warning', duration })
  }

  const info = (message: string, duration?: number) => {
    add({ message, type: 'info', duration })
  }

  return {
    toasts,
    add,
    remove,
    success,
    error,
    warning,
    info
  }
}
