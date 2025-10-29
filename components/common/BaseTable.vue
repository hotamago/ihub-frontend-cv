<template>
    <div class="base-table" :class="tableClasses">
        <!-- Table Header with Actions -->
        <div v-if="showHeader" class="base-table__header">
            <div class="base-table__header-content">
                <div v-if="title" class="base-table__title">
                    <h3 class="base-table__title-text">{{ title }}</h3>
                    <p v-if="subtitle" class="base-table__title-subtitle">{{ subtitle }}</p>
                </div>
                <div class="base-table__header-actions">
                    <slot name="header-actions" />
                </div>
            </div>
        </div>

        <!-- Filters Section -->
        <div v-if="showFilters" class="base-table__filters">
            <div class="base-table__filters-container">
                <!-- Search -->
                <div v-if="showSearch" class="base-table__search">
                    <BaseInput v-model="searchValue" :placeholder="searchPlaceholder"
                        prefix-icon="heroicons:magnifying-glass" size="md" variant="outlined" @input="onSearch" />
                </div>

                <!-- Custom Filters -->
                <div class="base-table__filter-controls">
                    <slot name="filters" />
                </div>

                <!-- Global Actions -->
                <div class="base-table__global-actions">
                    <slot name="global-actions" />
                </div>
            </div>
        </div>

        <!-- Table Container -->
        <div class="base-table__container">
            <DataTable :value="data" :loading="loading" :paginator="paginator" :rows="pagination.pageSize"
                :total-records="pagination.total" :lazy="lazy" :rows-per-page-options="rowsPerPageOptions"
                :paginator-template="paginatorTemplate" :current-page-report-template="currentPageReportTemplate"
                :striped-rows="stripedRows" :responsive-layout="responsiveLayout" :sort-field="sortField"
                :sort-order="sortOrder" :filters="tableFilters" :global-filter-fields="globalFilterFields"
                :empty-message="emptyMessage" :loading-icon="loadingIcon" :class="dataTableClasses" @page="onPageChange"
                @sort="onSort" @filter="onFilter" @row-select="onRowSelect" @row-unselect="onRowUnselect"
                @row-select-all="onRowSelectAll" @row-unselect-all="onRowUnselectAll">
                <!-- Selection Column -->
                <Column v-if="selectionMode" :selection-mode="selectionMode" :header-style="{ width: '3rem' }" />

                <!-- Dynamic Columns -->
                <template v-for="column in columns" :key="column.field">
                    <Column :field="column.field" :header="column.header" :sortable="column.sortable"
                        :filter="column.filter" :filter-match-mode="column.filterMatchMode"
                        :filter-placeholder="column.filterPlaceholder" :filter-type="column.filterType"
                        :filter-options="column.filterOptions" :show-filter-menu="column.showFilterMenu"
                        :show-clear-button="column.showClearButton" :style="column.style" :class="column.class"
                        :body-style="column.bodyStyle" :body-class="column.bodyClass" :header-style="column.headerStyle"
                        :header-class="column.headerClass" :frozen="column.frozen" :align="column.align"
                        :exportable="column.exportable">
                        <template #header v-if="column.headerTemplate">
                            <slot :name="`header-${column.field}`" :column="column" />
                        </template>
                        <template #body="{ data, index }" v-if="column.bodyTemplate">
                            <slot :name="`body-${column.field}`" :data="data" :index="index" :column="column" />
                        </template>
                        <template #filter v-if="column.filterTemplate">
                            <slot :name="`filter-${column.field}`" :column="column" />
                        </template>
                    </Column>
                </template>

                <!-- Actions Column -->
                <Column v-if="showActions" :header="actionsHeader" :style="{ width: actionsWidth }"
                    :frozen="actionsFrozen">
                    <template #body="{ data, index }">
                        <slot name="actions" :data="data" :index="index" />
                    </template>
                </Column>
            </DataTable>
        </div>

        <!-- Table Footer -->
        <div v-if="showFooter" class="base-table__footer">
            <slot name="footer" />
        </div>

        <!-- Empty State -->
        <div v-if="showEmptyState && (!data || data.length === 0) && !loading" class="base-table__empty">
            <slot name="empty">
                <div class="base-table__empty-content">
                    <Icon name="heroicons:document-text" class="base-table__empty-icon" />
                    <h4 class="base-table__empty-title">{{ emptyTitle }}</h4>
                    <p class="base-table__empty-description">{{ emptyDescription }}</p>
                    <slot name="empty-actions" />
                </div>
            </slot>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useI18n } from 'vue-i18n'

