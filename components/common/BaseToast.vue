<template>
    <Transition name="base-toast" @enter="onEnter" @leave="onLeave">
        <div v-if="visible" :class="toastClasses" :style="toastStyles" role="alert" :aria-live="ariaLive"
            :aria-atomic="true" @mouseenter="handleMouseEnter" @mouseleave="handleMouseLeave">
            <!-- Progress bar -->
            <div v-if="showProgress && autoDismiss" class="base-toast__progress" :class="progressClasses">
                <div class="base-toast__progress-bar" :style="progressStyle" />
            </div>

            <!-- Icon -->
            <div v-if="showIcon" class="base-toast__icon" :class="iconClasses">
                <slot name="icon" :variant="variant">
                    <Icon :name="iconName" class="base-toast__icon-element" />
                </slot>
            </div>

            <!-- Content -->
            <div class="base-toast__content">
                <div v-if="title" class="base-toast__title">
                    <slot name="title">{{ title }}</slot>
                </div>
                <div v-if="message" class="base-toast__message">
                    <slot name="message">{{ message }}</slot>
                </div>
                <div v-if="$slots.default" class="base-toast__body">
                    <slot />
                </div>
            </div>

            <!-- Actions -->
            <div v-if="actions && actions.length > 0" class="base-toast__actions">
                <button v-for="action in actions" :key="action.label" type="button" class="base-toast__action"
                    :class="getActionClasses(action)" @click="handleActionClick(action)" :disabled="action.disabled">
                    {{ action.label }}
                </button>
            </div>

            <!-- Close button -->
            <button v-if="closable" type="button" class="base-toast__close" :class="closeClasses" @click="handleClose"
                :aria-label="closeLabel">
                <slot name="close-icon">
                    <Icon name="heroicons:x-mark" class="base-toast__close-icon" />
                </slot>
            </button>
        </div>
    </Transition>
</template>

<script setup lang="ts">
interface ToastAction {
    label: string
    action: () => void
    variant?: 'default' | 'primary' | 'secondary'
    disabled?: boolean
}

interface BaseToastProps {
    visible?: boolean
    variant?: 'default' | 'success' | 'error' | 'warning' | 'info'
    title?: string
    message?: string
    duration?: number
    autoDismiss?: boolean
    closable?: boolean
    showIcon?: boolean
    showProgress?: boolean
    position?: 'top-left' | 'top-center' | 'top-right' | 'bottom-left' | 'bottom-center' | 'bottom-right'
    size?: 'sm' | 'md' | 'lg'
    actions?: ToastAction[]
    closeLabel?: string
    persistOnHover?: boolean
    zIndex?: number
}

interface BaseToastEmits {
    (e: 'update:visible', visible: boolean): void
    (e: 'close'): void
    (e: 'action', action: ToastAction): void
}

const props = withDefaults(defineProps<BaseToastProps>(), {
    visible: false,
    variant: 'default',
    duration: 5000,
    autoDismiss: true,
    closable: true,
    showIcon: true,
    showProgress: true,
    position: 'top-right',
    size: 'md',
    actions: () => [],
    closeLabel: 'Close',
    persistOnHover: false,
    zIndex: 1000
})

const emit = defineEmits<BaseToastEmits>()

const progressWidth = ref(100)
const isPaused = ref(false)
const startTime = ref<number>(0)
const remainingTime = ref<number>(0)
const animationId = ref<number>()

const toastClasses = computed(() => [
    'base-toast',
    'base-toast--' + props.variant,
    'base-toast--' + props.size,
    'base-toast--' + props.position,
    {
        'base-toast--with-progress': props.showProgress && props.autoDismiss,
        'base-toast--with-icon': props.showIcon,
        'base-toast--with-actions': props.actions && props.actions.length > 0,
        'base-toast--closable': props.closable
    }
])

const toastStyles = computed(() => ({
    zIndex: props.zIndex
}))

const progressClasses = computed(() => [
    'base-toast__progress--' + props.variant
])

const iconClasses = computed(() => [
    'base-toast__icon--' + props.variant,
    'base-toast__icon--' + props.size
])

const closeClasses = computed(() => [
    'base-toast__close--' + props.size
])

const progressStyle = computed(() => ({
    width: progressWidth.value + '%',
    transition: isPaused.value ? 'none' : `width ${remainingTime.value}ms linear`
}))

const ariaLive = computed(() => {
    return props.variant === 'error' ? 'assertive' : 'polite'
})

const iconName = computed(() => {
    const icons = {
        success: 'heroicons:check-circle',
        error: 'heroicons:exclamation-circle',
        warning: 'heroicons:exclamation-triangle',
        info: 'heroicons:information-circle',
        default: 'heroicons:bell'
    }
    return icons[props.variant] || icons.default
})

