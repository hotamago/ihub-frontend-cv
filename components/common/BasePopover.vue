<template>
    <div ref="triggerRef" class="base-popover" :class="popoverClasses">
        <div ref="triggerElementRef" class="base-popover__trigger" @click="handleTriggerClick"
            @mouseenter="handleTriggerMouseEnter" @mouseleave="handleTriggerMouseLeave" @focus="handleTriggerFocus"
            @blur="handleTriggerBlur" @keydown="handleTriggerKeydown" :tabindex="triggerTabindex"
            :aria-describedby="isOpen ? popoverId : undefined"
            :aria-expanded="trigger === 'click' ? isOpen : undefined">
            <slot name="trigger" :isOpen="isOpen" :toggle="toggle" />
        </div>

        <Teleport to="body">
            <Transition name="base-popover" @enter="onEnter" @leave="onLeave">
                <div v-if="isOpen" ref="popoverRef" :id="popoverId" class="base-popover__content"
                    :class="contentClasses" :style="contentStyles" role="tooltip" :aria-hidden="!isOpen"
                    @mouseenter="handleContentMouseEnter" @mouseleave="handleContentMouseLeave">
                    <div v-if="showArrow" class="base-popover__arrow" :class="arrowClasses" :style="arrowStyles" />
                    <div class="base-popover__inner" :class="innerClasses">
                        <slot :isOpen="isOpen" :close="close" />
                    </div>
                </div>
            </Transition>
        </Teleport>
    </div>
</template>

<script setup lang="ts">
interface BasePopoverProps {
    modelValue?: boolean
    trigger?: 'hover' | 'click' | 'focus' | 'manual'
    placement?: 'top' | 'bottom' | 'left' | 'right' | 'top-start' | 'top-end' | 'bottom-start' | 'bottom-end' | 'left-start' | 'left-end' | 'right-start' | 'right-end'
    offset?: number
    delay?: number
    hideDelay?: number
    disabled?: boolean
    showArrow?: boolean
    variant?: 'default' | 'dark' | 'light' | 'error' | 'success' | 'warning'
    size?: 'sm' | 'md' | 'lg'
    zIndex?: number
    boundary?: 'viewport' | 'scrollParent'
    interactive?: boolean
}

interface BasePopoverEmits {
    (e: 'update:modelValue', value: boolean): void
    (e: 'open' | 'close' | 'toggle'): void
}

const props = withDefaults(defineProps<BasePopoverProps>(), {
    modelValue: false,
    trigger: 'hover',
    placement: 'top',
    offset: 8,
    delay: 0,
    hideDelay: 0,
    disabled: false,
    showArrow: true,
    variant: 'default',
    size: 'md',
    zIndex: 1000,
    boundary: 'viewport',
    interactive: false
})

const emit = defineEmits<BasePopoverEmits>()

const triggerRef = ref<HTMLElement>()
const triggerElementRef = ref<HTMLElement>()
const popoverRef = ref<HTMLElement>()

const isOpen = ref(false)
const currentPlacement = ref(props.placement)
const position = ref({ x: 0, y: 0 })
const arrowPosition = ref({ x: 0, y: 0 })

const showTimeout = ref<NodeJS.Timeout>()
const hideTimeout = ref<NodeJS.Timeout>()

const popoverId = computed(() => {
    return `popover-${Math.random().toString(36).substr(2, 9)}`
})

const popoverClasses = computed(() => [
    'base-popover--' + props.trigger,
    {
        'base-popover--disabled': props.disabled,
        'base-popover--open': isOpen.value
    }
])

const contentClasses = computed(() => [
    'base-popover__content--' + props.variant,
    'base-popover__content--' + props.size,
    'base-popover__content--' + currentPlacement.value,
    {
        'base-popover__content--interactive': props.interactive
    }
])

const innerClasses = computed(() => [
    'base-popover__inner--' + props.size
])

const arrowClasses = computed(() => [
    'base-popover__arrow--' + currentPlacement.value.split('-')[0],
    'base-popover__arrow--' + props.variant
])

const contentStyles = computed(() => ({
    transform: `translate3d(${position.value.x}px, ${position.value.y}px, 0)`,
    zIndex: props.zIndex
}))

const arrowStyles = computed(() => ({
    transform: `translate3d(${arrowPosition.value.x}px, ${arrowPosition.value.y}px, 0)`
}))

const triggerTabindex = computed(() => {
    return props.trigger === 'click' ? 0 : undefined
})

