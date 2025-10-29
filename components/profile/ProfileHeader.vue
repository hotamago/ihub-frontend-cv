<template>
    <div class="profile-header">
        <div class="profile-banner">
            <div class="banner-background">
                <div class="banner-pattern"></div>
            </div>
            <!-- Cover Photo Change Button -->
            <BaseButton variant="outline" size="sm" class="cover-photo-btn" @click="showCoverPhotoModal = true">
                <Icon name="heroicons:camera" class="btn-icon" />
                <span>{{ t('profile.changeCoverPhoto') }}</span>
            </BaseButton>
        </div>
        <!-- Profile Info Section -->
        <div class="profile-info">
            <div class="profile-avatar-section">
                <div class="profile-avatar">
                    <img :src="userProfile.info?.avatar || '/images/users/avatar-1.jpg'" :alt="userProfile.info?.name"
                        class="avatar-image" />
                    <BaseButton variant="primary" size="sm" class="avatar-edit-btn" @click="showAvatarModal = true">
                        <Icon name="heroicons:camera" class="avatar-icon" />
                    </BaseButton>
                </div>
                <div class="profile-details">
                    <h1 class="profile-name">{{ userProfile.info?.name }}</h1>
                    <p class="profile-title">{{ userProfile.info?.title || '' }}</p>
                </div>
            </div>
            <!-- Social Links -->
            <div class="social-links">
                <a v-if="userProfile.email" :href="'mailto:' + userProfile.email" class="social-link">
                    <Icon name="heroicons:envelope" class="social-icon" />
                </a>
                <a v-if="userProfile.info?.social?.facebook" :href="userProfile.info.social.facebook"
                    class="social-link" target="_blank">
                    <Icon name="heroicons:facebook" class="social-icon" />
                </a>
                <a v-if="userProfile.info?.social?.linkedin" :href="userProfile.info.social.linkedin"
                    class="social-link" target="_blank">
                    <Icon name="heroicons:linkedin" class="social-icon" />
                </a>
            </div>
            <slot name="actions">
                <!-- For extra actions like 'Create Founder Profile' button -->
            </slot>
        </div>

        <!-- Modals -->
        <BaseModal v-model="showAvatarModal" :title="$t('profile.changeAvatar')" size="sm">
            <AvatarUploadForm :current-avatar="userProfile.info?.avatar || ''" @save="updateAvatar"
                @cancel="showAvatarModal = false" />
        </BaseModal>

        <BaseModal v-model="showCoverPhotoModal" :title="$t('profile.changeCoverPhoto')" size="sm">
            <CoverPhotoUploadForm :current-cover="userProfile.info?.coverPhoto || ''" @save="updateCoverPhoto"
                @cancel="showCoverPhotoModal = false" />
        </BaseModal>
    </div>
</template>

<script setup lang="ts">
import type { UserProfile } from '~/types/apiTypes'

const { t } = useI18n()
const { updateUserInfo } = useUserApi()
// Removed uploadFile since we're now handling URLs directly
const { error: showErrorToast, promise: showPromiseToast } = useMyToast()

const props = defineProps<{
    userProfile: UserProfile
}>()

const emit = defineEmits(['update:userProfile'])

// Modal states
const showAvatarModal = ref(false)
const showCoverPhotoModal = ref(false)

// Methods
const updateAvatar = async (avatarUrl: string) => {
    try {
        await showPromiseToast(
            (async () => {
                await updateUserInfo({
                    info: {
                        ...props.userProfile.info,
                        avatar: avatarUrl
                    }
                })

                // Emit updated profile
                const updatedProfile = {
                    ...props.userProfile,
                    info: {
                        ...props.userProfile.info,
                        avatar: avatarUrl
                    }
                }
                emit('update:userProfile', updatedProfile)

                showAvatarModal.value = false
                return { file_url: avatarUrl }
            })(),
            {
                loading: t('common.uploadingAvatar'),
                success: t('common.avatarUpdated'),
                error: t('common.errorUpdatingAvatar')
            }
        )
    } catch (error) {
        console.error('Error updating avatar:', error)
        showErrorToast(t('common.errorUpdatingAvatar'))
    }
}

const updateCoverPhoto = async (coverUrl: string) => {
    try {
        await showPromiseToast(
            (async () => {
                await updateUserInfo({
                    info: {
                        ...props.userProfile.info,
                        coverPhoto: coverUrl
                    }
                })

                // Emit updated profile
                const updatedProfile = {
                    ...props.userProfile,
                    info: {
                        ...props.userProfile.info,
                        coverPhoto: coverUrl
                    }
                }
                emit('update:userProfile', updatedProfile)

                showCoverPhotoModal.value = false
                return { file_url: coverUrl }
            })(),
            {
                loading: t('common.uploadingCoverPhoto'),
                success: t('common.coverPhotoUpdated'),
                error: t('common.errorUpdatingCoverPhoto')
            }
        )
    } catch (error) {
        console.error('Error updating cover photo:', error)
        showErrorToast(t('common.errorUpdatingCoverPhoto'))
    }
}
</script>

