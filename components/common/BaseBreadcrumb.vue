<template>
    <nav class="base-breadcrumb" :class="breadcrumbClasses" role="navigation" :aria-label="ariaLabel">
        <ol class="base-breadcrumb__list" :class="listClasses">
            <li v-for="(item, index) in displayItems" :key="getItemKey(item, index)" class="base-breadcrumb__item"
                :class="getItemClasses(item, index)">
                <!-- Collapsed indicator -->
                <span v-if="item.isCollapsed" class="base-breadcrumb__collapsed" @click="toggleCollapsed">
                    <slot name="collapsed" :expand="toggleCollapsed">
                        <button type="button" class="base-breadcrumb__expand-button" :aria-label="expandLabel">
                            <Icon name="heroicons:ellipsis-horizontal" class="base-breadcrumb__expand-icon" />
                        </button>
                    </slot>
                </span>

                <!-- Regular breadcrumb item -->
                <template v-else>
                    <!-- Home icon for first item -->
                    <Icon v-if="showHomeIcon && index === 0" :name="homeIcon" class="base-breadcrumb__home-icon" />

                    <!-- Link for non-current items -->
                    <component :is="getLinkComponent(item, index)" v-if="!isCurrentItem(item, index)" :href="item.href"
                        :to="item.to" class="base-breadcrumb__link" :class="getLinkClasses(item, index)"
                        @click="handleItemClick(item, index)">
                        <slot name="item" :item="item" :index="index" :isCurrent="false">
                            <Icon v-if="item.icon && !showHomeIcon" :name="item.icon"
                                class="base-breadcrumb__item-icon" />
                            <span class="base-breadcrumb__item-text">{{ item.label }}</span>
                        </slot>
                    </component>

                    <!-- Current item (no link) -->
                    <span v-else class="base-breadcrumb__current" :class="getCurrentClasses(item, index)"
                        :aria-current="ariaCurrent">
                        <slot name="current" :item="item" :index="index" :isCurrent="true">
                            <Icon v-if="item.icon && !showHomeIcon" :name="item.icon"
                                class="base-breadcrumb__item-icon" />
                            <span class="base-breadcrumb__item-text">{{ item.label }}</span>
                        </slot>
                    </span>
                </template>

                <!-- Separator -->
                <span v-if="!isLastItem(index)" class="base-breadcrumb__separator" :class="separatorClasses"
                    :aria-hidden="true">
                    <slot name="separator" :index="index">
                        <Icon v-if="separatorIcon" :name="separatorIcon" class="base-breadcrumb__separator-icon" />
                        <span v-else class="base-breadcrumb__separator-text">{{ separator }}</span>
                    </slot>
                </span>
            </li>
        </ol>
    </nav>
</template>

<script setup lang="ts">
interface BreadcrumbItem {
    label: string
    href?: string
    to?: string | object
    icon?: string
    disabled?: boolean
    isCollapsed?: boolean
    [key: string]: unknown
}

interface BaseBreadcrumbProps {
    items?: BreadcrumbItem[]
    separator?: string
    separatorIcon?: string
    homeIcon?: string
    showHomeIcon?: boolean
    maxItems?: number
    collapseFrom?: 'start' | 'middle' | 'end'
    variant?: 'default' | 'pills' | 'arrows' | 'dots'
    size?: 'xs' | 'sm' | 'md' | 'lg'
    linkComponent?: string
    ariaLabel?: string
    expandLabel?: string
    ariaCurrent?: string
    truncate?: boolean
    responsive?: boolean
}

interface BaseBreadcrumbEmits {
    (e: 'item-click', item: BreadcrumbItem, index: number): void
    (e: 'expand', collapsedItems: BreadcrumbItem[]): void
}

const props = withDefaults(defineProps<BaseBreadcrumbProps>(), {
    items: () => [],
    separator: '/',
    separatorIcon: '',
    homeIcon: 'heroicons:home',
    showHomeIcon: false,
    maxItems: 0,
    collapseFrom: 'middle',
    variant: 'default',
    size: 'md',
    linkComponent: 'a',
    ariaLabel: 'Breadcrumb',
    expandLabel: 'Show collapsed items',
    ariaCurrent: 'page',
    truncate: false,
    responsive: true
})

