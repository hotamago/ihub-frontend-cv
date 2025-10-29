<template>
    <div class="base-card" :class="cardClasses" @click="handleClick">
        <div v-if="$slots.header || title" class="base-card__header">
            <slot name="header">
                <h3 v-if="title" class="base-card__title">{{ title }}</h3>
                <p v-if="subtitle" class="base-card__subtitle">{{ subtitle }}</p>
            </slot>
        </div>

        <div class="base-card__body" :class="bodyClasses">
            <slot />
        </div>

        <div v-if="$slots.footer" class="base-card__footer">
            <slot name="footer" />
        </div>
    </div>
</template>

<script setup lang="ts">
interface BaseCardProps {
    title?: string
    subtitle?: string
    variant?: 'default' | 'outlined' | 'elevated' | 'filled'
    size?: 'sm' | 'md' | 'lg'
    padding?: 'none' | 'sm' | 'md' | 'lg'
    rounded?: boolean
    shadow?: boolean
    hoverable?: boolean
    clickable?: boolean
}

interface BaseCardEmits {
    (e: 'click', event: MouseEvent): void
}

const props = withDefaults(defineProps<BaseCardProps>(), {
    variant: 'default',
    size: 'md',
    padding: 'md',
    rounded: true,
    shadow: true,
    hoverable: false,
    clickable: false
})

const emit = defineEmits<BaseCardEmits>()

const cardClasses = computed(() => [
    'base-card--' + props.variant,
    'base-card--' + props.size,
    'base-card--padding-' + props.padding,
    {
        'base-card--rounded': props.rounded,
        'base-card--shadow': props.shadow,
        'base-card--hoverable': props.hoverable,
        'base-card--clickable': props.clickable
    }
])

const bodyClasses = computed(() => ({
    'base-card__body--no-padding': props.padding === 'none'
}))

const handleClick = (event: MouseEvent) => {
    if (props.clickable) {
        emit('click', event)
    }
}
</script>

<style scoped>
/* =============================================
   BASE CARD COMPONENT STYLES
   ============================================= */

.base-card {
    position: relative;
    display: flex;
    flex-direction: column;
    background-color: var(--color-bg-primary);
    border: 1px solid var(--color-border-primary);
    transition: var(--transition-fast);
    overflow: hidden;
}

/* Variants */
.base-card--default {
    background-color: var(--color-bg-primary);
    border: 1px solid var(--color-border-primary);
}

.base-card--outlined {
    background-color: transparent;
    border: 2px solid var(--color-border-primary);
}

.base-card--elevated {
    background-color: var(--color-bg-primary);
    border: none;
    box-shadow: var(--shadow-lg);
}

.base-card--filled {
    background-color: var(--color-bg-secondary);
    border: 1px solid transparent;
}

/* Sizes */
.base-card--sm {
    min-height: 8rem;
}

.base-card--md {
    min-height: 12rem;
}

.base-card--lg {
    min-height: 16rem;
}

/* Padding variants */
.base-card--padding-none {
    padding: 0;
}

.base-card--padding-sm .base-card__header,
.base-card--padding-sm .base-card__body,
.base-card--padding-sm .base-card__footer {
    padding: var(--spacing-sm);
}

.base-card--padding-md .base-card__header,
.base-card--padding-md .base-card__body,
.base-card--padding-md .base-card__footer {
    padding: var(--spacing-lg);
}

.base-card--padding-lg .base-card__header,
.base-card--padding-lg .base-card__body,
.base-card--padding-lg .base-card__footer {
    padding: var(--spacing-xl);
}

/* Rounded corners */
.base-card--rounded {
    border-radius: var(--border-radius-lg);
}

/* Shadow */
.base-card--shadow {
    box-shadow: var(--shadow-md);
}

/* Interactive states */
.base-card--hoverable:hover {
    transform: translateY(-2px);
    box-shadow: var(--shadow-lg);
}

.base-card--clickable {
    cursor: pointer;
    user-select: none;
}

.base-card--clickable:hover {
    transform: translateY(-1px);
    box-shadow: var(--shadow-lg);
}

.base-card--clickable:active {
    transform: translateY(0);
    box-shadow: var(--shadow-md);
}

.base-card__header {
    border-bottom: 1px solid var(--color-border-primary);
    background-color: var(--color-bg-secondary);
}

.base-card__title {
    font-size: var(--font-size-lg);
    font-weight: var(--font-weight-semibold);
    color: var(--color-text-primary);
    margin: 0;
    line-height: var(--line-height-tight);
}

.base-card__subtitle {
    font-size: var(--font-size-sm);
    color: var(--color-text-secondary);
    margin: var(--spacing-xs) 0 0 0;
    line-height: var(--line-height-normal);
}

.base-card__body {
    flex: 1;
    color: var(--color-text-primary);
    line-height: var(--line-height-relaxed);
}

.base-card__body--no-padding {
    padding: 0 !important;
}

.base-card__footer {
    border-top: 1px solid var(--color-border-primary);
    background-color: var(--color-bg-secondary);
    margin-top: auto;
}

/* Green hacker theme special effects */
[data-theme="green-hacker"] .base-card--default,
.green-hacker .base-card--default {
    background-color: var(--color-hacker-black);
    border-color: var(--color-hacker-green-dark);
    box-shadow: 0 0 10px rgba(0, 255, 0, 0.1);
}

[data-theme="green-hacker"] .base-card--elevated,
.green-hacker .base-card--elevated {
    background-color: var(--color-hacker-black);
    box-shadow: 0 0 20px rgba(0, 255, 0, 0.2);
}

[data-theme="green-hacker"] .base-card--outlined,
.green-hacker .base-card--outlined {
    border-color: var(--color-hacker-green-primary);
    box-shadow: 0 0 15px rgba(0, 255, 0, 0.2);
}

[data-theme="green-hacker"] .base-card__title,
.green-hacker .base-card__title {
    color: var(--color-hacker-green-primary);
    text-shadow: 0 0 5px rgba(0, 255, 0, 0.3);
}

[data-theme="green-hacker"] .base-card__header,
.green-hacker .base-card__header {
    background-color: var(--color-hacker-darker);
    border-bottom-color: var(--color-hacker-green-dark);
}

[data-theme="green-hacker"] .base-card__footer,
.green-hacker .base-card__footer {
    background-color: var(--color-hacker-darker);
    border-top-color: var(--color-hacker-green-dark);
}

[data-theme="green-hacker"] .base-card--hoverable:hover,
[data-theme="green-hacker"] .base-card--clickable:hover,
.green-hacker .base-card--hoverable:hover,
.green-hacker .base-card--clickable:hover {
    box-shadow: 0 0 25px rgba(0, 255, 0, 0.4);
}

/* Responsive design */
@media (max-width: 768px) {

    .base-card--padding-lg .base-card__header,
    .base-card--padding-lg .base-card__body,
    .base-card--padding-lg .base-card__footer {
        padding: var(--spacing-lg);
    }

    .base-card__title {
        font-size: var(--font-size-base);
    }
}

/* High contrast mode */
@media (prefers-contrast: high) {
    .base-card {
        border-width: 2px;
    }

    .base-card--outlined {
        border-width: 3px;
    }
}

/* Reduced motion */
@media (prefers-reduced-motion: reduce) {
    .base-card {
        transition: none;
    }

    .base-card--hoverable:hover,
    .base-card--clickable:hover,
    .base-card--clickable:active {
        transform: none;
    }
}
</style>