const show = () => {
    if (props.disabled || isOpen.value) return

    clearTimeout(hideTimeout.value)

    if (props.delay > 0) {
        showTimeout.value = setTimeout(() => {
            isOpen.value = true
            emit('update:modelValue', true)
            emit('open')
            nextTick(() => {
                updatePosition()
            })
        }, props.delay)
    } else {
        isOpen.value = true
        emit('update:modelValue', true)
        emit('open')
        nextTick(() => {
            updatePosition()
        })
    }
}

const hide = () => {
    if (!isOpen.value) return

    clearTimeout(showTimeout.value)

    if (props.hideDelay > 0) {
        hideTimeout.value = setTimeout(() => {
            isOpen.value = false
            emit('update:modelValue', false)
            emit('close')
        }, props.hideDelay)
    } else {
        isOpen.value = false
        emit('update:modelValue', false)
        emit('close')
    }
}

const toggle = () => {
    if (isOpen.value) {
        hide()
    } else {
        show()
    }
    emit('toggle')
}

const close = () => {
    hide()
}

const handleTriggerClick = () => {
    if (props.trigger === 'click') {
        toggle()
    }
}

const handleTriggerMouseEnter = () => {
    if (props.trigger === 'hover') {
        show()
    }
}

const handleTriggerMouseLeave = () => {
    if (props.trigger === 'hover' && !props.interactive) {
        hide()
    }
}

const handleTriggerFocus = () => {
    if (props.trigger === 'focus') {
        show()
    }
}

const handleTriggerBlur = () => {
    if (props.trigger === 'focus') {
        hide()
    }
}

const handleTriggerKeydown = (event: KeyboardEvent) => {
    if (event.key === 'Escape' && isOpen.value) {
        hide()
    }
}

const handleContentMouseEnter = () => {
    if (props.trigger === 'hover' && props.interactive) {
        clearTimeout(hideTimeout.value)
    }
}

const handleContentMouseLeave = () => {
    if (props.trigger === 'hover' && props.interactive) {
        hide()
    }
}

const handleClickOutside = (event: MouseEvent) => {
    if (!isOpen.value) return

    const target = event.target as Node
    const trigger = triggerElementRef.value
    const popover = popoverRef.value

    if (
        trigger && !trigger.contains(target) &&
        popover && !popover.contains(target)
    ) {
        if (props.trigger === 'click' || props.trigger === 'focus') {
            hide()
        }
    }
}

const getPlacement = (preferredPlacement: string): string => {
    if (!triggerElementRef.value || !popoverRef.value) return preferredPlacement

    const triggerRect = triggerElementRef.value.getBoundingClientRect()
    const popoverRect = popoverRef.value.getBoundingClientRect()
    const viewport = {
        width: window.innerWidth,
        height: window.innerHeight
    }

    const placements = {
        top: triggerRect.top >= popoverRect.height + props.offset,
        bottom: triggerRect.bottom + popoverRect.height + props.offset <= viewport.height,
        left: triggerRect.left >= popoverRect.width + props.offset,
        right: triggerRect.right + popoverRect.width + props.offset <= viewport.width
    }

    // Try preferred placement first
    const primaryPlacement = preferredPlacement.split('-')[0]
    if (placements[primaryPlacement as keyof typeof placements]) {
        return preferredPlacement
    }

    // Fallback to opposite placement
    const opposites = { top: 'bottom', bottom: 'top', left: 'right', right: 'left' } as const
    const opposite = opposites[primaryPlacement as keyof typeof opposites]
    if (opposite && placements[opposite as keyof typeof placements]) {
        const suffix = preferredPlacement.includes('-') ? '-' + preferredPlacement.split('-')[1] : ''
        return (opposite + suffix) as typeof preferredPlacement
    }

    // Fallback to any available placement
    for (const [placement, available] of Object.entries(placements)) {
        if (available) {
            return placement as typeof preferredPlacement
        }
    }

    return preferredPlacement // Last resort
}