<style scoped>
.profile-header {
    position: relative;
    margin-bottom: 2rem;
}

.profile-banner {
    position: relative;
    height: 300px;
    overflow: hidden;
    border-radius: 0 0 1rem 1rem;
}

.banner-background {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(135deg, var(--color-cyan-custom) 0%, var(--color-cyan-custom-hover) 100%);
}

.banner-pattern {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-image:
        radial-gradient(circle at 25% 25%, rgba(255, 255, 255, 0.1) 0%, transparent 50%),
        radial-gradient(circle at 75% 75%, rgba(255, 255, 255, 0.1) 0%, transparent 50%);
}

.cover-photo-btn {
    position: absolute;
    top: 1rem;
    right: 1rem;
    z-index: 10;
    background: var(--color-bg-secondary) !important;
    color: var(--color-text-primary) !important;
    border-color: var(--color-border-primary) !important;
}

.cover-photo-btn:hover {
    background: rgba(255, 255, 255, 1) !important;
    transform: translateY(-1px);
}

.btn-icon {
    width: 1rem;
    height: 1rem;
}

.profile-info {
    position: relative;
    padding: 0 2rem 2rem;
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    margin-top: -80px;
}

.profile-avatar-section {
    display: flex;
    align-items: flex-end;
    gap: 1.5rem;
}

.profile-avatar {
    position: relative;
    width: 160px;
    height: 160px;
    border-radius: 50%;
    border: 4px solid var(--color-bg-primary);
    overflow: visible;
    box-shadow: var(--shadow-lg);
}

.avatar-image {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 50%;
}

.avatar-edit-btn {
    position: absolute;
    bottom: 0.25rem;
    right: 0.25rem;
    width: 2.5rem;
    height: 2.5rem;
    border-radius: 50%;
    z-index: 20;
    box-shadow: var(--shadow-md);
    padding: 0 !important;
    min-width: 2.5rem !important;
    min-height: 2.5rem !important;
}

.avatar-edit-btn:hover {
    transform: scale(1.05);
    box-shadow: var(--shadow-lg);
}

.avatar-icon {
    width: 1rem;
    height: 1rem;
    color: var(--color-text-inverse);
}

.profile-details {
    margin-bottom: 1rem;
}

.profile-name {
    font-size: 2rem;
    font-weight: 700;
    color: var(--color-text-primary);
    margin: 0 0 0.5rem 0;
}

.profile-title {
    font-size: 1.125rem;
    color: var(--color-text-secondary);
    margin: 0;
}

.social-links {
    display: flex;
    gap: 0.75rem;
    margin-bottom: 1rem;
}

.social-link {
    width: 2.5rem;
    height: 2.5rem;
    background: var(--color-text-primary);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--color-text-inverse);
    text-decoration: none;
    transition: all 0.2s ease;
}

.social-link:hover {
    transform: translateY(-2px);
    box-shadow: var(--shadow-lg);
}

.social-icon {
    width: 1.25rem;
    height: 1.25rem;
}

/* Responsive Design */
@media (max-width: 768px) {
    .profile-banner {
        height: 200px;
    }

    .profile-info {
        flex-direction: column;
        align-items: center;
        text-align: center;
        gap: 1rem;
        margin-top: -60px;
        padding: 0 1rem 1rem;
    }

    .profile-avatar-section {
        flex-direction: column;
        align-items: center;
        text-align: center;
        gap: 1rem;
    }

    .profile-avatar {
        width: 120px;
        height: 120px;
    }

    .avatar-edit-btn {
        width: 2.25rem;
        height: 2.25rem;
        bottom: 0.125rem;
        right: 0.125rem;
        min-width: 2.25rem !important;
        min-height: 2.25rem !important;
    }

    .avatar-icon {
        width: 0.875rem;
        height: 0.875rem;
    }

    .profile-name {
        font-size: 1.5rem;
    }

    .profile-title {
        font-size: 1rem;
    }

    .social-links {
        justify-content: center;
    }

    .cover-photo-btn {
        top: 0.5rem;
        right: 0.5rem;
        padding: 0.375rem 0.75rem !important;
        font-size: 0.75rem;
    }

    .btn-icon {
        width: 0.875rem;
        height: 0.875rem;
    }
}

@media (max-width: 480px) {
    .profile-banner {
        height: 180px;
    }

    .profile-info {
        margin-top: -50px;
        padding: 0 0.75rem 0.75rem;
    }

    .profile-avatar {
        width: 100px;
        height: 100px;
    }

    .avatar-edit-btn {
        width: 2rem;
        height: 2rem;
        min-width: 2rem !important;
        min-height: 2rem !important;
    }

    .avatar-icon {
        width: 0.75rem;
        height: 0.75rem;
    }

    .profile-name {
        font-size: 1.25rem;
    }

    .profile-title {
        font-size: 0.875rem;
    }

    .social-links {
        gap: 0.5rem;
    }

    .social-link {
        width: 2rem;
        height: 2rem;
    }

    .social-icon {
        width: 1rem;
        height: 1rem;
    }
}
</style>