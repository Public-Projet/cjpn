<template>
  <UiBaseModal :model-value="modelValue" @update:model-value="$emit('update:modelValue', $event)"
    :title="partner ? 'Modifier le partenaire' : 'Ajouter un partenaire'" max-width="lg">
    <form @submit.prevent="handleSubmit" class="space-y-4">
      <!-- Logo Upload -->
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2">Logo du partenaire</label>
        <div class="flex items-center gap-4">
          <div v-if="form.logo" class="relative group">
            <img :src="form.logo" class="w-24 h-24 object-contain border rounded-lg bg-gray-50" alt="Logo preview" />
            <button type="button" @click="form.logo = ''"
              class="absolute -top-2 -right-2 bg-red-100 text-red-600 rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity">
              <IconX class="w-4 h-4" />
            </button>
          </div>
          <div v-else @click="triggerFileUpload"
            class="w-24 h-24 border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-primary-500 hover:bg-primary-50 transition-all text-gray-400 hover:text-primary-500">
            <IconUpload class="w-8 h-8 mb-1" />
            <span class="text-[10px] text-center px-2">Téléverser</span>
          </div>
          <input type="file" ref="fileInput" class="hidden" accept="image/*" @change="handleFileChange" />

          <div class="flex-1">
            <label class="block text-xs text-gray-400 mb-1">Ou URL de l'image</label>
            <input v-model="form.logo" type="url" placeholder="https://..."
              class="w-full px-3 py-2 text-sm border rounded-lg focus:ring-1 focus:ring-primary-500" />
          </div>
        </div>
      </div>

      <!-- Name -->
      <div>
        <label for="name" class="block text-sm font-medium text-gray-700 mb-1">Nom de l'organisation</label>
        <input id="name" v-model="form.name" type="text" required
          class="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
          placeholder="Ex: Fondation Porto-Novo" />
      </div>

      <!-- Website -->
      <div>
        <label for="website" class="block text-sm font-medium text-gray-700 mb-1">Lien du site (optionnel)</label>
        <div class="relative">
          <IconWorld class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input id="website" v-model="form.website" type="url"
            class="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
            placeholder="https://www.exemple.com" />
        </div>
      </div>
    </form>

    <template #footer>
      <div class="flex justify-end gap-3">
        <button type="button" @click="$emit('update:modelValue', false)"
          class="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50">
          Annuler
        </button>
        <button type="button" @click="handleSubmit" :disabled="isSubmitting"
          class="px-4 py-2 text-sm font-medium text-white bg-primary-600 rounded-lg hover:bg-primary-700 disabled:opacity-50">
          {{ isSubmitting ? 'Enregistrement...' : (partner ? 'Modifier' : 'Ajouter') }}
        </button>
      </div>
    </template>
  </UiBaseModal>
</template>

<script setup lang="ts">
import { IconUpload, IconX, IconWorld } from '@tabler/icons-vue'

const props = defineProps<{
  modelValue: boolean
  partner?: any
}>()

const emit = defineEmits(['update:modelValue', 'save'])

const isSubmitting = ref(false)
const fileInput = ref<HTMLInputElement | null>(null)

const form = ref({
  name: '',
  logo: '',
  website: ''
})

watch(() => props.partner, (newVal) => {
  if (newVal) {
    form.value = { ...newVal }
  } else {
    form.value = {
      name: '',
      logo: '',
      website: ''
    }
  }
}, { immediate: true })

const triggerFileUpload = () => {
  fileInput.value?.click()
}

const handleFileChange = async (event: Event) => {
  const input = event.target as HTMLInputElement
  if (!input.files?.length) return

  const file = input.files[0]
  const formData = new FormData()
  formData.append('file', file)

  isSubmitting.value = true
  try {
    const response: any = await $fetch('/api/upload', {
      method: 'POST',
      body: formData
    })
    form.value.logo = response.url
  } catch (e) {
    console.error('Upload failed', e)
  } finally {
    isSubmitting.value = false
  }
}

const handleSubmit = async () => {
  if (!form.value.name || !form.value.logo) return

  isSubmitting.value = true
  try {
    emit('save', { ...form.value })
  } catch (e) {
    console.error('Submit failed', e)
  } finally {
    isSubmitting.value = false
  }
}
</script>
