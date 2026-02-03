<template>
  <div>
    <header class="mb-8 flex justify-between items-center">
      <div>
        <h2 class="text-2xl font-bold text-gray-800">Conditions d'Utilisation</h2>
        <p class="text-gray-500 text-sm mt-1">Modifiez les CGU affichées sur le site public.</p>
      </div>
      <a href="/terms" target="_blank" class="btn bg-gray-100 text-gray-700 hover:bg-gray-200 flex items-center">
        <IconExternalLink class="w-4 h-4 mr-2" />
        Voir la page
      </a>
    </header>

    <form @submit.prevent="saveChanges" class="space-y-6">
      <!-- Title -->
      <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <label class="block text-sm font-medium text-gray-700 mb-2">Titre de la page</label>
        <input v-model="form.title" type="text" 
          class="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none transition-all"
          placeholder="Ex: Conditions Générales d'Utilisation" />
      </div>

      <!-- Sections -->
      <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div class="flex justify-between items-center mb-4">
          <h3 class="font-bold text-gray-800">Sections</h3>
          <button type="button" @click="addSection" 
            class="btn bg-primary-50 text-primary-600 hover:bg-primary-100 text-sm flex items-center">
            <IconPlus class="w-4 h-4 mr-1" />
            Ajouter une section
          </button>
        </div>

        <div v-for="(section, index) in form.sections" :key="index" 
          class="p-4 bg-gray-50 rounded-lg mb-4 last:mb-0 relative group">
          <button type="button" @click="removeSection(index)"
            class="absolute top-2 right-2 p-1 text-gray-400 hover:text-red-600 opacity-0 group-hover:opacity-100 transition-opacity">
            <IconTrash class="w-4 h-4" />
          </button>
          
          <div class="mb-3">
            <label class="block text-xs font-medium text-gray-500 mb-1">Titre de la section</label>
            <input v-model="section.title" type="text" 
              class="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none text-sm"
              placeholder="Ex: 1. Objet" />
          </div>
          
          <div>
            <label class="block text-xs font-medium text-gray-500 mb-1">Contenu</label>
            <textarea v-model="section.content" rows="3"
              class="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none text-sm resize-none"
              placeholder="Contenu de cette section..."></textarea>
          </div>
        </div>

        <p v-if="!form.sections?.length" class="text-center text-gray-400 py-4 text-sm">
          Aucune section. Cliquez sur "Ajouter une section" pour commencer.
        </p>
      </div>

      <!-- Save Button -->
      <div class="flex justify-end">
        <button type="submit" :disabled="saving"
          class="btn bg-primary-600 text-white hover:bg-primary-700 px-8 py-3 rounded-xl font-bold shadow-lg flex items-center">
          <IconLoader2 v-if="saving" class="w-5 h-5 animate-spin mr-2" />
          <IconDeviceFloppy v-else class="w-5 h-5 mr-2" />
          Enregistrer les modifications
        </button>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { IconExternalLink, IconPlus, IconTrash, IconDeviceFloppy, IconLoader2 } from '@tabler/icons-vue'

const { data } = await useFetch<any>('/api/terms')

const form = ref({
  title: '',
  sections: [] as { title: string; content: string }[]
})

const saving = ref(false)

// Initialize form with fetched data
watchEffect(() => {
  if (data.value) {
    form.value = {
      title: data.value.title || '',
      sections: data.value.sections || []
    }
  }
})

const addSection = () => {
  form.value.sections.push({ title: '', content: '' })
}

const removeSection = (index: number) => {
  form.value.sections.splice(index, 1)
}

const saveChanges = async () => {
  saving.value = true
  try {
    await $fetch('/api/terms', {
      method: 'POST',
      body: form.value
    })
    alert('Modifications enregistrées avec succès !')
  } catch (error) {
    alert('Erreur lors de l\'enregistrement')
  } finally {
    saving.value = false
  }
}

definePageMeta({
  layout: 'admin',
  middleware: 'auth'
})
</script>
