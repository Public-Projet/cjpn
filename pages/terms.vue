<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Header -->
    <header class="bg-primary-600 text-white py-16">
      <div class="container mx-auto px-4 text-center">
        <h1 class="text-4xl font-bold mb-4">{{ terms?.title || 'Conditions d\'Utilisation' }}</h1>
        <p class="text-primary-100">Dernière mise à jour : {{ formatDate(terms?.lastUpdated) }}</p>
      </div>
    </header>

    <!-- Content -->
    <main class="container mx-auto px-4 py-12 max-w-4xl">
      <div class="bg-white rounded-2xl shadow-lg p-8 md:p-12">
        <div v-for="(section, index) in terms?.sections" :key="index" class="mb-8 last:mb-0">
          <h2 class="text-xl font-bold text-gray-900 mb-3">{{ section.title }}</h2>
          <p class="text-gray-600 leading-relaxed">{{ section.content }}</p>
        </div>
        
        <div v-if="!terms?.sections?.length" class="text-center text-gray-500 py-8">
          <p>Aucune condition d'utilisation n'a été définie pour le moment.</p>
        </div>
      </div>

      <!-- Back to Home -->
      <div class="text-center mt-8">
        <NuxtLink to="/" class="text-primary-600 hover:text-primary-700 font-medium inline-flex items-center">
          <IconArrowLeft class="w-4 h-4 mr-2" />
          Retour à l'accueil
        </NuxtLink>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { IconArrowLeft } from '@tabler/icons-vue'

const { data: terms } = await useFetch('/api/terms')

const formatDate = (dateStr: string) => {
  if (!dateStr) return 'Non spécifiée'
  return new Date(dateStr).toLocaleDateString('fr-FR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

useHead({
  title: 'Conditions d\'Utilisation - CJPN'
})
</script>
