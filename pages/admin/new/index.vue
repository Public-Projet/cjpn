<template>
  <div class="min-h-screen bg-gray-50 py-8">
    <div class="container-custom">
      <!-- Header -->
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 class="text-2xl md:text-3xl font-heading font-bold text-gray-900">
            Gestion des Actualités
          </h1>
          <p class="text-gray-500 mt-1">
            Gérez les articles et publications du site
          </p>
        </div>
        <button @click="openAddModal"
          class="inline-flex items-center justify-center px-4 py-2 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-colors">
          <IconPlus class="w-5 h-5 mr-2" />
          Nouvelle Actualité
        </button>
      </div>

      <!-- Stats / Filter -->
      <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mb-6 flex items-center justify-between">
        <div class="flex items-center gap-2 text-sm text-gray-600">
          <span class="font-bold text-gray-900">{{ newsList?.length || 0 }}</span> articles publiés
        </div>
      </div>

      <!-- List -->
      <div class="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div class="overflow-x-auto">
          <table class="min-w-full divide-y divide-gray-200">
            <thead class="bg-gray-50">
              <tr>
                <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Article
                </th>
                <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date
                </th>
                <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Auteur
                </th>
                <th scope="col" class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody class="bg-white divide-y divide-gray-200">
              <tr v-for="article in newsList" :key="article.slug" class="hover:bg-gray-50 transition-colors">
                <td class="px-6 py-4 whitespace-nowrap">
                  <div class="flex items-center">
                    <div class="h-10 w-10 flex-shrink-0">
                      <img class="h-10 w-10 rounded-lg object-cover bg-gray-100"
                        :src="article.image || '/images/placeholder.jpg'" :alt="article.title" />
                    </div>
                    <div class="ml-4">
                      <div class="text-sm font-medium text-gray-900 truncate max-w-xs">{{ article.title }}</div>
                      <div class="text-sm text-gray-500 truncate max-w-xs">/{{ article.slug }}</div>
                    </div>
                  </div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <div class="text-sm text-gray-900">{{ formatDate(article.date) }}</div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {{ article.author }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <div class="flex items-center justify-end gap-2">
                    <NuxtLink :to="`/admin/new/${article.slug}`"
                      class="text-gray-400 hover:text-primary-600 transition-colors" title="Voir">
                      <IconEye class="w-5 h-5" />
                    </NuxtLink>
                    <button @click="openEditModal(article)" class="text-gray-400 hover:text-blue-600 transition-colors"
                      title="Modifier">
                      <IconEdit class="w-5 h-5" />
                    </button>
                    <button @click="deleteArticle(article.slug)"
                      class="text-gray-400 hover:text-red-600 transition-colors" title="Supprimer">
                      <IconTrash class="w-5 h-5" />
                    </button>
                  </div>
                </td>
              </tr>
              <tr v-if="!newsList || newsList.length === 0">
                <td colspan="4" class="px-6 py-12 text-center text-gray-500">
                  Aucune actualité trouvée. Commencez par en ajouter une !
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- Modal -->
    <ModalNew v-model="showModal" :article="selectedArticle" @save="handleSave" />
    <CommonConfirmModal v-model="showConfirmModal" title="Supprimer l'article"
      message="Êtes-vous sûr de vouloir supprimer cet article ? Cette action est irréversible." confirm-text="Supprimer"
      @confirm="confirmDelete" />
  </div>
</template>

<script setup lang="ts">
import { IconPlus, IconEdit, IconTrash, IconEye } from '@tabler/icons-vue'
import { formatDate } from '~/utils/date'

definePageMeta({
  layout: 'admin',
  middleware: 'auth'
})

useHead({
  title: 'Administration des Actualités'
})

// Fetch news
const { data: newsList, refresh } = await useFetch('/api/news')
const toast = useToast()

const showModal = ref(false)
const selectedArticle = ref<any>(null)

const openAddModal = () => {
  selectedArticle.value = null
  showModal.value = true
}

const openEditModal = (article: any) => {
  selectedArticle.value = article
  showModal.value = true
}

const showConfirmModal = ref(false)
const articleToDelete = ref<string | null>(null)

const deleteArticle = (slug: string) => {
  articleToDelete.value = slug
  showConfirmModal.value = true
}

const confirmDelete = async () => {
  if (!articleToDelete.value) return

  try {
    await $fetch(`/api/news/${articleToDelete.value}`, {
      method: 'DELETE'
    })
    toast.success('Article supprimé avec succès')
    await refresh() // Refresh the list
  } catch (e) {
    toast.error('Erreur lors de la suppression')
  } finally {
    articleToDelete.value = null
  }
}

const handleSave = async (articleData: any) => {
  try {
    if (selectedArticle.value) {
      // Update
      await $fetch(`/api/news/${selectedArticle.value.slug}`, {
        method: 'PUT',
        body: articleData
      })
    } else {
      // Create
      await $fetch('/api/news', {
        method: 'POST',
        body: articleData
      })
    }
    toast.success(selectedArticle.value ? 'Article mis à jour' : 'Article créé')
    await refresh() // Refresh table
  } catch (e: any) {
    toast.error(e.statusMessage || 'Une erreur est survenue')
  }
}
</script>
