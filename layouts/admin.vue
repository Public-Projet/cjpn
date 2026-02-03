<template>
  <div class="flex h-screen bg-gray-100 overflow-hidden">
    <!-- Sidebar Overlay for mobile -->
    <div v-if="isSidebarOpen" @click="isSidebarOpen = false"
      class="fixed inset-0 bg-gray-900/50 backdrop-blur-sm z-30 lg:hidden"></div>

    <!-- Sidebar -->
    <aside
      class="fixed inset-y-0 left-0 w-64 bg-white shadow-xl z-40 transform transition-transform duration-300 lg:relative lg:translate-x-0 flex flex-col"
      :class="isSidebarOpen ? 'translate-x-0' : '-translate-x-full'">
      <div class="p-6 border-b flex justify-between items-center">
        <NuxtLink to="/" class="flex items-center space-x-3">
          <img src="/Img/logo.png" alt="CJPN Logo" class="w-8 h-8 object-contain" />
          <span class="font-heading font-bold text-lg text-gray-900">CJPN Admin</span>
        </NuxtLink>
        <button @click="isSidebarOpen = false" class="lg:hidden text-gray-500 hover:text-gray-900">
          <IconX class="w-6 h-6" />
        </button>
      </div>

      <nav class="flex-grow p-4 space-y-1 overflow-y-auto">
        <NuxtLink to="/admin" class="flex items-center px-4 py-3 rounded-lg font-medium transition-colors"
          :class="route.path === '/admin' ? 'bg-primary-50 text-primary-600' : 'text-gray-600 hover:bg-gray-50'"
          @click="isSidebarOpen = false">
          <IconLayoutDashboard class="w-5 h-5 mr-3" />
          Tableau de bord
        </NuxtLink>

        <NuxtLink to="/admin/new" class="flex items-center px-4 py-3 rounded-lg font-medium transition-colors"
          :class="route.path.startsWith('/admin/new') ? 'bg-primary-50 text-primary-600' : 'text-gray-600 hover:bg-gray-50'"
          @click="isSidebarOpen = false">
          <IconNews class="w-5 h-5 mr-3" />
          Actualités
        </NuxtLink>
        <NuxtLink to="/admin/events" class="flex items-center px-4 py-3 rounded-lg font-medium transition-colors"
          :class="route.path.startsWith('/admin/events') ? 'bg-primary-50 text-primary-600' : 'text-gray-600 hover:bg-gray-50'"
          @click="isSidebarOpen = false">
          <IconCalendarEvent class="w-5 h-5 mr-3" />
          Événements
        </NuxtLink>
        <NuxtLink to="/admin/gallery" class="flex items-center px-4 py-3 rounded-lg font-medium transition-colors"
          :class="route.path.startsWith('/admin/gallery') ? 'bg-primary-50 text-primary-600' : 'text-gray-600 hover:bg-gray-50'"
          @click="isSidebarOpen = false">
          <IconPhoto class="w-5 h-5 mr-3" />
          Galerie
        </NuxtLink>
        <NuxtLink to="/admin/participants" class="flex items-center px-4 py-3 rounded-lg font-medium transition-colors"
          :class="route.path.startsWith('/admin/participants') ? 'bg-primary-50 text-primary-600' : 'text-gray-600 hover:bg-gray-50'"
          @click="isSidebarOpen = false">
          <IconUsers class="w-5 h-5 mr-3" />
          Participants
        </NuxtLink>
        <NuxtLink to="/admin/partners" class="flex items-center px-4 py-3 rounded-lg font-medium transition-colors"
          :class="route.path.startsWith('/admin/partners') ? 'bg-primary-50 text-primary-600' : 'text-gray-600 hover:bg-gray-50'"
          @click="isSidebarOpen = false">
          <IconBriefcase class="w-5 h-5 mr-3" />
          Partenaires
        </NuxtLink>
        <NuxtLink to="/admin/contacts" class="flex items-center px-4 py-3 rounded-lg font-medium transition-colors"
          :class="route.path.startsWith('/admin/contacts') ? 'bg-primary-50 text-primary-600' : 'text-gray-600 hover:bg-gray-50'"
          @click="isSidebarOpen = false">
          <IconMessage class="w-5 h-5 mr-3" />
          Messages
        </NuxtLink>
        <NuxtLink to="/admin/stats" class="flex items-center px-4 py-3 rounded-lg font-medium transition-colors"
          :class="route.path === '/admin/stats' ? 'bg-primary-50 text-primary-600' : 'text-gray-600 hover:bg-gray-50'"
          @click="isSidebarOpen = false">
          <IconChartBar class="w-5 h-5 mr-3" />
          Statistiques
        </NuxtLink>
        <NuxtLink to="/admin/profile" class="flex items-center px-4 py-3 rounded-lg font-medium transition-colors"
          :class="route.path === '/admin/profile' ? 'bg-primary-50 text-primary-600' : 'text-gray-600 hover:bg-gray-50'"
          @click="isSidebarOpen = false">
          <IconUserCircle class="w-5 h-5 mr-3" />
          Mon Profil
        </NuxtLink>
        <NuxtLink to="/admin/about" class="flex items-center px-4 py-3 rounded-lg font-medium transition-colors"
          :class="route.path === '/admin/about' ? 'bg-primary-50 text-primary-600' : 'text-gray-600 hover:bg-gray-50'"
          @click="isSidebarOpen = false">
          <IconInfoCircle class="w-5 h-5 mr-3" />
          À propos
        </NuxtLink>
        <NuxtLink to="/admin/terms" class="flex items-center px-4 py-3 rounded-lg font-medium transition-colors"
          :class="route.path === '/admin/terms' ? 'bg-primary-50 text-primary-600' : 'text-gray-600 hover:bg-gray-50'"
          @click="isSidebarOpen = false">
          <IconFileText class="w-5 h-5 mr-3" />
          CGU
        </NuxtLink>
        <NuxtLink v-if="user?.role === 'super_admin'" to="/admin/users"
          class="flex items-center px-4 py-3 rounded-lg font-medium transition-colors"
          :class="route.path === '/admin/users' ? 'bg-primary-50 text-primary-600' : 'text-gray-600 hover:bg-gray-50'"
          @click="isSidebarOpen = false">
          <IconShieldPlus class="w-5 h-5 mr-3" />
          Admins
        </NuxtLink>
      </nav>

      <div class="p-4 border-t">
        <button @click="logout"
          class="flex items-center w-full px-4 py-2 text-gray-600 hover:text-red-600 transition-colors">
          <IconLogout class="w-5 h-5 mr-3" />
          Déconnexion
        </button>
      </div>
    </aside>

    <!-- Main Content -->
    <main class="flex-grow overflow-y-auto bg-gray-50 flex flex-col relative">
      <!-- Fixed Header Wrapper -->
      <header
        class="sticky top-0 z-20 bg-white/80 backdrop-blur-md border-b border-gray-100 px-4 sm:px-8 py-4 flex justify-between items-center h-20">
        <div class="flex items-center">
          <button @click="isSidebarOpen = true" class="lg:hidden mr-4 p-2 rounded-lg hover:bg-gray-100 text-gray-600">
            <IconMenu2 class="w-6 h-6" />
          </button>
          <h1 class="text-xs sm:text-sm font-medium text-gray-500 truncate max-w-[120px] sm:max-w-none">CJPN Admin
            Portal</h1>
        </div>

        <div class="relative">
          <button @click="isProfileMenuOpen = !isProfileMenuOpen"
            class="flex items-center space-x-2 sm:space-x-3 focus:outline-none group">
            <div class="text-right hidden md:block">
              <p class="text-sm font-semibold text-gray-900 leading-none mb-1">{{ user?.name }} {{ user?.surname }}</p>
              <p class="text-xs text-gray-500 leading-none italic">Gestionnaire</p>
            </div>
            <div
              class="w-8 h-8 sm:w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center text-primary-600 overflow-hidden ring-2 ring-transparent group-hover:ring-primary-500 transition-all">
              <IconUser class="w-5 h-5 sm:w-6 h-6" />
            </div>
            <IconChevronDown class="w-4 h-4 text-gray-400 transition-transform duration-200"
              :class="{ 'rotate-180': isProfileMenuOpen }" />
          </button>

          <!-- Dropdown Menu -->
          <Transition enter-active-class="transition duration-100 ease-out"
            enter-from-class="transform scale-95 opacity-0" enter-to-class="transform scale-100 opacity-100"
            leave-active-class="transition duration-75 ease-in" leave-from-class="transform scale-100 opacity-100"
            leave-to-class="transform scale-95 opacity-0">
            <div v-if="isProfileMenuOpen"
              class="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-1 border border-gray-100 z-50">
              <div class="px-4 py-3 border-b border-gray-100">
                <p class="text-sm font-medium text-gray-900">Mon Compte</p>
                <p class="text-xs text-gray-500 truncate">{{ user?.email }}</p>
              </div>

              <NuxtLink to="/admin/profile" class="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                @click="isProfileMenuOpen = false">
                <IconUser class="w-4 h-4 mr-3 text-gray-400" />
                Profil
              </NuxtLink>

              <div class="border-t border-gray-100 mt-1 pt-1">
                <button @click="logout" class="flex w-full items-center px-4 py-2 text-sm text-red-600 hover:bg-red-50">
                  <IconLogout class="w-4 h-4 mr-3" />
                  Déconnexion
                </button>
              </div>
            </div>
          </Transition>

          <!-- Overlay to close menu -->
          <div v-if="isProfileMenuOpen" @click="isProfileMenuOpen = false"
            class="fixed inset-0 z-40 bg-transparent cursor-default"></div>
        </div>
      </header>

      <div class="p-4 sm:p-8">
        <slot />
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import {
  IconLayoutDashboard, IconNews, IconCalendarEvent,
  IconPhoto, IconLogout, IconUser, IconChevronDown, IconSettings, IconUsers, IconBriefcase, IconMessage, IconChartBar, IconUserCircle, IconInfoCircle, IconShieldPlus, IconFileText,
  IconMenu2, IconX
} from '@tabler/icons-vue'

const isProfileMenuOpen = ref(false)
const isSidebarOpen = ref(false)

const { user, logout } = useAuth()
const route = useRoute()

// Close sidebar on navigation only on mobile
watch(() => route.path, () => {
  if (process.client && window.innerWidth < 1024) {
    isSidebarOpen.value = false
  }
})
</script>
