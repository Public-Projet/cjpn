<template>
  <header class="sticky top-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm">
    <nav class="container-custom">
      <div class="flex items-center justify-between h-16 md:h-20">
        <!-- Logo -->
        <NuxtLink to="/" class="flex items-center space-x-2">
          <img src="/Img/logo.png" alt="CJPN Logo" class="w-10 h-10 md:w-12 md:h-12 object-contain" />
          <div class="hidden sm:block">
            <span class="font-heading font-bold text-lg md:text-xl text-gray-900">CJPN</span>
            <p class="text-xs text-gray-500 -mt-1">Porto-Novo</p>
          </div>
        </NuxtLink>

        <!-- Desktop Navigation -->
        <div class="hidden lg:flex items-center space-x-8">
          <NuxtLink v-for="link in navLinks" :key="link.path" :to="link.path"
            class="text-gray-700 hover:text-primary-500 font-medium transition-colors duration-200"
            :class="{ 'text-primary-500': isActive(link.path) }">
            {{ link.name }}
          </NuxtLink>
          <NuxtLink to="/contact" class="btn-primary text-sm">
            Nous contacter
          </NuxtLink>

          <!-- Auth Button -->
          <NuxtLink v-if="user" to="/admin" class="btn-outline text-sm flex items-center">
            <IconLayoutDashboard class="w-4 h-4 mr-1.5" />
            Dashboard
          </NuxtLink>
          <NuxtLink v-else to="/admin/auth"
            class="text-sm font-medium text-gray-500 hover:text-primary-500 transition-colors">
            Se connecter
          </NuxtLink>
        </div>

        <!-- Mobile Menu Button -->
        <button @click="isMenuOpen = !isMenuOpen" class="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
          aria-label="Menu">
          <IconMenu2 v-if="!isMenuOpen" class="w-6 h-6" />
          <IconX v-else class="w-6 h-6" />
        </button>
      </div>

      <!-- Mobile Navigation -->
      <Transition enter-active-class="transition duration-200 ease-out" enter-from-class="opacity-0 -translate-y-2"
        enter-to-class="opacity-100 translate-y-0" leave-active-class="transition duration-150 ease-in"
        leave-from-class="opacity-100 translate-y-0" leave-to-class="opacity-0 -translate-y-2">
        <div v-if="isMenuOpen" class="lg:hidden py-4 border-t border-gray-100">
          <div class="flex flex-col space-y-2">
            <NuxtLink v-for="link in navLinks" :key="link.path" :to="link.path"
              class="px-4 py-2 rounded-lg text-gray-700 hover:bg-primary-50 hover:text-primary-500 transition-colors"
              :class="{ 'bg-primary-50 text-primary-500': isActive(link.path) }" @click="isMenuOpen = false">
              {{ link.name }}
            </NuxtLink>
            <div class="pt-2 px-4">
              <NuxtLink to="/contact" class="btn-primary w-full text-center" @click="isMenuOpen = false">
                Nous contacter
              </NuxtLink>
              <div v-if="user" class="mt-3">
                <NuxtLink to="/admin" class="btn-outline w-full text-center flex items-center justify-center"
                  @click="isMenuOpen = false">
                  <IconLayoutDashboard class="w-4 h-4 mr-2" />
                  Dashboard
                </NuxtLink>
              </div>
              <div v-else class="mt-3 text-center">
                <NuxtLink to="/admin/auth" class="text-sm font-medium text-gray-500 hover:text-primary-500"
                  @click="isMenuOpen = false">
                  Se connecter
                </NuxtLink>
              </div>
            </div>
          </div>
        </div>
      </Transition>
    </nav>
  </header>
</template>

<script setup lang="ts">
import { IconMenu2, IconX, IconLayoutDashboard } from '@tabler/icons-vue'

const { user } = useAuth()

const route = useRoute()
const isMenuOpen = ref(false)

// Liens de navigation
const navLinks = [
  { name: 'Accueil', path: '/' },
  { name: 'À propos', path: '/about' },
  { name: 'Actualités', path: '/news' },
  { name: 'Événements', path: '/events' },
  { name: 'Galerie', path: '/gallery' }
]

// Vérifie si le lien est actif
const isActive = (path: string) => {
  if (path === '/') {
    return route.path === '/'
  }
  return route.path.startsWith(path)
}

// Ferme le menu au changement de route
watch(() => route.path, () => {
  isMenuOpen.value = false
})
</script>
