<template>
    <div class="quick-action-card" :class="`quick-action-card--${color}`" @click="handleClick">
        <div class="quick-action-card__icon">
            <Icon :name="icon" />
        </div>

        <div class="quick-action-card__content">
            <h3 class="quick-action-card__title">{{ title }}</h3>
            <p class="quick-action-card__description">{{ description }}</p>
        </div>

        <div class="quick-action-card__arrow">
            <Icon name="mdi:arrow-right" />
        </div>
    </div>
</template>

<script setup lang="ts">
// Props
interface Props {
    title: string
    description: string
    icon: string
    color: 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info'
}

withDefaults(defineProps<Props>(), {
    color: 'primary'
})

// Emits
const emit = defineEmits<{
    click: []
}>()

// Methods
const handleClick = () => {
    emit('click')
}
</script>

<style scoped>
.quick-action-card {
    display: flex;
    align-items: center;
    gap: 1rem;
    padding: 1.5rem;
    background-color: var(--color-bg-primary);
    border-radius: 12px;
    border: 2px solid transparent;
    cursor: pointer;
    transition: all 0.3s ease;
    position: relative;
    overflow: hidden;
}

.quick-action-card:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
}

.quick-action-card--primary {
    border-color: var(--color-primary-200);
}

.quick-action-card--primary:hover {
    border-color: var(--color-primary-500);
    background-color: var(--color-primary-50);
}

.quick-action-card--secondary {
    border-color: var(--color-border-primary);
}

.quick-action-card--secondary:hover {
    border-color: var(--color-text-tertiary);
    background-color: var(--color-bg-secondary);
}

.quick-action-card--success {
    border-color: var(--color-success-200);
}

.quick-action-card--success:hover {
    border-color: var(--color-success-500);
    background-color: var(--color-success-50);
}

.quick-action-card--warning {
    border-color: var(--color-warning-200);
}

.quick-action-card--warning:hover {
    border-color: var(--color-warning-500);
    background-color: var(--color-warning-50);
}

.quick-action-card--error {
    border-color: var(--color-error-200);
}

.quick-action-card--error:hover {
    border-color: var(--color-error-500);
    background-color: var(--color-error-50);
}

.quick-action-card--info {
    border-color: var(--color-info-200);
}

.quick-action-card--info:hover {
    border-color: var(--color-info-500);
    background-color: var(--color-info-50);
}

.quick-action-card__icon {
    width: 48px;
    height: 48px;
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.5rem;
    color: var(--color-bg-primary);
    flex-shrink: 0;
}

.quick-action-card--primary .quick-action-card__icon {
    background-color: var(--color-primary-500);
}

.quick-action-card--secondary .quick-action-card__icon {
    background-color: var(--color-text-tertiary);
}

.quick-action-card--success .quick-action-card__icon {
    background-color: var(--color-success-500);
}

.quick-action-card--warning .quick-action-card__icon {
    background-color: var(--color-warning-500);
}

.quick-action-card--error .quick-action-card__icon {
    background-color: var(--color-error-500);
}

.quick-action-card--info .quick-action-card__icon {
    background-color: var(--color-info-500);
}

.quick-action-card__content {
    flex: 1;
    min-width: 0;
}

.quick-action-card__title {
    font-size: 1rem;
    font-weight: 600;
    color: var(--color-text-primary);
    margin: 0 0 0.25rem 0;
    line-height: 1.4;
}

.quick-action-card__description {
    font-size: 0.875rem;
    color: var(--color-text-secondary);
    margin: 0;
    line-height: 1.4;
}

.quick-action-card__arrow {
    color: var(--color-text-tertiary);
    font-size: 1.25rem;
    transition: all 0.3s ease;
    flex-shrink: 0;
}

.quick-action-card:hover .quick-action-card__arrow {
    color: var(--color-text-primary);
    transform: translateX(4px);
}

/* Responsive Design */
@media (max-width: 768px) {
    .quick-action-card {
        padding: 1rem;
        gap: 0.75rem;
    }

    .quick-action-card__icon {
        width: 40px;
        height: 40px;
        font-size: 1.25rem;
    }

    .quick-action-card__title {
        font-size: 0.9rem;
    }

    .quick-action-card__description {
        font-size: 0.8rem;
    }
}

@media (max-width: 480px) {
    .quick-action-card {
        flex-direction: column;
        text-align: center;
        gap: 1rem;
    }

    .quick-action-card__arrow {
        display: none;
    }
}
</style>