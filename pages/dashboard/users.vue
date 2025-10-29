<template>
    <div class="users-dashboard-container">
        <!-- Dashboard Header -->
        <div class="dashboard-header">
            <div class="header-content">
                <h1 class="dashboard-title">{{ $t('dashboard.users.title') }}</h1>
                <p class="dashboard-subtitle">{{ $t('dashboard.users.subtitle') }}</p>
            </div>
            <div class="header-actions">
                <BaseButton variant="primary" size="md" @click="refreshUsers">
                    <Icon name="mdi:refresh" class="mr-2" />
                    {{ $t('dashboard.users.actions.refresh') }}
                </BaseButton>
                <BaseButton variant="success" size="md" @click="showCreateUserModal = true">
                    <Icon name="mdi:account-plus" class="mr-2" />
                    {{ $t('dashboard.users.actions.addUser') }}
                </BaseButton>
            </div>
        </div>

        <!-- User Stats -->
        <div class="stats-grid">
            <DashboardStatCard :title="$t('dashboard.users.stats.totalUsers.title')" :value="stats.total_users"
                :change="0" :icon="'mdi:account-group'" :color="'primary'" />
            <DashboardStatCard :title="$t('dashboard.users.stats.emailUsers.title')" :value="stats.users_with_email"
                :change="0" :icon="'mdi:email'" :color="'info'" />
            <DashboardStatCard :title="$t('dashboard.users.stats.googleUsers.title')" :value="stats.users_with_google"
                :change="0" :icon="'mdi:google'" :color="'warning'" />
            <DashboardStatCard :title="$t('dashboard.users.stats.adminUsers.title')" :value="stats.admin_users"
                :change="0" :icon="'mdi:shield-crown'" :color="'error'" />
        </div>

        <!-- Search and Filters -->
        <div class="filters-section">
            <div class="search-box">
                <BaseInput v-model="searchQuery" :placeholder="$t('dashboard.users.search.placeholder')"
                    @input="handleSearch">
                    <template #prefix>
                        <Icon name="mdi:magnify" />
                    </template>
                </BaseInput>
            </div>
            <div class="filter-controls">
                <BaseDropdown v-model="selectedPermission" :options="permissionOptions"
                    :placeholder="$t('dashboard.users.filters.permission')" @change="handleFilterChange" />
                <BaseButton variant="outline" size="sm" @click="clearFilters">
                    {{ $t('dashboard.users.filters.clear') }}
                </BaseButton>
            </div>
        </div>

        <!-- Users Table -->
        <div class="users-table-section">
            <div class="table-header">
                <h2 class="section-title">{{ $t('dashboard.users.table.title') }}</h2>
                <div class="table-actions">
                    <BaseButton variant="outline" size="sm" @click="showBulkPermissionModal = true"
                        :disabled="selectedUsers.length === 0">
                        <Icon name="mdi:account-multiple-check" class="mr-2" />
                        {{ $t('dashboard.users.table.bulkUpdate') }}
                    </BaseButton>
                </div>
            </div>

            <div class="table-container">
                <BaseTable :data="tableData" :columns="tableColumns" :loading="loading" :paginator="true" :lazy="true"
                    :striped-rows="true" :responsive-layout="'scroll'" :show-actions="true"
                    :actions-header="t('dashboard.users.table.columns.actions')" :actions-width="'200px'"
                    :show-empty-state="true" :empty-title="t('dashboard.users.empty.title')"
                    :empty-description="t('dashboard.users.empty.description')" :selection-mode="'multiple'"
                    @page="handlePageChange" @row-select="handleRowSelect" @row-unselect="handleRowUnselect">
                    <template #body-email="{ data }">
                        <div class="user-email">
                            <span v-if="data.email">{{ data.email }}</span>
                            <span v-else class="text-muted">{{ $t('dashboard.users.table.noEmail') }}</span>
                        </div>
                    </template>

                    <template #body-auth_method="{ data }">
                        <div class="auth-method">
                            <Icon v-if="data.auth_method === 'google'" name="mdi:google" class="auth-icon google"
                                :title="$t('dashboard.users.table.googleAuth')" />
                            <Icon v-else-if="data.auth_method === 'facebook'" name="mdi:facebook"
                                class="auth-icon facebook" :title="$t('dashboard.users.table.facebookAuth')" />
                            <Icon v-else name="mdi:email" class="auth-icon email"
                                :title="$t('dashboard.users.table.emailAuth')" />
                        </div>
                    </template>

                    <template #body-permission="{ data }">
                        <div class="permission-badge">
                            <span :class="getPermissionBadgeClass(data.permission)" class="badge">
                                {{ getPermissionLabel(data.permission) }}
                            </span>
                        </div>
                    </template>

                    <template #body-date_created="{ data }">
                        <div class="date-info">
                            {{ formatDate(data.date_created) }}
                        </div>
                    </template>

                    <template #actions="{ data }">
                        <div class="action-buttons">
                            <BaseButton variant="outline" size="sm" @click="viewUser(data)"
                                :title="$t('dashboard.users.table.actions.view')">
                                <Icon name="mdi:eye" />
                            </BaseButton>
                            <BaseButton variant="outline" size="sm" @click="editUser(data)"
                                :title="$t('dashboard.users.table.actions.edit')">
                                <Icon name="mdi:pencil" />
                            </BaseButton>
                            <BaseButton variant="outline" size="sm" @click="generateToken(data)"
                                :title="$t('dashboard.users.table.actions.generateToken')">
                                <Icon name="mdi:key" />
                            </BaseButton>
                            <BaseButton variant="danger" size="sm" @click="deleteUser(data)"
                                :title="$t('dashboard.users.table.actions.delete')">
                                <Icon name="mdi:delete" />
                            </BaseButton>
                        </div>
                    </template>
                </BaseTable>
            </div>
        </div>

        <!-- Modals -->
        <BaseModal v-model="showCreateUserModal" :title="$t('dashboard.users.modals.create.title')">
            <div class="modal-content">
                <p>{{ $t('dashboard.users.modals.create.description') }}</p>
                <!-- Add user creation form here -->
            </div>
        </BaseModal>

        <!-- User Detail View Modal -->
        <BaseModal v-model="showViewUserModal" :title="$t('dashboard.users.modals.view.title')" size="lg">
            <div class="modal-content" v-if="selectedUser">
                <div class="user-detail-grid">
                    <div class="detail-section">
                        <h4 class="section-title">{{ $t('dashboard.users.details.basicInfo') }}</h4>
                        <div class="detail-row">
                            <span class="detail-label">{{ $t('dashboard.users.details.id') }}:</span>
                            <span class="detail-value">{{ selectedUser.id }}</span>
                        </div>
                        <div class="detail-row">
                            <span class="detail-label">{{ $t('dashboard.users.details.email') }}:</span>
                            <span class="detail-value">{{ selectedUser.email || $t('dashboard.users.table.noEmail')
                                }}</span>
                        </div>
                        <div class="detail-row">
                            <span class="detail-label">{{ $t('dashboard.users.details.authMethod') }}:</span>
                            <span class="detail-value">
                                <Icon v-if="selectedUser.google_id" name="mdi:google" class="auth-icon google" />
                                <Icon v-else-if="selectedUser.facebook_id" name="mdi:facebook"
                                    class="auth-icon facebook" />
                                <Icon v-else name="mdi:email" class="auth-icon email" />
                                {{ getAuthMethodLabel(selectedUser) }}
                            </span>
                        </div>
                        <div class="detail-row">
                            <span class="detail-label">{{ $t('dashboard.users.details.permission') }}:</span>
                            <span class="detail-value">
                                <span :class="getPermissionBadgeClass(selectedUser.permission || null)" class="badge">
                                    {{ getPermissionLabel(selectedUser.permission || null) }}
                                </span>
                            </span>
                        </div>
                    </div>

                    <div class="detail-section">
                        <h4 class="section-title">{{ $t('dashboard.users.details.timestamps') }}</h4>
                        <div class="detail-row">
                            <span class="detail-label">{{ $t('dashboard.users.details.createdAt') }}:</span>
                            <span class="detail-value">{{ formatDate(selectedUser.date_created) }}</span>
                        </div>
                        <div class="detail-row">
                            <span class="detail-label">{{ $t('dashboard.users.details.updatedAt') }}:</span>
                            <span class="detail-value">{{ formatDate(selectedUser.date_updated) }}</span>
                        </div>
                    </div>

                    <div class="detail-section" v-if="selectedUser.info">
                        <h4 class="section-title">{{ $t('dashboard.users.details.personalInfo') }}</h4>
                        <div class="detail-row" v-if="selectedUser.info.name">
                            <span class="detail-label">{{ $t('dashboard.users.details.name') }}:</span>
                            <span class="detail-value">{{ selectedUser.info.name }}</span>
                        </div>
                        <div class="detail-row" v-if="selectedUser.info.phone">
                            <span class="detail-label">{{ $t('dashboard.users.details.phone') }}:</span>
                            <span class="detail-value">{{ selectedUser.info.phone }}</span>
                        </div>
                        <div class="detail-row" v-if="selectedUser.info.location">
                            <span class="detail-label">{{ $t('dashboard.users.details.location') }}:</span>
                            <span class="detail-value">{{ selectedUser.info.location }}</span>
                        </div>
                        <div class="detail-row" v-if="selectedUser.info.title">
                            <span class="detail-label">{{ $t('dashboard.users.details.title') }}:</span>
                            <span class="detail-value">{{ selectedUser.info.title }}</span>
                        </div>
                    </div>
                </div>

                <div class="modal-actions">
                    <BaseButton variant="outline" @click="showViewUserModal = false">
                        {{ $t('common.close') }}
                    </BaseButton>
                    <BaseButton variant="info" @click="viewUserProfile">
                        <Icon name="mdi:account" class="mr-2" />
                        {{ $t('dashboard.users.actions.viewProfile') }}
                    </BaseButton>
                    <BaseButton variant="primary" @click="editUserFromView">
                        {{ $t('dashboard.users.actions.edit') }}
                    </BaseButton>
                </div>
            </div>
        </BaseModal>

        <!-- User Edit Modal -->
        <BaseModal v-model="showEditUserModal" :title="$t('dashboard.users.modals.edit.title')" size="lg">
            <div class="modal-content" v-if="editingUser">
                <form @submit.prevent="saveUserChanges" class="edit-form">
                    <div class="form-section">
                        <h4 class="section-title">{{ $t('dashboard.users.form.basicInfo') }}</h4>

                        <div class="form-group">
                            <label class="form-label">{{ $t('dashboard.users.form.email') }}</label>
                            <BaseInput v-model="editForm.email"
                                :placeholder="$t('dashboard.users.form.emailPlaceholder')" />
                        </div>

                        <div class="form-group">
                            <label class="form-label">{{ $t('dashboard.users.form.permission') }}</label>
                            <BaseDropdown v-model="editForm.permission" :options="permissionOptions"
                                :placeholder="$t('dashboard.users.form.permissionPlaceholder')" />
                        </div>
                    </div>

                    <div class="form-section">
                        <h4 class="section-title">{{ $t('dashboard.users.form.personalInfo') }}</h4>

                        <div class="form-group">
                            <label class="form-label">{{ $t('dashboard.users.form.name') }}</label>
                            <BaseInput v-model="editForm.name"
                                :placeholder="$t('dashboard.users.form.namePlaceholder')" />
                        </div>

                        <div class="form-group">
                            <label class="form-label">{{ $t('dashboard.users.form.phone') }}</label>
                            <BaseInput v-model="editForm.phone"
                                :placeholder="$t('dashboard.users.form.phonePlaceholder')" />
                        </div>

                        <div class="form-group">
                            <label class="form-label">{{ $t('dashboard.users.form.location') }}</label>
                            <BaseInput v-model="editForm.location"
                                :placeholder="$t('dashboard.users.form.locationPlaceholder')" />
                        </div>

                        <div class="form-group">
                            <label class="form-label">{{ $t('dashboard.users.form.title') }}</label>
                            <BaseInput v-model="editForm.title"
                                :placeholder="$t('dashboard.users.form.titlePlaceholder')" />
                        </div>
                    </div>

                    <div class="form-section">
                        <h4 class="section-title">{{ $t('dashboard.users.form.password') }}</h4>
                        <p class="form-description">{{ $t('dashboard.users.form.passwordDescription') }}</p>

                        <div class="form-group">
                            <label class="form-label">{{ $t('dashboard.users.form.newPassword') }}</label>
                            <BaseInput v-model="editForm.newPassword" type="password"
                                :placeholder="$t('dashboard.users.form.newPasswordPlaceholder')" />
                        </div>

                        <div class="form-group">
                            <label class="form-label">{{ $t('dashboard.users.form.confirmPassword') }}</label>
                            <BaseInput v-model="editForm.confirmPassword" type="password"
                                :placeholder="$t('dashboard.users.form.confirmPasswordPlaceholder')" />
                        </div>
                    </div>

                    <div class="modal-actions">
                        <BaseButton variant="outline" @click="showEditUserModal = false">
                            {{ $t('common.cancel') }}
                        </BaseButton>
                        <BaseButton variant="primary" type="submit" :loading="savingUser">
                            {{ $t('common.save') }}
                        </BaseButton>
                    </div>
                </form>
            </div>
        </BaseModal>

        <!-- Token Generation Modal -->
        <BaseModal v-model="showTokenModal" :title="$t('dashboard.users.modals.token.title')">
            <div class="modal-content" v-if="generatedToken">
                <div class="token-section">
                    <p class="token-description">{{ $t('dashboard.users.modals.token.description') }}</p>
                    <div class="token-display">
                        <BaseInput v-model="generatedToken.token" readonly class="token-input" />
                        <BaseButton variant="outline" size="sm" @click="copyToken">
                            <Icon name="mdi:content-copy" class="mr-2" />
                            {{ $t('dashboard.users.modals.token.copy') }}
                        </BaseButton>
                    </div>
                    <div class="token-info">
                        <p><strong>{{ $t('dashboard.users.modals.token.expiresIn') }}:</strong> {{
                            generatedToken.expires_in }}
                            seconds</p>
                        <p><strong>{{ $t('dashboard.users.modals.token.userId') }}:</strong> {{ generatedToken.user_id
                            }}</p>
                    </div>
                </div>

                <div class="modal-actions">
                    <BaseButton variant="outline" @click="showTokenModal = false">
                        {{ $t('common.close') }}
                    </BaseButton>
                </div>
            </div>
        </BaseModal>

        <BaseModal v-model="showBulkPermissionModal" :title="$t('dashboard.users.modals.bulkPermission.title')">
            <div class="modal-content">
                <p>{{ $t('dashboard.users.modals.bulkPermission.description') }}</p>
                <BaseDropdown v-model="bulkPermissionValue" :options="permissionOptions"
                    :placeholder="$t('dashboard.users.modals.bulkPermission.selectPermission')" />
                <div class="modal-actions">
                    <BaseButton variant="primary" @click="applyBulkPermission">
                        {{ $t('dashboard.users.modals.bulkPermission.apply') }}
                    </BaseButton>
                    <BaseButton variant="outline" @click="showBulkPermissionModal = false">
                        {{ $t('common.cancel') }}
                    </BaseButton>
                </div>
            </div>
        </BaseModal>
    </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { useAdminUserApi } from '~/composables/useApi'
