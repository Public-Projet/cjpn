<template>
  <section v-if="partners?.length" class="py-16 bg-white">
    <div class="container-custom text-center">
      <h2 class="text-2xl md:text-3xl font-heading font-bold text-gray-900 mb-4">
        Nos Partenaires
      </h2>
      <p class="text-gray-600 max-w-2xl mx-auto mb-12">
        Ils nous soutiennent et participent activement au développement de la jeunesse de Porto-Novo.
      </p>

      <div class="flex flex-wrap justify-center items-center gap-8 md:gap-16">
        <a v-for="ptr in partners" :key="ptr.id" :href="ptr.website || '#'" :target="ptr.website ? '_blank' : undefined"
          class="block group transition-transform hover:scale-105" :title="ptr.name">
          <img :src="ptr.logo" :alt="ptr.name"
            class="h-12 md:h-16 w-auto grayscale group-hover:grayscale-0 opacity-60 group-hover:opacity-100 transition-all duration-300" />
        </a>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const { data: partners } = await useFetch('/api/partners')
</script>
