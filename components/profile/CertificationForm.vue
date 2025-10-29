<template>
    <div class="certification-form">
        <form @submit.prevent="handleSubmit" class="form">
            <div class="form-group">
                <BaseInput v-model="formData.name" :label="$t('profile.certificationName')"
                    :placeholder="$t('profile.enterCertificationName')" required />
            </div>

            <div class="form-group">
                <BaseInput v-model="formData.issuingAuthority" :label="$t('profile.issuingAuthority')"
                    :placeholder="$t('profile.enterIssuingAuthority')" required />
            </div>

            <div class="form-group">
                <BaseInput v-model="formData.issueDate" type="date" :label="$t('profile.issueDate')" required />
            </div>

            <div class="form-group">
                <BaseInput v-model="formData.credentialId" :label="$t('profile.credentialId')"
                    :placeholder="$t('profile.enterCredentialId')" />
            </div>

            <div class="form-group">
                <BaseInput v-model="formData.logo" type="url" :label="$t('profile.authorityLogo')"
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
import type { UserCertification } from '~/types/apiTypes'

interface Props {
    certification?: UserCertification | null
}

interface Emits {
    (e: 'save', data: UserCertification): void
    (e: 'cancel'): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

const loading = ref(false)

const formData = ref({
    name: props.certification?.name || '',
    issuingAuthority: props.certification?.issuingAuthority || '',
    issueDate: props.certification?.issueDate || '',
    credentialId: props.certification?.credentialId || '',
    logo: props.certification?.logo || ''
})

const handleSubmit = async () => {
    loading.value = true

    try {
        const certificationData: UserCertification = {
            id: props.certification?.id || '',
            name: formData.value.name,
            issuingAuthority: formData.value.issuingAuthority,
            issueDate: formData.value.issueDate,
            credentialId: formData.value.credentialId || undefined,
            logo: formData.value.logo || undefined,
            info: {}
        }

        emit('save', certificationData)
    } catch (error) {
        console.error('Error in form submission:', error)
    } finally {
        loading.value = false
    }
}
</script>

<style scoped>
.certification-form {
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

.form-actions {
    display: flex;
    gap: 1rem;
    justify-content: flex-end;
    margin-top: 1rem;
}
</style>