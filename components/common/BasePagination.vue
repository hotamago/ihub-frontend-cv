<template>
    <nav class="base-pagination" :class="paginationClasses" role="navigation" :aria-label="ariaLabel">
        <div v-if="showInfo && !compact" class="base-pagination__info">
            <slot name="info" :currentPage="currentPage" :totalPages="totalPages" :totalItems="totalItems"
                :pageSize="pageSize" :startItem="startItem" :endItem="endItem">
                <span class="base-pagination__info-text">
                    {{ infoText }}
                </span>
            </slot>
        </div>

        <div class="base-pagination__controls">
            <!-- Page size selector -->
            <div v-if="showPageSize && !compact" class="base-pagination__page-size">
                <slot name="page-size" :pageSize="pageSize" :pageSizeOptions="pageSizeOptions"
                    :onPageSizeChange="handlePageSizeChange">
                    <label class="base-pagination__page-size-label">
                        {{ pageSizeLabel }}
                        <select v-model="currentPageSize" @change="handlePageSizeChange"
                            class="base-pagination__page-size-select" :disabled="disabled">
                            <option v-for="size in pageSizeOptions" :key="size" :value="size">
                                {{ size }}
                            </option>
                        </select>
                    </label>
                </slot>
            </div>

            <!-- Navigation controls -->
            <div class="base-pagination__nav">
                <!-- First page button -->
                <button v-if="showFirstLast && !compact" type="button" :disabled="disabled || isFirstPage"
                    @click="goToPage(1)" class="base-pagination__button base-pagination__button--first"
                    :aria-label="firstPageLabel">
                    <slot name="first-icon">
                        <Icon name="heroicons:chevron-double-left" class="base-pagination__icon" />
                    </slot>
                </button>

                <!-- Previous page button -->
                <button v-if="!compact || showPrevNext" type="button" :disabled="disabled || isFirstPage"
                    @click="goToPreviousPage" class="base-pagination__button base-pagination__button--prev"
                    :aria-label="previousPageLabel">
                    <slot name="prev-icon">
                        <Icon name="heroicons:chevron-left" class="base-pagination__icon" />
                    </slot>
                    <span v-if="!compact" class="base-pagination__button-text">{{ previousText }}</span>
                </button>

                <!-- Page numbers -->
                <div v-if="!compact" class="base-pagination__pages">
                    <button v-for="page in visiblePages" :key="page" type="button" @click="goToPage(page)"
                        :disabled="disabled" :class="getPageButtonClasses(page)" :aria-label="getPageAriaLabel(page)"
                        :aria-current="page === currentPage ? 'page' : undefined">
                        {{ page }}
                    </button>
                </div>

                <!-- Compact page info -->
                <div v-else class="base-pagination__compact-info">
                    <span class="base-pagination__compact-text">
                        {{ currentPage }} / {{ totalPages }}
                    </span>
                </div>

                <!-- Next page button -->
                <button v-if="!compact || showPrevNext" type="button" :disabled="disabled || isLastPage"
                    @click="goToNextPage" class="base-pagination__button base-pagination__button--next"
                    :aria-label="nextPageLabel">
                    <span v-if="!compact" class="base-pagination__button-text">{{ nextText }}</span>
                    <slot name="next-icon">
                        <Icon name="heroicons:chevron-right" class="base-pagination__icon" />
                    </slot>
                </button>

                <!-- Last page button -->
                <button v-if="showFirstLast && !compact" type="button" :disabled="disabled || isLastPage"
                    @click="goToPage(totalPages)" class="base-pagination__button base-pagination__button--last"
                    :aria-label="lastPageLabel">
                    <slot name="last-icon">
                        <Icon name="heroicons:chevron-double-right" class="base-pagination__icon" />
                    </slot>
                </button>
            </div>
        </div>
    </nav>
</template>

<script setup lang="ts">
interface BasePaginationProps {
    currentPage?: number
    totalItems?: number
    pageSize?: number
    pageSizeOptions?: number[]
    maxVisiblePages?: number
    showInfo?: boolean
    showPageSize?: boolean
    showFirstLast?: boolean
    showPrevNext?: boolean
    compact?: boolean
    disabled?: boolean
    variant?: 'default' | 'outlined' | 'minimal'
    size?: 'sm' | 'md' | 'lg'
    ariaLabel?: string
    firstPageLabel?: string
    lastPageLabel?: string
    previousPageLabel?: string
    nextPageLabel?: string
    pageSizeLabel?: string
    previousText?: string
    nextText?: string
}

