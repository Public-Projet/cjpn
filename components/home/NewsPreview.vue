<template>
  <section class="py-16 md:py-24 bg-white">
    <div class="container-custom">
      <!-- Section Header -->
      <div class="text-center mb-12">
        <h2 class="section-title">Dernières Actualités</h2>
        <p class="section-subtitle">
          Restez informés des dernières actions et initiatives du CJPN
        </p>
      </div>

      <!-- Articles Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <CardsArticleCard v-for="article in latestNews" :key="article.slug" :article="article" />
      </div>

      <!-- View All Link -->
      <div class="text-center mt-10">
        <NuxtLink to="/news" class="btn-outline">
          Voir toutes les actualités
          <IconArrowRight class="w-5 h-5 ml-2" />
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import newsData from '~/data/news.json'
import { IconArrowRight } from '@tabler/icons-vue'

// Get latest 3 news articles
const latestNews = computed(() => {
  return [...newsData]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 3)
})
</script>
