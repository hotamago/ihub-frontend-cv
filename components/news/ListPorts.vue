<template>
    <section class="news-list-port">
        <h2 v-if="props.showTitle" class="news-list-port__title">{{ props.title }}</h2>
        <div class="news-list-port__controls">
            <div v-if="props.showSearch" class="news-list-port__search">
                <input type="text" v-model="searchQuery" :placeholder="$t('news.search.placeholder')"
                    class="news-list-port__search-input" @input="handleSearch" />
                <Icon name="heroicons:magnifying-glass" class="news-list-port__search-icon" />
            </div>
            <button v-if="showFilterToggle" @click="toggleSidebar" class="news-list-port__filter-toggle"
                :class="{ 'news-list-port__filter-toggle--active': sidebarVisible }">
                <Icon name="heroicons:funnel" class="news-list-port__icon" />
                {{ $t('news.controls.filter') }}
            </button>
            <slot name="filters"></slot>
        </div>
        <div class="news-list-port__container">
            <!-- Sidebar Filters -->
            <aside v-if="sidebarVisible" class="news-list-port__sidebar">
                <!-- Custom Filters -->
                <div v-for="filter in customFilters" :key="filter.key" class="news-list-port__filter-group">
                    <label class="news-list-port__filter-label">{{ filter.label }}</label>

                    <!-- Checkbox Filter -->
                    <ul v-if="filter.type === 'checkbox'" class="news-list-port__filter-list">
                        <li v-for="option in filter.options" :key="option.value" class="news-list-port__filter-item">
                            <input type="checkbox" :id="`${filter.key}-${option.value}`" :value="option.value"
                                v-model="filterValues[filter.key]" @change="handleFilterChange"
                                class="news-list-port__checkbox">
                            <label :for="`${filter.key}-${option.value}`" class="news-list-port__checkbox-label">
                                {{ option.label }}
                            </label>
                        </li>
                    </ul>

                    <!-- Select Filter -->
                    <select v-else-if="filter.type === 'select'" v-model="filterValues[filter.key]"
                        @change="handleFilterChange" class="news-list-port__select">
                        <option value="">{{ $t('news.filters.all') }}</option>
                        <option v-for="option in filter.options" :key="option.value" :value="option.value">
                            {{ option.label }}
                        </option>
                    </select>

                    <!-- Custom Filter Component -->
                    <component v-else-if="filter.component" :is="filter.component" v-model="filterValues[filter.key]"
                        :options="filter.options" @change="handleFilterChange" />
                </div>

                <!-- Legacy Filters (for backward compatibility) -->
                <!-- Tag Filter -->
                <div v-if="showTagsFilter && !hasCustomTagFilter" class="news-list-port__filter-group">
                    <label class="news-list-port__filter-label">{{ $t('news.filters.tags') }}</label>
                    <ul class="news-list-port__filter-list">
                        <li v-for="tag in tagOptions" :key="tag.value" class="news-list-port__filter-item">
                            <input type="checkbox" :id="`tag-${tag.value}`" :value="tag.value" v-model="selectedTags"
                                @change="handleFilterChange" class="news-list-port__checkbox">
                            <label :for="`tag-${tag.value}`" class="news-list-port__checkbox-label">
                                {{ tag.label }}
                            </label>
                        </li>
                    </ul>
                </div>
                <!-- Author Filter -->
                <div v-if="showAuthorFilter && !hasCustomAuthorFilter" class="news-list-port__filter-group">
                    <label class="news-list-port__filter-label">{{ $t('news.filters.author') }}</label>
                    <select v-model="selectedAuthor" @change="handleFilterChange" class="news-list-port__select">
                        <option value="">{{ $t('news.filters.all') }}</option>
                        <option v-for="author in authorOptions" :key="author.value" :value="author.value">
                            {{ author.label }}
                        </option>
                    </select>
                </div>
                <!-- Date Filter (Year) -->
                <div v-if="showYearFilter && !hasCustomYearFilter" class="news-list-port__filter-group">
                    <label class="news-list-port__filter-label">{{ $t('news.filters.year') }}</label>
                    <select v-model="selectedYear" @change="handleFilterChange" class="news-list-port__select">
                        <option value="">{{ $t('news.filters.all') }}</option>
                        <option v-for="year in yearOptions" :key="year" :value="year">{{ year }}</option>
                    </select>
                </div>
            </aside>
            <!-- Main Content -->
            <div class="news-list-port__main">
                <div class="news-list-port__grid">
                    <NewsCard v-for="article in paginatedArticles" :key="article.id" :article="article" variant="grid"
                        @click="() => $emit('article-click', article)" />
                </div>
                <div v-if="props.showPagination && totalArticles > pageSize" class="news-list-port__pagination">
                    <BasePagination v-model:current-page="currentPage" v-model:page-size="pageSize"
                        :total-items="filteredArticles.length" :page-size-options="props.pageSizeOptions"
                        @page-change="handlePageChange" @page-size-change="handlePageSizeChange" />
                </div>
                <div v-if="filteredArticles.length === 0" class="news-list-port__empty">
                    <Icon name="heroicons:inbox" class="news-list-port__empty-icon" />
                    <p class="news-list-port__empty-text">{{ $t('news.empty.noArticles') }}</p>
                </div>
            </div>
        </div>
    </section>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import type { Component } from 'vue'
