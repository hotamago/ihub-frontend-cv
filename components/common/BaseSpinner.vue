<template>
    <div class="base-spinner" :class="spinnerClasses" :style="spinnerStyles" role="status" :aria-label="ariaLabel">
        <div v-if="type === 'spin'" class="base-spinner__spin">
            <div class="base-spinner__spin-circle" />
        </div>

        <div v-else-if="type === 'pulse'" class="base-spinner__pulse">
            <div class="base-spinner__pulse-circle" />
        </div>

        <div v-else-if="type === 'bounce'" class="base-spinner__bounce">
            <div class="base-spinner__bounce-dot" />
            <div class="base-spinner__bounce-dot" />
            <div class="base-spinner__bounce-dot" />
        </div>

        <div v-else-if="type === 'bars'" class="base-spinner__bars">
            <div class="base-spinner__bars-bar" />
            <div class="base-spinner__bars-bar" />
            <div class="base-spinner__bars-bar" />
            <div class="base-spinner__bars-bar" />
        </div>

        <div v-else-if="type === 'dots'" class="base-spinner__dots">
            <div class="base-spinner__dots-dot" />
            <div class="base-spinner__dots-dot" />
            <div class="base-spinner__dots-dot" />
        </div>

        <div v-else-if="type === 'ring'" class="base-spinner__ring">
            <div class="base-spinner__ring-circle" />
        </div>

        <div v-else-if="type === 'square'" class="base-spinner__square">
            <div class="base-spinner__square-box" />
        </div>

        <span v-if="showText" class="base-spinner__text">
            <slot>{{ text }}</slot>
        </span>

        <span class="base-spinner__sr-only">{{ srText }}</span>
    </div>
</template>

<script setup lang="ts">
interface BaseSpinnerProps {
    type?: 'spin' | 'pulse' | 'bounce' | 'bars' | 'dots' | 'ring' | 'square'
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
    color?: 'primary' | 'secondary' | 'success' | 'error' | 'warning' | 'info' | 'gray' | 'inherit'
    speed?: 'slow' | 'normal' | 'fast'
    text?: string
    showText?: boolean
    ariaLabel?: string
    srText?: string
    thickness?: 'thin' | 'normal' | 'thick'
    centered?: boolean
    inline?: boolean
}

const props = withDefaults(defineProps<BaseSpinnerProps>(), {
    type: 'spin',
    size: 'md',
    color: 'primary',
    speed: 'normal',
    text: 'Loading...',
    showText: false,
    ariaLabel: 'Loading',
    srText: 'Loading...',
    thickness: 'normal',
    centered: false,
    inline: false
})

const spinnerClasses = computed(() => [
    'base-spinner--' + props.type,
    'base-spinner--' + props.size,
    'base-spinner--' + props.color,
    'base-spinner--' + props.speed,
    'base-spinner--' + props.thickness,
    {
        'base-spinner--centered': props.centered,
        'base-spinner--inline': props.inline,
        'base-spinner--with-text': props.showText
    }
])

const spinnerStyles = computed(() => {
    const styles: Record<string, string> = {}

    // Add any dynamic styles here if needed

    return styles
})
</script>

<style scoped>
/* =============================================
   BASE SPINNER COMPONENT STYLES
   ============================================= */

.base-spinner {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    gap: var(--spacing-sm);
}

.base-spinner--inline {
    display: inline-flex;
    flex-direction: row;
    vertical-align: middle;
}

.base-spinner--centered {
    display: flex;
    width: 100%;
    height: 100%;
    min-height: 200px;
}

.base-spinner--with-text {
    gap: var(--spacing-md);
}

.base-spinner--with-text.base-spinner--inline {
    gap: var(--spacing-sm);
}

/* Size variants */
.base-spinner--xs {
    font-size: var(--font-size-xs);
}

.base-spinner--sm {
    font-size: var(--font-size-sm);
}

.base-spinner--md {
    font-size: var(--font-size-base);
}

.base-spinner--lg {
    font-size: var(--font-size-lg);
}

.base-spinner--xl {
    font-size: var(--font-size-xl);
}

/* Color variants */
.base-spinner--primary {
    color: var(--color-cyan-custom);
}

.base-spinner--secondary {
    color: var(--color-text-tertiary);
}

.base-spinner--success {
    color: var(--color-success-500);
}

.base-spinner--error {
    color: var(--color-error-500);
}

.base-spinner--warning {
    color: var(--color-warning-500);
}

.base-spinner--info {
    color: var(--color-info-500);
}

