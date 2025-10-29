<template>
    <Transition name="base-alert" @enter="onEnter" @leave="onLeave">
        <div v-if="visible" class="base-alert" :class="alertClasses" role="alert" :aria-live="ariaLive"
            :aria-atomic="true" @mouseenter="handleMouseEnter" @mouseleave="handleMouseLeave">
            <!-- Icon -->
            <div v-if="showIcon" class="base-alert__icon" :class="iconClasses">
                <slot name="icon" :variant="variant">
                    <Icon :name="iconName" class="base-alert__icon-element" />
                </slot>
            </div>

            <!-- Content -->
            <div class="base-alert__content">
                <!-- Title -->
                <div v-if="title" class="base-alert__title">
                    <slot name="title">{{ title }}</slot>
                </div>

                <!-- Message -->
                <div v-if="message" class="base-alert__message">
                    <slot name="message">{{ message }}</slot>
                </div>

                <!-- Default slot -->
                <div v-if="$slots.default" class="base-alert__body">
                    <slot />
                </div>
            </div>

            <!-- Actions -->
            <div v-if="actions && actions.length > 0" class="base-alert__actions">
                <button v-for="action in actions" :key="action.label" type="button" class="base-alert__action"
                    :class="getActionClasses(action)" @click="handleActionClick(action)" :disabled="action.disabled">
                    {{ action.label }}
                </button>
            </div>

            <!-- Close button -->
            <button v-if="closable" type="button" class="base-alert__close" :class="closeClasses" @click="handleClose"
                :aria-label="closeLabel">
                <slot name="close-icon">
                    <Icon name="heroicons:x-mark" class="base-alert__close-icon" />
                </slot>
            </button>
        </div>
    </Transition>
</template>

<script setup lang="ts">
interface AlertAction {
    label: string
    action: () => void
    variant?: 'default' | 'primary' | 'secondary'
    disabled?: boolean
}

interface BaseAlertProps {
    visible?: boolean
    variant?: 'success' | 'error' | 'warning' | 'info' | 'default'
    title?: string
    message?: string
    duration?: number
    autoDismiss?: boolean
    closable?: boolean
    showIcon?: boolean
    size?: 'sm' | 'md' | 'lg'
    actions?: AlertAction[]
    closeLabel?: string
    persistOnHover?: boolean
    border?: boolean
    rounded?: boolean
    shadow?: boolean
}

interface BaseAlertEmits {
    (e: 'update:visible', visible: boolean): void
    (e: 'close'): void
    (e: 'action', action: AlertAction): void
}

const props = withDefaults(defineProps<BaseAlertProps>(), {
    visible: false,
    variant: 'default',
    title: '',
    message: '',
    duration: 5000,
    autoDismiss: false,
    closable: true,
    showIcon: true,
    size: 'md',
    actions: () => [],
    closeLabel: 'Close',
    persistOnHover: false,
    border: true,
    rounded: true,
    shadow: true
})

const emit = defineEmits<BaseAlertEmits>()

const isPaused = ref(false)
const timeoutId = ref<NodeJS.Timeout>()

const alertClasses = computed(() => [
    'base-alert--' + props.variant,
    'base-alert--' + props.size,
    {
        'base-alert--with-icon': props.showIcon,
        'base-alert--with-actions': props.actions && props.actions.length > 0,
        'base-alert--closable': props.closable,
        'base-alert--border': props.border,
        'base-alert--rounded': props.rounded,
        'base-alert--shadow': props.shadow
    }
])

const iconClasses = computed(() => [
    'base-alert__icon--' + props.variant,
    'base-alert__icon--' + props.size
])

const closeClasses = computed(() => [
    'base-alert__close--' + props.size
])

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

const getActionClasses = (action: AlertAction) => [
    'base-alert__action--' + (action.variant || 'default'),
    'base-alert__action--' + props.size,
    {
        'base-alert__action--disabled': action.disabled
    }
]

