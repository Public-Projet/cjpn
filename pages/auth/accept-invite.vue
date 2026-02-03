<template>
  <div class="min-h-screen bg-gray-50 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
    <div class="sm:mx-auto sm:w-full sm:max-w-md text-center">
      <img src="/Img/logo.png" alt="CJPN" class="mx-auto h-16 w-auto" />
      <h2 class="mt-6 text-3xl font-heading font-extrabold text-gray-900 uppercase">
        Rejoindre l'Administration
      </h2>
      <p class="mt-2 text-sm text-gray-600">
        Complétez votre profil pour activer votre accès administrateur.
      </p>
    </div>

    <div class="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
      <div class="bg-white py-8 px-4 shadow-2xl rounded-3xl border border-gray-100 sm:px-10">
        <form @submit.prevent="acceptInvite" class="space-y-6">
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-gray-700">Prénom</label>
              <input v-model="form.name" type="text" required
                class="mt-1 block w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none" />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700">Nom</label>
              <input v-model="form.surname" type="text" required
                class="mt-1 block w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none" />
            </div>
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700">Mot de passe</label>
            <div class="mt-1 relative">
              <input v-model="form.password" :type="showPwd ? 'text' : 'password'" required
                class="block w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none" />
              <button type="button" @click="showPwd = !showPwd"
                class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                <IconEye v-if="!showPwd" class="w-5 h-5" />
                <IconEyeOff v-else class="w-5 h-5" />
              </button>
            </div>
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700">Confirmer le mot de passe</label>
            <input v-model="form.confirmPassword" :type="showPwd ? 'text' : 'password'" required
              class="mt-1 block w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none" />
          </div>

          <div v-if="error"
            class="p-4 bg-red-50 text-red-700 text-sm rounded-xl border border-red-100 flex items-center">
            <IconAlertCircle class="w-5 h-5 mr-2" />
            {{ error }}
          </div>

          <button type="submit" :disabled="loading"
            class="w-full flex justify-center py-3 px-4 border border-transparent rounded-xl shadow-lg text-sm font-bold text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-all disabled:opacity-50">
            <IconLoader2 v-if="loading" class="w-5 h-5 animate-spin mr-2" />
            Activer mon compte
          </button>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { IconEye, IconEyeOff, IconAlertCircle, IconLoader2 } from '@tabler/icons-vue'

definePageMeta({
  layout: false
})

const route = useRoute()
const token = route.query.token as string

if (!token) {
  navigateTo('/admin/auth')
}

const form = ref({
  name: '',
  surname: '',
  password: '',
  confirmPassword: ''
})

const showPwd = ref(false)
const loading = ref(false)
const error = ref('')

const acceptInvite = async () => {
  if (form.value.password !== form.value.confirmPassword) {
    error.value = 'Les mots de passe ne correspondent pas'
    return
  }

  loading.value = true
  error.value = ''
  try {
    await $fetch('/api/auth/accept-invite', {
      method: 'POST',
      body: {
        token,
        name: form.value.name,
        surname: form.value.surname,
        password: form.value.password
      }
    })
    alert('Compte activé ! Vous pouvez maintenant vous connecter.')
    navigateTo('/admin/auth')
  } catch (err: any) {
    error.value = err.data?.statusMessage || 'Une erreur est survenue'
  } finally {
    loading.value = false
  }
}
</script>
