<template>
    <div class="base-hierarchical-dropdown" :class="{ 'base-hierarchical-dropdown--open': isOpen }">
        <label v-if="label" :for="dropdownId" class="base-hierarchical-dropdown__label"
            :class="{ 'base-hierarchical-dropdown__label--required': required }">
            {{ label }}
            <span v-if="required" class="base-hierarchical-dropdown__required">*</span>
        </label>

        <div ref="triggerRef" class="base-hierarchical-dropdown__trigger" :class="triggerClasses"
            :aria-expanded="isOpen" :aria-haspopup="true" :aria-labelledby="label ? `${dropdownId}-label` : undefined"
            :aria-describedby="errorMessage ? `${dropdownId}-error` : undefined" :tabindex="disabled ? -1 : 0"
            @click="toggleDropdown" @keydown="handleTriggerKeydown">
            <div class="base-hierarchical-dropdown__selected">
                <div class="base-hierarchical-dropdown__selected-default">
                    {{ getDisplayValue() }}
                </div>
            </div>

            <div class="base-hierarchical-dropdown__chevron">
                <Icon name="heroicons:chevron-down" class="base-hierarchical-dropdown__icon"
                    :class="{ 'base-hierarchical-dropdown__icon--rotate': isOpen }" />
            </div>
        </div>

        <Transition name="base-hierarchical-dropdown">
            <div v-if="isOpen" ref="dropdownRef" class="base-hierarchical-dropdown__content" :class="contentClasses"
                role="listbox" :aria-labelledby="label ? `${dropdownId}-label` : undefined">
                <div v-if="searchable" class="base-hierarchical-dropdown__search">
                    <BaseInput v-model="searchQuery" :placeholder="searchPlaceholder || 'Search...'"
                        prefix-icon="heroicons:magnifying-glass" size="sm" variant="filled" @input="handleSearch" />
                </div>

                <div class="base-hierarchical-dropdown__options" :class="optionsClasses">
                    <div v-for="(option, index) in filteredOptions" :key="getOptionKey(option, index)"
                        class="base-hierarchical-dropdown__option" :class="getOptionClasses(option, index)"
                        role="option" :aria-selected="isSelected(option)" :tabindex="-1" @click="selectOption(option)"
                        @keydown="handleOptionKeydown($event, option)">
                        <div class="base-hierarchical-dropdown__option-content">
                            <div class="base-hierarchical-dropdown__option-label"
                                :class="{ 'base-hierarchical-dropdown__option-label--parent': option.children }">
                                {{ getOptionLabel(option) }}
                            </div>
                            <Icon v-if="isSelected(option)" name="heroicons:check"
                                class="base-hierarchical-dropdown__check" />
                        </div>

                        <!-- Render child options if they exist -->
                        <div v-if="option.children && option.children.length > 0"
                            class="base-hierarchical-dropdown__children">
                            <div v-for="(childOption, childIndex) in option.children"
                                :key="getOptionKey(childOption, childIndex)"
                                class="base-hierarchical-dropdown__option base-hierarchical-dropdown__option--child"
                                :class="getOptionClasses(childOption, childIndex)" role="option"
                                :aria-selected="isSelected(childOption)" :tabindex="-1"
                                @click.stop="selectOption(childOption)"
                                @keydown="handleOptionKeydown($event, childOption)">
                                <div class="base-hierarchical-dropdown__option-content">
                                    <div
                                        class="base-hierarchical-dropdown__option-label base-hierarchical-dropdown__option-label--child">
                                        {{ getOptionLabel(childOption) }}
                                    </div>
                                    <Icon v-if="isSelected(childOption)" name="heroicons:check"
                                        class="base-hierarchical-dropdown__check" />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div v-if="filteredOptions.length === 0" class="base-hierarchical-dropdown__no-options">
                        {{ noOptionsText || 'No options available' }}
                    </div>
                </div>
            </div>
        </Transition>

        <div v-if="helperText || errorMessage" class="base-hierarchical-dropdown__helper">
            <p v-if="errorMessage" :id="`${dropdownId}-error`" class="base-hierarchical-dropdown__error" role="alert">
                {{ errorMessage }}
            </p>
            <p v-else-if="helperText" class="base-hierarchical-dropdown__helper-text">
                {{ helperText }}
            </p>
        </div>
    </div>
