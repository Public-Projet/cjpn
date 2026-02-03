<template>
  <div>
    <!-- Hero Section -->
    <section class="bg-gradient-to-br from-primary-500 to-primary-700 py-20 md:py-28">
      <div class="container-custom">
        <div class="max-w-3xl">
          <h1 class="text-4xl md:text-5xl font-heading font-bold text-white mb-6">
            À propos du CJPN
          </h1>
          <p class="text-xl text-white/80">
            Une association de jeunesse dynamique œuvrant pour le développement communautaire
            et la valorisation des talents à Porto-Novo.
          </p>
        </div>
      </div>
    </section>

    <!-- Mission, Vision, Values -->
    <section class="py-16 md:py-24 bg-white">
      <div class="container-custom">
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <!-- Mission -->
          <div class="bg-gradient-to-br from-primary-50 to-primary-100 rounded-2xl p-8">
            <div class="w-14 h-14 bg-primary-500 rounded-xl flex items-center justify-center mb-6">
              <IconTarget class="w-7 h-7 text-white" />
            </div>
            <h2 class="text-2xl font-heading font-bold text-gray-900 mb-4">Notre Mission</h2>
            <p class="text-gray-600">
              Rassembler les jeunes dynamiques de Porto-Novo autour d'objectifs fédérateurs :
              culture, innovation et solidarité. Nous créons un espace où chaque jeune peut
              s'engager concrètement pour sa communauté.
            </p>
          </div>

          <!-- Vision -->
          <div class="bg-gradient-to-br from-secondary-50 to-secondary-100 rounded-2xl p-8">
            <div class="w-14 h-14 bg-secondary-500 rounded-xl flex items-center justify-center mb-6">
              <IconEye class="w-7 h-7 text-gray-900" />
            </div>
            <h2 class="text-2xl font-heading font-bold text-gray-900 mb-4">Notre Vision</h2>
            <p class="text-gray-600">
              Inspirer une jeunesse responsable, actrice de développement durable.
              Nous rêvons d'une Porto-Novo où chaque jeune est un leader capable de
              transformer positivement sa communauté.
            </p>
          </div>

          <!-- Values -->
          <div class="bg-gradient-to-br from-accent-50 to-accent-100 rounded-2xl p-8">
            <div class="w-14 h-14 bg-accent-500 rounded-xl flex items-center justify-center mb-6">
              <IconHeart class="w-7 h-7 text-white" />
            </div>
            <h2 class="text-2xl font-heading font-bold text-gray-900 mb-4">Nos Valeurs</h2>
            <ul class="text-gray-600 space-y-2">
              <li class="flex items-center">
                <span class="w-2 h-2 bg-accent-500 rounded-full mr-3"></span>
                Solidarité et fraternité
              </li>
              <li class="flex items-center">
                <span class="w-2 h-2 bg-accent-500 rounded-full mr-3"></span>
                Engagement citoyen
              </li>
              <li class="flex items-center">
                <span class="w-2 h-2 bg-accent-500 rounded-full mr-3"></span>
                Respect du patrimoine
              </li>
              <li class="flex items-center">
                <span class="w-2 h-2 bg-accent-500 rounded-full mr-3"></span>
                Excellence et innovation
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- Team Section -->
    <section class="py-16 md:py-24 bg-gray-50">
      <div class="container-custom">
        <div class="text-center mb-12">
          <h2 class="section-title">Notre Équipe</h2>
          <p class="section-subtitle">
            Des jeunes engagés qui portent la vision du CJPN avec passion et détermination
          </p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <div v-for="member in (team || [])" :key="member.id"
            class="bg-white rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-shadow duration-300">
            <!-- Avatar -->
            <div
              class="w-24 h-24 mx-auto mb-4 bg-gradient-to-br from-primary-200 to-secondary-200 rounded-full flex items-center justify-center">
              <span class="text-3xl font-bold text-primary-600">
                {{ member.name.charAt(0) }}
              </span>
            </div>

            <!-- Name -->
            <h3 class="text-xl font-heading font-bold text-gray-900 mb-1">
              {{ member.name }}
            </h3>

            <!-- Role -->
            <p class="text-primary-500 font-medium mb-3">{{ member.role }}</p>

            <!-- Bio -->
            <p class="text-gray-600 text-sm">{{ member.bio }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Timeline Section -->
    <section class="py-16 md:py-24 bg-white">
      <div class="container-custom">
        <div class="text-center mb-12">
          <h2 class="section-title">Notre Histoire</h2>
          <p class="section-subtitle">
            Quelques moments clés de l'évolution du CJPN
          </p>
        </div>

        <div class="max-w-3xl mx-auto">
          <div class="relative">
            <!-- Timeline line -->
            <div class="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-primary-200 transform md:-translate-x-1/2">
            </div>

            <!-- Timeline items -->
            <div class="space-y-12">
              <div v-for="(event, index) in (timeline || [])" :key="event.year"
                class="relative flex items-start md:items-center"
                :class="index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'">
                <!-- Dot -->
                <div
                  class="absolute left-4 md:left-1/2 w-4 h-4 bg-primary-500 rounded-full transform -translate-x-1/2 border-4 border-white shadow z-10">
                </div>

                <!-- Content -->
                <div class="ml-12 md:ml-0 md:w-1/2 bg-gray-50 rounded-xl p-6"
                  :class="index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'">
                  <div
                    class="inline-block px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-bold mb-2">
                    {{ event.year }}
                  </div>
                  <h3 class="text-lg font-heading font-bold text-gray-900 mb-2">{{ event.title }}</h3>
                  <p class="text-gray-600 text-sm">{{ event.description }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <HomeCtaSection />
  </div>
</template>

<script setup lang="ts">
import { IconTarget, IconEye, IconHeart } from '@tabler/icons-vue'

interface TeamMember {
  id: number
  name: string
  role: string
  bio: string
}

interface TimelineEvent {
  year: string
  title: string
  description: string
}

const { data: team } = await useFetch<TeamMember[]>('/api/about/team')
const { data: timeline } = await useFetch<TimelineEvent[]>('/api/about/history')

useHead({
  title: 'À propos - CJPN',
  meta: [
    {
      name: 'description',
      content: 'Découvrez le Creuset des Jeunes de Porto-Novo : notre mission, notre vision, nos valeurs et notre équipe engagée pour le développement de la jeunesse béninoise.'
    }
  ]
})
</script>
