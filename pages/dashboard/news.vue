<template>
    <div class="dashboard-page">
        <!-- Page Header -->
        <div class="page-header">
            <div class="header-content">
                <h1 class="page-title">{{ t('dashboard.news.title') }}</h1>
                <p class="page-subtitle">{{ t('dashboard.news.subtitle') }}</p>
            </div>
            <div class="header-actions">
                <Button :label="t('dashboard.news.actions.addNews')" icon="pi pi-plus" @click="openCreateDialog"
                    class="p-button-primary" />
            </div>
        </div>

        <!-- Filters and Search -->
        <Card class="filters-card">
            <div class="filters-container">
                <div class="search-section">
                    <span class="p-input-icon-left">
                        <i class="pi pi-search" />
                        <InputText v-model="filters.search" :placeholder="t('dashboard.news.filters.searchPlaceholder')"
                            @input="onSearch" />
                    </span>
                </div>
                <div class="filter-section">
                    <InputText v-model="filters.category" :placeholder="t('dashboard.news.filters.categoryPlaceholder')"
                        @input="onFilterChange" class="filter-input" />
                    <Dropdown v-model="filters.status" :options="statusOptions"
                        :placeholder="t('dashboard.news.filters.statusPlaceholder')" option-label="label"
                        option-value="value" @change="onFilterChange" class="filter-dropdown" />
                </div>
            </div>
        </Card>

        <!-- News Table -->
        <BaseTable :data="news" :columns="tableColumns" :loading="loading" :paginator="true" :lazy="true"
            :striped-rows="true" :responsive-layout="'scroll'" :show-actions="true"
            :actions-header="t('dashboard.news.table.actions')" :actions-width="'200px'" :show-empty-state="true"
            :empty-title="t('dashboard.news.empty.title')" :empty-description="t('dashboard.news.empty.description')"
            @page="onPageChange">
            <!-- Custom Filters -->
            <template #filters>
                <InputText v-model="filters.category" :placeholder="t('dashboard.news.filters.categoryPlaceholder')"
                    @input="onFilterChange" class="filter-input" />
                <Dropdown v-model="filters.status" :options="statusOptions"
                    :placeholder="t('dashboard.news.filters.statusPlaceholder')" option-label="label"
                    option-value="value" @change="onFilterChange" class="filter-dropdown" />
            </template>

            <!-- Custom Column Templates -->
            <template #body-id="{ data }">
                <span class="font-mono text-sm">{{ data.id.substring(0, 8) }}...</span>
            </template>

            <template #body-title="{ data }">
                <div class="news-info">
                    <Image v-if="data.thumbnail_url" :src="data.thumbnail_url" :alt="data.title" width="50" height="50"
                        class="news-thumbnail" preview />
                    <div class="news-details">
                        <div class="news-title">{{ data.title }}</div>
                        <div class="news-category">
                            <Tag :value="data.category" severity="info" />
                        </div>
                    </div>
                </div>
            </template>

            <template #body-is_published="{ data }">
                <Tag :value="data.is_published ? t('dashboard.news.status.published') : t('dashboard.news.status.draft')"
                    :severity="data.is_published ? 'success' : 'warning'" />
            </template>

            <template #body-like_count="{ data }">
                <Badge :value="data.like_count || 0" severity="info" />
            </template>

            <template #body-comment_count="{ data }">
                <Badge :value="data.comment_count || 0" severity="secondary" />
            </template>

            <template #body-date_created="{ data }">
                {{ formatDate(data.date_created || data.date_created) }}
            </template>

            <!-- Actions Column -->
            <template #actions="{ data }">
                <div class="action-buttons">
                    <Button icon="pi pi-eye" class="p-button-text p-button-sm" @click="viewNews(data)"
                        :aria-label="t('dashboard.news.actions.view')" />
                    <Button icon="pi pi-pencil" class="p-button-text p-button-sm p-button-success"
                        @click="editNews(data)" :aria-label="t('dashboard.news.actions.edit')" />
                    <Button icon="pi pi-trash" class="p-button-text p-button-sm p-button-danger"
                        @click="deleteNewsItem(data)" :aria-label="t('dashboard.news.actions.delete')" />
                </div>
            </template>
        </BaseTable>

        <!-- Create/Edit News Modal -->
        <BaseModal v-model="dialogVisible"
            :title="dialogMode === 'create' ? t('dashboard.news.dialog.createTitle') : t('dashboard.news.dialog.editTitle')"
            size="xl" :show-footer="true" :cancel-text="t('common.cancel')"
            :confirm-text="dialogMode === 'create' ? t('common.create') : t('common.update')" :loading="saving"
            @confirm="saveNews" @cancel="closeDialog">
            <div class="dialog-content">
                <div class="form-row">
                    <div class="form-field">
                        <label for="title">{{ t('dashboard.news.form.title') }}</label>
                        <InputText id="title" v-model="newsForm.title"
                            :placeholder="t('dashboard.news.form.titlePlaceholder')" class="w-full"
                            :class="{ 'p-invalid': formErrors.title }" />
                        <small v-if="formErrors.title" class="p-error">{{ formErrors.title }}</small>
                    </div>
                </div>

                <div class="form-row">
                    <div class="form-field">
                        <label for="category">{{ t('dashboard.news.form.category') }}</label>
                        <InputText id="category" v-model="newsForm.category"
                            :placeholder="t('dashboard.news.form.categoryPlaceholder')" class="w-full"
                            :class="{ 'p-invalid': formErrors.category }" />
                        <small v-if="formErrors.category" class="p-error">{{ formErrors.category }}</small>
                    </div>
                </div>

                <div class="form-row">
                    <div class="form-field">
                        <label for="thumbnail">{{ t('dashboard.news.form.thumbnail') }}</label>
                        <BaseUpfile v-model="thumbnailUrl" :accepted-types="'image/*'" :max-file-size="5000000"
                            :primary-text="t('dashboard.news.form.chooseThumbnail')"
                            :secondary-text="t('dashboard.news.form.thumbnailHelp')" upload-folder="news-thumbnails"
                            :is-public="true" @change="onThumbnailSelect" />
                    </div>
                </div>

                <div class="form-row">
                    <div class="form-field">
                        <label for="content">{{ t('dashboard.news.form.content') }}</label>
                        <BaseMarkdownEditor v-model="newsForm.content"
                            :placeholder="t('dashboard.news.form.contentPlaceholder')"
                            :class="{ 'p-invalid': formErrors.content }" />
                        <small v-if="formErrors.content" class="p-error">{{ formErrors.content }}</small>
                    </div>
                </div>

                <div class="form-row">
                    <div class="form-field">
                        <label for="tags">{{ t('dashboard.news.form.tags') }}</label>
                        <textarea id="tags" v-model="newsForm.tagsText"
                            :placeholder="t('dashboard.news.form.tagsPlaceholder')"
                            class="w-full p-3 border border-gray-300 rounded-md resize-vertical" rows="3" />
                        <small class="form-help">{{ t('dashboard.news.form.tagsHelp') }}</small>
                    </div>
                </div>

                <div class="form-row">
                    <div class="form-field">
                        <div class="checkbox-field">
                            <Checkbox id="is_published" v-model="newsForm.is_published" :binary="true" />
                            <label for="is_published" class="checkbox-label">
                                {{ t('dashboard.news.form.publish') }}
                            </label>
                        </div>
                    </div>
                </div>
            </div>
        </BaseModal>

        <!-- View News Modal -->
        <BaseModal v-model="viewDialogVisible" :title="t('dashboard.news.dialog.viewTitle')" size="xl"
            :show-footer="false">
            <div v-if="selectedNews" class="news-details">
                <div class="news-header">
                    <Image v-if="selectedNews.thumbnail_url" :src="selectedNews.thumbnail_url" :alt="selectedNews.title"
                        width="200" height="150" class="news-thumbnail-large" preview />
                    <div class="news-header-info">
                        <h2 class="news-title-large">{{ selectedNews.title }}</h2>
                        <div class="news-meta">
                            <Tag :value="selectedNews.category" severity="info" />
                            <Tag :value="selectedNews.is_published ? t('dashboard.news.status.published') : t('dashboard.news.status.draft')"
                                :severity="selectedNews.is_published ? 'success' : 'warning'" />
                        </div>
                        <div class="news-stats">
                            <Badge :value="selectedNews.like_count || 0" severity="info" />
                            <Badge :value="selectedNews.comment_count || 0" severity="secondary" />
                            <Badge :value="selectedNews.share_count || 0" severity="success" />
                        </div>
                    </div>
                </div>

                <Divider />

                <div class="news-content">
                    <h3>{{ t('dashboard.news.details.content') }}</h3>
                    <div class="content-text" v-html="selectedNews.content || ''"></div>
                </div>

                <div v-if="selectedNews.tags" class="news-tags">
                    <h3>{{ t('dashboard.news.details.tags') }}</h3>
                    <div class="tags-container">
                        <Chip v-for="(value, key) in selectedNews.tags" :key="key" :label="`${key}: ${value}`"
                            class="mr-2 mb-2" />
                    </div>
                </div>

                <Divider />

                <div class="news-timestamps">
                    <div class="timestamp-row">
                        <span class="timestamp-label">{{ t('dashboard.news.details.createdAt') }}:</span>
                        <span class="timestamp-value">{{ formatDate(selectedNews.date_created ||
                            selectedNews.date_created)
                        }}</span>
                    </div>
                    <div class="timestamp-row">
                        <span class="timestamp-label">{{ t('dashboard.news.details.updatedAt') }}:</span>
                        <span class="timestamp-value">{{ formatDate(selectedNews.date_updated ||
                            selectedNews.date_updated)
                        }}</span>
                    </div>
                </div>
            </div>
        </BaseModal>

        <!-- Toast for notifications -->
        <Toast />

        <!-- Confirmation Dialog -->
        <ConfirmDialog />
    </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { useConfirm } from 'primevue/useconfirm'
