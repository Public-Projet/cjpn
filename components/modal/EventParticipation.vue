<template>
  <UiBaseModal v-model="isOpen" :title="'Participer à : ' + (eventTitle || 'Événement')" max-width="lg">
    <form @submit.prevent="handleSubmit" class="space-y-6">

      <p class="text-sm text-gray-600">
        Remplissez ce formulaire pour confirmer votre présence. Nous vous contacterons si nécessaire.
      </p>

      <!-- Name -->
      <div>
        <label for="name" class="block text-sm font-medium text-gray-700 mb-1">Nom complet</label>
        <input id="name" v-model="form.name" type="text" required
          class="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
          placeholder="Votre nom et prénom" />
      </div>

      <!-- Email -->
      <div>
        <label for="email" class="block text-sm font-medium text-gray-700 mb-1">Adresse Email</label>
        <input id="email" v-model="form.email" type="email" required
          class="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
          placeholder="votre.email@exemple.com" />
      </div>

      <!-- Phone -->
      <div>
        <label for="phone" class="block text-sm font-medium text-gray-700 mb-1">Téléphone</label>
        <input id="phone" v-model="form.phone" type="tel" required
          class="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
          placeholder="+229 ..." />
      </div>

    </form>

    <template #footer>
      <button type="button" @click="close"
        class="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 font-medium hover:bg-gray-50 transition-colors">
        Annuler
      </button>
      <button type="button" @click="handleSubmit" :disabled="isSubmitting"
        class="px-6 py-2 rounded-lg bg-primary-600 text-white font-medium hover:bg-primary-700 transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed">
        {{ isSubmitting ? 'Envoi...' : 'Confirmer ma présence' }}
      </button>
    </template>
  </UiBaseModal>
</template>

<script setup lang="ts">
const props = defineProps({
  modelValue: {
    type: Boolean,
    required: true
  },
  eventTitle: {
    type: String,
    default: ''
  },
  eventId: {
    type: [String, Number],
    required: true
  }
})

const emit = defineEmits(['update:modelValue', 'success'])

const isOpen = computed({
  get: () => props.modelValue,
  set: (val) => emit('update:modelValue', val)
})

const isSubmitting = ref(false)

interface ParticipationForm {
  name: string;
  email: string;
  phone: string;
}

const defaultForm: ParticipationForm = {
  name: '',
  email: '',
  phone: ''
}

const form = ref<ParticipationForm>({ ...defaultForm })

const close = () => {
  isOpen.value = false
  form.value = { ...defaultForm }
}

const handleSubmit = async () => {
  isSubmitting.value = true

  try {
    await $fetch('/api/participations', {
      method: 'POST',
      body: {
        eventId: props.eventId,
        ...form.value
      }
    })

    emit('success')
    close()
  } catch (error: any) {
    console.error('Error submitting participation:', error)
    alert('Une erreur est survenue: ' + (error.statusMessage || 'Veuillez réessayer.'))
  } finally {
    isSubmitting.value = false
  }
}
</script>
