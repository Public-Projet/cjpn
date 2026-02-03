<template>
  <div>
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
    <UiAppToast />
  </div>
</template>

<script setup lang="ts">
const heroImagePath = "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&q=80&w=1200";
const baseUrl = "https://cjpn.bj";

useHead({
  titleTemplate: '%s | CJPN',
  meta: [
    {
      key: 'description',
      name: 'description',
      content: 'Le Creuset des Jeunes de Porto-Novo (CJPN) est une association dynamique engagée dans le développement durable, la culture et la citoyenneté à Porto-Novo, Bénin.'
    },

    // Open Graph (Facebook, LinkedIn)
    { property: 'og:title', content: 'CJPN - Creuset des Jeunes de Porto-Novo' },
    { property: 'og:description', content: 'Rejoignez le CJPN pour bâtir une jeunesse engagée et actrice du changement à Porto-Novo.' },
    { property: 'og:image', content: heroImagePath },
    { property: 'og:url', content: baseUrl },
    { property: 'og:type', content: 'website' },
    { property: 'og:locale', content: 'fr_FR' },

    // Twitter Card
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: 'CJPN - Engagement & Développement' },
    { name: 'twitter:description', content: 'Association de jeunesse à Porto-Novo œuvrant pour le développement local.' },
    { name: 'twitter:image', content: heroImagePath },
  ],
  link: [
    { rel: 'icon', type: 'image/png', href: '/favicon.ico' },
    { rel: 'canonical', href: baseUrl }
  ]
});
</script>