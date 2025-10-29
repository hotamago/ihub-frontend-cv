<template>
  <div class="min-h-screen py-6" style="background-color: var(--color-bg-primary);">
    <div class="mx-auto px-2">
      <!-- Header -->
      <div class="text-center mb-8">
        <h1 class="text-4xl font-bold mb-2" style="color: var(--color-text-primary);">{{ $t('auth.register.title') }}
        </h1>
      </div>

      <!-- Form Container -->
      <div class="rounded-2xl p-2 space-y-6" style="background-color: var(--color-bg-primary);">
        <form @submit.prevent="onSubmit" class="space-y-6">
          <!-- Registration Form Accordion -->
          <BaseAccordion v-model="openSections" :items="accordionItems" :multiple="true" variant="outlined" size="lg">
            <template #content="{ index }">
              <!-- Account Information Section -->
              <div v-if="index === 0" class="space-y-6">
                <!-- Row 1: Email, Password, Confirm Password -->
                <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <BaseInput v-model="formData.email" :label="$t('auth.register.fields.email')" type="email"
                    :required="true" :error-message="errors.email" placeholder="abc@gmail.com"
                    prefix-icon="heroicons:envelope" />
                  <BaseInput v-model="formData.password" :label="$t('auth.register.fields.password')" type="password"
                    :required="true" :error-message="errors.password" :show-password-toggle="true"
                    prefix-icon="heroicons:lock-closed" />
                  <BaseInput v-model="formData.confirmPassword" :label="$t('auth.register.fields.confirmPassword')"
                    type="password" :required="true" :error-message="errors.confirmPassword"
                    :show-password-toggle="true" prefix-icon="heroicons:lock-closed" />
                </div>
              </div>

              <!-- Personal Information Section -->
              <div v-else-if="index === 1" class="space-y-6">
                <!-- Row 1: Name, Phone, Gender -->
                <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <BaseInput v-model="formData.name" :label="$t('auth.register.fields.name')" type="text"
                    :required="true" :error-message="errors.name" prefix-icon="heroicons:user" />
                  <BaseInput v-model="formData.phone" :label="$t('auth.register.fields.phone')" type="tel"
                    :required="true" :error-message="errors.phone" placeholder="0123456789"
                    prefix-icon="heroicons:phone" />
                  <BaseDropdown v-model="formData.gender" :label="$t('auth.register.fields.gender')"
                    :placeholder="$t('auth.register.fields.chooseOption')" :required="true"
                    :error-message="errors.gender" :options="genderOptions" />
                </div>

                <!-- Row 2: DOB, Location, Website -->
                <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <BaseInput v-model="formData.dateOfBirth" :label="$t('auth.register.fields.dob')" type="date"
                    :required="true" :error-message="errors.dateOfBirth" prefix-icon="heroicons:calendar-days" />
                  <BaseInput v-model="formData.location" :label="$t('auth.register.fields.location')" type="text"
                    :required="true" :error-message="errors.location" placeholder="Hanoi, Vietnam"
                    prefix-icon="heroicons:map-pin" />
                  <BaseInput v-model="formData.website" :label="$t('auth.register.fields.website')" type="url"
                    :placeholder="$t('auth.register.fields.websitePlaceholder')" prefix-icon="heroicons:globe-alt" />
                </div>

                <!-- Row 3: Facebook, LinkedIn -->
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <BaseInput v-model="formData.facebook" :label="$t('auth.register.fields.facebook')" type="url"
                    :placeholder="$t('auth.register.fields.facebookPlaceholder')" prefix-icon="heroicons:users" />
                  <BaseInput v-model="formData.linkedin" :label="$t('auth.register.fields.linkedin')" type="url"
                    :placeholder="$t('auth.register.fields.linkedinPlaceholder')" prefix-icon="heroicons:briefcase" />
                </div>
              </div>

              <!-- Background Section -->
              <div v-else-if="index === 2" class="space-y-6">
                <!-- Upload CV -->
                <BaseUpfile v-model="formData.cvFileUrl" :label="$t('auth.register.fields.uploadCv')"
                  :primary-text="$t('auth.register.fields.uploadCvText')"
                  :description="$t('auth.register.fields.uploadCvDescription')" accepted-types=".pdf,.doc,.docx"
                  :max-file-size="10 * 1024 * 1024" icon-name="heroicons:document-text" size="lg" upload-folder="cv"
                  :is-public="false" @change="handleCvFileChange" @error="handleCvFileError" />

                <!-- University Info -->
                <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <BaseDropdown v-model="formData.currentlyAtUniversity"
                    :label="$t('auth.register.fields.currentlyAtUni')"
                    :placeholder="$t('auth.register.fields.chooseOption')" :required="true"
                    :error-message="errors.currentlyAtUniversity" :options="yesNoOptions" />
                  <BaseInput v-model="formData.university" :label="$t('auth.register.fields.university')" type="text"
                    :required="true" :error-message="errors.university" placeholder="National University of Economics"
                    prefix-icon="heroicons:academic-cap" />
                  <BaseInput v-model="formData.major" :label="$t('auth.register.fields.majoring')" type="text"
                    :required="true" :error-message="errors.major" placeholder="Computer Science"
                    prefix-icon="heroicons:book-open" />
                </div>

                <!-- HUB Networks -->
                <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <BaseDropdown v-model="formData.isHubMember" :label="$t('auth.register.fields.hubMember')"
                    :placeholder="$t('auth.register.fields.chooseOption')" :required="true"
                    :error-message="errors.isHubMember" :options="yesNoOptions" />
                  <BaseInput v-show="formData.isHubMember === 'yes'" v-model="formData.club"
                    :label="$t('auth.register.fields.club')" type="text" placeholder="Tech Club"
                    prefix-icon="heroicons:user-group" />
                  <BaseInput v-show="formData.isHubMember === 'yes'" v-model="formData.role"
                    :label="$t('auth.register.fields.role')" type="text" placeholder="Member"
                    prefix-icon="heroicons:identification" />
                </div>

                <!-- Work Experience -->
                <BaseListInput itemClass="grid grid-cols-1 md:grid-cols-2 gap-6" v-model="formData.workExperiences"
                  :label="$t('auth.register.fields.workExperience')" :fields="workExperienceFields" :min-items="1" />

                <!-- Honor/Reward -->
                <BaseListInput itemClass="grid grid-cols-1 md:grid-cols-2 gap-6" v-model="formData.honorsRewards"
                  :label="$t('auth.register.fields.honorReward')" :fields="honorRewardFields" :min-items="1" />
              </div>
            </template>
          </BaseAccordion>

          <!-- Form Actions -->
          <div class="flex items-center justify-center gap-4 pt-6">
            <BaseButton type="button" variant="secondary" size="lg" :disabled="loading" @click="saveAsDraft">
              {{ $t('auth.register.buttons.saveAsDraft') }}
            </BaseButton>
            <BaseButton type="submit" variant="primary" size="lg" :disabled="!isFormValid" :loading="loading">
              {{ $t('auth.register.buttons.submit') }}
            </BaseButton>
          </div>
        </form>

        <!-- Sign In Link -->
        <div class="text-center pt-4">
          <p class="text-sm" style="color: var(--color-text-secondary);">
            {{ $t('auth.register.hasAccountPrompt') }}
            <NuxtLink to="/auth/login" class="font-medium transition-colors hover:underline"
              style="color: var(--color-cyan-custom);">
              {{ $t('auth.register.loginNow') }}
            </NuxtLink>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
