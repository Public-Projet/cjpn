<template>
  <div>
    <header class="mb-8 flex justify-between items-center">
      <div>
        <h2 class="text-2xl font-bold text-gray-800">Gestion des Administrateurs</h2>
        <p class="text-gray-500 text-sm mt-1">Gérez les accès à la plateforme et invitez de nouveaux administrateurs.
        </p>
      </div>
      <button @click="showInviteModal = true"
        class="btn bg-primary-600 text-white hover:bg-primary-700 flex items-center shadow-sm">
        <IconUserPlus class="w-4 h-4 mr-2" />
        Inviter un admin
      </button>
    </header>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <!-- Admin List -->
      <div class="lg:col-span-2 space-y-6">
        <div class="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div class="p-6 border-b border-gray-100 bg-gray-50/50">
            <h3 class="font-bold text-gray-800">Équipe Administrative</h3>
          </div>
          <div class="divide-y divide-gray-100">
            <div v-for="userItem in data?.users" :key="userItem.email"
              class="p-4 flex items-center justify-between hover:bg-gray-50 transition-colors group">
              <div class="flex items-center space-x-4">
                <div
                  class="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center text-primary-600 font-bold">
                  {{ userItem.name.charAt(0) }}{{ userItem.surname.charAt(0) }}
                </div>
                <div>
                  <h4 class="text-sm font-bold text-gray-900">{{ userItem.name }} {{ userItem.surname }}</h4>
                  <p class="text-xs text-gray-500">{{ userItem.email }}</p>
                </div>
              </div>
              <div class="flex items-center space-x-3">
                <span :class="{
                  'bg-purple-100 text-purple-700': userItem.role === 'super_admin',
                  'bg-green-100 text-green-700': userItem.role === 'admin'
                }" class="px-2 py-1 rounded-md text-[10px] font-bold uppercase">
                  {{ userItem.role }}
                </span>

                <!-- Actions (Only for Super Admin and not self) -->
                <div v-if="currentUser?.role === 'super_admin' && currentUser?.email !== userItem.email"
                  class="flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button @click="openManageModal(userItem)" title="Modifier Rôle"
                    class="p-1.5 text-gray-500 hover:bg-gray-100 rounded-md hover:text-primary-600 transition-colors">
                    <IconSettings class="w-4 h-4" />
                  </button>
                  <button @click="confirmDelete(userItem)" title="Supprimer"
                    class="p-1.5 text-gray-500 hover:bg-red-50 rounded-md hover:text-red-600 transition-colors">
                    <IconTrash class="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Pending Invitations -->
        <div class="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div class="p-6 border-b border-gray-100 bg-gray-50/50">
            <h3 class="font-bold text-gray-800">Invitations en attente</h3>
          </div>
          <div v-if="!data?.invitations || data?.invitations.length === 0"
            class="p-8 text-center text-gray-500 text-sm">
            Aucune invitation en attente.
          </div>
          <div v-else class="divide-y divide-gray-100">
            <div v-for="invite in data?.invitations" :key="invite.email"
              class="p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
              <div class="flex items-center space-x-4">
                <div class="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center text-amber-600">
                  <IconMail class="w-5 h-5" />
                </div>
                <div>
                  <h4 class="text-sm font-bold text-gray-900">{{ invite.email }}</h4>
                  <p class="text-xs text-gray-500 italic">Envoyée le {{ new Date(invite.createdAt).toLocaleDateString()
                  }}</p>
                </div>
              </div>
              <div class="text-right">
                <span class="text-[10px] font-bold text-amber-600 uppercase block mb-1">En attente</span>
                <p class="text-[10px] text-gray-400">Expire le {{ new Date(invite.expiresAt).toLocaleDateString() }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Stats/Info Sidebar -->
      <div class="space-y-6">
        <div class="bg-primary-600 rounded-xl shadow-lg p-6 text-white text-center">
          <div
            class="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-white/30">
            <IconShieldCheck class="w-8 h-8" />
          </div>
          <h4 class="text-lg font-bold">Sécurité Maximale</h4>
          <p class="text-sm text-white/80 mt-2">Seuls les administrateurs peuvent inviter de nouveaux membres. Les liens
            d'invitation expirent après 48h.</p>
        </div>

        <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h4 class="font-bold text-gray-800 mb-4 flex items-center">
            <IconHistory class="w-5 h-5 mr-2 text-gray-400" />
            Résumé
          </h4>
          <div class="space-y-3">
            <div class="flex justify-between text-sm">
              <span class="text-gray-500">Admins actifs</span>
              <span class="font-bold text-gray-900">{{ data?.users?.length || 0 }}</span>
            </div>
            <div class="flex justify-between text-sm">
              <span class="text-gray-500">Invitations</span>
              <span class="font-bold text-gray-900">{{ data?.invitations?.length || 0 }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Manage User Modal -->
    <div v-if="manageUser" class="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div class="absolute inset-0 bg-gray-900/50 backdrop-blur-sm" @click="manageUser = null"></div>
      <div class="relative bg-white rounded-2xl shadow-2xl max-w-sm w-full p-6">
        <h3 class="text-lg font-bold text-gray-900 mb-4">Gérer {{ manageUser.name }}</h3>

        <div class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Rôle</label>
            <select v-model="manageUser.role"
              class="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none">
              <option value="admin">Admin</option>
              <option value="super_admin">Super Admin</option>
            </select>
          </div>

          <button @click="updateUserRole" :disabled="loading"
            class="w-full btn bg-primary-600 text-white py-2 rounded-lg font-bold hover:bg-primary-700 transition-all">
            Enregistrer le changement
          </button>
        </div>
      </div>
    </div>

    <!-- Invite Modal -->
    <div v-if="showInviteModal" class="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div class="absolute inset-0 bg-gray-900/50 backdrop-blur-sm" @click="showInviteModal = false"></div>
      <div class="relative bg-white rounded-2xl shadow-2xl max-w-md w-full p-8">
        <div class="flex justify-between items-center mb-6">
          <h3 class="text-xl font-bold text-gray-900">Inviter un Admin</h3>
          <button @click="showInviteModal = false" class="text-gray-400 hover:text-gray-600">
            <IconX class="w-6 h-6" />
          </button>
        </div>

        <form @submit.prevent="sendInvite" class="space-y-6">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Email de l'invité</label>
            <input v-model="inviteEmail" type="email" required placeholder="exemple@gmail.com"
              class="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none transition-all" />
          </div>

          <div v-if="inviteResult" class="p-4 bg-green-50 rounded-xl border border-green-100">
            <p class="text-sm text-green-800 font-medium mb-2">Invitation créée avec succès !</p>
            <p class="text-xs text-green-700 mb-3 italic">Copiez ce lien et envoyez-le à l'invité :</p>
            <div class="flex items-center space-x-2">
              <input readOnly :value="fullInviteUrl"
                class="bg-white border rounded p-1 text-[10px] flex-grow outline-none" />
              <button @click.prevent="copyToClipboard"
                class="p-1 bg-green-600 text-white rounded hover:bg-green-700 transition-colors">
                <IconCopy class="w-4 h-4" />
              </button>
            </div>
          </div>

          <button type="submit" :disabled="loading"
            class="w-full btn bg-primary-600 text-white py-3 rounded-xl font-bold shadow-lg hover:bg-primary-700 transition-all disabled:opacity-50 flex items-center justify-center">
            <IconLoader2 v-if="loading" class="w-5 h-5 animate-spin mr-2" />
            <IconSend v-else class="w-5 h-5 mr-2" />
            Envoyer l'invitation
          </button>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import {
  IconUserPlus, IconShieldCheck, IconHistory, IconMail, IconX, IconSend, IconLoader2, IconCircleCheck, IconCopy, IconTrash, IconSettings
} from '@tabler/icons-vue'

const { data, refresh } = await useFetch<any>('/api/auth/admin-list')
const { user: currentUser } = useAuth()

const showInviteModal = ref(false)
const inviteEmail = ref('')
const loading = ref(false)
const inviteResult = ref<any>(null)
const manageUser = ref<any>(null)

const fullInviteUrl = computed(() => {
  if (!inviteResult.value) return ''
  const base = window.location.origin
  return `${base}${inviteResult.value.url}`
})

const openManageModal = (u: any) => {
  // Clone to avoid editing directly
  manageUser.value = { ...u }
}

const confirmDelete = async (u: any) => {
  if (!confirm(`Êtes-vous sûr de vouloir supprimer ${u.name} ? Cette action est irréversible.`)) return

  try {
    await $fetch('/api/auth/manage-user', {
      method: 'POST',
      body: { action: 'delete', targetEmail: u.email }
    })
    await refresh()
  } catch (e: any) {
    alert(e.message || 'Erreur lors de la suppression')
  }
}

const updateUserRole = async () => {
  loading.value = true
  try {
    await $fetch('/api/auth/manage-user', {
      method: 'POST',
      body: {
        action: 'update_role',
        targetEmail: manageUser.value.email,
        newRole: manageUser.value.role
      }
    })
    manageUser.value = null
    await refresh()
  } catch (e: any) {
    alert(e.message || 'Erreur lors de la mise à jour')
  } finally {
    loading.value = false
  }
}

const sendInvite = async () => {
  loading.value = true
  inviteResult.value = null
  try {
    const res = await $fetch('/api/auth/invite', {
      method: 'POST',
      body: { email: inviteEmail.value }
    })
    inviteResult.value = res
    await refresh()
  } catch (error: any) {
    alert(error.data?.statusMessage || 'Une erreur est survenue')
  } finally {
    loading.value = false
  }
}

const copyToClipboard = () => {
  navigator.clipboard.writeText(fullInviteUrl.value)
  alert('Lien copié !')
}

definePageMeta({
  layout: 'admin',
  middleware: 'auth'
})
</script>
