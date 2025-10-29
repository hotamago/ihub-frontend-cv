<template>
    <BaseModal :model-value="modelValue" :title="t('dashboard.events.dialog.viewTitle')" size="xl" :show-footer="true"
        :cancel-text="t('common.close')" @cancel="handleClose" @close="handleClose"
        @update:model-value="handleUpdateModelValue">
        <div v-if="_props.event" class="event-details">
            <!-- Header Section -->
            <div class="event-header">
                <Image v-if="_props.event.thumbnail_url" :src="_props.event.thumbnail_url" :alt="_props.event.title"
                    width="200" height="150" class="event-thumbnail-large" preview />
                <div class="event-header-info">
                    <h2 class="event-title-large">{{ _props.event.title }}</h2>
                    <div class="event-meta">
                        <Tag :value="_props.event.category" severity="info" />
                        <Tag :value="_props.event.is_published ? t('dashboard.events.status.published') : t('dashboard.events.status.draft')"
                            :severity="_props.event.is_published ? 'success' : 'warning'" />
                    </div>
                    <div class="event-stats">
                        <Badge :value="_props.event.join_count || 0" severity="info" />
                    </div>
                </div>
            </div>

            <Divider />

            <!-- Date & Time Section -->
            <div class="event-dates">
                <h3 class="section-title">{{ t('dashboard.events.details.dateTime') }}</h3>
                <div class="date-row">
                    <div class="date-label">{{ t('dashboard.events.details.startDate') }}</div>
                    <div class="date-value">{{ formatDate(_props.event.start_date) }}</div>
                </div>
                <div class="date-row">
                    <div class="date-label">{{ t('dashboard.events.details.endDate') }}</div>
                    <div class="date-value">{{ formatDate(_props.event.end_date) }}</div>
                </div>
            </div>

            <Divider />

            <!-- Content Section -->
            <div class="event-content">
                <h3 class="section-title">{{ t('dashboard.events.details.description') }}</h3>
                <div class="content-text" v-html="formatContent(_props.event.info)"></div>
            </div>

            <!-- Tags Section -->
            <div v-if="_props.event.tags && Object.keys(_props.event.tags).length > 0" class="event-tags">
                <h3 class="section-title">{{ t('dashboard.events.details.tags') }}</h3>
                <div class="tags-container">
                    <Chip v-for="(value, key) in _props.event.tags" :key="key" :label="`${key}: ${value}`"
                        class="mr-2 mb-2" />
                </div>
            </div>

            <Divider />

            <!-- Metadata Section -->
            <div class="event-timestamps">
                <h3 class="section-title">{{ t('dashboard.events.details.metadata') }}</h3>
                <div class="timestamp-row">
                    <span class="timestamp-label">{{ t('dashboard.events.details.createdAt') }}:</span>
                    <span class="timestamp-value">{{ formatDate(_props.event.date_created) }}</span>
                </div>
                <div class="timestamp-row">
                    <span class="timestamp-label">{{ t('dashboard.events.details.updatedAt') }}:</span>
                    <span class="timestamp-value">{{ formatDate(_props.event.date_updated) }}</span>
                </div>
                <div v-if="_props.event.user_id" class="timestamp-row">
                    <span class="timestamp-label">{{ t('dashboard.events.details.createdBy') }}:</span>
                    <span class="timestamp-value">{{ _props.event.user_id }}</span>
                </div>
            </div>
        </div>
    </BaseModal>
</template>

<script setup lang="ts">
import type { EventResponse } from '~/types/apiTypes'

interface Props {
    modelValue: boolean
    event?: EventResponse | null
}

interface Emits {
    (e: 'update:modelValue', value: boolean): void
    (e: 'close'): void
}

const _props = withDefaults(defineProps<Props>(), {
    modelValue: false,
    event: null
})

const emit = defineEmits<Emits>()

// Composables
const { t } = useI18n()

// Methods
const handleUpdateModelValue = (value: boolean) => {
    emit('update:modelValue', value)
}

const handleClose = () => {
    emit('close')
    emit('update:modelValue', false)
}

const formatDate = (dateString: string | number | null | undefined) => {
    if (!dateString) return '-'
    const date = typeof dateString === 'number' ? new Date(dateString) : new Date(dateString)
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    })
}

const formatContent = (content: Record<string, unknown> | null | undefined) => {
    if (!content) return '-'

    try {
        if (typeof content === 'string') {
            return content
        }

        // If it's an object, try to extract meaningful content
        if (typeof content === 'object') {
            const contentStr = JSON.stringify(content, null, 2)
            return `<pre class="content-json">${contentStr}</pre>`
        }

        return String(content)
    } catch {
        return String(content)
    }
}
</script>

<style scoped>
.event-details {
    padding: 1rem 0;
}

.event-header {
    display: flex;
    gap: 2rem;
    margin-bottom: 2rem;
}

.event-thumbnail-large {
    border-radius: 12px;
    object-fit: cover;
    flex-shrink: 0;
}

.event-header-info {
    flex: 1;
}

.event-title-large {
    font-size: 1.5rem;
    font-weight: 700;
    color: var(--color-text-primary);
    margin: 0 0 1rem 0;
}

.event-meta {
    display: flex;
    gap: 0.5rem;
    margin-bottom: 1rem;
}

.event-stats {
    display: flex;
    gap: 0.5rem;
}

.section-title {
    font-size: 1.25rem;
    font-weight: 600;
    color: var(--color-text-primary);
    margin-bottom: 1rem;
    padding-bottom: 0.5rem;
    border-bottom: 1px solid var(--color-border-primary);
}

.event-dates {
    margin-bottom: 2rem;
}

.date-row {
    display: flex;
    justify-content: space-between;
    padding: 0.75rem 0;
    border-bottom: 1px solid var(--color-border-primary);
}

.date-row:last-child {
    border-bottom: none;
}

.date-label {
    font-weight: 600;
    color: var(--color-text-secondary);
}

.date-value {
    color: var(--color-text-primary);
}

.event-content {
    margin-bottom: 2rem;
}

.content-text {
    line-height: 1.6;
    color: var(--color-text-primary);
}

.content-json {
    background-color: var(--color-bg-secondary);
    padding: 1rem;
    border-radius: 8px;
    font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;
    font-size: 0.875rem;
    overflow-x: auto;
    white-space: pre-wrap;
    word-break: break-word;
}

.event-tags {
    margin-bottom: 2rem;
}

.tags-container {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
}

.event-timestamps {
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
@media (max-width: 768px) {
    .event-header {
        flex-direction: column;
        gap: 1rem;
    }

    .event-thumbnail-large {
        width: 100%;
        height: 200px;
    }

    .date-row {
        flex-direction: column;
        gap: 0.25rem;
    }

    .timestamp-row {
        flex-direction: column;
        gap: 0.25rem;
    }

    .event-meta {
        flex-wrap: wrap;
    }
}
</style>