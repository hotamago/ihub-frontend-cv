<template>
    <div class="base-accordion" :class="accordionClasses">
        <div v-for="(item, index) in items" :key="getItemKey(item, index)" class="base-accordion__item"
            :class="getItemClasses(item, index)">
            <button :type="headerTag === 'button' ? 'button' : undefined" class="base-accordion__header"
                :class="getHeaderClasses(item, index)" :aria-expanded="isItemOpen(index)"
                :aria-controls="`${accordionId}-panel-${index}`" :id="`${accordionId}-header-${index}`"
                @click="toggleItem(index)" @keydown="handleKeydown($event, index)">
                <div class="base-accordion__header-content">
                    <slot name="header" :item="item" :index="index" :isOpen="isItemOpen(index)">
                        <div class="base-accordion__title">
                            {{ getItemTitle(item) }}
                        </div>
                        <div v-if="getItemSubtitle(item)" class="base-accordion__subtitle">
                            {{ getItemSubtitle(item) }}
                        </div>
                    </slot>
                </div>

                <div class="base-accordion__icon" :class="{ 'base-accordion__icon--rotated': isItemOpen(index) }">
                    <slot name="icon" :item="item" :index="index" :isOpen="isItemOpen(index)">
                        <Icon :name="icon" class="base-accordion__icon-svg" />
                    </slot>
                </div>
            </button>

            <Transition name="base-accordion-content" @enter="onContentEnter" @leave="onContentLeave">
                <div v-if="isItemOpen(index)" :id="`${accordionId}-panel-${index}`" class="base-accordion__panel"
                    :aria-labelledby="`${accordionId}-header-${index}`" role="region">
                    <div class="base-accordion__content" :class="getContentClasses(item, index)">
                        <slot name="content" :item="item" :index="index" :isOpen="isItemOpen(index)">
                            <div v-if="getItemContent(item)" v-html="getItemContent(item)" />
                        </slot>
                    </div>
                </div>
            </Transition>
        </div>
    </div>
</template>

<script setup lang="ts">
interface BaseAccordionItem {
    title: string
    subtitle?: string
    content?: string
    disabled?: boolean
    id?: string | number
    [key: string]: unknown
}

interface BaseAccordionProps {
    items?: BaseAccordionItem[]
    modelValue?: number | number[]
    multiple?: boolean
    variant?: 'default' | 'outlined' | 'filled' | 'minimal'
    size?: 'sm' | 'md' | 'lg'
    icon?: string
    disabled?: boolean
    readonly?: boolean
    expandAll?: boolean
    collapseAll?: boolean
    headerTag?: 'button' | 'div'
    titleKey?: string
    subtitleKey?: string
    contentKey?: string
}

interface BaseAccordionEmits {
    (e: 'update:modelValue', value: number | number[]): void
    (e: 'change', openItems: number[]): void
    (e: 'item-open' | 'item-close', index: number): void
}

const props = withDefaults(defineProps<BaseAccordionProps>(), {
    items: () => [],
    multiple: false,
    variant: 'default',
    size: 'md',
    icon: 'heroicons:chevron-down',
    disabled: false,
    readonly: false,
    expandAll: false,
    collapseAll: false,
    headerTag: 'button',
    titleKey: 'title',
    subtitleKey: 'subtitle',
    contentKey: 'content'
})

const emit = defineEmits<BaseAccordionEmits>()

const openItems = ref<number[]>([])

const accordionId = computed(() => {
    return `accordion-${Math.random().toString(36).substr(2, 9)}`
})

const accordionClasses = computed(() => [
    'base-accordion--' + props.variant,
    'base-accordion--' + props.size,
    {
        'base-accordion--disabled': props.disabled,
        'base-accordion--readonly': props.readonly,
        'base-accordion--multiple': props.multiple
    }
])

const getItemKey = (item: BaseAccordionItem, index: number) => {
    return item.id || index
}

const getItemClasses = (item: BaseAccordionItem, index: number) => ({
    'base-accordion__item--open': isItemOpen(index),
    'base-accordion__item--disabled': item.disabled || props.disabled,
    'base-accordion__item--first': index === 0,
    'base-accordion__item--last': index === props.items.length - 1
})

const getHeaderClasses = (item: BaseAccordionItem, index: number) => ({
    'base-accordion__header--open': isItemOpen(index),
    'base-accordion__header--disabled': item.disabled || props.disabled
})

const getContentClasses = (_item: BaseAccordionItem, _index: number) => ({
    'base-accordion__content--padded': true
})

const getItemTitle = (item: BaseAccordionItem) => {
    return item[props.titleKey] || ''
}

const getItemSubtitle = (item: BaseAccordionItem) => {
    return item[props.subtitleKey] || ''
}

const getItemContent = (item: BaseAccordionItem) => {
    return item[props.contentKey] || ''
}

const isItemOpen = (index: number) => {
    return openItems.value.includes(index)
}

