<template>
  <div class="space-y-1.5">
    <!-- Label -->
    <label v-if="label" :for="id" class="block text-sm font-medium text-gray-700">
      {{ label }}
      <span v-if="required" class="text-red-500">*</span>
    </label>

    <!-- Input wrapper -->
    <div class="relative">
      <!-- Icon left -->
      <div v-if="$slots['icon-left']"
        class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
        <slot name="icon-left" />
      </div>

      <!-- Input / Textarea -->
      <component :is="type === 'textarea' ? 'textarea' : 'input'" :id="id"
        :type="type !== 'textarea' ? type : undefined" :value="modelValue" :placeholder="placeholder"
        :disabled="disabled" :required="required" :rows="type === 'textarea' ? rows : undefined" :class="[
          'input-field',
          { 'pl-10': $slots['icon-left'] },
          { 'pr-10': $slots['icon-right'] || error },
          { 'border-red-500 focus:ring-red-500': error },
          { 'resize-none': type === 'textarea' }
        ]" @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)" />

      <!-- Icon right / Error icon -->
      <div v-if="$slots['icon-right'] || error"
        class="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
        <IconAlertCircle v-if="error" class="w-5 h-5 text-red-500" />
        <slot v-else name="icon-right" />
      </div>
    </div>

    <!-- Error message -->
    <p v-if="error" class="text-sm text-red-500">
      {{ error }}
    </p>

    <!-- Helper text -->
    <p v-if="helperText && !error" class="text-sm text-gray-500">
      {{ helperText }}
    </p>
  </div>
</template>

<script setup lang="ts">
import { IconAlertCircle } from '@tabler/icons-vue'

interface Props {
  modelValue?: string
  type?: 'text' | 'email' | 'password' | 'tel' | 'textarea'
  label?: string
  placeholder?: string
  id?: string
  disabled?: boolean
  required?: boolean
  error?: string
  helperText?: string
  rows?: number
}

const props = withDefaults(defineProps<Props>(), {
  type: 'text',
  disabled: false,
  required: false,
  rows: 4
})

defineEmits<{
  'update:modelValue': [value: string]
}>()

// Generate unique ID if not provided
const id = props.id || `input-${Math.random().toString(36).substr(2, 9)}`
</script>