import { useToast } from 'primevue/usetoast'
import { useNewsApi } from '~/composables/useApi'
import type { NewsResponse } from '~/types/apiTypes'
import { PERMISSIONS } from '~/types/authTypes'

// Use auth middleware to protect this page
definePageMeta({
    middleware: ['auth'],
    auth: {
        requirePermissions: [PERMISSIONS.NEWS],
        requireAnyPermission: true
    }
})

// Composables
const { t } = useI18n()
const confirm = useConfirm()
const toast = useToast()
const { getAllNews, createNews, updateNews, deleteNews } = useNewsApi()

// Reactive data
const loading = ref(false)
const saving = ref(false)
const news = ref<NewsResponse[]>([])
const selectedNews = ref<NewsResponse | null>(null)
const dialogVisible = ref(false)
const viewDialogVisible = ref(false)
const dialogMode = ref<'create' | 'edit'>('create')
const thumbnailUrl = ref<string | null>(null)

const pagination = reactive({
    page: 1,
    pageSize: 20,
    total: 0
})

const filters = reactive({
    search: '',
    category: undefined as string | undefined,
    status: undefined as boolean | undefined
})

const newsForm = reactive({
    title: '',
    category: '',
    thumbnail_url: '',
    content: '',
    tagsText: '',
    is_published: false
})