import { useI18n } from 'vue-i18n'
import type { AdminUserResponse, AdminUserStatsResponse, AdminGenerateTokenResponse } from '~/types/apiTypes'

// Use auth middleware to protect this page
definePageMeta({
    middleware: ['auth'],
    auth: {
        requireAdmin: true
    }
})

// Types
interface TableColumn {
    field: string
    header: string
    sortable?: boolean
    width?: string
    bodyTemplate?: boolean
}

interface PermissionOption {
    value: number
    label: string
}

interface EditForm {
    email: string
    permission: number | null
    name: string
    phone: string
    location: string
    title: string
    newPassword: string
    confirmPassword: string
}

// Composables
const {
    getUsers,
    getUserStats,
    deleteUser: deleteUserApi,
    bulkUpdatePermission,
    generateUserToken,
    getUserById,
    updateUserInfo,
    updateUserPermission,
    updateUserPassword
} = useAdminUserApi()
const toast = useMyToast()
const { t } = useI18n()

// Reactive data
const users = ref<AdminUserResponse[]>([])

// Computed data with additional fields for table display
const tableData = computed(() => {
    return users.value.map(user => ({
        ...user,
        auth_method: user.google_id ? 'google' : user.facebook_id ? 'facebook' : 'email'
    }))
})
const stats = ref<AdminUserStatsResponse>({
    total_users: 0,
    users_with_email: 0,
    users_with_google: 0,
    users_with_facebook: 0,
    admin_users: 0,
    users_this_month: 0,
    users_this_week: 0
})

