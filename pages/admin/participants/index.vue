<template>
  <div class="min-h-screen bg-gray-50 py-8">
    <div class="container-custom">
      <!-- Header -->
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 class="text-2xl md:text-3xl font-heading font-bold text-gray-900">
            Gestion des Participants
          </h1>
          <p class="text-gray-500 mt-1">
            Consultez la liste des inscrits aux événements
          </p>
        </div>
        <div class="flex items-center gap-2">
          <button @click="refresh()" class="p-2 text-gray-400 hover:text-primary-600 transition-colors"
            title="Actualiser">
            <IconRefresh class="w-5 h-5" />
          </button>
        </div>
      </div>

      <!-- Filters -->
      <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mb-6 flex flex-col md:flex-row gap-4">
        <!-- Search -->
        <div class="flex-1 relative">
          <IconSearch class="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input v-model="searchQuery" type="text" placeholder="Rechercher par nom ou email..."
            class="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors" />
        </div>

        <!-- Event Filter -->
        <div class="w-full md:w-64">
          <select v-model="selectedEventId"
            class="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors">
            <option value="">Tous les événements</option>
            <option v-for="event in events" :key="event.id" :value="event.id">
              {{ event.title }}
            </option>
          </select>
        </div>
      </div>

      <!-- List -->
      <div class="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div class="overflow-x-auto">
          <table class="min-w-full divide-y divide-gray-200">
            <thead class="bg-gray-50">
              <tr>
                <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Participant
                </th>
                <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Contact
                </th>
                <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Événement
                </th>
                <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date d'inscription
                </th>
              </tr>
            </thead>
            <tbody class="bg-white divide-y divide-gray-200">
              <tr v-for="participation in filteredParticipations" :key="participation.id"
                class="hover:bg-gray-50 transition-colors">
                <td class="px-6 py-4 whitespace-nowrap">
                  <div class="flex items-center">
                    <div
                      class="h-10 w-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-bold shrink-0">
                      {{ participation.name.charAt(0).toUpperCase() }}
                    </div>
                    <div class="ml-4">
                      <div class="text-sm font-medium text-gray-900">{{ participation.name }}</div>
                    </div>
                  </div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <div class="text-sm text-gray-900 flex items-center gap-1">
                    <IconMail class="w-4 h-4 text-gray-400" />
                    {{ participation.email }}
                  </div>
                  <div class="text-sm text-gray-500 flex items-center gap-1 mt-1">
                    <IconPhone class="w-4 h-4 text-gray-400" />
                    {{ participation.phone }}
                  </div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <NuxtLink :to="`/admin/events/${participation.eventId}`"
                    class="text-sm text-primary-600 font-semibold hover:text-primary-700 hover:underline transition-colors">
                    {{ participation.eventTitle }}
                  </NuxtLink>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {{ new Date(participation.createdAt).toLocaleDateString('fr-FR', {
                    day: 'numeric', month: 'short',
                    year: 'numeric', hour: '2-digit', minute: '2-digit'
                  }) }}
                </td>
              </tr>
              <tr v-if="filteredParticipations.length === 0">
                <td colspan="4" class="px-6 py-12 text-center text-gray-500">
                  <div class="flex flex-col items-center">
                    <IconUsers class="w-12 h-12 text-gray-300 mb-2" />
                    <p>Aucun participant trouvé.</p>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { IconSearch, IconRefresh, IconMail, IconPhone, IconUsers } from '@tabler/icons-vue'

definePageMeta({
  layout: 'admin',
  middleware: 'auth'
})

useHead({
  title: 'Administration Participants'
})

// State
const searchQuery = ref('')
const selectedEventId = ref('')

// Fetch Data
const { data: participations, refresh } = await useFetch('/api/participations')
const { data: events } = await useFetch('/api/events')

// Computed Filter
const filteredParticipations = computed(() => {
  if (!participations.value) return []

  return (participations.value as any[]).filter(p => {
    // Filter by Event
    if (selectedEventId.value && p.eventId !== Number(selectedEventId.value)) {
      return false
    }

    // Filter by Search
    if (searchQuery.value) {
      const query = searchQuery.value.toLowerCase()
      return (
        p.name.toLowerCase().includes(query) ||
        p.email.toLowerCase().includes(query) ||
        p.phone.includes(query)
      )
    }

    return true
  })
})
</script>