import NewsCard from './NewsCard.vue'
import BasePagination from '~/components/common/BasePagination.vue'
import { useListPortsFilters } from '~/composables/useListPortsFilters'

interface NewsArticle {
    id: string
    title: string
    description?: string
    image: string
    date: string
    readTime?: string
    likes: number
    views: number
    tags?: Array<{ type: string; label: string }>
    author?: string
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
    component?: Component
    filterFunction?: (item: NewsArticle, value: string | string[] | number | boolean) => boolean
}

const props = withDefaults(defineProps<{
    title?: string
    articles: NewsArticle[]
    showTitle?: boolean
    showSearch?: boolean
    showPagination?: boolean
    pageSize?: number
    pageSizeOptions?: number[]
    showSidebar?: boolean
    showFilterToggle?: boolean
    showTagsFilter?: boolean
    showAuthorFilter?: boolean
    showYearFilter?: boolean
    customFilters?: CustomFilter[]
}>(), {
    title: 'News',
    showTitle: true,
    showSearch: true,
    showPagination: true,
    pageSize: 9,
    pageSizeOptions: () => [9, 18, 27, 36],
    showSidebar: true,
    showFilterToggle: true,
    showTagsFilter: true,
    showAuthorFilter: true,
    showYearFilter: true,
    customFilters: () => [],
})

const searchQuery = ref('')
const currentPage = ref(1)
const pageSize = ref(props.pageSize)
const sidebarVisible = ref(props.showSidebar)

// Legacy filter states (for backward compatibility)
const selectedTags = ref<string[]>([])
const selectedAuthor = ref('')
const selectedYear = ref('')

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

// Check if custom filters exist for legacy filters
const hasCustomTagFilter = computed(() =>
    props.customFilters.some(filter => filter.key === 'tags')
)

const hasCustomAuthorFilter = computed(() =>
    props.customFilters.some(filter => filter.key === 'author')
)

const hasCustomYearFilter = computed(() =>
    props.customFilters.some(filter => filter.key === 'year')
)

// Generate tag options from articles
const tagOptions = computed(() => {
    const tagsSet = new Set<string>()
    const tagsArr: { value: string; label: string }[] = []
    props.articles.forEach(article => {
        article.tags?.forEach(tag => {
            if (!tagsSet.has(tag.label)) {
                tagsSet.add(tag.label)
                tagsArr.push({ value: tag.label, label: tag.label })
            }
        })
    })
    return tagsArr
})

// Generate author options from articles
const authorOptions = computed(() => {
    const authorsSet = new Set<string>()
    const authorsArr: { value: string; label: string }[] = []
    props.articles.forEach(article => {
        if (article.author && !authorsSet.has(article.author)) {
            authorsSet.add(article.author)
            authorsArr.push({ value: article.author, label: article.author })
        }
    })
    return authorsArr
})

// Generate year options from articles
const yearOptions = computed(() => {
    const yearsSet = new Set<string>()
    props.articles.forEach(article => {
        if (article.date) {
            const year = new Date(article.date).getFullYear().toString()
            yearsSet.add(year)
        }
    })
    return Array.from(yearsSet).sort((a, b) => b.localeCompare(a))
})

const toggleSidebar = () => {
    sidebarVisible.value = !sidebarVisible.value
}

function handleSearch() {
    currentPage.value = 1
}

function handleFilterChange() {
    currentPage.value = 1
}