const emit = defineEmits<BaseBreadcrumbEmits>()

const isCollapsed = ref(false)
const collapsedItems = ref<BreadcrumbItem[]>([])

const breadcrumbClasses = computed(() => [
    'base-breadcrumb--' + props.variant,
    'base-breadcrumb--' + props.size,
    {
        'base-breadcrumb--responsive': props.responsive,
        'base-breadcrumb--truncate': props.truncate
    }
])

const listClasses = computed(() => [
    'base-breadcrumb__list--' + props.variant,
    'base-breadcrumb__list--' + props.size
])

const separatorClasses = computed(() => [
    'base-breadcrumb__separator--' + props.variant,
    'base-breadcrumb__separator--' + props.size
])

const displayItems = computed(() => {
    if (props.maxItems <= 0 || props.items.length <= props.maxItems) {
        return props.items
    }

    const items = [...props.items]
    const totalItems = items.length
    const maxVisible = props.maxItems
    const toCollapse = totalItems - maxVisible + 1 // +1 for the collapsed indicator

    if (toCollapse <= 0) {
        return items
    }

    let startIndex = 0
    let endIndex = totalItems

    switch (props.collapseFrom) {
        case 'start':
            startIndex = toCollapse
            collapsedItems.value = items.slice(0, toCollapse)
            break
        case 'end':
            endIndex = totalItems - toCollapse
            collapsedItems.value = items.slice(endIndex)
            break
        case 'middle':
        default:
            const keepStart = Math.floor(maxVisible / 2)
            const keepEnd = maxVisible - keepStart - 1 // -1 for collapsed indicator
            startIndex = keepStart
            endIndex = totalItems - keepEnd
            collapsedItems.value = items.slice(startIndex, endIndex)
            break
    }

    const result: BreadcrumbItem[] = []

    if (props.collapseFrom === 'start') {
        result.push({ label: '...', isCollapsed: true })
        result.push(...items.slice(startIndex))
    } else if (props.collapseFrom === 'end') {
        result.push(...items.slice(0, endIndex))
        result.push({ label: '...', isCollapsed: true })
    } else {
        result.push(...items.slice(0, startIndex))
        result.push({ label: '...', isCollapsed: true })
        result.push(...items.slice(endIndex))
    }

    return result
})

const getItemKey = (item: BreadcrumbItem, index: number): string => {
    if (item.isCollapsed) return 'collapsed'
    return item.href || item.to?.toString() || item.label || index.toString()
}

const getItemClasses = (item: BreadcrumbItem, index: number) => [
    'base-breadcrumb__item--' + props.variant,
    'base-breadcrumb__item--' + props.size,
    {
        'base-breadcrumb__item--current': isCurrentItem(item, index),
        'base-breadcrumb__item--disabled': item.disabled,
        'base-breadcrumb__item--first': index === 0,
        'base-breadcrumb__item--last': isLastItem(index),
        'base-breadcrumb__item--collapsed': item.isCollapsed
    }
]

const getLinkClasses = (item: BreadcrumbItem, index: number) => [
    'base-breadcrumb__link--' + props.variant,
    'base-breadcrumb__link--' + props.size,
    {
        'base-breadcrumb__link--disabled': item.disabled,
        'base-breadcrumb__link--first': index === 0
    }
]

const getCurrentClasses = (item: BreadcrumbItem, index: number) => [
    'base-breadcrumb__current--' + props.variant,
    'base-breadcrumb__current--' + props.size
]

const getLinkComponent = (item: BreadcrumbItem, index: number): string => {
    if (item.to) return 'nuxt-link'
    if (item.href) return 'a'
    return props.linkComponent
}

const isCurrentItem = (item: BreadcrumbItem, index: number): boolean => {
    return index === displayItems.value.length - 1 && !item.isCollapsed
}

const isLastItem = (index: number): boolean => {
    return index === displayItems.value.length - 1
}

const handleItemClick = (item: BreadcrumbItem, index: number) => {
    if (item.disabled) return
    emit('item-click', item, index)
}

