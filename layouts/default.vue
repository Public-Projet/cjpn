<template>
  <div class="min-h-screen flex flex-col">
    <LayoutHeader />

    <!-- Main Content -->
    <main class="flex-grow">
      <slot />
    </main>

    <LayoutFooter />
  </div>
</template>