// Define the page layout
definePageMeta({
  layout: 'default'
})

// SEO Meta
useHead({
  title: 'Register - 1HUB Network',
  meta: [
    { name: 'description', content: 'Create your 1HUB Network account and join our startup ecosystem' }
  ]
})

// Composables
const { t } = useI18n()
const { register } = useUserApi()
// Removed uploadFile since we're now handling URLs directly
const toast = useMyToast()

// Reactive data
const loading = ref(false)
const openSections = ref([0, 1, 2]) // All sections open by default

// Accordion items configuration
const accordionItems = computed(() => [
  {
    id: 'account',
    title: t('auth.register.sections.accountInfo.title'),
    subtitle: t('auth.register.sections.accountInfo.subtitle') || 'Create your account credentials',
    content: '' // Content will be provided via slot
  },
  {
    id: 'personal',
    title: t('auth.register.sections.personalInfo.title'),
    subtitle: t('auth.register.sections.personalInfo.subtitle') || 'Basic information about yourself',
    content: '' // Content will be provided via slot
  },
  {
    id: 'background',
    title: t('auth.register.sections.background.title'),
    subtitle: t('auth.register.sections.background.subtitle') || 'Your educational and professional background',
    content: '' // Content will be provided via slot
  }
])

// Dropdown options
const genderOptions = computed(() => [
  { value: 'male', label: t('auth.register.fields.genderOptions.male') },
  { value: 'female', label: t('auth.register.fields.genderOptions.female') },
  { value: 'other', label: t('auth.register.fields.genderOptions.other') }
])

