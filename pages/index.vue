<template>
  <HomeHero />
  <HomeNewsPreview />
  <HomeEventsPreview />
  <HomePartners />
  <HomeCtaSection />
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'default'
})

useHead({
  title: 'CJPN - Creuset des Jeunes de Porto-Novo',
  meta: [
    {
      name: 'description',
      content: 'Bienvenue sur le site officiel du CJPN. Découvrez nos actions, événements et actualités pour le développement de la jeunesse de Porto-Novo.'
    }
  ]
})
</script>
