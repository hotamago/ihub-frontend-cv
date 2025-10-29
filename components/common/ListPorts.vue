<template>
    <section class="list-ports" :class="sectionClasses">
        <h2 v-if="showTitle" class="list-ports__title">{{ title }}</h2>

        <div class="list-ports__container">
            <!-- Sidebar Filters -->
            <aside v-if="sidebarVisible" class="list-ports__sidebar" :class="sidebarClasses">
                <!-- Custom Filters -->
                <div v-for="filter in customFilters" :key="filter.key" class="list-ports__filter-group">
                    <label class="list-ports__filter-label">{{ filter.label }}</label>

                    <!-- Checkbox Filter -->
                    <ul v-if="filter.type === 'checkbox'" class="list-ports__filter-list">
                        <li v-for="option in filter.options" :key="option.value" class="list-ports__filter-item">
                            <input type="checkbox" :id="`${filter.key}-${option.value}`" :value="option.value"
                                v-model="filterValues[filter.key]" @change="handleFilterChange"
                                class="list-ports__checkbox">
                            <label :for="`${filter.key}-${option.value}`" class="list-ports__checkbox-label">
                                {{ option.label }}
                            </label>
                        </li>
                    </ul>

                    <!-- Select Filter -->
                    <select v-else-if="filter.type === 'select'" v-model="filterValues[filter.key]"
                        @change="handleFilterChange" class="list-ports__select">
                        <option value="">{{ $t('listPorts.filters.all') }}</option>
                        <option v-for="option in filter.options" :key="option.value" :value="option.value">
                            {{ option.label }}
                        </option>
                    </select>

                    <!-- Custom Filter Component -->
                    <component v-else-if="filter.component" :is="filter.component" v-model="filterValues[filter.key]"
                        :options="filter.options" @change="handleFilterChange" />
                </div>
            </aside>

            <!-- Main Content -->
            <div class="list-ports__main" :class="mainClasses">
                <!-- Header Controls -->
                <div v-if="showHeader" class="list-ports__header">
                    <div class="list-ports__header-left">
                        <h3 v-if="showSectionTitle" class="list-ports__section-title">
                            {{ currentSectionTitle }}
                        </h3>
                    </div>

                    <div v-if="showControls" class="list-ports__header-right">
                        <!-- Filter Toggle Button -->
                        <button v-if="showFilterToggle" @click="toggleSidebar" class="list-ports__filter-toggle"
                            :class="{ 'list-ports__filter-toggle--active': sidebarVisible }">
                            <Icon name="heroicons:funnel" class="list-ports__icon" />
                            {{ $t('listPorts.controls.filter') }}
                        </button>

                        <!-- Search Input -->
                        <div v-if="showSearch" class="list-ports__search">
                            <input type="text" v-model="searchQuery" @input="handleSearch"
                                :placeholder="$t('listPorts.controls.searchPlaceholder')"
                                class="list-ports__search-input">
                            <Icon name="heroicons:magnifying-glass" class="list-ports__search-icon" />
                        </div>
                    </div>
                </div>

                <!-- Content Sections -->
                <div class="list-ports__content">
                    <div v-if="filteredItems.length > 0" class="list-ports__section">
                        <div class="list-ports__grid">
                            <div v-for="item in filteredItems" :key="item.id" class="list-ports__card"
                                @click="handleItemClick(item)">
                                <div class="list-ports__card-image">
                                    <NuxtImg :src="item.image || '/images/lessons/thumbnail_default.svg'"
                                        :alt="item.title" class="list-ports__card-img" loading="lazy" />
                                </div>
                                <!-- Badge time (upcoming, during, past) -->
                                <div class="list-ports__card-badge" :class="`list-ports__card-badge--${item.status}`">
                                    {{ $t(`listPorts.sections.${item.status}`) }}
                                </div>
                                <div class="list-ports__card-content">
                                    <div class="list-ports__card-meta">
                                        {{ item.location }} &nbsp; {{ formatDate(item.date) }}
                                    </div>
                                    <h5 class="list-ports__card-title">{{ item.title }}</h5>
                                    <p class="list-ports__card-description">{{ item.description }}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Empty State -->
                    <div v-if="!hasItems" class="list-ports__empty">
                        <Icon name="heroicons:inbox" class="list-ports__empty-icon" />
                        <p class="list-ports__empty-text">{{ $t('listPorts.empty.noItems') }}</p>
                    </div>
                </div>

                <!-- Pagination -->
                <BasePagination v-if="showPagination && totalItems > 0" v-model:current-page="currentPage"
                    v-model:page-size="pageSize" :total-items="totalItems" :page-size-options="pageSizeOptions"
                    @page-change="handlePageChange" @page-size-change="handlePageSizeChange"
                    class="list-ports__pagination" />
            </div>
        </div>
    </section>