const toggleItem = (index: number) => {
    if (props.disabled || props.readonly || props.items[index]?.disabled) {
        return
    }

    const isOpen = isItemOpen(index)

    if (props.multiple) {
        if (isOpen) {
            openItems.value = openItems.value.filter(i => i !== index)
            emit('item-close', index)
        } else {
            openItems.value.push(index)
            emit('item-open', index)
        }
    } else {
        if (isOpen) {
            openItems.value = []
            emit('item-close', index)
        } else {
            openItems.value = [index]
            emit('item-open', index)
        }
    }

    emit('update:modelValue', props.multiple ? openItems.value : openItems.value[0] || -1)
    emit('change', openItems.value)
}

const openItem = (index: number) => {
    if (!isItemOpen(index)) {
        toggleItem(index)
    }
}

const closeItem = (index: number) => {
    if (isItemOpen(index)) {
        toggleItem(index)
    }
}

const openAll = () => {
    if (props.multiple && !props.disabled && !props.readonly) {
        openItems.value = props.items.map((_, index) => index).filter(index => !props.items[index]?.disabled)
        emit('update:modelValue', openItems.value)
        emit('change', openItems.value)
    }
}

const closeAll = () => {
    if (!props.disabled && !props.readonly) {
        openItems.value = []
        emit('update:modelValue', props.multiple ? [] : -1)
        emit('change', [])
    }
}

const handleKeydown = (event: KeyboardEvent, index: number) => {
    switch (event.key) {
        case 'Enter':
        case ' ':
            event.preventDefault()
            toggleItem(index)
            break
        case 'ArrowDown':
            event.preventDefault()
            focusNextItem(index)
            break
        case 'ArrowUp':
            event.preventDefault()
            focusPreviousItem(index)
            break
        case 'Home':
            event.preventDefault()
            focusFirstItem()
            break
        case 'End':
            event.preventDefault()
            focusLastItem()
            break
    }
}

const focusNextItem = (currentIndex: number) => {
    const nextIndex = currentIndex + 1
    if (nextIndex < props.items.length) {
        const nextHeader = document.getElementById(`${accordionId.value}-header-${nextIndex}`)
        nextHeader?.focus()
    }
}

const focusPreviousItem = (currentIndex: number) => {
    const previousIndex = currentIndex - 1
    if (previousIndex >= 0) {
        const previousHeader = document.getElementById(`${accordionId.value}-header-${previousIndex}`)
        previousHeader?.focus()
    }
}

const focusFirstItem = () => {
    const firstHeader = document.getElementById(`${accordionId.value}-header-0`)
    firstHeader?.focus()
}

const focusLastItem = () => {
    const lastIndex = props.items.length - 1
    const lastHeader = document.getElementById(`${accordionId.value}-header-${lastIndex}`)
    lastHeader?.focus()
}

const onContentEnter = (el: Element) => {
    const element = el as HTMLElement
    element.style.height = '0'
    element.style.opacity = '0'

    requestAnimationFrame(() => {
        element.style.height = element.scrollHeight + 'px'
        element.style.opacity = '1'
    })
}

const onContentLeave = (el: Element) => {
    const element = el as HTMLElement
    element.style.height = element.scrollHeight + 'px'

    requestAnimationFrame(() => {
        element.style.height = '0'
        element.style.opacity = '0'
    })
}

// Initialize open items based on modelValue
const initializeOpenItems = () => {
    if (props.modelValue !== undefined) {
        if (Array.isArray(props.modelValue)) {
            openItems.value = [...props.modelValue]
        } else if (typeof props.modelValue === 'number' && props.modelValue >= 0) {
            openItems.value = [props.modelValue]
        }
    }
}

// Watch for modelValue changes
watch(() => props.modelValue, () => {
    initializeOpenItems()
}, { immediate: true })

// Watch for expandAll/collapseAll changes
watch(() => props.expandAll, (newValue) => {
    if (newValue) {
        openAll()
    }
})

watch(() => props.collapseAll, (newValue) => {
    if (newValue) {
        closeAll()
    }
})

defineExpose({
    openItem,
    closeItem,
    openAll,
    closeAll,
    isItemOpen
})
</script>

<style scoped>
/* =============================================
   BASE ACCORDION COMPONENT STYLES
   ============================================= */

.base-accordion {
    display: flex;
    flex-direction: column;
    width: 100%;
}

.base-accordion__item {
    transition: var(--transition-fast);
}

/* Variant styles */
.base-accordion--default .base-accordion__item {
    border-bottom: 1px solid var(--color-border-primary);
}

.base-accordion--default .base-accordion__item--last {
    border-bottom: none;
}

.base-accordion--outlined .base-accordion__item {
    border: 1px solid var(--color-border-primary);
    border-radius: var(--border-radius-md);
    margin-bottom: var(--spacing-sm);
}

.base-accordion--outlined .base-accordion__item--last {
    margin-bottom: 0;
}

.base-accordion--filled .base-accordion__item {
    background-color: var(--color-bg-secondary);
    border-radius: var(--border-radius-md);
    margin-bottom: var(--spacing-sm);
}

.base-accordion--filled .base-accordion__item--last {
    margin-bottom: 0;
}

.base-accordion--minimal .base-accordion__item {
    border: none;
    margin-bottom: var(--spacing-md);
}

.base-accordion--minimal .base-accordion__item--last {
    margin-bottom: 0;
}

