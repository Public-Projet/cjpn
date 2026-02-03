<template>
  <div>
    <header class="mb-8">
      <h2 class="text-2xl font-bold text-gray-800">Mon Profil</h2>
      <p class="text-gray-500 text-sm mt-1">Gérez vos informations personnelles et vos identifiants.</p>
    </header>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <!-- Profile Info -->
      <div class="lg:col-span-2 space-y-6">
        <div class="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div class="p-6 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
            <h3 class="font-bold text-gray-800 flex items-center">
              <IconUser class="w-5 h-5 mr-2 text-primary-500" />
              Informations Personnelles
            </h3>
          </div>
          <div class="p-6">
            <form @submit.prevent="updateProfile" class="space-y-6">
              <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Prénom</label>
                  <input v-model="form.name" type="text" required
                    class="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all" />
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Nom de famille</label>
                  <input v-model="form.surname" type="text" required
                    class="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all" />
                </div>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Adresse Email</label>
                <input v-model="form.email" type="email" required
                  class="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all" />
              </div>

              <div class="flex justify-end pt-4">
                <button type="submit" :disabled="loading"
                  class="btn bg-primary-600 text-white hover:bg-primary-700 disabled:opacity-50 flex items-center shadow-sm">
                  <IconCircleCheck v-if="!loading" class="w-4 h-4 mr-2" />
                  <IconLoader2 v-else class="w-4 h-4 mr-2 animate-spin" />
                  Mettre à jour le profil
                </button>
              </div>
            </form>
          </div>
        </div>

        <!-- Security / Password -->
        <div class="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div class="p-6 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
            <h3 class="font-bold text-gray-800 flex items-center">
              <IconLock class="w-5 h-5 mr-2 text-secondary-500" />
              Sécurité du compte
            </h3>
          </div>
          <div class="p-6">
            <form @submit.prevent="updatePassword" class="space-y-6">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Mot de passe actuel</label>
                <div class="relative">
                  <input v-model="passwordForm.currentPassword" :type="showPwd.current ? 'text' : 'password'" required
                    class="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all" />
                  <button type="button" @click="showPwd.current = !showPwd.current"
                    class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                    <IconEye v-if="!showPwd.current" class="w-5 h-5" />
                    <IconEyeOff v-else class="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Nouveau mot de passe</label>
                  <div class="relative">
                    <input v-model="passwordForm.newPassword" :type="showPwd.new ? 'text' : 'password'" required
                      class="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all" />
                    <button type="button" @click="showPwd.new = !showPwd.new"
                      class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                      <IconEye v-if="!showPwd.new" class="w-5 h-5" />
                      <IconEyeOff v-else class="w-5 h-5" />
                    </button>
                  </div>
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Confirmer le nouveau mot de passe</label>
                  <div class="relative">
                    <input v-model="passwordForm.confirmPassword" :type="showPwd.confirm ? 'text' : 'password'" required
                      class="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all" />
                    <button type="button" @click="showPwd.confirm = !showPwd.confirm"
                      class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                      <IconEye v-if="!showPwd.confirm" class="w-5 h-5" />
                      <IconEyeOff v-else class="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>

              <div class="flex justify-end pt-4">
                <button type="submit" :disabled="loadingPwd"
                  class="btn bg-gray-800 text-white hover:bg-gray-900 disabled:opacity-50 flex items-center shadow-sm">
                  <IconKey v-if="!loadingPwd" class="w-4 h-4 mr-2" />
                  <IconLoader2 v-else class="w-4 h-4 mr-2 animate-spin" />
                  Changer le mot de passe
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      <!-- User Summary / Card -->
      <div class="space-y-6">
        <div class="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden text-center p-8">
          <div
            class="w-24 h-24 bg-primary-100 rounded-full flex items-center justify-center text-primary-600 mx-auto mb-4 border-4 border-white shadow-md">
            <IconUser class="w-12 h-12" />
          </div>
          <h4 class="text-xl font-bold text-gray-900 leading-tight">{{ user?.name }} {{ user?.surname }}</h4>
          <p class="text-sm text-gray-500 mb-6 italic">{{ user?.email }}</p>
          <div class="inline-flex items-center px-3 py-1 rounded-full bg-primary-100 text-primary-600 text-xs font-bold uppercase tracking-wider">
            Administrateur
          </div>
        </div>

        <div class="bg-amber-50 border-l-4 border-amber-400 p-4">
          <div class="flex">
            <div class="flex-shrink-0">
              <IconAlertTriangle class="h-5 w-5 text-amber-400" />
            </div>
            <div class="ml-3">
              <p class="text-sm text-amber-700">
                <span class="font-bold">Attention :</span> Après avoir changé votre email ou votre mot de passe, vous resterez connecté mais vos prochains identifiants seront mis à jour.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import {
  IconUser, IconLock, IconCircleCheck, IconLoader2, IconEye, IconEyeOff, IconKey, IconAlertTriangle
} from '@tabler/icons-vue'

const { user, fetchUser } = useAuth()

const loading = ref(false)
const loadingPwd = ref(false)

const form = ref({
  name: user.value?.name || '',
  surname: user.value?.surname || '',
  email: user.value?.email || ''
})

const passwordForm = ref({
  currentPassword: '',
  newPassword: '',
  confirmPassword: ''
})

const showPwd = ref({
  current: false,
  new: false,
  confirm: false
})

const updateProfile = async () => {
  loading.value = true
  try {
    const res = await $fetch('/api/auth/profile', {
      method: 'POST',
      body: {
        name: form.value.name,
        surname: form.value.surname,
        email: form.value.email
      }
    })
    await fetchUser() // Refresh session
    alert('Profil mis à jour avec succès')
  } catch (error: any) {
    alert(error.data?.statusMessage || 'Une erreur est survenue')
  } finally {
    loading.value = false
  }
}

const updatePassword = async () => {
  if (passwordForm.value.newPassword !== passwordForm.value.confirmPassword) {
    return alert('Les nouveaux mots de passe ne correspondent pas')
  }

  loadingPwd.value = true
  try {
    await $fetch('/api/auth/profile', {
      method: 'POST',
      body: {
        currentPassword: passwordForm.value.currentPassword,
        newPassword: passwordForm.value.newPassword
      }
    })
    passwordForm.value = {
      currentPassword: '',
      newPassword: '',
      confirmPassword: ''
    }
    alert('Mot de passe changé avec succès')
  } catch (error: any) {
    alert(error.data?.statusMessage || 'Une erreur est survenue')
  } finally {
    loadingPwd.value = false
  }
}

definePageMeta({
  layout: 'admin',
  middleware: 'auth'
})
</script>
