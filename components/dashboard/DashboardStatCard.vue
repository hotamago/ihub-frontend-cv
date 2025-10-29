<template>
    <div class="stat-card" :class="`stat-card--${color}`">
        <div class="stat-card__header">
            <div class="stat-card__icon">
                <Icon :name="icon" />
            </div>
            <div class="stat-card__change" :class="changeClass">
                <Icon :name="changeIcon" class="stat-card__change-icon" />
                {{ Math.abs(change) }}%
            </div>
        </div>

        <div class="stat-card__content">
            <h3 class="stat-card__title">{{ title }}</h3>
            <div class="stat-card__value">{{ formatValue(value) }}</div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

// Props
interface Props {
    title: string
    value: number
    change: number
    icon: string
    color: 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info'
}

const props = withDefaults(defineProps<Props>(), {
    color: 'primary'
})

// Computed
const changeClass = computed(() => {
    return {
        'stat-card__change--positive': props.change > 0,
        'stat-card__change--negative': props.change < 0,
        'stat-card__change--neutral': props.change === 0
    }
})

const changeIcon = computed(() => {
    if (props.change > 0) return 'mdi:trending-up'
    if (props.change < 0) return 'mdi:trending-down'
    return 'mdi:trending-neutral'
})

// Methods
const formatValue = (value: number): string => {
    if (value >= 1000000) {
        return `${(value / 1000000).toFixed(1)}M`
    }
    if (value >= 1000) {
        return `${(value / 1000).toFixed(1)}K`
    }
    return value.toString()
}
</script>

<style scoped>
.stat-card {
    background-color: var(--color-bg-primary);
    border-radius: 12px;
    padding: 1.5rem;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    transition: all 0.3s ease;
    border-left: 4px solid transparent;
}

.stat-card:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
}

.stat-card--primary {
    border-left-color: var(--color-primary-500);
}

.stat-card--secondary {
    border-left-color: var(--color-text-tertiary);
}

.stat-card--success {
    border-left-color: var(--color-success-500);
}

.stat-card--warning {
    border-left-color: var(--color-warning-500);
}

.stat-card--error {
    border-left-color: var(--color-error-500);
}

.stat-card--info {
    border-left-color: var(--color-info-500);
}

.stat-card__header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1rem;
}

.stat-card__icon {
    width: 48px;
    height: 48px;
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.5rem;
    color: var(--color-bg-primary);
}

.stat-card--primary .stat-card__icon {
    background-color: var(--color-primary-500);
}

.stat-card--secondary .stat-card__icon {
    background-color: var(--color-text-tertiary);
}

.stat-card--success .stat-card__icon {
    background-color: var(--color-success-500);
}

.stat-card--warning .stat-card__icon {
    background-color: var(--color-warning-500);
}

.stat-card--error .stat-card__icon {
    background-color: var(--color-error-500);
}

.stat-card--info .stat-card__icon {
    background-color: var(--color-info-500);
}

.stat-card__change {
    display: flex;
    align-items: center;
    gap: 0.25rem;
    font-size: 0.875rem;
    font-weight: 500;
    padding: 0.25rem 0.5rem;
    border-radius: 6px;
}

.stat-card__change--positive {
    color: var(--color-success-600);
    background-color: var(--color-success-50);
}

.stat-card__change--negative {
    color: var(--color-error-600);
    background-color: var(--color-error-50);
}

.stat-card__change--neutral {
    color: var(--color-text-secondary);
    background-color: var(--color-bg-secondary);
}

.stat-card__change-icon {
    font-size: 1rem;
}

.stat-card__content {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
}

.stat-card__title {
    font-size: 0.875rem;
    font-weight: 500;
    color: var(--color-text-secondary);
    margin: 0;
}

.stat-card__value {
    font-size: 2rem;
    font-weight: 700;
    color: var(--color-text-primary);
    line-height: 1;
}

/* Responsive Design */
@media (max-width: 768px) {
    .stat-card {
        padding: 1rem;
    }

    .stat-card__icon {
        width: 40px;
        height: 40px;
        font-size: 1.25rem;
    }

    .stat-card__value {
        font-size: 1.75rem;
    }
}

@media (max-width: 480px) {
    .stat-card__header {
        flex-direction: column;
        align-items: flex-start;
        gap: 0.5rem;
    }

    .stat-card__change {
        align-self: flex-end;
    }
}
</style>