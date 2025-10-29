<template>
    <div class="dashboard-page">
        <!-- Page Header -->
        <div class="page-header">
            <div class="header-content">
                <h1 class="page-title">{{ t('dashboard.events.title') }}</h1>
                <p class="page-subtitle">{{ t('dashboard.events.subtitle') }}</p>
            </div>
            <div class="header-actions">
                <BaseButton :label="t('dashboard.events.actions.addEvent')" icon="pi pi-plus" @click="openCreateDialog"
                    variant="primary" />
            </div>
        </div>

        <!-- Events Table -->
        <BaseTable :data="events" :columns="tableColumns" :loading="loading" :paginator="true" :lazy="true"
            :striped-rows="true" :responsive-layout="'scroll'" :show-actions="true"
            :actions-header="t('dashboard.events.table.actions')" :actions-width="'200px'" :show-empty-state="true"
            :empty-title="t('dashboard.events.empty.title')"
            :empty-description="t('dashboard.events.empty.description')" @page="onPageChange">
            <!-- Custom Filters -->
            <template #filters>
                <BaseDropdown v-model="filters.category" :options="categoryOptions"
                    :placeholder="t('dashboard.events.filters.categoryPlaceholder')" option-label="label"
                    option-value="value" @change="onFilterChange" class="filter-dropdown" />
                <BaseDropdown v-model="filters.status" :options="statusOptions"
                    :placeholder="t('dashboard.events.filters.statusPlaceholder')" option-label="label"
                    option-value="value" @change="onFilterChange" class="filter-dropdown" />
                <BaseDropdown v-model="filters.type" :options="typeOptions"
                    :placeholder="t('dashboard.events.filters.typePlaceholder')" option-label="label"
                    option-value="value" @change="onFilterChange" class="filter-dropdown" />
            </template>

            <!-- Custom Column Templates -->
            <template #body-id="{ data }">
                <span class="font-mono text-sm">{{ data.id.substring(0, 8) }}...</span>
            </template>

            <template #body-title="{ data }">
                <div class="event-info">
                    <Image v-if="data.thumbnail_url" :src="data.thumbnail_url" :alt="data.title" width="50" height="50"
                        class="event-thumbnail" preview />
                    <div class="event-details">
                        <div class="event-title">{{ data.title }}</div>
                        <div class="event-category">
                            <Tag :value="data.category" severity="info" />
                        </div>
                    </div>
                </div>
            </template>

            <template #body-start_date="{ data }">
                {{ formatDate(data.start_date) }}
            </template>

            <template #body-end_date="{ data }">
                {{ formatDate(data.end_date) }}
            </template>

            <template #body-is_published="{ data }">
                <Tag :value="data.is_published ? t('dashboard.events.status.published') : t('dashboard.events.status.draft')"
                    :severity="data.is_published ? 'success' : 'warning'" />
            </template>

            <template #body-join_count="{ data }">
                <Badge :value="data.join_count || 0" severity="info" />
            </template>

            <!-- Actions Column -->
            <template #actions="{ data }">
                <div class="action-buttons">
                    <BaseButton icon="pi pi-eye" variant="outline" size="sm" @click="viewEvent(data)"
                        :title="t('dashboard.events.actions.view')" />
                    <BaseButton icon="pi pi-pencil" variant="outline" size="sm" @click="editEvent(data)"
                        :title="t('dashboard.events.actions.edit')" />
                    <BaseButton icon="pi pi-trash" variant="danger" size="sm" @click="handleDeleteEvent(data)"
                        :title="t('dashboard.events.actions.delete')" />
                </div>
            </template>
        </BaseTable>

        <!-- Event Form Modal -->
        <EventFormModal v-model="formModalVisible" :event="selectedEvent" :saving="saving"
            :category-options="categoryOptions" @save="saveEvent" @cancel="closeFormModal" />

        <!-- Event View Modal -->
        <EventViewModal v-model="viewModalVisible" :event="selectedEvent" @close="closeViewModal" />

        <!-- Toast for notifications -->
        <Toast />

        <!-- Confirmation Dialog -->
        <ConfirmDialog />
    </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { useConfirm } from 'primevue/useconfirm'
import { useEventsApi } from '~/composables/useApi'
import { PERMISSIONS } from '~/types/authTypes'
import type { EventResponse, EventCreate, EventUpdate } from '~/types/apiTypes'

// Use auth middleware to protect this page
definePageMeta({
    middleware: ['auth'],
    auth: {
        requirePermissions: [PERMISSIONS.EVENTS],
        requireAnyPermission: true
    }
})

// Composables
const { t } = useI18n()
const confirm = useConfirm()
const toast = useMyToast()
const { getAllEvents, createEvent, updateEvent, deleteEvent, getEventCategories } = useEventsApi()

// Reactive data
const loading = ref(false)
const saving = ref(false)
const events = ref<EventResponse[]>([])
const selectedEvent = ref<EventResponse | null>(null)
const formModalVisible = ref(false)
const viewModalVisible = ref(false)
const dialogMode = ref<'create' | 'edit'>('create')

const pagination = reactive({
    page: 1,
    pageSize: 20,
    total: 0
})

