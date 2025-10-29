<template>
    <div class="event-management-widget">
        <div class="widget-content">
            <!-- Recent Events List -->
            <div class="recent-events">
                <h4 class="widget-subtitle">{{ $t('dashboard.eventManagement.recentEvents') }}</h4>
                <div v-if="loading" class="loading-container">
                    <BaseSpinner size="sm" />
                    <span class="loading-text">{{ $t('common.loading') }}</span>
                </div>
                <div v-else-if="error" class="error-container">
                    <Icon name="mdi:alert-circle" class="error-icon" />
                    <span class="error-text">{{ error }}</span>
                    <button class="retry-button" @click="loadRecentEvents">
                        {{ $t('common.retry') }}
                    </button>
                </div>
                <div v-else-if="recentEvents.length === 0" class="empty-container">
                    <Icon name="mdi:calendar-off" class="empty-icon" />
                    <span class="empty-text">{{ $t('dashboard.eventManagement.noEvents') }}</span>
                </div>
                <div v-else class="events-list">
                    <div v-for="event in recentEvents" :key="event.id" class="event-item">
                        <div class="event-icon">
                            <Icon :name="getEventIcon(event.category)" />
                        </div>
                        <div class="event-info">
                            <div class="event-title">{{ event.title }}</div>
                            <div class="event-meta">
                                <span class="event-date">{{ formatDate(event.start_date) }}</span>
                                <span class="event-status" :class="`event-status--${getEventStatus(event)}`">
                                    {{ $t(`dashboard.eventManagement.status.${getEventStatus(event)}`) }}
                                </span>
                            </div>
                            <div class="event-participants">
                                {{ event.join_count || 0 }} {{ $t('dashboard.eventManagement.participants') }}
                            </div>
                        </div>
                        <div class="event-actions">
                            <button class="action-icon-button" @click="editEvent(event.id)"
                                :title="$t('dashboard.eventManagement.actions.edit')">
                                <Icon name="mdi:pencil" />
                            </button>
                            <button class="action-icon-button" @click="viewEvent(event.id)"
                                :title="$t('dashboard.eventManagement.actions.view')">
                                <Icon name="mdi:eye" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Quick Actions -->
            <div class="quick-actions">
                <h4 class="widget-subtitle">{{ $t('dashboard.eventManagement.quickActions') }}</h4>
                <div class="actions-list">
                    <button class="action-button" @click="addNewEvent" :disabled="loading">
                        <Icon name="mdi:calendar-plus" />
                        {{ $t('dashboard.eventManagement.actions.addEvent') }}
                    </button>
                    <button class="action-button" @click="viewAllEvents" :disabled="loading">
                        <Icon name="mdi:calendar" />
                        {{ $t('dashboard.eventManagement.actions.viewAll') }}
                    </button>
                    <button class="action-button" @click="manageCategories" :disabled="loading">
                        <Icon name="mdi:tag" />
                        {{ $t('dashboard.eventManagement.actions.manageCategories') }}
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
interface Event {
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
const recentEvents = ref<Event[]>([])
const loading = ref(false)
const error = ref<string | null>(null)

// Methods
const loadRecentEvents = async () => {
    loading.value = true
    error.value = null
    const loadingId = showSpinner('Loading recent events...')

    try {
        const response = await getAllEvents({
            page: 1,
            page_size: 5,
            category: undefined, // Get all events except competitions
            is_published: undefined // Get both published and draft
        })

        if (response.data) {
            // Filter out competitions to show only regular events
            const nonCompetitionEvents = response.data.events.filter(
                event => event.category !== 'competition'
            )

            recentEvents.value = nonCompetitionEvents.map(event => ({
                id: event.id,
                title: event.title || 'Untitled',
                category: event.category || 'event',
                start_date: event.start_date || '',
                end_date: event.end_date || '',
                join_count: event.join_count || 0,
                is_published: event.is_published || false,
                date_created: event.date_created
            }))
        } else {
            recentEvents.value = []
        }
    } catch (err) {
        console.error('Error loading recent events:', err)
        error.value = 'Failed to load recent events'
        showError('Failed to load recent events')
    } finally {
        loading.value = false
        hide(loadingId)
    }
}

const getEventIcon = (category: string): string => {
    switch (category.toLowerCase()) {
        case 'workshop':
            return 'mdi:hammer-wrench'
        case 'seminar':
            return 'mdi:presentation'
        case 'networking':
            return 'mdi:account-group'
        case 'conference':
            return 'mdi:presentation'
        case 'meetup':
            return 'mdi:handshake'
        case 'webinar':
            return 'mdi:video'
        case 'event':
        default:
            return 'mdi:calendar'
    }
}

const getEventStatus = (event: Event): string => {
    const now = new Date()
    const startDate = new Date(event.start_date)
    const endDate = new Date(event.end_date)

    if (!event.is_published) {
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

const editEvent = (eventId: string) => {
    router.push(`/dashboard/events/edit/${eventId}`)
}

const viewEvent = (eventId: string) => {
    router.push(`/event/${eventId}`)
}

const addNewEvent = () => {
    router.push('/dashboard/events/create')
}

const viewAllEvents = () => {
    router.push('/dashboard/events')
}

const manageCategories = () => {
    router.push('/dashboard/events/categories')
}

// Lifecycle
onMounted(() => {
    loadRecentEvents()
})
</script>

<style scoped>
.event-management-widget {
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

.recent-events {
    flex: 1;
}

.events-list {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
}

.event-item {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    padding: 0.75rem;
    border-radius: 8px;
    background-color: var(--color-bg-secondary);
    transition: all 0.2s ease;
}

.event-item:hover {
    background-color: var(--color-bg-tertiary);
}

.event-icon {
    width: 48px;
    height: 48px;
    border-radius: 12px;
    background-color: var(--color-info-100);
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--color-info-600);
    font-size: 1.5rem;
    flex-shrink: 0;
}

.event-info {
    flex: 1;
    min-width: 0;
}

.event-title {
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

.event-meta {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.75rem;
    margin-bottom: 0.25rem;
}

.event-date {
    color: var(--color-text-secondary);
}

.event-status {
    padding: 0.125rem 0.375rem;
    border-radius: 4px;
    font-weight: 500;
}

.event-status--upcoming {
    color: var(--color-info-600);
    background-color: var(--color-info-50);
}

.event-status--active {
    color: var(--color-success-600);
    background-color: var(--color-success-50);
}

.event-status--completed {
    color: var(--color-text-secondary);
    background-color: var(--color-bg-secondary);
}

.event-status--draft {
    color: var(--color-warning-600);
    background-color: var(--color-warning-50);
}

.event-participants {
    font-size: 0.75rem;
    color: var(--color-text-tertiary);
}

.event-actions {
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

.action-button:hover:not(:disabled) {
    background-color: var(--color-bg-tertiary);
    color: var(--color-primary-600);
}

.action-button:disabled {
    opacity: 0.6;
    cursor: not-allowed;
}

.action-button:active:not(:disabled) {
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
    .event-item {
        padding: 0.5rem;
    }

    .event-icon {
        width: 40px;
        height: 40px;
        font-size: 1.25rem;
    }

    .event-title {
        font-size: 0.8rem;
    }

    .event-meta {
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
    .event-item {
        flex-direction: column;
        align-items: flex-start;
        gap: 0.5rem;
    }

    .event-actions {
        align-self: flex-end;
    }
}
</style>