<template>
    <div class="dashboard-page">
        <!-- Page Header -->
        <div class="page-header">
            <div class="header-content">
                <h1 class="page-title">{{ t('dashboard.competitions.title') }}</h1>
                <p class="page-subtitle">{{ t('dashboard.competitions.subtitle') }}</p>
            </div>
            <div class="header-actions">
                <BaseButton :label="t('dashboard.competitions.actions.addCompetition')" icon="pi pi-plus"
                    @click="openCreateDialog" variant="primary" />
            </div>
        </div>

        <!-- Competitions Table -->
        <BaseTable :data="competitions" :columns="tableColumns" :loading="loading" :paginator="true" :lazy="true"
            :striped-rows="true" :responsive-layout="'scroll'" :show-actions="true"
            :actions-header="t('dashboard.competitions.table.actions')" :actions-width="'200px'"
            :show-empty-state="true" :empty-title="t('dashboard.competitions.empty.title')"
            :empty-description="t('dashboard.competitions.empty.description')" @page="onPageChange">
            <!-- Custom Filters -->
            <template #filters>
                <Dropdown v-model="filters.category" :options="categoryOptions"
                    :placeholder="t('dashboard.competitions.filters.categoryPlaceholder')" option-label="label"
                    option-value="value" @change="onFilterChange" class="filter-dropdown" />
                <Dropdown v-model="filters.status" :options="statusOptions"
                    :placeholder="t('dashboard.competitions.filters.statusPlaceholder')" option-label="label"
                    option-value="value" @change="onFilterChange" class="filter-dropdown" />
                <Dropdown v-model="filters.difficulty" :options="difficultyOptions"
                    :placeholder="t('dashboard.competitions.filters.difficultyPlaceholder')" option-label="label"
                    option-value="value" @change="onFilterChange" class="filter-dropdown" />
            </template>

            <!-- Custom Column Templates -->
            <template #body-id="{ data }">
                <span class="font-mono text-sm">{{ data.id.substring(0, 8) }}...</span>
            </template>

            <template #body-title="{ data }">
                <div class="competition-info">
                    <Image v-if="data.hero_image" :src="data.hero_image" :alt="data.title" width="50" height="50"
                        class="competition-thumbnail" preview />
                    <div class="competition-details">
                        <div class="competition-title">{{ data.title }}</div>
                        <div v-if="data.subtitle" class="competition-subtitle">{{ data.subtitle }}</div>
                        <div class="competition-meta">
                            <Tag :value="data.category" severity="info" />
                            <Tag v-if="data.difficulty" :value="getDifficultyLabel(data.difficulty)"
                                severity="warning" />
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

            <template #body-status="{ data }">
                <Tag :value="getStatusLabel(data.status)" :severity="getStatusSeverity(data.status)" />
            </template>

            <template #body-is_published="{ data }">
                <Tag :value="data.is_published ? t('dashboard.competitions.status.published') : t('dashboard.competitions.status.draft')"
                    :severity="data.is_published ? 'success' : 'warning'" />
            </template>

            <template #body-is_online="{ data }">
                <Tag :value="data.is_online ? t('dashboard.competitions.online') : t('dashboard.competitions.offline')"
                    :severity="data.is_online ? 'success' : 'secondary'" />
            </template>

            <!-- Actions Column -->
            <template #actions="{ data }">
                <div class="action-buttons">
                    <BaseButton icon="pi pi-eye" variant="outline" size="sm" @click="viewCompetition(data)"
                        :title="t('dashboard.competitions.actions.view')" />
                    <BaseButton icon="pi pi-pencil" variant="outline" size="sm" @click="editCompetition(data)"
                        :title="t('dashboard.competitions.actions.edit')" />
                    <BaseButton icon="pi pi-trash" variant="danger" size="sm" @click="handleDeleteCompetition(data)"
                        :title="t('dashboard.competitions.actions.delete')" />
                </div>
            </template>
        </BaseTable>

        <!-- Create/Edit Competition Modal -->
        <CompetitionModal v-model="showCompetitionModal" :competition="selectedCompetition" :saving="saving"
            @save="handleSaveCompetition" @cancel="closeCompetitionModal" />

        <!-- View Competition Modal -->
        <CompetitionViewModal v-model="showViewModal" :competition="selectedCompetition" />

        <!-- Toast for notifications -->
        <Toast />

        <!-- Confirmation Dialog -->
        <ConfirmDialog />
    </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { useConfirm } from 'primevue/useconfirm'
import { useCompetitionApi } from '~/composables/useCompetition'
import type { CompetitionResponse, CompetitionCreate, CompetitionUpdate, CompetitionStatus, DifficultyLevel } from '~/types/apiTypes'
import { PERMISSIONS } from '~/types/authTypes'
import CompetitionModal from '~/components/dashboard/CompetitionModal.vue'
import CompetitionViewModal from '~/components/dashboard/CompetitionViewModal.vue'

