<template>
  <div>
    <!-- Event -->
    <template v-if="event">
      <!-- Hero Image -->
      <section class="relative h-64 md:h-96 overflow-hidden">
        <div class="absolute inset-0 bg-gradient-to-br from-accent-500/80 to-accent-800/80 z-10"></div>
        <div v-if="event.image" class="absolute inset-0">
          <img :src="event.image" :alt="event.title" class="w-full h-full object-cover" />
        </div>
        <div v-else class="absolute inset-0 bg-gradient-to-br from-accent-500 to-accent-700"></div>

        <!-- Content overlay -->
        <div class="absolute inset-0 z-20 flex items-end">
          <div class="container-custom pb-8">
            <!-- Back link -->
            <NuxtLink to="/events"
              class="inline-flex items-center text-white/80 hover:text-white mb-4 transition-colors">
              <IconArrowLeft class="w-5 h-5 mr-2" />
              Retour aux événements
            </NuxtLink>

            <!-- Category -->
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
                <p class="text-gray-700">{{ event.description }}</p>
              </div>

              <!-- Additional Info (placeholder) -->
              <div class="mt-8 p-6 bg-primary-50 rounded-2xl">
                <h3 class="font-heading font-bold text-primary-800 mb-3">
                  Informations importantes
                </h3>
                <ul class="space-y-2 text-primary-700">
                  <li class="flex items-start">
                    <IconCheck class="w-5 h-5 mr-2 mt-0.5 flex-shrink-0" />
                    Participation gratuite et ouverte à tous
                  </li>
                  <li class="flex items-start">
                    <IconCheck class="w-5 h-5 mr-2 mt-0.5 flex-shrink-0" />
                    Venir avec de la bonne humeur !
                  </li>
                  <li class="flex items-start">
                    <IconCheck class="w-5 h-5 mr-2 mt-0.5 flex-shrink-0" />
                    Partagez l'événement avec vos amis
                  </li>
                </ul>
              </div>
            </div>

            <!-- Sidebar -->
            <div class="lg:col-span-1">
              <div class="sticky top-24 bg-white rounded-2xl shadow-lg p-6">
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

                <!-- CTA -->
                <button @click="handleParticipate" class="w-full btn-primary"
                  :class="{ 'opacity-50 cursor-not-allowed': isParticipating }">
                  <template v-if="isParticipating">
                    <IconCheck class="w-5 h-5 mr-2" />
                    Participation confirmée !
                  </template>
                  <template v-else>
                    Je participe
                    <IconUserPlus class="w-5 h-5 ml-2" />
                  </template>
                </button>

                <!-- Share -->
                <div class="mt-6 pt-6 border-t border-gray-200">
                  <p class="text-sm text-gray-500 mb-3">Partager</p>
                  <div class="flex space-x-2">
                    <a :href="`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(currentUrl)}`"
                      target="_blank" rel="noopener noreferrer"
                      class="w-9 h-9 bg-gray-100 hover:bg-primary-100 rounded-full flex items-center justify-center text-gray-600 hover:text-primary-500 transition-colors">
                      <IconBrandFacebook class="w-4 h-4" />
                    </a>
                    <a :href="`https://wa.me/?text=${encodeURIComponent(event.title + ' - ' + currentUrl)}`"
                      target="_blank" rel="noopener noreferrer"
                      class="w-9 h-9 bg-gray-100 hover:bg-primary-100 rounded-full flex items-center justify-center text-gray-600 hover:text-primary-500 transition-colors">
                      <IconBrandWhatsapp class="w-4 h-4" />
                    </a>
                    <!-- Copy Link -->
                    <button @click="copyLink"
                      class="w-9 h-9 bg-gray-100 hover:bg-primary-100 rounded-full flex items-center justify-center text-gray-600 hover:text-primary-500 transition-colors relative">
                      <IconCheck v-if="copied" class="w-4 h-4 text-green-500" />
                      <IconLink v-else class="w-4 h-4" />

                      <!-- Tooltip -->
                      <span v-if="copied"
                        class="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-[10px] px-2 py-1 rounded">
                        Copié !
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </article>

      <!-- Other Events -->
      <section class="py-12 bg-gray-50">
        <div class="container-custom">
          <h2 class="text-2xl font-heading font-bold text-gray-900 mb-8">
            Autres événements
          </h2>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
            <CardsEventCard v-for="otherEvent in otherEvents" :key="otherEvent.id" :event="otherEvent" />
          </div>
        </div>
      </section>
    </template>

    <!-- Not Found -->
    <template v-else>
      <section class="py-24 text-center">
        <div class="container-custom">
          <h1 class="text-4xl font-heading font-bold text-gray-900 mb-4">
            Événement non trouvé
          </h1>
          <p class="text-gray-600 mb-8">
            L'événement que vous recherchez n'existe pas ou a été supprimé.
          </p>
          <NuxtLink to="/events" class="btn-primary">
            Voir tous les événements
          </NuxtLink>
        </div>
      </section>
    </template>

    <!-- Participation Modal -->
    <ModalEventParticipation v-model="showParticipationModal" :event-id="event?.id" :event-title="event?.title"
      @success="handleParticipationSuccess" />
  </div>
</template>

<script setup lang="ts">
import {
  IconArrowLeft, IconCheck, IconCalendar, IconClock, IconMapPin,
  IconUserPlus, IconBrandFacebook, IconBrandWhatsapp, IconLink
} from '@tabler/icons-vue'
const route = useRoute()
const id = parseInt(route.params.id as string)

// Fetch event
const { data: event } = await useFetch(`/api/events/${id}`)

// Fetch all events for related
const { data: allEvents } = await useFetch('/api/events')

useHead({
  title: computed(() => (event.value?.title || 'Événement') + ' - CJPN'),
  meta: [
    {
      name: 'description',
      content: computed(() => event.value?.description || '')
    }
  ]
})

// Get other events (excluding current)
const otherEvents = computed(() => {
  if (!allEvents.value) return []
  return (allEvents.value as any[])
    .filter((e: any) => e.id !== id)
    .slice(0, 3)
})

// Current URL for sharing
const currentUrl = computed(() => {
  if (typeof window !== 'undefined') {
    return window.location.href
  }
  return ''
})

// Participation state (mock)
const isParticipating = ref(false)
const showParticipationModal = ref(false)
const toast = useToast()

const handleParticipate = () => {
  if (isParticipating.value) return
  showParticipationModal.value = true
}

const handleParticipationSuccess = () => {
  isParticipating.value = true
  toast.success('Votre participation a été enregistrée !')
}

// Copy link logic
const copied = ref(false)
const copyLink = async () => {
  try {
    await navigator.clipboard.writeText(currentUrl.value)
    copied.value = true
    setTimeout(() => {
      copied.value = false
    }, 2000)
  } catch (err) {
    console.error('Failed to copy: ', err)
  }
}

// Format date
const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  })
}
</script>
