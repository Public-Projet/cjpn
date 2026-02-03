<template>
  <section class="py-16 md:py-24 bg-gradient-to-br from-primary-600 to-primary-800 relative overflow-hidden">
    <!-- Decorative elements -->
    <div
      class="absolute top-0 right-0 w-96 h-96 bg-secondary-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2">
    </div>
    <div
      class="absolute bottom-0 left-0 w-72 h-72 bg-accent-500/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2">
    </div>

    <div class="container-custom relative z-10">
      <div class="max-w-3xl mx-auto text-center">
        <!-- Icon -->
        <div class="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <IconUsers class="w-8 h-8 text-secondary-400" />
        </div>

        <!-- Title -->
        <h2 class="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
          Rejoignez le mouvement !
        </h2>

        <!-- Description -->
        <p class="text-lg text-white/80 mb-8">
          Faites partie d'une communauté de jeunes engagés pour le développement de Porto-Novo.
          Ensemble, nous pouvons faire la différence.
        </p>

        <!-- CTAs -->
        <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
          <NuxtLink to="/contact"
            class="btn bg-secondary-500 text-gray-900 hover:bg-secondary-400 focus:ring-secondary-500">
            Devenir membre
            <IconArrowRight class="w-5 h-5 ml-2" />
          </NuxtLink>
          <NuxtLink to="/about" class="btn border-2 border-white/50 text-white hover:bg-white/10">
            En savoir plus
          </NuxtLink>
        </div>

        <!-- Features -->
        <div class="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div v-for="feature in features" :key="feature.title" class="p-4">
            <div class="text-secondary-400 mb-2">
              <component :is="feature.icon" class="w-8 h-8 mx-auto" />
            </div>
            <h3 class="font-medium text-white mb-1">{{ feature.title }}</h3>
            <p class="text-sm text-white/60">{{ feature.description }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import {
  IconUsers,
  IconArrowRight,
  IconWorld,
  IconSchool,
  IconBolt
} from '@tabler/icons-vue'

const features = [
  {
    icon: IconWorld,
    title: 'Réseau',
    description: 'Connectez-vous avec d\'autres jeunes engagés'
  },
  {
    icon: IconSchool,
    title: 'Formation',
    description: 'Développez vos compétences en leadership'
  },
  {
    icon: IconBolt,
    title: 'Impact',
    description: 'Participez à des projets communautaires'
  }
]
</script>
