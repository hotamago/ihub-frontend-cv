<template>
  <div class="profile-page">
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
    <div class="profile-content">
      <div class="content-grid">
        <!-- Personal Information Card -->
        <div class="info-card">
          <div class="card-header">
            <h3 class="card-title">{{ $t('profile.personalInformation') }}</h3>
            <button class="edit-btn" @click="showPersonalInfoModal = true">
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
              <span class="info-value">{{ userProfile.email }}</span>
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
            <button class="add-btn" @click="openExperienceModal()">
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
              <div class="experience-actions">
                <button class="action-btn" @click="openExperienceModal(exp)">
                  <Icon name="heroicons:pencil" class="action-icon" />
                </button>
                <button class="action-btn delete-btn" @click="removeExperience(exp)">
                  <Icon name="heroicons:trash" class="action-icon" />
                </button>
              </div>
            </div>

            <div v-if="!userProfile.info?.experience || userProfile.info?.experience.length === 0" class="empty-state">
              <Icon name="heroicons:briefcase" class="empty-icon" />
              <p class="empty-text">{{ $t('profile.noExperience') }}</p>
            </div>
          </div>
        </div>

        <!-- Education Card -->
        <div class="info-card">
          <div class="card-header">
            <h3 class="card-title">{{ $t('profile.education') }}</h3>
            <button class="add-btn" @click="openEducationModal()">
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
              <div class="education-actions">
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
            <button class="add-btn" @click="openHonorRewardModal()">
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
              <div class="honor-reward-actions">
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
            <button class="add-btn" @click="openCertificationModal()">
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
              <div class="certification-actions">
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


  </div>
</template>

<script setup lang="ts">
import type { UserProfile, UserExperience, UserEducation, UserCertification, UserProfileUpdate, UserInfo, UserAcademic, UserHub, UserHonorReward, UserSocial } from '~/types/apiTypes'
import ProfileHeader from '~/components/profile/ProfileHeader.vue'
import ProfileNavigation from '~/components/profile/ProfileNavigation.vue'

// Page meta
definePageMeta({
  layout: 'default',
  middleware: ['auth']
})

// Composables
const { t } = useI18n()
const { getOwnUser, updateUserInfo } = useUserApi()
const { error: showErrorToast, promise: showPromiseToast } = useMyToast()

// Reactive data - using the correct API structure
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



// Modal states
const showPersonalInfoModal = ref(false)
const showExperienceModal = ref(false)
const showEducationModal = ref(false)
const showCertificationModal = ref(false)
const showHonorRewardModal = ref(false)

// Editing states
const editingExperience = ref<UserExperience | null>(null)
const editingEducation = ref<UserEducation | null>(null)
const editingCertification = ref<UserCertification | null>(null)
const editingHonorReward = ref<UserHonorReward | null>(null)

