<template>
  <UiBaseModal v-model="isOpen" :title="title" max-width="md">
    <div class="space-y-4">
      <p class="text-gray-600">
        {{ message }}
      </p>

      <div class="flex justify-end gap-3 pt-2">
        <button type="button" @click="close"
          class="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 font-medium hover:bg-gray-50 transition-colors">
          {{ cancelText }}
        </button>
        <button type="button" @click="confirm"
          class="px-4 py-2 rounded-lg bg-red-600 text-white font-medium hover:bg-red-700 transition-colors shadow-sm">
          {{ confirmText }}
        </button>
      </div>
    </div>
  </UiBaseModal>
</template>

<script setup lang="ts">
const props = defineProps({
  modelValue: {
    type: Boolean,
    required: true
  },
  title: {
    type: String,
    default: 'Confirmation'
  },
  message: {
    type: String,
    required: true
  },
  confirmText: {
    type: String,
    default: 'Supprimer'
  },
  cancelText: {
    type: String,
    default: 'Annuler'
  }
})

const emit = defineEmits(['update:modelValue', 'confirm', 'close'])

const isOpen = computed({
  get: () => props.modelValue,
  set: (val) => emit('update:modelValue', val)
})

const close = () => {
  isOpen.value = false
  emit('close')
}

const confirm = () => {
  emit('confirm')
  isOpen.value = false
}
</script>
