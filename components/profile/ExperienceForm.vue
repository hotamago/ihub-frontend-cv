<template>
    <div class="experience-form">
        <form @submit.prevent="handleSubmit" class="form">
            <div class="form-group">
                <BaseInput v-model="formData.title" :label="$t('profile.jobTitle')"
                    :placeholder="$t('profile.enterJobTitle')" required />
            </div>

            <div class="form-group">
                <BaseInput v-model="formData.company" :label="$t('profile.company')"
                    :placeholder="$t('profile.enterCompany')" required />
            </div>

            <div class="form-group">
                <BaseInput v-model="formData.role" :label="$t('profile.role')" :placeholder="$t('profile.enterRole')"
                    required />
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
                    <span class="checkbox-label">{{ $t('profile.currentPosition') }}</span>
                </label>
            </div>

            <div class="form-group">
                <BaseInput v-model="formData.logo" type="url" :label="$t('profile.companyLogo')"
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
import type { UserExperience } from '~/types/apiTypes'

interface Props {
    experience?: UserExperience | null
}

interface Emits {
    (e: 'save', data: UserExperience): void
    (e: 'cancel'): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

const loading = ref(false)

const formData = ref({
    title: props.experience?.title || '',
    company: props.experience?.company || '',
    role: props.experience?.role || '',
    startDate: props.experience?.startDate || '',
    endDate: props.experience?.endDate || '',
    isCurrent: props.experience?.isCurrent || false,
    logo: props.experience?.logo || ''
})

const handleSubmit = async () => {
    loading.value = true

    try {
        const experienceData: UserExperience = {
            id: props.experience?.id || '',
            title: formData.value.title,
            company: formData.value.company,
            role: formData.value.role,
            startDate: formData.value.startDate,
            endDate: formData.value.isCurrent ? undefined : formData.value.endDate,
            isCurrent: formData.value.isCurrent,
            duration: calculateDuration(formData.value.startDate, formData.value.endDate, formData.value.isCurrent),
            logo: formData.value.logo || undefined,
            info: {}
        }

        emit('save', experienceData)
    } catch (error) {
        console.error('Error in form submission:', error)
    } finally {
        loading.value = false
    }
}

const calculateDuration = (startDate: string, endDate: string, isCurrent: boolean): string => {
    if (!startDate) return ''

    const start = new Date(startDate)
    const end = isCurrent ? new Date() : new Date(endDate)

    const diffTime = Math.abs(end.getTime() - start.getTime())
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    const diffMonths = Math.floor(diffDays / 30)
    const diffYears = Math.floor(diffMonths / 12)

    if (diffYears > 0) {
        return `${diffYears} year${diffYears > 1 ? 's' : ''}`
    } else if (diffMonths > 0) {
        return `${diffMonths} month${diffMonths > 1 ? 's' : ''}`
    } else {
        return `${diffDays} day${diffDays > 1 ? 's' : ''}`
    }
}
</script>

<style scoped>
.experience-form {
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