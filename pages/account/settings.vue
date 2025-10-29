<template>
  <div class="settings-page">
    <!-- Header Banner Section -->
    <ProfileHeader v-model:user-profile="userProfile">
      <template #actions>
        <button class="founder-profile-btn">
          {{ t('profile.createFounderProfile') }}
        </button>
      </template>
    </ProfileHeader>

    <!-- Navigation Tabs -->
    <ProfileNavigation :active-path="$route.path" />

    <!-- Main Content -->
    <div class="settings-content">
      <div class="content-grid">
        <!-- User Corner Card -->
        <div class="info-card">
          <div class="card-header">
            <h3 class="card-title">{{ $t('profile.userCorner') }}</h3>
          </div>

          <div class="card-content">
            <div class="info-item">
              <span class="info-label">{{ $t('profile.email') }}:</span>
              <span class="info-value">{{ userProfile.email }}</span>
            </div>
          </div>
        </div>

        <!-- Password Card -->
        <div class="info-card">
          <div class="card-header">
            <h3 class="card-title">{{ $t('profile.password') }}</h3>
            <button class="edit-btn" @click="showPasswordModal = true">
              <Icon name="heroicons:pencil" class="edit-icon" />
              <span>{{ t('profile.changePassword') }}</span>
            </button>
          </div>

          <div class="card-content">
            <div class="info-item">
              <span class="info-label">{{ $t('profile.password') }}:</span>
              <span class="info-value">*********</span>
            </div>
            <div class="info-item">
              <span class="info-label">{{ $t('profile.latestChange') }}:</span>
              <span class="info-value">{{ lastPasswordChange }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Modals -->

    <BaseModal v-model="showPasswordModal" :title="$t('profile.changePassword')" size="md">
      <PasswordChangeForm @save="updatePassword" @cancel="showPasswordModal = false" />
    </BaseModal>


  </div>
</template>

<script setup lang="ts">
import type { UserProfile, UserExperience, UserEducation, UserCertification, UserSocial, UserAcademic, UserHub, UserHonorReward } from '~/types/apiTypes'
import ProfileHeader from '~/components/profile/ProfileHeader.vue'
import ProfileNavigation from '~/components/profile/ProfileNavigation.vue'

// Page meta
definePageMeta({
  layout: 'default',
  middleware: ['auth']
})

// Composables
const { t } = useI18n()
const { getOwnUser, updateUserPassword } = useUserApi()
const { error: showErrorToast, promise: showPromiseToast } = useMyToast()

// Reactive data
const userProfile = ref<UserProfile>({
  id: '',
  date_created: 0,
  date_updated: 0,
  email: '',
  google_token: null,
  facebook_token: null,
  info: {
    name: '',
    phone: '',
    gender: '',
    dateOfBirth: '',
    location: '',
    title: null,
    avatar: '/images/users/avatar-1.jpg',
    coverPhoto: null,
    region: null,
    social: {
      website: null,
      facebook: null,
      linkedin: null
    },
    cvFileUrl: null,
    academic: null,
    hub: null,
    honorsRewards: [],
    experience: [],
    education: [],
    certifications: []
  },
  permission: null,
  names_permission: null
})

const lastPasswordChange = ref('')

// Modal states
const showPasswordModal = ref(false)

// Methods
const loadUserProfile = async () => {
  try {
    const response = await getOwnUser()
    if (response.data) {
      // Transform API response to our UserProfile format
      const apiUser = response.data

      // Parse the info field from Record<string, unknown> to UserInfo
      const userInfo = {
        name: (apiUser.info?.name as string) || '',
        phone: (apiUser.info?.phone as string) || '',
        gender: (apiUser.info?.gender as string) || '',
        dateOfBirth: (apiUser.info?.dateOfBirth as string) || '',
        location: (apiUser.info?.location as string) || '',
        title: (apiUser.info?.title as string) || null,
        avatar: (apiUser.info?.avatar as string) || null,
        coverPhoto: (apiUser.info?.coverPhoto as string) || null,
        region: (apiUser.info?.region as string) || null,
        social: {
          website: (apiUser.info?.social as UserSocial)?.website || null,
          facebook: (apiUser.info?.social as UserSocial)?.facebook || null,
          linkedin: (apiUser.info?.social as UserSocial)?.linkedin || null
        },
        cvFileUrl: (apiUser.info?.cvFileUrl as string) || null,
        academic: apiUser.info?.academic as UserAcademic || null,
        hub: apiUser.info?.hub as UserHub || null,
        honorsRewards: (apiUser.info?.honorsRewards as UserHonorReward[]) || [],
        experience: (apiUser.info?.experience as UserExperience[]) || [],
        education: (apiUser.info?.education as UserEducation[]) || [],
        certifications: (apiUser.info?.certifications as UserCertification[]) || []
      }

      userProfile.value = {
        id: apiUser.id,
        date_created: apiUser.date_created,
        date_updated: apiUser.date_updated,
        email: apiUser.email || '',
        google_token: apiUser.google_token,
        facebook_token: apiUser.facebook_token,
        info: userInfo,
        permission: apiUser.permission,
        names_permission: apiUser.names_permission
      }
    }
  } catch (error) {
    console.error('Error loading user profile:', error)
    showErrorToast(t('common.errorLoadingProfile'))
  }
}

const updatePassword = async (passwordData: { currentPassword: string; newPassword: string; confirmPassword: string }) => {
  try {
    await showPromiseToast(
      (async () => {
        const response = await updateUserPassword({
          password: passwordData.currentPassword,
          new_password: passwordData.newPassword,
          confirm_password: passwordData.confirmPassword
        })

        if (!response.data) {
          throw new Error('Password update failed')
        }

        showPasswordModal.value = false
        lastPasswordChange.value = new Date().toLocaleDateString('en-GB')
        return response.data
      })(),
      {
        loading: t('common.updatingPassword'),
        success: t('common.passwordUpdated'),
        error: t('common.errorUpdatingPassword')
      }
    )
  } catch (error) {
    console.error('Error updating password:', error)
    showErrorToast(t('common.errorUpdatingPassword'))
  }
}



// Lifecycle
onMounted(() => {
  loadUserProfile()
})
</script>

<style scoped>
.settings-page {
  min-height: 100vh;
  background-color: var(--color-bg-secondary);
}

/* Header Banner Section */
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
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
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
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  background: var(--color-bg-secondary);
  border: none;
  border-radius: 0.5rem;
  color: var(--color-text-primary);
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
}