// Types
interface TableColumn {
    field: string
    header: string
    sortable?: boolean
    filter?: boolean
    filterMatchMode?: string
    filterPlaceholder?: string
    filterType?: string
    filterOptions?: Record<string, unknown>[]
    showFilterMenu?: boolean
    showClearButton?: boolean
    style?: Record<string, string | number>
    class?: string
    bodyStyle?: Record<string, string | number>
    bodyClass?: string
    headerStyle?: Record<string, string | number>
    headerClass?: string
    frozen?: boolean
    align?: 'left' | 'center' | 'right'
    exportable?: boolean
    headerTemplate?: boolean
    bodyTemplate?: boolean
    filterTemplate?: boolean
}

interface Pagination {
    page: number
    pageSize: number
    total: number
}

interface TableFilters {
    [key: string]: unknown
}

interface BaseTableProps {
    // Data
    data: Record<string, unknown>[]
    columns: TableColumn[]

    // Loading and states
    loading?: boolean
    loadingIcon?: string

    // Header
    title?: string
    subtitle?: string
    showHeader?: boolean

    // Filters
    showFilters?: boolean
    showSearch?: boolean
    searchPlaceholder?: string
    globalFilterFields?: string[]

    // Pagination
    paginator?: boolean
    lazy?: boolean
    rowsPerPageOptions?: number[]
    paginatorTemplate?: string
    currentPageReportTemplate?: string

    // Styling
    stripedRows?: boolean
    responsiveLayout?: 'scroll' | 'stack' | 'stack-new'
    size?: 'sm' | 'md' | 'lg'
    variant?: 'default' | 'bordered' | 'compact'

    // Selection
    selectionMode?: 'single' | 'multiple'
    selectedRows?: Record<string, unknown>[]

    // Actions
    showActions?: boolean
    actionsHeader?: string
    actionsWidth?: string
    actionsFrozen?: boolean

    // Footer
    showFooter?: boolean

    // Empty state
    showEmptyState?: boolean
    emptyMessage?: string
    emptyTitle?: string
    emptyDescription?: string

    // Sorting
    sortField?: string
    sortOrder?: number

    // Filters
    filters?: Record<string, unknown>
}

interface BaseTableEmits {
    (e: 'update:selectedRows', rows: Record<string, unknown>[]): void
    (e: 'page', event: { page: number; rows: number }): void
    (e: 'sort', event: { field: string; order: number }): void
    (e: 'filter', event: Record<string, unknown>): void
    (e: 'row-select', event: Record<string, unknown>): void
    (e: 'row-unselect', event: Record<string, unknown>): void
    (e: 'row-select-all', event: Record<string, unknown>): void
    (e: 'row-unselect-all', event: Record<string, unknown>): void
    (e: 'search', value: string): void
}

