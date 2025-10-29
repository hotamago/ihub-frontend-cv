<template>
    <BaseModal :model-value="modelValue" :title="t('dashboard.competitions.dialog.viewTitle')" size="xl"
        :show-footer="true" :cancel-text="t('common.close')" @cancel="handleClose" @close="handleClose"
        @update:model-value="handleUpdateModelValue">
        <div v-if="competition" class="competition-details">
            <!-- Header Section -->
            <div class="competition-header">
                <Image v-if="competition.hero_image" :src="competition.hero_image" :alt="competition.title" width="200"
                    height="150" class="competition-hero-image" preview />
                <div class="competition-header-info">
                    <h2 class="competition-title">{{ competition.title }}</h2>
                    <p v-if="competition.subtitle" class="competition-subtitle">{{ competition.subtitle }}</p>
                    <div class="competition-meta">
                        <Tag :value="competition.category" severity="info" />
                        <Tag :value="getStatusLabel(competition.status)"
                            :severity="getStatusSeverity(competition.status)" />
                        <Tag v-if="competition.difficulty" :value="getDifficultyLabel(competition.difficulty)"
                            severity="warning" />
                        <Tag :value="competition.is_online ? t('dashboard.competitions.online') : t('dashboard.competitions.offline')"
                            :severity="competition.is_online ? 'success' : 'secondary'" />
                    </div>
                    <div class="competition-flags">
                        <Tag v-if="competition.is_published" :value="t('dashboard.competitions.status.published')"
                            severity="success" />
                        <Tag v-else :value="t('dashboard.competitions.status.draft')" severity="warning" />
                        <Tag v-if="competition.is_featured" :value="t('dashboard.competitions.featured')"
                            severity="danger" />
                    </div>
                </div>
            </div>

            <Divider />

            <!-- Basic Information -->
            <div class="info-section">
                <h3 class="section-title">{{ t('dashboard.competitions.details.basicInfo') }}</h3>

                <div v-if="competition.short_description" class="info-row">
                    <div class="info-label">{{ t('dashboard.competitions.details.shortDescription') }}</div>
                    <div class="info-value">{{ competition.short_description }}</div>
                </div>

                <div class="info-row">
                    <div class="info-label">{{ t('dashboard.competitions.details.description') }}</div>
                    <div class="info-value description-content" v-html="competition.description"></div>
                </div>
            </div>

            <Divider />

            <!-- Dates Section -->
            <div class="info-section">
                <h3 class="section-title">{{ t('dashboard.competitions.details.dates') }}</h3>

                <div class="dates-grid">
                    <div class="date-item">
                        <div class="date-label">{{ t('dashboard.competitions.details.startDate') }}</div>
                        <div class="date-value">{{ formatDate(competition.start_date) }}</div>
                    </div>

                    <div class="date-item">
                        <div class="date-label">{{ t('dashboard.competitions.details.endDate') }}</div>
                        <div class="date-value">{{ formatDate(competition.end_date) }}</div>
                    </div>

                    <div v-if="competition.registration_start_date" class="date-item">
                        <div class="date-label">{{ t('dashboard.competitions.details.registrationStartDate') }}</div>
                        <div class="date-value">{{ formatDate(competition.registration_start_date) }}</div>
                    </div>

                    <div v-if="competition.registration_end_date" class="date-item">
                        <div class="date-label">{{ t('dashboard.competitions.details.registrationEndDate') }}</div>
                        <div class="date-value">{{ formatDate(competition.registration_end_date) }}</div>
                    </div>

                    <div v-if="competition.submission_deadline" class="date-item">
                        <div class="date-label">{{ t('dashboard.competitions.details.submissionDeadline') }}</div>
                        <div class="date-value">{{ formatDate(competition.submission_deadline) }}</div>
                    </div>
                </div>
            </div>

            <Divider />

            <!-- Competition Info -->
            <div v-if="competition.info" class="info-section">
                <h3 class="section-title">{{ t('dashboard.competitions.details.additionalInfo') }}</h3>

                <!-- Location -->
                <div v-if="competition.info.location" class="info-row">
                    <div class="info-label">{{ t('dashboard.competitions.details.location') }}</div>
                    <div class="info-value">{{ competition.info.location }}</div>
                </div>

                <!-- Venue -->
                <div v-if="competition.info.venue" class="info-row">
                    <div class="info-label">{{ t('dashboard.competitions.details.venue') }}</div>
                    <div class="info-value">{{ competition.info.venue }}</div>
                </div>

                <!-- Team Size -->
                <div v-if="competition.info.team_size" class="info-row">
                    <div class="info-label">{{ t('dashboard.competitions.details.teamSize') }}</div>
                    <div class="info-value">
                        {{ competition.info.team_size.min }} - {{ competition.info.team_size.max }} {{
                            t('dashboard.competitions.details.participants') }}
                    </div>
                </div>

                <!-- Tags -->
                <div v-if="competition.info.tags && competition.info.tags.length > 0" class="info-row">
                    <div class="info-label">{{ t('dashboard.competitions.details.tags') }}</div>
                    <div class="info-value">
                        <div class="tags-container">
                            <Chip v-for="tag in competition.info.tags" :key="tag" :label="tag" class="mr-2 mb-2" />
                        </div>
                    </div>
                </div>

                <!-- Requirements -->
                <div v-if="competition.info.requirements" class="info-row">
                    <div class="info-label">{{ t('dashboard.competitions.details.requirements') }}</div>
                    <div class="info-value" v-html="competition.info.requirements"></div>
                </div>

                <!-- Rules -->
                <div v-if="competition.info.rules" class="info-row">
                    <div class="info-label">{{ t('dashboard.competitions.details.rules') }}</div>
                    <div class="info-value" v-html="competition.info.rules"></div>
                </div>

                <!-- Judging -->
                <div v-if="competition.info.judging" class="info-row">
                    <div class="info-label">{{ t('dashboard.competitions.details.judging') }}</div>
                    <div class="info-value" v-html="competition.info.judging"></div>
                </div>

                <!-- Eligibility -->
                <div v-if="competition.info.eligibility" class="info-row">
                    <div class="info-label">{{ t('dashboard.competitions.details.eligibility') }}</div>
                    <div class="info-value" v-html="competition.info.eligibility"></div>
                </div>
            </div>

            <Divider />

            <!-- Timestamps -->
            <div class="info-section">
                <h3 class="section-title">{{ t('dashboard.competitions.details.timestamps') }}</h3>

                <div class="timestamps-grid">
                    <div class="timestamp-item">
                        <div class="timestamp-label">{{ t('dashboard.competitions.details.createdAt') }}</div>
                        <div class="timestamp-value">{{ formatDate(String(competition.date_created)) }}</div>
                    </div>

                    <div class="timestamp-item">
                        <div class="timestamp-label">{{ t('dashboard.competitions.details.updatedAt') }}</div>
                        <div class="timestamp-value">{{ formatDate(String(competition.date_updated)) }}</div>
                    </div>
                </div>
            </div>
        </div>
    </BaseModal>
