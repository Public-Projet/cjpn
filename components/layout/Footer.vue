<template>
  <footer class="bg-gray-900 text-white">
    <!-- Main Footer -->
    <div class="container-custom py-12 md:py-16">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
        <!-- About CJPN -->
        <div class="lg:col-span-2">
          <div class="flex items-center space-x-2 mb-4">
            <img src="/Img/logo.png" alt="CJPN Logo" class="w-10 h-10 rounded-full bg-white object-contain p-0.5" />
            <span class="font-heading font-bold text-xl">CJPN</span>
          </div>
          <p class="text-gray-400 mb-6 max-w-md">
            Le Creuset des Jeunes de Porto-Novo rassemble les jeunes dynamiques pour bâtir
            une communauté engagée, responsable et actrice du développement durable.
          </p>
          <!-- Social Links -->
          <div class="flex space-x-4">
            <a v-for="social in socialLinks" :key="social.name" :href="social.url" target="_blank"
              rel="noopener noreferrer"
              class="w-10 h-10 rounded-full bg-gray-800 hover:bg-primary-500 flex items-center justify-center transition-colors duration-200"
              :aria-label="social.name">
              <component :is="social.icon" class="w-5 h-5" />
            </a>
          </div>
        </div>

        <!-- Quick Links -->
        <div>
          <h3 class="font-heading font-bold text-lg mb-4">Liens rapides</h3>
          <ul class="space-y-3">
            <li v-for="link in quickLinks" :key="link.path">
              <NuxtLink :to="link.path" class="text-gray-400 hover:text-secondary-500 transition-colors duration-200">
                {{ link.name }}
              </NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Contact Info -->
        <div>
          <h3 class="font-heading font-bold text-lg mb-4">Contact</h3>
          <ul class="space-y-3 text-gray-400">
            <li class="flex items-start space-x-3">
              <IconMapPin class="w-5 h-5 text-primary-500 mt-0.5 flex-shrink-0" />
              <span>Porto-Novo, Bénin</span>
            </li>
            <li class="flex items-start space-x-3">
              <IconMail class="w-5 h-5 text-primary-500 mt-0.5 flex-shrink-0" />
              <span>cjpn2025@gmail.com</span>
            </li>
            <li class="flex items-start space-x-3">
              <IconPhone class="w-5 h-5 text-primary-500 mt-0.5 flex-shrink-0" />
              <span>+229 016801065</span>
            </li>
          </ul>
        </div>
      </div>
    </div>

    <!-- Copyright -->
    <div class="border-t border-gray-800">
      <div class="container-custom py-6 flex flex-col md:flex-row items-center justify-between text-sm text-gray-500">
        <p>© {{ currentYear }} CJPN - Creuset des Jeunes de Porto-Novo. Tous droits réservés.</p>
        <p class="mt-2 md:mt-0">Fait avec ❤️ pour la jeunesse béninoise</p>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import {
  IconBrandFacebook, IconBrandInstagram,
  IconBrandTwitter, IconMapPin, IconMail, IconPhone
} from '@tabler/icons-vue'

const currentYear = new Date().getFullYear()

const quickLinks = [
  { name: 'À propos', path: '/about' },
  { name: 'Actualités', path: '/news' },
  { name: 'Événements', path: '/events' },
  { name: 'Galerie', path: '/gallery' },
  { name: 'Contact', path: '/contact' }
]

const socialLinks = [
  {
    name: 'Facebook',
    url: 'https://www.facebook.com/profile.php?id=61579938172927',
    icon: IconBrandFacebook
  },
  {
    name: 'Instagram',
    url: '#',
    icon: IconBrandInstagram
  },
  {
    name: 'Twitter',
    url: '#',
    icon: IconBrandTwitter
  }
]
</script>
