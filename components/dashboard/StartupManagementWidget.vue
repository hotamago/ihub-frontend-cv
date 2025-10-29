<template>
    <div class="startup-management-widget">
        <div class="widget-content">
            <!-- Recent Startup Profiles -->
            <div class="recent-startups">
                <h4 class="widget-subtitle">{{ $t('dashboard.startupManagement.recentProfiles') }}</h4>
                <div v-if="loading" class="loading-container">
                    <BaseSpinner size="sm" />
                    <span class="loading-text">{{ $t('common.loading') }}</span>
                </div>
                <div v-else-if="error" class="error-container">
                    <Icon name="mdi:alert-circle" class="error-icon" />
                    <span class="error-text">{{ error }}</span>
                    <button class="retry-button" @click="loadRecentProfiles">
                        {{ $t('common.retry') }}
                    </button>
                </div>
                <div v-else-if="recentProfiles.length === 0" class="empty-container">
                    <Icon name="mdi:rocket-launch-off" class="empty-icon" />
                    <span class="empty-text">{{ $t('dashboard.startupManagement.noProfiles') }}</span>
                </div>
                <div v-else class="profile-list">
                    <div v-for="profile in recentProfiles" :key="profile.id" class="profile-item">
                        <div class="profile-logo">
                            <img v-if="profile.logo_url" :src="profile.logo_url" :alt="profile.name"
                                class="logo-image" />
                            <div v-else class="logo-placeholder">
                                <Icon name="mdi:rocket-launch" />
                            </div>
                        </div>
                        <div class="profile-info">
                            <div class="profile-name">{{ profile.name }}</div>
                            <div class="profile-meta">
                                <span class="profile-date">{{ formatDate(profile.date_created) }}</span>
                                <span class="profile-status"
                                    :class="`profile-status--${profile.is_published ? 'published' : 'draft'}`">
                                    {{ $t(`dashboard.startupManagement.status.${profile.is_published ? 'published' :
                                        'draft'}`) }}
                                </span>
                            </div>
                        </div>
                        <div class="profile-actions">
                            <button class="action-icon-button" @click="editProfile(profile.id)"
                                :title="$t('dashboard.startupManagement.actions.edit')">
                                <Icon name="mdi:pencil" />
                            </button>
                            <button class="action-icon-button" @click="viewProfile(profile.id)"
                                :title="$t('dashboard.startupManagement.actions.view')">
                                <Icon name="mdi:eye" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Quick Actions -->
            <div class="quick-actions">
                <h4 class="widget-subtitle">{{ $t('dashboard.startupManagement.quickActions') }}</h4>
                <div class="actions-list">
                    <button class="action-button" @click="addNewProfile" :disabled="loading">
                        <Icon name="mdi:rocket-launch-plus" />
                        {{ $t('dashboard.startupManagement.actions.addProfile') }}
                    </button>
                    <button class="action-button" @click="viewAllProfiles" :disabled="loading">
                        <Icon name="mdi:rocket-launch" />
                        {{ $t('dashboard.startupManagement.actions.viewAll') }}
                    </button>
                    <button class="action-button" @click="manageCategories" :disabled="loading">
                        <Icon name="mdi:tag" />
                        {{ $t('dashboard.startupManagement.actions.manageCategories') }}
                    </button>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useMyToast } from '~/composables/useMyToast'

// Types
interface StartupProfile {
    id: string
    name: string
    logo_url?: string
    is_published: boolean
    date_created: number
    category?: string
}

// Composables
const router = useRouter()
const { error: showError } = useMyToast()

// Reactive data
const loading = ref(false)
const error = ref<string | null>(null)
const recentProfiles = ref<StartupProfile[]>([])

// Methods
const loadRecentProfiles = async () => {
    loading.value = true
    error.value = null

    try {
        // TODO: Implement startup profile API call when available
        // const response = await getStartupProfiles({ page: 1, page_size: 5 })
        // recentProfiles.value = response.data?.profiles || []

        // Placeholder data for now
        recentProfiles.value = []
    } catch (err) {
        error.value = err instanceof Error ? err.message : 'Failed to load startup profiles'
        showError(error.value)
    } finally {
        loading.value = false
    }
}

const formatDate = (timestamp: number) => {
    return new Date(timestamp * 1000).toLocaleDateString()
}

const addNewProfile = () => {
    // TODO: Navigate to startup profile creation
    router.push('/dashboard/startup/create')
}

const viewAllProfiles = () => {
    router.push('/dashboard/startup')
}

const manageCategories = () => {
    // TODO: Navigate to startup categories management
    router.push('/dashboard/startup/categories')
}