</template>

<script setup lang="ts">
import type { CompetitionResponse, CompetitionStatus, DifficultyLevel } from '~/types/apiTypes'

interface Props {
    modelValue: boolean
    competition: CompetitionResponse | null
}

interface Emits {
    (e: 'update:modelValue', value: boolean): void
}

const _props = defineProps<Props>()
const emit = defineEmits<Emits>()

// Composables
const { t } = useI18n()

// Methods
const handleClose = () => {
    emit('update:modelValue', false)
}

const handleUpdateModelValue = (value: boolean) => {
    emit('update:modelValue', value)
}

const formatDate = (dateString: string | null) => {
    if (!dateString) return '-'
    return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    })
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
</script>

<style scoped>
.competition-details {
    max-height: 70vh;
    overflow-y: auto;
}

.competition-header {
    display: flex;
    gap: 2rem;
    margin-bottom: 2rem;
}

.competition-hero-image {
    border-radius: 12px;
    object-fit: cover;
    flex-shrink: 0;
}

.competition-header-info {
    flex: 1;
}

.competition-title {
    font-size: 1.75rem;
    font-weight: 700;
    color: var(--color-text-primary);
    margin: 0 0 0.5rem 0;
}

.competition-subtitle {
    font-size: 1.125rem;
    color: var(--color-text-secondary);
    margin: 0 0 1rem 0;
}

.competition-meta {
    display: flex;
    gap: 0.5rem;
    margin-bottom: 1rem;
    flex-wrap: wrap;
}

.competition-flags {
    display: flex;
    gap: 0.5rem;
    flex-wrap: wrap;
}

.info-section {
    margin-bottom: 2rem;
}

.section-title {
    font-size: 1.25rem;
    font-weight: 600;
    color: var(--color-text-primary);
    margin-bottom: 1rem;
    padding-bottom: 0.5rem;
    border-bottom: 2px solid var(--color-cyan-custom);
}

.info-row {
    margin-bottom: 1.5rem;
}

.info-label {
    font-weight: 600;
    color: var(--color-text-secondary);
    margin-bottom: 0.5rem;
    font-size: 0.875rem;
    text-transform: uppercase;
    letter-spacing: 0.05em;
}

.info-value {
    color: var(--color-text-primary);
    line-height: 1.6;
}

.description-content {
    white-space: pre-wrap;
}

.dates-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 1rem;
}

.date-item {
    padding: 1rem;
    background-color: var(--color-bg-secondary);
    border-radius: 8px;
    border: 1px solid var(--color-border-primary);
}

.date-label {
    font-weight: 600;
    color: var(--color-text-secondary);
    margin-bottom: 0.5rem;
    font-size: 0.875rem;
}

.date-value {
    color: var(--color-text-primary);
    font-weight: 500;
}

.timestamps-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 1rem;
}

.timestamp-item {
    padding: 0.75rem;
    background-color: var(--color-bg-secondary);
    border-radius: 6px;
    border: 1px solid var(--color-border-primary);
}

.timestamp-label {
    font-weight: 600;
    color: var(--color-text-secondary);
    margin-bottom: 0.25rem;
    font-size: 0.875rem;
}

.timestamp-value {
    color: var(--color-text-primary);
    font-size: 0.875rem;
}

.tags-container {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
}

/* Responsive design */
@media (max-width: 768px) {
    .competition-header {
        flex-direction: column;
        gap: 1rem;
    }

    .competition-hero-image {
        width: 100%;
        height: 200px;
    }

    .dates-grid {
        grid-template-columns: 1fr;
    }

    .timestamps-grid {
        grid-template-columns: 1fr;
    }

    .competition-details {
        max-height: 60vh;
    }
}
</style>