</template>

<script setup lang="ts">
import { useI18nHelpers } from '~/composables/useI18nHelpers'
import type { Component } from 'vue'

// Types
interface ListPortsItem {
    id: string
    title: string
    description: string
    image?: string
    location: string
    date: string
    university?: string
    club?: string
    status: 'upcoming' | 'during' | 'past'
    [key: string]: string | number | boolean | string[] | undefined // Allow additional properties for custom filters
}

interface FilterOption {
    value: string
    label: string
}

interface CustomFilter {
    key: string
    label: string
    type: 'checkbox' | 'select' | 'custom'
    options: FilterOption[]
    component?: Component // Vue component for custom filter
    filterFunction?: (item: ListPortsItem, value: string | string[] | number | boolean) => boolean // Lambda function for filtering
}

interface ListPortsProps {
    // Content
    title?: string
    items?: ListPortsItem[]

    // Visibility Controls
    showTitle?: boolean
    showSidebar?: boolean
    showHeader?: boolean
    showControls?: boolean
    showFilterToggle?: boolean
    showSearch?: boolean
    showPagination?: boolean
    showSectionHeaders?: boolean
    showSectionTitle?: boolean

    // Custom Filters
    customFilters?: CustomFilter[]

    // Section Visibility
    showUpcomingSection?: boolean
    showDuringSection?: boolean
    showPastSection?: boolean

    // Pagination
    pageSize?: number
    pageSizeOptions?: number[]

    // Layout
    sidebarWidth?: string
    gridColumns?: number

    // Styling
    variant?: 'default' | 'compact' | 'minimal'
    size?: 'sm' | 'md' | 'lg'
}

interface ListPortsEmits {
    (e: 'item-click', item: ListPortsItem): void
    (e: 'filter-change', filters: Record<string, string | string[] | number | boolean | undefined>): void
    (e: 'search', query: string): void
    (e: 'page-change' | 'page-size-change', value: number): void
}

// Props with defaults
const props = withDefaults(defineProps<ListPortsProps>(), {
    title: 'Competition',
    items: () => [],
    showTitle: true,
    showSidebar: true,
    showHeader: true,
    showControls: true,
    showFilterToggle: true,
    showSearch: true,
    showPagination: true,
    showSectionHeaders: true,
    showSectionTitle: true,
    showUpcomingSection: true,
    showDuringSection: true,
    showPastSection: false,
    customFilters: () => [],
    pageSize: 9,
    pageSizeOptions: () => [9, 18, 27, 36],
    sidebarWidth: '12rem',
    gridColumns: 3,
    variant: 'default',
    size: 'md'
})

const emit = defineEmits<ListPortsEmits>()

// Composables
const { t } = useI18nHelpers()

// Reactive state
const sidebarVisible = ref(props.showSidebar)
const searchQuery = ref('')
const currentPage = ref(1)
const pageSize = ref(props.pageSize)

// Custom filter values
const filterValues = ref<Record<string, string | string[] | number | boolean | undefined>>({})

// Initialize custom filter values
watch(() => props.customFilters, (filters) => {
    filters.forEach(filter => {
        if (!(filter.key in filterValues.value)) {
            filterValues.value[filter.key] = filter.type === 'checkbox' ? [] : ''
        }
    })
}, { immediate: true })

// Computed properties
const sectionClasses = computed(() => [
    'list-ports',
    `list-ports--${props.variant}`,
    `list-ports--${props.size}`,
    {
        'list-ports--no-sidebar': !props.showSidebar || !sidebarVisible.value
    }
])

const sidebarClasses = computed(() => [
    'list-ports__sidebar',
    {
        'list-ports__sidebar--hidden': !sidebarVisible.value
    }
])

const mainClasses = computed(() => [
    'list-ports__main',
    {
        'list-ports__main--full': !props.showSidebar || !sidebarVisible.value
    }
])

const currentSectionTitle = computed(() => {
    return t('listPorts.sections.all')
})

