<template>
    <div class="base-progress" :class="progressClasses" role="progressbar" :aria-valuemin="0" :aria-valuemax="max"
        :aria-valuenow="value" :aria-label="ariaLabel" :aria-valuetext="ariaValueText">
        <!-- Label -->
        <div v-if="showLabel && label" class="base-progress__label">
            <slot name="label">{{ label }}</slot>
        </div>

        <!-- Linear Progress Bar -->
        <div v-if="type === 'linear'" class="base-progress__linear" :class="linearClasses">
            <div class="base-progress__track">
                <div class="base-progress__fill" :style="fillStyles" :class="fillClasses">
                    <div v-if="striped" class="base-progress__stripes" />
                </div>
            </div>
        </div>

        <!-- Circular Progress Bar -->
        <div v-else-if="type === 'circular'" class="base-progress__circular" :class="circularClasses">
            <svg class="base-progress__circle-svg" :width="circleSize" :height="circleSize" viewBox="0 0 100 100">
                <!-- Background Circle -->
                <circle class="base-progress__circle-bg" cx="50" cy="50" :r="radius" fill="none"
                    :stroke-width="strokeWidth" />

                <!-- Progress Circle -->
                <circle class="base-progress__circle-progress" :class="circleProgressClasses" cx="50" cy="50"
                    :r="radius" fill="none" :stroke-width="strokeWidth" :stroke-dasharray="circumference"
                    :stroke-dashoffset="strokeDashoffset" :style="circleProgressStyles" />
            </svg>

            <!-- Center Content -->
            <div class="base-progress__circle-content" :class="circleContentClasses">
                <slot name="circle-content" :value="value" :percentage="percentage">
                    <span v-if="showValue" class="base-progress__circle-value">{{ displayValue }}</span>
                </slot>
            </div>
        </div>

        <!-- Value Display -->
        <div v-if="showValue && type === 'linear'" class="base-progress__value" :class="valueClasses">
            <slot name="value" :value="value" :percentage="percentage">
                {{ displayValue }}
            </slot>
        </div>

        <!-- Description -->
        <div v-if="description" class="base-progress__description">
            <slot name="description">{{ description }}</slot>
        </div>
    </div>
</template>

<script setup lang="ts">
interface BaseProgressProps {
    value?: number
    max?: number
    type?: 'linear' | 'circular'
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
    variant?: 'default' | 'success' | 'error' | 'warning' | 'info' | 'primary'
    indeterminate?: boolean
    striped?: boolean
    animated?: boolean
    showLabel?: boolean
    showValue?: boolean
    valueFormat?: 'percentage' | 'fraction' | 'value'
    label?: string
    description?: string
    ariaLabel?: string
    thickness?: 'thin' | 'normal' | 'thick'
    rounded?: boolean
    background?: boolean
}

const props = withDefaults(defineProps<BaseProgressProps>(), {
    value: 0,
    max: 100,
    type: 'linear',
    size: 'md',
    variant: 'default',
    indeterminate: false,
    striped: false,
    animated: false,
    showLabel: true,
    showValue: true,
    valueFormat: 'percentage',
    label: '',
    description: '',
    ariaLabel: '',
    thickness: 'normal',
    rounded: true,
    background: true
})

const percentage = computed(() => {
    if (props.indeterminate) return 0
    return Math.min(100, Math.max(0, (props.value / props.max) * 100))
})

const displayValue = computed(() => {
    switch (props.valueFormat) {
        case 'percentage':
            return `${Math.round(percentage.value)}%`
        case 'fraction':
            return `${props.value}/${props.max}`
        case 'value':
            return `${props.value}`
        default:
            return `${Math.round(percentage.value)}%`
    }
})

const ariaValueText = computed(() => {
    if (props.indeterminate) return 'Loading...'
    return displayValue.value
})

const progressClasses = computed(() => [
    'base-progress--' + props.type,
    'base-progress--' + props.size,
    'base-progress--' + props.variant,
    'base-progress--' + props.thickness,
    {
        'base-progress--indeterminate': props.indeterminate,
        'base-progress--striped': props.striped,
        'base-progress--animated': props.animated,
        'base-progress--rounded': props.rounded,
        'base-progress--no-background': !props.background
    }
])

const linearClasses = computed(() => [
    'base-progress__linear--' + props.size,
    'base-progress__linear--' + props.variant
])

const fillClasses = computed(() => [
    'base-progress__fill--' + props.variant,
    {
        'base-progress__fill--indeterminate': props.indeterminate,
        'base-progress__fill--striped': props.striped,
        'base-progress__fill--animated': props.animated
    }
])

const fillStyles = computed(() => {
    if (props.indeterminate) {
        return {}
    }
    return {
        width: `${percentage.value}%`
    }
})

const circularClasses = computed(() => [
    'base-progress__circular--' + props.size,
    'base-progress__circular--' + props.variant
])

const circleProgressClasses = computed(() => [
    'base-progress__circle-progress--' + props.variant,
    {
        'base-progress__circle-progress--indeterminate': props.indeterminate
    }
])

