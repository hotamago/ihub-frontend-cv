<template>
    <div class="base-collapse" :class="collapseClasses">
        <div v-if="showTrigger" class="base-collapse__trigger" @click="toggle">
            <slot name="trigger" :isOpen="isOpen" :toggle="toggle">
                <button type="button" class="base-collapse__button" :class="buttonClasses" :aria-expanded="isOpen"
                    :aria-controls="collapseId" :disabled="disabled">
                    <span class="base-collapse__button-text">
                        {{ title || (isOpen ? (closeText || 'Show Less') : (openText || 'Show More')) }}
                    </span>
                    <Icon v-if="showIcon" :name="icon" class="base-collapse__icon"
                        :class="{ 'base-collapse__icon--rotated': isOpen }" />
                </button>
            </slot>
        </div>

        <Transition :name="transitionName" @enter="onEnter" @after-enter="onAfterEnter" @leave="onLeave"
            @after-leave="onAfterLeave">
            <div v-if="isOpen || alwaysRender" v-show="isOpen" :id="collapseId" class="base-collapse__content"
                :class="contentClasses" :aria-hidden="!isOpen" ref="contentRef">
                <div class="base-collapse__inner" :class="innerClasses">
                    <slot :isOpen="isOpen" :toggle="toggle" />
                </div>
            </div>
        </Transition>
    </div>
</template>

<script setup lang="ts">
interface BaseCollapseProps {
    modelValue?: boolean
    title?: string
    openText?: string
    closeText?: string
    disabled?: boolean
    direction?: 'vertical' | 'horizontal'
    variant?: 'default' | 'bordered' | 'filled'
    size?: 'sm' | 'md' | 'lg'
    showTrigger?: boolean
    showIcon?: boolean
    icon?: string
    alwaysRender?: boolean
    maxHeight?: string
    maxWidth?: string
    duration?: number
    triggerPosition?: 'top' | 'bottom'
}

interface BaseCollapseEmits {
    (e: 'update:modelValue', value: boolean): void
    (e: 'open' | 'close' | 'toggle'): void
}

const props = withDefaults(defineProps<BaseCollapseProps>(), {
    modelValue: false,
    title: '',
    disabled: false,
    direction: 'vertical',
    variant: 'default',
    size: 'md',
    showTrigger: true,
    showIcon: true,
    icon: 'heroicons:chevron-down',
    alwaysRender: false,
    duration: 300,
    triggerPosition: 'top'
})

const emit = defineEmits<BaseCollapseEmits>()

const contentRef = ref<HTMLElement>()
const isAnimating = ref(false)

const isOpen = computed({
    get: () => props.modelValue,
    set: (value: boolean) => emit('update:modelValue', value)
})

const collapseId = computed(() => {
    return `collapse-${Math.random().toString(36).substr(2, 9)}`
})

const collapseClasses = computed(() => [
    'base-collapse--' + props.variant,
    'base-collapse--' + props.size,
    'base-collapse--' + props.direction,
    'base-collapse--trigger-' + props.triggerPosition,
    {
        'base-collapse--open': isOpen.value,
        'base-collapse--disabled': props.disabled,
        'base-collapse--animating': isAnimating.value
    }
])

const buttonClasses = computed(() => [
    'base-collapse__button--' + props.variant,
    'base-collapse__button--' + props.size,
    {
        'base-collapse__button--open': isOpen.value
    }
])

const contentClasses = computed(() => [
    'base-collapse__content--' + props.direction,
    'base-collapse__content--' + props.variant
])

const innerClasses = computed(() => [
    'base-collapse__inner--' + props.direction,
    'base-collapse__inner--' + props.size
])

const transitionName = computed(() => {
    return `base-collapse-${props.direction}`
})

const toggle = () => {
    if (props.disabled || isAnimating.value) return

    isOpen.value = !isOpen.value
    emit('toggle')

    if (isOpen.value) {
        emit('open')
    } else {
        emit('close')
    }
}

const open = () => {
    if (!isOpen.value) {
        toggle()
    }
}

const close = () => {
    if (isOpen.value) {
        toggle()
    }
}

const onEnter = (el: Element) => {
    const element = el as HTMLElement
    isAnimating.value = true

    if (props.direction === 'vertical') {
        element.style.height = '0'
        element.style.overflow = 'hidden'

        requestAnimationFrame(() => {
            element.style.height = (props.maxHeight || element.scrollHeight + 'px')
            element.style.transition = `height ${props.duration}ms ease-in-out`
        })
    } else {
        element.style.width = '0'
        element.style.overflow = 'hidden'

        requestAnimationFrame(() => {
            element.style.width = (props.maxWidth || element.scrollWidth + 'px')
            element.style.transition = `width ${props.duration}ms ease-in-out`
        })
    }
}