const getActionClasses = (action: ToastAction) => [
    'base-toast__action--' + (action.variant || 'default'),
    'base-toast__action--' + props.size,
    {
        'base-toast__action--disabled': action.disabled
    }
]

const handleActionClick = (action: ToastAction) => {
    if (action.disabled) return

    emit('action', action)
    action.action()
}

const handleClose = () => {
    emit('update:visible', false)
    emit('close')
}

const handleMouseEnter = () => {
    if (props.persistOnHover && props.autoDismiss) {
        pauseProgress()
    }
}

const handleMouseLeave = () => {
    if (props.persistOnHover && props.autoDismiss) {
        resumeProgress()
    }
}

const startProgress = () => {
    if (!props.autoDismiss || props.duration <= 0) return

    startTime.value = Date.now()
    remainingTime.value = props.duration
    progressWidth.value = 100

    const animate = () => {
        if (isPaused.value) return

        const elapsed = Date.now() - startTime.value
        const remaining = Math.max(0, props.duration - elapsed)
        const progress = (remaining / props.duration) * 100

        progressWidth.value = progress
        remainingTime.value = remaining

        if (remaining <= 0) {
            handleClose()
        } else {
            animationId.value = requestAnimationFrame(animate)
        }
    }

    animationId.value = requestAnimationFrame(animate)
}

const pauseProgress = () => {
    isPaused.value = true
    if (animationId.value) {
        cancelAnimationFrame(animationId.value)
    }
}

const resumeProgress = () => {
    if (!isPaused.value) return

    isPaused.value = false
    startTime.value = Date.now() - (props.duration - remainingTime.value)

    const animate = () => {
        if (isPaused.value) return

        const elapsed = Date.now() - startTime.value
        const remaining = Math.max(0, props.duration - elapsed)
        const progress = (remaining / props.duration) * 100

        progressWidth.value = progress
        remainingTime.value = remaining

        if (remaining <= 0) {
            handleClose()
        } else {
            animationId.value = requestAnimationFrame(animate)
        }
    }

    animationId.value = requestAnimationFrame(animate)
}

const resetProgress = () => {
    progressWidth.value = 100
    remainingTime.value = props.duration
    isPaused.value = false
    if (animationId.value) {
        cancelAnimationFrame(animationId.value)
    }
}

const onEnter = () => {
    if (props.visible) {
        startProgress()
    }
}

const onLeave = () => {
    resetProgress()
}

// Watch for visibility changes
watch(() => props.visible, (newVisible) => {
    if (newVisible) {
        startProgress()
    } else {
        resetProgress()
    }
})

// Watch for duration changes
watch(() => props.duration, () => {
    if (props.visible) {
        resetProgress()
        startProgress()
    }
})

// Cleanup on unmount
onUnmounted(() => {
    if (animationId.value) {
        cancelAnimationFrame(animationId.value)
    }
})

defineExpose({
    pauseProgress,
    resumeProgress,
    resetProgress
})
</script>

<style scoped>
/* =============================================
   BASE TOAST COMPONENT STYLES
   ============================================= */

.base-toast {
    position: fixed;
    display: flex;
    align-items: flex-start;
    gap: var(--spacing-sm);
    min-width: 320px;
    max-width: 500px;
    border-radius: var(--border-radius-lg);
    box-shadow: var(--shadow-xl);
    overflow: hidden;
    backdrop-filter: blur(8px);
    border: 1px solid var(--color-border-primary);
    background-color: var(--color-bg-primary);
    color: var(--color-text-primary);
}

/* Position variants */
.base-toast--top-left {
    top: var(--spacing-lg);
    left: var(--spacing-lg);
}

.base-toast--top-center {
    top: var(--spacing-lg);
    left: 50%;
    transform: translateX(-50%);
}

.base-toast--top-right {
    top: var(--spacing-lg);
    right: var(--spacing-lg);
}

.base-toast--bottom-left {
    bottom: var(--spacing-lg);
    left: var(--spacing-lg);
}

.base-toast--bottom-center {
    bottom: var(--spacing-lg);
    left: 50%;
    transform: translateX(-50%);
}

.base-toast--bottom-right {
    bottom: var(--spacing-lg);
    right: var(--spacing-lg);
}

/* Size variants */
.base-toast--sm {
    min-width: 280px;
    max-width: 400px;
    padding: var(--spacing-sm);
    font-size: var(--font-size-sm);
}

.base-toast--md {
    min-width: 320px;
    max-width: 500px;
    padding: var(--spacing-md);
    font-size: var(--font-size-base);
}

.base-toast--lg {
    min-width: 380px;
    max-width: 600px;
    padding: var(--spacing-lg);
    font-size: var(--font-size-lg);
}

