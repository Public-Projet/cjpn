<template>
  <div>
    <!-- Hero Section -->
    <section class="bg-gradient-to-br from-primary-500 to-primary-700 py-20 md:py-28">
      <div class="container-custom">
        <div class="max-w-3xl">
          <h1 class="text-4xl md:text-5xl font-heading font-bold text-white mb-6">
            Actualités
          </h1>
          <p class="text-xl text-white/80">
            Suivez nos dernières actions, projets et initiatives pour le développement
            de la jeunesse de Porto-Novo.
          </p>
        </div>
      </div>
    </section>

    <!-- News List -->
    <section class="py-16 md:py-24 bg-gray-50">
      <div class="container-custom">
        <!-- Filter/Search (optional for future) -->
        <div class="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <p class="text-gray-600">
            <span class="font-bold text-gray-900">{{ news.length }}</span> articles
          </p>
        </div>

        <!-- Articles Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <CardsArticleCard v-for="article in paginatedNews" :key="article.slug" :article="article" />
        </div>

        <!-- Pagination -->
        <div v-if="totalPages > 1" class="mt-12 flex items-center justify-center space-x-2">
          <button @click="currentPage = Math.max(1, currentPage - 1)" :disabled="currentPage === 1"
            class="p-2 rounded-lg border border-gray-300 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors">
            <IconChevronLeft class="w-5 h-5" />
          </button>

          <button v-for="page in totalPages" :key="page" @click="currentPage = page"
            class="w-10 h-10 rounded-lg font-medium transition-colors" :class="currentPage === page
              ? 'bg-primary-500 text-white'
              : 'border border-gray-300 hover:bg-gray-100 text-gray-700'">
            {{ page }}
          </button>

          <button @click="currentPage = Math.min(totalPages, currentPage + 1)" :disabled="currentPage === totalPages"
            class="p-2 rounded-lg border border-gray-300 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors">
            <IconChevronRight class="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { IconChevronLeft, IconChevronRight } from '@tabler/icons-vue'

useHead({
  title: 'Actualités - CJPN',
  meta: [
    {
      name: 'description',
      content: 'Découvrez les dernières actualités du Creuset des Jeunes de Porto-Novo : actions communautaires, événements culturels et initiatives de développement.'
    }
  ]
})

// Fetch news from API
const { data: newsData } = await useFetch('/api/news')

// Sort news by date (newest first)
const news = computed(() => {
  if (!newsData.value) return []
  return [...newsData.value].sort((a: any, b: any) =>
    new Date(b.date).getTime() - new Date(a.date).getTime()
  )
})

// Pagination
const currentPage = ref(1)
const perPage = 6

const totalPages = computed(() => Math.ceil(news.value.length / perPage))

const paginatedNews = computed(() => {
  const start = (currentPage.value - 1) * perPage
  return news.value.slice(start, start + perPage)
})

// Reset to page 1 when navigating
watch(() => useRoute().path, () => {
  currentPage.value = 1
})
</script>