// Helper function to apply filters
const applyFilters = (items: ListPortsItem[]) => {
    let filteredItems = [...items]

    // Apply search filter
    if (searchQuery.value) {
        const query = searchQuery.value.toLowerCase()
        filteredItems = filteredItems.filter(item =>
            item.title.toLowerCase().includes(query) ||
            item.description.toLowerCase().includes(query) ||
            item.location.toLowerCase().includes(query)
        )
    }

    // Apply custom filters
    props.customFilters.forEach(filter => {
        const value = filterValues.value[filter.key]
        if (value && (Array.isArray(value) ? value.length > 0 : (typeof value === 'string' ? value !== '' : true))) {
            if (filter.filterFunction) {
                filteredItems = filteredItems.filter(item => filter.filterFunction!(item, value))
            } else {
                // Default filter logic based on type
                if (filter.type === 'checkbox' && Array.isArray(value)) {
                    filteredItems = filteredItems.filter(item => {
                        const itemValue = item[filter.key]
                        return value.some(v => {
                            if (typeof itemValue === 'string' && typeof v === 'string') {
                                return itemValue.toLowerCase() === v.toLowerCase()
                            }
                            return itemValue === v
                        })
                    })
                } else if (filter.type === 'select') {
                    filteredItems = filteredItems.filter(item => {
                        const itemValue = item[filter.key]
                        if (typeof value === 'string' && typeof itemValue === 'string') {
                            return itemValue.toLowerCase() === value.toLowerCase()
                        }
                        return itemValue === value
                    })
                }
            }
        }
    })

    return filteredItems
}

// Filter and search items
const filteredItems = computed(() => {
    const items = applyFilters(props.items)

    // Paginate items
    const start = (currentPage.value - 1) * pageSize.value
    const end = start + pageSize.value
    return items.slice(start, end)
})

const hasItems = computed(() => {
    return filteredItems.value.length > 0
})

const totalItems = computed(() => {
    return applyFilters(props.items).length
})

// Methods
const formatDate = (dateString: string): string => {
    try {
        const date = new Date(dateString)
        return date.toLocaleDateString()
    } catch {
        return dateString
    }
}

const toggleSidebar = () => {
    sidebarVisible.value = !sidebarVisible.value
}

const handleFilterChange = () => {
    currentPage.value = 1 // Reset to first page when filters change

    // Combine custom and legacy filter values
    const allFilters = {
        ...filterValues.value,
    }

    emit('filter-change', allFilters)
}

const handleSearch = () => {
    currentPage.value = 1 // Reset to first page when searching
    emit('search', searchQuery.value)
}

const handleItemClick = (item: ListPortsItem) => {
    emit('item-click', item)
}

const handlePageChange = (page: number) => {
    currentPage.value = page
    emit('page-change', page)
}

const handlePageSizeChange = (size: number) => {
    pageSize.value = size
    currentPage.value = 1 // Reset to first page when changing page size
    emit('page-size-change', size)
}

// Watch for external items changes to reset pagination
watch(() => props.items, () => {
    currentPage.value = 1
}, { deep: true })
</script>

<style scoped>
@reference "tailwindcss";
@reference "@/assets/css/variables.css";

.list-ports {
    @apply px-8 py-8;
    background-color: var(--color-bg-primary);
}

.list-ports--compact {
    @apply px-4 py-4;
}

.list-ports--minimal {
    @apply px-2 py-2;
}

.list-ports--sm {
    @apply text-sm;
}

.list-ports--lg {
    @apply text-lg;
}

.list-ports__title {
    @apply text-4xl font-black mb-2;
    color: var(--color-text-primary);
}

.list-ports--sm .list-ports__title {
    @apply text-2xl;
}

.list-ports--lg .list-ports__title {
    @apply text-5xl;
}

.list-ports__container {
    @apply flex flex-col md:flex-row md:space-x-8;
}

.list-ports__sidebar {
    @apply w-full md:w-48 mb-6 md:mb-0 transition-all duration-300 ease-in-out;
}

.list-ports__sidebar--hidden {
    @apply md:w-0 md:opacity-0 md:overflow-hidden;
}

.list-ports__main {
    @apply flex-1;
}

.list-ports__main--full {
    @apply md:ml-0;
}

.list-ports__filter-group {
    @apply mb-4;
}

