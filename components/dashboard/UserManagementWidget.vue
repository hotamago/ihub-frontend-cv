<template>
    <div class="user-management-widget">
        <div class="widget-content">
            <!-- Recent Users List -->
            <div class="recent-users">
                <h4 class="widget-subtitle">{{ $t('dashboard.userManagement.recentUsers') }}</h4>
                <div v-if="loading" class="loading-container">
                    <BaseSpinner size="sm" />
                    <span class="loading-text">{{ $t('common.loading') }}</span>
                </div>
                <div v-else-if="error" class="error-container">
                    <Icon name="mdi:alert-circle" class="error-icon" />
                    <span class="error-text">{{ error }}</span>
                    <button class="retry-button" @click="loadRecentUsers">
                        {{ $t('common.retry') }}
                    </button>
                </div>
                <div v-else class="users-list">
                    <div v-for="user in recentUsers" :key="user.id" class="user-item" @click="viewUserDetails(user)">
                        <div class="user-avatar">
                            <img v-if="user.avatar" :src="user.avatar" :alt="user.name" class="avatar-image" />
                            <div v-else class="avatar-placeholder">
                                <Icon name="mdi:account" />
                            </div>
                        </div>
                        <div class="user-info">
                            <div class="user-name">{{ user.name }}</div>
                            <div class="user-email">{{ user.email }}</div>
                        </div>
                        <div class="user-status" :class="`user-status--${user.status}`">
                            <Icon :name="statusIcon(user.status)" />
                            {{ $t(`dashboard.userManagement.status.${user.status}`) }}
                        </div>
                    </div>
                    <div v-if="recentUsers.length === 0" class="empty-state">
                        <Icon name="mdi:account-group-outline" class="empty-icon" />
                        <span class="empty-text">{{ $t('dashboard.userManagement.noUsers') }}</span>
                    </div>
                </div>
            </div>

            <!-- Quick Actions -->
            <div class="quick-actions">
                <h4 class="widget-subtitle">{{ $t('dashboard.userManagement.quickActions') }}</h4>
                <div class="actions-list">
                    <button class="action-button" @click="addNewUser" :disabled="loading">
                        <Icon name="mdi:account-plus" />
                        {{ $t('dashboard.userManagement.actions.addUser') }}
                    </button>
                    <button class="action-button" @click="viewAllUsers" :disabled="loading">
                        <Icon name="mdi:account-group" />
                        {{ $t('dashboard.userManagement.actions.viewAll') }}
                    </button>
                    <button class="action-button" @click="exportUsers" :disabled="loading || recentUsers.length === 0">
                        <Icon name="mdi:download" />
                        {{ $t('dashboard.userManagement.actions.export') }}
                    </button>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useAdminUserApi } from '~/composables/useApi'
import { useMyToast } from '~/composables/useMyToast'
import { useLoading } from '~/composables/useLoading'

// Types
interface User {
    id: string
    name: string
    email: string
    avatar?: string
    status: 'active' | 'inactive' | 'pending'
    createdAt: string
}

// Composables
const { getUsers } = useAdminUserApi()
const { success, error: showError } = useMyToast()
const { showSpinner, hide } = useLoading()

// Reactive data
const recentUsers = ref<User[]>([])
const loading = ref(false)
const error = ref<string | null>(null)

// Methods
const loadRecentUsers = async () => {
    loading.value = true
    error.value = null
    const loadingId = showSpinner('Loading recent users...')

    try {
        // Fetch the first page of users, sorted by creation date desc
        const response = await getUsers({ page: 1, page_size: 5 })
        if (response.data) {
            recentUsers.value = response.data.users.map(u => ({
                id: u.id,
                name: u.info?.name || u.email || 'Unknown',
                email: u.email || '',
                avatar: u.info?.avatar || undefined,
                status: 'active', // You may want to map real status if available
                createdAt: new Date(u.date_created * 1000).toLocaleDateString()
            }))
        }
    } catch (err) {
        error.value = 'Failed to load recent users'
        console.error('Error loading recent users:', err)
    } finally {
        loading.value = false
        hide(loadingId)
    }
}

const statusIcon = (status: string): string => {
    switch (status) {
        case 'active':
            return 'mdi:check-circle'
        case 'inactive':
            return 'mdi:cancel'
        case 'pending':
            return 'mdi:clock'
        default:
            return 'mdi:help-circle'
    }
}

const addNewUser = () => {
    // Navigate to add user page
    navigateTo('/dashboard/users')
    success('Navigating to user management page')
}

const viewAllUsers = () => {
    // Navigate to users list page
    navigateTo('/dashboard/users')
    success('Navigating to user management page')
}

const viewUserDetails = (user: User) => {
    // Navigate to user details page
    navigateTo(`/account/profile/${user.id}`)
}

