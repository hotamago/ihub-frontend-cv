<template>
    <Teleport to="body">
        <Transition name="base-modal" @enter="onEnter" @leave="onLeave">
            <div v-if="modelValue" class="base-modal" :class="modalClasses" @click="handleBackdropClick">
                <div class="base-modal__overlay" :class="overlayClasses" />

                <div ref="contentRef" class="base-modal__content" :class="contentClasses" role="dialog"
                    :aria-modal="true" :aria-labelledby="title ? `${modalId}-title` : undefined"
                    :aria-describedby="$slots.body ? `${modalId}-body` : undefined" @click.stop>
                    <div v-if="showHeader" class="base-modal__header">
                        <slot name="header">
                            <h2 v-if="title" :id="`${modalId}-title`" class="base-modal__title">
                                {{ title }}
                            </h2>
                        </slot>

                        <button v-if="closable" type="button" class="base-modal__close"
                            :aria-label="closeLabel || 'Close modal'" @click="handleClose">
                            <Icon name="heroicons:x-mark" class="base-modal__close-icon" />
                        </button>
                    </div>

                    <div class="base-modal__body" :class="bodyClasses">
                        <slot name="body">
                            <slot />
                        </slot>
                    </div>

                    <div v-if="$slots.footer || showFooter" class="base-modal__footer">
                        <slot name="footer">
                            <div class="base-modal__actions">
                                <BaseButton v-if="cancelText" variant="secondary" @click="handleCancel">
                                    {{ cancelText }}
                                </BaseButton>
                                <BaseButton v-if="confirmText" variant="primary" :loading="loading"
                                    @click="handleConfirm">
                                    {{ confirmText }}
                                </BaseButton>
                            </div>
                        </slot>
                    </div>
                </div>
            </div>
        </Transition>
    </Teleport>
</template>

<script setup lang="ts">
interface BaseModalProps {
    modelValue?: boolean
    title?: string
    size?: 'sm' | 'md' | 'lg' | 'xl' | 'full'
    variant?: 'default' | 'centered' | 'drawer-right' | 'drawer-left'
    closable?: boolean
    closeOnBackdrop?: boolean
    closeOnEscape?: boolean
    showHeader?: boolean
    showFooter?: boolean
    cancelText?: string
    confirmText?: string
    loading?: boolean
    persistent?: boolean
    scrollable?: boolean
    closeLabel?: string
}

interface BaseModalEmits {
    (e: 'update:modelValue', value: boolean): void
    (e: 'close' | 'cancel' | 'confirm' | 'opened' | 'closed'): void
}

const props = withDefaults(defineProps<BaseModalProps>(), {
    modelValue: false,
    size: 'md',
    variant: 'default',
    closable: true,
    closeOnBackdrop: true,
    closeOnEscape: true,
    showHeader: true,
    showFooter: false,
    loading: false,
    persistent: false,
    scrollable: true
})

const emit = defineEmits<BaseModalEmits>()

const contentRef = ref<HTMLElement>()

const modalId = computed(() => {
    return `modal-${Math.random().toString(36).substr(2, 9)}`
})

const modalClasses = computed(() => [
    'base-modal--' + props.variant,
    {
        'base-modal--persistent': props.persistent,
        'base-modal--scrollable': props.scrollable
    }
])

const overlayClasses = computed(() => [
    'base-modal__overlay--' + props.variant
])

const contentClasses = computed(() => [
    'base-modal__content--' + props.size,
    'base-modal__content--' + props.variant
])

const bodyClasses = computed(() => ({
    'base-modal__body--scrollable': props.scrollable
}))

const handleBackdropClick = () => {
    if (props.closeOnBackdrop && !props.persistent) {
        handleClose()
    }
}

const handleClose = () => {
    emit('update:modelValue', false)
    emit('close')
}

const handleCancel = () => {
    emit('cancel')
    if (!props.persistent) {
        handleClose()
    }
}

const handleConfirm = () => {
    emit('confirm')
}