const updatePosition = () => {
    if (!triggerElementRef.value || !popoverRef.value) return

    const triggerRect = triggerElementRef.value.getBoundingClientRect()
    const popoverRect = popoverRef.value.getBoundingClientRect()

    // Determine optimal placement
    const optimalPlacement = getPlacement(props.placement)
    currentPlacement.value = optimalPlacement

    const [placement, alignment] = optimalPlacement.split('-')
    let x = 0
    let y = 0

    // Calculate position based on placement
    switch (placement) {
        case 'top':
            x = triggerRect.left + triggerRect.width / 2 - popoverRect.width / 2
            y = triggerRect.top - popoverRect.height - props.offset
            break
        case 'bottom':
            x = triggerRect.left + triggerRect.width / 2 - popoverRect.width / 2
            y = triggerRect.bottom + props.offset
            break
        case 'left':
            x = triggerRect.left - popoverRect.width - props.offset
            y = triggerRect.top + triggerRect.height / 2 - popoverRect.height / 2
            break
        case 'right':
            x = triggerRect.right + props.offset
            y = triggerRect.top + triggerRect.height / 2 - popoverRect.height / 2
            break
    }

    // Adjust for alignment
    if (alignment) {
        switch (alignment) {
            case 'start':
                if (placement === 'top' || placement === 'bottom') {
                    x = triggerRect.left
                } else {
                    y = triggerRect.top
                }
                break
            case 'end':
                if (placement === 'top' || placement === 'bottom') {
                    x = triggerRect.right - popoverRect.width
                } else {
                    y = triggerRect.bottom - popoverRect.height
                }
                break
        }
    }

    // Keep popover within viewport bounds
    if (props.boundary === 'viewport') {
        x = Math.max(8, Math.min(x, window.innerWidth - popoverRect.width - 8))
        y = Math.max(8, Math.min(y, window.innerHeight - popoverRect.height - 8))
    }

    position.value = { x, y }

    // Calculate arrow position
    if (props.showArrow) {
        let arrowX = 0
        let arrowY = 0

        const arrowSize = 8 // Arrow size in pixels

        switch (placement) {
            case 'top':
            case 'bottom':
                arrowX = triggerRect.left + triggerRect.width / 2 - x - arrowSize
                arrowY = placement === 'top' ? popoverRect.height - 1 : -arrowSize
                break
            case 'left':
            case 'right':
                arrowX = placement === 'left' ? popoverRect.width - 1 : -arrowSize
                arrowY = triggerRect.top + triggerRect.height / 2 - y - arrowSize
                break
        }

        arrowPosition.value = { x: arrowX, y: arrowY }
    }
}

const onEnter = () => {
    updatePosition()
}

const onLeave = () => {
    // Clean up
}

// Watch modelValue changes
watch(() => props.modelValue, (newValue) => {
    if (newValue !== isOpen.value) {
        if (newValue) {
            show()
        } else {
            hide()
        }
    }
})

// Cleanup timeouts
onUnmounted(() => {
    clearTimeout(showTimeout.value)
    clearTimeout(hideTimeout.value)
})

// Handle click outside and resize
onMounted(() => {
    document.addEventListener('click', handleClickOutside)
    window.addEventListener('resize', updatePosition)
    window.addEventListener('scroll', updatePosition)
})

onUnmounted(() => {
    document.removeEventListener('click', handleClickOutside)
    window.removeEventListener('resize', updatePosition)
    window.removeEventListener('scroll', updatePosition)
})

defineExpose({
    show,
    hide,
    toggle,
    updatePosition,
    isOpen
})
</script>

<style scoped>
/* =============================================
   BASE POPOVER COMPONENT STYLES
   ============================================= */

.base-popover {
    display: inline-block;
}

.base-popover__trigger {
    display: inline-block;
    cursor: pointer;
}

.base-popover--click .base-popover__trigger:focus {
    outline: 2px solid var(--color-cyan-custom);
    outline-offset: 2px;
}

.base-popover--disabled .base-popover__trigger {
    opacity: 0.5;
    cursor: not-allowed;
    pointer-events: none;
}

.base-popover__content {
    position: fixed;
    top: 0;
    left: 0;
    border-radius: var(--border-radius-md);
    box-shadow: var(--shadow-lg);
    max-width: 320px;
    word-wrap: break-word;
    z-index: var(--z-index-popover);
}

/* Content variants */
.base-popover__content--default {
    background-color: var(--color-bg-primary);
    border: 1px solid var(--color-border-primary);
    color: var(--color-text-primary);
}

.base-popover__content--dark {
    background-color: var(--color-bg-inverse);
    border: 1px solid var(--color-border-tertiary);
    color: var(--color-text-inverse);
}

.base-popover__content--light {
    background-color: var(--color-bg-primary);
    border: 1px solid var(--color-border-primary);
    color: var(--color-text-primary);
}

