<template>
  <div>
    <header class="mb-8">
      <h2 class="text-2xl font-bold text-gray-800">Tableau de bord</h2>
    </header>

    <!-- Global Stats Overview -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <div class="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-gray-500 text-sm font-medium">Membres</h3>
          <div class="p-2 bg-blue-100 text-blue-600 rounded-lg">
            <IconUsers class="w-5 h-5" />
          </div>
        </div>
        <div class="flex items-baseline space-x-2">
          <span class="text-3xl font-bold text-gray-900">{{heroStats?.find(s => s.label.includes('Membre'))?.value ||
            '0'}}</span>
        </div>
      </div>

      <div class="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-gray-500 text-sm font-medium">Actualités</h3>
          <div class="p-2 bg-green-100 text-green-600 rounded-lg">
            <IconNews class="w-5 h-5" />
          </div>
        </div>
        <span class="text-3xl font-bold text-gray-900">{{ newsCount }}</span>
      </div>

      <div class="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-gray-500 text-sm font-medium">Événements</h3>
          <div class="p-2 bg-purple-100 text-purple-600 rounded-lg">
            <IconCalendarEvent class="w-5 h-5" />
          </div>
        </div>
        <span class="text-3xl font-bold text-gray-900">{{ eventsCount }}</span>
      </div>

      <div class="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-gray-500 text-sm font-medium">Partenaires</h3>
          <div class="p-2 bg-amber-100 text-amber-600 rounded-lg">
            <IconBriefcase class="w-5 h-5" />
          </div>
        </div>
        <span class="text-3xl font-bold text-gray-900">{{ partnersCount }}</span>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <!-- Fast Actions -->
      <div class="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
        <h3 class="text-lg font-bold text-gray-800 mb-6">Actions rapides</h3>
        <div class="grid grid-cols-2 sm:grid-cols-3 gap-4">
          <NuxtLink to="/admin/new"
            class="flex flex-col items-center p-4 bg-gray-50 rounded-xl hover:bg-primary-50 hover:text-primary-600 transition-all border border-transparent hover:border-primary-100">
            <IconNews class="w-8 h-8 mb-2" />
            <span class="text-sm font-medium">Nouvelle actu</span>
          </NuxtLink>
          <NuxtLink to="/admin/events"
            class="flex flex-col items-center p-4 bg-gray-50 rounded-xl hover:bg-primary-50 hover:text-primary-600 transition-all border border-transparent hover:border-primary-100">
            <IconCalendarEvent class="w-8 h-8 mb-2" />
            <span class="text-sm font-medium">Nouvel Event</span>
          </NuxtLink>
          <NuxtLink to="/admin/gallery"
            class="flex flex-col items-center p-4 bg-gray-50 rounded-xl hover:bg-primary-50 hover:text-primary-600 transition-all border border-transparent hover:border-primary-100">
            <IconPhoto class="w-8 h-8 mb-2" />
            <span class="text-sm font-medium">Ajouter Photo</span>
          </NuxtLink>
          <NuxtLink to="/admin/stats"
            class="flex flex-col items-center p-4 bg-gray-50 rounded-xl hover:bg-primary-50 hover:text-primary-600 transition-all border border-transparent hover:border-primary-100">
            <IconChartBar class="w-8 h-8 mb-2" />
            <span class="text-sm font-medium">Gérer Stats</span>
          </NuxtLink>
          <NuxtLink to="/admin/about"
            class="flex flex-col items-center p-4 bg-gray-50 rounded-xl hover:bg-primary-50 hover:text-primary-600 transition-all border border-transparent hover:border-primary-100">
            <IconInfoCircle class="w-8 h-8 mb-2" />
            <span class="text-sm font-medium">Gérer À propos</span>
          </NuxtLink>
          <NuxtLink to="/admin/users"
            class="flex flex-col items-center p-4 bg-gray-50 rounded-xl hover:bg-primary-50 hover:text-primary-600 transition-all border border-transparent hover:border-primary-100">
            <IconShieldPlus class="w-8 h-8 mb-2" />
            <span class="text-sm font-medium">Gérer Admins</span>
          </NuxtLink>
        </div>
      </div>

      <!-- Recent Content Placeholder -->
      <div class="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
        <h3 class="text-lg font-bold text-gray-800 mb-6 flex items-center">
          <IconBell class="w-5 h-5 mr-2 text-primary-500" />
          Activité récente
        </h3>
        <div class="space-y-4">
          <p class="text-gray-500 text-sm">Bienvenue sur votre tableau de bord CJPN. Ici vous pouvez gérer l'ensemble
            des contenus de votre application.</p>
          <div class="p-4 bg-primary-50 rounded-lg border border-primary-100">
            <p class="text-sm text-primary-800 font-medium">Conseil d'administration</p>
            <p class="text-sm text-primary-600">Pensez à mettre à jour les statistiques de la page d'accueil
              régulièrement pour refléter la croissance du mouvement.</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import {
  IconUsers, IconNews, IconCalendarEvent, IconBriefcase, IconPhoto, IconChartBar, IconBell, IconInfoCircle, IconShieldPlus
} from '@tabler/icons-vue'

const { data: heroStats } = await useFetch<any[]>('/api/stats')
const { data: news } = await useFetch<any[]>('/api/news')
const { data: events } = await useFetch<any[]>('/api/events')
const { data: partners } = await useFetch<any[]>('/api/partners')

const newsCount = computed(() => news.value?.length || 0)
const eventsCount = computed(() => events.value?.length || 0)
const partnersCount = computed(() => partners.value?.length || 0)

definePageMeta({
  layout: 'admin',
  middleware: 'auth'
})
</script>
