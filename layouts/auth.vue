<template>
  <div class="relative min-h-screen flex items-center justify-center p-4 font-sans overflow-hidden bg-slate-900">
    <!-- Animated background elements -->
    <div class="absolute inset-0 z-0 overflow-hidden">
      <!-- Deep Green Gradient -->
      <div class="absolute inset-0 bg-gradient-to-br from-primary-900 via-primary-800 to-green-950"></div>

      <!-- Animated Blobs -->
      <div
        class="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-primary-600/30 rounded-full blur-[120px] animate-pulse">
      </div>
      <div
        class="absolute -bottom-[10%] -right-[10%] w-[50%] h-[50%] bg-secondary-500/20 rounded-full blur-[120px] animate-pulse"
        style="animation-delay: 2s"></div>

      <!-- Subtle Pattern Overlay -->
      <div class="absolute inset-0 opacity-[0.03] pointer-events-none"
        style="background-image: url('data:image/svg+xml,%3Csvg width=&quot;60&quot; height=&quot;60&quot; viewBox=&quot;0 0 60 60&quot; xmlns=&quot;http://www.w3.org/2000/svg&quot;%3E%3Cg fill=&quot;none&quot; fill-rule=&quot;evenodd&quot;%3E%3Cg fill=&quot;%23ffffff&quot; fill-opacity=&quot;1&quot;%3E%3Cpath d=&quot;M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z&quot;/%3E%3C/g%3E%3C/g%3E%3C/svg%3E');">
      </div>
    </div>

    <!-- Content Container -->
    <div class="relative z-10 w-full max-w-5xl grid lg:grid-cols-2 gap-8 items-center">
      <!-- Branding Side (Hidden on mobile) -->
      <div class="hidden lg:flex flex-col text-white px-8">
        <NuxtLink to="/" class="inline-flex items-center mb-10 group w-fit">
          <div class="relative">
            <div
              class="absolute inset-0 bg-white/20 blur-xl rounded-full scale-150 group-hover:bg-white/30 transition-all duration-500">
            </div>
            <img src="/Img/logo.png" alt="CJPN Logo"
              class="relative h-20 w-auto p-2 bg-white rounded-2xl shadow-2xl transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-500" />
          </div>
          <div class="ml-6">
            <h2 class="text-3xl font-extrabold font-heading tracking-tight drop-shadow-lg">CJPN</h2>
            <p class="text-primary-100 text-sm font-medium tracking-wide">Creuset des Jeunes de Porto-Novo</p>
          </div>
        </NuxtLink>

        <h1 class="text-5xl font-black font-heading mb-8 leading-[1.15] tracking-tight">
          Bâtissons ensemble <br />
          <span class="text-secondary-400 drop-shadow-[0_0_15px_rgba(255,202,40,0.3)]">l'avenir de notre
            jeunesse.</span>
        </h1>

        <div class="space-y-6">
          <div
            class="flex items-start gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-colors duration-300">
            <div class="w-12 h-12 rounded-xl bg-primary-500/20 flex items-center justify-center shrink-0">
              <span class="text-2xl">🌍</span>
            </div>
            <div>
              <h3 class="font-bold text-lg mb-1">Impact Local</h3>
              <p class="text-primary-100/80 text-sm leading-relaxed">Plus de 500 jeunes accompagnés dans leurs projets
                structurants à Porto-Novo.</p>
            </div>
          </div>

          <div
            class="flex items-start gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-colors duration-300">
            <div class="w-12 h-12 rounded-xl bg-secondary-400/20 flex items-center justify-center shrink-0">
              <span class="text-2xl">🤝</span>
            </div>
            <div>
              <h3 class="font-bold text-lg mb-1">Communauté Solidaire</h3>
              <p class="text-primary-100/80 text-sm leading-relaxed">Un réseau dynamique dévoué à l'innovation sociale
                et au développement durable.</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Auth Card -->
      <div class="w-full max-w-[480px] mx-auto">
        <div
          class="bg-white/95 backdrop-blur-xl px-6 py-8 lg:px-10 lg:py-10 rounded-[2.5rem] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] border border-white/20">
          <!-- Mobile Branding -->
          <div class="lg:hidden flex flex-col items-center mb-4">
            <NuxtLink to="/">
              <img src="/Img/logo.png" alt="CJPN" class="h-20 w-auto mb-4 bg-white p-2 rounded-2xl shadow-xl" />
            </NuxtLink>
            <h2 class="text-2xl font-black font-heading text-gray-900 border-b-4 border-primary-500 pb-1">Espace Membre
            </h2>
          </div>

          <!-- Card Header -->
          <div class="mb-5 text-center lg:text-left">
            <h2 class="text-3xl font-black font-heading text-gray-900 mb-2 leading-tight">Bon retour parmi nous 👋</h2>
            <p class="text-gray-500 font-medium">Connectez-vous pour accéder à votre univers CJPN</p>
          </div>

          <div class="relative">
            <slot />
          </div>

          <p class="mt-2 text-center text-xs text-gray-400 font-medium leading-relaxed">
            En continuant, vous acceptez nos <br />
            <NuxtLink to="/terms"
              class="text-primary-600 hover:text-primary-700 font-bold underline underline-offset-4 decoration-primary-200 hover:decoration-primary-600 transition-all">
              conditions
              d'utilisation</NuxtLink>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.bg-primary-900 {
  background-color: #0D3D12;
}

.bg-primary-800 {
  background-color: #1B5E20;
}

.bg-primary-600 {
  background-color: #2E7D32;
}

.text-primary-100 {
  color: #C8E6C9;
}

.text-secondary-400 {
  color: #FFCA28;
}

.bg-secondary-500 {
  background-color: #FFC107;
}

/* Custom extra-smooth transitions */
* {
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
}

@keyframes pulse {

  0%,
  100% {
    opacity: 0.3;
    transform: scale(1);
  }

  50% {
    opacity: 0.5;
    transform: scale(1.1);
  }
}

.animate-pulse {
  animation: pulse 8s infinite ease-in-out;
}
</style>