const circleContentClasses = computed(() => [
    'base-progress__circle-content--' + props.size
])

const valueClasses = computed(() => [
    'base-progress__value--' + props.size
])

const circleSize = computed(() => {
    const sizes = {
        xs: 32,
        sm: 48,
        md: 64,
        lg: 80,
        xl: 96
    }
    return sizes[props.size]
})

const strokeWidth = computed(() => {
    const thicknesses = {
        thin: 2,
        normal: 4,
        thick: 6
    }
    return thicknesses[props.thickness]
})

const radius = computed(() => {
    return (100 - strokeWidth.value) / 2
})

const circumference = computed(() => {
    return 2 * Math.PI * radius.value
})

const strokeDashoffset = computed(() => {
    if (props.indeterminate) return 0
    return circumference.value - (percentage.value / 100) * circumference.value
})

const circleProgressStyles = computed(() => {
    if (props.indeterminate) {
        return {
            animation: 'circle-progress-indeterminate 2s linear infinite'
        }
    }
    return {}
})
</script>

<style scoped>
/* =============================================
   BASE PROGRESS COMPONENT STYLES
   ============================================= */

.base-progress {
    width: 100%;
    font-family: var(--font-family-base);
}

.base-progress__label {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: var(--spacing-xs);
    font-size: var(--font-size-sm);
    font-weight: var(--font-weight-medium);
    color: var(--color-text-primary);
}

.base-progress__description {
    margin-top: var(--spacing-xs);
    font-size: var(--font-size-xs);
    color: var(--color-text-secondary);
}

/* =============================================
   LINEAR PROGRESS BAR
   ============================================= */

.base-progress__linear {
    position: relative;
    width: 100%;
    overflow: hidden;
}

.base-progress__track {
    width: 100%;
    background-color: var(--color-bg-secondary);
    position: relative;
    overflow: hidden;
}

.base-progress--rounded .base-progress__track {
    border-radius: var(--border-radius-full);
}

.base-progress--no-background .base-progress__track {
    background-color: transparent;
}

.base-progress__fill {
    height: 100%;
    background-color: var(--color-border-tertiary);
    transition: width 0.3s ease;
    position: relative;
    overflow: hidden;
}

.base-progress--rounded .base-progress__fill {
    border-radius: var(--border-radius-full);
}

.base-progress__stripes {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-image: linear-gradient(45deg,
            rgba(255, 255, 255, 0.2) 25%,
            transparent 25%,
            transparent 50%,
            rgba(255, 255, 255, 0.2) 50%,
            rgba(255, 255, 255, 0.2) 75%,
            transparent 75%,
            transparent);
    background-size: 1rem 1rem;
}

.base-progress--animated .base-progress__stripes {
    animation: progress-stripes 1s linear infinite;
}

/* Size variants for linear */
.base-progress--xs .base-progress__track {
    height: 4px;
}

.base-progress--sm .base-progress__track {
    height: 6px;
}

.base-progress--md .base-progress__track {
    height: 8px;
}

.base-progress--lg .base-progress__track {
    height: 12px;
}

.base-progress--xl .base-progress__track {
    height: 16px;
}

/* Thickness variants for linear */
.base-progress--thin .base-progress__track {
    height: 2px;
}

.base-progress--thick .base-progress__track {
    height: 20px;
}

/* Indeterminate linear animation */
.base-progress__fill--indeterminate {
    width: 100%;
    background: linear-gradient(90deg,
            transparent,
            currentColor,
            transparent);
    animation: progress-indeterminate 1.5s ease-in-out infinite;
}

@keyframes progress-indeterminate {
    0% {
        transform: translateX(-100%);
    }

    100% {
        transform: translateX(100%);
    }
}

@keyframes progress-stripes {
    0% {
        background-position: 0 0;
    }

    100% {
        background-position: 1rem 0;
    }
}

/* =============================================
   CIRCULAR PROGRESS BAR
   ============================================= */

.base-progress__circular {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
}

.base-progress__circle-svg {
    transform: rotate(-90deg);
    transition: all 0.3s ease;
}

.base-progress__circle-bg {
    stroke: var(--color-bg-secondary);
    opacity: 0.3;
}

.base-progress__circle-progress {
    stroke: var(--color-border-tertiary);
    stroke-linecap: round;
    transition: stroke-dashoffset 0.3s ease;
}

.base-progress__circle-progress--indeterminate {
    animation: circle-progress-indeterminate 2s linear infinite;
}

@keyframes circle-progress-indeterminate {
    0% {
        stroke-dasharray: 0 157;
        stroke-dashoffset: 0;
    }

    50% {
        stroke-dasharray: 78.5 78.5;
        stroke-dashoffset: -23.5;
    }

    100% {
        stroke-dasharray: 0 157;
        stroke-dashoffset: -157;
    }
}

.base-progress__circle-content {
    position: absolute;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
}

.base-progress__circle-value {
    font-weight: var(--font-weight-semibold);
    color: var(--color-text-primary);
}