/* Variant styles */
.base-toast--success {
    border-color: var(--color-success-200);
    background-color: var(--color-success-50);
    color: var(--color-success-900);
}

.base-toast--error {
    border-color: var(--color-error-200);
    background-color: var(--color-error-50);
    color: var(--color-error-900);
}

.base-toast--warning {
    border-color: var(--color-warning-200);
    background-color: var(--color-warning-50);
    color: var(--color-warning-900);
}

.base-toast--info {
    border-color: var(--color-info-200);
    background-color: var(--color-info-50);
    color: var(--color-info-900);
}

.base-toast--default {
    border-color: var(--color-border-primary);
    background-color: var(--color-bg-primary);
    color: var(--color-text-primary);
}

.base-toast__progress {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 4px;
    background-color: rgba(255, 255, 255, 0.2);
    overflow: hidden;
}

.base-toast__progress-bar {
    height: 100%;
    background-color: currentColor;
    opacity: 0.8;
    transition: width 100ms linear;
}

.base-toast__progress--success .base-toast__progress-bar {
    background-color: var(--color-success-500);
}

.base-toast__progress--error .base-toast__progress-bar {
    background-color: var(--color-error-500);
}

.base-toast__progress--warning .base-toast__progress-bar {
    background-color: var(--color-warning-500);
}

.base-toast__progress--info .base-toast__progress-bar {
    background-color: var(--color-info-500);
}

.base-toast__progress--default .base-toast__progress-bar {
    background-color: var(--color-text-tertiary);
}

.base-toast__icon {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    border-radius: 50%;
}

.base-toast__icon--sm {
    width: 1.5rem;
    height: 1.5rem;
}

.base-toast__icon--md {
    width: 2rem;
    height: 2rem;
}

.base-toast__icon--lg {
    width: 2.5rem;
    height: 2.5rem;
}

.base-toast__icon-element {
    width: 1.25rem;
    height: 1.25rem;
}

.base-toast__icon--success {
    background-color: var(--color-success-100);
    color: var(--color-success-600);
}

.base-toast__icon--error {
    background-color: var(--color-error-100);
    color: var(--color-error-600);
}

.base-toast__icon--warning {
    background-color: var(--color-warning-100);
    color: var(--color-warning-600);
}

.base-toast__icon--info {
    background-color: var(--color-info-100);
    color: var(--color-info-600);
}

.base-toast__icon--default {
    background-color: var(--color-bg-secondary);
    color: var(--color-text-secondary);
}

.base-toast__content {
    flex: 1;
    min-width: 0;
}

.base-toast__title {
    font-weight: var(--font-weight-semibold);
    margin-bottom: var(--spacing-xs);
    line-height: var(--line-height-tight);
}

.base-toast__message {
    line-height: var(--line-height-relaxed);
    opacity: 0.9;
}

.base-toast__body {
    margin-top: var(--spacing-xs);
    line-height: var(--line-height-relaxed);
}

.base-toast__actions {
    display: flex;
    gap: var(--spacing-xs);
    margin-top: var(--spacing-sm);
    flex-wrap: wrap;
}

.base-toast__action {
    padding: var(--spacing-xs) var(--spacing-sm);
    border-radius: var(--border-radius-md);
    font-size: var(--font-size-sm);
    font-weight: var(--font-weight-medium);
    cursor: pointer;
    transition: var(--transition-fast);
    border: 1px solid transparent;
    background: none;
}

.base-toast__action:focus {
    outline: 2px solid var(--color-cyan-custom);
    outline-offset: 2px;
}

.base-toast__action--default {
    color: var(--color-text-secondary);
    border-color: var(--color-border-secondary);
}

.base-toast__action--default:hover:not(:disabled) {
    background-color: var(--color-bg-secondary);
    border-color: var(--color-border-primary);
}

.base-toast__action--primary {
    color: var(--color-white);
    background-color: var(--color-cyan-custom);
    border-color: var(--color-cyan-custom);
}

.base-toast__action--primary:hover:not(:disabled) {
    background-color: var(--color-cyan-custom-hover);
    border-color: var(--color-cyan-custom-hover);
}

.base-toast__action--secondary {
    color: var(--color-cyan-custom);
    border-color: var(--color-cyan-custom);
}

.base-toast__action--secondary:hover:not(:disabled) {
    background-color: var(--color-cyan-custom-hover);
    color: var(--color-white);
}

.base-toast__action--disabled {
    opacity: 0.5;
    cursor: not-allowed;
}

.base-toast__close {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    border: none;
    background: none;
    cursor: pointer;
    border-radius: var(--border-radius-sm);
    transition: var(--transition-fast);
    color: var(--color-text-tertiary);
}

.base-toast__close:hover {
    background-color: rgba(0, 0, 0, 0.1);
    color: var(--color-text-primary);
}

