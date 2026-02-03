<template>
  <div>
    <!-- Article -->
    <template v-if="article">
      <!-- Hero Image -->
      <section class="relative h-64 md:h-96 overflow-hidden">
        <div class="absolute inset-0 bg-gradient-to-br from-primary-500/80 to-primary-800/80 z-10"></div>
        <div v-if="article.image" class="absolute inset-0">
          <img :src="article.image" :alt="article.title" class="w-full h-full object-cover" />
        </div>
        <div v-else class="absolute inset-0 bg-gradient-to-br from-primary-500 to-primary-700"></div>

        <!-- Content overlay -->
        <div class="absolute inset-0 z-20 flex items-end">
          <div class="container-custom pb-8">
            <!-- Back link -->
            <NuxtLink to="/news" class="inline-flex items-center text-white/80 hover:text-white mb-4 transition-colors">
              <IconArrowLeft class="w-5 h-5 mr-2" />
              Retour aux actualités
            </NuxtLink>

            <h1 class="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-white max-w-4xl">
              {{ article.title }}
            </h1>
          </div>
        </div>
      </section>

      <!-- Article Content -->
      <article class="py-12 md:py-16">
        <div class="container-custom">
          <div class="max-w-3xl mx-auto">
            <!-- Meta -->
            <div class="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-8 pb-8 border-b border-gray-200">
              <div class="flex items-center">
                <IconCalendar class="w-5 h-5 mr-2 text-primary-500" />
                <time :datetime="article.date">{{ formatDate(article.date) }}</time>
              </div>
              <div v-if="article.author" class="flex items-center">
                <IconUser class="w-5 h-5 mr-2 text-primary-500" />
                {{ article.author }}
              </div>
            </div>

            <!-- Content -->
            <div class="prose prose-lg max-w-none">
              <p v-for="(paragraph, index) in contentParagraphs" :key="index" class="text-gray-700 mb-4">
                {{ paragraph }}
              </p>
            </div>

            <!-- Share -->
            <div class="mt-12 pt-8 border-t border-gray-200">
              <h3 class="font-heading font-bold text-gray-900 mb-4">Partager cet article</h3>
              <div class="flex space-x-3">
                <a :href="`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(currentUrl)}`"
                  target="_blank" rel="noopener noreferrer"
                  class="w-10 h-10 bg-gray-100 hover:bg-primary-100 rounded-full flex items-center justify-center text-gray-600 hover:text-primary-500 transition-colors">
                  <IconBrandFacebook class="w-5 h-5" />
                </a>
                <a :href="`https://twitter.com/intent/tweet?url=${encodeURIComponent(currentUrl)}&text=${encodeURIComponent(article.title)}`"
                  target="_blank" rel="noopener noreferrer"
                  class="w-10 h-10 bg-gray-100 hover:bg-primary-100 rounded-full flex items-center justify-center text-gray-600 hover:text-primary-500 transition-colors">
                  <IconBrandTwitter class="w-5 h-5" />
                </a>
                <a :href="`https://wa.me/?text=${encodeURIComponent(article.title + ' - ' + currentUrl)}`"
                  target="_blank" rel="noopener noreferrer"
                  class="w-10 h-10 bg-gray-100 hover:bg-primary-100 rounded-full flex items-center justify-center text-gray-600 hover:text-primary-500 transition-colors">
                  <IconBrandWhatsapp class="w-5 h-5" />
                </a>
                <!-- Copy Link -->
                <button @click="copyLink"
                  class="w-10 h-10 bg-gray-100 hover:bg-primary-100 rounded-full flex items-center justify-center text-gray-600 hover:text-primary-500 transition-colors relative"
                  title="Copier le lien">
                  <IconCheck v-if="copied" class="w-5 h-5 text-green-500" />
                  <IconLink v-else class="w-5 h-5" />

                  <!-- Tooltip -->
                  <span v-if="copied"
                    class="absolute -top-10 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded shadow-lg">
                    Copié !
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </article>

      <!-- Related Articles -->
      <section class="py-12 bg-gray-50">
        <div class="container-custom">
          <h2 class="text-2xl font-heading font-bold text-gray-900 mb-8">
            Articles similaires
          </h2>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
            <CardsArticleCard v-for="relatedArticle in relatedArticles" :key="relatedArticle.slug"
              :article="relatedArticle" />
          </div>
        </div>
      </section>
    </template>

    <!-- Not Found -->
    <template v-else>
      <section class="py-24 text-center">
        <div class="container-custom">
          <h1 class="text-4xl font-heading font-bold text-gray-900 mb-4">
            Article non trouvé
          </h1>
          <p class="text-gray-600 mb-8">
            L'article que vous recherchez n'existe pas ou a été supprimé.
          </p>
          <NuxtLink to="/news" class="btn-primary">
            Voir toutes les actualités
          </NuxtLink>
        </div>
      </section>
    </template>
  </div>
</template>

<script setup lang="ts">
import {
  IconArrowLeft,
  IconCalendarEvent, // Was IconCalendar, let's stick to what was there or fix if error
  IconUser,
  IconBrandFacebook,
  IconBrandTwitter,
  IconBrandWhatsapp,
  IconLink,
  IconCheck
} from '@tabler/icons-vue'
import { IconCalendar } from '@tabler/icons-vue' // Explicit import if it was used

const route = useRoute()
const slug = route.params.slug as string

// Fetch article
const { data: article } = await useFetch(`/api/news/${slug}`)

// Fetch all news for related articles (could be optimized efficiently in backend but keeping simple)
const { data: allNews } = await useFetch('/api/news')

useHead({
  title: computed(() => (article.value?.title || 'Article') + ' - CJPN'),
  meta: [
    {
      name: 'description',
      content: computed(() => article.value?.excerpt || '')
    }
  ]
})

// Split content into paragraphs
const contentParagraphs = computed(() => {
  if (!article.value?.content) return []
  return article.value.content.split('\n\n').filter((p: string) => p.trim())
})

// Get related articles (excluding current)
const relatedArticles = computed(() => {
  if (!allNews.value) return []
  return (allNews.value as any[])
    .filter((a: any) => a.slug !== slug)
    .slice(0, 3)
})

// Current URL for sharing
const currentUrl = computed(() => {
  if (typeof window !== 'undefined') {
    return window.location.href
  }
  return ''
})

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
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  })
}
</script>