const loading = ref(false)
const searchQuery = ref('')
const selectedPermission = ref<number | null>(null)
const selectedUsers = ref<AdminUserResponse[]>([])
const showCreateUserModal = ref(false)
const showBulkPermissionModal = ref(false)
const bulkPermissionValue = ref<number | null>(null)

// New modal states
const showViewUserModal = ref(false)
const showEditUserModal = ref(false)
const showTokenModal = ref(false)
const selectedUser = ref<AdminUserResponse | null>(null)
const editingUser = ref<AdminUserResponse | null>(null)
const generatedToken = ref<AdminGenerateTokenResponse | null>(null)
const savingUser = ref(false)

// Edit form
const editForm = ref<EditForm>({
    email: '',
    permission: null,
    name: '',
    phone: '',
    location: '',
    title: '',
    newPassword: '',
    confirmPassword: ''
})

const pagination = ref({
    page: 1,
    pageSize: 10,
    total: 0
})

// Computed
const permissionOptions = computed<PermissionOption[]>(() => [
    { value: 0, label: t('dashboard.users.permissions.none') },
    { value: 1, label: t('dashboard.users.permissions.basic') },
    { value: 2, label: t('dashboard.users.permissions.news') },
    { value: 3, label: t('dashboard.users.permissions.events') },
    { value: 4, label: t('dashboard.users.permissions.startups') },
    { value: 5, label: t('dashboard.users.permissions.admin') }
])