// eslint-disable-next-line @typescript-eslint/unified-signatures
interface BasePaginationEmits {
    (e: 'update:currentPage' | 'page-change', page: number): void
    (e: 'update:pageSize' | 'page-size-change', size: number): void
}

const props = withDefaults(defineProps<BasePaginationProps>(), {
    currentPage: 1,
    totalItems: 0,
    pageSize: 10,
    pageSizeOptions: () => [10, 25, 50, 100],
    maxVisiblePages: 7,
    showInfo: true,
    showPageSize: true,
    showFirstLast: true,
    showPrevNext: true,
    compact: false,
    disabled: false,
    variant: 'default',
    size: 'md',
    ariaLabel: 'Pagination Navigation',
    firstPageLabel: 'Go to first page',
    lastPageLabel: 'Go to last page',
    previousPageLabel: 'Go to previous page',
    nextPageLabel: 'Go to next page',
    pageSizeLabel: 'Items per page:',
    previousText: 'Previous',
    nextText: 'Next'
})

const emit = defineEmits<BasePaginationEmits>()

const currentPageSize = ref(props.pageSize)

const totalPages = computed(() => {
    return Math.ceil(props.totalItems / currentPageSize.value) || 1
})

const isFirstPage = computed(() => {
    return props.currentPage <= 1
})

const isLastPage = computed(() => {
    return props.currentPage >= totalPages.value
})

const startItem = computed(() => {
    return (props.currentPage - 1) * currentPageSize.value + 1
})

const endItem = computed(() => {
    return Math.min(props.currentPage * currentPageSize.value, props.totalItems)
})

const infoText = computed(() => {
    if (props.totalItems === 0) {
        return 'No items to display'
    }
    return `Showing ${startItem.value} to ${endItem.value} of ${props.totalItems} items`
})

const paginationClasses = computed(() => [
    'base-pagination--' + props.variant,
    'base-pagination--' + props.size,
    {
        'base-pagination--compact': props.compact,
        'base-pagination--disabled': props.disabled
    }
])

const visiblePages = computed(() => {
    const pages: number[] = []
    const maxVisible = props.maxVisiblePages
    const total = totalPages.value
    const current = props.currentPage

    if (total <= maxVisible) {
        // Show all pages
        for (let i = 1; i <= total; i++) {
            pages.push(i)
        }
    } else {
        // Calculate visible range
        const sidePages = Math.floor(maxVisible / 2)
        let start = Math.max(1, current - sidePages)
        let end = Math.min(total, current + sidePages)

        // Adjust range if we're near the beginning or end
        if (end - start < maxVisible - 1) {
            if (start === 1) {
                end = Math.min(total, start + maxVisible - 1)
            } else {
                start = Math.max(1, end - maxVisible + 1)
            }
        }

        // Add first page and ellipsis if needed
        if (start > 1) {
            pages.push(1)
            if (start > 2) {
                pages.push(-1) // Ellipsis placeholder
            }
        }

        // Add visible pages
        for (let i = start; i <= end; i++) {
            pages.push(i)
        }

        // Add ellipsis and last page if needed
        if (end < total) {
            if (end < total - 1) {
                pages.push(-2) // Ellipsis placeholder
            }
            pages.push(total)
        }
    }

    return pages
})

const getPageButtonClasses = (page: number) => {
    return [
        'base-pagination__button',
        'base-pagination__button--page',
        {
            'base-pagination__button--current': page === props.currentPage,
            'base-pagination__button--ellipsis': page < 0
        }
    ]
}

const getPageAriaLabel = (page: number) => {
    if (page < 0) {
        return 'More pages'
    }
    return page === props.currentPage ? `Current page, page ${page}` : `Go to page ${page}`
}

const goToPage = (page: number) => {
    if (props.disabled || page < 1 || page > totalPages.value || page === props.currentPage) {
        return
    }

    emit('update:currentPage', page)
    emit('page-change', page)
}

const goToNextPage = () => {
    goToPage(props.currentPage + 1)
}

const goToPreviousPage = () => {
    goToPage(props.currentPage - 1)
}

const goToFirstPage = () => {
    goToPage(1)
}

