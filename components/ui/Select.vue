<template>
  <div class="space-y-1.5">
    <!-- Label -->
    <label v-if="label" :for="id" class="block text-sm font-medium text-gray-700">
      {{ label }}
      <span v-if="required" class="text-red-500">*</span>
    </label>

    <!-- Select wrapper -->
    <div class="relative">
      <!-- Icon left -->
      <div v-if="$slots['icon-left']"
        class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
        <slot name="icon-left" />
      </div>

      <!-- Select -->
      <select :id="id" :value="modelValue" :disabled="disabled" :required="required" :class="[
        'input-field appearance-none',
        { 'pl-10': $slots['icon-left'] },
        { 'pr-10': error || true }, // Always leave space for the arrow
        { 'border-red-500 focus:ring-red-500': error }
      ]" @change="$emit('update:modelValue', ($event.target as HTMLSelectElement).value)">
        <option v-if="placeholder" value="" disabled selected>{{ placeholder }}</option>
        <option v-for="option in options" :key="typeof option === 'string' ? option : option.value"
          :value="typeof option === 'string' ? option : option.value">
          {{ typeof option === 'string' ? option : option.label }}
        </option>
      </select>

      <!-- Chevron icon -->
      <div class="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-gray-400">
        <IconChevronDown class="w-5 h-5" v-if="!error" />
        <IconAlertCircle v-else class="w-5 h-5 text-red-500" />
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
import { IconChevronDown, IconAlertCircle } from '@tabler/icons-vue'

interface Option {
  label: string
  value: string | number
}

interface Props {
  modelValue?: string | number
  options: (string | Option)[]
  label?: string
  placeholder?: string
  id?: string
  disabled?: boolean
  required?: boolean
  error?: string
  helperText?: string
}

const props = withDefaults(defineProps<Props>(), {
  disabled: false,
  required: false
})

defineEmits<{
  'update:modelValue': [value: string | number]
}>()

// Generate unique ID if not provided
const id = props.id || `select-${Math.random().toString(36).substr(2, 9)}`
</script>

<style scoped>
.input-field {
  @apply w-full px-4 py-2.5 bg-white border border-gray-300 rounded-xl text-gray-900 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all outline-none disabled:bg-gray-50 disabled:text-gray-500;
}
</style>
