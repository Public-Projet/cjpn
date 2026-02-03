<template>
  <UiBaseModal v-model="isOpen" :title="isEditing ? 'Modifier l\'événement' : 'Nouvel événement'" max-width="3xl">
    <form @submit.prevent="handleSubmit" class="space-y-6">

      <!-- Title -->
      <div>
        <label for="title" class="block text-sm font-medium text-gray-700 mb-1">Titre</label>
        <input id="title" v-model="form.title" type="text" required
          class="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
          placeholder="Ex: Journée de reboisement" />
      </div>

      <!-- Date & Time -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label for="date" class="block text-sm font-medium text-gray-700 mb-1">Date</label>
          <input id="date" v-model="form.date" type="date" required
            class="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors" />
        </div>
        <div>
          <label for="time" class="block text-sm font-medium text-gray-700 mb-1">Heure</label>
          <input id="time" v-model="form.time" type="time"
            class="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors" />
        </div>
      </div>

      <!-- Location & Category -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label for="location" class="block text-sm font-medium text-gray-700 mb-1">Lieu</label>
          <input id="location" v-model="form.location" type="text" required
            class="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
            placeholder="Ex: Place Bayol" />
        </div>
        <div>
          <label for="category" class="block text-sm font-medium text-gray-700 mb-1">Catégorie</label>
          <select id="category" v-model="form.category"
            class="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors">
            <option value="Environnement">Environnement</option>
            <option value="Emploi">Emploi</option>
            <option value="Culture">Culture</option>
            <option value="Formation">Formation</option>
            <option value="Santé">Santé</option>
            <option value="Divers">Divers</option>
          </select>
        </div>
      </div>

      <!-- Image -->
      <div>
        <label for="image" class="block text-sm font-medium text-gray-700 mb-1">URL de l'image (Optionnel)</label>
        <input id="image" v-model="form.image" type="text"
          class="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
          placeholder="Ex: /images/events/mon-image.jpg" />

        <!-- Image Preview -->
        <div v-if="form.image"
          class="mt-3 relative aspect-video w-full md:w-64 rounded-lg overflow-hidden border border-gray-200 bg-gray-50">
          <img :src="form.image" alt="Aperçu" class="w-full h-full object-cover" @error="imageError = true"
            v-show="!imageError" />
          <div v-if="imageError" class="absolute inset-0 flex items-center justify-center text-gray-400">
            <span class="text-sm">Image invalide</span>
          </div>
        </div>
      </div>

      <!-- Description -->
      <div>
        <label for="description" class="block text-sm font-medium text-gray-700 mb-1">Description</label>
        <textarea id="description" v-model="form.description" rows="5" required
          class="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
          placeholder="Description détaillée de l'événement..."></textarea>
      </div>

    </form>

    <template #footer>
      <button type="button" @click="close"
        class="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 font-medium hover:bg-gray-50 transition-colors">
        Annuler
      </button>
      <button type="submit" @click="handleSubmit"
        class="px-6 py-2 rounded-lg bg-primary-600 text-white font-medium hover:bg-primary-700 transition-colors shadow-sm">
        {{ isEditing ? 'Mettre à jour' : 'Créer' }}
      </button>
    </template>
  </UiBaseModal>
</template>

<script setup lang="ts">
import { formatDateInput } from '~/utils/date'

const props = defineProps({
  modelValue: {
    type: Boolean,
    required: true
  },
  event: {
    type: Object,
    default: null
  }
})

const emit = defineEmits(['update:modelValue', 'save'])

const isOpen = computed({
  get: () => props.modelValue,
  set: (val) => emit('update:modelValue', val)
})

const isEditing = computed(() => !!props.event)
const imageError = ref(false)

interface EventForm {
  title: string;
  date: string;
  time: string;
  location: string;
  category: string;
  description: string;
  image: string;
}

const defaultForm: EventForm = {
  title: '',
  date: formatDateInput(new Date()),
  time: '09:00',
  location: '',
  category: 'Divers',
  description: '',
  image: ''
}

const form = ref<EventForm>({ ...defaultForm })

watch(() => props.event, (newEvent) => {
  if (newEvent) {
    form.value = { ...defaultForm, ...(newEvent as EventForm) }
    if (newEvent.date) {
      form.value.date = formatDateInput(newEvent.date)
    }
    imageError.value = false
  } else {
    form.value = { ...defaultForm, date: formatDateInput(new Date()) }
    imageError.value = false
  }
}, { immediate: true })

watch(() => form.value.image, () => {
  imageError.value = false
})

const close = () => {
  isOpen.value = false
}

const handleSubmit = () => {
  if (!form.value.title || !form.value.date) return
  emit('save', { ...form.value })
  close()
}
</script>
