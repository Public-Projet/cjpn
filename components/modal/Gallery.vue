<template>
  <UiBaseModal v-model="isOpen" title="Ajouter une photo" max-width="2xl">
    <form @submit.prevent="handleSubmit" class="space-y-6">

      <!-- Title -->
      <div>
        <label for="title" class="block text-sm font-medium text-gray-700 mb-1">Titre</label>
        <input id="title" v-model="form.title" type="text" required
          class="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
          placeholder="Ex: Conférence annuelle" />
      </div>

      <!-- Category -->
      <div>
        <label for="category" class="block text-sm font-medium text-gray-700 mb-1">Catégorie</label>
        <select id="category" v-model="form.category"
          class="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors">
          <option value="Environnement">Environnement</option>
          <option value="Emploi">Emploi</option>
          <option value="Culture">Culture</option>
          <option value="Formation">Formation</option>
          <option value="Santé">Santé</option>
          <option value="Institutionnel">Institutionnel</option>
          <option value="Divers">Divers</option>
        </select>
      </div>

      <!-- Image Source Selection -->
      <div>
        <div class="flex gap-4 mb-4 border-b border-gray-200">
          <button type="button" @click="uploadMode = 'url'" class="pb-2 text-sm font-medium transition-colors"
            :class="uploadMode === 'url' ? 'text-primary-600 border-b-2 border-primary-600' : 'text-gray-500'">
            Lien URL
          </button>
          <button type="button" @click="uploadMode = 'file'" class="pb-2 text-sm font-medium transition-colors"
            :class="uploadMode === 'file' ? 'text-primary-600 border-b-2 border-primary-600' : 'text-gray-500'">
            Téléverser un fichier
          </button>
        </div>

        <!-- URL Input -->
        <div v-if="uploadMode === 'url'">
          <label for="image-url" class="block text-sm font-medium text-gray-700 mb-1">URL de l'image</label>
          <input id="image-url" v-model="form.image" type="text"
            class="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
            placeholder="Ex: https://..." />
        </div>

        <!-- File Upload -->
        <!-- File Upload -->
        <div v-if="uploadMode === 'file'">
          <label for="image-file" class="block text-sm font-medium text-gray-700 mb-1">Choisir un fichier</label>

          <div
            class="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-lg transition-colors cursor-pointer hover:bg-gray-50"
            :class="{ 'border-primary-500 bg-primary-50': isDragging }" @dragover.prevent="isDragging = true"
            @dragleave.prevent="isDragging = false" @drop.prevent="handleDrop" @click="triggerFileInput">
            <div class="space-y-1 text-center">
              <IconUpload v-if="!form.image && !isUploading" class="mx-auto h-12 w-12 text-gray-400" />
              <div v-if="isUploading" class="flex flex-col items-center">
                <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600 mb-2"></div>
                <p class="text-sm text-gray-500">Téléversement en cours...</p>
              </div>
              <div v-else class="flex text-sm text-gray-600 justify-center">
                <span
                  class="relative bg-white rounded-md font-medium text-primary-600 hover:text-primary-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-primary-500 px-1">
                  <span>Téléverser un fichier</span>
                </span>
                <p class="pl-1">ou glisser-déposer</p>
              </div>
              <p class="text-xs text-gray-500">
                PNG, JPG, GIF jusqu'à 10MB
              </p>
            </div>
          </div>

          <input id="image-file" ref="fileInput" type="file" accept="image/*" class="sr-only"
            @change="handleFileChange" />

          <div v-if="uploadStatus" class="mt-2 text-sm text-center"
            :class="uploadStatus.type === 'error' ? 'text-red-600' : 'text-green-600'">
            {{ uploadStatus.message }}
          </div>
        </div>
      </div>

      <!-- Image Preview -->
      <div v-if="form.image"
        class="mt-3 relative aspect-video w-full rounded-lg overflow-hidden border border-gray-200 bg-gray-50 group">
        <img :src="form.image" alt="Aperçu" class="w-full h-full object-cover" />
        <button type="button" @click="form.image = ''"
          class="absolute top-2 right-2 p-1 bg-red-600 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-700">
          <IconX class="w-4 h-4" />
        </button>
      </div>

    </form>

    <template #footer>
      <button type="button" @click="close"
        class="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 font-medium hover:bg-gray-50 transition-colors">
        Annuler
      </button>
      <button type="button" @click="handleSubmit" :disabled="isUploading"
        class="px-6 py-2 rounded-lg bg-primary-600 text-white font-medium hover:bg-primary-700 transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed">
        {{ isUploading ? 'Envoi...' : 'Ajouter' }}
      </button>
    </template>
  </UiBaseModal>
</template>

<script setup lang="ts">
import { IconUpload, IconX } from '@tabler/icons-vue'
const props = defineProps({
  modelValue: {
    type: Boolean,
    required: true
  }
})

const emit = defineEmits(['update:modelValue', 'save'])

const isOpen = computed({
  get: () => props.modelValue,
  set: (val) => emit('update:modelValue', val)
})

const uploadMode = ref<'url' | 'file'>('url')
const isUploading = ref(false)
const uploadStatus = ref<{ type: 'success' | 'error', message: string } | null>(null)

interface GalleryForm {
  title: string;
  category: string;
  image: string;
}

const defaultForm: GalleryForm = {
  title: '',
  category: 'Divers',
  image: ''
}

const form = ref<GalleryForm>({ ...defaultForm })

const close = () => {
  isOpen.value = false
  form.value = { ...defaultForm }
  uploadStatus.value = null
  uploadMode.value = 'url'
}

const fileInput = ref<HTMLInputElement | null>(null)
const isDragging = ref(false)

const triggerFileInput = () => {
  fileInput.value?.click()
}

const handleDrop = (event: DragEvent) => {
  isDragging.value = false
  if (event.dataTransfer?.files.length) {
    processFile(event.dataTransfer.files[0])
  }
}

const handleFileChange = async (event: Event) => {
  const input = event.target as HTMLInputElement
  if (!input.files || input.files.length === 0) return
  processFile(input.files[0])
}

const processFile = async (file: File) => {
  const formData = new FormData()
  formData.append('file', file)

  isUploading.value = true
  uploadStatus.value = null

  try {
    const response: any = await $fetch('/api/upload', {
      method: 'POST',
      body: formData
    })
    console.log('Upload success:', response)
    form.value.image = response.url
    uploadStatus.value = { type: 'success', message: 'Image téléversée avec succès' }
  } catch (e: any) {
    console.error('Upload error:', e)
    uploadStatus.value = { type: 'error', message: 'Erreur lors du téléversement: ' + e.message }
  } finally {
    isUploading.value = false
  }
}

const handleSubmit = () => {
  console.log('Submitting form:', form.value)
  if (!form.value.title || !form.value.image) {
    console.warn('Validation failed: Title or Image missing')
    alert('Veuillez ajouter un titre et une image.')
    return
  }
  emit('save', { ...form.value })
  close()
}
</script>