const props = withDefaults(defineProps<BaseTableProps>(), {
    data: () => [],
    columns: () => [],
    loading: false,
    loadingIcon: 'pi pi-spinner',
    showHeader: true,
    showFilters: true,
    showSearch: true,
    searchPlaceholder: 'Search...',
    paginator: true,
    lazy: true,
    rowsPerPageOptions: () => [10, 20, 50, 100],
    paginatorTemplate: 'FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown',
    currentPageReportTemplate: '{first} to {last} of {totalRecords} records',
    stripedRows: true,
    responsiveLayout: 'scroll',
    size: 'md',
    variant: 'default',
    showActions: false,
    actionsHeader: 'Actions',
    actionsWidth: '200px',
    actionsFrozen: false,
    showFooter: false,
    showEmptyState: true,
    emptyMessage: 'No records found',
    emptyTitle: 'No data available',
    emptyDescription: 'There are no records to display at the moment.',
    sortField: '',
    sortOrder: 1,
    filters: () => ({})
})

const emit = defineEmits<BaseTableEmits>()

// Composables
const { t } = useI18n()

// Reactive data
const searchValue = ref('')
const tableFilters = ref<TableFilters>({})
const pagination = ref<Pagination>({
    page: 1,
    pageSize: 20,
    total: 0
})

// Computed
const tableClasses = computed(() => [
    'base-table--' + props.size,
    'base-table--' + props.variant,
    {
        'base-table--loading': props.loading,
        'base-table--empty': !props.data || props.data.length === 0
    }
])

const dataTableClasses = computed(() => [
    'base-table__datatable',
    'base-table__datatable--' + props.size,
    'base-table__datatable--' + props.variant
])

// Methods
const onSearch = () => {
    emit('search', searchValue.value)
}

const onPageChange = (event: { page: number; rows: number }) => {
    pagination.value.page = event.page + 1
    pagination.value.pageSize = event.rows
    emit('page', { page: event.page + 1, rows: event.rows })
}

const onSort = (event: { field: string; order: number }) => {
    emit('sort', event)
}

const onFilter = (event: any) => {
    tableFilters.value = event.filters
    emit('filter', event)
}

const onRowSelect = (event: any) => {
    emit('row-select', event)
}

const onRowUnselect = (event: any) => {
    emit('row-unselect', event)
}

const onRowSelectAll = (event: any) => {
    emit('row-select-all', event)
}

const onRowUnselectAll = (event: any) => {
    emit('row-unselect-all', event)
}

// Watch for external pagination changes
watch(() => props.data, (newData) => {
    if (newData && 'total' in newData) {
        pagination.value.total = newData.total
    }
}, { deep: true })

// Initialize filters
watch(() => props.filters, (newFilters) => {
    tableFilters.value = { ...newFilters }
}, { immediate: true, deep: true })

// Expose methods
defineExpose({
    searchValue,
    tableFilters,
    pagination,
    onSearch,
    onPageChange,
    onSort,
    onFilter
})
</script>

<style scoped>
/* =============================================
   BASE TABLE COMPONENT STYLES
   ============================================= */

.base-table {
    display: flex;
    flex-direction: column;
    width: 100%;
    background-color: var(--color-bg-primary);
    border-radius: var(--border-radius-lg);
    box-shadow: var(--shadow-sm);
    overflow: hidden;
}

/* Header */
.base-table__header {
    padding: var(--spacing-lg) var(--spacing-xl);
    border-bottom: 1px solid var(--color-border-primary);
    background-color: var(--color-bg-primary);
}

.base-table__header-content {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: var(--spacing-lg);
}

.base-table__title {
    flex: 1;
}

.base-table__title-text {
    font-size: var(--font-size-xl);
    font-weight: var(--font-weight-semibold);
    color: var(--color-text-primary);
    margin: 0 0 var(--spacing-xs) 0;
}

.base-table__title-subtitle {
    font-size: var(--font-size-sm);
    color: var(--color-text-secondary);
    margin: 0;
}

.base-table__header-actions {
    display: flex;
    gap: var(--spacing-sm);
    align-items: center;
}

/* Filters */
.base-table__filters {
    padding: var(--spacing-lg) var(--spacing-xl);
    border-bottom: 1px solid var(--color-border-primary);
    background-color: var(--color-bg-secondary);
}