const yesNoOptions = computed(() => [
  { value: 'yes', label: t('auth.register.fields.yes') },
  { value: 'no', label: t('auth.register.fields.no') }
])

// BaseListInput field configurations
const workExperienceFields = computed(() => [
  {
    key: 'company',
    placeholder: t('auth.register.fields.company'),
    type: 'text',
    icon: 'heroicons:building-office'
  },
  {
    key: 'role',
    placeholder: t('auth.register.fields.jobRole'),
    type: 'text',
    icon: 'heroicons:briefcase'
  }
])

const honorRewardFields = computed(() => [
  {
    key: 'title',
    placeholder: t('auth.register.fields.honorTitle'),
    type: 'text',
    icon: 'heroicons:trophy'
  },
  {
    key: 'issuer',
    placeholder: t('auth.register.fields.issuer'),
    type: 'text',
    icon: 'heroicons:building-office-2'
  }
])

// Form data
const formData = reactive({
  // Account Information
  email: '',
  password: '',
  confirmPassword: '',

  // Personal Information
  name: '',
  phone: '',
  gender: '',
  dateOfBirth: '',
  location: '',
  website: '',
  facebook: '',
  linkedin: '',

  // Background
  cvFileUrl: '',
  currentlyAtUniversity: '',
  university: '',
  major: '',
  isHubMember: '',
  club: '',
  role: '',
  workExperiences: [{ company: '', role: '' }],
  honorsRewards: [{ title: '', issuer: '' }]
})

// Form validation errors
const errors = reactive({
  email: '',
  password: '',
  confirmPassword: '',
  name: '',
  phone: '',
  gender: '',
  dateOfBirth: '',
  location: '',
  currentlyAtUniversity: '',
  university: '',
  major: '',
  isHubMember: ''
})

// Validation functions
const validateRequired = (value: string, fieldName: string) => {
  if (!value.trim()) {
    // Use explicit static keys instead of dynamic template literals
    const validationKeys: { [key: string]: string } = {
      name: 'auth.register.validation.nameRequired',
      gender: 'auth.register.validation.genderRequired',
      dateOfBirth: 'auth.register.validation.dateOfBirthRequired',
      location: 'auth.register.validation.locationRequired',
      currentlyAtUniversity: 'auth.register.validation.currentlyAtUniversityRequired',
      university: 'auth.register.validation.universityRequired',
      major: 'auth.register.validation.majorRequired',
      isHubMember: 'auth.register.validation.isHubMemberRequired'
    }
    return t(validationKeys[fieldName] || 'auth.register.validation.fieldRequired')
  }
  return ''
}

const validateEmail = (email: string) => {
  if (!email.trim()) {
    return t('auth.register.validation.emailRequired')
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return t('auth.register.validation.emailValid')
  }
  return ''
}

const validatePassword = (password: string) => {
  if (!password.trim()) {
    return t('auth.register.validation.passwordRequired')
  }
  if (password.length < 6) {
    return t('auth.register.validation.passwordMinLength')
  }
  return ''
}

const validateConfirmPassword = (confirmPassword: string) => {
  if (!confirmPassword.trim()) {
    return t('auth.register.validation.confirmPasswordRequired')
  }
  if (confirmPassword !== formData.password) {
    return t('auth.register.validation.passwordMismatch')
  }
  return ''
}

const validatePhone = (phone: string) => {
  if (!phone.trim()) {
    return t('auth.register.validation.phoneRequired')
  }
  if (!/^\d{10,11}$/.test(phone.replace(/\s/g, ''))) {
    return t('auth.register.validation.phoneValid')
  }
  return ''
}