.list-ports__filter-label {
    @apply block font-semibold mb-1;
    color: var(--color-text-primary);
}

.list-ports__filter-list {
    @apply space-y-1 text-sm;
}

.list-ports__filter-item {
    @apply flex items-center;
}

.list-ports__checkbox {
    @apply mr-2 h-4 w-4 rounded focus:ring-2;
    border-color: var(--color-border-primary);
    color: var(--color-text-primary);
}

.list-ports__checkbox:focus {
    border-color: var(--color-border-primary);
}

.list-ports__checkbox-label {
    @apply cursor-pointer;
    color: var(--color-text-secondary);
}

.list-ports__select {
    @apply w-full border rounded px-2 py-1 text-sm focus:ring-2;
    color: var(--color-text-primary);
    border-color: var(--color-border-primary);
}

.list-ports__checkbox-label:hover {
    border-color: var(--color-border-primary);
}

.list-ports__header {
    @apply flex items-center justify-between mb-4;
}

.list-ports__section-title {
    @apply font-bold text-lg;
    color: var(--color-text-primary);
}

.list-ports__header-right {
    @apply flex items-center space-x-2;
}

.list-ports__filter-toggle {
    @apply flex items-center space-x-1 transition-colors duration-200 px-3 py-1 rounded-md;
    background-color: var(--color-bg-secondary);
    color: var(--color-text-primary);
}

.list-ports__filter-toggle--active {
    background-color: var(--color-primary-50);
    color: var(--color-text-primary);
}

.list-ports__icon {
    @apply w-5 h-5;
}

.list-ports__search {
    @apply relative;
}

.list-ports__search-input {
    @apply border rounded px-2 py-1 text-sm pl-8 focus:ring-2;
    color: var(--color-text-primary);
    border-color: var(--color-border-primary);
}

.list-ports__search-icon {
    @apply w-4 h-4 absolute left-2 top-2;
    color: var(--color-text-tertiary);
}

.list-ports__content {
    @apply space-y-8;
}

.list-ports__section {
    @apply space-y-4;
}

.list-ports__section-header {
    @apply font-bold text-lg;
    color: var(--color-text-primary);
}

.list-ports__grid {
    @apply grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6;
}

.list-ports--compact .list-ports__grid {
    @apply gap-4;
}

.list-ports__card {
    @apply rounded-lg shadow p-3 cursor-pointer transition-all duration-200 hover:shadow-lg hover:scale-105 scale-100;
    background-color: var(--color-bg-primary);
}

.list-ports__card-image {
    @apply relative;
}

.list-ports__card-img {
    @apply w-full h-32 object-cover rounded;
}

.list-ports__card-badge {
    @apply absolute top-2 right-2 px-2 py-1 text-xs font-semibold rounded-full;
}

.list-ports__card-badge--upcoming {
    background-color: var(--color-success-500);
    color: var(--color-text-primary);
    border: 1px solid var(--color-success-500);
}

.list-ports__card-badge--during {
    background-color: var(--color-warning-500);
    color: var(--color-text-primary);
    border: 1px solid var(--color-warning-500);
}

.list-ports__card-badge--past {
    background-color: var(--color-text-tertiary);
    color: var(--color-text-primary);
    border: 1px solid var(--color-text-tertiary);
}

.list-ports__card-content {
    @apply mt-2;
}

.list-ports__card-meta {
    @apply text-xs;
    color: var(--color-text-tertiary);
}

.list-ports__card-title {
    @apply font-bold mt-1;
    color: var(--color-text-primary);
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
}

.list-ports__card-description {
    @apply text-xs mt-1;
    color: var(--color-text-secondary);
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
}

.list-ports__empty {
    @apply flex flex-col items-center justify-center py-12 text-center;
}

.list-ports__empty-icon {
    @apply w-16 h-16 mb-4;
    color: var(--color-text-disabled);
}

.list-ports__empty-text {
    @apply text-lg;
    color: var(--color-text-secondary);
}

.list-ports__pagination {
    @apply mt-8;
}

/* Responsive adjustments */
@media (max-width: 768px) {
    .list-ports__grid {
        @apply grid-cols-1;
    }

    .list-ports__header {
        @apply flex-col space-y-2 items-start;
    }

    .list-ports__header-right {
        @apply w-full justify-between;
    }
}

/* Theme support is handled automatically by CSS variables in variables.css */
</style>
