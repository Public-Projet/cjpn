<template>
  <div>
    <!-- Actions Bar -->
    <div class="bg-white border-b border-gray-200 py-3 px-4 shadow-sm">
      <div class="container-custom flex justify-end gap-3">
        <button @click="openEditModal"
          class="inline-flex items-center px-4 py-2 border border-blue-600 rounded-lg shadow-sm text-sm font-medium text-blue-600 bg-white hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors">
          <IconEdit class="w-5 h-5 mr-2" />
          Modifier
        </button>
        <button @click="deleteEvent"
          class="inline-flex items-center px-4 py-2 border border-red-600 rounded-lg shadow-sm text-sm font-medium text-red-600 bg-white hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-colors">
          <IconTrash class="w-5 h-5 mr-2" />
          Supprimer
        </button>
      </div>
    </div>

    <div v-if="event">
      <!-- Hero Image -->
      <section class="relative h-64 md:h-96 overflow-hidden">
        <div class="absolute inset-0 bg-gradient-to-br from-accent-500/80 to-accent-800/80 z-10"></div>
        <div v-if="event.image" class="absolute inset-0">
          <img :src="event.image" :alt="event.title" class="w-full h-full object-cover" />
        </div>
        <div v-else class="absolute inset-0 bg-gradient-to-br from-accent-500 to-accent-700"></div>

        <div class="absolute inset-0 z-20 flex items-end">
          <div class="container-custom pb-8">
            <div v-if="event.category" class="mb-3">
              <span class="px-3 py-1 bg-secondary-500 text-gray-900 text-sm font-bold rounded-full">
                {{ event.category }}
              </span>
            </div>

            <h1 class="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-white max-w-4xl">
              {{ event.title }}
            </h1>
          </div>
        </div>
      </section>

      <!-- Event Content -->
      <article class="py-12 md:py-16">
        <div class="container-custom">
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <!-- Main Content -->
            <div class="lg:col-span-2">
              <h2 class="text-2xl font-heading font-bold text-gray-900 mb-6">
                À propos de cet événement
              </h2>
              <div class="prose prose-lg max-w-none">
                <p class="text-gray-700 whitespace-pre-wrap">{{ event.description }}</p>
              </div>
            </div>

            <!-- Sidebar -->
            <div class="lg:col-span-1">
              <div class="sticky top-24 bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
                <h3 class="font-heading font-bold text-gray-900 mb-6">
                  Détails de l'événement
                </h3>

                <!-- Date -->
                <div class="flex items-start mb-4">
                  <div class="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <IconCalendar class="w-5 h-5 text-primary-500" />
                  </div>
                  <div class="ml-3">
                    <p class="text-sm text-gray-500">Date</p>
                    <p class="font-bold text-gray-900">{{ formatDate(event.date) }}</p>
                  </div>
                </div>

                <!-- Time -->
                <div v-if="event.time" class="flex items-start mb-4">
                  <div class="w-10 h-10 bg-secondary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <IconClock class="w-5 h-5 text-secondary-600" />
                  </div>
                  <div class="ml-3">
                    <p class="text-sm text-gray-500">Heure</p>
                    <p class="font-bold text-gray-900">{{ event.time }}</p>
                  </div>
                </div>

                <!-- Location -->
                <div class="flex items-start mb-6">
                  <div class="w-10 h-10 bg-accent-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <IconMapPin class="w-5 h-5 text-accent-500" />
                  </div>
                  <div class="ml-3">
                    <p class="text-sm text-gray-500">Lieu</p>
                    <p class="font-bold text-gray-900">{{ event.location }}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </article>
    </div>

    <div v-else class="py-24 text-center">
      <h2 class="text-2xl font-bold text-gray-900">Événement non trouvé</h2>
      <NuxtLink to="/admin/events" class="text-primary-600 hover:underline mt-4 inline-block">Retour à la liste
      </NuxtLink>
    </div>

    <!-- Modals -->
    <ModalEvent v-model="showEditModal" :event="event" @save="handleSave" />
    <CommonConfirmModal v-model="showConfirmModal" title="Supprimer l'événement"
      message="Êtes-vous sûr de vouloir supprimer cet événement ? Cette action est irréversible."
      confirm-text="Supprimer" @confirm="confirmDelete" />
  </div>
</template>

<script setup lang="ts">
import { IconCalendar, IconClock, IconMapPin, IconEdit, IconTrash } from '@tabler/icons-vue'
import { formatDate } from '~/utils/date'

definePageMeta({
  layout: 'admin',
  middleware: 'auth'
})

const route = useRoute()
const router = useRouter()
const id = parseInt(route.params.id as string)
const toast = useToast()

// Fetch event
const { data: event, refresh } = await useFetch(`/api/events/${id}`)

useHead({
  title: computed(() => (event.value?.title ? `Aperçu: ${event.value.title}` : 'Aperçu Événement') + ' - Admin'),
})

// Edit & Delete Logic
const showEditModal = ref(false)
const showConfirmModal = ref(false)

const openEditModal = () => {
  showEditModal.value = true
}

const deleteEvent = () => {
  showConfirmModal.value = true
}

const confirmDelete = async () => {
  try {
    await $fetch(`/api/events/${id}`, { method: 'DELETE' })
    toast.success('Événement supprimé avec succès')
    router.push('/admin/events')
  } catch (e) {
    toast.error('Erreur lors de la suppression')
  }
}

const handleSave = async (eventData: any) => {
  try {
    await $fetch(`/api/events/${id}`, {
      method: 'PUT',
      body: eventData
    })
    toast.success('Événement mis à jour')
    await refresh()
  } catch (e: any) {
    toast.error(e.statusMessage || 'Une erreur est survenue')
  }
}
</script>
