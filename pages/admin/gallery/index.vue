<template>
  <div class="min-h-screen bg-gray-50 py-8">
    <div class="container-custom">
      <!-- Header -->
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 class="text-2xl md:text-3xl font-heading font-bold text-gray-900">
            Gestion de la Galerie
          </h1>
          <p class="text-gray-500 mt-1">
            Ajoutez ou supprimez des photos
          </p>
        </div>
        <button @click="openAddModal"
          class="inline-flex items-center justify-center px-4 py-2 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-colors">
          <IconPlus class="w-5 h-5 mr-2" />
          Ajouter une photo
        </button>
      </div>

      <!-- Gallery Grid -->
      <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        <div v-for="item in galleryList" :key="item.id"
          class="group relative aspect-square bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <img :src="item.image" :alt="item.title" class="w-full h-full object-cover" />

          <!-- Actions Overlay -->
          <div
            class="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-4">
            <div class="flex justify-end gap-2">
              <button @click="openPreview(item)"
                class="bg-white/90 text-primary-600 p-2 rounded-full hover:bg-primary-50 transition-colors"
                title="Voir">
                <IconEye class="w-5 h-5" />
              </button>
              <button @click="deleteItem(item.id)"
                class="bg-white/90 text-red-600 p-2 rounded-full hover:bg-red-50 transition-colors" title="Supprimer">
                <IconTrash class="w-5 h-5" />
              </button>
            </div>
            <div class="text-white">
              <p class="font-bold text-sm truncate">{{ item.title }}</p>
              <p class="text-xs opacity-75">{{ item.category }}</p>
            </div>
          </div>
        </div>

        <!-- Empty State -->
        <div v-if="!galleryList || galleryList.length === 0"
          class="col-span-full py-12 text-center text-gray-500 border-2 border-dashed border-gray-200 rounded-xl">
          <IconPhotoOff class="w-12 h-12 mx-auto mb-2 text-gray-300" />
          <p>La galerie est vide.</p>
        </div>
      </div>
    </div>

    <!-- Modal Form -->
    <ModalGallery v-model="showModal" @save="handleSave" />

    <!-- Preview Modal -->
    <div v-if="previewItem" class="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
      @click="previewItem = null">
      <button @click="previewItem = null" class="absolute top-4 right-4 text-white hover:text-gray-300">
        <IconX class="w-8 h-8" />
      </button>
      <img :src="previewItem.image" :alt="previewItem.title" class="max-w-full max-h-[90vh] rounded shadow-2xl"
        @click.stop />
      <div class="absolute bottom-4 left-0 right-0 text-center text-white">
        <p class="font-bold text-lg">{{ previewItem.title }}</p>
      </div>
    </div>
    <CommonConfirmModal v-model="showConfirmModal" title="Supprimer la photo"
      message="Êtes-vous sûr de vouloir supprimer cette photo ? Cette action est irréversible." confirm-text="Supprimer"
      @confirm="confirmDelete" />
  </div>
</template>

<script setup lang="ts">
import { IconPlus, IconTrash, IconPhotoOff, IconEye, IconX } from '@tabler/icons-vue'

definePageMeta({
  layout: 'admin',
  middleware: 'auth'
})

useHead({
  title: 'Administration Galerie'
})

// Fetch gallery
const { data: galleryList, refresh } = await useFetch('/api/gallery')
const toast = useToast()

const showModal = ref(false)
const previewItem = ref<any>(null)

const showConfirmModal = ref(false)
const itemToDelete = ref<number | null>(null)

const openAddModal = () => {
  showModal.value = true
}

const openPreview = (item: any) => {
  previewItem.value = item
}

const deleteItem = (id: number) => {
  itemToDelete.value = id
  showConfirmModal.value = true
}

const confirmDelete = async () => {
  if (!itemToDelete.value) return

  try {
    await $fetch(`/api/gallery/${itemToDelete.value}`, { method: 'DELETE' })
    toast.success('Photo supprimée avec succès')
    await refresh()
  } catch (e) {
    toast.error('Erreur lors de la suppression')
  } finally {
    itemToDelete.value = null
  }
}

const handleSave = async (data: any) => {
  console.log('Saving gallery item:', data)
  try {
    const res = await $fetch('/api/gallery', {
      method: 'POST',
      body: data
    })
    toast.success('Photo ajoutée avec succès')
    console.log('Save success:', res)
    await refresh()
  } catch (e: any) {
    console.error('Save error:', e)
    toast.error(e.statusMessage || 'Une erreur est survenue')
  }
}
</script>