const onAfterEnter = (el: Element) => {
    const element = el as HTMLElement
    isAnimating.value = false

    if (props.direction === 'vertical') {
        element.style.height = ''
        element.style.overflow = ''
        element.style.transition = ''
    } else {
        element.style.width = ''
        element.style.overflow = ''
        element.style.transition = ''
    }
}

const onLeave = (el: Element) => {
    const element = el as HTMLElement
    isAnimating.value = true

    if (props.direction === 'vertical') {
        element.style.height = element.scrollHeight + 'px'
        element.style.overflow = 'hidden'

        requestAnimationFrame(() => {
            element.style.height = '0'
            element.style.transition = `height ${props.duration}ms ease-in-out`
        })
    } else {
        element.style.width = element.scrollWidth + 'px'
        element.style.overflow = 'hidden'

        requestAnimationFrame(() => {
            element.style.width = '0'
            element.style.transition = `width ${props.duration}ms ease-in-out`
        })
    }
}

const onAfterLeave = (el: Element) => {
    const element = el as HTMLElement
    isAnimating.value = false

    if (props.direction === 'vertical') {
        element.style.height = ''
        element.style.overflow = ''
        element.style.transition = ''
    } else {
        element.style.width = ''
        element.style.overflow = ''
        element.style.transition = ''
    }
}

defineExpose({
    toggle,
    open,
    close,
    isOpen,
    isAnimating
})
</script>

<style scoped>
/* =============================================
   BASE COLLAPSE COMPONENT STYLES
   ============================================= */

.base-collapse {
    display: block;
    width: 100%;
}

.base-collapse--trigger-bottom {
    display: flex;
    flex-direction: column-reverse;
}

.base-collapse--horizontal {
    display: flex;
    align-items: flex-start;
}

.base-collapse--horizontal.base-collapse--trigger-bottom {
    flex-direction: row-reverse;
}

.base-collapse__trigger {
    display: block;
}

.base-collapse__button {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    border: none;
    background: none;
    cursor: pointer;
    text-align: left;
    transition: var(--transition-fast);
    color: var(--color-text-primary);
    font-size: inherit;
    font-family: inherit;
}

.base-collapse__button:focus {
    outline: 2px solid var(--color-cyan-custom);
    outline-offset: 2px;
}

.base-collapse__button:disabled {
    opacity: 0.5;
    cursor: not-allowed;
}

/* Button variants */
.base-collapse__button--default {
    padding: var(--spacing-md);
    background-color: transparent;
}

.base-collapse__button--default:hover:not(:disabled) {
    background-color: var(--color-bg-secondary);
}

.base-collapse__button--bordered {
    padding: var(--spacing-md);
    border: 1px solid var(--color-border-primary);
    border-radius: var(--border-radius-md);
    background-color: var(--color-bg-primary);
}

.base-collapse__button--bordered:hover:not(:disabled) {
    border-color: var(--color-border-secondary);
    background-color: var(--color-bg-secondary);
}

.base-collapse__button--filled {
    padding: var(--spacing-md);
    border-radius: var(--border-radius-md);
    background-color: var(--color-bg-secondary);
}

.base-collapse__button--filled:hover:not(:disabled) {
    background-color: var(--color-bg-tertiary);
}

/* Button sizes */
.base-collapse__button--sm {
    padding: var(--spacing-sm) var(--spacing-md);
    font-size: var(--font-size-sm);
}

.base-collapse__button--md {
    padding: var(--spacing-md) var(--spacing-lg);
    font-size: var(--font-size-base);
}

.base-collapse__button--lg {
    padding: var(--spacing-lg) var(--spacing-xl);
    font-size: var(--font-size-lg);
}

.base-collapse__button-text {
    flex: 1;
    margin-right: var(--spacing-md);
    font-weight: var(--font-weight-medium);
}

.base-collapse__icon {
    width: 1.25rem;
    height: 1.25rem;
    color: var(--color-text-tertiary);
    transition: transform var(--transition-fast);
}

.base-collapse__icon--rotated {
    transform: rotate(180deg);
}

.base-collapse__content {
    overflow: hidden;
    position: relative;
    z-index: 1;
}

.base-collapse__content--vertical {
    width: 100%;
}

/* Ensure dropdowns inside collapsed content have proper z-index */
.base-collapse__content .base-dropdown {
    position: relative;
    z-index: 2;
}

/* When collapse is open, ensure proper stacking context */
.base-collapse--open .base-collapse__content {
    z-index: 10;
}

