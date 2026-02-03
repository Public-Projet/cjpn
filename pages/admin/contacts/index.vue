<template>
  <div class="min-h-screen bg-gray-50 py-8">
    <div class="container-custom">
      <!-- Header -->
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 class="text-2xl md:text-3xl font-heading font-bold text-gray-900">
            Messages & Contacts
          </h1>
          <p class="text-gray-500 mt-1">
            Gérez les demandes reçues via le formulaire de contact
          </p>
        </div>
        <div class="flex items-center gap-2">
          <button @click="refresh()" class="p-2 text-gray-400 hover:text-primary-600 transition-colors"
            title="Actualiser">
            <IconRefresh class="w-5 h-5" />
          </button>
        </div>
      </div>

      <!-- Filters -->
      <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mb-6 flex flex-col md:flex-row gap-4">
        <!-- Search -->
        <div class="flex-1 relative">
          <IconSearch class="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input v-model="searchQuery" type="text" placeholder="Rechercher par nom, email ou ticket..."
            class="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors" />
        </div>
      </div>

      <!-- List -->
      <div class="grid grid-cols-1 gap-6">
        <div v-for="contact in filteredContacts" :key="contact.id"
          class="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:border-primary-200 transition-colors">
          <div class="p-6">
            <div class="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
              <div>
                <div class="flex items-center gap-3 mb-2">
                  <span
                    class="px-2 py-1 bg-gray-100 text-gray-600 text-[10px] font-bold rounded uppercase tracking-wider">
                    {{ contact.ticketNumber }}
                  </span>
                  <span :class="getStatusClass(contact.status)"
                    class="px-2 py-1 text-[10px] font-bold rounded uppercase tracking-wider">
                    {{ contact.status === 'pending' ? 'En attente' : 'Terminé' }}
                  </span>
                </div>
                <h3 class="text-lg font-bold text-gray-900">
                  {{ contact.subject }}
                </h3>
              </div>
              <div class="text-right">
                <p class="text-sm font-medium text-gray-900">{{ contact.name }}</p>
                <p class="text-xs text-gray-500">{{ contact.email }}</p>
              </div>
            </div>

            <div class="bg-gray-50 rounded-lg p-4 mb-4">
              <p class="text-gray-700 whitespace-pre-line text-sm leading-relaxed">
                {{ contact.message }}
              </p>
            </div>

            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-gray-50">
              <div class="text-xs text-gray-400">
                Reçu le {{ new Date(contact.createdAt).toLocaleDateString('fr-FR', {
                  day: 'numeric', month: 'long',
                  year: 'numeric', hour: '2-digit', minute: '2-digit' }) }}
              </div>

              <div class="flex items-center gap-3">
                <a :href="`mailto:${contact.email}?subject=Re: ${contact.subject}`"
                  class="inline-flex items-center text-sm text-primary-600 font-medium hover:underline">
                  <IconMail class="w-4 h-4 mr-1" />
                  Répondre
                </a>

                <button v-if="contact.status === 'pending'" @click="updateStatus(contact.id, 'resolved')"
                  class="px-3 py-1 bg-green-50 text-green-600 text-xs font-bold rounded hover:bg-green-100 transition-colors">
                  Marquer comme traité
                </button>
                <button v-else @click="updateStatus(contact.id, 'pending')"
                  class="px-3 py-1 bg-gray-50 text-gray-600 text-xs font-bold rounded hover:bg-gray-100 transition-colors">
                  Réouvrir
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Empty State -->
        <div v-if="filteredContacts.length === 0"
          class="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center">
          <IconMessage class="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <p class="text-gray-500">Aucun message trouvé.</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { IconSearch, IconRefresh, IconMail, IconCheck, IconMessage, IconX } from '@tabler/icons-vue'

definePageMeta({
  layout: 'admin',
  middleware: 'auth'
})

useHead({
  title: 'Administration Messages'
})

const searchQuery = ref('')
const toast = useToast()

const { data: contacts, refresh } = await useFetch('/api/contact')

const filteredContacts = computed(() => {
  if (!contacts.value) return []
  return (contacts.value as any[])
})

const getStatusClass = (status: string) => {
  switch (status) {
    case 'pending': return 'bg-yellow-100 text-yellow-700'
    case 'resolved': return 'bg-green-100 text-green-700'
    default: return 'bg-gray-100 text-gray-700'
  }
}

const updateStatus = async (id: number, status: string) => {
  try {
    await $fetch(`/api/contact/${id}`, {
      method: 'PUT',
      body: { status }
    })
    toast.success('Statut mis à jour')
    await refresh()
  } catch (e) {
    toast.error('Erreur lors de la mise à jour')
  }
}
</script>
