<template>
    <nav class="base-scrollspy" :class="scrollspyClasses" role="navigation" :aria-label="ariaLabel">
        <ul class="base-scrollspy__list" :class="listClasses">
            <li v-for="item in items" :key="item.id" class="base-scrollspy__item" :class="getItemClasses(item)">
                <a :href="'#' + item.id" :class="getLinkClasses(item)" @click="scrollToSection($event, item.id)"
                    :aria-current="activeId === item.id ? 'location' : undefined">
                    <slot name="item" :item="item" :isActive="activeId === item.id">
                        {{ item.title }}
                    </slot>
                </a>

                <!-- Nested items -->
                <ul v-if="item.children && item.children.length > 0" class="base-scrollspy__nested-list"
                    :class="nestedListClasses">
                    <li v-for="child in item.children" :key="child.id" class="base-scrollspy__nested-item"
                        :class="getItemClasses(child)">
                        <a :href="'#' + child.id" :class="getLinkClasses(child)"
                            @click="scrollToSection($event, child.id)"
                            :aria-current="activeId === child.id ? 'location' : undefined">
                            <slot name="nested-item" :item="child" :isActive="activeId === child.id">
                                {{ child.title }}
                            </slot>
                        </a>
                    </li>
                </ul>
            </li>
        </ul>
    </nav>
</template>

<script setup lang="ts">
interface ScrollspyItem {
    id: string
    title: string
    element?: HTMLElement
    children?: ScrollspyItem[]
}

interface BaseScrollspyProps {
    items?: ScrollspyItem[]
    activeId?: string
    offset?: number
    threshold?: number
    rootMargin?: string
    smooth?: boolean
    container?: string | HTMLElement
    variant?: 'default' | 'pills' | 'tabs' | 'sidebar'
    size?: 'sm' | 'md' | 'lg'
    direction?: 'vertical' | 'horizontal'
    autoDetect?: boolean
    headingSelector?: string
    ariaLabel?: string
    updateUrl?: boolean
}

interface BaseScrollspyEmits {
    (e: 'update:activeId', id: string): void
    (e: 'activate', id: string, element: HTMLElement): void
    (e: 'scroll', id: string): void
}

const props = withDefaults(defineProps<BaseScrollspyProps>(), {
    items: () => [],
    activeId: '',
    offset: 0,
    threshold: 0.5,
    rootMargin: '0px',
    smooth: true,
    container: '',
    variant: 'default',
    size: 'md',
    direction: 'vertical',
    autoDetect: true,
    headingSelector: 'h1, h2, h3, h4, h5, h6',
    ariaLabel: 'Table of contents',
    updateUrl: true
})

const emit = defineEmits<BaseScrollspyEmits>()

const scrollspyRef = ref<HTMLElement>()
const observer = ref<IntersectionObserver>()
const activeId = ref(props.activeId)
const detectedItems = ref<ScrollspyItem[]>([])

const scrollspyClasses = computed(() => [
    'base-scrollspy--' + props.variant,
    'base-scrollspy--' + props.size,
    'base-scrollspy--' + props.direction,
    {
        'base-scrollspy--auto-detect': props.autoDetect
    }
])

const listClasses = computed(() => [
    'base-scrollspy__list--' + props.variant,
    'base-scrollspy__list--' + props.direction
])

const nestedListClasses = computed(() => [
    'base-scrollspy__nested-list--' + props.variant
])

const getItemClasses = (item: ScrollspyItem) => [
    'base-scrollspy__item--' + props.variant,
    {
        'base-scrollspy__item--active': activeId.value === item.id,
        'base-scrollspy__item--has-children': item.children && item.children.length > 0
    }
]

const getLinkClasses = (item: ScrollspyItem) => [
    'base-scrollspy__link',
    'base-scrollspy__link--' + props.variant,
    'base-scrollspy__link--' + props.size,
    {
        'base-scrollspy__link--active': activeId.value === item.id
    }
]

