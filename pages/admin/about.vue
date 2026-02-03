<template>
  <div>
    <header class="mb-8 flex justify-between items-center">
      <div>
        <h2 class="text-2xl font-bold text-gray-800">Gestion À propos</h2>
        <p class="text-gray-500 text-sm mt-1">Gérez les membres de l'équipe et la chronologie de l'association.</p>
      </div>
      <div class="flex space-x-3">
        <button @click="saveAll" :disabled="saving"
          class="btn bg-primary-600 text-white hover:bg-primary-700 flex items-center shadow-sm disabled:opacity-50">
          <IconDeviceFloppy v-if="!saving" class="w-4 h-4 mr-2" />
          <IconLoader2 v-else class="w-4 h-4 mr-2 animate-spin" />
          Tout enregistrer
        </button>
      </div>
    </header>

    <!-- Tabs -->
    <div class="flex space-x-1 bg-gray-200 p-1 rounded-xl mb-8 w-fit">
      <button @click="activeTab = 'team'" class="px-6 py-2 rounded-lg text-sm font-medium transition-all"
        :class="activeTab === 'team' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600 hover:text-gray-900'">
        L'Équipe
      </button>
      <button @click="activeTab = 'history'" class="px-6 py-2 rounded-lg text-sm font-medium transition-all"
        :class="activeTab === 'history' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600 hover:text-gray-900'">
        L'Histoire
      </button>
    </div>

    <!-- Team Content -->
    <div v-show="activeTab === 'team'" class="space-y-6">
      <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div class="flex justify-between items-center mb-6">
          <h3 class="text-lg font-bold text-gray-800">Membres de l'équipe</h3>
          <button @click="addMember" class="btn btn-sm bg-secondary-500 text-gray-900 hover:bg-secondary-600">
            <IconPlus class="w-4 h-4 mr-1" /> Ajouter un membre
          </button>
        </div>

        <div class="space-y-4">
          <div v-for="(member, index) in editedTeam" :key="index"
            class="p-4 border border-gray-100 rounded-xl bg-gray-50/50">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label class="block text-xs font-bold text-gray-500 uppercase mb-1">Nom Complet</label>
                <input v-model="member.name" type="text"
                  class="w-full px-3 py-2 border rounded-lg focus:ring-primary-500 outline-none" />
              </div>
              <div>
                <label class="block text-xs font-bold text-gray-500 uppercase mb-1">Rôle / Poste</label>
                <input v-model="member.role" type="text"
                  class="w-full px-3 py-2 border rounded-lg focus:ring-primary-500 outline-none" />
              </div>
            </div>
            <div>
              <label class="block text-xs font-bold text-gray-500 uppercase mb-1">Bio (courte)</label>
              <textarea v-model="member.bio" rows="2"
                class="w-full px-3 py-2 border rounded-lg focus:ring-primary-500 outline-none resize-none"></textarea>
            </div>
            <div class="flex justify-end mt-4">
              <button @click="removeMember(index)" class="text-red-500 hover:text-red-700 text-sm flex items-center">
                <IconTrash class="w-4 h-4 mr-1" /> Supprimer
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- History Content -->
    <div v-show="activeTab === 'history'" class="space-y-6">
      <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div class="flex justify-between items-center mb-6">
          <h3 class="text-lg font-bold text-gray-800">Chronologie (Timeline)</h3>
          <button @click="addHistoryEvent" class="btn btn-sm bg-secondary-500 text-gray-900 hover:bg-secondary-600">
            <IconPlus class="w-4 h-4 mr-1" /> Ajouter un évènement
          </button>
        </div>

        <div class="space-y-4">
          <div v-for="(event, index) in editedHistory" :key="index"
            class="p-4 border border-gray-100 rounded-xl bg-gray-50/50">
            <div class="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
              <div class="md:col-span-1">
                <label class="block text-xs font-bold text-gray-500 uppercase mb-1">Année</label>
                <input v-model="event.year" type="text"
                  class="w-full px-3 py-2 border rounded-lg focus:ring-primary-500 outline-none" />
              </div>
              <div class="md:col-span-3">
                <label class="block text-xs font-bold text-gray-500 uppercase mb-1">Titre de l'évènement</label>
                <input v-model="event.title" type="text"
                  class="w-full px-3 py-2 border rounded-lg focus:ring-primary-500 outline-none" />
              </div>
            </div>
            <div>
              <label class="block text-xs font-bold text-gray-500 uppercase mb-1">Description</label>
              <textarea v-model="event.description" rows="2"
                class="w-full px-3 py-2 border rounded-lg focus:ring-primary-500 outline-none resize-none"></textarea>
            </div>
            <div class="flex justify-end mt-4">
              <button @click="removeHistoryEvent(index)"
                class="text-red-500 hover:text-red-700 text-sm flex items-center">
                <IconTrash class="w-4 h-4 mr-1" /> Supprimer
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import {
  IconDeviceFloppy, IconPlus, IconTrash, IconLoader2
} from '@tabler/icons-vue'

const { data: team, refresh: refreshTeam } = await useFetch<any[]>('/api/about/team')
const { data: history, refresh: refreshHistory } = await useFetch<any[]>('/api/about/history')

const activeTab = ref('team')
const saving = ref(false)

const editedTeam = ref<any[]>([])
const editedHistory = ref<any[]>([])

// Initialize edited data
watch([team, history], () => {
  if (team.value) editedTeam.value = JSON.parse(JSON.stringify(team.value))
  if (history.value) editedHistory.value = JSON.parse(JSON.stringify(history.value))
}, { immediate: true })

const addMember = () => {
  editedTeam.value.push({
    name: 'Nouveau Membre',
    role: 'Poste',
    bio: 'Description...',
    image: '/images/team/default.jpg'
  })
}

const removeMember = (index: number) => {
  editedTeam.value.splice(index, 1)
}

const addHistoryEvent = () => {
  editedHistory.value.push({
    year: new Date().getFullYear().toString(),
    title: 'Nouvel Évènement',
    description: 'Description...'
  })
}

const removeHistoryEvent = (index: number) => {
  editedHistory.value.splice(index, 1)
}

const saveAll = async () => {
  saving.value = true
  try {
    await Promise.all([
      $fetch('/api/about/team', { method: 'POST', body: editedTeam.value }),
      $fetch('/api/about/history', { method: 'POST', body: editedHistory.value })
    ])
    await Promise.all([refreshTeam(), refreshHistory()])
    alert('Toutes les modifications ont été enregistrées')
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