const exportUsers = async () => {
    if (recentUsers.value.length === 0) {
        showError('No users to export')
        return
    }

    const loadingId = showSpinner('Preparing user export...')

    try {
        // Create CSV content
        const csvContent = generateCSV(recentUsers.value)

        // Create and download file
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
        const link = document.createElement('a')
        const url = URL.createObjectURL(blob)
        link.setAttribute('href', url)
        link.setAttribute('download', `users-export-${new Date().toISOString().split('T')[0]}.csv`)
        link.style.visibility = 'hidden'
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)

        success(`Exported ${recentUsers.value.length} users successfully`)
    } catch (err) {
        showError('Failed to export users')
        console.error('Export error:', err)
    } finally {
        hide(loadingId)
    }
}

const generateCSV = (users: User[]): string => {
    const headers = ['ID', 'Name', 'Email', 'Status', 'Created Date']
    const rows = users.map(user => [
        user.id,
        user.name,
        user.email,
        user.status,
        user.createdAt
    ])

    const csvContent = [
        headers.join(','),
        ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n')

    return csvContent
}

// Lifecycle
onMounted(() => {
    loadRecentUsers()
})
</script>

<style scoped>
.user-management-widget {
    height: 100%;
}

.widget-content {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
    height: 100%;
}

.widget-subtitle {
    font-size: 0.875rem;
    font-weight: 600;
    color: var(--color-text-secondary);
    margin: 0 0 1rem 0;
    text-transform: uppercase;
    letter-spacing: 0.5px;
}

.recent-users {
    flex: 1;
}

.loading-container {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    padding: 2rem;
    color: var(--color-text-secondary);
}

.loading-text {
    font-size: 0.875rem;
}

.error-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    padding: 2rem;
    text-align: center;
}

.error-icon {
    font-size: 2rem;
    color: var(--color-error-500);
}

.error-text {
    font-size: 0.875rem;
    color: var(--color-text-secondary);
}

.retry-button {
    padding: 0.5rem 1rem;
    border: 1px solid var(--color-border-primary);
    border-radius: 6px;
    background-color: var(--color-bg-secondary);
    color: var(--color-text-primary);
    font-size: 0.875rem;
    cursor: pointer;
    transition: all 0.2s ease;
}

.retry-button:hover {
    background-color: var(--color-bg-tertiary);
}

.users-list {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
}

.user-item {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    padding: 0.75rem;
    border-radius: 8px;
    background-color: var(--color-bg-secondary);
    transition: all 0.2s ease;
    cursor: pointer;
}

.user-item:hover {
    background-color: var(--color-bg-tertiary);
    transform: translateY(-1px);
    box-shadow: var(--shadow-sm);
}

.user-avatar {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    overflow: hidden;
    flex-shrink: 0;
}

.avatar-image {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.avatar-placeholder {
    width: 100%;
    height: 100%;
    background-color: var(--color-border-primary);
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--color-text-tertiary);
    font-size: 1.25rem;
}

.user-info {
    flex: 1;
    min-width: 0;
}

.user-name {
    font-size: 0.875rem;
    font-weight: 500;
    color: var(--color-text-primary);
    margin-bottom: 0.25rem;
}

.user-email {
    font-size: 0.75rem;
    color: var(--color-text-secondary);
}

.user-status {
    display: flex;
    align-items: center;
    gap: 0.25rem;
    font-size: 0.75rem;
    font-weight: 500;
    padding: 0.25rem 0.5rem;
    border-radius: 4px;
    flex-shrink: 0;
}

.user-status--active {
    color: var(--color-success-500);
    background-color: var(--color-success-50);
}

.user-status--inactive {
    color: var(--color-error-500);
    background-color: var(--color-error-50);
}

.user-status--pending {
    color: var(--color-warning-500);
    background-color: var(--color-warning-50);
}

.empty-state {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    padding: 2rem;
    text-align: center;
    color: var(--color-text-tertiary);
}

.empty-icon {
    font-size: 2rem;
}

.empty-text {
    font-size: 0.875rem;
}

.quick-actions {
    border-top: 1px solid var(--color-border-primary);
    padding-top: 1rem;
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
    padding: 0.5rem 0.75rem;
    border: none;
    border-radius: 6px;
    background-color: var(--color-bg-secondary);
    color: var(--color-text-primary);
    font-size: 0.875rem;
    cursor: pointer;
    transition: all 0.2s ease;
    text-align: left;
}

.action-button:hover:not(:disabled) {
    background-color: var(--color-bg-tertiary);
    color: var(--color-cyan-custom);
}

.action-button:disabled {
    opacity: 0.5;
    cursor: not-allowed;
}

.action-button:active:not(:disabled) {
    transform: translateY(1px);
}

/* Responsive Design */
@media (max-width: 768px) {
    .user-item {
        padding: 0.5rem;
    }

    .user-avatar {
        width: 32px;
        height: 32px;
    }

    .user-name {
        font-size: 0.8rem;
    }

    .user-email {
        font-size: 0.7rem;
    }

    .action-button {
        padding: 0.4rem 0.6rem;
        font-size: 0.8rem;
    }
}
</style>