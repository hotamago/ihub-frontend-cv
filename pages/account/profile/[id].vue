<template>
  <div class="profile-page">
    <!-- Loading State -->
    <div v-if="loading" class="loading-container">
      <BaseSpinner size="lg" />
      <p class="loading-text">{{ t('common.loading') }}</p>
    </div>

    <!-- Error State -->
    <div v-else-if="error" class="error-container">
      <Icon name="heroicons:exclamation-triangle" class="error-icon" />
      <h2 class="error-title">{{ t('common.error') }}</h2>
      <p class="error-message">{{ error }}</p>
      <button class="retry-btn" @click="loadProfile">
        {{ t('common.retry') }}
      </button>
    </div>

    <!-- Profile Content -->
    <div v-else-if="userProfile" class="profile-content">
      <!-- Header Banner Section -->
      <ProfileHeader v-model:user-profile="userProfile">
        <template #actions>
          <!-- Admin Actions -->
          <div v-if="isAdmin && canEdit" class="admin-actions">
            <button class="admin-btn edit-profile-btn" @click="showPersonalInfoModal = true">
              <Icon name="heroicons:pencil" class="btn-icon" />
              <span>{{ t('common.edit') }}</span>
            </button>
            <button class="admin-btn delete-user-btn" @click="showDeleteModal = true">
              <Icon name="heroicons:trash" class="btn-icon" />
              <span>{{ t('common.delete') }}</span>
            </button>
          </div>

          <!-- Non-admin actions -->
          <div v-else-if="!isAdmin && isOwnProfile" class="user-actions">
            <button class="founder-profile-btn">
              {{ t('profile.createFounderProfile') }}
            </button>
          </div>
        </template>
      </ProfileHeader>

      <!-- Main Content -->
      <div class="profile-content">
        <div class="content-grid">
          <!-- Personal Information Card -->
          <div class="info-card">
            <div class="card-header">
              <h3 class="card-title">{{ $t('profile.personalInformation') }}</h3>
              <button v-if="canEdit" class="edit-btn" @click="showPersonalInfoModal = true">
                <Icon name="heroicons:pencil" class="edit-icon" />
                <span>{{ t('common.edit') }}</span>
              </button>
            </div>

            <div class="card-content">
              <div class="info-item">
                <span class="info-label">{{ $t('profile.dob') }}:</span>
                <span class="info-value">{{ userProfile.info?.dateOfBirth || 'N/A' }}</span>
              </div>
              <div class="info-item">
                <span class="info-label">{{ $t('profile.phoneNumber') }}:</span>
                <span class="info-value">{{ userProfile.info?.phone || 'N/A' }}</span>
              </div>
              <div class="info-item">
                <span class="info-label">{{ $t('profile.email') }}:</span>
                <span class="info-value">{{ 'email' in userProfile ? userProfile.email : 'N/A' }}</span>
              </div>
              <div class="info-item">
                <span class="info-label">{{ $t('profile.location') }}:</span>
                <span class="info-value">{{ userProfile.info?.location || 'N/A' }}</span>
              </div>
              <div class="info-item">
                <span class="info-label">{{ $t('profile.region') }}:</span>
                <span class="info-value">{{ userProfile.info?.region || 'N/A' }}</span>
              </div>
              <div class="info-item">
                <span class="info-label">{{ $t('profile.website') }}:</span>
                <span class="info-value">
                  <a v-if="userProfile.info?.social?.website" :href="userProfile.info.social.website" target="_blank"
                    class="link">
                    {{ userProfile.info.social.website }}
                  </a>
                  <span v-else>N/A</span>
                </span>
              </div>
              <div class="info-item">
                <span class="info-label">{{ $t('profile.university') }}:</span>
                <span class="info-value">{{ userProfile.info?.academic?.university || 'N/A' }}</span>
              </div>
              <div class="info-item">
                <span class="info-label">{{ $t('profile.major') }}:</span>
                <span class="info-value">{{ userProfile.info?.academic?.major || 'N/A' }}</span>
              </div>
              <div class="info-item">
                <span class="info-label">{{ $t('profile.club') }}:</span>
                <span class="info-value">{{ userProfile.info?.hub?.club || 'N/A' }}</span>
              </div>
            </div>
          </div>

          <!-- Experience Card -->
          <div class="info-card">
            <div class="card-header">
              <h3 class="card-title">{{ $t('profile.experience') }}</h3>
              <button v-if="canEdit" class="add-btn" @click="openExperienceModal()">
                <Icon name="heroicons:plus" class="add-icon" />
                <span>{{ t('common.addMore') }}</span>
              </button>
            </div>

            <div class="card-content">
              <div v-for="exp in userProfile.info?.experience" :key="exp.id" class="experience-item">
                <div class="experience-logo">
                  <img :src="exp.logo || '/images/logos/logo.png'" :alt="exp.company" />
                </div>
                <div class="experience-details">
                  <h4 class="experience-title">{{ exp.title }}</h4>
                  <p class="experience-company">{{ exp.company }} - {{ exp.role }}</p>
                  <p class="experience-duration">{{ exp.startDate }} - {{ exp.isCurrent ? $t('common.present') :
                    exp.endDate || '' }} • {{ exp.duration || '' }}</p>
                </div>
                <div v-if="canEdit" class="experience-actions">
                  <button class="action-btn" @click="openExperienceModal(exp)">
                    <Icon name="heroicons:pencil" class="action-icon" />
                  </button>
                  <button class="action-btn delete-btn" @click="removeExperience(exp)">
                    <Icon name="heroicons:trash" class="action-icon" />
                  </button>
                </div>
              </div>

              <div v-if="!userProfile.info?.experience || userProfile.info?.experience.length === 0"
                class="empty-state">
                <Icon name="heroicons:briefcase" class="empty-icon" />
                <p class="empty-text">{{ $t('profile.noExperience') }}</p>
              </div>
            </div>
          </div>

          <!-- Education Card -->
          <div class="info-card">
            <div class="card-header">
              <h3 class="card-title">{{ $t('profile.education') }}</h3>
              <button v-if="canEdit" class="add-btn" @click="openEducationModal()">
                <Icon name="heroicons:plus" class="add-icon" />
                <span>{{ t('common.addMore') }}</span>
              </button>
            </div>

            <div class="card-content">
              <div v-for="edu in userProfile.info?.education" :key="edu.id" class="education-item">
                <div class="education-logo">
                  <img :src="edu.logo || '/images/logos/logo.png'" :alt="edu.institution" />
                </div>
                <div class="education-details">
                  <h4 class="education-institution">{{ edu.institution }}</h4>
                  <p class="education-major">{{ edu.major }}</p>
                  <p class="education-duration">{{ edu.startDate }} - {{ edu.isCurrent ? $t('common.present') :
                    edu.endDate }}</p>
                </div>
                <div v-if="canEdit" class="education-actions">
                  <button class="action-btn" @click="openEducationModal(edu)">
                    <Icon name="heroicons:pencil" class="action-icon" />
                  </button>
                  <button class="action-btn delete-btn" @click="removeEducation(edu)">
                    <Icon name="heroicons:trash" class="action-icon" />
                  </button>
                </div>
              </div>

              <div v-if="!userProfile.info?.education || userProfile.info?.education.length === 0" class="empty-state">
                <Icon name="heroicons:academic-cap" class="empty-icon" />
                <p class="empty-text">{{ $t('profile.noEducation') }}</p>
              </div>
            </div>
          </div>

          <!-- Honors & Rewards Card -->
          <div class="info-card">
            <div class="card-header">
              <h3 class="card-title">{{ $t('profile.honorsRewards') }}</h3>
              <button v-if="canEdit" class="add-btn" @click="openHonorRewardModal()">
                <Icon name="heroicons:plus" class="add-icon" />
                <span>{{ t('common.addMore') }}</span>
              </button>
            </div>

            <div class="card-content">
              <div v-for="honor in userProfile.info?.honorsRewards" :key="honor.title + honor.issuer"
                class="honor-reward-item">
                <div class="honor-reward-icon">
                  <Icon name="heroicons:trophy" class="trophy-icon" />
                </div>
                <div class="honor-reward-details">
                  <h4 class="honor-reward-title">{{ honor.title }}</h4>
                  <p class="honor-reward-issuer">{{ honor.issuer }}</p>
                </div>
                <div v-if="canEdit" class="honor-reward-actions">
                  <button class="action-btn" @click="openHonorRewardModal(honor)">
                    <Icon name="heroicons:pencil" class="action-icon" />
                  </button>
                  <button class="action-btn delete-btn" @click="removeHonorReward(honor)">
                    <Icon name="heroicons:trash" class="action-icon" />
                  </button>
                </div>
              </div>

              <div v-if="!userProfile.info?.honorsRewards || userProfile.info?.honorsRewards.length === 0"
                class="empty-state">
                <Icon name="heroicons:trophy" class="empty-icon" />
                <p class="empty-text">{{ $t('profile.noHonorsRewards') }}</p>
              </div>
            </div>
          </div>

          <!-- Certifications Card -->
          <div class="info-card">
            <div class="card-header">
              <h3 class="card-title">{{ $t('profile.certifications') }}</h3>
              <button v-if="canEdit" class="add-btn" @click="openCertificationModal()">
                <Icon name="heroicons:plus" class="add-icon" />
                <span>{{ t('common.addMore') }}</span>
              </button>
            </div>

            <div class="card-content">
              <div v-for="cert in userProfile.info?.certifications" :key="cert.id" class="certification-item">
                <div class="certification-logo">
                  <img :src="cert.logo || '/images/logos/logo.png'" :alt="cert.issuingAuthority" />
                </div>
                <div class="certification-details">
                  <h4 class="certification-name">{{ cert.name }}</h4>
                  <p class="certification-authority">{{ cert.issuingAuthority }}</p>
                  <p class="certification-details">{{ $t('profile.issued') }} {{ cert.issueDate }} • {{
                    $t('profile.credentialId') }}: {{ cert.credentialId }}</p>
                </div>
                <div v-if="canEdit" class="certification-actions">
                  <button class="action-btn" @click="openCertificationModal(cert)">
                    <Icon name="heroicons:ellipsis-vertical" class="action-icon" />
                  </button>
                  <button class="action-btn delete-btn" @click="removeCertification(cert)">
                    <Icon name="heroicons:trash" class="action-icon" />
                  </button>
                </div>
              </div>

              <div v-if="!userProfile.info?.certifications || userProfile.info?.certifications.length === 0"
                class="empty-state">
                <Icon name="heroicons:academic-cap" class="empty-icon" />
                <p class="empty-text">{{ $t('profile.noCertifications') }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Modals -->
    <BaseModal v-model="showPersonalInfoModal" :title="$t('profile.editPersonalInfo')" size="md">
      <PersonalInfoForm :profile="userProfile" @save="updatePersonalInfo" @cancel="showPersonalInfoModal = false" />
    </BaseModal>

    <BaseModal v-model="showExperienceModal"
      :title="editingExperience ? $t('profile.editExperience') : $t('profile.addExperience')" size="lg">
      <ExperienceForm :experience="editingExperience" @save="saveExperience" @cancel="closeExperienceModal" />
    </BaseModal>

    <BaseModal v-model="showEducationModal"
      :title="editingEducation ? $t('profile.editEducation') : $t('profile.addEducation')" size="lg">
      <EducationForm :education="editingEducation" @save="saveEducation" @cancel="closeEducationModal" />
    </BaseModal>

    <BaseModal v-model="showCertificationModal"
      :title="editingCertification ? $t('profile.editCertification') : $t('profile.addCertification')" size="lg">
      <CertificationForm :certification="editingCertification" @save="saveCertification"
        @cancel="closeCertificationModal" />
    </BaseModal>

    <BaseModal v-model="showHonorRewardModal"
      :title="editingHonorReward ? $t('profile.editHonorReward') : $t('profile.addHonorReward')" size="md">
      <HonorRewardForm :honor-reward="editingHonorReward" @save="saveHonorReward" @cancel="closeHonorRewardModal" />
    </BaseModal>

    <!-- Delete User Modal -->
    <BaseModal v-model="showDeleteModal" :title="$t('common.deleteUser')" size="md">
      <div class="delete-modal-content">
        <p class="delete-warning">{{ $t('common.deleteUserWarning') }}</p>
        <p class="delete-user-info">{{ userProfile?.info?.name || userProfile?.email }}</p>
        <div class="delete-actions">
          <button class="cancel-btn" @click="showDeleteModal = false">
            {{ t('common.cancel') }}
          </button>
          <button class="delete-btn" @click="deleteUser">
            {{ t('common.delete') }}
          </button>
        </div>
      </div>
    </BaseModal>
  </div>
</template>

<script setup lang="ts">
import type { UserProfile, UserProfilePublic, UserExperience, UserEducation, UserCertification, UserProfileUpdate, UserInfo, UserAcademic, UserHub, UserHonorReward, UserSocial, AdminUserResponse } from '~/types/apiTypes'
import ProfileHeader from '~/components/profile/ProfileHeader.vue'
import ProfileNavigation from '~/components/profile/ProfileNavigation.vue'

// Page meta
definePageMeta({
  layout: 'default'
})

// Route and composables
const route = useRoute()
const { t } = useI18n()
const { getUserProfile } = useUserApi()
const { getUserById, updateUserInfo: adminUpdateUserInfo, deleteUser: adminDeleteUser } = useAdminUserApi()
const { error: showErrorToast, promise: showPromiseToast } = useMyToast()
const { userProfile: currentUserProfile, isAdmin } = useUserProfile()
// Remove unused variable

// Reactive data
const userProfile = ref<UserProfile | UserProfilePublic | AdminUserResponse | null>(null)
const loading = ref(true)
const error = ref<string | null>(null)

// Modal states
const showPersonalInfoModal = ref(false)
const showExperienceModal = ref(false)
const showEducationModal = ref(false)
const showCertificationModal = ref(false)
const showHonorRewardModal = ref(false)
const showDeleteModal = ref(false)

// Editing states
const editingExperience = ref<UserExperience | null>(null)
const editingEducation = ref<UserEducation | null>(null)
const editingCertification = ref<UserCertification | null>(null)
const editingHonorReward = ref<UserHonorReward | null>(null)

// Computed properties
const userId = computed(() => route.params.id as string)
const isOwnProfile = computed(() => currentUserProfile.value?.id === userId.value)
const canEdit = computed(() => isAdmin.value || isOwnProfile.value)

// Load profile data
const loadProfile = async () => {
  loading.value = true
  error.value = null

  try {
    let response

    if (isAdmin.value) {
      // Admin can access full user data
      response = await getUserById(userId.value)
    } else {
      // Non-admin users get public profile data
      response = await getUserProfile(userId.value)
    }

    if (response.error || !response.data) {
      throw new Error(response.error || 'Failed to load user profile')
    }

    // Transform API response to our UserProfile format
    const apiUser = response.data
    const userInfo: UserInfo = {
      name: (apiUser.info?.name as string) || '',
      phone: (apiUser.info?.phone as string) || '',
      gender: (apiUser.info?.gender as string) || '',
      dateOfBirth: (apiUser.info?.dateOfBirth as string) || '',
      location: (apiUser.info?.location as string) || '',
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

    // Handle different profile types
    if (isAdmin.value) {
      // Admin gets full user data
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
      } as UserProfile
    } else {
      // Public profile has limited data
      userProfile.value = {
        id: apiUser.id,
        date_created: apiUser.date_created,
        date_updated: apiUser.date_updated,
        info: userInfo
      } as UserProfilePublic
    }
  } catch (err) {
    console.error('Error loading user profile:', err)
    error.value = err instanceof Error ? err.message : 'Failed to load user profile'
  } finally {
    loading.value = false
  }
}

// Update personal info
const updatePersonalInfo = async (updatedInfo: UserProfileUpdate) => {
  if (!canEdit.value) return

  try {
    await showPromiseToast(
      (async () => {
        const updateData = {
          info: {
            ...userProfile.value?.info,
            ...updatedInfo.info
          }
        }

        let response
        if (isAdmin.value) {
          response = await adminUpdateUserInfo(userId.value, updateData)
        } else {
          const { updateUserInfo } = useUserApi()
          response = await updateUserInfo(updateData)
        }

        if (!response.data) {
          throw new Error('Update failed')
        }

        // Update local state
        if (updatedInfo.info && userProfile.value && 'info' in userProfile.value) {
          userProfile.value.info = {
            ...userProfile.value.info,
            ...updatedInfo.info
          }
        }
        showPersonalInfoModal.value = false
        return response.data
      })(),
      {
        loading: t('common.updatingProfile'),
        success: t('common.profileUpdated'),
        error: t('common.errorUpdatingProfile')
      }
    )
  } catch (error) {
    console.error('Error updating personal info:', error)
    showErrorToast(t('common.errorUpdatingProfile'))
  }
}

// Experience methods
const openExperienceModal = (experience?: UserExperience) => {
  if (!canEdit.value) return
  editingExperience.value = experience || null
  showExperienceModal.value = true
}

const closeExperienceModal = () => {
  editingExperience.value = null
  showExperienceModal.value = false
}

const saveExperience = async (experience: UserExperience) => {
  if (!canEdit.value) return

  try {
    await showPromiseToast(
      (async () => {
        const currentExperience = userProfile.value?.info?.experience || []

        if (editingExperience.value) {
          // Update existing experience
          const index = currentExperience.findIndex(exp => exp.id === editingExperience.value?.id)
          if (index !== -1) {
            currentExperience[index] = experience
          }
        } else {
          // Add new experience
          experience.id = Date.now().toString()
          currentExperience.push(experience)
        }

        // Update API
        const updateData = {
          info: {
            ...userProfile.value?.info,
            experience: currentExperience
          }
        }

        let response
        if (isAdmin.value) {
          response = await adminUpdateUserInfo(userId.value, updateData)
        } else {
          const { updateUserInfo } = useUserApi()
          response = await updateUserInfo(updateData)
        }

        if (!response.data) {
          throw new Error('Update failed')
        }

        if (userProfile.value?.info) {
          userProfile.value.info.experience = currentExperience
        }
        closeExperienceModal()
        return response.data
      })(),
      {
        loading: t('common.savingExperience'),
        success: t('common.experienceSaved'),
        error: t('common.errorSavingExperience')
      }
    )
  } catch (error) {
    console.error('Error saving experience:', error)
    showErrorToast(t('common.errorSavingExperience'))
  }
}

// Education methods
const openEducationModal = (education?: UserEducation) => {
  if (!canEdit.value) return
  editingEducation.value = education || null
  showEducationModal.value = true
}

const closeEducationModal = () => {
  editingEducation.value = null
  showEducationModal.value = false
}

const saveEducation = async (education: UserEducation) => {
  if (!canEdit.value) return

  try {
    await showPromiseToast(
      (async () => {
        const currentEducation = userProfile.value?.info?.education || []

        if (editingEducation.value) {
          // Update existing education
          const index = currentEducation.findIndex(edu => edu.id === editingEducation.value?.id)
          if (index !== -1) {
            currentEducation[index] = education
          }
        } else {
          // Add new education
          education.id = Date.now().toString()
          currentEducation.push(education)
        }

        // Update API
        const updateData = {
          info: {
            ...userProfile.value?.info,
            education: currentEducation
          }
        }

        let response
        if (isAdmin.value) {
          response = await adminUpdateUserInfo(userId.value, updateData)
        } else {
          const { updateUserInfo } = useUserApi()
          response = await updateUserInfo(updateData)
        }

        if (!response.data) {
          throw new Error('Update failed')
        }

        if (userProfile.value?.info) {
          userProfile.value.info.education = currentEducation
        }
        closeEducationModal()
        return response.data
      })(),
      {
        loading: t('common.savingEducation'),
        success: t('common.educationSaved'),
        error: t('common.errorSavingEducation')
      }
    )
  } catch (error) {
    console.error('Error saving education:', error)
    showErrorToast(t('common.errorSavingEducation'))
  }
}

// Certification methods
const openCertificationModal = (certification?: UserCertification) => {
  if (!canEdit.value) return
  editingCertification.value = certification || null
  showCertificationModal.value = true
}

const closeCertificationModal = () => {
  editingCertification.value = null
  showCertificationModal.value = false
}

const saveCertification = async (certification: UserCertification) => {
  if (!canEdit.value) return

  try {
    await showPromiseToast(
      (async () => {
        const currentCertifications = userProfile.value?.info?.certifications || []

        if (editingCertification.value) {
          // Update existing certification
          const index = currentCertifications.findIndex(cert => cert.id === editingCertification.value?.id)
          if (index !== -1) {
            currentCertifications[index] = certification
          }
        } else {
          // Add new certification
          certification.id = Date.now().toString()
          currentCertifications.push(certification)
        }

        // Update API
        const updateData = {
          info: {
            ...userProfile.value?.info,
            certifications: currentCertifications
          }
        }

        let response
        if (isAdmin.value) {
          response = await adminUpdateUserInfo(userId.value, updateData)
        } else {
          const { updateUserInfo } = useUserApi()
          response = await updateUserInfo(updateData)
        }

        if (!response.data) {
          throw new Error('Update failed')
        }

        if (userProfile.value?.info) {
          userProfile.value.info.certifications = currentCertifications
        }
        closeCertificationModal()
        return response.data
      })(),
      {
        loading: t('common.savingCertification'),
        success: t('common.certificationSaved'),
        error: t('common.errorSavingCertification')
      }
    )
  } catch (error) {
    console.error('Error saving certification:', error)
    showErrorToast(t('common.errorSavingCertification'))
  }
}

// Honor Reward methods
const openHonorRewardModal = (honorReward?: UserHonorReward) => {
  if (!canEdit.value) return
  editingHonorReward.value = honorReward || null
  showHonorRewardModal.value = true
}

const closeHonorRewardModal = () => {
  editingHonorReward.value = null
  showHonorRewardModal.value = false
}

const saveHonorReward = async (honorReward: UserHonorReward) => {
  if (!canEdit.value) return

  try {
    await showPromiseToast(
      (async () => {
        const currentHonorsRewards = userProfile.value?.info?.honorsRewards || []

        if (editingHonorReward.value) {
          // Update existing honor reward
          const index = currentHonorsRewards.findIndex(honor =>
            honor.title === editingHonorReward.value?.title &&
            honor.issuer === editingHonorReward.value?.issuer
          )
          if (index !== -1) {
            currentHonorsRewards[index] = honorReward
          }
        } else {
          // Add new honor reward
          currentHonorsRewards.push(honorReward)
        }

        // Update API
        const updateData = {
          info: {
            ...userProfile.value?.info,
            honorsRewards: currentHonorsRewards
          }
        }

        let response
        if (isAdmin.value) {
          response = await adminUpdateUserInfo(userId.value, updateData)
        } else {
          const { updateUserInfo } = useUserApi()
          response = await updateUserInfo(updateData)
        }

        if (!response.data) {
          throw new Error('Update failed')
        }

        if (userProfile.value?.info) {
          userProfile.value.info.honorsRewards = currentHonorsRewards
        }
        closeHonorRewardModal()
        return response.data
      })(),
      {
        loading: t('common.savingHonorReward'),
        success: t('common.honorRewardSaved'),
        error: t('common.errorSavingHonorReward')
      }
    )
  } catch (error) {
    console.error('Error saving honor reward:', error)
    showErrorToast(t('common.errorSavingHonorReward'))
  }
}

// Remove methods
const removeHonorReward = async (honorReward: UserHonorReward) => {
  if (!canEdit.value) return

  try {
    await showPromiseToast(
      (async () => {
        const currentHonorsRewards = userProfile.value?.info?.honorsRewards || []
        const filteredHonorsRewards = currentHonorsRewards.filter(honor =>
          !(honor.title === honorReward.title && honor.issuer === honorReward.issuer)
        )

        // Update API
        const updateData = {
          info: {
            ...userProfile.value?.info,
            honorsRewards: filteredHonorsRewards
          }
        }

        let response
        if (isAdmin.value) {
          response = await adminUpdateUserInfo(userId.value, updateData)
        } else {
          const { updateUserInfo } = useUserApi()
          response = await updateUserInfo(updateData)
        }

        if (!response.data) {
          throw new Error('Update failed')
        }

        if (userProfile.value?.info) {
          userProfile.value.info.honorsRewards = filteredHonorsRewards
        }
        return response.data
      })(),
      {
        loading: t('common.removingHonorReward'),
        success: t('common.honorRewardRemoved'),
        error: t('common.errorRemovingHonorReward')
      }
    )
  } catch (error) {
    console.error('Error removing honor reward:', error)
    showErrorToast(t('common.errorRemovingHonorReward'))
  }
}

const removeCertification = async (certification: UserCertification) => {
  if (!canEdit.value) return

  try {
    await showPromiseToast(
      (async () => {
        const currentCertifications = userProfile.value?.info?.certifications || []
        const filteredCertifications = currentCertifications.filter(cert => cert.id !== certification.id)

        // Update API
        const updateData = {
          info: {
            ...userProfile.value?.info,
            certifications: filteredCertifications
          }
        }

        let response
        if (isAdmin.value) {
          response = await adminUpdateUserInfo(userId.value, updateData)
        } else {
          const { updateUserInfo } = useUserApi()
          response = await updateUserInfo(updateData)
        }

        if (!response.data) {
          throw new Error('Update failed')
        }

        if (userProfile.value?.info) {
          userProfile.value.info.certifications = filteredCertifications
        }
        return response.data
      })(),
      {
        loading: t('common.removingCertification'),
        success: t('common.certificationRemoved'),
        error: t('common.errorRemovingCertification')
      }
    )
  } catch (error) {
    console.error('Error removing certification:', error)
    showErrorToast(t('common.errorRemovingCertification'))
  }
}

const removeExperience = async (experience: UserExperience) => {
  if (!canEdit.value) return

  try {
    await showPromiseToast(
      (async () => {
        const currentExperience = userProfile.value?.info?.experience || []
        const filteredExperience = currentExperience.filter(exp => exp.id !== experience.id)

        // Update API
        const updateData = {
          info: {
            ...userProfile.value?.info,
            experience: filteredExperience
          }
        }

        let response
        if (isAdmin.value) {
          response = await adminUpdateUserInfo(userId.value, updateData)
        } else {
          const { updateUserInfo } = useUserApi()
          response = await updateUserInfo(updateData)
        }

        if (!response.data) {
          throw new Error('Update failed')
        }

        if (userProfile.value?.info) {
          userProfile.value.info.experience = filteredExperience
        }
        return response.data
      })(),
      {
        loading: t('common.removingExperience'),
        success: t('common.experienceRemoved'),
        error: t('common.errorRemovingExperience')
      }
    )
  } catch (error) {
    console.error('Error removing experience:', error)
    showErrorToast(t('common.errorRemovingExperience'))
  }
}

const removeEducation = async (education: UserEducation) => {
  if (!canEdit.value) return

  try {
    await showPromiseToast(
      (async () => {
        const currentEducation = userProfile.value?.info?.education || []
        const filteredEducation = currentEducation.filter(edu => edu.id !== education.id)

        // Update API
        const updateData = {
          info: {
            ...userProfile.value?.info,
            education: filteredEducation
          }
        }

        let response
        if (isAdmin.value) {
          response = await adminUpdateUserInfo(userId.value, updateData)
        } else {
          const { updateUserInfo } = useUserApi()
          response = await updateUserInfo(updateData)
        }

        if (!response.data) {
          throw new Error('Update failed')
        }

        if (userProfile.value?.info) {
          userProfile.value.info.education = filteredEducation
        }
        return response.data
      })(),
      {
        loading: t('common.removingEducation'),
        success: t('common.educationRemoved'),
        error: t('common.errorRemovingEducation')
      }
    )
  } catch (error) {
    console.error('Error removing education:', error)
    showErrorToast(t('common.errorRemovingEducation'))
  }
}

// Delete user (admin only)
const deleteUser = async () => {
  if (!isAdmin.value) return

  try {
    await showPromiseToast(
      (async () => {
        const response = await adminDeleteUser(userId.value)
        if (!response.data) {
          throw new Error('Delete failed')
        }

        showDeleteModal.value = false
        // Redirect to users list
        await navigateTo('/dashboard/users')
        return response.data
      })(),
      {
        loading: t('common.deletingUser'),
        success: t('common.userDeleted'),
        error: t('common.errorDeletingUser')
      }
    )
  } catch (error) {
    console.error('Error deleting user:', error)
    showErrorToast(t('common.errorDeletingUser'))
  }
}

// Lifecycle
onMounted(() => {
  loadProfile()
})

// Watch for route changes
watch(() => route.params.id, () => {
  if (route.params.id) {
    loadProfile()
  }
})
</script>

<style scoped>
.profile-page {
  min-height: 100vh;
  background-color: var(--color-bg-secondary);
}

/* Loading and Error States */
.loading-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 50vh;
  gap: 1rem;
}

