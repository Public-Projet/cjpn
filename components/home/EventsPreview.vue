<template>
  <section class="py-16 md:py-24 bg-gray-50">
    <div class="container-custom">
      <!-- Section Header -->
      <div class="text-center mb-12">
        <h2 class="section-title">Événements à venir</h2>
        <p class="section-subtitle">
          Participez à nos prochaines actions et rejoignez le mouvement
        </p>
      </div>

      <!-- Events Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <CardsEventCard v-for="event in upcomingEvents" :key="event.id" :event="event" />
      </div>

      <!-- View All Link -->
      <div class="text-center mt-10">
        <NuxtLink to="/events" class="btn-primary">
          Voir tous les événements
          <IconArrowRight class="w-5 h-5 ml-2" />
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import eventsData from '~/data/events.json'
import { IconArrowRight } from '@tabler/icons-vue'

// Get upcoming events (future dates)
const upcomingEvents = computed(() => {
  const today = new Date()
  return [...eventsData]
    .filter(event => new Date(event.date) >= today)
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .slice(0, 3)
})
</script>