const editProfile = (id: string) => {
    router.push(`/dashboard/startup/edit/${id}`)
}

const viewProfile = (id: string) => {
    router.push(`/startup/${id}`)
}

// Lifecycle
onMounted(() => {
    loadRecentProfiles()
})
</script>

<style scoped>
.startup-management-widget {
    background-color: var(--color-bg-primary);
    border-radius: 12px;
    border: 1px solid var(--color-border-primary);
    overflow: hidden;
}

.widget-content {
    padding: 1.5rem;
}

.widget-subtitle {
    font-size: 1rem;
    font-weight: 600;
    color: var(--color-text-primary);
    margin: 0 0 1rem 0;
}

/* Loading States */
.loading-container {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 2rem;
    justify-content: center;
}

.loading-text {
    color: var(--color-text-secondary);
    font-size: 0.875rem;
}

/* Error States */
.error-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.5rem;
    padding: 2rem;
    text-align: center;
}

.error-icon {
    font-size: 2rem;
    color: var(--color-error-500);
}

.error-text {
    color: var(--color-error-500);
    font-size: 0.875rem;
}

.retry-button {
    background-color: var(--color-error-500);
    color: var(--color-text-primary);
    border: none;
    padding: 0.5rem 1rem;
    border-radius: 6px;
    cursor: pointer;
    font-size: 0.875rem;
    transition: background-color 0.2s;
}

.retry-button:hover {
    background-color: var(--color-error-600);
}

/* Empty States */
.empty-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.5rem;
    padding: 2rem;
    text-align: center;
}

.empty-icon {
    font-size: 2rem;
    color: var(--color-text-tertiary);
}

.empty-text {
    color: var(--color-text-tertiary);
    font-size: 0.875rem;
}

/* Profile List */
.profile-list {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
}

.profile-item {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    padding: 0.75rem;
    border-radius: 8px;
    border: 1px solid var(--color-border-secondary);
    transition: all 0.2s;
}

.profile-item:hover {
    background-color: var(--color-bg-secondary);
    border-color: var(--color-border-primary);
}

.profile-logo {
    width: 48px;
    height: 48px;
    border-radius: 8px;
    overflow: hidden;
    flex-shrink: 0;
}

.logo-image {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.logo-placeholder {
    width: 100%;
    height: 100%;
    background-color: var(--color-bg-tertiary);
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--color-text-tertiary);
    font-size: 1.25rem;
}

.profile-info {
    flex: 1;
    min-width: 0;
}

.profile-name {
    font-size: 0.875rem;
    font-weight: 500;
    color: var(--color-text-primary);
    margin-bottom: 0.25rem;
    line-height: 1.4;
}

.profile-meta {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.75rem;
}

.profile-date {
    color: var(--color-text-tertiary);
}

.profile-status {
    padding: 0.125rem 0.375rem;
    border-radius: 4px;
    font-size: 0.75rem;
    font-weight: 500;
}

.profile-status--published {
    background-color: var(--color-success-100);
    color: var(--color-success-700);
}

.profile-status--draft {
    background-color: var(--color-warning-100);
    color: var(--color-warning-700);
}

.profile-actions {
    display: flex;
    gap: 0.25rem;
}

.action-icon-button {
    width: 32px;
    height: 32px;
    border: none;
    background-color: transparent;
    color: var(--color-text-tertiary);
    border-radius: 6px;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.2s;
}

.action-icon-button:hover {
    background-color: var(--color-bg-secondary);
    color: var(--color-text-primary);
}

/* Quick Actions */
.quick-actions {
    margin-top: 1.5rem;
    padding-top: 1.5rem;
    border-top: 1px solid var(--color-border-secondary);
}

.actions-list {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
}

.action-button {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.75rem 1rem;
    border: 1px solid var(--color-border-primary);
    background-color: var(--color-bg-primary);
    color: var(--color-text-primary);
    border-radius: 8px;
    cursor: pointer;
    font-size: 0.875rem;
    transition: all 0.2s;
    text-align: left;
}

.action-button:hover:not(:disabled) {
    background-color: var(--color-bg-secondary);
    border-color: var(--color-text-tertiary);
}

.action-button:disabled {
    opacity: 0.5;
    cursor: not-allowed;
}

/* Responsive Design */
@media (max-width: 768px) {
    .widget-content {
        padding: 1rem;
    }

    .profile-item {
        padding: 0.5rem;
    }

    .profile-logo {
        width: 40px;
        height: 40px;
    }

    .profile-name {
        font-size: 0.8rem;
    }

    .profile-meta {
        font-size: 0.7rem;
    }

    .action-button {
        padding: 0.5rem 0.75rem;
        font-size: 0.8rem;
    }
}
</style>