const filteredArticles = computed(() => {
    let articles = props.articles

    // Apply search filter
    if (searchQuery.value) {
        const query = searchQuery.value.toLowerCase()
        articles = articles.filter(
            (a) =>
                a.title.toLowerCase().includes(query) ||
                (a.description && a.description.toLowerCase().includes(query)) ||
                (a.tags && a.tags.some((tag) => tag.label.toLowerCase().includes(query)))
        )
    }

    // Apply custom filters
    props.customFilters.forEach(filter => {
        const value = filterValues.value[filter.key]
        if (value && (Array.isArray(value) ? value.length > 0 : (typeof value === 'string' ? value !== '' : true))) {
            if (filter.filterFunction) {
                articles = articles.filter(item => filter.filterFunction!(item, value))
            } else {
                // Default filter logic based on type
                if (filter.type === 'checkbox' && Array.isArray(value)) {
                    articles = articles.filter(item => {
                        const itemValue = item[filter.key as keyof NewsArticle]
                        return value.some(v => {
                            if (typeof itemValue === 'string' && typeof v === 'string') {
                                return itemValue.toLowerCase() === v.toLowerCase()
                            }
                            return itemValue === v
                        })
                    })
                } else if (filter.type === 'select') {
                    articles = articles.filter(item => {
                        const itemValue = item[filter.key as keyof NewsArticle]
                        if (typeof value === 'string' && typeof itemValue === 'string') {
                            return itemValue.toLowerCase() === value.toLowerCase()
                        }
                        return itemValue === value
                    })
                }
            }
        }
    })

    // Apply legacy filters (for backward compatibility)
    if (selectedTags.value.length > 0) {
        articles = articles.filter(a => a.tags && a.tags.some(tag => selectedTags.value.includes(tag.label)))
    }
    if (selectedAuthor.value) {
        articles = articles.filter(a => a.author === selectedAuthor.value)
    }
    if (selectedYear.value) {
        articles = articles.filter(a => {
            if (!a.date) return false
            return new Date(a.date).getFullYear().toString() === selectedYear.value
        })
    }
    return articles
})

const totalArticles = computed(() => filteredArticles.value.length)

const paginatedArticles = computed(() => {
    const start = (currentPage.value - 1) * pageSize.value
    const end = start + pageSize.value
    return filteredArticles.value.slice(start, end)
})

function handlePageChange(page: number) {
    currentPage.value = page
}

function handlePageSizeChange(size: number) {
    pageSize.value = size
    currentPage.value = 1
}

watch(
    () => props.articles,
    () => {
        currentPage.value = 1
    },
    { deep: true }
)
</script>

<style scoped>
@reference "tailwindcss";
@reference "@/assets/css/variables.css";

.news-list-port {
    @apply px-8 py-8;
    background-color: var(--color-bg-primary);
}

.news-list-port__title {
    @apply text-3xl font-bold mb-6;
    color: var(--color-text-primary);
}

.news-list-port__controls {
    @apply flex justify-between items-center mb-4;
}

.news-list-port__search {
    @apply relative w-full max-w-xs;
}

.news-list-port__search-input {
    @apply pl-10 pr-4 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-cyan-500 focus:border-transparent w-full;
    color: var(--color-text-primary);
    background-color: var(--color-bg-primary);
    border-color: var(--color-border-primary);
}

.news-list-port__search-icon {
    @apply absolute left-3 top-2.5 w-4 h-4;
    color: var(--color-text-tertiary);
}

.news-list-port__filter-toggle {
    @apply p-2 rounded-lg transition-colors duration-200 ml-2;
    color: var(--color-text-tertiary);
    background-color: var(--color-bg-secondary);
}

.news-list-port__filter-toggle--active {
    color: var(--color-text-secondary);
    background-color: var(--color-bg-tertiary);
}

.news-list-port__icon {
    @apply w-5 h-5;
}

.news-list-port__container {
    @apply flex flex-col md:flex-row md:space-x-8;
}

.news-list-port__sidebar {
    @apply w-full md:w-48 mb-6 md:mb-0 transition-all duration-300 ease-in-out;
}

.news-list-port__filter-group {
    @apply mb-4;
}

.news-list-port__filter-label {
    @apply block font-semibold mb-1;
    color: var(--color-text-primary);
}

.news-list-port__filter-list {
    @apply space-y-1 text-sm;
}

.news-list-port__filter-item {
    @apply flex items-center;
}

.news-list-port__checkbox {
    @apply mr-2 h-4 w-4 rounded focus:ring-2;
    border-color: var(--color-border-primary);
    color: var(--color-text-primary);
}

.news-list-port__checkbox:focus {
    border-color: var(--color-border-primary);
}

.news-list-port__checkbox-label {
    @apply cursor-pointer;
    color: var(--color-text-secondary);
}

.news-list-port__select {
    @apply w-full border rounded px-2 py-1 text-sm focus:ring-2;
    color: var(--color-text-primary);
    border-color: var(--color-border-primary);
}

.news-list-port__main {
    @apply flex-1;
}

.news-list-port__grid {
    @apply grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6;
}

.news-list-port__pagination {
    @apply mt-8;
}

.news-list-port__empty {
    @apply flex flex-col items-center justify-center py-12 text-center;
}

.news-list-port__empty-icon {
    @apply w-16 h-16 mb-4;
    color: var(--color-text-disabled);
}

.news-list-port__empty-text {
    @apply text-lg;
    color: var(--color-text-secondary);
}
</style>