const handleActionClick = (action: AlertAction) => {
    if (action.disabled) return

    emit('action', action)
    action.action()
}

const handleClose = () => {
    clearTimeout(timeoutId.value)
    emit('update:visible', false)
    emit('close')
}

const handleMouseEnter = () => {
    if (props.persistOnHover && props.autoDismiss) {
        isPaused.value = true
        clearTimeout(timeoutId.value)
    }
}

const handleMouseLeave = () => {
    if (props.persistOnHover && props.autoDismiss && isPaused.value) {
        isPaused.value = false
        startAutoDismiss()
    }
}

const startAutoDismiss = () => {
    if (!props.autoDismiss || props.duration <= 0) return

    clearTimeout(timeoutId.value)
    timeoutId.value = setTimeout(() => {
        if (!isPaused.value) {
            handleClose()
        }
    }, props.duration)
}

const onEnter = () => {
    if (props.visible) {
        startAutoDismiss()
    }
}

const onLeave = () => {
    clearTimeout(timeoutId.value)
}

// Watch for visibility changes
watch(() => props.visible, (newVisible) => {
    if (newVisible) {
        startAutoDismiss()
    } else {
        clearTimeout(timeoutId.value)
    }
})

// Watch for duration changes
watch(() => props.duration, () => {
    if (props.visible && props.autoDismiss) {
        startAutoDismiss()
    }
})

// Cleanup on unmount
onUnmounted(() => {
    clearTimeout(timeoutId.value)
})

defineExpose({
    close: handleClose
})
</script>

<style scoped>
/* =============================================
   BASE ALERT COMPONENT STYLES
   ============================================= */

.base-alert {
    position: relative;
    display: flex;
    align-items: flex-start;
    gap: var(--spacing-sm);
    width: 100%;
    font-family: var(--font-family-base);
    background-color: var(--color-bg-primary);
    color: var(--color-text-primary);
    border: 1px solid var(--color-border-primary);
}

.base-alert--border {
    border: 1px solid var(--color-border-primary);
}

.base-alert--rounded {
    border-radius: var(--border-radius-lg);
}

.base-alert--shadow {
    box-shadow: var(--shadow-sm);
}

.base-alert--with-icon {
    padding-left: 0;
}

.base-alert--closable {
    padding-right: 0;
}

/* Size variants */
.base-alert--sm {
    padding: var(--spacing-sm);
    font-size: var(--font-size-sm);
}

.base-alert--md {
    padding: var(--spacing-md);
    font-size: var(--font-size-base);
}

.base-alert--lg {
    padding: var(--spacing-lg);
    font-size: var(--font-size-lg);
}

/* Icon styling */
.base-alert__icon {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    border-radius: 50%;
}

.base-alert__icon--sm {
    width: 1.5rem;
    height: 1.5rem;
}

.base-alert__icon--md {
    width: 2rem;
    height: 2rem;
}

.base-alert__icon--lg {
    width: 2.5rem;
    height: 2.5rem;
}

.base-alert__icon-element {
    width: 1.25rem;
    height: 1.25rem;
}

/* Content styling */
.base-alert__content {
    flex: 1;
    min-width: 0;
}

.base-alert__title {
    font-weight: var(--font-weight-semibold);
    margin-bottom: var(--spacing-xs);
    line-height: var(--line-height-tight);
}

.base-alert__message {
    line-height: var(--line-height-relaxed);
    opacity: 0.9;
}

.base-alert__body {
    margin-top: var(--spacing-xs);
    line-height: var(--line-height-relaxed);
}

/* Actions styling */
.base-alert__actions {
    display: flex;
    gap: var(--spacing-xs);
    margin-top: var(--spacing-sm);
    flex-wrap: wrap;
}