const handleKeydown = (event: KeyboardEvent) => {
    if (event.key === 'Escape' && props.closeOnEscape && !props.persistent) {
        handleClose()
    }
}

const onEnter = () => {
    emit('opened')
    document.body.style.overflow = 'hidden'

    // Focus first focusable element
    nextTick(() => {
        const focusableElements = contentRef.value?.querySelectorAll(
            'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        )
        const firstElement = focusableElements?.[0] as HTMLElement
        firstElement?.focus()
    })
}

const onLeave = () => {
    emit('closed')
    document.body.style.overflow = ''
}

// Handle escape key and focus trap
onMounted(() => {
    document.addEventListener('keydown', handleKeydown)

    onUnmounted(() => {
        document.removeEventListener('keydown', handleKeydown)
        document.body.style.overflow = ''
    })
})

// Watch for model value changes
watch(() => props.modelValue, (newValue) => {
    if (newValue) {
        onEnter()
    } else {
        onLeave()
    }
})
</script>

<style scoped>
/* =============================================
   BASE MODAL COMPONENT STYLES
   ============================================= */

.base-modal {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: var(--z-index-modal);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: var(--spacing-lg);
}

.base-modal--drawer-right,
.base-modal--drawer-left {
    align-items: stretch;
    justify-content: flex-end;
    padding: 0;
}

.base-modal--drawer-left {
    justify-content: flex-start;
}

.base-modal--scrollable {
    overflow-y: auto;
}

.base-modal__overlay {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.5);
    backdrop-filter: blur(4px);
    transition: all var(--transition-normal);
}

.base-modal__overlay--drawer-right,
.base-modal__overlay--drawer-left {
    backdrop-filter: blur(2px);
}

.base-modal__content {
    position: relative;
    background-color: var(--color-bg-primary);
    border-radius: var(--border-radius-lg);
    box-shadow: var(--shadow-2xl);
    display: flex;
    flex-direction: column;
    max-height: 90vh;
    max-width: 90vw;
    width: 100%;
    transition: all var(--transition-normal);
}

/* Content sizes */
.base-modal__content--sm {
    max-width: 28rem;
    /* 448px */
}

.base-modal__content--md {
    max-width: 32rem;
    /* 512px */
}

.base-modal__content--lg {
    max-width: 48rem;
    /* 768px */
}

.base-modal__content--xl {
    max-width: 64rem;
    /* 1024px */
}

.base-modal__content--full {
    max-width: 95vw;
    max-height: 95vh;
}

/* Drawer variants */
.base-modal__content--drawer-right,
.base-modal__content--drawer-left {
    max-width: 24rem;
    /* 384px */
    max-height: 100vh;
    height: 100%;
    border-radius: 0;
}

.base-modal__content--drawer-right {
    border-top-left-radius: var(--border-radius-lg);
    border-bottom-left-radius: var(--border-radius-lg);
}

.base-modal__content--drawer-left {
    border-top-right-radius: var(--border-radius-lg);
    border-bottom-right-radius: var(--border-radius-lg);
}

.base-modal__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: var(--spacing-xl) var(--spacing-xl) var(--spacing-lg);
    border-bottom: 1px solid var(--color-border-primary);
}

.base-modal__title {
    font-size: var(--font-size-xl);
    font-weight: var(--font-weight-semibold);
    color: var(--color-text-primary);
    margin: 0;
    line-height: var(--line-height-tight);
}

.base-modal__close {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 2rem;
    height: 2rem;
    border: none;
    background: none;
    border-radius: var(--border-radius-md);
    color: var(--color-text-tertiary);
    cursor: pointer;
    transition: var(--transition-fast);
    margin-left: var(--spacing-lg);
}

.base-modal__close:hover {
    background-color: var(--color-bg-secondary);
    color: var(--color-text-secondary);
}

.base-modal__close:focus {
    outline: 2px solid var(--color-cyan-custom);
    outline-offset: 2px;
}

.base-modal__close-icon {
    width: 1.25rem;
    height: 1.25rem;
}

.base-modal__body {
    flex: 1;
    padding: var(--spacing-xl);
    color: var(--color-text-primary);
    line-height: var(--line-height-relaxed);
}