// Computed property for form validation
const isFormValid = computed(() => {
  const requiredFields = ['email', 'password', 'confirmPassword', 'name', 'phone', 'gender', 'dateOfBirth', 'location', 'currentlyAtUniversity', 'university', 'major', 'isHubMember']
  return requiredFields.every(field => {
    const value = formData[field as keyof typeof formData] as string
    return value && value.trim() !== ''
  }) && Object.values(errors).every(error => !error)
})

// Watch for form changes to validate in real-time
watch(() => formData.email, (value: string) => {
  errors.email = validateEmail(value)
})

watch(() => formData.password, (value: string) => {
  errors.password = validatePassword(value)
  // Re-validate confirm password when password changes
  if (formData.confirmPassword) {
    errors.confirmPassword = validateConfirmPassword(formData.confirmPassword)
  }
})

watch(() => formData.confirmPassword, (value: string) => {
  errors.confirmPassword = validateConfirmPassword(value)
})

watch(() => formData.name, (value: string) => {
  errors.name = validateRequired(value, 'name')
})

watch(() => formData.phone, (value: string) => {
  errors.phone = validatePhone(value)
})

watch(() => formData.gender, (value: string) => {
  errors.gender = validateRequired(value, 'gender')
})

watch(() => formData.dateOfBirth, (value: string) => {
  errors.dateOfBirth = validateRequired(value, 'dateOfBirth')
})

watch(() => formData.location, (value: string) => {
  errors.location = validateRequired(value, 'location')
})

watch(() => formData.currentlyAtUniversity, (value: string) => {
  errors.currentlyAtUniversity = validateRequired(value, 'currentlyAtUniversity')
})

watch(() => formData.university, (value: string) => {
  errors.university = validateRequired(value, 'university')
})

watch(() => formData.major, (value: string) => {
  errors.major = validateRequired(value, 'major')
})

watch(() => formData.isHubMember, (value: string) => {
  errors.isHubMember = validateRequired(value, 'isHubMember')

  // Clear club and role fields when switching to "no"
  if (value === 'no') {
    formData.club = ''
    formData.role = ''
  }
})

// File upload handlers
const handleCvFileChange = (urls: string[]) => {
  // Handle CV file change - urls array will contain the URL of the uploaded file
  console.log('CV file changed:', urls)
  if (urls.length > 0) {
    formData.cvFileUrl = urls[0]
  }
}

const handleCvFileError = (error: string) => {
  // Handle CV file upload errors
  console.error('CV file upload error:', error)
  // You can show toast notifications or set error states here
}

// Dynamic field management is now handled by BaseListInput component

// Form submission
const validateForm = () => {
  errors.email = validateEmail(formData.email)
  errors.password = validatePassword(formData.password)
  errors.confirmPassword = validateConfirmPassword(formData.confirmPassword)
  errors.name = validateRequired(formData.name, 'name')
  errors.phone = validatePhone(formData.phone)
  errors.gender = validateRequired(formData.gender, 'gender')
  errors.dateOfBirth = validateRequired(formData.dateOfBirth, 'dateOfBirth')
  errors.location = validateRequired(formData.location, 'location')
  errors.currentlyAtUniversity = validateRequired(formData.currentlyAtUniversity, 'currentlyAtUniversity')
  errors.university = validateRequired(formData.university, 'university')
  errors.major = validateRequired(formData.major, 'major')
  errors.isHubMember = validateRequired(formData.isHubMember, 'isHubMember')
}