.base-spinner--gray {
    color: var(--color-border-tertiary);
}

.base-spinner--inherit {
    color: currentColor;
}

/* Speed variants */
.base-spinner--slow {
    animation-duration: 2s;
}

.base-spinner--normal {
    animation-duration: 1s;
}

.base-spinner--fast {
    animation-duration: 0.5s;
}

/* Text styling */
.base-spinner__text {
    color: var(--color-text-secondary);
    font-size: 0.875em;
    text-align: center;
    white-space: nowrap;
}

.base-spinner__sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
}

/* =============================================
   SPIN ANIMATION
   ============================================= */

.base-spinner__spin {
    display: inline-block;
    position: relative;
}

.base-spinner__spin-circle {
    display: inline-block;
    width: 2em;
    height: 2em;
    border-radius: 50%;
    border: 0.25em solid currentColor;
    border-top-color: transparent;
    animation: spin linear infinite;
}

.base-spinner--thin .base-spinner__spin-circle {
    border-width: 0.125em;
}

.base-spinner--thick .base-spinner__spin-circle {
    border-width: 0.375em;
}

@keyframes spin {
    0% {
        transform: rotate(0deg);
    }

    100% {
        transform: rotate(360deg);
    }
}

/* =============================================
   PULSE ANIMATION
   ============================================= */

.base-spinner__pulse {
    display: inline-block;
    position: relative;
}

.base-spinner__pulse-circle {
    display: inline-block;
    width: 2em;
    height: 2em;
    border-radius: 50%;
    background-color: currentColor;
    animation: pulse ease-in-out infinite;
}

@keyframes pulse {

    0%,
    100% {
        opacity: 1;
        transform: scale(1);
    }

    50% {
        opacity: 0.5;
        transform: scale(1.1);
    }
}

/* =============================================
   BOUNCE ANIMATION
   ============================================= */

.base-spinner__bounce {
    display: inline-flex;
    align-items: center;
    gap: 0.25em;
}

.base-spinner__bounce-dot {
    width: 0.5em;
    height: 0.5em;
    border-radius: 50%;
    background-color: currentColor;
    animation: bounce ease-in-out infinite;
}

.base-spinner__bounce-dot:nth-child(1) {
    animation-delay: -0.32s;
}

.base-spinner__bounce-dot:nth-child(2) {
    animation-delay: -0.16s;
}

.base-spinner__bounce-dot:nth-child(3) {
    animation-delay: 0s;
}

@keyframes bounce {

    0%,
    80%,
    100% {
        transform: scale(0.8);
        opacity: 0.5;
    }

    40% {
        transform: scale(1.2);
        opacity: 1;
    }
}

/* =============================================
   BARS ANIMATION
   ============================================= */

.base-spinner__bars {
    display: inline-flex;
    align-items: center;
    gap: 0.125em;
}

.base-spinner__bars-bar {
    width: 0.25em;
    height: 1.5em;
    background-color: currentColor;
    border-radius: 0.125em;
    animation: bars ease-in-out infinite;
}

.base-spinner__bars-bar:nth-child(1) {
    animation-delay: -0.4s;
}

.base-spinner__bars-bar:nth-child(2) {
    animation-delay: -0.3s;
}

.base-spinner__bars-bar:nth-child(3) {
    animation-delay: -0.2s;
}

.base-spinner__bars-bar:nth-child(4) {
    animation-delay: -0.1s;
}

@keyframes bars {

    0%,
    40%,
    100% {
        transform: scaleY(0.4);
        opacity: 0.5;
    }

    20% {
        transform: scaleY(1);
        opacity: 1;
    }
}

/* =============================================
   DOTS ANIMATION
   ============================================= */

.base-spinner__dots {
    display: inline-flex;
    align-items: center;
    gap: 0.25em;
}

.base-spinner__dots-dot {
    width: 0.5em;
    height: 0.5em;
    border-radius: 50%;
    background-color: currentColor;
    animation: dots ease-in-out infinite;
}

.base-spinner__dots-dot:nth-child(1) {
    animation-delay: -0.3s;
}

.base-spinner__dots-dot:nth-child(2) {
    animation-delay: -0.15s;
}

.base-spinner__dots-dot:nth-child(3) {
    animation-delay: 0s;
}

@keyframes dots {

    0%,
    80%,
    100% {
        transform: scale(0);
        opacity: 0.5;
    }

    40% {
        transform: scale(1);
        opacity: 1;
    }
}

/* =============================================
   RING ANIMATION
   ============================================= */