// Methods
const loadUserProfile = async () => {
  try {
    const response = await getOwnUser()
    if (response.data) {
      // Transform API response to our UserProfile format
      const apiUser = response.data

      // Parse the info field from Record<string, unknown> to UserInfo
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

const updatePersonalInfo = async (updatedInfo: UserProfileUpdate) => {
  try {
    await showPromiseToast(
      (async () => {
        const updateData = {
          info: {
            ...userProfile.value.info,
            ...updatedInfo.info
          }
        }

        const response = await updateUserInfo(updateData)
        if (!response.data) {
          throw new Error('Update failed')
        }

        // Update local state
        if (updatedInfo.info) {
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

const openExperienceModal = (experience?: UserExperience) => {
  editingExperience.value = experience || null
  showExperienceModal.value = true
}

const closeExperienceModal = () => {
  editingExperience.value = null
  showExperienceModal.value = false
}

const saveExperience = async (experience: UserExperience) => {
  try {
    await showPromiseToast(
      (async () => {
        const currentExperience = userProfile.value.info?.experience || []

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
        const response = await updateUserInfo({
          info: {
            ...userProfile.value.info,
            experience: currentExperience
          }
        })

        if (!response.data) {
          throw new Error('Update failed')
        }

        if (userProfile.value.info) {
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

const openEducationModal = (education?: UserEducation) => {
  editingEducation.value = education || null
  showEducationModal.value = true
}

const closeEducationModal = () => {
  editingEducation.value = null
  showEducationModal.value = false
}

const saveEducation = async (education: UserEducation) => {
  try {
    await showPromiseToast(
      (async () => {
        const currentEducation = userProfile.value.info?.education || []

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
        const response = await updateUserInfo({
          info: {
            ...userProfile.value.info,
            education: currentEducation
          }
        })

        if (!response.data) {
          throw new Error('Update failed')
        }

        if (userProfile.value.info) {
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

const openCertificationModal = (certification?: UserCertification) => {
  editingCertification.value = certification || null
  showCertificationModal.value = true
}

const closeCertificationModal = () => {
  editingCertification.value = null
  showCertificationModal.value = false
}

const saveCertification = async (certification: UserCertification) => {
  try {
    await showPromiseToast(
      (async () => {
        const currentCertifications = userProfile.value.info?.certifications || []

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
        const response = await updateUserInfo({
          info: {
            ...userProfile.value.info,
            certifications: currentCertifications
          }
        })

        if (!response.data) {
          throw new Error('Update failed')
        }

        if (userProfile.value.info) {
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
  editingHonorReward.value = honorReward || null
  showHonorRewardModal.value = true
}

const closeHonorRewardModal = () => {
  editingHonorReward.value = null
  showHonorRewardModal.value = false
}

const saveHonorReward = async (honorReward: UserHonorReward) => {
  try {
    await showPromiseToast(
      (async () => {
        const currentHonorsRewards = userProfile.value.info?.honorsRewards || []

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
        const response = await updateUserInfo({
          info: {
            ...userProfile.value.info,
            honorsRewards: currentHonorsRewards
          }
        })

        if (!response.data) {
          throw new Error('Update failed')
        }

        if (userProfile.value.info) {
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

const removeHonorReward = async (honorReward: UserHonorReward) => {
  try {
    await showPromiseToast(
      (async () => {
        const currentHonorsRewards = userProfile.value.info?.honorsRewards || []
        const filteredHonorsRewards = currentHonorsRewards.filter(honor =>
          !(honor.title === honorReward.title && honor.issuer === honorReward.issuer)
        )

        // Update API
        const response = await updateUserInfo({
          info: {
            ...userProfile.value.info,
            honorsRewards: filteredHonorsRewards
          }
        })

        if (!response.data) {
          throw new Error('Update failed')
        }

        if (userProfile.value.info) {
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
  try {
    await showPromiseToast(
      (async () => {
        const currentCertifications = userProfile.value.info?.certifications || []
        const filteredCertifications = currentCertifications.filter(cert => cert.id !== certification.id)

        // Update API
        const response = await updateUserInfo({
          info: {
            ...userProfile.value.info,
            certifications: filteredCertifications
          }
        })

        if (!response.data) {
          throw new Error('Update failed')
        }

        if (userProfile.value.info) {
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
  try {
    await showPromiseToast(
      (async () => {
        const currentExperience = userProfile.value.info?.experience || []
        const filteredExperience = currentExperience.filter(exp => exp.id !== experience.id)

        // Update API
        const response = await updateUserInfo({
          info: {
            ...userProfile.value.info,
            experience: filteredExperience
          }
        })

        if (!response.data) {
          throw new Error('Update failed')
        }

        if (userProfile.value.info) {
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
  try {
    await showPromiseToast(
      (async () => {
        const currentEducation = userProfile.value.info?.education || []
        const filteredEducation = currentEducation.filter(edu => edu.id !== education.id)

        // Update API
        const response = await updateUserInfo({
          info: {
            ...userProfile.value.info,
            education: filteredEducation
          }
        })

        if (!response.data) {
          throw new Error('Update failed')
        }

        if (userProfile.value.info) {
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

// Lifecycle
onMounted(() => {
  loadUserProfile()
})
</script>

<style scoped>
.profile-page {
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

.show-more {
  text-align: center;
  padding-top: 1rem;
}

.show-more-btn {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: none;
  border: none;
  color: var(--color-cyan-custom);
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
}

.show-more-btn:hover {
  color: var(--color-cyan-custom-hover);
}

.show-more-icon {
  width: 1rem;
  height: 1rem;
  transition: transform 0.2s ease;
}

.show-more-btn:hover .show-more-icon {
  transform: translateY(2px);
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

  .nav-tabs {
    overflow-x: auto;
    padding: 0 1rem;
  }

  .nav-tab {
    white-space: nowrap;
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

  .profile-name {
    font-size: 1.5rem;
  }

  .profile-title {
    font-size: 1rem;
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