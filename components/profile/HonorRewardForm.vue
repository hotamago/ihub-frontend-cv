<template>
    <div class="honor-reward-form">
        <form @submit.prevent="handleSubmit" class="form">
            <div class="form-group">
                <BaseInput v-model="formData.title" :label="$t('profile.honorTitle')"
                    :placeholder="$t('profile.enterHonorTitle')" required />
            </div>

            <div class="form-group">
                <BaseInput v-model="formData.issuer" :label="$t('profile.issuer')"
                    :placeholder="$t('profile.enterIssuer')" required />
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
import type { UserHonorReward } from '~/types/apiTypes'

interface Props {
    honorReward?: UserHonorReward | null
}

interface Emits {
    (e: 'save', data: UserHonorReward): void
    (e: 'cancel'): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

const loading = ref(false)

const formData = ref({
    title: props.honorReward?.title || '',
    issuer: props.honorReward?.issuer || ''
})

const handleSubmit = async () => {
    loading.value = true

    try {
        const honorRewardData: UserHonorReward = {
            title: formData.value.title,
            issuer: formData.value.issuer
        }

        emit('save', honorRewardData)
    } catch (error) {
        console.error('Error in form submission:', error)
    } finally {
        loading.value = false
    }
}
</script>

<style scoped>
.honor-reward-form {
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