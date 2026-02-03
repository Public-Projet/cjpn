<template>
  <div>
    <header class="mb-8 flex justify-between items-center">
      <h2 class="text-2xl font-bold text-gray-800">Gestion des Statistiques</h2>

      <div v-if="!isEditing">
        <button @click="startEdition"
          class="flex items-center space-x-2 btn bg-primary-600 text-white hover:bg-primary-700">
          <IconEdit class="w-4 h-4" />
          <span>Modifier les stats Hero</span>
        </button>
      </div>
      <div v-else class="flex space-x-3">
        <button @click="isEditing = false" class="btn border border-gray-300 text-gray-700 hover:bg-gray-50">
          <IconX class="w-4 h-4 mr-2 inline" /> Annuler
        </button>
        <button @click="saveChanges" class="btn bg-green-600 text-white hover:bg-green-700">
          <IconCheck class="w-4 h-4 mr-2 inline" /> Enregistrer
        </button>
      </div>
    </header>

    <div v-if="isEditing" class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <div v-for="(stat, index) in editedStats" :key="index"
        class="bg-white p-6 rounded-xl shadow-sm border-2 border-primary-100">
        <div class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Valeur</label>
            <input v-model="stat.value" type="text"
              class="w-full px-3 py-2 border rounded-lg focus:ring-primary-500 focus:border-primary-500" />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Label</label>
            <input v-model="stat.label" type="text"
              class="w-full px-3 py-2 border rounded-lg focus:ring-primary-500 focus:border-primary-500" />
          </div>
        </div>
      </div>
    </div>

    <div v-else class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <div v-for="stat in stats" :key="stat.label" class="bg-white p-6 rounded-xl shadow-sm">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-gray-500 text-sm font-medium">{{ stat.label }}</h3>
          <div class="p-2 bg-blue-100 text-blue-600 rounded-lg">
            <IconChartBar class="w-5 h-5" />
          </div>
        </div>
        <span class="text-3xl font-bold text-gray-900">{{ stat.value }}</span>
      </div>
    </div>

    <div class="bg-blue-50 border-l-4 border-blue-400 p-4">
      <div class="flex">
        <div class="flex-shrink-0">
          <IconInfoCircle class="h-5 w-5 text-blue-400" />
        </div>
        <div class="ml-3">
          <p class="text-sm text-blue-700">
            Ces statistiques sont affichées dans la section Hero de la page d'accueil.
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import {
  IconEdit, IconCheck, IconX, IconChartBar, IconInfoCircle
} from '@tabler/icons-vue'

const { data: stats, refresh } = await useFetch<any[]>('/api/stats')

const isEditing = ref(false)
const editedStats = ref<any[]>([])

const startEdition = () => {
  if (stats.value) {
    editedStats.value = JSON.parse(JSON.stringify(stats.value))
    isEditing.value = true
  }
}

const saveChanges = async () => {
  try {
    await $fetch('/api/stats', {
      method: 'POST',
      body: editedStats.value
    })
    await refresh()
    isEditing.value = false
  } catch (error) {
    alert('Erreur lors de la mise à jour des statistiques')
  }
}

definePageMeta({
  layout: 'admin',
  middleware: 'auth'
})
</script>
