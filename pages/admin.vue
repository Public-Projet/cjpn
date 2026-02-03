<template>
  <div class="min-h-screen bg-gray-100 font-sans">
    <!-- Admin Layout Wrapper -->
    <NuxtPage />
  </div>
</template>

<script setup lang="ts">
// Admin root page serving as layout container
definePageMeta({
  layout: false // We use this page as the layout for children
})
</script>
