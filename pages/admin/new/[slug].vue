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
        <button @click="deleteArticle"
          class="inline-flex items-center px-4 py-2 border border-red-600 rounded-lg shadow-sm text-sm font-medium text-red-600 bg-white hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-colors">
          <IconTrash class="w-5 h-5 mr-2" />
          Supprimer
        </button>
      </div>
    </div>

    <!-- Reuse the actual news detail page if possible or reimplement -->
    <!-- For simplicity and robustness, I'll reimplement the core view here similar to pages/news/[slug].vue but pointing to our potentially modified local state if we had a global store. 
         Since we don't have a global store for this demo, I will just show the file content or data from json match to be safe. -->

    <div v-if="article">
      <!-- Hero Image -->
      <section class="relative h-64 md:h-80 overflow-hidden">
        <div class="absolute inset-0 bg-gradient-to-br from-primary-500/80 to-primary-800/80 z-10"></div>
        <div v-if="article.image" class="absolute inset-0">
          <img :src="article.image" :alt="article.title" class="w-full h-full object-cover" />
        </div>
        <div v-else class="absolute inset-0 bg-gradient-to-br from-primary-500 to-primary-700"></div>

        <div class="absolute inset-0 z-20 flex items-end">
          <div class="container-custom pb-8">
            <h1 class="text-3xl md:text-4xl font-heading font-bold text-white max-w-4xl">
              {{ article.title }}
            </h1>
          </div>
        </div>
      </section>

      <article class="py-12">
        <div class="container-custom">
          <div class="max-w-3xl mx-auto">
            <div class="flex items-center gap-4 text-sm text-gray-500 mb-8 pb-8 border-b border-gray-200">
              <div class="flex items-center">
                <span class="text-primary-500 font-bold mr-2">Date:</span>
                {{ formatDate(article.date) }}
              </div>
              <div class="flex items-center">
                <span class="text-primary-500 font-bold mr-2">Auteur:</span>
                {{ article.author }}
              </div>
            </div>

            <div class="prose prose-lg max-w-none">
              <p v-for="(paragraph, index) in contentParagraphs" :key="index" class="text-gray-700 mb-4">
                {{ paragraph }}
              </p>
            </div>
          </div>
        </div>
      </article>
    </div>
    <div v-else class="py-20 text-center">
      <h2 class="text-2xl font-bold text-gray-900">Article non trouvé</h2>
      <NuxtLink to="/admin/new" class="text-primary-600 hover:underline mt-4 inline-block">Retour</NuxtLink>
    </div>

    <!-- Modals -->
    <ModalNew v-model="showEditModal" :article="article" @save="handleSave" />
    <CommonConfirmModal v-model="showConfirmModal" title="Supprimer l'article"
      message="Êtes-vous sûr de vouloir supprimer cet article ? Cette action est irréversible." confirm-text="Supprimer"
      @confirm="confirmDelete" />
  </div>
</template>

<script setup lang="ts">
import { IconEdit, IconTrash } from '@tabler/icons-vue'
import { formatDate } from '~/utils/date'

definePageMeta({
  layout: 'admin',
  middleware: 'auth'
})

const route = useRoute()
const router = useRouter()
const slug = route.params.slug as string
const toast = useToast()

// Fetch article
const { data: article, refresh } = await useFetch(`/api/news/${slug}`)

const contentParagraphs = computed(() => {
  if (!article.value?.content) return []
  return article.value.content.split('\n\n').filter((p: string) => p.trim())
})

// Edit & Delete Logic
const showEditModal = ref(false)
const showConfirmModal = ref(false)

const openEditModal = () => {
  showEditModal.value = true
}

const deleteArticle = () => {
  showConfirmModal.value = true
}

const confirmDelete = async () => {
  try {
    await $fetch(`/api/news/${slug}`, { method: 'DELETE' })
    toast.success('Article supprimé avec succès')
    router.push('/admin/new')
  } catch (e) {
    toast.error('Erreur lors de la suppression')
  }
}

const handleSave = async (articleData: any) => {
  try {
    await $fetch(`/api/news/${slug}`, {
      method: 'PUT',
      body: articleData
    })
    toast.success('Article mis à jour')
    await refresh()

    // If slug changed, redirect (handling this might be complex if slug is ID, assumes slug stays mostly same or handles redirects)
    // For now assuming slug update might need redirect if slug changes, but usually ID based lookup is safer. 
    // If API returns new slug, we should redirect.
  } catch (e: any) {
    toast.error(e.statusMessage || 'Une erreur est survenue')
  }
}
</script>