const toggleCollapsed = () => {
    isCollapsed.value = !isCollapsed.value
    if (isCollapsed.value) {
        emit('expand', collapsedItems.value)
    }
}

// Auto-generate from route (if no items provided)
const generateFromRoute = () => {
    if (props.items.length > 0) return

    // This would typically integrate with your router
    // For now, we'll just provide a basic implementation
    const route = useRoute?.()
    if (!route) return

    const pathSegments = route.path.split('/').filter(Boolean)
    const items: BreadcrumbItem[] = []

    if (pathSegments.length === 0) {
        items.push({ label: 'Home', to: '/' })
    } else {
        items.push({ label: 'Home', to: '/' })

        pathSegments.forEach((segment, index) => {
            const path = '/' + pathSegments.slice(0, index + 1).join('/')
            const label = segment.charAt(0).toUpperCase() + segment.slice(1).replace(/-/g, ' ')
            items.push({ label, to: path })
        })
    }

    return items
}

defineExpose({
    toggleCollapsed,
    collapsedItems: readonly(collapsedItems)
})
</script>

<style scoped>
/* =============================================
   BASE BREADCRUMB COMPONENT STYLES
   ============================================= */

.base-breadcrumb {
    display: block;
    width: 100%;
    font-family: var(--font-family-base);
}

.base-breadcrumb__list {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    list-style: none;
    margin: 0;
    padding: 0;
    gap: var(--spacing-xs);
}

.base-breadcrumb__item {
    display: flex;
    align-items: center;
    gap: var(--spacing-xs);
}

.base-breadcrumb__link {
    display: flex;
    align-items: center;
    gap: var(--spacing-xs);
    text-decoration: none;
    transition: var(--transition-fast);
    color: var(--color-text-secondary);
    font-weight: var(--font-weight-medium);
    border-radius: var(--border-radius-sm);
    outline: none;
}

.base-breadcrumb__link:hover {
    color: var(--color-text-primary);
}

.base-breadcrumb__link:focus {
    outline: 2px solid var(--color-cyan-custom);
    outline-offset: 2px;
}

.base-breadcrumb__link--disabled {
    opacity: 0.5;
    cursor: not-allowed;
    pointer-events: none;
}

.base-breadcrumb__current {
    display: flex;
    align-items: center;
    gap: var(--spacing-xs);
    color: var(--color-text-primary);
    font-weight: var(--font-weight-semibold);
    border-radius: var(--border-radius-sm);
}

.base-breadcrumb__home-icon,
.base-breadcrumb__item-icon {
    width: 1rem;
    height: 1rem;
    flex-shrink: 0;
}

.base-breadcrumb__item-text {
    white-space: nowrap;
}

.base-breadcrumb--truncate .base-breadcrumb__item-text {
    max-width: 150px;
    overflow: hidden;
    text-overflow: ellipsis;
}

.base-breadcrumb__separator {
    display: flex;
    align-items: center;
    color: var(--color-text-tertiary);
    font-weight: var(--font-weight-normal);
    user-select: none;
}

.base-breadcrumb__separator-icon {
    width: 0.75rem;
    height: 0.75rem;
}

.base-breadcrumb__separator-text {
    font-size: 0.875em;
}

.base-breadcrumb__collapsed {
    display: flex;
    align-items: center;
    cursor: pointer;
}

.base-breadcrumb__expand-button {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: var(--spacing-xs);
    border: none;
    background: none;
    color: var(--color-text-secondary);
    border-radius: var(--border-radius-sm);
    cursor: pointer;
    transition: var(--transition-fast);
}

.base-breadcrumb__expand-button:hover {
    background-color: var(--color-bg-secondary);
    color: var(--color-text-primary);
}

.base-breadcrumb__expand-button:focus {
    outline: 2px solid var(--color-cyan-custom);
    outline-offset: 2px;
}

.base-breadcrumb__expand-icon {
    width: 1rem;
    height: 1rem;
}

/* =============================================
   SIZE VARIANTS
   ============================================= */

.base-breadcrumb--xs {
    font-size: var(--font-size-xs);
}

.base-breadcrumb--xs .base-breadcrumb__link,
.base-breadcrumb--xs .base-breadcrumb__current {
    padding: var(--spacing-xs);
}