const goToLastPage = () => {
    goToPage(totalPages.value)
}

const handlePageSizeChange = () => {
    emit('update:pageSize', currentPageSize.value)
    emit('page-size-change', currentPageSize.value)

    // Adjust current page if necessary
    const newTotalPages = Math.ceil(props.totalItems / currentPageSize.value)
    if (props.currentPage > newTotalPages) {
        emit('update:currentPage', Math.max(1, newTotalPages))
        emit('page-change', Math.max(1, newTotalPages))
    }
}

// Watch for pageSize prop changes
watch(() => props.pageSize, (newPageSize) => {
    currentPageSize.value = newPageSize
})

defineExpose({
    goToPage,
    goToNextPage,
    goToPreviousPage,
    goToFirstPage,
    goToLastPage,
    totalPages,
    isFirstPage,
    isLastPage
})
</script>

<style scoped>
/* =============================================
   BASE PAGINATION COMPONENT STYLES
   ============================================= */

.base-pagination {
    display: flex;
    flex-direction: column;
    gap: var(--spacing-md);
    align-items: center;
    width: 100%;
}

.base-pagination__info {
    text-align: center;
}

.base-pagination__info-text {
    font-size: var(--font-size-sm);
    color: var(--color-text-secondary);
}

.base-pagination__controls {
    display: flex;
    flex-direction: column;
    gap: var(--spacing-md);
    align-items: center;
    width: 100%;
}

.base-pagination__page-size {
    display: flex;
    align-items: center;
}

.base-pagination__page-size-label {
    display: flex;
    align-items: center;
    gap: var(--spacing-sm);
    font-size: var(--font-size-sm);
    color: var(--color-text-secondary);
}

.base-pagination__page-size-select {
    padding: var(--spacing-xs) var(--spacing-sm);
    border: 1px solid var(--color-border-primary);
    border-radius: var(--border-radius-md);
    background-color: var(--color-bg-primary);
    color: var(--color-text-primary);
    font-size: var(--font-size-sm);
    transition: var(--transition-fast);
}

.base-pagination__page-size-select:focus {
    outline: 2px solid var(--color-cyan-custom);
    outline-offset: 2px;
    border-color: var(--color-cyan-custom);
}

.base-pagination__nav {
    display: flex;
    align-items: center;
    gap: var(--spacing-xs);
}

.base-pagination__pages {
    display: flex;
    align-items: center;
    gap: var(--spacing-xs);
}

.base-pagination__button {
    display: flex;
    align-items: center;
    justify-content: center;
    border: none;
    background: none;
    cursor: pointer;
    border-radius: var(--border-radius-md);
    transition: var(--transition-fast);
    color: var(--color-text-primary);
    font-size: inherit;
    font-family: inherit;
    font-weight: var(--font-weight-medium);
}

.base-pagination__button:focus {
    outline: 2px solid var(--color-cyan-custom);
    outline-offset: 2px;
}

.base-pagination__button:disabled {
    opacity: 0.5;
    cursor: not-allowed;
}

/* Button variants */
.base-pagination--default .base-pagination__button {
    background-color: var(--color-bg-primary);
    border: 1px solid var(--color-border-primary);
}

.base-pagination--default .base-pagination__button:hover:not(:disabled) {
    background-color: var(--color-bg-secondary);
    border-color: var(--color-border-secondary);
}

.base-pagination--outlined .base-pagination__button {
    background-color: transparent;
    border: 1px solid var(--color-border-primary);
}

.base-pagination--outlined .base-pagination__button:hover:not(:disabled) {
    background-color: var(--color-bg-secondary);
    border-color: var(--color-border-secondary);
}

.base-pagination--minimal .base-pagination__button {
    background-color: transparent;
    border: none;
}

.base-pagination--minimal .base-pagination__button:hover:not(:disabled) {
    background-color: var(--color-bg-secondary);
}

/* Button sizes */
.base-pagination--sm .base-pagination__button {
    min-width: 2rem;
    height: 2rem;
    padding: 0 var(--spacing-xs);
    font-size: var(--font-size-sm);
}

.base-pagination--md .base-pagination__button {
    min-width: 2.5rem;
    height: 2.5rem;
    padding: 0 var(--spacing-sm);
    font-size: var(--font-size-base);
}

