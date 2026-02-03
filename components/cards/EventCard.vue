<template>
  <article class="card group">
    <NuxtLink :to="`/events/${event.id}`" class="block">
      <!-- Image -->
      <div class="relative h-44 overflow-hidden">
        <div class="absolute inset-0 bg-gradient-to-br from-accent-500/20 to-primary-500/20"></div>
        <img v-if="event.image" :src="event.image" :alt="event.title"
          class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" loading="lazy" />
        <div v-else
          class="w-full h-full bg-gradient-to-br from-accent-100 to-primary-100 flex items-center justify-center">
          <IconCalendarEvent class="w-16 h-16 text-accent-300" />
        </div>

        <!-- Category Badge -->
        <div v-if="event.category" class="absolute top-3 left-3">
          <span class="px-3 py-1 bg-secondary-500 text-gray-900 text-xs font-bold rounded-full">
            {{ event.category }}
          </span>
        </div>

        <!-- Date Badge -->
        <div class="absolute top-3 right-3 bg-white/95 backdrop-blur-sm rounded-lg p-2 text-center shadow-lg">
          <div class="text-2xl font-bold text-primary-500">{{ getDay(event.date) }}</div>
          <div class="text-xs uppercase text-gray-600 font-medium">{{ getMonth(event.date) }}</div>
        </div>
      </div>

      <!-- Content -->
      <div class="p-5">
        <!-- Title -->
        <h3
          class="font-heading font-bold text-lg text-gray-900 mb-3 group-hover:text-primary-500 transition-colors line-clamp-2">
          {{ event.title }}
        </h3>

        <!-- Info -->
        <div class="space-y-2 text-sm text-gray-600">
          <!-- Time -->
          <div v-if="event.time" class="flex items-center">
            <IconClock class="w-4 h-4 mr-2 text-primary-500" />
            <span>{{ event.time }}</span>
          </div>

          <!-- Location -->
          <div class="flex items-center">
            <IconMapPin class="w-4 h-4 mr-2 text-primary-500 flex-shrink-0" />
            <span class="line-clamp-1">{{ event.location }}</span>
          </div>
        </div>

        <!-- Description -->
        <p class="text-gray-600 text-sm mt-3 line-clamp-2">
          {{ event.description }}
        </p>

        <!-- See more -->
        <div
          class="mt-4 flex items-center text-accent-500 font-medium text-sm group-hover:text-accent-700 transition-colors">
          <span>Voir les détails</span>
          <IconArrowRight class="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" />
        </div>
      </div>
    </NuxtLink>
  </article>
</template>

<script setup lang="ts">
import { IconCalendarEvent, IconClock, IconMapPin, IconArrowRight } from '@tabler/icons-vue'

interface Event {
  id: number
  title: string
  date: string
  time?: string
  location: string
  description: string
  image?: string
  category?: string
}

defineProps<{
  event: Event
}>()

// Get day from date
const getDay = (dateString: string) => {
  return new Date(dateString).getDate()
}

// Get month abbreviation
const getMonth = (dateString: string) => {
  return new Date(dateString).toLocaleDateString('fr-FR', { month: 'short' })
}
</script>

<style scoped>
.line-clamp-1 {
  display: -webkit-box;
  -webkit-line-clamp: 1;
  line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
