<template>
    <div class="competition-management-widget">
        <div class="widget-content">
            <!-- Recent Competitions List -->
            <div class="recent-competitions">
                <h4 class="widget-subtitle">{{ $t('dashboard.competitionManagement.recentCompetitions') }}</h4>
                <div v-if="loading" class="loading-container">
                    <BaseSpinner size="sm" />
                    <span class="loading-text">{{ $t('common.loading') }}</span>
                </div>
                <div v-else-if="error" class="error-container">
                    <Icon name="mdi:alert-circle" class="error-icon" />
                    <span class="error-text">{{ error }}</span>
                    <button class="retry-button" @click="loadRecentCompetitions">
                        {{ $t('common.retry') }}
                    </button>
                </div>
                <div v-else-if="recentCompetitions.length === 0" class="empty-container">
                    <Icon name="mdi:trophy-off" class="empty-icon" />
                    <span class="empty-text">{{ $t('dashboard.competitionManagement.noCompetitions') }}</span>
                </div>
                <div v-else class="competitions-list">
                    <div v-for="competition in recentCompetitions" :key="competition.id" class="competition-item">
                        <div class="competition-icon">
                            <Icon :name="getCompetitionIcon(competition.category)" />
                        </div>
                        <div class="competition-info">
                            <div class="competition-title">{{ competition.title }}</div>
                            <div class="competition-meta">
                                <span class="competition-date">{{ formatDate(competition.start_date) }}</span>
                                <span class="competition-status"
                                    :class="`competition-status--${getCompetitionStatus(competition)}`">
                                    {{ $t(`dashboard.competitionManagement.status.${getCompetitionStatus(competition)}`)
                                    }}
                                </span>
                            </div>
                            <div class="competition-participants">
                                {{ competition.join_count || 0 }} {{ $t('dashboard.competitionManagement.participants')
                                }}
                            </div>
                        </div>
                        <div class="competition-actions">
                            <button class="action-icon-button" @click="editCompetition(competition.id)"
                                :title="$t('dashboard.competitionManagement.actions.edit')">
                                <Icon name="mdi:pencil" />
                            </button>
                            <button class="action-icon-button" @click="viewCompetition(competition.id)"
                                :title="$t('dashboard.competitionManagement.actions.view')">
                                <Icon name="mdi:eye" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Quick Actions -->
            <div class="quick-actions">
                <h4 class="widget-subtitle">{{ $t('dashboard.competitionManagement.quickActions') }}</h4>
                <div class="actions-list">
                    <button class="action-button" @click="addNewCompetition" :disabled="loading">
                        <Icon name="mdi:trophy-plus" />
                        {{ $t('dashboard.competitionManagement.actions.addCompetition') }}
                    </button>
                    <button class="action-button" @click="viewAllCompetitions" :disabled="loading">
                        <Icon name="mdi:trophy" />
                        {{ $t('dashboard.competitionManagement.actions.viewAll') }}
                    </button>
                    <button class="action-button" @click="manageCategories" :disabled="loading">
                        <Icon name="mdi:tag" />
                        {{ $t('dashboard.competitionManagement.actions.manageCategories') }}
                    </button>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useEventsApi } from '~/composables/useApi'
import { useMyToast } from '~/composables/useMyToast'
import { useLoading } from '~/composables/useLoading'

// Types
interface Competition {
    id: string
    title: string
    category: string
    start_date: string
    end_date: string
    join_count: number
    is_published: boolean
    date_created: number
}

// Composables
const router = useRouter()
const { getAllEvents } = useEventsApi()
const { error: showError } = useMyToast()
const { showSpinner, hide } = useLoading()

// Reactive data
const recentCompetitions = ref<Competition[]>([])
const loading = ref(false)
const error = ref<string | null>(null)

// Methods
const loadRecentCompetitions = async () => {
    loading.value = true
    error.value = null
    const loadingId = showSpinner('Loading recent competitions...')

    try {
        const response = await getAllEvents({
            page: 1,
            page_size: 5,
            category: 'competition', // Filter for competitions only
            is_published: undefined // Get both published and draft
        })

        if (response.data) {
            recentCompetitions.value = response.data.events.map(event => ({
                id: event.id,
                title: event.title || 'Untitled',
                category: event.category || 'competition',
                start_date: event.start_date || '',
                end_date: event.end_date || '',
                join_count: event.join_count || 0,
                is_published: event.is_published || false,
                date_created: event.date_created
            }))
        } else {
            recentCompetitions.value = []
        }
    } catch (err) {
        console.error('Error loading recent competitions:', err)
        error.value = 'Failed to load recent competitions'
        showError('Failed to load recent competitions')
    } finally {
        loading.value = false
        hide(loadingId)
    }
}

const getCompetitionIcon = (category: string): string => {
    switch (category.toLowerCase()) {
        case 'hackathon':
            return 'mdi:lightning-bolt'
        case 'coding':
            return 'mdi:code-braces'
        case 'design':
            return 'mdi:palette'
        case 'research':
            return 'mdi:microscope'
        case 'competition':
        default:
            return 'mdi:trophy'
    }
}

