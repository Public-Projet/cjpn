<template>
  <div>
    <!-- Hero Section -->
    <section class="bg-gradient-to-br from-secondary-500 to-secondary-700 py-20 md:py-28">
      <div class="container-custom">
        <div class="max-w-3xl">
          <h1 class="text-4xl md:text-5xl font-heading font-bold text-gray-900 mb-6">
            Galerie
          </h1>
          <p class="text-xl text-gray-800/80">
            Revivez en images nos actions, événements et moments de partage
            au sein de la communauté CJPN.
          </p>
        </div>
      </div>
    </section>

    <!-- Gallery Section -->
    <section class="py-16 md:py-24 bg-gray-50">
      <div class="container-custom">
        <!-- Filter by category -->
        <div class="mb-8 flex flex-wrap gap-2">
          <button @click="selectedCategory = null" class="px-4 py-2 rounded-full text-sm font-medium transition-colors"
            :class="selectedCategory === null
              ? 'bg-primary-500 text-white'
              : 'bg-white text-gray-700 hover:bg-gray-100'">
            Toutes les photos
          </button>
          <button v-for="category in categories" :key="category" @click="selectedCategory = category"
            class="px-4 py-2 rounded-full text-sm font-medium transition-colors" :class="selectedCategory === category
              ? 'bg-primary-500 text-white'
              : 'bg-white text-gray-700 hover:bg-gray-100'">
            {{ category }}
          </button>
        </div>

        <!-- Gallery Grid -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div v-for="(item, index) in (filteredGallery as any[])" :key="item.id" @click="openLightbox(index)"
            class="group relative aspect-square overflow-hidden rounded-xl cursor-pointer bg-gray-200">
            <!-- Actual Image -->
            <img :src="item.image" :alt="item.title"
              class="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />

            <!-- Overlay -->
            <div
              class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
              <div>
                <p class="text-white font-bold text-lg mb-1">{{ item.title }}</p>
                <div class="flex items-center gap-2">
                  <span
                    class="px-2 py-0.5 bg-primary-500/20 backdrop-blur-sm border border-primary-500/30 text-primary-200 text-xs font-semibold rounded-full uppercase tracking-wider">
                    {{ item.category }}
                  </span>
                </div>
              </div>
            </div>

            <!-- Zoom icon -->
            <div
              class="absolute top-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
              <IconZoomIn class="w-5 h-5 text-white" />
            </div>
          </div>
        </div>

        <!-- Empty State -->
        <div v-if="filteredGallery.length === 0"
          class="text-center py-20 bg-white rounded-2xl border-2 border-dashed border-gray-200">
          <IconPhotoOff class="w-20 h-20 mx-auto text-gray-200 mb-4" />
          <h3 class="text-xl font-heading font-bold text-gray-900 mb-2">
            Aucune photo trouvée
          </h3>
          <p class="text-gray-500">
            Aucune photo dans cette catégorie pour le moment.
          </p>
        </div>
      </div>
    </section>

    <!-- Lightbox -->
    <Teleport to="body">
      <Transition enter-active-class="transition duration-300 ease-out" enter-from-class="opacity-0"
        enter-to-class="opacity-100" leave-active-class="transition duration-200 ease-in" leave-from-class="opacity-100"
        leave-to-class="opacity-0">
        <div v-if="lightboxOpen"
          class="fixed inset-0 z-[100] bg-black/95 backdrop-blur-sm flex items-center justify-center"
          @click="closeLightbox">
          <!-- Close button -->
          <button @click="closeLightbox"
            class="absolute top-6 right-6 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-all duration-300 hover:scale-110">
            <IconX class="w-6 h-6" />
          </button>

          <!-- Navigation -->
          <button @click.stop="prevImage"
            class="absolute left-6 w-14 h-14 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-all duration-300 hover:scale-110">
            <IconChevronLeft class="w-8 h-8" />
          </button>

          <button @click.stop="nextImage"
            class="absolute right-6 w-14 h-14 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-all duration-300 hover:scale-110">
            <IconChevronRight class="w-8 h-8" />
          </button>

          <!-- Image Container -->
          <div @click.stop class="max-w-6xl w-full max-h-[85vh] p-4 flex flex-col items-center">
            <div class="relative w-full h-full flex items-center justify-center group">
              <img :src="currentImage?.image" :alt="currentImage?.title"
                class="max-w-full max-h-[75vh] object-contain rounded-lg shadow-2xl transition-all duration-500" />

              <!-- Image Info (Visible on hover) -->
              <div
                class="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent rounded-b-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
                  <div>
                    <p class="text-white text-xl font-bold mb-1">{{ currentImage?.title }}</p>
                    <p class="text-white/70 text-sm">{{ currentImage?.category }}</p>
                  </div>

                  <!-- Actions -->
                  <div class="flex items-center gap-2">
                    <button @click="copyLink"
                      class="p-2 bg-white/10 hover:bg-white/20 rounded-lg text-white transition-colors"
                      title="Copier le lien">
                      <IconCopy class="w-5 h-5" />
                    </button>
                    <button @click="downloadImage"
                      class="p-2 bg-white/10 hover:bg-white/20 rounded-lg text-white transition-colors"
                      title="Télécharger">
                      <IconDownload class="w-5 h-5" />
                    </button>
                    <button v-if="canShare" @click="shareImage"
                      class="p-2 bg-primary-500 hover:bg-primary-600 rounded-lg text-white transition-colors"
                      title="Partager">
                      <IconShare class="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Counter -->
          <div
            class="absolute bottom-6 left-1/2 transform -translate-x-1/2 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full text-white/90 text-sm font-medium">
            {{ currentIndex + 1 }} / {{ filteredGallery.length }}
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import {
  IconPhoto, IconZoomIn, IconPhotoOff, IconX, IconChevronLeft, IconChevronRight, IconShare, IconDownload, IconCopy
} from '@tabler/icons-vue'

