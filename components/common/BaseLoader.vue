<template>
    <div class="base-loader" :class="loaderClasses" :aria-label="ariaLabel || 'Loading'" role="status">
        <div v-if="variant === 'spinner'" class="base-loader__spinner">
            <div class="base-loader__spinner-circle" />
        </div>

        <div v-else-if="variant === 'dots'" class="base-loader__dots">
            <div class="base-loader__dot" />
            <div class="base-loader__dot" />
            <div class="base-loader__dot" />
        </div>

        <div v-else-if="variant === 'pulse'" class="base-loader__pulse">
            <div class="base-loader__pulse-circle" />
        </div>

        <div v-else-if="variant === 'bars'" class="base-loader__bars">
            <div class="base-loader__bar" />
            <div class="base-loader__bar" />
            <div class="base-loader__bar" />
            <div class="base-loader__bar" />
            <div class="base-loader__bar" />
        </div>

        <div v-else-if="variant === 'ring'" class="base-loader__ring">
            <div class="base-loader__ring-circle" />
        </div>

        <p v-if="text" class="base-loader__text">{{ text }}</p>
    </div>
</template>

<script setup lang="ts">
interface BaseLoaderProps {
    variant?: 'spinner' | 'dots' | 'pulse' | 'bars' | 'ring'
    size?: 'sm' | 'md' | 'lg' | 'xl'
    color?: 'primary' | 'secondary' | 'success' | 'warning' | 'error'
    text?: string
    overlay?: boolean
    fullscreen?: boolean
    ariaLabel?: string
}

const props = withDefaults(defineProps<BaseLoaderProps>(), {
    variant: 'spinner',
    size: 'md',
    color: 'primary',
    overlay: false,
    fullscreen: false
})

const loaderClasses = computed(() => [
    'base-loader--' + props.variant,
    'base-loader--' + props.size,
    'base-loader--' + props.color,
    {
        'base-loader--overlay': props.overlay,
        'base-loader--fullscreen': props.fullscreen,
        'base-loader--with-text': !!props.text
    }
])
</script>

<style scoped>
/* =============================================
   BASE LOADER COMPONENT STYLES
   ============================================= */

.base-loader {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: var(--spacing-md);
}

/* Overlay and fullscreen variants */
.base-loader--overlay {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(255, 255, 255, 0.8);
    backdrop-filter: blur(2px);
    z-index: var(--z-index-modal);
}

.base-loader--fullscreen {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: var(--color-bg-primary);
    z-index: var(--z-index-modal);
}

/* Size variants */
.base-loader--sm {
    font-size: 0.875rem;
}

.base-loader--md {
    font-size: 1rem;
}

.base-loader--lg {
    font-size: 1.25rem;
}

.base-loader--xl {
    font-size: 1.5rem;
}

/* Color variants */
.base-loader--primary {
    color: var(--color-cyan-custom);
}

.base-loader--secondary {
    color: var(--color-text-secondary);
}

.base-loader--success {
    color: var(--color-success-500);
}

.base-loader--warning {
    color: var(--color-warning-500);
}

.base-loader--error {
    color: var(--color-error-500);
}

/* Spinner variant */
.base-loader__spinner {
    position: relative;
    width: 2em;
    height: 2em;
}

.base-loader__spinner-circle {
    width: 100%;
    height: 100%;
    border: 0.2em solid rgba(255, 255, 255, 0.2);
    border-top-color: currentColor;
    border-radius: 50%;
    animation: spinner-rotate 1s linear infinite;
}

@keyframes spinner-rotate {
    to {
        transform: rotate(360deg);
    }
}

/* Dots variant */
.base-loader__dots {
    display: flex;
    gap: 0.3em;
    align-items: center;
}

.base-loader__dot {
    width: 0.5em;
    height: 0.5em;
    background-color: currentColor;
    border-radius: 50%;
    animation: dots-bounce 1.4s ease-in-out infinite both;
}

.base-loader__dot:nth-child(1) {
    animation-delay: -0.32s;
}

.base-loader__dot:nth-child(2) {
    animation-delay: -0.16s;
}

@keyframes dots-bounce {

    0%,
    80%,
    100% {
        transform: scale(0);
    }

    40% {
        transform: scale(1);
    }
}

/* Pulse variant */
.base-loader__pulse {
    position: relative;
    width: 2em;
    height: 2em;
}

.base-loader__pulse-circle {
    width: 100%;
    height: 100%;
    background-color: currentColor;
    border-radius: 50%;
    animation: pulse-scale 1s ease-in-out infinite;
}

@keyframes pulse-scale {
    0% {
        transform: scale(0);
        opacity: 1;
    }

    100% {
        transform: scale(1);
        opacity: 0;
    }
}

/* Bars variant */
.base-loader__bars {
    display: flex;
    gap: 0.2em;
    align-items: end;
    height: 2em;
}