.base-alert__action {
    padding: var(--spacing-xs) var(--spacing-sm);
    border-radius: var(--border-radius-md);
    font-size: var(--font-size-sm);
    font-weight: var(--font-weight-medium);
    cursor: pointer;
    transition: var(--transition-fast);
    border: 1px solid transparent;
    background: none;
}

.base-alert__action:focus {
    outline: 2px solid var(--color-cyan-custom);
    outline-offset: 2px;
}

.base-alert__action--default {
    color: var(--color-text-secondary);
    border-color: var(--color-border-secondary);
}

.base-alert__action--default:hover:not(:disabled) {
    background-color: var(--color-bg-secondary);
    border-color: var(--color-border-primary);
}

.base-alert__action--primary {
    color: var(--color-white);
    background-color: var(--color-cyan-custom);
    border-color: var(--color-cyan-custom);
}

.base-alert__action--primary:hover:not(:disabled) {
    background-color: var(--color-cyan-custom-hover);
    border-color: var(--color-cyan-custom-hover);
}

.base-alert__action--secondary {
    color: var(--color-cyan-custom);
    border-color: var(--color-cyan-custom);
}

.base-alert__action--secondary:hover:not(:disabled) {
    background-color: var(--color-cyan-custom-hover);
    color: var(--color-white);
}

.base-alert__action--disabled {
    opacity: 0.5;
    cursor: not-allowed;
}