const formErrors = reactive({
    title: '',
    category: '',
    content: ''
})

// Options for dropdowns
const statusOptions = [
    { label: t('dashboard.news.status.published'), value: true },
    { label: t('dashboard.news.status.draft'), value: false }
]





// Table columns configuration
const tableColumns = [
    {
        field: 'id',
        header: t('dashboard.news.table.id'),
        sortable: true,
        style: { width: '100px' },
        bodyTemplate: true
    },
    {
        field: 'title',
        header: t('dashboard.news.table.title'),
        sortable: true,
        bodyTemplate: true
    },
    {
        field: 'is_published',
        header: t('dashboard.news.table.status'),
        sortable: true,
        bodyTemplate: true
    },
    {
        field: 'like_count',
        header: t('dashboard.news.table.likes'),
        sortable: true,
        style: { width: '100px' },
        bodyTemplate: true
    },
    {
        field: 'comment_count',
        header: t('dashboard.news.table.comments'),
        sortable: true,
        style: { width: '120px' },
        bodyTemplate: true
    },
    {
        field: 'date_created',
        header: t('dashboard.news.table.createdAt'),
        sortable: true,
        bodyTemplate: true
    }
]

// Methods
const loadNews = async () => {
    loading.value = true
    try {
        const params = {
            page: pagination.page,
            page_size: pagination.pageSize,
            category: filters.category,
            is_published: filters.status
        }

        const response = await getAllNews(params)
        if (response.data) {
            news.value = response.data.news
            pagination.total = response.data.total
        }
    } catch (error) {
        console.error('Error loading news:', error)
        toast.add({
            severity: 'error',
            summary: t('common.error'),
            detail: t('dashboard.news.errors.loadFailed'),
            life: 3000
        })
    } finally {
        loading.value = false
    }
}



const onPageChange = (event: { page: number; rows: number }) => {
    pagination.page = event.page + 1
    pagination.pageSize = event.rows
    loadNews()
}

const onSearch = () => {
    pagination.page = 1
    loadNews()
}

const onFilterChange = () => {
    pagination.page = 1
    loadNews()
}

const onThumbnailSelect = (urls: string[]) => {
    if (urls.length > 0) {
        newsForm.thumbnail_url = urls[0]
    }
}

const openCreateDialog = () => {
    dialogMode.value = 'create'
    resetForm()
    dialogVisible.value = true
}