const onSubmit = async () => {
  validateForm()

  if (!isFormValid.value) {
    toast.add({ variant: 'error', message: t('auth.register.validation.formInvalid') })
    return
  }

  loading.value = true

  try {
    // Upload CV file if provided
    let cvFileUrl = null
    if (formData.cvFileUrl) {
      // The uploadFile composable now returns the URL directly, so we can use it directly
      cvFileUrl = formData.cvFileUrl
    }

    // Prepare registration data
    const registrationData = {
      email: formData.email,
      password: formData.password,
      info: {
        // Personal Information
        name: formData.name,
        phone: formData.phone,
        gender: formData.gender,
        dateOfBirth: formData.dateOfBirth,
        location: formData.location,
        title: null,
        avatar: null,
        coverPhoto: null,
        region: null,

        // Social Links
        social: {
          website: formData.website || null,
          facebook: formData.facebook || null,
          linkedin: formData.linkedin || null
        },

        // Background Information
        cvFileUrl: cvFileUrl,
        academic: {
          currentlyAtUniversity: formData.currentlyAtUniversity,
          university: formData.university || null,
          major: formData.major || null
        },
        hub: {
          isHubMember: formData.isHubMember,
          club: formData.club || null,
          role: formData.role || null
        },
        honorsRewards: formData.honorsRewards.filter((honor: { title: string, issuer: string }) => honor.title || honor.issuer),
        experience: [],
        education: [],
        certifications: []
      }
    }

    // Register user
    const result = await register(registrationData)

    if (result.error) {
      toast.add({ variant: 'error', message: t('auth.register.errors.registrationFailed') + (result.error ? `: ${result.error}` : '') })
      return
    }

    toast.add({ variant: 'success', message: t('auth.register.messages.success') })

    // Redirect to login page with success message
    await navigateTo('/auth/login?registered=true')

  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error'
    toast.add({ variant: 'error', message: t('auth.register.errors.unexpected') + `: ${errorMessage}` })
  } finally {
    loading.value = false
  }
}

const saveAsDraft = async () => {
  // For now, just save to localStorage as draft
  const draftData = {
    ...formData,
    cvFileUrl: null // Can't serialize File object
  }

  localStorage.setItem('registerDraft', JSON.stringify(draftData))
  toast.add({ variant: 'success', message: t('auth.register.messages.draftSaved') })
}

// Load draft data on component mount
onMounted(() => {
  const draftData = localStorage.getItem('registerDraft')
  if (draftData) {
    try {
      const parsed = JSON.parse(draftData)
      Object.assign(formData, parsed)
    } catch (error) {
      console.error('Error loading draft:', error)
    }
  }
})
</script>

<style>
/* Register Page Specific Styles */
.register-page {
  background-color: var(--color-bg-primary);
  min-height: 100vh;
  padding: var(--spacing-xl) 0;
}

.register-container {
  max-width: 64rem;
  /* 1024px */
  margin: 0 auto;
  padding: 0 var(--spacing-xl);
}

.register-header {
  text-align: center;
  margin-bottom: var(--spacing-4xl);
}

.register-title {
  font-size: var(--font-size-4xl);
  font-weight: var(--font-weight-bold);
  color: var(--color-text-primary);
  margin-bottom: var(--spacing-sm);
}

.register-form-container {
  background-color: var(--color-bg-primary);
  border-radius: var(--border-radius-2xl);
  padding: var(--spacing-4xl);
  gap: var(--spacing-xl);
}

.register-section {
  border: 1px solid var(--color-border-primary);
  border-radius: var(--border-radius-lg);
}

.register-section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--spacing-lg);
  background-color: var(--color-bg-secondary);
  border-radius: var(--border-radius-lg) var(--border-radius-lg) 0 0;
  cursor: pointer;
}

.register-section-title {
  font-size: var(--font-size-lg);
  font-weight: var(--font-weight-semibold);
  color: var(--color-text-primary);
}

.register-section-content {
  padding: var(--spacing-xl);
  gap: var(--spacing-xl);
}

.register-form-group {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: var(--spacing-xl);
}

@media (min-width: 768px) {
  .register-form-group {
    grid-template-columns: repeat(3, 1fr);
  }
}

.register-form-field {
  display: flex;
  flex-direction: column;
}

.register-label {
  display: block;
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
  color: var(--color-text-secondary);
  margin-bottom: var(--spacing-sm);
}

.register-input {
  width: 100%;
  padding: var(--spacing-md) var(--spacing-lg);
  border: 1px solid var(--color-border-secondary);
  border-radius: var(--border-radius-md);
  font-size: var(--font-size-base);
  background-color: var(--color-bg-primary);
  transition: var(--transition-fast);
}

.register-input:focus {
  outline: none;
  border-color: transparent;
  box-shadow: 0 0 0 2px var(--color-cyan-custom);
}

.register-input.error {
  border-color: var(--color-error-500);
}

