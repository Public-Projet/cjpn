<template>
  <article class="card group">
    <NuxtLink :to="`/news/${article.slug}`" class="block">
      <!-- Image -->
      <div class="relative h-48 overflow-hidden">
        <div class="absolute inset-0 bg-gradient-to-br from-primary-500/20 to-secondary-500/20"></div>
        <img v-if="article.image" :src="article.image" :alt="article.title"
          class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" loading="lazy" />
        <div v-else
          class="w-full h-full bg-gradient-to-br from-primary-100 to-secondary-100 flex items-center justify-center">
          <IconPhoto class="w-16 h-16 text-primary-300" />
        </div>
      </div>

      <!-- Content -->
      <div class="p-5">
        <!-- Date -->
        <div class="flex items-center text-sm text-gray-500 mb-2">
          <IconCalendar class="w-4 h-4 mr-1.5" />
          <time :datetime="article.date">{{ formatDate(article.date) }}</time>
        </div>

        <!-- Title -->
        <h3
          class="font-heading font-bold text-lg text-gray-900 mb-2 group-hover:text-primary-500 transition-colors line-clamp-2">
          {{ article.title }}
        </h3>

        <!-- Excerpt -->
        <p class="text-gray-600 text-sm line-clamp-3">
          {{ article.excerpt }}
        </p>

        <!-- Read more -->
        <div
          class="mt-4 flex items-center text-primary-500 font-medium text-sm group-hover:text-primary-700 transition-colors">
          <span>Lire la suite</span>
          <IconArrowRight class="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" />
        </div>
      </div>
    </NuxtLink>
  </article>
</template>

<script setup lang="ts">
import { IconPhoto, IconCalendar, IconArrowRight } from '@tabler/icons-vue'

interface Article {
  slug: string
  title: string
  date: string
  excerpt: string
  image?: string
}

defineProps<{
  article: Article
}>()

// Format date to French locale
const formatDate = (dateString: string) => {
  const date = new Date(dateString)
  return date.toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  })
}
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.line-clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