const editNews = (newsItem: NewsResponse) => {
    dialogMode.value = 'edit'
    newsForm.title = newsItem.title || ''
    newsForm.category = newsItem.category || ''
    newsForm.thumbnail_url = newsItem.thumbnail_url || ''
    newsForm.content = newsItem.content || ''
    newsForm.tagsText = newsItem.tags ? Object.keys(newsItem.tags).join('\n') : ''
    newsForm.is_published = newsItem.is_published || false
    dialogVisible.value = true
}

const viewNews = (newsItem: NewsResponse) => {
    selectedNews.value = newsItem
    viewDialogVisible.value = true
}

const deleteNewsItem = (newsItem: NewsResponse) => {
    confirm.require({
        message: t('dashboard.news.confirm.deleteMessage', { title: newsItem.title }),
        header: t('dashboard.news.confirm.deleteTitle'),
        icon: 'pi pi-exclamation-triangle',
        accept: async () => {
            try {
                await deleteNews(newsItem.id)
                toast.add({
                    severity: 'success',
                    summary: t('common.success'),
                    detail: t('dashboard.news.messages.deleted'),
                    life: 3000
                })
                loadNews()
            } catch (error) {
                console.error('Error deleting news:', error)
                toast.add({
                    severity: 'error',
                    summary: t('common.error'),
                    detail: t('dashboard.news.errors.deleteFailed'),
                    life: 3000
                })
            }
        }
    })
}

const saveNews = async () => {
    if (!validateForm()) return

    saving.value = true
    try {
        // Convert tagsText to tags object
        const tagsArray = newsForm.tagsText
            .split('\n')
            .map(tag => tag.trim())
            .filter(tag => tag.length > 0)

        const tags = tagsArray.reduce((acc, tag) => {
            acc[tag] = true
            return acc
        }, {} as Record<string, unknown>)

        const newsData = {
            title: newsForm.title,
            category: newsForm.category,
            thumbnail_url: newsForm.thumbnail_url,
            content: newsForm.content,
            tags,
            is_published: newsForm.is_published
        }

        if (dialogMode.value === 'create') {
            await createNews(newsData)
        } else {
            // TODO: Implement update news API call
            await updateNews(selectedNews.value?.id || '', newsData)
        }

        toast.add({
            severity: 'success',
            summary: t('common.success'),
            detail: dialogMode.value === 'create'
                ? t('dashboard.news.messages.created')
                : t('dashboard.news.messages.updated'),
            life: 3000
        })

        closeDialog()
        loadNews()
    } catch (error) {
        console.error('Error saving news:', error)
        toast.add({
            severity: 'error',
            summary: t('common.error'),
            detail: t('dashboard.news.errors.saveFailed'),
            life: 3000
        })
    } finally {
        saving.value = false
    }
}

const closeDialog = () => {
    dialogVisible.value = false
    resetForm()
}

const resetForm = () => {
    newsForm.title = ''
    newsForm.category = ''
    newsForm.thumbnail_url = ''
    newsForm.content = ''
    newsForm.tagsText = ''
    newsForm.is_published = false
    Object.keys(formErrors).forEach(key => {
        formErrors[key as keyof typeof formErrors] = ''
    })
}

const validateForm = () => {
    let isValid = true

    if (!newsForm.title) {
        formErrors.title = t('dashboard.news.validation.titleRequired')
        isValid = false
    } else {
        formErrors.title = ''
    }

    if (!newsForm.category) {
        formErrors.category = t('dashboard.news.validation.categoryRequired')
        isValid = false
    } else {
        formErrors.category = ''
    }

    if (!newsForm.content) {
        formErrors.content = t('dashboard.news.validation.contentRequired')
        isValid = false
    } else {
        formErrors.content = ''
    }

    return isValid
}

const formatDate = (dateString: string | number | null) => {
    if (!dateString) return '-'
    const date = typeof dateString === 'number' ? new Date(dateString) : new Date(dateString)
    return date.toLocaleDateString()
}

// Lifecycle
onMounted(() => {
    loadNews()
})
</script>

<style scoped>
.dashboard-page {
    padding: 2rem;
    background-color: var(--color-bg-secondary);
    min-height: 100vh;
}

.page-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 2rem;
    padding: 2rem;
    background-color: var(--color-bg-primary);
    border-radius: 12px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.header-content {
    flex: 1;
}

.page-title {
    font-size: 2.5rem;
    font-weight: 700;
    color: var(--color-text-primary);
    margin-bottom: 0.5rem;
}

.page-subtitle {
    font-size: 1.1rem;
    color: var(--color-text-secondary);
    margin: 0;
}

.filters-card {
    margin-bottom: 2rem;
}

.filters-container {
    display: flex;
    gap: 1rem;
    align-items: center;
    flex-wrap: wrap;
}

