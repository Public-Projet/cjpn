<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-50 px-4">
    <div class="max-w-md w-full text-center space-y-8">
      <!-- Error Illustration (Abstract) -->
      <div class="relative w-48 h-48 mx-auto">
        <div class="absolute inset-0 bg-red-100 rounded-full animate-pulse"></div>
        <div class="absolute inset-4 bg-red-50 rounded-full flex items-center justify-center">
          <IconAlertTriangle class="w-24 h-24 text-red-500" />
        </div>
      </div>

      <!-- Error Message -->
      <div>
        <h1 class="text-6xl font-heading font-extrabold text-gray-900 mb-2">
          {{ error?.statusCode || 'Oops!' }}
        </h1>
        <h2 class="text-2xl font-bold text-gray-800 mb-4">
          {{ formatErrorMessage(error?.statusCode) }}
        </h2>
        <p class="text-gray-600">
          {{ error?.message || "Une erreur inattendue s'est produite." }}
        </p>
      </div>

      <!-- Actions -->
      <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
        <button @click="handleClearError"
          class="w-full sm:w-auto px-6 py-3 bg-primary-600 text-white font-medium rounded-lg shadow hover:bg-primary-700 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500">
          Retour à l'accueil
        </button>
        <button @click="goBack"
          class="w-full sm:w-auto px-6 py-3 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors">
          Page précédente
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { IconAlertTriangle } from '@tabler/icons-vue'

const props = defineProps({
  error: Object
})

const handleClearError = () => {
  clearError({ redirect: '/' })
}

const goBack = () => {
  useRouter().back()
}

const formatErrorMessage = (code?: number) => {
  switch (code) {
    case 404:
      return "Page introuvable"
    case 500:
      return "Erreur serveur"
    case 403:
      return "Accès interdit"
    default:
      return "Il y a un problème"
  }
}
</script>