.base-table__filters-container {
    display: flex;
    gap: var(--spacing-lg);
    align-items: center;
    flex-wrap: wrap;
}

.base-table__search {
    flex: 1;
    min-width: 300px;
}

.base-table__filter-controls {
    display: flex;
    gap: var(--spacing-md);
    align-items: center;
    flex-wrap: wrap;
}

.base-table__global-actions {
    display: flex;
    gap: var(--spacing-sm);
    align-items: center;
}

/* Table Container */
.base-table__container {
    flex: 1;
    overflow: hidden;
}

.base-table__datatable {
    width: 100%;
}

/* Size variants */
.base-table--sm .base-table__header,
.base-table--sm .base-table__filters {
    padding: var(--spacing-md) var(--spacing-lg);
}

.base-table--lg .base-table__header,
.base-table--lg .base-table__filters {
    padding: var(--spacing-xl) var(--spacing-2xl);
}

/* Variant styles */
.base-table--bordered {
    border: 1px solid var(--color-border-primary);
}

.base-table--compact .base-table__header,
.base-table--compact .base-table__filters {
    padding: var(--spacing-md);
}

/* Footer */
.base-table__footer {
    padding: var(--spacing-lg) var(--spacing-xl);
    border-top: 1px solid var(--color-border-primary);
    background-color: var(--color-bg-secondary);
}

/* Empty State */
.base-table__empty {
    padding: var(--spacing-3xl);
    text-align: center;
}

.base-table__empty-content {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: var(--spacing-lg);
}

.base-table__empty-icon {
    width: 4rem;
    height: 4rem;
    color: var(--color-text-tertiary);
}

.base-table__empty-title {
    font-size: var(--font-size-lg);
    font-weight: var(--font-weight-semibold);
    color: var(--color-text-primary);
    margin: 0;
}

.base-table__empty-description {
    font-size: var(--font-size-base);
    color: var(--color-text-secondary);
    margin: 0;
    max-width: 400px;
}

/* DataTable Customization */
.base-table__datatable :deep(.p-datatable) {
    border: none;
    border-radius: 0;
}

.base-table__datatable :deep(.p-datatable-header) {
    background-color: var(--color-bg-primary);
    border: none;
    padding: var(--spacing-lg) var(--spacing-xl);
}

.base-table__datatable :deep(.p-datatable-thead > tr > th) {
    background-color: var(--color-bg-secondary);
    border-bottom: 1px solid var(--color-border-primary);
    color: var(--color-text-primary);
    font-weight: var(--font-weight-semibold);
    padding: var(--spacing-md) var(--spacing-lg);
}

.base-table__datatable :deep(.p-datatable-tbody > tr) {
    background-color: var(--color-bg-primary);
    border-bottom: 1px solid var(--color-border-primary);
    transition: var(--transition-fast);
}

.base-table__datatable :deep(.p-datatable-tbody > tr:hover) {
    background-color: var(--color-bg-secondary);
}

.base-table__datatable :deep(.p-datatable-tbody > tr > td) {
    padding: var(--spacing-md) var(--spacing-lg);
    color: var(--color-text-primary);
    border: none;
}

.base-table__datatable :deep(.p-datatable-tbody > tr.p-highlight) {
    background-color: var(--color-cyan-custom);
    color: var(--color-text-inverse);
}

.base-table__datatable :deep(.p-paginator) {
    background-color: var(--color-bg-secondary);
    border-top: 1px solid var(--color-border-primary);
    padding: var(--spacing-md) var(--spacing-lg);
}

.base-table__datatable :deep(.p-paginator .p-paginator-pages .p-paginator-page) {
    background-color: var(--color-bg-primary);
    border: 1px solid var(--color-border-primary);
    color: var(--color-text-primary);
}

.base-table__datatable :deep(.p-paginator .p-paginator-pages .p-paginator-page.p-highlight) {
    background-color: var(--color-cyan-custom);
    border-color: var(--color-cyan-custom);
    color: var(--color-text-inverse);
}

