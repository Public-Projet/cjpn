<template>
  <div>
    <!-- Hero Section -->
    <section class="bg-gradient-to-br from-accent-500 to-accent-700 py-20 md:py-28">
      <div class="container-custom">
        <div class="max-w-3xl">
          <h1 class="text-4xl md:text-5xl font-heading font-bold text-white mb-6">
            Événements
          </h1>
          <p class="text-xl text-white/80">
            Participez à nos prochaines actions et rejoignez le mouvement CJPN
            pour construire ensemble l'avenir de Porto-Novo.
          </p>
        </div>
      </div>
    </section>

    <!-- Events List -->
    <section class="py-16 md:py-24 bg-gray-50">
      <div class="container-custom">
        <!-- Filter by category -->
        <div class="mb-8 flex flex-wrap gap-2">
          <button @click="selectedCategory = null" class="px-4 py-2 rounded-full text-sm font-medium transition-colors"
            :class="selectedCategory === null
              ? 'bg-primary-500 text-white'
              : 'bg-white text-gray-700 hover:bg-gray-100'">
            Tous
          </button>
          <button v-for="category in categories" :key="category" @click="selectedCategory = category"
            class="px-4 py-2 rounded-full text-sm font-medium transition-colors" :class="selectedCategory === category
              ? 'bg-primary-500 text-white'
              : 'bg-white text-gray-700 hover:bg-gray-100'">
            {{ category }}
          </button>
        </div>

        <!-- Tabs: Upcoming / Past -->
        <div class="mb-8 flex border-b border-gray-200">
          <button @click="showUpcoming = true" class="px-6 py-3 font-medium text-sm border-b-2 transition-colors"
            :class="showUpcoming
              ? 'border-primary-500 text-primary-500'
              : 'border-transparent text-gray-500 hover:text-gray-700'">
            À venir ({{ upcomingEvents.length }})
          </button>
          <button @click="showUpcoming = false" class="px-6 py-3 font-medium text-sm border-b-2 transition-colors"
            :class="!showUpcoming
              ? 'border-primary-500 text-primary-500'
              : 'border-transparent text-gray-500 hover:text-gray-700'">
            Passés ({{ pastEvents.length }})
          </button>
        </div>

        <!-- Events Grid -->
        <div v-if="displayedEvents.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <CardsEventCard v-for="event in displayedEvents" :key="event.id" :event="event" />
        </div>

        <!-- Empty State -->
        <div v-else class="text-center py-16">
          <IconCalendarEvent class="w-16 h-16 mx-auto text-gray-300 mb-4" />
          <h3 class="text-lg font-heading font-bold text-gray-900 mb-2">
            Aucun événement trouvé
          </h3>
          <p class="text-gray-600">
            {{ showUpcoming ? 'Aucun événement à venir pour le moment.' : 'Aucun événement passé dans cette catégorie.'
            }}
          </p>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { IconCalendarEvent } from '@tabler/icons-vue'

useHead({
  title: 'Événements - CJPN',
  meta: [
    {
      name: 'description',
      content: 'Découvrez les événements à venir du Creuset des Jeunes de Porto-Novo. Participez à nos actions communautaires, culturelles et environnementales.'
    }
  ]
})

const showUpcoming = ref(true)
const selectedCategory = ref<string | null>(null)

// Fetch events from API
const { data: eventsData } = await useFetch('/api/events')

// Get unique categories
const categories = computed(() => {
  if (!eventsData.value) return []
  const cats = (eventsData.value as any[]).map(e => e.category).filter(Boolean)
  return [...new Set(cats)]
})

// Filter events
const today = new Date()
today.setHours(0, 0, 0, 0)

const upcomingEvents = computed(() => {
  if (!eventsData.value) return []
  let events = (eventsData.value as any[]).filter(e => new Date(e.date) >= today)
  if (selectedCategory.value) {
    events = events.filter(e => e.category === selectedCategory.value)
  }
  return events.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
})

const pastEvents = computed(() => {
  if (!eventsData.value) return []
  let events = (eventsData.value as any[]).filter(e => new Date(e.date) < today)
  if (selectedCategory.value) {
    events = events.filter(e => e.category === selectedCategory.value)
  }
  return events.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
})

const displayedEvents = computed(() => {
  return showUpcoming.value ? upcomingEvents.value : pastEvents.value
})
</script>