const allItems = computed(() => {
    return props.autoDetect ? detectedItems.value : props.items
})

const scrollToSection = (event: Event, id: string) => {
    event.preventDefault()

    const element = document.getElementById(id)
    if (!element) return

    const container = getScrollContainer()
    const offsetTop = element.offsetTop - props.offset

    if (props.smooth) {
        container.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        })
    } else {
        container.scrollTop = offsetTop
    }

    // Update URL if enabled
    if (props.updateUrl) {
        history.pushState(null, '', `#${id}`)
    }

    emit('scroll', id)
}

const getScrollContainer = (): HTMLElement => {
    if (typeof props.container === 'string') {
        return props.container ? document.querySelector(props.container) || document.documentElement : document.documentElement
    }
    return props.container || document.documentElement
}

const detectHeadings = () => {
    if (!props.autoDetect) return

    const container = getScrollContainer()
    const headings = container.querySelectorAll(props.headingSelector) as NodeListOf<HTMLElement>

    const items: ScrollspyItem[] = []
    const itemMap = new Map<string, ScrollspyItem>()

    headings.forEach((heading) => {
        if (!heading.id) {
            heading.id = generateId(heading.textContent || '')
        }

        const level = parseInt(heading.tagName.charAt(1))
        const item: ScrollspyItem = {
            id: heading.id,
            title: heading.textContent || heading.id,
            element: heading,
            children: []
        }

        itemMap.set(heading.id, item)

        // Find parent for nested structure
        let parent: ScrollspyItem | null = null
        for (let i = items.length - 1; i >= 0; i--) {
            const potentialParent = items[i]
            const parentLevel = parseInt(potentialParent.element?.tagName.charAt(1) || '1')

            if (parentLevel < level) {
                parent = potentialParent
                break
            }
        }

        if (parent) {
            parent.children = parent.children || []
            parent.children.push(item)
        } else {
            items.push(item)
        }
    })

    detectedItems.value = items
}

const generateId = (text: string): string => {
    return text
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '')
        .substring(0, 50)
}

const createObserver = () => {
    if (!window.IntersectionObserver) return

    const container = getScrollContainer()
    const options = {
        root: container === document.documentElement ? null : container,
        rootMargin: props.rootMargin,
        threshold: props.threshold
    }

    observer.value = new IntersectionObserver((entries) => {
        const visibleEntries = entries.filter(entry => entry.isIntersecting)

        if (visibleEntries.length === 0) return

        // Get the entry with the highest intersection ratio
        const mostVisible = visibleEntries.reduce((prev, current) =>
            prev.intersectionRatio > current.intersectionRatio ? prev : current
        )

        const id = mostVisible.target.id
        if (id && id !== activeId.value) {
            activeId.value = id
            emit('update:activeId', id)
            emit('activate', id, mostVisible.target as HTMLElement)
        }
    }, options)

    // Observe all sections
    const flatItems = getAllItems(allItems.value)
    flatItems.forEach(item => {
        if (item.element) {
            observer.value?.observe(item.element)
        } else {
            const element = document.getElementById(item.id)
            if (element) {
                observer.value?.observe(element)
            }
        }
    })
}

const getAllItems = (items: ScrollspyItem[]): ScrollspyItem[] => {
    const result: ScrollspyItem[] = []

    items.forEach(item => {
        result.push(item)
        if (item.children && item.children.length > 0) {
            result.push(...getAllItems(item.children))
        }
    })

    return result
}

const updateActiveFromScroll = () => {
    if (observer.value) return // Let intersection observer handle it

    const container = getScrollContainer()
    const scrollTop = container.scrollTop + props.offset
    const flatItems = getAllItems(allItems.value)

    let activeItem: ScrollspyItem | null = null

    for (let i = flatItems.length - 1; i >= 0; i--) {
        const item = flatItems[i]
        const element = item.element || document.getElementById(item.id)

        if (element && element.offsetTop <= scrollTop) {
            activeItem = item
            break
        }
    }

    if (activeItem && activeItem.id !== activeId.value) {
        activeId.value = activeItem.id
        emit('update:activeId', activeItem.id)
        emit('activate', activeItem.id, activeItem.element || document.getElementById(activeItem.id)!)
    }
}

