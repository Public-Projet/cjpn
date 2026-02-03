<template>
  <UiBaseModal v-model="isOpen" :title="isEditing ? 'Modifier l\'actualité' : 'Nouvelle actualité'" max-width="3xl">
    <form @submit.prevent="handleSubmit" class="space-y-6">

      <!-- Title -->
      <div>
        <label for="title" class="block text-sm font-medium text-gray-700 mb-1">Titre de l'article</label>
        <input id="title" v-model="form.title" type="text" required
          class="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
          placeholder="Ex: Opération ville propre" />
      </div>

      <!-- Date & Slug -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label for="date" class="block text-sm font-medium text-gray-700 mb-1">Date de publication</label>
          <input id="date" v-model="form.date" type="date" required
            class="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors" />
        </div>
        <div>
          <label for="slug" class="block text-sm font-medium text-gray-700 mb-1">Slug (URL)</label>
          <div class="flex">
            <input id="slug" v-model="form.slug" type="text" readonly
              class="w-full px-4 py-2 rounded-l-lg border border-gray-300 bg-gray-50 text-gray-500 cursor-not-allowed" />
            <button type="button" @click="regenerateSlug"
              class="px-3 border border-l-0 border-gray-300 rounded-r-lg bg-gray-50 hover:bg-gray-100 text-gray-600 transition-colors"
              title="Regénérer le slug depuis le titre">
              <IconRefresh class="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      <!-- Image -->
      <div>
        <label for="image" class="block text-sm font-medium text-gray-700 mb-1">URL de l'image de couverture</label>
        <div class="flex gap-2">
          <input id="image" v-model="form.image" type="text" required
            class="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
            placeholder="Ex: /images/news/mon-image.jpg" />
        </div>
        <p class="mt-1 text-xs text-gray-500">Pour l'instant, utilisez des chemins d'images locales ou des URL externes.
        </p>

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

      <!-- Excerpt -->
      <div>
        <label for="excerpt" class="block text-sm font-medium text-gray-700 mb-1">Extrait (Résumé)</label>
        <textarea id="excerpt" v-model="form.excerpt" rows="2" required
          class="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
          placeholder="Un bref résumé de l'article pour les cartes..."></textarea>
      </div>

      <!-- Content -->
      <div>
        <label for="content" class="block text-sm font-medium text-gray-700 mb-1">Contenu de l'article</label>
        <textarea id="content" v-model="form.content" rows="10" required
          class="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors font-mono text-sm"
          placeholder="Le contenu complet de l'article..."></textarea>
        <p class="mt-1 text-xs text-gray-500">HTML et Markdown supportés (basique).</p>
      </div>

    </form>

    <template #footer>
      <button type="button" @click="close"
        class="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 font-medium hover:bg-gray-50 transition-colors">
        Annuler
      </button>
      <button type="submit" @click="handleSubmit"
        class="px-6 py-2 rounded-lg bg-primary-600 text-white font-medium hover:bg-primary-700 transition-colors shadow-sm">
        {{ isEditing ? 'Mettre à jour' : 'Publier' }}
      </button>
    </template>
  </UiBaseModal>
</template>

<script setup lang="ts">
import { IconRefresh } from '@tabler/icons-vue'

const props = defineProps({
  modelValue: {
    type: Boolean,
    required: true
  },
  article: {
    type: Object,
    default: null
  }
})

const emit = defineEmits(['update:modelValue', 'save'])

const isOpen = computed({
  get: () => props.modelValue,
  set: (val) => emit('update:modelValue', val)
})

const isEditing = computed(() => !!props.article)

interface NewsForm {
  title: string;
  slug: string;
  date: string;
  image: string;
  excerpt: string;
  content: string;
  author: string;
}

const defaultForm: NewsForm = {
  title: '',
  slug: '',
  date: formatDateInput(new Date()),
  image: '',
  excerpt: '',
  content: '',
  author: 'Équipe CJPN'
}

const form = ref<NewsForm>({ ...defaultForm })
const imageError = ref(false)

// Init form when opening or changing article
watch(() => props.article, (newArticle) => {
  if (newArticle) {
    form.value = { ...defaultForm, ...(newArticle as NewsForm) }
    // Ensure date is in correct format for input type="date"
    if (newArticle.date) {
      form.value.date = formatDateInput(newArticle.date)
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

// Auto-generate slug from title if adding new or if explicit action
const regenerateSlug = () => {
  form.value.slug = slugify(form.value.title)
}

watch(() => form.value.title, (newTitle) => {
  if (!isEditing.value && newTitle) {
    form.value.slug = slugify(newTitle)
  }
})

const close = () => {
  isOpen.value = false
}

const handleSubmit = () => {
  // Validate form
  if (!form.value.title || !form.value.date || !form.value.content) return

  emit('save', { ...form.value })
  close()
}
</script>
