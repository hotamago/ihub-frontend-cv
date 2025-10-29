<template>
    <div class="password-change-form">
        <form @submit.prevent="handleSubmit" class="form">
            <div class="form-group">
                <BaseInput v-model="formData.currentPassword" type="password" :label="$t('profile.currentPassword')"
                    :placeholder="$t('profile.enterCurrentPassword')" required show-password-toggle />
            </div>

            <div class="form-group">
                <BaseInput v-model="formData.newPassword" type="password" :label="$t('profile.newPassword')"
                    :placeholder="$t('profile.enterNewPassword')" required show-password-toggle />
            </div>

            <div class="form-group">
                <BaseInput v-model="formData.confirmPassword" type="password" :label="$t('profile.confirmPassword')"
                    :placeholder="$t('profile.confirmNewPassword')" required show-password-toggle />
            </div>

            <div v-if="errorMessage" class="error-message">
                {{ errorMessage }}
            </div>

            <div class="form-actions">
                <BaseButton variant="secondary" @click="$emit('cancel')">
                    {{ $t('common.cancel') }}
                </BaseButton>
                <BaseButton type="submit" :loading="loading" :disabled="loading || !isFormValid">
                    {{ loading ? $t('common.updating') : $t('common.update') }}
                </BaseButton>
            </div>
        </form>
    </div>
</template>

<script setup lang="ts">
interface Emits {
    (e: 'save', data: { currentPassword: string; newPassword: string; confirmPassword: string }): void
    (e: 'cancel'): void
}

const emit = defineEmits<Emits>()

const { t } = useI18n()

const loading = ref(false)
const errorMessage = ref('')

const formData = ref({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
})

const isFormValid = computed(() => {
    return formData.value.currentPassword &&
        formData.value.newPassword &&
        formData.value.confirmPassword &&
        formData.value.newPassword === formData.value.confirmPassword &&
        formData.value.newPassword.length >= 8
})

const handleSubmit = async () => {
    if (!isFormValid.value) {
        errorMessage.value = t('profile.passwordValidationError')
        return
    }

    loading.value = true
    errorMessage.value = ''

    try {
        emit('save', {
            currentPassword: formData.value.currentPassword,
            newPassword: formData.value.newPassword,
            confirmPassword: formData.value.confirmPassword
        })
    } catch (error) {
        console.error('Error in form submission:', error)
        errorMessage.value = t('common.errorUpdatingPassword')
    } finally {
        loading.value = false
    }
}
</script>

<style scoped>
.password-change-form {
    padding: 1rem 0;
}

.form {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
}

.form-group {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
}

.error-message {
    padding: 0.75rem;
    background: var(--color-error-50);
    border: 1px solid var(--color-error-200);
    border-radius: 0.5rem;
    color: var(--color-error-700);
    font-size: 0.875rem;
}

.form-actions {
    display: flex;
    gap: 1rem;
    justify-content: flex-end;
    margin-top: 1rem;
}
</style>