.base-modal__body--scrollable {
    overflow-y: auto;
}

.base-modal__footer {
    padding: var(--spacing-lg) var(--spacing-xl) var(--spacing-xl);
    border-top: 1px solid var(--color-border-primary);
    background-color: var(--color-bg-secondary);
    border-bottom-left-radius: var(--border-radius-lg);
    border-bottom-right-radius: var(--border-radius-lg);
}

.base-modal__actions {
    display: flex;
    justify-content: flex-end;
    gap: var(--spacing-md);
}

/* Modal transitions */
.base-modal-enter-active,
.base-modal-leave-active {
    transition: all var(--transition-normal);
}

.base-modal-enter-from,
.base-modal-leave-to {
    opacity: 0;
}

.base-modal-enter-from .base-modal__overlay,
.base-modal-leave-to .base-modal__overlay {
    opacity: 0;
}

.base-modal-enter-from .base-modal__content,
.base-modal-leave-to .base-modal__content {
    opacity: 0;
    transform: scale(0.95) translateY(-1rem);
}

/* Drawer transitions */
.base-modal--drawer-right .base-modal-enter-from .base-modal__content,
.base-modal--drawer-right .base-modal-leave-to .base-modal__content {
    transform: translateX(100%);
}

.base-modal--drawer-left .base-modal-enter-from .base-modal__content,
.base-modal--drawer-left .base-modal-leave-to .base-modal__content {
    transform: translateX(-100%);
}

/* Green hacker theme special effects */
[data-theme="green-hacker"] .base-modal__content,
.green-hacker .base-modal__content {
    background-color: var(--color-hacker-black);
    border: 1px solid var(--color-hacker-green-dark);
    box-shadow: 0 0 30px rgba(0, 255, 0, 0.3);
}

[data-theme="green-hacker"] .base-modal__overlay,
.green-hacker .base-modal__overlay {
    background-color: rgba(0, 0, 0, 0.8);
}

[data-theme="green-hacker"] .base-modal__title,
.green-hacker .base-modal__title {
    color: var(--color-hacker-green-primary);
    text-shadow: 0 0 10px rgba(0, 255, 0, 0.3);
}

[data-theme="green-hacker"] .base-modal__header,
.green-hacker .base-modal__header {
    border-bottom-color: var(--color-hacker-green-dark);
}

[data-theme="green-hacker"] .base-modal__footer,
.green-hacker .base-modal__footer {
    background-color: var(--color-hacker-darker);
    border-top-color: var(--color-hacker-green-dark);
}

[data-theme="green-hacker"] .base-modal__close:hover,
.green-hacker .base-modal__close:hover {
    background-color: rgba(0, 255, 0, 0.1);
    color: var(--color-hacker-green-primary);
}

/* Responsive design */
@media (max-width: 768px) {
    .base-modal {
        padding: var(--spacing-md);
    }

    .base-modal__content {
        max-width: 100%;
        max-height: 100%;
        border-radius: var(--border-radius-md);
    }

    .base-modal__content--drawer-right,
    .base-modal__content--drawer-left {
        max-width: 85vw;
    }

    .base-modal__actions {
        flex-direction: column;
    }

    .base-modal__header {
        padding: var(--spacing-lg);
    }

    .base-modal__body {
        padding: var(--spacing-lg);
    }

    .base-modal__footer {
        padding: var(--spacing-lg);
    }
}

/* High contrast mode */
@media (prefers-contrast: high) {
    .base-modal__content {
        border: 2px solid var(--color-border-primary);
    }

    .base-modal__header,
    .base-modal__footer {
        border-width: 2px;
    }
}

/* Reduced motion */
@media (prefers-reduced-motion: reduce) {

    .base-modal-enter-active,
    .base-modal-leave-active,
    .base-modal__content,
    .base-modal__overlay,
    .base-modal__close {
        transition: none;
    }

    .base-modal-enter-from .base-modal__content,
    .base-modal-leave-to .base-modal__content {
        transform: none;
    }
}
</style>