const handleScroll = () => {
    if (!window.IntersectionObserver) {
        updateActiveFromScroll()
    }
}

// Initialize
onMounted(() => {
    if (props.autoDetect) {
        detectHeadings()
    }

    nextTick(() => {
        if (window.IntersectionObserver) {
            createObserver()
        } else {
            // Fallback for older browsers
            const container = getScrollContainer()
            container.addEventListener('scroll', handleScroll, { passive: true })
        }

        // Set initial active item
        if (props.activeId) {
            activeId.value = props.activeId
        } else if (window.location.hash) {
            const hashId = window.location.hash.substring(1)
            const flatItems = getAllItems(allItems.value)
            if (flatItems.some(item => item.id === hashId)) {
                activeId.value = hashId
            }
        }
    })
})

// Cleanup
onUnmounted(() => {
    if (observer.value) {
        observer.value.disconnect()
    } else {
        const container = getScrollContainer()
        container.removeEventListener('scroll', handleScroll)
    }
})

// Watch for items changes
watch(() => props.items, () => {
    if (!props.autoDetect) {
        nextTick(() => {
            observer.value?.disconnect()
            createObserver()
        })
    }
}, { deep: true })

// Watch for activeId prop changes
watch(() => props.activeId, (newActiveId) => {
    if (newActiveId !== activeId.value) {
        activeId.value = newActiveId
    }
})

// Re-detect headings when content changes
const refreshItems = () => {
    if (props.autoDetect) {
        detectHeadings()
        nextTick(() => {
            observer.value?.disconnect()
            createObserver()
        })
    }
}

defineExpose({
    refreshItems,
    scrollToSection: (id: string) => scrollToSection({ preventDefault: () => { } } as Event, id),
    activeId: readonly(activeId)
})
</script>

<style scoped>
/* =============================================
   BASE SCROLLSPY COMPONENT STYLES
   ============================================= */

.base-scrollspy {
    position: relative;
}

.base-scrollspy--vertical {
    display: block;
}

.base-scrollspy--horizontal {
    display: block;
}

.base-scrollspy__list {
    list-style: none;
    margin: 0;
    padding: 0;
}

.base-scrollspy__list--vertical {
    display: flex;
    flex-direction: column;
}

.base-scrollspy__list--horizontal {
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
}

.base-scrollspy__item {
    position: relative;
}

.base-scrollspy__nested-list {
    list-style: none;
    margin: 0;
    padding: 0;
    margin-left: var(--spacing-lg);
}

.base-scrollspy__nested-item {
    position: relative;
}

.base-scrollspy__link {
    display: block;
    text-decoration: none;
    transition: var(--transition-fast);
    color: var(--color-text-secondary);
    font-weight: var(--font-weight-medium);
    outline: none;
}

.base-scrollspy__link:hover {
    color: var(--color-text-primary);
}

.base-scrollspy__link:focus {
    outline: 2px solid var(--color-cyan-custom);
    outline-offset: 2px;
}

.base-scrollspy__link--active {
    color: var(--color-cyan-custom);
    font-weight: var(--font-weight-semibold);
}

/* Size variants */
.base-scrollspy--sm .base-scrollspy__link {
    font-size: var(--font-size-sm);
    padding: var(--spacing-xs) var(--spacing-sm);
}

.base-scrollspy--md .base-scrollspy__link {
    font-size: var(--font-size-base);
    padding: var(--spacing-sm) var(--spacing-md);
}

.base-scrollspy--lg .base-scrollspy__link {
    font-size: var(--font-size-lg);
    padding: var(--spacing-md) var(--spacing-lg);
}