.register-select {
  width: 100%;
  padding: var(--spacing-md) var(--spacing-lg);
  border: 1px solid var(--color-border-secondary);
  border-radius: var(--border-radius-md);
  font-size: var(--font-size-base);
  background-color: var(--color-bg-primary);
  appearance: none;
  background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e");
  background-position: right var(--spacing-md) center;
  background-repeat: no-repeat;
  background-size: 1.5em 1.5em;
  transition: var(--transition-fast);
}

.register-select:focus {
  outline: none;
  border-color: transparent;
  box-shadow: 0 0 0 2px var(--color-cyan-custom);
}

.register-select.error {
  border-color: var(--color-error-500);
}

.register-error-message {
  margin-top: var(--spacing-xs);
  font-size: var(--font-size-sm);
  color: var(--color-error-600);
}

.register-file-upload {
  border: 2px dashed var(--color-border-secondary);
  border-radius: var(--border-radius-lg);
  padding: var(--spacing-5xl);
  text-align: center;
  cursor: pointer;
  transition: var(--transition-fast);
}

.register-file-upload:hover {
  border-color: var(--color-cyan-custom);
}

.register-file-upload-content {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.register-file-upload-icon {
  width: 3rem;
  height: 3rem;
  color: var(--color-text-tertiary);
  margin-bottom: var(--spacing-lg);
}

.register-file-upload-text {
  color: var(--color-text-secondary);
  font-weight: var(--font-weight-medium);
}

.register-file-description {
  font-size: var(--font-size-sm);
  color: var(--color-text-tertiary);
  margin-top: var(--spacing-sm);
}

.register-file-selected {
  font-size: var(--font-size-sm);
  color: var(--color-success-600);
  margin-top: var(--spacing-sm);
}

.register-dynamic-section {
  margin-bottom: var(--spacing-lg);
}

.register-dynamic-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: var(--spacing-lg);
}

.register-dynamic-add-button {
  color: var(--color-cyan-custom);
  transition: var(--transition-fast);
}

.register-dynamic-add-button:hover {
  color: var(--color-cyan-custom-hover);
}

.register-dynamic-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--spacing-lg);
  position: relative;
  margin-bottom: var(--spacing-lg);
}

@media (min-width: 768px) {
  .register-dynamic-row {
    grid-template-columns: 1fr 1fr;
  }
}

.register-dynamic-remove {
  display: flex;
  align-items: center;
}

.register-dynamic-remove-button {
  margin-left: var(--spacing-sm);
  color: var(--color-error-500);
  transition: var(--transition-fast);
}

.register-dynamic-remove-button:hover {
  color: var(--color-error-600);
}

.register-actions {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-lg);
  padding-top: var(--spacing-xl);
}

.register-button {
  padding: var(--spacing-md) var(--spacing-4xl);
  border-radius: var(--border-radius-2xl);
  font-weight: var(--font-weight-medium);
  min-width: 10rem;
  transition: var(--transition-fast);
  display: flex;
  align-items: center;
  justify-content: center;
}

.register-button-secondary {
  border: 2px solid var(--color-border-secondary);
  color: var(--color-text-secondary);
  background-color: transparent;
}

.register-button-secondary:hover {
  border-color: var(--color-border-tertiary);
  color: var(--color-text-primary);
}

.register-button-primary {
  background-color: var(--color-cyan-custom);
  color: var(--color-text-primary);
  border: none;
}

.register-button-primary:hover {
  background-color: var(--color-cyan-custom-hover);
}

.register-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.register-login-link {
  text-align: center;
  padding-top: var(--spacing-lg);
}

.register-login-text {
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
}

.register-login-anchor {
  font-weight: var(--font-weight-medium);
  color: var(--color-cyan-custom);
  text-decoration: none;
  transition: var(--transition-fast);
}

.register-login-anchor:hover {
  text-decoration: underline;
}

.register-required {
  color: var(--color-error-500);
}

.register-chevron {
  width: 1.25rem;
  height: 1.25rem;
  color: var(--color-text-secondary);
  transition: var(--transition-fast);
}

.register-loading-icon {
  animation: spin 1s linear infinite;
  margin-right: var(--spacing-md);
  width: 1.25rem;
  height: 1.25rem;
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }

  to {
    transform: rotate(360deg);
  }
}
</style>