.search-section {
    flex: 1;
    min-width: 300px;
}

.filter-section {
    display: flex;
    gap: 1rem;
}

.filter-dropdown {
    min-width: 200px;
}

.filter-input {
    min-width: 200px;
}

.table-card {
    margin-bottom: 2rem;
}

.news-table {
    width: 100%;
}

.news-info {
    display: flex;
    align-items: center;
    gap: 1rem;
}

.news-thumbnail {
    border-radius: 8px;
    object-fit: cover;
}

.news-details {
    flex: 1;
}

.news-title {
    font-weight: 600;
    color: var(--color-text-primary);
    margin-bottom: 0.25rem;
}

.news-category {
    margin-top: 0.25rem;
}

.action-buttons {
    display: flex;
    gap: 0.5rem;
}

.dialog-content {
    padding: 1rem 0;
}

.form-row {
    margin-bottom: 1.5rem;
}

.form-field {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
}

.form-field label {
    font-weight: 600;
    color: var(--color-text-primary);
}

.checkbox-field {
    display: flex;
    align-items: center;
    gap: 0.5rem;
}

.checkbox-label {
    font-weight: 500;
    color: var(--color-text-primary);
    cursor: pointer;
}

.form-help {
    color: var(--color-text-secondary);
    font-size: 0.875rem;
}

.news-details {
    padding: 1rem 0;
}

.news-header {
    display: flex;
    gap: 2rem;
    margin-bottom: 2rem;
}

.news-thumbnail-large {
    border-radius: 12px;
    object-fit: cover;
    flex-shrink: 0;
}

.news-header-info {
    flex: 1;
}

.news-title-large {
    font-size: 1.5rem;
    font-weight: 700;
    color: var(--color-text-primary);
    margin: 0 0 1rem 0;
}

.news-meta {
    display: flex;
    gap: 0.5rem;
    margin-bottom: 1rem;
}

.news-stats {
    display: flex;
    gap: 0.5rem;
}

.news-content {
    margin-bottom: 2rem;
}

.news-content h3 {
    font-size: 1.25rem;
    font-weight: 600;
    color: var(--color-text-primary);
    margin-bottom: 1rem;
}

.content-text {
    line-height: 1.6;
    color: var(--color-text-primary);
}

.news-tags {
    margin-bottom: 2rem;
}

.news-tags h3 {
    font-size: 1.25rem;
    font-weight: 600;
    color: var(--color-text-primary);
    margin-bottom: 1rem;
}

.tags-container {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
}

.news-timestamps {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
}

.timestamp-row {
    display: flex;
    justify-content: space-between;
    padding: 0.5rem 0;
    border-bottom: 1px solid var(--color-border-primary);
}

.timestamp-row:last-child {
    border-bottom: none;
}

.timestamp-label {
    font-weight: 600;
    color: var(--color-text-secondary);
}

.timestamp-value {
    color: var(--color-text-primary);
}

/* Responsive Design */
@media (max-width: 1200px) {
    .filters-container {
        flex-direction: column;
        align-items: stretch;
        gap: 1rem;
    }

    .search-section {
        min-width: auto;
    }

    .filter-section {
        flex-direction: row;
        flex-wrap: wrap;
        gap: 0.75rem;
    }
}

@media (max-width: 768px) {
    .dashboard-page {
        padding: 1rem;
    }

    .page-header {
        flex-direction: column;
        gap: 1rem;
        padding: 1.5rem;
    }

    .page-title {
        font-size: 2rem;
    }

    .filters-container {
        flex-direction: column;
        align-items: stretch;
        gap: 1rem;
    }

    .search-section {
        min-width: auto;
    }

    .filter-section {
        flex-direction: column;
        gap: 0.75rem;
    }

    .filter-dropdown {
        min-width: auto;
    }

    .news-header {
        flex-direction: column;
        gap: 1rem;
    }

    .news-thumbnail-large {
        width: 100%;
        height: 200px;
    }

    .timestamp-row {
        flex-direction: column;
        gap: 0.25rem;
    }

    .action-buttons {
        flex-direction: column;
        gap: 0.5rem;
    }

    .action-buttons .p-button {
        width: 100%;
        justify-content: center;
    }
}

@media (max-width: 480px) {
    .dashboard-page {
        padding: 0.5rem;
    }

    .page-header {
        padding: 1rem;
    }

    .page-title {
        font-size: 1.75rem;
    }

    .news-info {
        flex-direction: column;
        align-items: flex-start;
        gap: 0.5rem;
    }

    .news-thumbnail {
        width: 100%;
        height: 120px;
        object-fit: cover;
    }
}
</style>