/* Ensure the entire collapse component creates a stacking context when open */
.base-collapse--open {
    position: relative;
    z-index: 5;
}

.base-collapse__content--horizontal {
    height: 100%;
    flex-shrink: 0;
}

/* Content variants */
.base-collapse__content--default {
    background-color: transparent;
}

.base-collapse__content--bordered {
    border: 1px solid var(--color-border-primary);
    border-top: none;
    background-color: var(--color-bg-primary);
}

.base-collapse--trigger-bottom .base-collapse__content--bordered {
    border-top: 1px solid var(--color-border-primary);
    border-bottom: none;
}

.base-collapse__content--filled {
    background-color: var(--color-bg-secondary);
}

.base-collapse__inner {
    color: var(--color-text-primary);
    line-height: var(--line-height-relaxed);
}

.base-collapse__inner--vertical {
    width: 100%;
}

.base-collapse__inner--horizontal {
    height: 100%;
    white-space: nowrap;
}

/* Inner padding sizes */
.base-collapse__inner--sm {
    padding: var(--spacing-md);
}

.base-collapse__inner--md {
    padding: var(--spacing-lg);
}

.base-collapse__inner--lg {
    padding: var(--spacing-xl);
}

/* Horizontal direction specific styles */
.base-collapse--horizontal .base-collapse__trigger {
    flex-shrink: 0;
}

.base-collapse--horizontal .base-collapse__button {
    width: auto;
    flex-direction: column;
    justify-content: center;
    min-height: 100px;
    writing-mode: vertical-lr;
    text-orientation: mixed;
}

.base-collapse--horizontal.base-collapse--trigger-bottom .base-collapse__button {
    writing-mode: vertical-rl;
}

/* Disabled state */
.base-collapse--disabled {
    opacity: 0.6;
    pointer-events: none;
}

/* Green hacker theme special effects */
[data-theme="green-hacker"] .base-collapse__button--bordered,
.green-hacker .base-collapse__button--bordered {
    border-color: var(--color-hacker-green-dark);
    background-color: var(--color-hacker-black);
}

[data-theme="green-hacker"] .base-collapse__button--bordered:hover:not(:disabled),
.green-hacker .base-collapse__button--bordered:hover:not(:disabled) {
    border-color: var(--color-hacker-green-secondary);
    background-color: rgba(0, 255, 0, 0.1);
}

[data-theme="green-hacker"] .base-collapse__button-text,
.green-hacker .base-collapse__button-text {
    color: var(--color-hacker-green-primary);
    text-shadow: 0 0 5px rgba(0, 255, 0, 0.3);
}

[data-theme="green-hacker"] .base-collapse__icon,
.green-hacker .base-collapse__icon {
    color: var(--color-hacker-green-secondary);
}

[data-theme="green-hacker"] .base-collapse__content--bordered,
.green-hacker .base-collapse__content--bordered {
    border-color: var(--color-hacker-green-dark);
    background-color: var(--color-hacker-darker);
}

[data-theme="green-hacker"] .base-collapse__content--filled,
.green-hacker .base-collapse__content--filled {
    background-color: rgba(0, 255, 0, 0.05);
}

/* Transitions */
.base-collapse-vertical-enter-active,
.base-collapse-vertical-leave-active {
    overflow: hidden;
}

.base-collapse-horizontal-enter-active,
.base-collapse-horizontal-leave-active {
    overflow: hidden;
}

/* Responsive design */
@media (max-width: 768px) {
    .base-collapse__button {
        min-height: 44px;
        /* Minimum touch target size */
    }

    .base-collapse--horizontal .base-collapse__button {
        writing-mode: horizontal-tb;
        text-orientation: inherit;
        min-height: 44px;
        width: 100%;
        flex-direction: row;
    }

    .base-collapse--horizontal {
        flex-direction: column;
    }

    .base-collapse--horizontal.base-collapse--trigger-bottom {
        flex-direction: column-reverse;
    }
}

/* High contrast mode */
@media (prefers-contrast: high) {
    .base-collapse__button--bordered {
        border-width: 2px;
    }

    .base-collapse__content--bordered {
        border-width: 2px;
    }
}

/* Reduced motion */
@media (prefers-reduced-motion: reduce) {

    .base-collapse__button,
    .base-collapse__icon {
        transition: none;
    }

    .base-collapse__icon--rotated {
        transform: none;
    }

    .base-collapse-vertical-enter-active,
    .base-collapse-vertical-leave-active,
    .base-collapse-horizontal-enter-active,
    .base-collapse-horizontal-leave-active {
        transition: none;
    }
}
</style>