.base-toast__close:focus {
    outline: 2px solid var(--color-cyan-custom);
    outline-offset: 2px;
}

.base-toast__close--sm {
    width: 1.5rem;
    height: 1.5rem;
}

.base-toast__close--md {
    width: 2rem;
    height: 2rem;
}

.base-toast__close--lg {
    width: 2.5rem;
    height: 2.5rem;
}

.base-toast__close-icon {
    width: 1rem;
    height: 1rem;
}

/* Progress bar adjustments */
.base-toast--with-progress {
    padding-top: calc(var(--spacing-md) + 4px);
}

.base-toast--with-progress.base-toast--sm {
    padding-top: calc(var(--spacing-sm) + 4px);
}

.base-toast--with-progress.base-toast--lg {
    padding-top: calc(var(--spacing-lg) + 4px);
}

/* Transitions */
.base-toast-enter-active,
.base-toast-leave-active {
    transition: all var(--transition-fast) ease-out;
}

.base-toast-enter-from {
    opacity: 0;
    transform: translateY(-100%) scale(0.95);
}

.base-toast-leave-to {
    opacity: 0;
    transform: translateY(-100%) scale(0.95);
}

/* Bottom position transitions */
.base-toast--bottom-left.base-toast-enter-from,
.base-toast--bottom-center.base-toast-enter-from,
.base-toast--bottom-right.base-toast-enter-from {
    transform: translateY(100%) scale(0.95);
}

.base-toast--bottom-left.base-toast-leave-to,
.base-toast--bottom-center.base-toast-leave-to,
.base-toast--bottom-right.base-toast-leave-to {
    transform: translateY(100%) scale(0.95);
}

/* Center position transitions */
.base-toast--top-center.base-toast-enter-from,
.base-toast--bottom-center.base-toast-enter-from {
    transform: translateX(-50%) translateY(-100%) scale(0.95);
}

.base-toast--top-center.base-toast-leave-to,
.base-toast--bottom-center.base-toast-leave-to {
    transform: translateX(-50%) translateY(-100%) scale(0.95);
}

.base-toast--bottom-center.base-toast-enter-from {
    transform: translateX(-50%) translateY(100%) scale(0.95);
}

.base-toast--bottom-center.base-toast-leave-to {
    transform: translateX(-50%) translateY(100%) scale(0.95);
}

/* Green hacker theme special effects */
[data-theme="green-hacker"] .base-toast--default,
.green-hacker .base-toast--default {
    background-color: var(--color-hacker-black);
    border-color: var(--color-hacker-green-dark);
    color: var(--color-hacker-green-secondary);
    box-shadow: 0 0 30px rgba(0, 255, 0, 0.3);
}

[data-theme="green-hacker"] .base-toast__icon--default,
.green-hacker .base-toast__icon--default {
    background-color: var(--color-hacker-darker);
    color: var(--color-hacker-green-primary);
}

[data-theme="green-hacker"] .base-toast__progress--default .base-toast__progress-bar,
.green-hacker .base-toast__progress--default .base-toast__progress-bar {
    background-color: var(--color-hacker-green-primary);
}

[data-theme="green-hacker"] .base-toast__action--primary,
.green-hacker .base-toast__action--primary {
    background-color: var(--color-hacker-green-primary);
    color: var(--color-hacker-black);
}

[data-theme="green-hacker"] .base-toast__action--secondary,
.green-hacker .base-toast__action--secondary {
    color: var(--color-hacker-green-primary);
    border-color: var(--color-hacker-green-primary);
}

/* Responsive design */
@media (max-width: 768px) {
    .base-toast {
        min-width: 280px;
        max-width: calc(100vw - 2rem);
        margin: 0 var(--spacing-md);
    }

    .base-toast--top-left,
    .base-toast--top-center,
    .base-toast--top-right {
        top: var(--spacing-md);
        left: var(--spacing-md);
        right: var(--spacing-md);
        transform: none;
    }

    .base-toast--bottom-left,
    .base-toast--bottom-center,
    .base-toast--bottom-right {
        bottom: var(--spacing-md);
        left: var(--spacing-md);
        right: var(--spacing-md);
        transform: none;
    }

    .base-toast__actions {
        flex-direction: column;
    }

    .base-toast__action {
        width: 100%;
        justify-content: center;
    }
}

/* High contrast mode */
@media (prefers-contrast: high) {
    .base-toast {
        border-width: 2px;
    }

    .base-toast__action {
        border-width: 2px;
    }
}

/* Reduced motion */
@media (prefers-reduced-motion: reduce) {

    .base-toast-enter-active,
    .base-toast-leave-active {
        transition: none;
    }

    .base-toast-enter-from,
    .base-toast-leave-to {
        transform: none;
    }

    .base-toast__progress-bar {
        transition: none;
    }
}
</style>