/* =============================================
   DEFAULT VARIANT
   ============================================= */

.base-scrollspy--default .base-scrollspy__link {
    border-left: 2px solid transparent;
    padding-left: var(--spacing-md);
}

.base-scrollspy--default .base-scrollspy__link--active {
    border-left-color: var(--color-cyan-custom);
    background-color: var(--color-cyan-custom-alpha);
}

.base-scrollspy--default .base-scrollspy__nested-list {
    border-left: 1px solid var(--color-border-secondary);
}

.base-scrollspy--default .base-scrollspy__nested-item .base-scrollspy__link {
    padding-left: var(--spacing-sm);
    border-left: none;
}

.base-scrollspy--default .base-scrollspy__nested-item .base-scrollspy__link--active {
    background-color: var(--color-cyan-custom-alpha);
    border-left: 2px solid var(--color-cyan-custom);
    padding-left: calc(var(--spacing-sm) - 2px);
}

/* =============================================
   PILLS VARIANT
   ============================================= */

.base-scrollspy--pills .base-scrollspy__link {
    border-radius: var(--border-radius-full);
    background-color: transparent;
}

.base-scrollspy--pills .base-scrollspy__link:hover {
    background-color: var(--color-bg-secondary);
}

.base-scrollspy--pills .base-scrollspy__link--active {
    background-color: var(--color-cyan-custom);
    color: var(--color-cyan-text-custom);
}

.base-scrollspy--pills .base-scrollspy__nested-list {
    margin-left: var(--spacing-md);
}

.base-scrollspy--pills .base-scrollspy__nested-item .base-scrollspy__link {
    font-size: 0.875em;
    padding: var(--spacing-xs) var(--spacing-sm);
}

/* =============================================
   TABS VARIANT
   ============================================= */

.base-scrollspy--tabs .base-scrollspy__list--horizontal {
    border-bottom: 1px solid var(--color-border-primary);
}

.base-scrollspy--tabs .base-scrollspy__link {
    border-bottom: 2px solid transparent;
    padding-bottom: calc(var(--spacing-md) - 2px);
}

.base-scrollspy--tabs .base-scrollspy__link:hover {
    border-bottom-color: var(--color-border-secondary);
}

.base-scrollspy--tabs .base-scrollspy__link--active {
    border-bottom-color: var(--color-cyan-custom);
    color: var(--color-cyan-custom);
}

.base-scrollspy--tabs .base-scrollspy__nested-list {
    display: none;
    /* Hide nested items in tabs */
}

/* =============================================
   SIDEBAR VARIANT
   ============================================= */

.base-scrollspy--sidebar {
    background-color: var(--color-bg-secondary);
    border-radius: var(--border-radius-lg);
    padding: var(--spacing-md);
}

.base-scrollspy--sidebar .base-scrollspy__link {
    border-radius: var(--border-radius-md);
    margin-bottom: var(--spacing-xs);
}

.base-scrollspy--sidebar .base-scrollspy__link:hover {
    background-color: var(--color-bg-tertiary);
}

.base-scrollspy--sidebar .base-scrollspy__link--active {
    background-color: var(--color-cyan-custom);
    color: var(--color-cyan-text-custom);
}

.base-scrollspy--sidebar .base-scrollspy__nested-list {
    margin-left: var(--spacing-lg);
    margin-top: var(--spacing-xs);
    border-left: 1px solid var(--color-border-secondary);
    padding-left: var(--spacing-md);
}

.base-scrollspy--sidebar .base-scrollspy__nested-item .base-scrollspy__link {
    font-size: 0.875em;
    padding: var(--spacing-xs) var(--spacing-sm);
}

/* =============================================
   HORIZONTAL LAYOUT
   ============================================= */

.base-scrollspy--horizontal .base-scrollspy__list--horizontal {
    gap: var(--spacing-sm);
}

