<template>
  <div>
    <!-- Hero Section -->
    <section class="bg-gradient-to-br from-accent-500 to-accent-700 py-20 md:py-28">
      <div class="container-custom">
        <div class="max-w-3xl">
          <h1 class="text-4xl md:text-5xl font-heading font-bold text-white mb-6">
            Contactez-nous
          </h1>
          <p class="text-xl text-white/80">
            Une question, une idée, une envie de nous rejoindre ?
            Nous sommes à votre écoute !
          </p>
        </div>
      </div>
    </section>

    <!-- Contact Section -->
    <section class="py-16 md:py-24 bg-white">
      <div class="container-custom">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          <!-- Contact Form -->
          <div>
            <h2 class="text-2xl font-heading font-bold text-gray-900 mb-6">
              Envoyez-nous un message
            </h2>

            <form @submit.prevent="handleSubmit" class="space-y-6">
              <!-- Name -->
              <UiInput v-model="form.name" label="Nom complet" placeholder="Votre nom" required :error="errors.name" />

              <!-- Email -->
              <UiInput v-model="form.email" type="email" label="Adresse email" placeholder="votre@email.com" required
                :error="errors.email" />

              <!-- Subject -->
              <UiSelect v-model="form.subject" label="Sujet" :options="subjectOptions" placeholder="Choisissez un sujet"
                required :error="errors.subject" />

              <!-- Message -->
              <UiInput v-model="form.message" type="textarea" label="Message" placeholder="Votre message..." required
                :rows="5" :error="errors.message" />

              <!-- Submit -->
              <UiButton type="submit" :loading="isSubmitting" class="w-full sm:w-auto">
                Envoyer le message
                <template #icon-right>
                  <IconSend class="w-5 h-5 ml-2" />
                </template>
              </UiButton>

              <!-- Success Message -->
              <Transition enter-active-class="transition duration-300 ease-out"
                enter-from-class="opacity-0 translate-y-2" enter-to-class="opacity-100 translate-y-0"
                leave-active-class="transition duration-200 ease-in" leave-from-class="opacity-100 translate-y-0"
                leave-to-class="opacity-0 translate-y-2">
                <div v-if="isSuccess" class="p-4 bg-green-50 border border-green-200 rounded-lg">
                  <div class="flex items-start">
                    <IconCheck class="w-5 h-5 text-green-500 mr-2 mt-0.5" />
                    <div>
                      <p class="text-green-700 font-medium">
                        Message envoyé avec succès !
                      </p>
                      <p class="text-green-600 text-sm mt-1">
                        Votre numéro de ticket est :
                        <span class="inline-flex items-center gap-2">
                          <span class="font-bold font-mono tracking-wider">{{ ticketNumber }}</span>
                          <button type="button" @click="copyTicket"
                            class="p-1 hover:bg-green-100 rounded transition-colors text-green-700"
                            title="Copier le numéro de ticket">
                            <IconCopy class="w-4 h-4" v-if="!isCopied" />
                            <IconCheck class="w-4 h-4 text-green-600" v-else />
                          </button>
                        </span>
                        <br>
                        Un email de confirmation vous a été envoyé.
                      </p>
                    </div>
                  </div>
                </div>
              </Transition>
            </form>
          </div>

          <!-- Contact Info -->
          <div>
            <h2 class="text-2xl font-heading font-bold text-gray-900 mb-6">
              Nos coordonnées
            </h2>

            <div class="space-y-6">
              <!-- Address -->
              <div class="flex items-start space-x-4">
                <div class="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <IconMapPin class="w-6 h-6 text-primary-500" />
                </div>
                <div>
                  <h3 class="font-bold text-gray-900 mb-1">Adresse</h3>
                  <p class="text-gray-600">Porto-Novo, Bénin</p>
                </div>
              </div>

              <!-- Email -->
              <div class="flex items-start space-x-4">
                <div class="w-12 h-12 bg-secondary-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <IconMail class="w-6 h-6 text-secondary-600" />
                </div>
                <div>
                  <h3 class="font-bold text-gray-900 mb-1">Email</h3>
                  <a href="mailto:cjpn2025@gmail.com" class="text-accent-500 hover:underline">
                    cjpn2025@gmail.com
                  </a>
                </div>
              </div>

              <!-- Phone -->
              <div class="flex items-start space-x-4">
                <div class="w-12 h-12 bg-accent-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <IconPhone class="w-6 h-6 text-accent-500" />
                </div>
                <div>
                  <h3 class="font-bold text-gray-900 mb-1">Téléphone</h3>
                  <p class="text-gray-600">+229 016801065</p>
                </div>
              </div>

              <!-- Social -->
              <div class="flex items-start space-x-4">
                <div class="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <IconMessage class="w-6 h-6 text-primary-500" />
                </div>
                <div>
                  <h3 class="font-bold text-gray-900 mb-1">Réseaux sociaux</h3>
                  <div class="flex space-x-3">
                    <a href="https://www.facebook.com/profile.php?id=61579938172927"
                      class="text-gray-500 hover:text-primary-500 transition-colors">Facebook</a>
                    <a href="#" class="text-gray-500 hover:text-primary-500 transition-colors">Instagram</a>
                    <a href="#" class="text-gray-500 hover:text-primary-500 transition-colors">Twitter</a>
                  </div>
                </div>
              </div>
            </div>

            <!-- Map placeholder -->
            <div class="mt-8 aspect-video bg-gray-100 rounded-2xl flex items-center justify-center">
              <div class="text-center text-gray-500">
                <IconMap class="w-12 h-12 mx-auto mb-2 text-gray-400" />
                <p>Porto-Novo, Bénin</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import {
  IconSend, IconCheck, IconMapPin, IconMail, IconPhone, IconMessage,
  IconMap, IconCopy
} from '@tabler/icons-vue'

