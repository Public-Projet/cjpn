<template>
  <component :is="to ? NuxtLink : 'button'" :to="to" :type="to ? undefined : type" :disabled="disabled || loading"
    :class="[
      'btn',
      variantClasses,
      sizeClasses,
      { 'opacity-60 cursor-not-allowed': disabled || loading }
    ]">
    <!-- Loading spinner -->
    <IconLoader2 v-if="loading" class="animate-spin -ml-1 mr-2 h-4 w-4" />

    <!-- Icon left -->
    <slot name="icon-left" />

    <!-- Content -->
    <slot />

    <!-- Icon right -->
    <slot name="icon-right" />
  </component>
</template>

<script setup lang="ts">
import { IconLoader2 } from '@tabler/icons-vue'

const NuxtLink = resolveComponent('NuxtLink')

interface Props {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  to?: string
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
  loading?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'primary',
  size: 'md',
  type: 'button',
  disabled: false,
  loading: false
})

// Variant classes
const variantClasses = computed(() => {
  const variants = {
    primary: 'bg-primary-500 text-white hover:bg-primary-700 focus:ring-primary-500',
    secondary: 'bg-secondary-500 text-gray-900 hover:bg-secondary-600 focus:ring-secondary-500',
    outline: 'border-2 border-primary-500 text-primary-500 hover:bg-primary-500 hover:text-white bg-transparent',
    ghost: 'text-gray-700 hover:bg-gray-100 focus:ring-gray-300 bg-transparent'
  }
  return variants[props.variant]
})

// Size classes
const sizeClasses = computed(() => {
  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg'
  }
  return sizes[props.size]
})
</script>