</template>

<script setup lang="ts">
/* eslint-disable @typescript-eslint/no-explicit-any */
interface HierarchicalOption {
    label: string
    value: string
    children?: HierarchicalOption[]
    [key: string]: any
}

interface BaseHierarchicalDropdownProps {
    modelValue?: any
    options?: HierarchicalOption[]
    placeholder?: string
    disabled?: boolean
    required?: boolean
    label?: string
    helperText?: string
    errorMessage?: string
    size?: 'sm' | 'md' | 'lg'
    variant?: 'outlined' | 'filled'
    position?: 'bottom' | 'top' | 'auto'
    maxHeight?: string
    searchable?: boolean
    searchPlaceholder?: string
    noOptionsText?: string
    multiple?: boolean
    clearable?: boolean
}

interface BaseHierarchicalDropdownEmits {
    (e: 'update:modelValue', value: any): void
    (e: 'select', option: HierarchicalOption): void
    (e: 'open' | 'close'): void
    (e: 'search', query: string): void
}

const props = withDefaults(defineProps<BaseHierarchicalDropdownProps>(), {
    options: () => [],
    disabled: false,
    required: false,
    size: 'md',
    variant: 'outlined',
    position: 'auto',
    maxHeight: '300px',
    searchable: false,
    multiple: false,
    clearable: false
})

const emit = defineEmits<BaseHierarchicalDropdownEmits>()

const isOpen = ref(false)
const searchQuery = ref('')
const triggerRef = ref<HTMLElement>()
const dropdownRef = ref<HTMLElement>()
const focusedIndex = ref(-1)

const dropdownId = computed(() => {
    return `hierarchical-dropdown-${Math.random().toString(36).substr(2, 9)}`
})

// Flatten all options including children for easier processing
const allOptions = computed(() => {
    const flattened: HierarchicalOption[] = []
    props.options.forEach(option => {
        flattened.push(option)
        if (option.children) {
            flattened.push(...option.children)
        }
    })
    return flattened
})

const selectedOptions = computed(() => {
    if (props.multiple) {
        return allOptions.value.filter(option =>
            Array.isArray(props.modelValue) && props.modelValue.includes(option.value)
        )
    }
    return allOptions.value.find(option => option.value === props.modelValue)
})

const filteredOptions = computed(() => {
    if (!props.searchable || !searchQuery.value) {
        return props.options
    }

    const query = searchQuery.value.toLowerCase()
    return props.options.filter(option => {
        const matchesParent = option.label.toLowerCase().includes(query)
        const matchesChildren = option.children?.some(child =>
            child.label.toLowerCase().includes(query)
        )
        return matchesParent || matchesChildren
    })
})

const hasError = computed(() => !!props.errorMessage)

const triggerClasses = computed(() => [
    'base-hierarchical-dropdown__trigger--' + props.variant,
    'base-hierarchical-dropdown__trigger--' + props.size,
    {
        'base-hierarchical-dropdown__trigger--open': isOpen.value,
        'base-hierarchical-dropdown__trigger--error': hasError.value,
        'base-hierarchical-dropdown__trigger--disabled': props.disabled
    }
])

const contentClasses = computed(() => [
    'base-hierarchical-dropdown__content--' + props.variant,
    'base-hierarchical-dropdown__content--' + props.size
])

const optionsClasses = computed(() => ({
    'base-hierarchical-dropdown__options--searchable': props.searchable
}))

const getOptionKey = (option: HierarchicalOption, index: number) => {
    return option.value || index
}

const getOptionLabel = (option: HierarchicalOption) => {
    return option.label || option.value || String(option)
}