/* Size variants for circular content */
.base-progress__circle-content--xs {
    font-size: var(--font-size-xs);
}

.base-progress__circle-content--sm {
    font-size: var(--font-size-sm);
}

.base-progress__circle-content--md {
    font-size: var(--font-size-base);
}

.base-progress__circle-content--lg {
    font-size: var(--font-size-lg);
}

.base-progress__circle-content--xl {
    font-size: var(--font-size-xl);
}

/* =============================================
   VALUE DISPLAY
   ============================================= */

.base-progress__value {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    margin-top: var(--spacing-xs);
    font-weight: var(--font-weight-medium);
    color: var(--color-text-secondary);
}

.base-progress__value--xs {
    font-size: var(--font-size-xs);
}

.base-progress__value--sm {
    font-size: var(--font-size-sm);
}

.base-progress__value--md {
    font-size: var(--font-size-base);
}

.base-progress__value--lg {
    font-size: var(--font-size-lg);
}

.base-progress__value--xl {
    font-size: var(--font-size-xl);
}

/* =============================================
   VARIANT STYLES
   ============================================= */

/* Default variant */
.base-progress__fill--default {
    background-color: var(--color-text-tertiary);
}

.base-progress__circle-progress--default {
    stroke: var(--color-text-tertiary);
}

/* Primary variant */
.base-progress__fill--primary {
    background-color: var(--color-cyan-custom);
}

.base-progress__circle-progress--primary {
    stroke: var(--color-cyan-custom);
}

/* Success variant */
.base-progress__fill--success {
    background-color: var(--color-success-500);
}

.base-progress__circle-progress--success {
    stroke: var(--color-success-500);
}

/* Error variant */
.base-progress__fill--error {
    background-color: var(--color-error-500);
}

.base-progress__circle-progress--error {
    stroke: var(--color-error-500);
}

/* Warning variant */
.base-progress__fill--warning {
    background-color: var(--color-warning-500);
}

.base-progress__circle-progress--warning {
    stroke: var(--color-warning-500);
}

/* Info variant */
.base-progress__fill--info {
    background-color: var(--color-info-500);
}

.base-progress__circle-progress--info {
    stroke: var(--color-info-500);
}

/* =============================================
   THEME SPECIFIC STYLES
   ============================================= */

/* Green hacker theme special effects */
[data-theme="green-hacker"] .base-progress__fill--primary,
.green-hacker .base-progress__fill--primary {
    background-color: var(--color-hacker-green-primary);
    box-shadow: 0 0 10px rgba(0, 255, 0, 0.3);
}

[data-theme="green-hacker"] .base-progress__circle-progress--primary,
.green-hacker .base-progress__circle-progress--primary {
    stroke: var(--color-hacker-green-primary);
    filter: drop-shadow(0 0 5px rgba(0, 255, 0, 0.5));
}

[data-theme="green-hacker"] .base-progress__circle-value,
.green-hacker .base-progress__circle-value {
    color: var(--color-hacker-green-primary);
    text-shadow: 0 0 5px rgba(0, 255, 0, 0.3);
}

[data-theme="green-hacker"] .base-progress__track,
.green-hacker .base-progress__track {
    background-color: var(--color-hacker-darker);
    border: 1px solid var(--color-hacker-green-dark);
}

[data-theme="green-hacker"] .base-progress__circle-bg,
.green-hacker .base-progress__circle-bg {
    stroke: var(--color-hacker-green-dark);
    opacity: 0.2;
}

/* =============================================
   RESPONSIVE DESIGN
   ============================================= */

@media (max-width: 768px) {
    .base-progress--xl .base-progress__track {
        height: 12px;
    }

    .base-progress--lg .base-progress__track {
        height: 8px;
    }

    .base-progress__circular {
        max-width: 100%;
    }
}

@media (max-width: 480px) {
    .base-progress__label {
        flex-direction: column;
        align-items: flex-start;
        gap: var(--spacing-xs);
    }

    .base-progress__value {
        justify-content: flex-start;
        margin-top: 0;
    }
}

/* =============================================
   ACCESSIBILITY
   ============================================= */

/* High contrast mode */
@media (prefers-contrast: high) {
    .base-progress__track {
        border: 1px solid var(--color-border-primary);
    }

    .base-progress__circle-bg {
        stroke-width: 2;
        opacity: 0.8;
    }

    .base-progress__circle-progress {
        stroke-width: 3;
    }
}

/* Reduced motion */
@media (prefers-reduced-motion: reduce) {

    .base-progress__fill,
    .base-progress__circle-progress,
    .base-progress__circle-svg {
        transition: none;
    }

    .base-progress__fill--indeterminate,
    .base-progress__circle-progress--indeterminate,
    .base-progress__stripes {
        animation: none;
    }

    .base-progress--animated .base-progress__stripes {
        animation: none;
    }
}

/* Dark mode adjustments */
@media (prefers-color-scheme: dark) {
    .base-progress__track {
        background-color: var(--color-text-primary);
    }

    .base-progress__circle-bg {
        stroke: var(--color-text-secondary);
    }
}
</style>