.cover-photo-btn:hover {
  background: rgba(255, 255, 255, 1);
  transform: translateY(-1px);
}

.btn-icon {
  width: 1rem;
  height: 1rem;
}

/* Profile Info Section */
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
  border: 4px solid white;
  overflow: hidden;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
}

.avatar-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.avatar-edit-btn {
  position: absolute;
  bottom: 0.5rem;
  right: 0.5rem;
  width: 2rem;
  height: 2rem;
  background: var(--color-primary-500);
  border: 2px solid white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
}

.avatar-edit-btn:hover {
  background: var(--color-primary-600);
  transform: scale(1.05);
}

.avatar-icon {
  width: 0.75rem;
  height: 0.75rem;
  color: white;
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
  color: white;
  text-decoration: none;
  transition: all 0.2s ease;
}

.social-link:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.social-icon {
  width: 1.25rem;
  height: 1.25rem;
}

.founder-profile-btn {
  padding: 0.75rem 1.5rem;
  background: var(--color-cyan-custom);
  color: var(--color-text-inverse);
  border: none;
  border-radius: 0.5rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
}

.founder-profile-btn:hover {
  background: var(--color-cyan-custom-hover);
  transform: translateY(-1px);
}

/* Navigation */
.profile-navigation {
  background: var(--color-bg-primary);
  border-bottom: 1px solid var(--color-border-primary);
  margin-bottom: 2rem;
}

.nav-tabs {
  display: flex;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
}

.nav-tab {
  padding: 1rem 1.5rem;
  color: var(--color-text-secondary);
  text-decoration: none;
  font-weight: 500;
  border-bottom: 2px solid transparent;
  transition: all 0.2s ease;
}

.nav-tab:hover {
  color: var(--color-text-primary);
}

.nav-tab.active {
  color: var(--color-cyan-custom);
  border-bottom-color: var(--color-cyan-custom);
}

/* Content */
.settings-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
}

.content-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 2rem;
}

.info-card {
  background: var(--color-bg-primary);
  border-radius: 1rem;
  padding: 1.5rem;
  box-shadow: var(--shadow-sm);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
}

.card-title {
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--color-text-primary);
  margin: 0;
}

.edit-btn {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  background: none;
  border: none;
  color: var(--color-cyan-custom);
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
}

.edit-btn:hover {
  color: var(--color-cyan-custom-hover);
  background: var(--color-bg-tertiary);
  border-radius: 0.5rem;
}

.edit-icon {
  width: 1rem;
  height: 1rem;
}

.card-content {
  space-y: 1rem;
}

.info-item {
  display: flex;
  justify-content: space-between;
  padding: 0.75rem 0;
  border-bottom: 1px solid var(--color-border-primary);
}

.info-item:last-child {
  border-bottom: none;
}

.info-label {
  font-weight: 500;
  color: var(--color-text-secondary);
}

.info-value {
  color: var(--color-text-primary);
}

/* Responsive Design */
@media (max-width: 768px) {
  .settings-content {
    padding: 0 1rem;
  }

  .content-grid {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }

  .info-card {
    padding: 1rem;
  }

  .card-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.75rem;
  }

  .info-item {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.25rem;
  }

  .nav-tabs {
    overflow-x: auto;
    padding: 0 1rem;
  }

  .nav-tab {
    white-space: nowrap;
  }
}

@media (max-width: 480px) {
  .settings-content {
    padding: 0 0.75rem;
  }

  .content-grid {
    gap: 1rem;
  }

  .info-card {
    padding: 0.75rem;
  }

  .card-title {
    font-size: 1.125rem;
  }
}
</style>