.loading-text {
  color: var(--color-text-secondary);
  font-size: 1rem;
}

.error-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 50vh;
  gap: 1rem;
  text-align: center;
  padding: 2rem;
}

.error-icon {
  width: 4rem;
  height: 4rem;
  color: var(--color-error-500);
}

.error-title {
  font-size: 1.5rem;
  font-weight: 600;
  color: var(--color-text-primary);
  margin: 0;
}

.error-message {
  color: var(--color-text-secondary);
  margin: 0;
}

.retry-btn {
  padding: 0.75rem 1.5rem;
  background: var(--color-cyan-custom);
  color: var(--color-text-inverse);
  border: none;
  border-radius: 0.5rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
}

.retry-btn:hover {
  background: var(--color-cyan-custom-hover);
  transform: translateY(-1px);
}

/* Admin Actions */
.admin-actions {
  display: flex;
  gap: 1rem;
}

.admin-btn {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 0.5rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
}

.edit-profile-btn {
  background: var(--color-cyan-custom);
  color: var(--color-text-inverse);
}

.edit-profile-btn:hover {
  background: var(--color-cyan-custom-hover);
  transform: translateY(-1px);
}

.delete-user-btn {
  background: var(--color-error-500);
  color: white;
}

.delete-user-btn:hover {
  background: #dc2626;
  transform: translateY(-1px);
}

