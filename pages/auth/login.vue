<template>
  <div class="flex items-center justify-center min-h-screen" style="background-color: var(--color-bg-secondary);">
    <main class="p-10 rounded-3xl shadow-xl w-full max-w-md" style="background-color: var(--color-bg-primary);">
      <!-- Logo and Brand Name -->
      <div class="flex items-center justify-center space-x-3 mb-10">
        <!-- 1HUB Logo -->
        <NuxtImg src="/images/logos/logo.png" alt="1HUB Logo" class="h-10 w-10" />
        <span class="text-3xl font-bold" style="color: var(--color-text-primary);">1HUB Network</span>
      </div>

      <!-- Login Form -->
      <form class="space-y-6" @submit.prevent="onSubmit">
        <h1 class="text-2xl font-bold" style="color: var(--color-text-primary);">{{ $t('auth.login.loginButton') }}</h1>

        <!-- Email Input -->
        <BaseInput v-model="email" :label="$t('auth.login.emailLabel') + '/Phone number'" type="email"
          :placeholder="$t('auth.login.emailLabel')" :error-message="emailError" :required="true"
          prefix-icon="heroicons:envelope" autocomplete="email" size="lg" />

        <!-- Password Input -->
        <BaseInput v-model="password" :label="$t('auth.login.passwordLabel')" type="password"
          :placeholder="$t('auth.login.passwordLabel')" :error-message="passwordError" :required="true"
          prefix-icon="heroicons:lock-closed" autocomplete="current-password" size="lg" :show-password-toggle="true" />

        <!-- Submit Button -->
        <BaseButton type="submit" :disabled="!isFormValid" :loading="loading" variant="primary" size="lg" full-width
          @click="onSubmit">
          {{ $t('auth.login.loginButton') }}
        </BaseButton>

        <!-- OR Separator -->
        <div class="text-center text-sm pt-2" style="color: var(--color-text-tertiary);">
          {{ $t('auth.socialLogin.orSignInWith') }}
        </div>

        <!-- Google Login Button -->
        <BaseButton type="button" variant="outline" size="lg" full-width @click="signInWithGoogle">
          <Icon name="logos:google-icon" class="w-5 h-5 mr-3" />
          {{ $t('auth.socialLogin.signInWith') }} Google
        </BaseButton>

        <!-- Sign Up Link -->
        <div class="text-center pt-4">
          <p class="text-sm" style="color: var(--color-text-secondary);">
            {{ $t('auth.login.noAccountPrompt') }}
            <NuxtLink to="/auth/register" class="font-medium transition-colors" style="color: var(--color-cyan-custom);"
              onmouseover="this.style.textDecoration='underline'" onmouseout="this.style.textDecoration='none'">
              {{ $t('auth.login.registerNow') }}
            </NuxtLink>
          </p>
        </div>
      </form>
    </main>
  </div>
</template>

<script setup lang="ts">
// Define the page layout
definePageMeta({
  layout: 'blank'
})

// SEO Meta
useHead({
  title: 'Login - 1HUB Network',
  meta: [
    { name: 'description', content: 'Login to your 1HUB Network account' }
  ]
})

// Composables
const { t } = useI18n()
const toast = useMyToast()

// Reactive data
const loading = ref(false)
const email = ref('')
const password = ref('')

// Form validation
const emailError = ref('')
const passwordError = ref('')

const validateEmail = (email: string) => {
  if (!email) {
    return t('auth.login.validation.emailRequired')
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return t('auth.login.validation.emailValid')
  }
  return ''
}

const validatePassword = (password: string) => {
  if (!password) {
    return t('auth.login.validation.passwordRequired')
  }
  if (password.length < 6) {
    return t('auth.login.validation.passwordMinLength')
  }
  return ''
}

// Computed property for form validation
const isFormValid = computed(() => {
  return email.value && password.value && !emailError.value && !passwordError.value
})

// Watch for input changes to validate in real-time
watch(email, (newEmail: string) => {
  emailError.value = validateEmail(newEmail)
})

watch(password, (newPassword: string) => {
  passwordError.value = validatePassword(newPassword)
})

// Login handler
const onSubmit = async () => {
  // Validate form
  emailError.value = validateEmail(email.value)
  passwordError.value = validatePassword(password.value)

  if (!isFormValid.value) return

  loading.value = true

  try {
    const { login } = useAuthState()
    const result = await login(email.value, password.value)

    if (result.success) {
      toast.add({ variant: 'success', message: t('auth.login.successMessage') })
      await navigateTo('/')
    } else {
      toast.add({ variant: 'error', message: t('auth.login.failedMessage') + (result.error ? `: ${result.error}` : '') })
    }
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error'
    toast.add({ variant: 'error', message: t('auth.login.errorMessage') + `: ${errorMessage}` })
  } finally {
    loading.value = false
  }
}

// Google Sign-In handler
const signInWithGoogle = () => {
  // TODO: Implement Google OAuth integration
  console.log('Google sign-in requested')
  // This would typically integrate with Google OAuth API
  // You might want to use a package like @nuxtjs/google-auth or similar
}
</script>

<style></style>