useHead({
  title: 'Contact - CJPN',
  meta: [
    {
      name: 'description',
      content: 'Contactez le Creuset des Jeunes de Porto-Novo. Nous sommes à votre écoute pour toute question, demande d\'adhésion ou proposition de partenariat.'
    }
  ]
})

// Form state
const form = reactive({
  name: '',
  email: '',
  subject: '',
  message: ''
})

const subjectOptions = [
  'Demande d\'information',
  'Adhésion au CJPN',
  'Proposition de partenariat',
  'Signaler un problème',
  'Autre'
]

// Errors state
const errors = reactive({
  name: '',
  email: '',
  subject: '',
  message: ''
})

const isSubmitting = ref(false)
const isSuccess = ref(false)
const ticketNumber = ref('')
const toast = useToast()
const isCopied = ref(false)

const copyTicket = () => {
  if (!ticketNumber.value) return
  navigator.clipboard.writeText(ticketNumber.value)
  isCopied.value = true
  toast.success('Numéro de ticket copié !')
  setTimeout(() => {
    isCopied.value = false
  }, 3000)
}


// Validate email
const isValidEmail = (email: string) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

// Validate form
const validateForm = () => {
  let isValid = true

  // Reset errors
  errors.name = ''
  errors.email = ''
  errors.subject = ''
  errors.message = ''

  if (!form.name.trim()) {
    errors.name = 'Le nom est requis'
    isValid = false
  }

  if (!form.email.trim()) {
    errors.email = 'L\'email est requis'
    isValid = false
  } else if (!isValidEmail(form.email)) {
    errors.email = 'Veuillez entrer un email valide'
    isValid = false
  }

  if (!form.subject.trim()) {
    errors.subject = 'Le sujet est requis'
    isValid = false
  }

  if (!form.message.trim()) {
    errors.message = 'Le message est requis'
    isValid = false
  } else if (form.message.trim().length < 10) {
    errors.message = 'Le message doit contenir au moins 10 caractères'
    isValid = false
  }

  return isValid
}

// Handle form submission
const handleSubmit = async () => {
  if (!validateForm()) return

  isSubmitting.value = true

  try {
    const response: any = await $fetch('/api/contact', {
      method: 'POST',
      body: { ...form }
    })

    ticketNumber.value = response.ticketNumber
    isSuccess.value = true

    // Reset form
    form.name = ''
    form.email = ''
    form.subject = ''
    form.message = ''

    toast.success('Message envoyé avec succès !')

    // Hide success message after 10 seconds
    setTimeout(() => {
      isSuccess.value = false
    }, 10000)
  } catch (e: any) {
    toast.error(e.statusMessage || 'Une erreur est survenue lors de l\'envoi.')
  } finally {
    isSubmitting.value = false
  }
}
</script>