.base-table__datatable :deep(.p-paginator .p-paginator-first),
.base-table__datatable :deep(.p-paginator .p-paginator-prev),
.base-table__datatable :deep(.p-paginator .p-paginator-next),
.base-table__datatable :deep(.p-paginator .p-paginator-last) {
    background-color: var(--color-bg-primary);
    border: 1px solid var(--color-border-primary);
    color: var(--color-text-primary);
}

/* Green hacker theme */
[data-theme="green-hacker"] .base-table,
.green-hacker .base-table {
    background-color: var(--color-hacker-black);
    border-color: var(--color-hacker-green-dark);
}

[data-theme="green-hacker"] .base-table__header,
.green-hacker .base-table__header {
    background-color: var(--color-hacker-darker);
    border-bottom-color: var(--color-hacker-green-dark);
}

[data-theme="green-hacker"] .base-table__filters,
.green-hacker .base-table__filters {
    background-color: var(--color-hacker-black);
    border-bottom-color: var(--color-hacker-green-dark);
}

[data-theme="green-hacker"] .base-table__title-text,
.green-hacker .base-table__title-text {
    color: var(--color-hacker-green-primary);
}

[data-theme="green-hacker"] .base-table__datatable :deep(.p-datatable-thead > tr > th),
.green-hacker .base-table__datatable :deep(.p-datatable-thead > tr > th) {
    background-color: var(--color-hacker-darker);
    border-bottom-color: var(--color-hacker-green-dark);
    color: var(--color-hacker-green-primary);
}

[data-theme="green-hacker"] .base-table__datatable :deep(.p-datatable-tbody > tr),
.green-hacker .base-table__datatable :deep(.p-datatable-tbody > tr) {
    background-color: var(--color-hacker-black);
    border-bottom-color: var(--color-hacker-green-dark);
}

[data-theme="green-hacker"] .base-table__datatable :deep(.p-datatable-tbody > tr:hover),
.green-hacker .base-table__datatable :deep(.p-datatable-tbody > tr:hover) {
    background-color: var(--color-hacker-darker);
}

/* Responsive Design */
@media (max-width: 1024px) {
    .base-table__header-content {
        flex-direction: column;
        align-items: stretch;
        gap: var(--spacing-md);
    }

    .base-table__header-actions {
        justify-content: flex-start;
    }

    .base-table__filters-container {
        flex-direction: column;
        align-items: stretch;
        gap: var(--spacing-md);
    }

    .base-table__search {
        min-width: auto;
    }

    .base-table__filter-controls {
        justify-content: flex-start;
    }
}

@media (max-width: 768px) {

    .base-table__header,
    .base-table__filters {
        padding: var(--spacing-md);
    }

    .base-table__title-text {
        font-size: var(--font-size-lg);
    }

    .base-table__datatable :deep(.p-datatable-thead > tr > th),
    .base-table__datatable :deep(.p-datatable-tbody > tr > td) {
        padding: var(--spacing-sm) var(--spacing-md);
    }

    .base-table__empty {
        padding: var(--spacing-xl);
    }

    .base-table__empty-icon {
        width: 3rem;
        height: 3rem;
    }
}

@media (max-width: 480px) {

    .base-table__header,
    .base-table__filters {
        padding: var(--spacing-sm);
    }

    .base-table__datatable :deep(.p-datatable-thead > tr > th),
    .base-table__datatable :deep(.p-datatable-tbody > tr > td) {
        padding: var(--spacing-xs) var(--spacing-sm);
        font-size: var(--font-size-sm);
    }

    .base-table__empty {
        padding: var(--spacing-lg);
    }
}

/* Reduced motion */
@media (prefers-reduced-motion: reduce) {
    .base-table__datatable :deep(.p-datatable-tbody > tr) {
        transition: none;
    }
}
</style>