<template>
  <Teleport to="body">
    <div class="fixed bottom-6 right-6 z-[200] space-y-3 pointer-events-none w-full max-w-sm">
      <TransitionGroup
        enter-active-class="transition duration-300 ease-out"
        enter-from-class="opacity-0 translate-y-4 scale-95"
        enter-to-class="opacity-100 translate-y-0 scale-100"
        leave-active-class="transition duration-200 ease-in"
        leave-from-class="opacity-100 translate-y-0 scale-100"
        leave-to-class="opacity-0 translate-y-4 scale-95"
      >
        <div
          v-for="toast in toasts"
          :key="toast.id"
          class="pointer-events-auto flex items-center gap-3 p-4 rounded-xl shadow-xl border backdrop-blur-md transition-all duration-300"
          :class="[
            toast.type === 'success' ? 'bg-green-50/90 border-green-100 text-green-800' :
            toast.type === 'error' ? 'bg-red-50/90 border-red-100 text-red-800' :
            toast.type === 'warning' ? 'bg-amber-50/90 border-amber-100 text-amber-800' :
            'bg-blue-50/90 border-blue-100 text-blue-800'
          ]"
        >
          <!-- Icons -->
          <IconCircleCheck v-if="toast.type === 'success'" class="w-6 h-6 shrink-0 text-green-500" />
          <IconCircleX v-else-if="toast.type === 'error'" class="w-6 h-6 shrink-0 text-red-500" />
          <IconAlertTriangle v-else-if="toast.type === 'warning'" class="w-6 h-6 shrink-0 text-amber-500" />
          <IconInfoCircle v-else class="w-6 h-6 shrink-0 text-blue-500" />

          <p class="text-sm font-medium flex-grow">{{ toast.message }}</p>

          <button
            @click="remove(toast.id)"
            class="shrink-0 p-1 rounded-lg hover:bg-black/5 transition-colors"
          >
            <IconX class="w-4 h-4" />
          </button>
        </div>
      </TransitionGroup>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { 
  IconCircleCheck, 
  IconCircleX, 
  IconAlertTriangle, 
  IconInfoCircle, 
  IconX 
} from '@tabler/icons-vue'
import { useToast } from '~/composables/useToast'

const { toasts, remove } = useToast()
</script>