const tableColumns = computed<TableColumn[]>(() => [
    { field: 'id', header: t('dashboard.users.table.columns.id'), width: '100px' },
    { field: 'email', header: t('dashboard.users.table.columns.email'), sortable: true, bodyTemplate: true },
    { field: 'auth_method', header: t('dashboard.users.table.columns.authMethod'), width: '120px', bodyTemplate: true },
    { field: 'permission', header: t('dashboard.users.table.columns.permission'), sortable: true, bodyTemplate: true },
    { field: 'date_created', header: t('dashboard.users.table.columns.createdDate'), sortable: true, bodyTemplate: true }
])

// Methods
const loadUsers = async () => {
    try {
        loading.value = true
        const params: Record<string, unknown> = {
            page: pagination.value.page,
            page_size: pagination.value.pageSize
        }

        if (searchQuery.value) {
            params.email = searchQuery.value
        }

        if (selectedPermission.value !== null) {
            params.permission = selectedPermission.value
        }

        const response = await getUsers(params)

        if (response.data) {
            users.value = response.data.users || []
            pagination.value.total = response.data.total || 0
            console.log('Loaded users:', users.value)
        }
    } catch {
        toast.add({
            variant: 'error',
            message: t('dashboard.users.errors.loadFailed')
        })
    } finally {
        loading.value = false
    }
}

