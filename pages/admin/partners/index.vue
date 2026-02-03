<template>
  <div class="min-h-screen bg-gray-50 py-8">
    <div class="container-custom">
      <!-- Header -->
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 class="text-2xl md:text-3xl font-heading font-bold text-gray-900">
            Nos Partenaires
          </h1>
          <p class="text-gray-500 mt-1">
            Gérez les organisations et entreprises partenaires du CJPN
          </p>
        </div>
        <button @click="openAddModal"
          class="inline-flex items-center px-4 py-2 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700 transition-colors shadow-sm">
          <IconPlus class="w-5 h-5 mr-2" />
          Ajouter un partenaire
        </button>
      </div>

      <!-- Partners Grid -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        <div v-for="ptr in partners" :key="ptr.id"
          class="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow group">
          <!-- Logo Display -->
          <div class="aspect-video bg-gray-50 flex items-center justify-center p-6 border-b border-gray-50">
            <img :src="ptr.logo" :alt="ptr.name"
              class="max-w-full max-h-full object-contain filter grayscale group-hover:grayscale-0 transition-all duration-300" />
          </div>

          <div class="p-4">
            <h3 class="font-bold text-gray-900 truncate mb-1">{{ ptr.name }}</h3>
            <p v-if="ptr.website" class="text-xs text-primary-600 truncate hover:underline mb-4">
              <a :underline="false" :href="ptr.website" target="_blank">{{ ptr.website.replace(/^https?:\/\//, '')
                }}</a>
            </p>
            <p v-else class="text-xs text-gray-400 italic mb-4">Aucun site web</p>

            <div class="flex items-center justify-end gap-2 pt-2 border-t border-gray-50">
              <button @click="openEditModal(ptr)"
                class="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                <IconEdit class="w-4 h-4" />
              </button>
              <button @click="requestDelete(ptr)"
                class="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                <IconTrash class="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <!-- Empty State -->
        <div v-if="!partners?.length"
          class="col-span-full py-20 text-center bg-white rounded-2xl border border-dashed border-gray-300">
          <IconBriefcase class="w-16 h-16 text-gray-200 mx-auto mb-4" />
          <h3 class="text-lg font-medium text-gray-900">Aucun partenaire</h3>
          <p class="text-gray-500 mt-1 max-w-xs mx-auto">Commencez par ajouter votre premier partenaire pour l'afficher
            sur le site.</p>
          <button @click="openAddModal" class="mt-6 text-primary-600 font-medium hover:underline">
            Ajouter un partenaire
          </button>
        </div>
      </div>
    </div>

    <!-- Modals -->
    <ModalPartner v-model="showModal" :partner="selectedPartner" @save="handleSave" />

    <CommonConfirmModal v-model="showConfirmModal" title="Supprimer le partenaire"
      message="Êtes-vous sûr de vouloir supprimer ce partenaire ? Cette action s'affichera immédiatement sur le site."
      confirm-text="Supprimer" @confirm="confirmDelete" />
  </div>
</template>

<script setup lang="ts">
import { IconPlus, IconEdit, IconTrash, IconBriefcase } from '@tabler/icons-vue'

definePageMeta({
  layout: 'admin',
  middleware: 'auth'
})

useHead({
  title: 'Gestion Partenaires - Admin'
})

const toast = useToast()
const { data: partners, refresh } = await useFetch('/api/partners')

const showModal = ref(false)
const showConfirmModal = ref(false)
const selectedPartner = ref<any>(null)
const partnerToDelete = ref<any>(null)

const openAddModal = () => {
  selectedPartner.value = null
  showModal.value = true
}

const openEditModal = (ptr: any) => {
  selectedPartner.value = ptr
  showModal.value = true
}

const handleSave = async (data: any) => {
  try {
    const isEdit = !!selectedPartner.value
    const url = isEdit ? `/api/partners/${selectedPartner.value.id}` : '/api/partners'
    const method = isEdit ? 'PUT' : 'POST'

    await $fetch(url, {
      method,
      body: data
    })

    toast.success(isEdit ? 'Partenaire mis à jour' : 'Partenaire ajouté')
    showModal.value = false
    await refresh()
  } catch (e: any) {
    toast.error(e.statusMessage || 'Une erreur est survenue')
  }
}

const requestDelete = (ptr: any) => {
  partnerToDelete.value = ptr
  showConfirmModal.value = true
}

const confirmDelete = async () => {
  if (!partnerToDelete.value) return

  try {
    await $fetch(`/api/partners/${partnerToDelete.value.id}`, {
      method: 'DELETE'
    })
    toast.success('Partenaire supprimé')
    showConfirmModal.value = false
    await refresh()
  } catch (e: any) {
    toast.error(e.statusMessage || 'Erreur lors de la suppression')
  }
}
</script>