const getCompetitionStatus = (competition: Competition): string => {
    const now = new Date()
    const startDate = new Date(competition.start_date)
    const endDate = new Date(competition.end_date)

    if (!competition.is_published) {
        return 'draft'
    }

    if (now < startDate) {
        return 'upcoming'
    } else if (now >= startDate && now <= endDate) {
        return 'active'
    } else {
        return 'completed'
    }
}

const formatDate = (dateString: string): string => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
    })
}

const editCompetition = (competitionId: string) => {
    router.push(`/dashboard/competitions/edit/${competitionId}`)
}

const viewCompetition = (competitionId: string) => {
    router.push(`/competition/${competitionId}`)
}

const addNewCompetition = () => {
    router.push('/dashboard/competitions/create')
}

const viewAllCompetitions = () => {
    router.push('/dashboard/competitions')
}

const manageCategories = () => {
    router.push('/dashboard/competitions/categories')
}

// Lifecycle
onMounted(() => {
    loadRecentCompetitions()
})
</script>

<style scoped>
.competition-management-widget {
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

.recent-competitions {
    flex: 1;
}

.competitions-list {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
}

.competition-item {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    padding: 0.75rem;
    border-radius: 8px;
    background-color: var(--color-bg-secondary);
    transition: all 0.2s ease;
}

.competition-item:hover {
    background-color: var(--color-bg-tertiary);
}

.competition-icon {
    width: 48px;
    height: 48px;
    border-radius: 12px;
    background-color: var(--color-warning-100);
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--color-warning-600);
    font-size: 1.5rem;
    flex-shrink: 0;
}

.competition-info {
    flex: 1;
    min-width: 0;
}

.competition-title {
    font-size: 0.875rem;
    font-weight: 500;
    color: var(--color-text-primary);
    margin-bottom: 0.25rem;
    line-height: 1.3;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
}

.competition-meta {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.75rem;
    margin-bottom: 0.25rem;
}

.competition-date {
    color: var(--color-text-secondary);
}

.competition-status {
    padding: 0.125rem 0.375rem;
    border-radius: 4px;
    font-weight: 500;
}

.competition-status--upcoming {
    color: var(--color-info-600);
    background-color: var(--color-info-50);
}

.competition-status--active {
    color: var(--color-success-600);
    background-color: var(--color-success-50);
}

.competition-status--completed {
    color: var(--color-text-secondary);
    background-color: var(--color-bg-secondary);
}

.competition-status--cancelled {
    color: var(--color-error-600);
    background-color: var(--color-error-50);
}

.competition-participants {
    font-size: 0.75rem;
    color: var(--color-text-secondary);
}

.competition-actions {
    display: flex;
    gap: 0.25rem;
    flex-shrink: 0;
}

.action-icon-button {
    width: 32px;
    height: 32px;
    border: none;
    border-radius: 4px;
    background-color: transparent;
    color: var(--color-text-tertiary);
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.2s ease;
}

.action-icon-button:hover {
    background-color: var(--color-bg-tertiary);
    color: var(--color-primary-600);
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

.action-button:hover {
    background-color: var(--color-bg-tertiary);
    color: var(--color-primary-600);
}

.action-button:active {
    transform: translateY(1px);
}

.loading-container,
.error-container,
.empty-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 2rem 1rem;
    text-align: center;
    gap: 0.5rem;
}

.loading-text,
.error-text,
.empty-text {
    font-size: 0.875rem;
    color: var(--color-text-secondary);
}

.error-icon,
.empty-icon {
    font-size: 2rem;
    color: var(--color-text-tertiary);
}

.retry-button {
    padding: 0.5rem 1rem;
    border: 1px solid var(--color-border-primary);
    border-radius: 6px;
    background-color: var(--color-bg-primary);
    color: var(--color-text-primary);
    font-size: 0.875rem;
    cursor: pointer;
    transition: all 0.2s ease;
}

.retry-button:hover {
    background-color: var(--color-bg-secondary);
}

/* Responsive Design */
@media (max-width: 768px) {
    .competition-item {
        padding: 0.5rem;
    }

    .competition-icon {
        width: 40px;
        height: 40px;
        font-size: 1.25rem;
    }

    .competition-title {
        font-size: 0.8rem;
    }

    .competition-meta {
        font-size: 0.7rem;
    }

    .competition-participants {
        font-size: 0.7rem;
    }

    .action-icon-button {
        width: 28px;
        height: 28px;
    }

    .action-button {
        padding: 0.4rem 0.6rem;
        font-size: 0.8rem;
    }
}

@media (max-width: 480px) {
    .competition-item {
        flex-direction: column;
        align-items: flex-start;
        gap: 0.5rem;
    }

    .competition-actions {
        align-self: flex-end;
    }
}
</style>