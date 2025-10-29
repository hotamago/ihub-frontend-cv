<template>
    <div class="education-form">
        <form @submit.prevent="handleSubmit" class="form">
            <div class="form-group">
                <BaseInput v-model="formData.institution" :label="$t('profile.institution')"
                    :placeholder="$t('profile.enterInstitution')" required />
            </div>

            <div class="form-group">
                <BaseInput v-model="formData.major" :label="$t('profile.major')" :placeholder="$t('profile.enterMajor')"
                    required />
            </div>

            <div class="form-group">
                <BaseInput v-model="formData.degree" :label="$t('profile.degree')"
                    :placeholder="$t('profile.enterDegree')" />
            </div>

            <div class="form-row">
                <div class="form-group">
                    <BaseInput v-model="formData.startDate" type="date" :label="$t('profile.startDate')" required />
                </div>

                <div class="form-group">
                    <BaseInput v-model="formData.endDate" type="date" :label="$t('profile.endDate')"
                        :disabled="formData.isCurrent" />
                </div>
            </div>

            <div class="form-group">
                <label class="form-checkbox">
                    <input v-model="formData.isCurrent" type="checkbox" class="checkbox-input" />
                    <span class="checkbox-label">{{ $t('profile.currentEducation') }}</span>
                </label>
            </div>

            <div class="form-group">
                <BaseInput v-model="formData.logo" type="url" :label="$t('profile.institutionLogo')"
                    :placeholder="$t('profile.enterLogoUrl')" />
            </div>

            <div class="form-actions">
                <BaseButton variant="secondary" @click="$emit('cancel')">
                    {{ $t('common.cancel') }}
                </BaseButton>
                <BaseButton type="submit" :loading="loading" :disabled="loading">
                    {{ loading ? $t('common.saving') : $t('common.save') }}
                </BaseButton>
            </div>
        </form>
    </div>
</template>

<script setup lang="ts">
import type { UserEducation } from '~/types/apiTypes'

interface Props {
    education?: UserEducation | null
}

interface Emits {
    (e: 'save', data: UserEducation): void
    (e: 'cancel'): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

const loading = ref(false)

const formData = ref({
    institution: props.education?.institution || '',
    major: props.education?.major || '',
    degree: props.education?.degree || '',
    startDate: props.education?.startDate || '',
    endDate: props.education?.endDate || '',
    isCurrent: props.education?.isCurrent || false,
    logo: props.education?.logo || ''
})

const handleSubmit = async () => {
    loading.value = true

    try {
        const educationData: UserEducation = {
            id: props.education?.id || '',
            institution: formData.value.institution,
            major: formData.value.major,
            degree: formData.value.degree,
            startDate: formData.value.startDate,
            endDate: formData.value.isCurrent ? undefined : formData.value.endDate,
            isCurrent: formData.value.isCurrent,
            logo: formData.value.logo || undefined,
            info: {}
        }

        emit('save', educationData)
    } catch (error) {
        console.error('Error in form submission:', error)
    } finally {
        loading.value = false
    }
}
</script>

<style scoped>
.education-form {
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

.form-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1rem;
}

.form-checkbox {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    cursor: pointer;
}

.checkbox-input {
    width: 1rem;
    height: 1rem;
    accent-color: var(--color-primary-500);
}

.checkbox-label {
    font-size: 0.875rem;
    color: var(--color-text-primary);
}

.form-actions {
    display: flex;
    gap: 1rem;
    justify-content: flex-end;
    margin-top: 1rem;
}

@media (max-width: 768px) {
    .form-row {
        grid-template-columns: 1fr;
    }
}
</style>