const loadStats = async () => {
    try {
        const response = await getUserStats()
        if (response.data) {
            stats.value = response.data
            console.log('Loaded stats:', stats.value)
        }
    } catch (error) {
        console.error('Error loading stats:', error)
    }
}

const refreshUsers = async () => {
    await Promise.all([loadUsers(), loadStats()])
}

const handleSearch = () => {
    pagination.value.page = 1
    loadUsers()
}

const handleFilterChange = () => {
    pagination.value.page = 1
    loadUsers()
}

const clearFilters = () => {
    searchQuery.value = ''
    selectedPermission.value = null
    pagination.value.page = 1
    loadUsers()
}

const handlePageChange = (event: { page: number; rows: number }) => {
    pagination.value.page = event.page + 1
    pagination.value.pageSize = event.rows
    loadUsers()
}

// Selection handling
const handleRowSelect = (event: AdminUserResponse) => {
    selectedUsers.value.push(event)
}

const handleRowUnselect = (event: AdminUserResponse) => {
    const index = selectedUsers.value.findIndex(user => user.id === event.id)
    if (index > -1) {
        selectedUsers.value.splice(index, 1)
    }
}

const getPermissionLabel = (permission: number | null): string => {
    if (permission === null) return t('dashboard.users.permissions.none')

    const option = permissionOptions.value.find(opt => opt.value === permission)
    return option?.label || t('dashboard.users.permissions.unknown')
}

const getPermissionBadgeClass = (permission: number | null): string => {
    if (permission === null) return 'badge-secondary'
    if (permission === 5) return 'badge-danger'
    if (permission >= 2) return 'badge-warning'
    return 'badge-info'
}

const getAuthMethodLabel = (user: AdminUserResponse): string => {
    if (user.google_id) return t('dashboard.users.table.googleAuth')
    if (user.facebook_id) return t('dashboard.users.table.facebookAuth')
    return t('dashboard.users.table.emailAuth')
}

