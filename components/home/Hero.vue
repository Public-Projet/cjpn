<template>
  <section class="relative min-h-[85vh] flex items-center overflow-hidden">
    <!-- Background -->
    <div class="absolute inset-0 bg-gradient-to-br from-primary-500 via-primary-600 to-primary-800">
      <!-- Decorative circles -->
      <div class="absolute top-20 left-10 w-72 h-72 bg-secondary-500/20 rounded-full blur-3xl"></div>
      <div class="absolute bottom-20 right-10 w-96 h-96 bg-accent-500/20 rounded-full blur-3xl"></div>
      <div
        class="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-400/10 rounded-full blur-3xl">
      </div>
    </div>

    <!-- Pattern overlay -->
    <div class="absolute inset-0 opacity-10"
      style="background-image: url('data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E');">
    </div>

    <!-- Content -->
    <div class="container-custom relative z-10">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <!-- Text Column -->
        <div class="max-w-3xl">
          <!-- Badge -->
          <div
            class="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-white/90 text-sm mb-6 animate-fade-in">
            <span class="w-2 h-2 bg-secondary-500 rounded-full mr-2 animate-pulse"></span>
            Association de Jeunesse • Porto-Novo, Bénin
          </div>

          <!-- Title -->
          <h1 class="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 animate-slide-up">
            Creuset des Jeunes
            <span class="block text-secondary-400">de Porto-Novo</span>
          </h1>

          <!-- Description -->
          <p class="text-lg md:text-xl text-white/80 mb-8 max-w-xl animate-slide-up" style="animation-delay: 0.1s;">
            Ensemble, construisons une jeunesse engagée, responsable et actrice du développement durable de notre
            communauté.
          </p>

          <!-- CTAs -->
          <div class="flex flex-col sm:flex-row gap-4 animate-slide-up" style="animation-delay: 0.2s;">
            <NuxtLink to="/about" class="btn bg-white text-primary-600 hover:bg-gray-100 focus:ring-white">
              Découvrir le CJPN
              <IconArrowRight class="w-5 h-5 ml-2" />
            </NuxtLink>
            <NuxtLink to="/contact" class="btn border-2 border-white/50 text-white hover:bg-white/10">
              Nous rejoindre
            </NuxtLink>
          </div>

          <!-- Stats -->
          <div class="mt-12 grid grid-cols-3 gap-6 max-w-md animate-fade-in" style="animation-delay: 0.3s;">
            <div v-for="stat in stats" :key="stat.label" class="text-center">
              <div class="text-3xl md:text-4xl font-bold text-white">{{ stat.value }}</div>
              <div class="text-white/60 text-sm mt-1">{{ stat.label }}</div>
            </div>
          </div>
        </div>

        <!-- Image Column -->
        <div class="hidden lg:block relative animate-fade-in" style="animation-delay: 0.4s;">
          <div
            class="relative rounded-2xl overflow-hidden shadow-2xl transform rotate-2 hover:rotate-0 transition-transform duration-500">
            <img
              src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
              alt="Jeunesse engagée" class="w-full h-auto object-cover" />
            <div class="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
          </div>

          <!-- Floating elements -->
          <div class="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-lg transform -rotate-3 animate-float">
            <div class="flex items-center space-x-2">
              <div class="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                <IconUsers class="w-6 h-6 text-primary-600" />
              </div>
              <div>
                <p class="text-sm font-bold text-gray-900">Communauté</p>
                <p class="text-xs text-gray-500">Engagée & Solidaire</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Scroll indicator -->
    <div class="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce-slow">
      <IconArrowDown class="w-6 h-6 text-white/50" />
    </div>
  </section>
</template>

<script setup lang="ts">
import { IconArrowRight, IconArrowDown, IconUsers } from '@tabler/icons-vue'

const { data: stats } = await useFetch('/api/stats')
</script>