.btn-icon {
  width: 1rem;
  height: 1rem;
}

/* User Actions */
.user-actions {
  display: flex;
  gap: 1rem;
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

/* Content */
.profile-content {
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

.edit-btn,
.add-btn {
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

.edit-btn:hover,
.add-btn:hover {
  color: var(--color-cyan-custom-hover);
  background: var(--color-bg-tertiary);
  border-radius: 0.5rem;
}

.edit-icon,
.add-icon {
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

.info-value .link {
  color: var(--color-cyan-custom);
  text-decoration: none;
  transition: color 0.2s ease;
}

.info-value .link:hover {
  color: var(--color-cyan-custom-hover);
  text-decoration: underline;
}

/* Experience, Education, Certification, Honor Reward Items */
.experience-item,
.education-item,
.certification-item,
.honor-reward-item {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  padding: 1rem 0;
  border-bottom: 1px solid var(--color-border-primary);
}

.experience-item:last-child,
.education-item:last-child,
.certification-item:last-child,
.honor-reward-item:last-child {
  border-bottom: none;
}

.experience-logo,
.education-logo,
.certification-logo {
  width: 3rem;
  height: 3rem;
  border-radius: 0.5rem;
  overflow: hidden;
  flex-shrink: 0;
}

.experience-logo img,
.education-logo img,
.certification-logo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.honor-reward-icon {
  width: 3rem;
  height: 3rem;
  border-radius: 0.5rem;
  background: linear-gradient(135deg, var(--color-cyan-custom) 0%, var(--color-cyan-custom-hover) 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.trophy-icon {
  width: 1.5rem;
  height: 1.5rem;
  color: white;
}

.experience-details,
.education-details,
.certification-details,
.honor-reward-details {
  flex: 1;
}

.experience-title,
.education-institution,
.certification-name,
.honor-reward-title {
  font-size: 1rem;
  font-weight: 600;
  color: var(--color-text-primary);
  margin: 0 0 0.25rem 0;
}

.experience-company,
.education-major,
.certification-authority,
.honor-reward-issuer {
  font-size: 0.875rem;
  color: var(--color-text-secondary);
  margin: 0 0 0.25rem 0;
}

.experience-duration,
.education-duration,
.certification-details {
  font-size: 0.75rem;
  color: var(--color-text-tertiary);
  margin: 0;
}

.experience-actions,
.education-actions,
.certification-actions,
.honor-reward-actions {
  position: relative;
  display: flex;
  gap: 0.5rem;
}

.action-btn {
  width: 2rem;
  height: 2rem;
  background: none;
  border: none;
  border-radius: 50%;
  cursor: pointer;
  transition: all 0.2s ease;
}

.action-btn:hover {
  background: var(--color-bg-tertiary);
}

.action-btn.delete-btn:hover {
  background: var(--color-error-500);
  color: white;
}

.action-icon {
  width: 1rem;
  height: 1rem;
  color: var(--color-text-secondary);
}

.delete-btn .action-icon {
  color: var(--color-text-tertiary);
}

.delete-btn:hover .action-icon {
  color: white;
}

/* Empty State */
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 2rem 1rem;
  text-align: center;
  color: var(--color-text-tertiary);
}

.empty-icon {
  width: 3rem;
  height: 3rem;
  margin-bottom: 1rem;
  opacity: 0.5;
}

.empty-text {
  font-size: 0.875rem;
  margin: 0;
}

/* Delete Modal */
.delete-modal-content {
  padding: 1rem;
}

.delete-warning {
  color: var(--color-text-secondary);
  margin-bottom: 1rem;
}

.delete-user-info {
  font-weight: 600;
  color: var(--color-text-primary);
  margin-bottom: 1.5rem;
}

.delete-actions {
  display: flex;
  gap: 1rem;
  justify-content: flex-end;
}

.cancel-btn {
  padding: 0.5rem 1rem;
  background: var(--color-bg-tertiary);
  color: var(--color-text-primary);
  border: none;
  border-radius: 0.5rem;
  cursor: pointer;
  transition: all 0.2s ease;
}

.cancel-btn:hover {
  background: var(--color-border-primary);
}

.delete-btn {
  padding: 0.5rem 1rem;
  background: var(--color-error-500);
  color: white;
  border: none;
  border-radius: 0.5rem;
  cursor: pointer;
  transition: all 0.2s ease;
}

.delete-btn:hover {
  background: #dc2626;
}

/* Responsive Design */
@media (max-width: 768px) {
  .profile-content {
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

  .experience-item,
  .education-item,
  .certification-item,
  .honor-reward-item {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.75rem;
  }

  .experience-logo,
  .education-logo,
  .certification-logo,
  .honor-reward-icon {
    width: 2.5rem;
    height: 2.5rem;
  }

  .experience-actions,
  .education-actions,
  .certification-actions,
  .honor-reward-actions {
    align-self: flex-end;
  }

  .info-item {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.25rem;
  }

  .admin-actions,
  .user-actions {
    flex-direction: column;
    gap: 0.5rem;
  }
}

@media (max-width: 480px) {
  .profile-content {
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

  .experience-title,
  .education-institution,
  .certification-name,
  .honor-reward-title {
    font-size: 0.875rem;
  }

  .experience-company,
  .education-major,
  .certification-authority,
  .honor-reward-issuer {
    font-size: 0.75rem;
  }

  .experience-duration,
  .education-duration,
  .certification-details {
    font-size: 0.6875rem;
  }
}
</style>