const getDisplayValue = () => {
    if (props.multiple && Array.isArray(props.modelValue)) {
        const selectedCount = props.modelValue.length
        if (selectedCount === 0) return props.placeholder || 'Select options'
        if (selectedCount === 1) {
            const option = allOptions.value.find(opt => opt.value === props.modelValue[0])
            return option ? option.label : props.modelValue[0]
        }
        return `${selectedCount} options selected`
    }

    if (props.modelValue) {
        const option = allOptions.value.find(opt => opt.value === props.modelValue)
        return option ? option.label : props.modelValue
    }

    return props.placeholder || 'Select option'
}

const isSelected = (option: HierarchicalOption) => {
    if (props.multiple) {
        return Array.isArray(props.modelValue) && props.modelValue.includes(option.value)
    }
    return props.modelValue === option.value
}

const getOptionClasses = (option: HierarchicalOption, index: number) => [
    {
        'base-hierarchical-dropdown__option--selected': isSelected(option),
        'base-hierarchical-dropdown__option--focused': focusedIndex.value === index,
        'base-hierarchical-dropdown__option--parent': option.children && option.children.length > 0
    }
]

const toggleDropdown = () => {
    if (props.disabled) return

    isOpen.value = !isOpen.value
    if (isOpen.value) {
        emit('open')
        nextTick(() => {
            focusedIndex.value = -1
        })
    } else {
        emit('close')
    }
}

const selectOption = (option: HierarchicalOption) => {
    if (props.disabled) return

    if (props.multiple) {
        const currentValue = Array.isArray(props.modelValue) ? [...props.modelValue] : []
        const optionIndex = currentValue.indexOf(option.value)

        if (optionIndex > -1) {
            currentValue.splice(optionIndex, 1)
        } else {
            currentValue.push(option.value)
        }

        emit('update:modelValue', currentValue)
    } else {
        emit('update:modelValue', option.value)
        emit('select', option)
        isOpen.value = false
        emit('close')
    }
}

const handleTriggerKeydown = (event: KeyboardEvent) => {
    if (props.disabled) return

    switch (event.key) {
        case 'Enter':
        case ' ':
            event.preventDefault()
            toggleDropdown()
            break
        case 'Escape':
            if (isOpen.value) {
                event.preventDefault()
                isOpen.value = false
                emit('close')
            }
            break
    }
}

const handleOptionKeydown = (event: KeyboardEvent, option: HierarchicalOption) => {
    if (props.disabled) return

    switch (event.key) {
        case 'Enter':
        case ' ':
            event.preventDefault()
            selectOption(option)
            break
    }
}

const handleSearch = () => {
    emit('search', searchQuery.value)
}

// Close dropdown when clicking outside
const handleClickOutside = (event: Event) => {
    if (triggerRef.value && !triggerRef.value.contains(event.target as Node) &&
        dropdownRef.value && !dropdownRef.value.contains(event.target as Node)) {
        isOpen.value = false
        emit('close')
    }
}

// Watch for outside clicks
onMounted(() => {
    document.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
    document.removeEventListener('click', handleClickOutside)
})
</script>

<style scoped>
.base-hierarchical-dropdown {
    position: relative;
    width: 100%;
}

.base-hierarchical-dropdown__label {
    display: block;
    margin-bottom: 0.5rem;
    font-size: 0.875rem;
    font-weight: 500;
    color: var(--color-text-secondary);
}

.base-hierarchical-dropdown__label--required .base-hierarchical-dropdown__required {
    color: var(--color-error-500);
    margin-left: 0.25rem;
}

.base-hierarchical-dropdown__trigger {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    padding: 0.75rem 1rem;
    border: 1px solid var(--color-border-primary);
    border-radius: 0.5rem;
    background-color: var(--color-bg-primary);
    cursor: pointer;
    transition: all 0.2s ease;
}

.base-hierarchical-dropdown__trigger:hover {
    border-color: var(--color-border-secondary);
}

.base-hierarchical-dropdown__trigger--open {
    border-color: var(--color-cyan-custom);
    box-shadow: 0 0 0 3px rgba(var(--color-cyan-custom-rgb), 0.1);
}