useHead({
  title: 'Galerie - CJPN',
  meta: [
    {
      name: 'description',
      content: 'Découvrez en images les actions et événements du Creuset des Jeunes de Porto-Novo. Photos et vidéos de nos activités communautaires, culturelles et environnementales.'
    }
  ]
})
const { data: galleryData } = await useFetch('/api/gallery')
const toast = useToast()

const selectedCategory = ref<string | null>(null)
const lightboxOpen = ref(false)
const currentIndex = ref(0)
const canShare = ref(false)

onMounted(() => {
  canShare.value = !!navigator.share
})

const copyLink = async () => {
  if (!currentImage.value) return
  try {
    const url = window.location.origin + currentImage.value.image
    await navigator.clipboard.writeText(url)
    toast.success('Lien copié dans le presse-papier')
  } catch (err) {
    toast.error('Erreur lors de la copie du lien')
  }
}

const downloadImage = async () => {
  if (!currentImage.value) return
  try {
    const imagePath = currentImage.value.image
    const response = await fetch(imagePath)
    const blob = await response.blob()
    const url = window.URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `cjpn-gallery-${currentImage.value.id}.jpg`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    window.URL.revokeObjectURL(url)
    toast.success('Téléchargement lancé')
  } catch (err) {
    // Fallback if fetch fails (e.g. CORS)
    const link = document.createElement('a')
    link.href = currentImage.value.image
    link.download = `cjpn-gallery-${currentImage.value.id}.jpg`
    link.target = '_blank'
    link.click()
  }
}

const shareImage = async () => {
  if (!currentImage.value) return
  try {
    await navigator.share({
      title: currentImage.value.title,
      text: `CJPN Galerie: ${currentImage.value.title}`,
      url: window.location.origin + currentImage.value.image
    })
  } catch (err) {
    // Ignore share cancel
  }
}

// Get unique categories
const categories = computed(() => {
  if (!galleryData.value) return []
  const cats = (galleryData.value as any[]).map(g => g.category).filter(Boolean)
  return [...new Set(cats)]
})

// Filter gallery
const filteredGallery = computed(() => {
  if (!galleryData.value) return []
  if (!selectedCategory.value) return galleryData.value
  return (galleryData.value as any[]).filter(g => g.category === selectedCategory.value)
})

// Current image
const currentImage = computed(() => {
  if (!filteredGallery.value) return null
  return filteredGallery.value[currentIndex.value]
})

// Lightbox functions
const openLightbox = (index: number) => {
  currentIndex.value = index
  lightboxOpen.value = true
  document.body.style.overflow = 'hidden'
}

const closeLightbox = () => {
  lightboxOpen.value = false
  document.body.style.overflow = ''
}

const nextImage = () => {
  currentIndex.value = (currentIndex.value + 1) % filteredGallery.value.length
}

const prevImage = () => {
  currentIndex.value = (currentIndex.value - 1 + filteredGallery.value.length) % filteredGallery.value.length
}

// Keyboard navigation
onMounted(() => {
  const handleKeydown = (e: KeyboardEvent) => {
    if (!lightboxOpen.value) return
    if (e.key === 'Escape') closeLightbox()
    if (e.key === 'ArrowRight') nextImage()
    if (e.key === 'ArrowLeft') prevImage()
  }
  window.addEventListener('keydown', handleKeydown)
  onUnmounted(() => window.removeEventListener('keydown', handleKeydown))
})
</script>