.base-breadcrumb--xs .base-breadcrumb__home-icon,
.base-breadcrumb--xs .base-breadcrumb__item-icon {
    width: 0.75rem;
    height: 0.75rem;
}

.base-breadcrumb--sm {
    font-size: var(--font-size-sm);
}

.base-breadcrumb--sm .base-breadcrumb__link,
.base-breadcrumb--sm .base-breadcrumb__current {
    padding: var(--spacing-xs) var(--spacing-sm);
}

.base-breadcrumb--md {
    font-size: var(--font-size-base);
}

.base-breadcrumb--md .base-breadcrumb__link,
.base-breadcrumb--md .base-breadcrumb__current {
    padding: var(--spacing-sm) var(--spacing-md);
}

.base-breadcrumb--lg {
    font-size: var(--font-size-lg);
}

.base-breadcrumb--lg .base-breadcrumb__link,
.base-breadcrumb--lg .base-breadcrumb__current {
    padding: var(--spacing-sm) var(--spacing-lg);
}

.base-breadcrumb--lg .base-breadcrumb__home-icon,
.base-breadcrumb--lg .base-breadcrumb__item-icon {
    width: 1.25rem;
    height: 1.25rem;
}

/* =============================================
   VARIANT STYLES
   ============================================= */

/* Default variant */
.base-breadcrumb--default .base-breadcrumb__link,
.base-breadcrumb--default .base-breadcrumb__current {
    padding: var(--spacing-xs) var(--spacing-sm);
}

.base-breadcrumb--default .base-breadcrumb__link:hover {
    background-color: var(--color-bg-secondary);
}

/* Pills variant */
.base-breadcrumb--pills .base-breadcrumb__link,
.base-breadcrumb--pills .base-breadcrumb__current {
    padding: var(--spacing-xs) var(--spacing-md);
    border-radius: var(--border-radius-full);
    background-color: var(--color-bg-secondary);
}

.base-breadcrumb--pills .base-breadcrumb__link:hover {
    background-color: var(--color-bg-tertiary);
}

.base-breadcrumb--pills .base-breadcrumb__current {
    background-color: var(--color-cyan-custom);
    color: var(--color-cyan-text-custom);
}

/* Arrows variant */
.base-breadcrumb--arrows .base-breadcrumb__item {
    position: relative;
}

.base-breadcrumb--arrows .base-breadcrumb__link,
.base-breadcrumb--arrows .base-breadcrumb__current {
    padding: var(--spacing-xs) var(--spacing-lg) var(--spacing-xs) var(--spacing-md);
    background-color: var(--color-bg-secondary);
    clip-path: polygon(0 0, calc(100% - 12px) 0, 100% 50%, calc(100% - 12px) 100%, 0 100%, 12px 50%);
}

.base-breadcrumb--arrows .base-breadcrumb__item--first .base-breadcrumb__link,
.base-breadcrumb--arrows .base-breadcrumb__item--first .base-breadcrumb__current {
    clip-path: polygon(0 0, calc(100% - 12px) 0, 100% 50%, calc(100% - 12px) 100%, 0 100%);
    padding-left: var(--spacing-md);
}

.base-breadcrumb--arrows .base-breadcrumb__item--last .base-breadcrumb__current {
    clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%, 12px 50%);
    padding-right: var(--spacing-md);
}

.base-breadcrumb--arrows .base-breadcrumb__separator {
    display: none;
}

.base-breadcrumb--arrows .base-breadcrumb__current {
    background-color: var(--color-cyan-custom);
    color: var(--color-cyan-text-custom);
}

/* Dots variant */
.base-breadcrumb--dots .base-breadcrumb__separator::before {
    content: '•';
    font-size: 1.2em;
    font-weight: bold;
}

.base-breadcrumb--dots .base-breadcrumb__separator-icon,
.base-breadcrumb--dots .base-breadcrumb__separator-text {
    display: none;
}

/* =============================================
   THEME SPECIFIC STYLES
   ============================================= */

