<template>
  <form @submit.prevent="handleLogin" class="space-y-4">
    <UiInput v-model="email" type="email" label="Email" placeholder="monemail@cjpn.com" required />

    <UiInput v-model="password" :type="showPassword ? 'text' : 'password'" label="Mot de passe" placeholder="••••••••"
      required>
      <template #icon-right>
        <button type="button" @click="showPassword = !showPassword"
          class="focus:outline-none text-gray-400 hover:text-gray-600 pointer-events-auto">
          <IconEye v-if="!showPassword" class="w-5 h-5" />
          <IconEyeOff v-else class="w-5 h-5" />
        </button>
      </template>
    </UiInput>

    <div v-if="error" class="p-3 bg-red-50 text-red-600 text-sm rounded-lg">
      {{ error }}
    </div>

    <UiButton type="submit" class="w-full" :loading="isLoading">
      Se connecter
    </UiButton>
  </form>
</template>

<script setup lang="ts">
import { IconEye, IconEyeOff } from '@tabler/icons-vue'

definePageMeta({
  layout: 'auth'
})

const email = ref('')
const password = ref('')
const showPassword = ref(false)
const error = ref('')
const isLoading = ref(false)

const { login } = useAuth()

const handleLogin = async () => {
  error.value = ''
  isLoading.value = true

  const result = await login(email.value, password.value)

  if (result.success) {
    navigateTo('/admin')
  } else {
    error.value = result.error
  }

  isLoading.value = false
}

// Redirect if already logged in
const { user } = useAuth()
if (user.value) {
  navigateTo('/admin')
}
</script>