.base-scrollspy--horizontal .base-scrollspy__item {
    flex-shrink: 0;
}

.base-scrollspy--horizontal .base-scrollspy__nested-list {
    display: none;
    /* Hide nested items in horizontal layout */
}

/* =============================================
   THEME SPECIFIC STYLES
   ============================================= */

/* Green hacker theme special effects */
[data-theme="green-hacker"] .base-scrollspy--default .base-scrollspy__link--active,
.green-hacker .base-scrollspy--default .base-scrollspy__link--active {
    border-left-color: var(--color-hacker-green-primary);
    background-color: rgba(0, 255, 0, 0.1);
    color: var(--color-hacker-green-primary);
    text-shadow: 0 0 5px rgba(0, 255, 0, 0.3);
}

[data-theme="green-hacker"] .base-scrollspy--pills .base-scrollspy__link--active,
.green-hacker .base-scrollspy--pills .base-scrollspy__link--active {
    background-color: var(--color-hacker-green-primary);
    color: var(--color-hacker-black);
    box-shadow: 0 0 10px rgba(0, 255, 0, 0.3);
}

[data-theme="green-hacker"] .base-scrollspy--tabs .base-scrollspy__link--active,
.green-hacker .base-scrollspy--tabs .base-scrollspy__link--active {
    border-bottom-color: var(--color-hacker-green-primary);
    color: var(--color-hacker-green-primary);
    text-shadow: 0 0 5px rgba(0, 255, 0, 0.3);
}

[data-theme="green-hacker"] .base-scrollspy--sidebar,
.green-hacker .base-scrollspy--sidebar {
    background-color: var(--color-hacker-darker);
    border: 1px solid var(--color-hacker-green-dark);
}

[data-theme="green-hacker"] .base-scrollspy--sidebar .base-scrollspy__link--active,
.green-hacker .base-scrollspy--sidebar .base-scrollspy__link--active {
    background-color: var(--color-hacker-green-primary);
    color: var(--color-hacker-black);
    box-shadow: 0 0 10px rgba(0, 255, 0, 0.3);
}

/* =============================================
   RESPONSIVE DESIGN
   ============================================= */

@media (max-width: 768px) {
    .base-scrollspy--horizontal .base-scrollspy__list--horizontal {
        flex-direction: column;
    }

    .base-scrollspy--tabs .base-scrollspy__list--horizontal {
        flex-direction: column;
        border-bottom: none;
    }

    .base-scrollspy--tabs .base-scrollspy__link {
        border-bottom: none;
        border-left: 2px solid transparent;
        padding-left: var(--spacing-md);
    }

    .base-scrollspy--tabs .base-scrollspy__link--active {
        border-left-color: var(--color-cyan-custom);
        border-bottom-color: transparent;
    }

    .base-scrollspy__nested-list {
        margin-left: var(--spacing-md);
    }
}

@media (max-width: 480px) {

    .base-scrollspy--sm .base-scrollspy__link,
    .base-scrollspy--md .base-scrollspy__link,
    .base-scrollspy--lg .base-scrollspy__link {
        padding: var(--spacing-sm) var(--spacing-md);
        font-size: var(--font-size-sm);
    }

    .base-scrollspy--sidebar {
        padding: var(--spacing-sm);
    }

    .base-scrollspy__nested-list {
        margin-left: var(--spacing-sm);
    }
}

/* =============================================
   ACCESSIBILITY
   ============================================= */

/* High contrast mode */
@media (prefers-contrast: high) {
    .base-scrollspy--default .base-scrollspy__link {
        border-left-width: 3px;
    }

    .base-scrollspy--tabs .base-scrollspy__link {
        border-bottom-width: 3px;
    }

    .base-scrollspy__link--active {
        font-weight: var(--font-weight-bold);
    }
}

/* Reduced motion */
@media (prefers-reduced-motion: reduce) {
    .base-scrollspy__link {
        transition: none;
    }
}
</style>