/* Green hacker theme special effects */
[data-theme="green-hacker"] .base-breadcrumb__link,
.green-hacker .base-breadcrumb__link {
    color: var(--color-hacker-green-secondary);
}

[data-theme="green-hacker"] .base-breadcrumb__link:hover,
.green-hacker .base-breadcrumb__link:hover {
    color: var(--color-hacker-green-primary);
    text-shadow: 0 0 5px rgba(0, 255, 0, 0.3);
}

[data-theme="green-hacker"] .base-breadcrumb__current,
.green-hacker .base-breadcrumb__current {
    color: var(--color-hacker-green-primary);
    text-shadow: 0 0 5px rgba(0, 255, 0, 0.3);
}

[data-theme="green-hacker"] .base-breadcrumb--pills .base-breadcrumb__link,
.green-hacker .base-breadcrumb--pills .base-breadcrumb__link {
    background-color: var(--color-hacker-darker);
    border: 1px solid var(--color-hacker-green-dark);
}

[data-theme="green-hacker"] .base-breadcrumb--pills .base-breadcrumb__current,
.green-hacker .base-breadcrumb--pills .base-breadcrumb__current {
    background-color: var(--color-hacker-green-primary);
    color: var(--color-hacker-black);
    box-shadow: 0 0 10px rgba(0, 255, 0, 0.3);
}

[data-theme="green-hacker"] .base-breadcrumb--arrows .base-breadcrumb__link,
.green-hacker .base-breadcrumb--arrows .base-breadcrumb__link {
    background-color: var(--color-hacker-darker);
    border: 1px solid var(--color-hacker-green-dark);
}

[data-theme="green-hacker"] .base-breadcrumb--arrows .base-breadcrumb__current,
.green-hacker .base-breadcrumb--arrows .base-breadcrumb__current {
    background-color: var(--color-hacker-green-primary);
    color: var(--color-hacker-black);
    box-shadow: 0 0 10px rgba(0, 255, 0, 0.3);
}

/* =============================================
   RESPONSIVE DESIGN
   ============================================= */

@media (max-width: 768px) {
    .base-breadcrumb--responsive .base-breadcrumb__list {
        flex-wrap: nowrap;
        overflow-x: auto;
        overflow-y: hidden;
        scrollbar-width: none;
        -ms-overflow-style: none;
    }

    .base-breadcrumb--responsive .base-breadcrumb__list::-webkit-scrollbar {
        display: none;
    }

    .base-breadcrumb--responsive .base-breadcrumb__item {
        flex-shrink: 0;
    }

    .base-breadcrumb--responsive .base-breadcrumb__item-text {
        max-width: 100px;
        overflow: hidden;
        text-overflow: ellipsis;
    }

    .base-breadcrumb--arrows .base-breadcrumb__link,
    .base-breadcrumb--arrows .base-breadcrumb__current {
        padding: var(--spacing-xs) var(--spacing-md);
        clip-path: none;
        border-radius: var(--border-radius-md);
    }

    .base-breadcrumb--arrows .base-breadcrumb__separator {
        display: flex;
    }
}

@media (max-width: 480px) {
    .base-breadcrumb--responsive .base-breadcrumb__item-text {
        max-width: 80px;
    }

    .base-breadcrumb--lg,
    .base-breadcrumb--md {
        font-size: var(--font-size-sm);
    }

    .base-breadcrumb--lg .base-breadcrumb__link,
    .base-breadcrumb--lg .base-breadcrumb__current,
    .base-breadcrumb--md .base-breadcrumb__link,
    .base-breadcrumb--md .base-breadcrumb__current {
        padding: var(--spacing-xs) var(--spacing-sm);
    }
}

/* =============================================
   ACCESSIBILITY
   ============================================= */

/* High contrast mode */
@media (prefers-contrast: high) {

    .base-breadcrumb__link,
    .base-breadcrumb__current {
        border: 1px solid var(--color-border-primary);
    }

    .base-breadcrumb__expand-button {
        border: 1px solid var(--color-border-primary);
    }
}

/* Reduced motion */
@media (prefers-reduced-motion: reduce) {

    .base-breadcrumb__link,
    .base-breadcrumb__expand-button {
        transition: none;
    }
}
</style>