<template>
    <div class="website-management-widget">
        <div class="widget-content">
            <!-- Recent Website Pages -->
            <div class="recent-website">
                <h4 class="widget-subtitle">{{ $t('dashboard.websiteManagement.recentPages') }}</h4>
                <div v-if="loading" class="loading-container">
                    <BaseSpinner size="sm" />
                    <span class="loading-text">{{ $t('common.loading') }}</span>
                </div>
                <div v-else-if="error" class="error-container">
                    <Icon name="mdi:alert-circle" class="error-icon" />
                    <span class="error-text">{{ error }}</span>
                    <button class="retry-button" @click="loadRecentContent">
                        {{ $t('common.retry') }}
                    </button>
                </div>
                <div v-else-if="recentContent.length === 0" class="empty-container">
                    <Icon name="mdi:web-off" class="empty-icon" />
                    <span class="empty-text">{{ $t('dashboard.websiteManagement.noContent') }}</span>
                </div>
                <div v-else class="content-list">
                    <div v-for="item in recentContent" :key="item.id" class="content-item">
                        <div class="content-thumbnail">
                            <img v-if="item.thumbnail_url" :src="item.thumbnail_url" :alt="item.title"
                                class="thumbnail-image" />
                            <div v-else class="thumbnail-placeholder">
                                <Icon name="mdi:web" />
                            </div>
                        </div>
                        <div class="content-info">
                            <div class="content-title">{{ item.title }}</div>
                            <div class="content-meta">
                                <span class="content-date">{{ formatDate(item.date_created) }}</span>
                                <span class="content-status"
                                    :class="`content-status--${item.is_published ? 'published' : 'draft'}`">
                                    {{ $t(`dashboard.websiteManagement.status.${item.is_published ? 'published' :
                                        'draft'}`) }}
                                </span>
                            </div>
                        </div>
                        <div class="content-actions">
                            <button class="action-icon-button" @click="editContent(item.id)"
                                :title="$t('dashboard.websiteManagement.actions.edit')">
                                <Icon name="mdi:pencil" />
                            </button>
                            <button class="action-icon-button" @click="viewContent(item.id)"
                                :title="$t('dashboard.websiteManagement.actions.view')">
                                <Icon name="mdi:eye" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Quick Actions -->
            <div class="quick-actions">
                <h4 class="widget-subtitle">{{ $t('dashboard.websiteManagement.quickActions') }}</h4>
                <div class="actions-list">
                    <button class="action-button" @click="addNewPage" :disabled="loading">
                        <Icon name="mdi:file-plus" />
                        {{ $t('dashboard.websiteManagement.actions.addPage') }}
                    </button>
                    <button class="action-button" @click="viewAllPages" :disabled="loading">
                        <Icon name="mdi:file-document" />
                        {{ $t('dashboard.websiteManagement.actions.viewAll') }}
                    </button>
                    <button class="action-button" @click="manageSettings" :disabled="loading">
                        <Icon name="mdi:cog" />
                        {{ $t('dashboard.websiteManagement.actions.manageSettings') }}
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
interface WebsiteContent {
    id: string
    title: string
    thumbnail_url?: string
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
const recentContent = ref<WebsiteContent[]>([])

// Methods
const loadRecentContent = async () => {
    loading.value = true
    error.value = null

    try {
        // TODO: Implement website API call when available
        // const response = await getWebsiteContent({ page: 1, page_size: 5 })
        // recentContent.value = response.data?.content || []

        // Placeholder data for now
        recentContent.value = []
    } catch (err) {
        error.value = err instanceof Error ? err.message : 'Failed to load website content'
        showError(error.value)
    } finally {
        loading.value = false
    }
}

const formatDate = (timestamp: number) => {
    return new Date(timestamp * 1000).toLocaleDateString()
}

const addNewPage = () => {
    // TODO: Navigate to website page creation
    router.push('/dashboard/website/create')
}

const viewAllPages = () => {
    router.push('/dashboard/website')
}

const manageSettings = () => {
    // TODO: Navigate to website settings
    router.push('/dashboard/website/settings')
}

const editContent = (id: string) => {
    router.push(`/dashboard/website/edit/${id}`)
}

const viewContent = (id: string) => {
    router.push(`/website/${id}`)
}

// Lifecycle
onMounted(() => {
    loadRecentContent()
})
</script>

<style scoped>
.website-management-widget {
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
    color: white;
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

/* Content List */
.content-list {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
}

.content-item {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    padding: 0.75rem;
    border-radius: 8px;
    border: 1px solid var(--color-border-secondary);
    transition: all 0.2s;
}

.content-item:hover {
    background-color: var(--color-bg-secondary);
    border-color: var(--color-border-primary);
}

.content-thumbnail {
    width: 48px;
    height: 48px;
    border-radius: 8px;
    overflow: hidden;
    flex-shrink: 0;
}

.thumbnail-image {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.thumbnail-placeholder {
    width: 100%;
    height: 100%;
    background-color: var(--color-bg-tertiary);
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--color-text-tertiary);
    font-size: 1.25rem;
}

.content-info {
    flex: 1;
    min-width: 0;
}

.content-title {
    font-size: 0.875rem;
    font-weight: 500;
    color: var(--color-text-primary);
    margin-bottom: 0.25rem;
    line-height: 1.4;
}

.content-meta {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.75rem;
}

.content-date {
    color: var(--color-text-tertiary);
}

.content-status {
    padding: 0.125rem 0.375rem;
    border-radius: 4px;
    font-size: 0.75rem;
    font-weight: 500;
}

.content-status--published {
    background-color: var(--color-success-100);
    color: var(--color-success-700);
}

.content-status--draft {
    background-color: var(--color-warning-100);
    color: var(--color-warning-700);
}

.content-actions {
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

    .content-item {
        padding: 0.5rem;
    }

    .content-thumbnail {
        width: 40px;
        height: 40px;
    }

    .content-title {
        font-size: 0.8rem;
    }

    .content-meta {
        font-size: 0.7rem;
    }

    .action-button {
        padding: 0.5rem 0.75rem;
        font-size: 0.8rem;
    }
}
</style>