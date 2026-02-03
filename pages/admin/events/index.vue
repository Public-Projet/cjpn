<template>
  <div class="min-h-screen bg-gray-50 py-8">
    <div class="container-custom">
      <!-- Header -->
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 class="text-2xl md:text-3xl font-heading font-bold text-gray-900">
            Gestion des Événements
          </h1>
          <p class="text-gray-500 mt-1">
            Gérez le calendrier et les activités
          </p>
        </div>
        <button @click="openAddModal"
          class="inline-flex items-center justify-center px-4 py-2 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-colors">
          <IconPlus class="w-5 h-5 mr-2" />
          Nouvel Événement
        </button>
      </div>

      <!-- Stats -->
      <div
        class="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mb-6 flex items-center gap-4 text-sm text-gray-600">
        <span class="font-bold text-gray-900">{{ eventsList?.length || 0 }}</span> événements total
        <span class="text-gray-300">|</span>
        <span>À venir: <b>{{ upcomingCount }}</b></span>
      </div>

      <!-- List -->
      <div class="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div class="overflow-x-auto">
          <table class="min-w-full divide-y divide-gray-200">
            <thead class="bg-gray-50">
              <tr>
                <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Événement
                </th>
                <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date
                </th>
                <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Lieu
                </th>
                <th scope="col" class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody class="bg-white divide-y divide-gray-200">
              <tr v-for="event in eventsList" :key="event.id" class="hover:bg-gray-50 transition-colors">
                <td class="px-6 py-4 whitespace-nowrap">
                  <div class="flex items-center">
                    <div class="h-10 w-10 flex-shrink-0">
                      <img class="h-10 w-10 rounded-lg object-cover bg-gray-100"
                        :src="event.image || '/images/placeholder.jpg'" :alt="event.title" />
                    </div>
                    <div class="ml-4">
                      <div class="text-sm font-medium text-gray-900 truncate max-w-xs">{{ event.title }}</div>
                      <div class="text-xs text-gray-500">{{ event.category }}</div>
                    </div>
                  </div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <div class="text-sm text-gray-900">{{ formatDate(event.date) }}</div>
                  <div class="text-xs text-gray-500">{{ event.time }}</div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500 truncate max-w-xs">
                  {{ event.location }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <div class="flex items-center justify-end gap-2">
                    <NuxtLink :to="`/admin/events/${event.id}`"
                      class="text-gray-400 hover:text-primary-600 transition-colors" title="Voir">
                      <IconEye class="w-5 h-5" />
                    </NuxtLink>
                    <button @click="openEditModal(event)" class="text-gray-400 hover:text-blue-600 transition-colors"
                      title="Modifier">
                      <IconEdit class="w-5 h-5" />
                    </button>
                    <button @click="deleteEvent(event.id)" class="text-gray-400 hover:text-red-600 transition-colors"
                      title="Supprimer">
                      <IconTrash class="w-5 h-5" />
                    </button>
                  </div>
                </td>
              </tr>
              <tr v-if="!eventsList || eventsList.length === 0">
                <td colspan="4" class="px-6 py-12 text-center text-gray-500">
                  Aucun événement.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- Modal -->
    <ModalEvent v-model="showModal" :event="selectedEvent" @save="handleSave" />
    <CommonConfirmModal v-model="showConfirmModal" title="Supprimer l'événement"
      message="Êtes-vous sûr de vouloir supprimer cet événement ? Cette action est irréversible."
      confirm-text="Supprimer" @confirm="confirmDelete" />
  </div>
</template>

<script setup lang="ts">
import { IconPlus, IconEdit, IconTrash, IconEye } from '@tabler/icons-vue'
import { formatDate } from '~/utils/date'

definePageMeta({
  layout: 'admin',
  middleware: 'auth'
})

useHead({
  title: 'Administration des Événements'
})

// Fetch events
const { data: eventsList, refresh } = await useFetch('/api/events')
const toast = useToast()

const upcomingCount = computed(() => {
  if (!eventsList.value) return 0
  const today = new Date().toISOString().split('T')[0]
  return (eventsList.value as any[]).filter(e => e.date >= today).length
})

const showModal = ref(false)
const selectedEvent = ref<any>(null)

const openAddModal = () => {
  selectedEvent.value = null
  showModal.value = true
}

const openEditModal = (event: any) => {
  selectedEvent.value = event
  showModal.value = true
}

const showConfirmModal = ref(false)
const eventToDelete = ref<number | null>(null)

const deleteEvent = (id: number) => {
  eventToDelete.value = id
  showConfirmModal.value = true
}

const confirmDelete = async () => {
  if (!eventToDelete.value) return

  try {
    await $fetch(`/api/events/${eventToDelete.value}`, { method: 'DELETE' })
    toast.success('Événement supprimé avec succès')
    await refresh()
  } catch (e) {
    toast.error('Erreur lors de la suppression')
  } finally {
    eventToDelete.value = null
  }
}

const handleSave = async (eventData: any) => {
  try {
    if (selectedEvent.value) {
      // Update
      await $fetch(`/api/events/${selectedEvent.value.id}`, {
        method: 'PUT',
        body: eventData
      })
    } else {
      // Create
      await $fetch('/api/events', {
        method: 'POST',
        body: eventData
      })
    }
    toast.success(selectedEvent.value ? 'Événement mis à jour' : 'Événement créé')
    await refresh()
  } catch (e: any) {
    toast.error(e.statusMessage || 'Une erreur est survenue')
  }
}
</script>