// Use auth middleware to protect this page
definePageMeta({
    middleware: ['auth'],
    auth: {
        requirePermissions: [PERMISSIONS.COMPETITIONS],
        requireAnyPermission: true
    }
})

// Composables
const { t } = useI18n()
const confirm = useConfirm()
const toast = useMyToast()
const {
    getAllCompetitions,
    createCompetition,
    updateCompetition,
    deleteCompetition,
    getCompetitionCategories
} = useCompetitionApi()

// Reactive data
const loading = ref(false)
const saving = ref(false)
const competitions = ref<CompetitionResponse[]>([])
const selectedCompetition = ref<CompetitionResponse | null>(null)
const showCompetitionModal = ref(false)
const showViewModal = ref(false)

const pagination = reactive({
    page: 1,
    pageSize: 20,
    total: 0
})

const filters = reactive({
    search: '',
    category: null as string | null,
    status: null as CompetitionStatus | null,
    difficulty: null as DifficultyLevel | null
})

// Options for dropdowns
const statusOptions = [
    { label: t('dashboard.competitions.status.draft'), value: 'draft' as CompetitionStatus },
    { label: t('dashboard.competitions.status.upcoming'), value: 'upcoming' as CompetitionStatus },
    { label: t('dashboard.competitions.status.registration'), value: 'registration' as CompetitionStatus },
    { label: t('dashboard.competitions.status.active'), value: 'active' as CompetitionStatus },
    { label: t('dashboard.competitions.status.judging'), value: 'judging' as CompetitionStatus },
    { label: t('dashboard.competitions.status.completed'), value: 'completed' as CompetitionStatus },
    { label: t('dashboard.competitions.status.cancelled'), value: 'cancelled' as CompetitionStatus }
]

const difficultyOptions = [
    { label: t('dashboard.competitions.difficulty.beginner'), value: 'beginner' as DifficultyLevel },
    { label: t('dashboard.competitions.difficulty.intermediate'), value: 'intermediate' as DifficultyLevel },
    { label: t('dashboard.competitions.difficulty.advanced'), value: 'advanced' as DifficultyLevel },
    { label: t('dashboard.competitions.difficulty.expert'), value: 'expert' as DifficultyLevel }
]

const categoryOptions = ref([
    { label: t('dashboard.competitions.categories.hackathon'), value: 'hackathon' },
    { label: t('dashboard.competitions.categories.coding'), value: 'coding' },
    { label: t('dashboard.competitions.categories.innovation'), value: 'innovation' },
    { label: t('dashboard.competitions.categories.business'), value: 'business' },
    { label: t('dashboard.competitions.categories.design'), value: 'design' },
    { label: t('dashboard.competitions.categories.ai'), value: 'ai' },
    { label: t('dashboard.competitions.categories.mobile'), value: 'mobile' },
    { label: t('dashboard.competitions.categories.web'), value: 'web' }
])

// Table columns configuration
const tableColumns = [
    {
        field: 'id',
        header: t('dashboard.competitions.table.id'),
        sortable: true,
        style: { width: '100px' },
        bodyTemplate: true
    },
    {
        field: 'title',
        header: t('dashboard.competitions.table.title'),
        sortable: true,
        bodyTemplate: true
    },
    {
        field: 'start_date',
        header: t('dashboard.competitions.table.startDate'),
        sortable: true,
        bodyTemplate: true
    },
    {
        field: 'end_date',
        header: t('dashboard.competitions.table.endDate'),
        sortable: true,
        bodyTemplate: true
    },
    {
        field: 'status',
        header: t('dashboard.competitions.table.status'),
        sortable: true,
        style: { width: '120px' },
        bodyTemplate: true
    },
    {
        field: 'is_published',
        header: t('dashboard.competitions.table.published'),
        sortable: true,
        style: { width: '120px' },
        bodyTemplate: true
    },
    {
        field: 'is_online',
        header: t('dashboard.competitions.table.type'),
        sortable: true,
        style: { width: '100px' },
        bodyTemplate: true
    }
]

// Methods
const loadCompetitions = async () => {
    loading.value = true
    try {
        const params = {
            page: pagination.page,
            page_size: pagination.pageSize,
            ...(filters.category && { category: filters.category }),
            ...(filters.status && { status: filters.status }),
            ...(filters.difficulty && { difficulty: filters.difficulty })
        }

        const response = await getAllCompetitions(params)
        if (response.data) {
            competitions.value = response.data.competitions
            pagination.total = response.data.total
        }
    } catch (error) {
        console.error('Error loading competitions:', error)
        toast.add({ variant: 'error', message: t('dashboard.competitions.errors.loadFailed') })
    } finally {
        loading.value = false
    }
}