.base-loader__bar {
    width: 0.25em;
    background-color: currentColor;
    animation: bars-scale 1.2s ease-in-out infinite;
}

.base-loader__bar:nth-child(1) {
    animation-delay: -1.1s;
}

.base-loader__bar:nth-child(2) {
    animation-delay: -1s;
}

.base-loader__bar:nth-child(3) {
    animation-delay: -0.9s;
}

.base-loader__bar:nth-child(4) {
    animation-delay: -0.8s;
}

.base-loader__bar:nth-child(5) {
    animation-delay: -0.7s;
}

@keyframes bars-scale {

    0%,
    40%,
    100% {
        height: 0.4em;
        transform: scaleY(0.4);
    }

    20% {
        height: 2em;
        transform: scaleY(1);
    }
}

/* Ring variant */
.base-loader__ring {
    position: relative;
    width: 2em;
    height: 2em;
}

.base-loader__ring-circle {
    width: 100%;
    height: 100%;
    border: 0.2em solid transparent;
    border-top-color: currentColor;
    border-radius: 50%;
    animation: ring-rotate 2s linear infinite;
    position: relative;
}

.base-loader__ring-circle::before {
    content: '';
    position: absolute;
    top: -0.2em;
    left: -0.2em;
    right: -0.2em;
    bottom: -0.2em;
    border: 0.2em solid rgba(255, 255, 255, 0.2);
    border-radius: 50%;
}

@keyframes ring-rotate {
    0% {
        transform: rotate(0deg);
    }

    100% {
        transform: rotate(360deg);
    }
}

/* Loader text */
.base-loader__text {
    margin: 0;
    font-size: 0.875em;
    color: var(--color-text-secondary);
    text-align: center;
    line-height: var(--line-height-normal);
}

/* Green hacker theme special effects */
[data-theme="green-hacker"] .base-loader--primary,
.green-hacker .base-loader--primary {
    color: var(--color-hacker-green-primary);
}

[data-theme="green-hacker"] .base-loader__spinner-circle,
.green-hacker .base-loader__spinner-circle {
    border-color: rgba(0, 255, 0, 0.2);
    border-top-color: var(--color-hacker-green-primary);
    box-shadow: 0 0 10px rgba(0, 255, 0, 0.3);
}

[data-theme="green-hacker"] .base-loader__dot,
.green-hacker .base-loader__dot {
    background-color: var(--color-hacker-green-primary);
    box-shadow: 0 0 5px rgba(0, 255, 0, 0.5);
}

[data-theme="green-hacker"] .base-loader__pulse-circle,
.green-hacker .base-loader__pulse-circle {
    background-color: var(--color-hacker-green-primary);
    box-shadow: 0 0 20px rgba(0, 255, 0, 0.4);
}

[data-theme="green-hacker"] .base-loader__bar,
.green-hacker .base-loader__bar {
    background-color: var(--color-hacker-green-primary);
    box-shadow: 0 0 5px rgba(0, 255, 0, 0.5);
}

[data-theme="green-hacker"] .base-loader__ring-circle,
.green-hacker .base-loader__ring-circle {
    border-top-color: var(--color-hacker-green-primary);
    box-shadow: 0 0 15px rgba(0, 255, 0, 0.3);
}

[data-theme="green-hacker"] .base-loader__ring-circle::before,
.green-hacker .base-loader__ring-circle::before {
    border-color: rgba(0, 255, 0, 0.2);
}

[data-theme="green-hacker"] .base-loader__text,
.green-hacker .base-loader__text {
    color: var(--color-hacker-green-secondary);
    text-shadow: 0 0 5px rgba(0, 255, 0, 0.3);
}

[data-theme="green-hacker"] .base-loader--overlay,
.green-hacker .base-loader--overlay {
    background-color: rgba(0, 0, 0, 0.8);
}

[data-theme="green-hacker"] .base-loader--fullscreen,
.green-hacker .base-loader--fullscreen {
    background-color: var(--color-hacker-black);
}

/* Dark theme overlay adjustments */
[data-theme="dark"] .base-loader--overlay,
.dark .base-loader--overlay {
    background-color: rgba(0, 0, 0, 0.8);
}

/* Responsive design */
@media (max-width: 768px) {
    .base-loader__text {
        font-size: 0.75em;
    }
}

/* Reduced motion */
@media (prefers-reduced-motion: reduce) {

    .base-loader__spinner-circle,
    .base-loader__dot,
    .base-loader__pulse-circle,
    .base-loader__bar,
    .base-loader__ring-circle {
        animation: none;
    }

    .base-loader__spinner-circle {
        border-top-color: transparent;
        border-right-color: currentColor;
    }

    .base-loader__dot {
        opacity: 0.6;
    }

    .base-loader__pulse-circle {
        opacity: 0.6;
    }

    .base-loader__bar {
        height: 1em;
    }

    .base-loader__ring-circle {
        border-right-color: currentColor;
        border-top-color: transparent;
    }
}
</style>