const formatDate = (timestamp: number): string => {
    return new Date(timestamp * 1000).toLocaleDateString()
}

const viewUser = async (user: AdminUserResponse) => {
    try {
        // Load detailed user information
        const response = await getUserById(user.id)
        if (response.data) {
            selectedUser.value = response.data
            showViewUserModal.value = true
        } else {
            toast.add({
                variant: 'error',
                message: t('dashboard.users.errors.loadUserFailed')
            })
        }
    } catch {
        toast.add({
            variant: 'error',
            message: t('dashboard.users.errors.loadUserFailed')
        })
    }
}

const editUser = async (user: AdminUserResponse) => {
    try {
        // Load detailed user information for editing
        const response = await getUserById(user.id)
        if (response.data) {
            editingUser.value = response.data
            // Populate edit form
            editForm.value = {
                email: response.data.email || '',
                permission: response.data.permission || null,
                name: response.data.info?.name || '',
                phone: response.data.info?.phone || '',
                location: response.data.info?.location || '',
                title: response.data.info?.title || '',
                newPassword: '',
                confirmPassword: ''
            }
            showEditUserModal.value = true
        } else {
            toast.add({
                variant: 'error',
                message: t('dashboard.users.errors.loadUserFailed')
            })
        }
    } catch {
        toast.add({
            variant: 'error',
            message: t('dashboard.users.errors.loadUserFailed')
        })
    }
}

const editUserFromView = () => {
    if (selectedUser.value) {
        editingUser.value = selectedUser.value
        // Populate edit form
        editForm.value = {
            email: selectedUser.value.email || '',
            permission: selectedUser.value.permission || null,
            name: selectedUser.value.info?.name || '',
            phone: selectedUser.value.info?.phone || '',
            location: selectedUser.value.info?.location || '',
            title: selectedUser.value.info?.title || '',
            newPassword: '',
            confirmPassword: ''
        }
        showViewUserModal.value = false
        showEditUserModal.value = true
    }
}

const viewUserProfile = () => {
    if (selectedUser.value) {
        // Close the modal first
        showViewUserModal.value = false
        // Navigate to the user's profile page
        navigateTo(`/account/profile/${selectedUser.value.id}`)
    }
}

const saveUserChanges = async () => {
    if (!editingUser.value) return

    try {
        savingUser.value = true

        // Update user info if changed
        const infoUpdates: Record<string, unknown> = {}
        if (editForm.value.name !== editingUser.value.info?.name) infoUpdates.name = editForm.value.name
        if (editForm.value.phone !== editingUser.value.info?.phone) infoUpdates.phone = editForm.value.phone
        if (editForm.value.location !== editingUser.value.info?.location) infoUpdates.location = editForm.value.location
        if (editForm.value.title !== editingUser.value.info?.title) infoUpdates.title = editForm.value.title

        if (Object.keys(infoUpdates).length > 0) {
            await updateUserInfo(editingUser.value.id, { info: infoUpdates })
        }

        // Update permission if changed
        if (editForm.value.permission !== editingUser.value.permission) {
            await updateUserPermission(editingUser.value.id, { permission: editForm.value.permission || 0 })
        }

        // Update password if provided
        if (editForm.value.newPassword && editForm.value.newPassword === editForm.value.confirmPassword) {
            await updateUserPassword(editingUser.value.id, { new_password: editForm.value.newPassword })
        } else if (editForm.value.newPassword && editForm.value.newPassword !== editForm.value.confirmPassword) {
            toast.add({
                variant: 'error',
                message: t('dashboard.users.errors.passwordMismatch')
            })
            return
        }

        toast.add({
            variant: 'success',
            message: t('dashboard.users.success.userUpdated')
        })

        showEditUserModal.value = false
        editingUser.value = null
        loadUsers() // Refresh the user list
    } catch {
        toast.add({
            variant: 'error',
            message: t('dashboard.users.errors.updateFailed')
        })
    } finally {
        savingUser.value = false
    }
}

const generateToken = async (user: AdminUserResponse) => {
    try {
        const response = await generateUserToken(user.id)
        if (response.data) {
            generatedToken.value = response.data
            showTokenModal.value = true
            toast.add({
                variant: 'success',
                message: t('dashboard.users.success.tokenGenerated')
            })
        }
    } catch {
        toast.add({
            variant: 'error',
            message: t('dashboard.users.errors.tokenGenerationFailed')
        })
    }
}