const loadCategories = async () => {
    try {
        const response = await getCompetitionCategories()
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
    loadCompetitions()
}

const onFilterChange = () => {
    pagination.page = 1
    loadCompetitions()
}

const openCreateDialog = () => {
    selectedCompetition.value = null
    showCompetitionModal.value = true
}

const editCompetition = (competition: CompetitionResponse) => {
    selectedCompetition.value = competition
    showCompetitionModal.value = true
}

const viewCompetition = (competition: CompetitionResponse) => {
    selectedCompetition.value = competition
    showViewModal.value = true
}

const handleDeleteCompetition = (competition: CompetitionResponse) => {
    confirm.require({
        message: t('dashboard.competitions.confirm.deleteMessage', { title: competition.title }),
        header: t('dashboard.competitions.confirm.deleteTitle'),
        icon: 'pi pi-exclamation-triangle',
        accept: async () => {
            try {
                await deleteCompetition(competition.id)
                toast.add({ variant: 'success', message: t('dashboard.competitions.messages.deleted') })
                loadCompetitions()
            } catch (error) {
                console.error('Error deleting competition:', error)
                toast.add({ variant: 'error', message: t('dashboard.competitions.errors.deleteFailed') })
            }
        }
    })
}

const handleSaveCompetition = async (competitionData: CompetitionCreate | CompetitionUpdate) => {
    saving.value = true
    try {
        if (selectedCompetition.value) {
            // Update existing competition
            await updateCompetition(selectedCompetition.value.id, competitionData as CompetitionUpdate)
            toast.add({ variant: 'success', message: t('dashboard.competitions.messages.updated') })
        } else {
            // Create new competition
            await createCompetition(competitionData as CompetitionCreate)
            toast.add({ variant: 'success', message: t('dashboard.competitions.messages.created') })
        }

        closeCompetitionModal()
        loadCompetitions()
    } catch (error) {
        console.error('Error saving competition:', error)
        toast.add({ variant: 'error', message: t('dashboard.competitions.errors.saveFailed') })
    } finally {
        saving.value = false
    }
}

const closeCompetitionModal = () => {
    showCompetitionModal.value = false
    selectedCompetition.value = null
}

const getStatusLabel = (status: CompetitionStatus) => {
    const statusMap: Record<CompetitionStatus, string> = {
        draft: t('dashboard.competitions.status.draft'),
        upcoming: t('dashboard.competitions.status.upcoming'),
        registration: t('dashboard.competitions.status.registration'),
        active: t('dashboard.competitions.status.active'),
        judging: t('dashboard.competitions.status.judging'),
        completed: t('dashboard.competitions.status.completed'),
        cancelled: t('dashboard.competitions.status.cancelled')
    }
    return statusMap[status] || status
}

const getStatusSeverity = (status: CompetitionStatus) => {
    const severityMap: Record<CompetitionStatus, string> = {
        draft: 'secondary',
        upcoming: 'info',
        registration: 'warning',
        active: 'success',
        judging: 'danger',
        completed: 'success',
        cancelled: 'danger'
    }
    return severityMap[status] || 'secondary'
}

const getDifficultyLabel = (difficulty: DifficultyLevel) => {
    const difficultyMap: Record<DifficultyLevel, string> = {
        beginner: t('dashboard.competitions.difficulty.beginner'),
        intermediate: t('dashboard.competitions.difficulty.intermediate'),
        advanced: t('dashboard.competitions.difficulty.advanced'),
        expert: t('dashboard.competitions.difficulty.expert')
    }
    return difficultyMap[difficulty] || difficulty
}

const formatDate = (dateString: string | null) => {
    if (!dateString) return '-'
    return new Date(dateString).toLocaleDateString()
}

// Lifecycle
onMounted(() => {
    loadCompetitions()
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
    box-shadow: var(--shadow-md);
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

.competition-info {
    display: flex;
    align-items: center;
    gap: 1rem;
}

.competition-thumbnail {
    border-radius: 8px;
    object-fit: cover;
}

.competition-details {
    flex: 1;
}

.competition-title {
    font-weight: 600;
    color: var(--color-text-primary);
    margin-bottom: 0.25rem;
}

.competition-subtitle {
    font-size: 0.875rem;
    color: var(--color-text-secondary);
    margin-bottom: 0.5rem;
}

.competition-meta {
    display: flex;
    gap: 0.5rem;
    flex-wrap: wrap;
}

.action-buttons {
    display: flex;
    gap: 0.5rem;
}

/* Responsive Design */
@media (max-width: 1200px) {
    .filter-dropdown {
        min-width: auto;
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

    .competition-info {
        flex-direction: column;
        align-items: flex-start;
        gap: 0.5rem;
    }

    .competition-thumbnail {
        width: 100%;
        height: 120px;
        object-fit: cover;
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
}
</style>