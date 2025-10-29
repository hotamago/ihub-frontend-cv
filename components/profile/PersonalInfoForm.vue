<template>
    <div class="personal-info-form">
        <form @submit.prevent="handleSubmit" class="form">
            <div class="form-group">
                <BaseInput v-model="formData.name" :label="$t('profile.fullName')"
                    :placeholder="$t('profile.enterFullName')" required />
            </div>

            <div class="form-group">
                <BaseInput v-model="formData.title" :label="$t('profile.title')"
                    :placeholder="$t('profile.enterTitle')" />
            </div>

            <div class="form-group">
                <BaseInput v-model="formData.dateOfBirth" type="date" :label="$t('profile.dateOfBirth')" />
            </div>

            <div class="form-group">
                <BaseInput v-model="formData.phone" type="tel" :label="$t('profile.phoneNumber')"
                    :placeholder="$t('profile.enterPhoneNumber')" />
            </div>

            <div class="form-group">
                <BaseInput v-model="formData.location" :label="$t('profile.location')"
                    :placeholder="$t('profile.enterLocation')" />
            </div>

            <div class="form-group">
                <BaseInput v-model="formData.region" :label="$t('profile.region')"
                    :placeholder="$t('profile.enterRegion')" />
            </div>

            <!-- Social Links Section -->
            <div class="form-section">
                <h4 class="section-title">{{ $t('profile.socialLinks') }}</h4>
                <div class="form-row">
                    <div class="form-group">
                        <BaseInput v-model="formData.website" type="url" :label="$t('profile.website')"
                            :placeholder="$t('profile.enterWebsite')" />
                    </div>
                    <div class="form-group">
                        <BaseInput v-model="formData.facebook" type="url" :label="$t('profile.facebook')"
                            :placeholder="$t('profile.enterFacebook')" />
                    </div>
                </div>
                <div class="form-group">
                    <BaseInput v-model="formData.linkedin" type="url" :label="$t('profile.linkedin')"
                        :placeholder="$t('profile.enterLinkedin')" />
                </div>
            </div>

            <!-- Academic Information Section -->
            <div class="form-section">
                <h4 class="section-title">{{ $t('profile.academicInfo') }}</h4>
                <div class="form-group">
                    <BaseDropdown v-model="formData.currentlyAtUniversity" :label="$t('profile.currentlyAtUniversity')"
                        :placeholder="$t('profile.chooseOption')" :options="yesNoOptions" />
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <BaseInput v-model="formData.university" :label="$t('profile.university')"
                            :placeholder="$t('profile.enterUniversity')" />
                    </div>
                    <div class="form-group">
                        <BaseInput v-model="formData.major" :label="$t('profile.major')"
                            :placeholder="$t('profile.enterMajor')" />
                    </div>
                </div>
            </div>

            <!-- Hub Information Section -->
            <div class="form-section">
                <h4 class="section-title">{{ $t('profile.hubInfo') }}</h4>
                <div class="form-group">
                    <BaseDropdown v-model="formData.isHubMember" :label="$t('profile.isHubMember')"
                        :placeholder="$t('profile.chooseOption')" :options="yesNoOptions" />
                </div>
                <div v-if="formData.isHubMember === 'yes'" class="form-row">
                    <div class="form-group">
                        <BaseInput v-model="formData.club" :label="$t('profile.club')"
                            :placeholder="$t('profile.enterClub')" />
                    </div>
                    <div class="form-group">
                        <BaseInput v-model="formData.role" :label="$t('profile.role')"
                            :placeholder="$t('profile.enterRole')" />
                    </div>
                </div>
            </div>

            <!-- CV File Upload Section -->
            <div class="form-section">
                <h4 class="section-title">{{ $t('profile.cvUpload') }}</h4>
                <div class="form-group">
                    <BaseUpfile v-model="formData.cvFileUrl" :label="$t('profile.cvFile')"
                        :primary-text="$t('profile.uploadCvText')" :description="$t('profile.uploadCvDescription')"
                        accepted-types=".pdf,.doc,.docx" :max-file-size="10 * 1024 * 1024"
                        icon-name="heroicons:document-text" size="md" upload-folder="cv" :is-public="false" />
                </div>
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
import type { UserProfile, UserProfileUpdate } from '~/types/apiTypes'

interface Props {
    profile: UserProfile
}

interface Emits {
    (e: 'save', data: UserProfileUpdate): void
    (e: 'cancel'): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

const { t } = useI18n()
const loading = ref(false)

const formData = ref({
    name: props.profile.info?.name || '',
    title: props.profile.info?.title || '',
    dateOfBirth: props.profile.info?.dateOfBirth || '',
    phone: props.profile.info?.phone || '',
    location: props.profile.info?.location || '',
    region: props.profile.info?.region || '',
    website: props.profile.info?.social?.website || '',
    facebook: props.profile.info?.social?.facebook || '',
    linkedin: props.profile.info?.social?.linkedin || '',
    currentlyAtUniversity: props.profile.info?.academic?.currentlyAtUniversity || '',
    university: props.profile.info?.academic?.university || '',
    major: props.profile.info?.academic?.major || '',
    isHubMember: props.profile.info?.hub?.isHubMember || '',
    club: props.profile.info?.hub?.club || '',
    role: props.profile.info?.hub?.role || '',
    cvFileUrl: props.profile.info?.cvFileUrl || null as string | null
})

// Dropdown options
const yesNoOptions = computed(() => [
    { value: 'yes', label: t('common.yes') },
    { value: 'no', label: t('common.no') }
])

const handleSubmit = async () => {
    loading.value = true

    try {
        const updateData: UserProfileUpdate = {
            info: {
                name: formData.value.name,
                phone: formData.value.phone,
                gender: props.profile.info?.gender || '',
                dateOfBirth: formData.value.dateOfBirth,
                location: formData.value.location,
                title: formData.value.title,
                avatar: props.profile.info?.avatar,
                coverPhoto: props.profile.info?.coverPhoto,
                region: formData.value.region,
                social: {
                    website: formData.value.website || null,
                    facebook: formData.value.facebook || null,
                    linkedin: formData.value.linkedin || null
                },
                cvFileUrl: formData.value.cvFileUrl,
                academic: {
                    currentlyAtUniversity: formData.value.currentlyAtUniversity,
                    university: formData.value.university || null,
                    major: formData.value.major || null
                },
                hub: {
                    isHubMember: formData.value.isHubMember,
                    club: formData.value.club || null,
                    role: formData.value.role || null
                },
                honorsRewards: props.profile.info?.honorsRewards || [],
                experience: props.profile.info?.experience || [],
                education: props.profile.info?.education || [],
                certifications: props.profile.info?.certifications || []
            }
        }

        emit('save', updateData)
    } catch (error) {
        console.error('Error in form submission:', error)
    } finally {
        loading.value = false
    }
}
</script>

<style scoped>
.personal-info-form {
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

.form-section {
    border-top: 1px solid var(--color-border-primary);
    padding-top: 1.5rem;
    margin-top: 1.5rem;
}

.section-title {
    font-size: 1rem;
    font-weight: 600;
    color: var(--color-text-primary);
    margin-bottom: 1rem;
}

.form-actions {
    display: flex;
    gap: 1rem;
    justify-content: flex-end;
    margin-top: 1rem;
}
</style>