// Table columns definition
const tableColumns = [
    { field: 'id', header: t('dashboard.events.table.id'), sortable: true, width: '120px' },
    { field: 'title', header: t('dashboard.events.table.title'), sortable: true },
    { field: 'start_date', header: t('dashboard.events.table.startDate'), sortable: true, width: '150px' },
    { field: 'end_date', header: t('dashboard.events.table.endDate'), sortable: true, width: '150px' },
    { field: 'is_published', header: t('dashboard.events.table.status'), sortable: true, width: '120px' },
    { field: 'join_count', header: t('dashboard.events.table.participants'), sortable: true, width: '120px' }
]

// Filters
const filters = reactive({
    search: '',
    category: undefined as string | undefined,
    status: undefined as boolean | undefined,
    type: undefined as string | undefined
})

// Options for dropdowns
const statusOptions = [
    { label: t('dashboard.events.status.published'), value: true },
    { label: t('dashboard.events.status.draft'), value: false }
]

const typeOptions = [
    { label: t('dashboard.events.types.event'), value: 'event' },
    { label: t('dashboard.events.types.competition'), value: 'competition' },
    { label: t('dashboard.events.types.workshop'), value: 'workshop' }
]

const categoryOptions = ref([
    { label: t('dashboard.events.categories.technology'), value: 'technology' },
    { label: t('dashboard.events.categories.business'), value: 'business' },
    { label: t('dashboard.events.categories.startup'), value: 'startup' },
    { label: t('dashboard.events.categories.innovation'), value: 'innovation' },
    { label: t('dashboard.events.categories.competition'), value: 'competition' }
])

// Methods
const loadEvents = async () => {
    loading.value = true
    try {
        const params = {
            page: pagination.page,
            page_size: pagination.pageSize,
            category: filters.category,
            is_published: filters.status
        }

        const response = await getAllEvents(params)
        if (response.data) {
            events.value = response.data.events
            pagination.total = response.data.total
        }
    } catch (error) {
        console.error('Error loading events:', error)
        toast.error(t('dashboard.events.errors.loadFailed'))
    } finally {
        loading.value = false
    }
}

const loadCategories = async () => {
    try {
        const response = await getEventCategories()
        if (response.data) {
            categoryOptions.value = response.data.map((cat: string) => ({
                label: cat,
                value: cat
            }))
        }
    } catch (error) {
        console.error('Error loading categories:', error)
    }
}

const onPageChange = (event: { page: number; rows: number }) => {
    pagination.page = event.page + 1
    pagination.pageSize = event.rows
    loadEvents()
}

const onFilterChange = () => {
    pagination.page = 1
    loadEvents()
}

const openCreateDialog = () => {
    dialogMode.value = 'create'
    selectedEvent.value = null
    formModalVisible.value = true
}

const editEvent = (event: EventResponse) => {
    dialogMode.value = 'edit'
    selectedEvent.value = event
    formModalVisible.value = true
}

const viewEvent = (event: EventResponse) => {
    selectedEvent.value = event
    viewModalVisible.value = true
}

const handleDeleteEvent = (event: EventResponse) => {
    confirm.require({
        message: t('dashboard.events.confirm.deleteMessage', { title: event.title }),
        header: t('dashboard.events.confirm.deleteTitle'),
        icon: 'pi pi-exclamation-triangle',
        accept: async () => {
            try {
                await deleteEvent(event.id)
                toast.success(t('dashboard.events.messages.deleted'))
                loadEvents()
            } catch (error) {
                console.error('Error deleting event:', error)
                toast.error(t('dashboard.events.errors.deleteFailed'))
            }
        }
    })
}

const saveEvent = async (eventData: EventCreate | EventUpdate) => {
    saving.value = true
    try {
        if (dialogMode.value === 'create') {
            await createEvent(eventData as EventCreate)
            toast.success(t('dashboard.events.messages.created'))
        } else {
            await updateEvent(selectedEvent.value?.id || '', eventData as EventUpdate)
            toast.success(t('dashboard.events.messages.updated'))
        }

        closeFormModal()
        loadEvents()
    } catch (error) {
        console.error('Error saving event:', error)
        toast.error(t('dashboard.events.errors.saveFailed'))
    } finally {
        saving.value = false
    }
}

const closeFormModal = () => {
    formModalVisible.value = false
    selectedEvent.value = null
}

const closeViewModal = () => {
    viewModalVisible.value = false
    selectedEvent.value = null
}

const formatDate = (dateString: string | number | null) => {
    if (!dateString) return '-'
    const date = typeof dateString === 'number' ? new Date(dateString) : new Date(dateString)
    return date.toLocaleDateString()
}

// Lifecycle
onMounted(() => {
    loadEvents()
    loadCategories()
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

.filter-dropdown {
    min-width: 200px;
}

.event-info {
    display: flex;
    align-items: center;
    gap: 1rem;
}

.event-thumbnail {
    border-radius: 8px;
    object-fit: cover;
}

.event-details {
    flex: 1;
}

.event-title {
    font-weight: 600;
    color: var(--color-text-primary);
    margin-bottom: 0.25rem;
}

.event-category {
    margin-top: 0.25rem;
}

.action-buttons {
    display: flex;
    gap: 0.5rem;
}

/* Responsive Design */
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

    .filter-dropdown {
        min-width: auto;
    }

    .action-buttons {
        flex-direction: column;
    }
}
</style>