.base-hierarchical-dropdown__trigger--error {
    border-color: var(--color-error-500);
}

.base-hierarchical-dropdown__trigger--disabled {
    opacity: 0.5;
    cursor: not-allowed;
}

.base-hierarchical-dropdown__selected {
    flex: 1;
    min-width: 0;
}

.base-hierarchical-dropdown__selected-default {
    color: var(--color-text-primary);
    font-size: 0.875rem;
}

.base-hierarchical-dropdown__chevron {
    display: flex;
    align-items: center;
    margin-left: 0.5rem;
}

.base-hierarchical-dropdown__icon {
    width: 1.25rem;
    height: 1.25rem;
    color: var(--color-text-tertiary);
    transition: transform 0.2s ease;
}

.base-hierarchical-dropdown__icon--rotate {
    transform: rotate(180deg);
}

.base-hierarchical-dropdown__content {
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    z-index: var(--z-index-dropdown);
    margin-top: 0.25rem;
    border: 1px solid var(--color-border-primary);
    border-radius: 0.5rem;
    background-color: var(--color-bg-primary);
    box-shadow: var(--shadow-lg);
    max-height: v-bind(maxHeight);
    overflow-y: auto;
}

/* Ensure hierarchical dropdown content appears above all other elements when open */
.base-hierarchical-dropdown--open .base-hierarchical-dropdown__content {
    z-index: 9999;
}

.base-hierarchical-dropdown__search {
    padding: 0.75rem;
    border-bottom: 1px solid var(--color-border-secondary);
}

.base-hierarchical-dropdown__options {
    padding: 0.5rem 0;
}

.base-hierarchical-dropdown__option {
    cursor: pointer;
    transition: background-color 0.2s ease;
}

.base-hierarchical-dropdown__option:hover {
    background-color: var(--color-bg-secondary);
}

.base-hierarchical-dropdown__option--selected {
    background-color: var(--color-cyan-custom);
    color: var(--color-cyan-text);
}

.base-hierarchical-dropdown__option--focused {
    background-color: var(--color-bg-secondary);
}

.base-hierarchical-dropdown__option--parent {
    font-weight: 600;
    border-bottom: 1px solid var(--color-border-secondary);
}

.base-hierarchical-dropdown__option--child {
    padding-left: 1.5rem;
    font-size: 0.875rem;
}

.base-hierarchical-dropdown__option-content {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0.75rem 1rem;
}

.base-hierarchical-dropdown__option-label {
    flex: 1;
    min-width: 0;
}

.base-hierarchical-dropdown__option-label--parent {
    font-weight: 600;
    color: var(--color-text-primary);
}

.base-hierarchical-dropdown__option-label--child {
    font-weight: 400;
    color: var(--color-text-secondary);
}

.base-hierarchical-dropdown__children {
    border-left: 2px solid var(--color-border-secondary);
    margin-left: 0.5rem;
}

.base-hierarchical-dropdown__check {
    width: 1.25rem;
    height: 1.25rem;
    color: var(--color-cyan-text);
}

.base-hierarchical-dropdown__no-options {
    padding: 1rem;
    text-align: center;
    color: var(--color-text-tertiary);
    font-size: 0.875rem;
}

.base-hierarchical-dropdown__helper {
    margin-top: 0.5rem;
}

.base-hierarchical-dropdown__error {
    color: var(--color-error-500);
    font-size: 0.75rem;
}

.base-hierarchical-dropdown__helper-text {
    color: var(--color-text-tertiary);
    font-size: 0.75rem;
}

/* Transition animations */
.base-hierarchical-dropdown-enter-active,
.base-hierarchical-dropdown-leave-active {
    transition: opacity 0.2s ease, transform 0.2s ease;
}

.base-hierarchical-dropdown-enter-from,
.base-hierarchical-dropdown-leave-to {
    opacity: 0;
    transform: translateY(-0.5rem);
}
</style>