.base-pagination--lg .base-pagination__button {
    min-width: 3rem;
    height: 3rem;
    padding: 0 var(--spacing-md);
    font-size: var(--font-size-lg);
}

/* Current page button */
.base-pagination__button--current {
    background-color: var(--color-cyan-custom) !important;
    color: var(--color-cyan-text-custom) !important;
    border-color: var(--color-cyan-custom) !important;
}

.base-pagination__button--current:hover:not(:disabled) {
    background-color: var(--color-cyan-custom-hover) !important;
}

/* Ellipsis button */
.base-pagination__button--ellipsis {
    cursor: default;
    pointer-events: none;
}

.base-pagination__button--ellipsis::before {
    content: '...';
}

.base-pagination__icon {
    width: 1rem;
    height: 1rem;
}

.base-pagination__button-text {
    margin: 0 var(--spacing-xs);
}

.base-pagination__compact-info {
    display: flex;
    align-items: center;
    padding: 0 var(--spacing-md);
}

.base-pagination__compact-text {
    font-size: var(--font-size-sm);
    color: var(--color-text-secondary);
    white-space: nowrap;
}

/* Compact layout */
.base-pagination--compact .base-pagination__controls {
    flex-direction: row;
    justify-content: center;
}

.base-pagination--compact .base-pagination__nav {
    gap: var(--spacing-sm);
}

/* Disabled state */
.base-pagination--disabled {
    opacity: 0.6;
    pointer-events: none;
}

/* Green hacker theme special effects */
[data-theme="green-hacker"] .base-pagination--default .base-pagination__button,
.green-hacker .base-pagination--default .base-pagination__button {
    background-color: var(--color-hacker-black);
    border-color: var(--color-hacker-green-dark);
    color: var(--color-hacker-green-secondary);
}

[data-theme="green-hacker"] .base-pagination--default .base-pagination__button:hover:not(:disabled),
.green-hacker .base-pagination--default .base-pagination__button:hover:not(:disabled) {
    background-color: rgba(0, 255, 0, 0.1);
    border-color: var(--color-hacker-green-secondary);
}

[data-theme="green-hacker"] .base-pagination__button--current,
.green-hacker .base-pagination__button--current {
    background-color: var(--color-hacker-green-primary) !important;
    color: var(--color-hacker-black) !important;
    border-color: var(--color-hacker-green-primary) !important;
    box-shadow: 0 0 10px rgba(0, 255, 0, 0.3);
}

[data-theme="green-hacker"] .base-pagination__page-size-select,
.green-hacker .base-pagination__page-size-select {
    background-color: var(--color-hacker-black);
    border-color: var(--color-hacker-green-dark);
    color: var(--color-hacker-green-secondary);
}

[data-theme="green-hacker"] .base-pagination__page-size-select:focus,
.green-hacker .base-pagination__page-size-select:focus {
    border-color: var(--color-hacker-green-primary);
    box-shadow: 0 0 5px rgba(0, 255, 0, 0.3);
}

/* Responsive design */
@media (max-width: 768px) {
    .base-pagination {
        gap: var(--spacing-sm);
    }

    .base-pagination__controls {
        gap: var(--spacing-sm);
    }

    .base-pagination__nav {
        flex-wrap: wrap;
        justify-content: center;
    }

    .base-pagination__pages {
        gap: var(--spacing-xs);
    }

    .base-pagination--sm .base-pagination__button,
    .base-pagination--md .base-pagination__button,
    .base-pagination--lg .base-pagination__button {
        min-width: 2.75rem;
        height: 2.75rem;
        min-height: 44px;
        /* Minimum touch target size */
    }

    .base-pagination__button-text {
        display: none;
    }
}

@media (max-width: 480px) {
    .base-pagination__controls {
        flex-direction: column;
        gap: var(--spacing-sm);
    }

    .base-pagination--compact .base-pagination__controls {
        flex-direction: row;
    }

    .base-pagination__pages {
        flex-wrap: wrap;
        justify-content: center;
        max-width: 100%;
    }
}

/* High contrast mode */
@media (prefers-contrast: high) {
    .base-pagination__button {
        border-width: 2px;
    }

    .base-pagination__page-size-select {
        border-width: 2px;
    }
}

/* Reduced motion */
@media (prefers-reduced-motion: reduce) {

    .base-pagination__button,
    .base-pagination__page-size-select {
        transition: none;
    }
}
</style>