const copyToken = async () => {
    if (generatedToken.value) {
        try {
            await navigator.clipboard.writeText(generatedToken.value.token)
            toast.add({
                variant: 'success',
                message: t('dashboard.users.success.tokenCopied')
            })
        } catch {
            toast.add({
                variant: 'error',
                message: t('dashboard.users.errors.tokenCopyFailed')
            })
        }
    }
}

const deleteUser = async (user: AdminUserResponse) => {
    if (confirm(t('dashboard.users.confirm.delete'))) {
        try {
            await deleteUserApi(user.id)
            toast.add({
                variant: 'success',
                message: t('dashboard.users.success.userDeleted')
            })
            loadUsers()
        } catch {
            toast.add({
                variant: 'error',
                message: t('dashboard.users.errors.deleteFailed')
            })
        }
    }
}

const applyBulkPermission = async () => {
    if (!bulkPermissionValue.value || selectedUsers.value.length === 0) return

    try {
        await bulkUpdatePermission({
            user_ids: selectedUsers.value.map(user => user.id),
            permission: bulkPermissionValue.value
        })

        toast.add({
            variant: 'success',
            message: t('dashboard.users.success.bulkPermissionUpdated')
        })

        showBulkPermissionModal.value = false
        bulkPermissionValue.value = null
        selectedUsers.value = []
        loadUsers()
    } catch {
        toast.add({
            variant: 'error',
            message: t('dashboard.users.errors.bulkPermissionFailed')
        })
    }
}

// Lifecycle
onMounted(() => {
    console.log('Component mounted, loading users...')
    refreshUsers()
})
</script>

<style scoped>
.users-dashboard-container {
    min-height: 100vh;
    background-color: var(--color-bg-secondary);
    padding: 2rem;
}

.dashboard-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 2rem;
    padding: 2rem;
    background-color: var(--color-bg-primary);
    border-radius: 12px;
    box-shadow: var(--shadow-md);
}

.header-content {
    flex: 1;
}

.dashboard-title {
    font-size: 2.5rem;
    font-weight: 700;
    color: var(--color-text-primary);
    margin-bottom: 0.5rem;
}

.dashboard-subtitle {
    font-size: 1.1rem;
    color: var(--color-text-secondary);
    margin: 0;
}

.header-actions {
    display: flex;
    gap: 1rem;
}

.stats-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 1.5rem;
    margin-bottom: 2rem;
}

.filters-section {
    background-color: var(--color-bg-primary);
    border-radius: 12px;
    padding: 1.5rem;
    margin-bottom: 2rem;
    box-shadow: var(--shadow-md);
    display: flex;
    gap: 1rem;
    align-items: center;
}

.search-box {
    flex: 1;
    max-width: 400px;
}

.filter-controls {
    display: flex;
    gap: 1rem;
    align-items: center;
}

.users-table-section {
    background-color: var(--color-bg-primary);
    border-radius: 12px;
    padding: 1.5rem;
    box-shadow: var(--shadow-md);
}

.table-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1.5rem;
}

.section-title {
    font-size: 1.5rem;
    font-weight: 600;
    color: var(--color-text-primary);
    margin: 0;
}

.table-actions {
    display: flex;
    gap: 1rem;
}

.table-container {
    overflow-x: auto;
}

.user-email {
    font-weight: 500;
}

.auth-method {
    display: flex;
    align-items: center;
    justify-content: center;
}

.auth-icon {
    font-size: 1.2rem;
}

.auth-icon.google {
    color: #db4437;
}

.auth-icon.facebook {
    color: #4267B2;
}

.auth-icon.email {
    color: var(--color-text-secondary);
}

.permission-badge {
    display: flex;
    justify-content: center;
}

.badge {
    padding: 0.25rem 0.75rem;
    border-radius: 20px;
    font-size: 0.75rem;
    font-weight: 500;
    text-transform: uppercase;
}

.badge-primary {
    background-color: var(--color-info-500);
    color: white;
}

.badge-secondary {
    background-color: var(--color-text-tertiary);
    color: white;
}

.badge-info {
    background-color: var(--color-info-500);
    color: white;
}

.badge-warning {
    background-color: var(--color-warning-500);
    color: white;
}