/* Close button styling */
.base-alert__close {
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

.base-alert__close:hover {
    background-color: rgba(0, 0, 0, 0.1);
    color: var(--color-text-primary);
}

.base-alert__close:focus {
    outline: 2px solid var(--color-cyan-custom);
    outline-offset: 2px;
}

.base-alert__close--sm {
    width: 1.5rem;
    height: 1.5rem;
}

.base-alert__close--md {
    width: 2rem;
    height: 2rem;
}

.base-alert__close--lg {
    width: 2.5rem;
    height: 2.5rem;
}

.base-alert__close-icon {
    width: 1rem;
    height: 1rem;
}

/* =============================================
   VARIANT STYLES
   ============================================= */

/* Success variant */
.base-alert--success {
    background-color: var(--color-success-50);
    border-color: var(--color-success-200);
    color: var(--color-success-900);
}

.base-alert__icon--success {
    background-color: var(--color-success-100);
    color: var(--color-success-600);
}

/* Error variant */
.base-alert--error {
    background-color: var(--color-error-50);
    border-color: var(--color-error-200);
    color: var(--color-error-900);
}

.base-alert__icon--error {
    background-color: var(--color-error-100);
    color: var(--color-error-600);
}

/* Warning variant */
.base-alert--warning {
    background-color: var(--color-warning-50);
    border-color: var(--color-warning-200);
    color: var(--color-warning-900);
}

.base-alert__icon--warning {
    background-color: var(--color-warning-100);
    color: var(--color-warning-600);
}

/* Info variant */
.base-alert--info {
    background-color: var(--color-info-50);
    border-color: var(--color-info-200);
    color: var(--color-info-900);
}

.base-alert__icon--info {
    background-color: var(--color-info-100);
    color: var(--color-info-600);
}

/* Default variant */
.base-alert--default {
    background-color: var(--color-bg-primary);
    border-color: var(--color-border-primary);
    color: var(--color-text-primary);
}

.base-alert__icon--default {
    background-color: var(--color-bg-secondary);
    color: var(--color-text-secondary);
}

/* =============================================
   TRANSITIONS
   ============================================= */

.base-alert-enter-active,
.base-alert-leave-active {
    transition: all var(--transition-fast) ease-out;
}

.base-alert-enter-from {
    opacity: 0;
    transform: translateY(-8px) scale(0.95);
}

.base-alert-leave-to {
    opacity: 0;
    transform: translateY(-8px) scale(0.95);
}

/* =============================================
   THEME SPECIFIC STYLES
   ============================================= */

/* Green hacker theme special effects */
[data-theme="green-hacker"] .base-alert--default,
.green-hacker .base-alert--default {
    background-color: var(--color-hacker-black);
    border-color: var(--color-hacker-green-dark);
    color: var(--color-hacker-green-secondary);
    box-shadow: 0 0 20px rgba(0, 255, 0, 0.2);
}

[data-theme="green-hacker"] .base-alert__icon--default,
.green-hacker .base-alert__icon--default {
    background-color: var(--color-hacker-darker);
    color: var(--color-hacker-green-primary);
}

[data-theme="green-hacker"] .base-alert--success,
.green-hacker .base-alert--success {
    background-color: rgba(0, 255, 0, 0.1);
    border-color: var(--color-hacker-green-primary);
    color: var(--color-hacker-green-primary);
    box-shadow: 0 0 15px rgba(0, 255, 0, 0.3);
}

[data-theme="green-hacker"] .base-alert__icon--success,
.green-hacker .base-alert__icon--success {
    background-color: var(--color-hacker-green-primary);
    color: var(--color-hacker-black);
}

[data-theme="green-hacker"] .base-alert--error,
.green-hacker .base-alert--error {
    background-color: rgba(255, 0, 0, 0.1);
    border-color: var(--color-error-400);
    color: var(--color-error-300);
    box-shadow: 0 0 15px rgba(255, 0, 0, 0.3);
}

[data-theme="green-hacker"] .base-alert__action--primary,
.green-hacker .base-alert__action--primary {
    background-color: var(--color-hacker-green-primary);
    color: var(--color-hacker-black);
    border-color: var(--color-hacker-green-primary);
}

[data-theme="green-hacker"] .base-alert__action--secondary,
.green-hacker .base-alert__action--secondary {
    color: var(--color-hacker-green-primary);
    border-color: var(--color-hacker-green-primary);
}

[data-theme="green-hacker"] .base-alert__close,
.green-hacker .base-alert__close {
    color: var(--color-hacker-green-secondary);
}

[data-theme="green-hacker"] .base-alert__close:hover,
.green-hacker .base-alert__close:hover {
    background-color: rgba(0, 255, 0, 0.1);
    color: var(--color-hacker-green-primary);
}

/* =============================================
   RESPONSIVE DESIGN
   ============================================= */

@media (max-width: 768px) {
    .base-alert {
        flex-direction: column;
        gap: var(--spacing-sm);
    }

    .base-alert--with-icon {
        flex-direction: row;
        align-items: flex-start;
    }

    .base-alert__actions {
        flex-direction: column;
        width: 100%;
    }

    .base-alert__action {
        width: 100%;
        justify-content: center;
    }

    .base-alert__close {
        position: absolute;
        top: var(--spacing-sm);
        right: var(--spacing-sm);
    }

    .base-alert--closable {
        padding-right: var(--spacing-xl);
    }
}

@media (max-width: 480px) {

    .base-alert--lg,
    .base-alert--md {
        padding: var(--spacing-sm);
        font-size: var(--font-size-sm);
    }

    .base-alert__icon--lg,
    .base-alert__icon--md {
        width: 1.5rem;
        height: 1.5rem;
    }

    .base-alert__close--lg,
    .base-alert__close--md {
        width: 1.5rem;
        height: 1.5rem;
    }
}

/* =============================================
   ACCESSIBILITY
   ============================================= */

/* High contrast mode */
@media (prefers-contrast: high) {
    .base-alert {
        border-width: 2px;
    }

    .base-alert__action {
        border-width: 2px;
    }

    .base-alert__close {
        border: 1px solid var(--color-border-primary);
    }
}

/* Reduced motion */
@media (prefers-reduced-motion: reduce) {

    .base-alert-enter-active,
    .base-alert-leave-active {
        transition: none;
    }

    .base-alert-enter-from,
    .base-alert-leave-to {
        transform: none;
    }

    .base-alert__action,
    .base-alert__close {
        transition: none;
    }
}
</style>