.base-spinner__ring {
    display: inline-block;
    position: relative;
}

.base-spinner__ring-circle {
    display: inline-block;
    width: 2em;
    height: 2em;
    border-radius: 50%;
    border: 0.25em solid transparent;
    border-top-color: currentColor;
    border-right-color: currentColor;
    animation: ring linear infinite;
}

.base-spinner--thin .base-spinner__ring-circle {
    border-width: 0.125em;
}

.base-spinner--thick .base-spinner__ring-circle {
    border-width: 0.375em;
}

@keyframes ring {
    0% {
        transform: rotate(0deg);
    }

    100% {
        transform: rotate(360deg);
    }
}

/* =============================================
   SQUARE ANIMATION
   ============================================= */

.base-spinner__square {
    display: inline-block;
    position: relative;
}

.base-spinner__square-box {
    display: inline-block;
    width: 1.5em;
    height: 1.5em;
    background-color: currentColor;
    border-radius: 0.125em;
    animation: square ease-in-out infinite;
}

@keyframes square {

    0%,
    100% {
        transform: perspective(120px) rotateX(0deg) rotateY(0deg);
    }

    50% {
        transform: perspective(120px) rotateX(-180.1deg) rotateY(0deg);
    }
}

/* =============================================
   THEME SPECIFIC STYLES
   ============================================= */

/* Green hacker theme special effects */
[data-theme="green-hacker"] .base-spinner--primary,
.green-hacker .base-spinner--primary {
    color: var(--color-hacker-green-primary);
}

[data-theme="green-hacker"] .base-spinner__spin-circle,
.green-hacker .base-spinner__spin-circle {
    box-shadow: 0 0 10px rgba(0, 255, 0, 0.3);
}

[data-theme="green-hacker"] .base-spinner__pulse-circle,
.green-hacker .base-spinner__pulse-circle {
    box-shadow: 0 0 15px rgba(0, 255, 0, 0.5);
}

[data-theme="green-hacker"] .base-spinner__bounce-dot,
.green-hacker .base-spinner__bounce-dot {
    box-shadow: 0 0 5px rgba(0, 255, 0, 0.4);
}

[data-theme="green-hacker"] .base-spinner__bars-bar,
.green-hacker .base-spinner__bars-bar {
    box-shadow: 0 0 3px rgba(0, 255, 0, 0.4);
}

[data-theme="green-hacker"] .base-spinner__dots-dot,
.green-hacker .base-spinner__dots-dot {
    box-shadow: 0 0 5px rgba(0, 255, 0, 0.4);
}

[data-theme="green-hacker"] .base-spinner__ring-circle,
.green-hacker .base-spinner__ring-circle {
    box-shadow: 0 0 10px rgba(0, 255, 0, 0.3);
}

[data-theme="green-hacker"] .base-spinner__square-box,
.green-hacker .base-spinner__square-box {
    box-shadow: 0 0 8px rgba(0, 255, 0, 0.4);
}

/* =============================================
   RESPONSIVE DESIGN
   ============================================= */

@media (max-width: 768px) {
    .base-spinner--xl {
        font-size: var(--font-size-lg);
    }

    .base-spinner--lg {
        font-size: var(--font-size-base);
    }
}

/* =============================================
   ACCESSIBILITY
   ============================================= */

/* Reduced motion support */
@media (prefers-reduced-motion: reduce) {

    .base-spinner__spin-circle,
    .base-spinner__pulse-circle,
    .base-spinner__bounce-dot,
    .base-spinner__bars-bar,
    .base-spinner__dots-dot,
    .base-spinner__ring-circle,
    .base-spinner__square-box {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
    }

    /* Show a static indicator for reduced motion */
    .base-spinner__spin-circle,
    .base-spinner__ring-circle {
        border-top-color: currentColor;
        border-right-color: currentColor;
        border-bottom-color: transparent;
        border-left-color: transparent;
    }
}

/* High contrast mode */
@media (prefers-contrast: high) {

    .base-spinner__spin-circle,
    .base-spinner__ring-circle {
        border-width: 0.375em;
    }

    .base-spinner__pulse-circle,
    .base-spinner__bounce-dot,
    .base-spinner__bars-bar,
    .base-spinner__dots-dot,
    .base-spinner__square-box {
        opacity: 1;
    }
}

/* Dark mode adjustments */
@media (prefers-color-scheme: dark) {
    .base-spinner--secondary {
        color: var(--color-border-tertiary);
    }

    .base-spinner--gray {
        color: var(--color-text-tertiary);
    }
}
</style>