/* Size variants */
.base-accordion--sm {
    font-size: var(--font-size-sm);
}

.base-accordion--md {
    font-size: var(--font-size-base);
}

.base-accordion--lg {
    font-size: var(--font-size-lg);
}

.base-accordion__header {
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

.base-accordion--sm .base-accordion__header {
    padding: var(--spacing-md) var(--spacing-lg);
}

.base-accordion--md .base-accordion__header {
    padding: var(--spacing-lg) var(--spacing-xl);
}

.base-accordion--lg .base-accordion__header {
    padding: var(--spacing-xl) var(--spacing-2xl);
}

.base-accordion__header:hover:not(.base-accordion__header--disabled) {
    background-color: var(--color-bg-secondary);
}

.base-accordion__header:focus {
    outline: 2px solid var(--color-cyan-custom);
    outline-offset: -2px;
}

.base-accordion__header--open {
    background-color: var(--color-bg-secondary);
}

.base-accordion__header--disabled {
    opacity: 0.5;
    cursor: not-allowed;
}

.base-accordion__header-content {
    flex: 1;
    margin-right: var(--spacing-md);
}

.base-accordion__title {
    font-weight: var(--font-weight-semibold);
    color: var(--color-text-primary);
    line-height: var(--line-height-tight);
}

.base-accordion__subtitle {
    font-size: 0.875em;
    color: var(--color-text-secondary);
    margin-top: var(--spacing-xs);
    line-height: var(--line-height-normal);
}

.base-accordion__icon {
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--color-text-tertiary);
    transition: transform var(--transition-fast);
}

.base-accordion__icon--rotated {
    transform: rotate(180deg);
}

.base-accordion__icon-svg {
    width: 1.25rem;
    height: 1.25rem;
}

.base-accordion__panel {
    overflow: hidden;
    background-color: var(--color-bg-primary);
}

.base-accordion__content {
    color: var(--color-text-primary);
    line-height: var(--line-height-relaxed);
}

.base-accordion__content--padded {
    padding: var(--spacing-lg) var(--spacing-xl);
}

.base-accordion--sm .base-accordion__content--padded {
    padding: var(--spacing-md) var(--spacing-lg);
}

.base-accordion--lg .base-accordion__content--padded {
    padding: var(--spacing-xl) var(--spacing-2xl);
}

/* Content transitions */
.base-accordion-content-enter-active,
.base-accordion-content-leave-active {
    transition: height var(--transition-normal), opacity var(--transition-fast);
    overflow: hidden;
}

.base-accordion-content-enter-from,
.base-accordion-content-leave-to {
    height: 0;
    opacity: 0;
}

/* Disabled state */
.base-accordion--disabled {
    opacity: 0.6;
    pointer-events: none;
}

.base-accordion--readonly .base-accordion__header {
    cursor: default;
}

/* Green hacker theme special effects */
[data-theme="green-hacker"] .base-accordion--outlined .base-accordion__item,
.green-hacker .base-accordion--outlined .base-accordion__item {
    border-color: var(--color-hacker-green-dark);
    background-color: var(--color-hacker-black);
}

[data-theme="green-hacker"] .base-accordion__header:hover:not(.base-accordion__header--disabled),
.green-hacker .base-accordion__header:hover:not(.base-accordion__header--disabled) {
    background-color: rgba(0, 255, 0, 0.1);
}

[data-theme="green-hacker"] .base-accordion__header--open,
.green-hacker .base-accordion__header--open {
    background-color: rgba(0, 255, 0, 0.1);
}

[data-theme="green-hacker"] .base-accordion__title,
.green-hacker .base-accordion__title {
    color: var(--color-hacker-green-primary);
    text-shadow: 0 0 5px rgba(0, 255, 0, 0.3);
}

[data-theme="green-hacker"] .base-accordion__icon,
.green-hacker .base-accordion__icon {
    color: var(--color-hacker-green-secondary);
}

[data-theme="green-hacker"] .base-accordion__panel,
.green-hacker .base-accordion__panel {
    background-color: var(--color-hacker-darker);
}

/* Responsive design */
@media (max-width: 768px) {
    .base-accordion__header {
        min-height: 44px;
        /* Minimum touch target size */
    }

    .base-accordion--lg .base-accordion__header,
    .base-accordion--md .base-accordion__header {
        padding: var(--spacing-md) var(--spacing-lg);
    }

    .base-accordion--lg .base-accordion__content--padded,
    .base-accordion--md .base-accordion__content--padded {
        padding: var(--spacing-md) var(--spacing-lg);
    }
}

/* High contrast mode */
@media (prefers-contrast: high) {

    .base-accordion--outlined .base-accordion__item,
    .base-accordion--filled .base-accordion__item {
        border-width: 2px;
    }
}

/* Reduced motion */
@media (prefers-reduced-motion: reduce) {

    .base-accordion__item,
    .base-accordion__header,
    .base-accordion__icon,
    .base-accordion-content-enter-active,
    .base-accordion-content-leave-active {
        transition: none;
    }

    .base-accordion__icon--rotated {
        transform: none;
    }
}
</style>