.base-popover__content--error {
    background-color: var(--color-error-50);
    border: 1px solid var(--color-error-200);
    color: var(--color-error-800);
}

.base-popover__content--success {
    background-color: var(--color-success-50);
    border: 1px solid var(--color-success-200);
    color: var(--color-success-800);
}

.base-popover__content--warning {
    background-color: var(--color-warning-50);
    border: 1px solid var(--color-warning-200);
    color: var(--color-warning-800);
}

/* Content sizes */
.base-popover__content--sm {
    max-width: 200px;
    font-size: var(--font-size-sm);
}

.base-popover__content--md {
    max-width: 320px;
    font-size: var(--font-size-base);
}

.base-popover__content--lg {
    max-width: 480px;
    font-size: var(--font-size-lg);
}

.base-popover__inner {
    position: relative;
    line-height: var(--line-height-relaxed);
}

.base-popover__inner--sm {
    padding: var(--spacing-sm) var(--spacing-md);
}

.base-popover__inner--md {
    padding: var(--spacing-md) var(--spacing-lg);
}

.base-popover__inner--lg {
    padding: var(--spacing-lg) var(--spacing-xl);
}

.base-popover__arrow {
    position: absolute;
    width: 16px;
    height: 16px;
    pointer-events: none;
}

.base-popover__arrow::before {
    content: '';
    position: absolute;
    width: 16px;
    height: 16px;
    transform: rotate(45deg);
    border-radius: 2px;
}

.base-popover__arrow::after {
    content: '';
    position: absolute;
    width: 16px;
    height: 16px;
    transform: rotate(45deg);
    border-radius: 2px;
}

/* Arrow positioning */
.base-popover__arrow--top {
    bottom: -8px;
}

.base-popover__arrow--bottom {
    top: -8px;
}

.base-popover__arrow--left {
    right: -8px;
}

.base-popover__arrow--right {
    left: -8px;
}

/* Arrow variants */
.base-popover__arrow--default::before {
    background-color: var(--color-bg-primary);
    border: 1px solid var(--color-border-primary);
}

.base-popover__arrow--dark::before {
    background-color: var(--color-bg-inverse);
    border: 1px solid var(--color-border-tertiary);
}

.base-popover__arrow--light::before {
    background-color: var(--color-bg-primary);
    border: 1px solid var(--color-border-primary);
}

.base-popover__arrow--error::before {
    background-color: var(--color-error-50);
    border: 1px solid var(--color-error-200);
}

.base-popover__arrow--success::before {
    background-color: var(--color-success-50);
    border: 1px solid var(--color-success-200);
}

.base-popover__arrow--warning::before {
    background-color: var(--color-warning-50);
    border: 1px solid var(--color-warning-200);
}

/* Transitions */
.base-popover-enter-active,
.base-popover-leave-active {
    transition: opacity var(--transition-fast), transform var(--transition-fast);
}

.base-popover-enter-from,
.base-popover-leave-to {
    opacity: 0;
    transform: translate3d(0, -8px, 0) scale(0.95);
}

/* Green hacker theme special effects */
[data-theme="green-hacker"] .base-popover__content--default,
.green-hacker .base-popover__content--default {
    background-color: var(--color-hacker-black);
    border-color: var(--color-hacker-green-dark);
    color: var(--color-hacker-green-secondary);
    box-shadow: 0 0 20px rgba(0, 255, 0, 0.3);
}

[data-theme="green-hacker"] .base-popover__arrow--default::before,
.green-hacker .base-popover__arrow--default::before {
    background-color: var(--color-hacker-black);
    border-color: var(--color-hacker-green-dark);
}

/* Interactive popover */
.base-popover__content--interactive {
    cursor: default;
    user-select: auto;
}

/* Responsive design */
@media (max-width: 768px) {
    .base-popover__content {
        max-width: 280px;
    }

    .base-popover__content--sm {
        max-width: 180px;
    }

    .base-popover__content--lg {
        max-width: 320px;
    }
}

/* High contrast mode */
@media (prefers-contrast: high) {
    .base-popover__content {
        border-width: 2px;
    }

    .base-popover__arrow::before {
        border-width: 2px;
    }
}

/* Reduced motion */
@media (prefers-reduced-motion: reduce) {

    .base-popover-enter-active,
    .base-popover-leave-active {
        transition: none;
    }

    .base-popover-enter-from,
    .base-popover-leave-to {
        transform: none;
    }
}
</style>