.badge-danger {
    background-color: var(--color-error-500);
    color: white;
}

.date-info {
    font-size: 0.875rem;
    color: var(--color-text-secondary);
}

.action-buttons {
    display: flex;
    gap: 0.5rem;
    justify-content: center;
}

.modal-content {
    padding: 1rem 0;
}

.modal-actions {
    display: flex;
    gap: 1rem;
    justify-content: flex-end;
    margin-top: 1.5rem;
}

.text-muted {
    color: var(--color-text-tertiary);
}

/* User Detail Modal Styles */
.user-detail-grid {
    display: grid;
    gap: 2rem;
    margin-bottom: 1.5rem;
}

.detail-section {
    background-color: var(--color-bg-secondary);
    border-radius: 8px;
    padding: 1.5rem;
}

.detail-section .section-title {
    font-size: 1.1rem;
    font-weight: 600;
    color: var(--color-text-primary);
    margin-bottom: 1rem;
    border-bottom: 1px solid var(--color-border-primary);
    padding-bottom: 0.5rem;
}

.detail-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0.5rem 0;
    border-bottom: 1px solid var(--color-border-secondary);
}

.detail-row:last-child {
    border-bottom: none;
}

.detail-label {
    font-weight: 500;
    color: var(--color-text-secondary);
    min-width: 120px;
}

.detail-value {
    color: var(--color-text-primary);
    text-align: right;
    flex: 1;
    margin-left: 1rem;
}

/* Edit Form Styles */
.edit-form {
    display: flex;
    flex-direction: column;
    gap: 2rem;
}

.form-section {
    background-color: var(--color-bg-secondary);
    border-radius: 8px;
    padding: 1.5rem;
}

.form-section .section-title {
    font-size: 1.1rem;
    font-weight: 600;
    color: var(--color-text-primary);
    margin-bottom: 1rem;
    border-bottom: 1px solid var(--color-border-primary);
    padding-bottom: 0.5rem;
}

.form-group {
    margin-bottom: 1rem;
}

.form-label {
    display: block;
    font-weight: 500;
    color: var(--color-text-primary);
    margin-bottom: 0.5rem;
}

.form-description {
    color: var(--color-text-secondary);
    font-size: 0.875rem;
    margin-bottom: 1rem;
}

/* Token Modal Styles */
.token-section {
    text-align: center;
}

.token-description {
    color: var(--color-text-secondary);
    margin-bottom: 1.5rem;
}

.token-display {
    display: flex;
    gap: 1rem;
    align-items: center;
    margin-bottom: 1.5rem;
}

.token-input {
    flex: 1;
}

.token-info {
    background-color: var(--color-bg-secondary);
    border-radius: 8px;
    padding: 1rem;
    text-align: left;
}

.token-info p {
    margin: 0.5rem 0;
    color: var(--color-text-secondary);
}

.token-info strong {
    color: var(--color-text-primary);
}

/* Responsive Design */
@media (max-width: 1200px) {
    .stats-grid {
        grid-template-columns: repeat(2, 1fr);
    }
}

@media (max-width: 768px) {
    .users-dashboard-container {
        padding: 1rem;
    }

    .dashboard-header {
        flex-direction: column;
        gap: 1rem;
        padding: 1.5rem;
    }

    .dashboard-title {
        font-size: 2rem;
    }

    .stats-grid {
        grid-template-columns: 1fr;
        gap: 1rem;
    }

    .filters-section {
        flex-direction: column;
        align-items: stretch;
    }

    .search-box {
        max-width: none;
    }

    .filter-controls {
        justify-content: space-between;
    }

    .table-header {
        flex-direction: column;
        gap: 1rem;
        align-items: flex-start;
    }

    .action-buttons {
        flex-wrap: wrap;
    }

    .user-detail-grid {
        grid-template-columns: 1fr;
    }

    .detail-row {
        flex-direction: column;
        align-items: flex-start;
        gap: 0.5rem;
    }

    .detail-value {
        text-align: left;
        margin-left: 0;
    }

    .token-display {
        flex-direction: column;
    }
}

@media (max-width: 480px) {
    .users-dashboard-container {
        padding: 0.5rem;
    }

    .dashboard-header {
        padding: 1rem;
    }

    .dashboard-title {
        font-size: 1.75rem;
    }

    .filters-section,
    .users-table-section {
        padding: 1rem;
    }
}
</style>