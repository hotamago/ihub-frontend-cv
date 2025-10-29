<template>
    <div class="base-dropdown" :class="{ 'base-dropdown--open': isOpen }">
        <label v-if="label" :for="dropdownId" class="base-dropdown__label"
            :class="{ 'base-dropdown__label--required': required }">
            {{ label }}
            <span v-if="required" class="base-dropdown__required">*</span>
        </label>

        <div ref="triggerRef" class="base-dropdown__trigger" :class="triggerClasses" :aria-expanded="isOpen"
            :aria-haspopup="true" :aria-labelledby="label ? `${dropdownId}-label` : undefined"
            :aria-describedby="errorMessage ? `${dropdownId}-error` : undefined" :tabindex="disabled ? -1 : 0"
            @click="toggleDropdown" @keydown="handleTriggerKeydown">
            <div class="base-dropdown__selected">
                <div v-if="$slots.selected && selectedOption" class="base-dropdown__selected-custom">
                    <slot name="selected" :option="selectedOption" :value="modelValue">
                        {{ getDisplayValue() }}
                    </slot>
                </div>
                <div v-else class="base-dropdown__selected-default">
                    {{ getDisplayValue() }}
                </div>
            </div>

            <div class="base-dropdown__chevron">
                <Icon name="heroicons:chevron-down" class="base-dropdown__icon"
                    :class="{ 'base-dropdown__icon--rotate': isOpen }" />
            </div>
        </div>

        <Transition name="base-dropdown">
            <div v-if="isOpen" ref="dropdownRef" class="base-dropdown__content" :class="contentClasses" role="listbox"
                :aria-labelledby="label ? `${dropdownId}-label` : undefined">
                <div v-if="searchable" class="base-dropdown__search">
                    <BaseInput v-model="searchQuery" :placeholder="searchPlaceholder || 'Search...'"
                        prefix-icon="heroicons:magnifying-glass" size="sm" variant="filled" @input="handleSearch" />
                </div>

                <div class="base-dropdown__options" :class="optionsClasses">
                    <div v-for="(option, index) in filteredOptions" :key="getOptionKey(option, index)"
                        class="base-dropdown__option" :class="getOptionClasses(option, index)" role="option"
                        :aria-selected="isSelected(option)" :tabindex="-1" @click="selectOption(option)"
                        @keydown="handleOptionKeydown($event, option)">
                        <slot name="option" :option="option" :index="index" :selected="isSelected(option)">
                            {{ getOptionLabel(option) }}
                        </slot>

                        <Icon v-if="isSelected(option)" name="heroicons:check" class="base-dropdown__check" />
                    </div>

                    <div v-if="filteredOptions.length === 0" class="base-dropdown__no-options">
                        <slot name="no-options">
                            {{ noOptionsText || 'No options available' }}
                        </slot>
                    </div>
                </div>
            </div>
        </Transition>

        <div v-if="helperText || errorMessage" class="base-dropdown__helper">
            <p v-if="errorMessage" :id="`${dropdownId}-error`" class="base-dropdown__error" role="alert">
                {{ errorMessage }}
            </p>
            <p v-else-if="helperText" class="base-dropdown__helper-text">
                {{ helperText }}
            </p>
        </div>
    </div>
</template>

<script setup lang="ts">
/* eslint-disable @typescript-eslint/no-explicit-any */
interface BaseDropdownOption {
    [key: string]: any
}

interface BaseDropdownProps {
    modelValue?: any
    options?: BaseDropdownOption[]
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
    optionLabel?: string
    optionValue?: string
    multiple?: boolean
    clearable?: boolean
}

interface BaseDropdownEmits {
    (e: 'update:modelValue', value: any): void
    (e: 'select', option: BaseDropdownOption): void
    (e: 'open' | 'close'): void
    (e: 'search', query: string): void
}

const props = withDefaults(defineProps<BaseDropdownProps>(), {
    options: () => [],
    disabled: false,
    required: false,
    size: 'md',
    variant: 'outlined',
    position: 'auto',
    maxHeight: '200px',
    searchable: false,
    optionLabel: 'label',
    optionValue: 'value',
    multiple: false,
    clearable: false
})

const emit = defineEmits<BaseDropdownEmits>()

const isOpen = ref(false)
const searchQuery = ref('')
const triggerRef = ref<HTMLElement>()
const dropdownRef = ref<HTMLElement>()
const focusedIndex = ref(-1)

const dropdownId = computed(() => {
    return `dropdown-${Math.random().toString(36).substr(2, 9)}`
})

const selectedOption = computed(() => {
    if (props.multiple) {
        return props.options.filter(option =>
            Array.isArray(props.modelValue) && props.modelValue.includes(getOptionValue(option))
        )
    }
    return props.options.find(option => getOptionValue(option) === props.modelValue)
})

const filteredOptions = computed(() => {
    if (!props.searchable || !searchQuery.value) {
        return props.options
    }

    return props.options.filter(option =>
        getOptionLabel(option).toLowerCase().includes(searchQuery.value.toLowerCase())
    )
})

const hasError = computed(() => !!props.errorMessage)

const triggerClasses = computed(() => [
    'base-dropdown__trigger--' + props.variant,
    'base-dropdown__trigger--' + props.size,
    {
        'base-dropdown__trigger--open': isOpen.value,
        'base-dropdown__trigger--error': hasError.value,
        'base-dropdown__trigger--disabled': props.disabled
    }
])

const contentClasses = computed(() => [
    'base-dropdown__content--' + props.variant,
    'base-dropdown__content--' + props.size
])

const optionsClasses = computed(() => ({
    'base-dropdown__options--searchable': props.searchable
}))

const getOptionValue = (option: BaseDropdownOption) => {
    if (typeof option === 'object' && option !== null) {
        return option[props.optionValue]
    }
    return option
}

const getOptionLabel = (option: BaseDropdownOption) => {
    if (typeof option === 'object' && option !== null) {
        return option[props.optionLabel] || option[props.optionValue] || String(option)
    }
    return String(option)
}

const getOptionKey = (option: BaseDropdownOption, index: number) => {
    const value = getOptionValue(option)
    return value !== undefined ? value : index
}

const getDisplayValue = () => {
    if (props.multiple && Array.isArray(props.modelValue)) {
        const selectedCount = props.modelValue.length
        if (selectedCount === 0) return props.placeholder || 'Select options'
        if (selectedCount === 1) {
            const option = props.options.find(opt => getOptionValue(opt) === props.modelValue[0])
            return option ? getOptionLabel(option) : props.modelValue[0]
        }
        return `${selectedCount} options selected`
    }

    if (selectedOption.value) {
        return getOptionLabel(selectedOption.value)
    }

    return props.placeholder || 'Select option'
}

const isSelected = (option: BaseDropdownOption) => {
    if (props.multiple) {
        return Array.isArray(props.modelValue) && props.modelValue.includes(getOptionValue(option))
    }
    return getOptionValue(option) === props.modelValue
}

const getOptionClasses = (option: BaseDropdownOption, index: number) => ({
    'base-dropdown__option--selected': isSelected(option),
    'base-dropdown__option--focused': index === focusedIndex.value
})

const toggleDropdown = () => {
    if (props.disabled) return

    if (isOpen.value) {
        closeDropdown()
    } else {
        openDropdown()
    }
}

const openDropdown = () => {
    if (props.disabled) return

    isOpen.value = true
    searchQuery.value = ''
    focusedIndex.value = -1
    emit('open')

    nextTick(() => {
        if (dropdownRef.value) {
            positionDropdown()
        }
    })
}

const closeDropdown = () => {
    isOpen.value = false
    focusedIndex.value = -1
    emit('close')
}

const selectOption = (option: BaseDropdownOption) => {
    const value = getOptionValue(option)

    if (props.multiple) {
        const currentValues = Array.isArray(props.modelValue) ? [...props.modelValue] : []
        const index = currentValues.indexOf(value)

        if (index >= 0) {
            currentValues.splice(index, 1)
        } else {
            currentValues.push(value)
        }

        emit('update:modelValue', currentValues)
    } else {
        emit('update:modelValue', value)
        closeDropdown()
    }

    emit('select', option)
}

const handleSearch = () => {
    emit('search', searchQuery.value)
}

const handleTriggerKeydown = (event: KeyboardEvent) => {
    switch (event.key) {
        case 'Enter':
        case ' ':
            event.preventDefault()
            toggleDropdown()
            break
        case 'ArrowDown':
            event.preventDefault()
            if (!isOpen.value) {
                openDropdown()
            } else {
                focusNextOption()
            }
            break
        case 'ArrowUp':
            event.preventDefault()
            if (isOpen.value) {
                focusPreviousOption()
            }
            break
        case 'Escape':
            if (isOpen.value) {
                event.preventDefault()
                closeDropdown()
            }
            break
    }
}

const handleOptionKeydown = (event: KeyboardEvent, option: BaseDropdownOption) => {
    switch (event.key) {
        case 'Enter':
        case ' ':
            event.preventDefault()
            selectOption(option)
            break
        case 'ArrowDown':
            event.preventDefault()
            focusNextOption()
            break
        case 'ArrowUp':
            event.preventDefault()
            focusPreviousOption()
            break
        case 'Escape':
            event.preventDefault()
            closeDropdown()
            triggerRef.value?.focus()
            break
    }
}

const focusNextOption = () => {
    const maxIndex = filteredOptions.value.length - 1
    focusedIndex.value = focusedIndex.value >= maxIndex ? 0 : focusedIndex.value + 1
}

const focusPreviousOption = () => {
    const maxIndex = filteredOptions.value.length - 1
    focusedIndex.value = focusedIndex.value <= 0 ? maxIndex : focusedIndex.value - 1
}

const positionDropdown = () => {
    if (!dropdownRef.value || !triggerRef.value) return

    const trigger = triggerRef.value.getBoundingClientRect()
    const dropdown = dropdownRef.value
    const viewport = {
        height: window.innerHeight,
        width: window.innerWidth
    }

    // Reset positioning
    dropdown.style.top = ''
    dropdown.style.bottom = ''
    dropdown.style.maxHeight = props.maxHeight

    if (props.position === 'top') {
        dropdown.style.bottom = '100%'
        dropdown.style.marginBottom = '4px'
    } else if (props.position === 'bottom') {
        dropdown.style.top = '100%'
        dropdown.style.marginTop = '4px'
    } else {
        // Auto positioning
        const spaceBelow = viewport.height - trigger.bottom
        const spaceAbove = trigger.top

        if (spaceBelow >= 200 || spaceBelow >= spaceAbove) {
            dropdown.style.top = '100%'
            dropdown.style.marginTop = '4px'
        } else {
            dropdown.style.bottom = '100%'
            dropdown.style.marginBottom = '4px'
        }
    }
}



// Close dropdown when clicking outside
onMounted(() => {
    const handleClickOutside = (event: Event) => {
        const target = event.target as HTMLElement
        if (!triggerRef.value?.contains(target) && !dropdownRef.value?.contains(target)) {
            closeDropdown()
        }
    }

    document.addEventListener('click', handleClickOutside)
    window.addEventListener('resize', positionDropdown)

    onUnmounted(() => {
        document.removeEventListener('click', handleClickOutside)
        window.removeEventListener('resize', positionDropdown)
    })
})
</script>

<style scoped>
/* =============================================
   BASE DROPDOWN COMPONENT STYLES
   ============================================= */

.base-dropdown {
    position: relative;
    width: 100%;
}

.base-dropdown__label {
    display: block;
    font-size: var(--font-size-sm);
    font-weight: var(--font-weight-medium);
    color: var(--color-text-secondary);
    margin-bottom: var(--spacing-sm);
    line-height: var(--line-height-tight);
}

.base-dropdown__label--required {
    color: var(--color-text-primary);
}

.base-dropdown__required {
    color: var(--color-error-500);
    margin-left: var(--spacing-xs);
}

.base-dropdown__trigger {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    cursor: pointer;
    transition: var(--transition-fast);
    user-select: none;
}

.base-dropdown__trigger:focus {
    outline: 2px solid var(--color-cyan-custom);
    outline-offset: 2px;
}

/* Trigger variants */
.base-dropdown__trigger--outlined {
    border: 1px solid var(--color-border-primary);
    border-radius: var(--border-radius-md);
    background-color: var(--color-bg-primary);
}

.base-dropdown__trigger--outlined:hover:not(.base-dropdown__trigger--disabled) {
    border-color: var(--color-border-secondary);
}

.base-dropdown__trigger--outlined.base-dropdown__trigger--open {
    border-color: var(--color-cyan-custom);
    box-shadow: 0 0 0 3px rgba(34, 211, 238, 0.1);
}

.base-dropdown__trigger--outlined.base-dropdown__trigger--error {
    border-color: var(--color-error-500);
}

.base-dropdown__trigger--filled {
    border: 1px solid transparent;
    border-radius: var(--border-radius-md);
    background-color: var(--color-bg-secondary);
}

.base-dropdown__trigger--filled:hover:not(.base-dropdown__trigger--disabled) {
    background-color: var(--color-bg-tertiary);
}

.base-dropdown__trigger--filled.base-dropdown__trigger--open {
    background-color: var(--color-bg-primary);
    border-color: var(--color-cyan-custom);
    box-shadow: 0 0 0 3px rgba(34, 211, 238, 0.1);
}

.base-dropdown__trigger--filled.base-dropdown__trigger--error {
    border-color: var(--color-error-500);
}

/* Trigger sizes */
.base-dropdown__trigger--sm {
    min-height: 2rem;
    padding: var(--spacing-sm) var(--spacing-md);
    font-size: var(--font-size-sm);
}

.base-dropdown__trigger--md {
    min-height: 2.5rem;
    padding: var(--spacing-md) var(--spacing-lg);
    font-size: var(--font-size-base);
}

.base-dropdown__trigger--lg {
    min-height: 3rem;
    padding: var(--spacing-lg) var(--spacing-xl);
    font-size: var(--font-size-lg);
}

.base-dropdown__trigger--disabled {
    opacity: 0.5;
    cursor: not-allowed;
}

.base-dropdown__selected {
    flex: 1;
    text-align: left;
}

.base-dropdown__selected-default {
    color: var(--color-text-primary);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}

.base-dropdown__chevron {
    margin-left: var(--spacing-sm);
    color: var(--color-text-tertiary);
}

.base-dropdown__icon {
    width: 1rem;
    height: 1rem;
    transition: transform var(--transition-fast);
}

.base-dropdown__icon--rotate {
    transform: rotate(180deg);
}

.base-dropdown__content {
    position: absolute;
    left: 0;
    right: 0;
    z-index: var(--z-index-dropdown);
    background-color: var(--color-bg-primary);
    border: 1px solid var(--color-border-primary);
    border-radius: var(--border-radius-md);
    box-shadow: var(--shadow-lg);
    overflow: hidden;
    transition: all var(--transition-fast);
}

/* Ensure dropdown content appears above all other elements when open */
.base-dropdown--open .base-dropdown__content {
    z-index: 9999;
}

.base-dropdown__search {
    padding: var(--spacing-md);
    border-bottom: 1px solid var(--color-border-primary);
}

.base-dropdown__options {
    max-height: 200px;
    overflow-y: auto;
}

.base-dropdown__options--searchable {
    max-height: 160px;
}

.base-dropdown__option {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: var(--spacing-md) var(--spacing-lg);
    cursor: pointer;
    color: var(--color-text-primary);
    font-size: var(--font-size-sm);
    transition: var(--transition-fast);
    border: none;
    background: none;
    width: 100%;
    text-align: left;
}

.base-dropdown__option:hover {
    background-color: var(--color-bg-secondary);
}

.base-dropdown__option--focused {
    background-color: var(--color-bg-secondary);
}

.base-dropdown__option--selected {
    background-color: rgba(34, 211, 238, 0.1);
    color: var(--color-cyan-custom);
}

.base-dropdown__check {
    width: 1rem;
    height: 1rem;
    color: var(--color-cyan-custom);
    margin-left: var(--spacing-sm);
}

.base-dropdown__no-options {
    padding: var(--spacing-lg);
    text-align: center;
    color: var(--color-text-tertiary);
    font-size: var(--font-size-sm);
}

.base-dropdown__helper {
    margin-top: var(--spacing-sm);
}

.base-dropdown__helper-text {
    font-size: var(--font-size-sm);
    color: var(--color-text-tertiary);
    line-height: var(--line-height-tight);
}

.base-dropdown__error {
    font-size: var(--font-size-sm);
    color: var(--color-error-500);
    line-height: var(--line-height-tight);
    margin: 0;
}

/* Dropdown transition */
.base-dropdown-enter-active,
.base-dropdown-leave-active {
    transition: all var(--transition-fast);
    transform-origin: top;
}

.base-dropdown-enter-from {
    opacity: 0;
    transform: translateY(-8px) scale(0.95);
}

.base-dropdown-leave-to {
    opacity: 0;
    transform: translateY(-8px) scale(0.95);
}

/* Green hacker theme special effects */
[data-theme="green-hacker"] .base-dropdown__trigger--outlined,
.green-hacker .base-dropdown__trigger--outlined {
    border-color: var(--color-hacker-green-dark);
    background-color: var(--color-hacker-black);
}

[data-theme="green-hacker"] .base-dropdown__trigger--outlined.base-dropdown__trigger--open,
.green-hacker .base-dropdown__trigger--outlined.base-dropdown__trigger--open {
    border-color: var(--color-hacker-green-primary);
    box-shadow: 0 0 10px rgba(0, 255, 0, 0.3);
}

[data-theme="green-hacker"] .base-dropdown__content,
.green-hacker .base-dropdown__content {
    background-color: var(--color-hacker-black);
    border-color: var(--color-hacker-green-dark);
    box-shadow: 0 0 20px rgba(0, 255, 0, 0.2);
}

[data-theme="green-hacker"] .base-dropdown__selected-default,
.green-hacker .base-dropdown__selected-default {
    color: var(--color-hacker-green-primary);
    text-shadow: 0 0 5px rgba(0, 255, 0, 0.2);
}

[data-theme="green-hacker"] .base-dropdown__option,
.green-hacker .base-dropdown__option {
    color: var(--color-hacker-green-primary);
}

[data-theme="green-hacker"] .base-dropdown__option:hover,
.green-hacker .base-dropdown__option:hover {
    background-color: rgba(0, 255, 0, 0.1);
}

[data-theme="green-hacker"] .base-dropdown__option--selected,
.green-hacker .base-dropdown__option--selected {
    background-color: rgba(0, 255, 0, 0.2);
    color: var(--color-hacker-green-primary);
}

/* Responsive design */
@media (max-width: 768px) {
    .base-dropdown__trigger {
        min-height: 44px;
        /* Minimum touch target size */
    }

    .base-dropdown__option {
        min-height: 44px;
        padding: var(--spacing-lg);
    }
}

/* High contrast mode */
@media (prefers-contrast: high) {
    .base-dropdown__trigger--outlined {
        border-width: 2px;
    }

    .base-dropdown__content {
        border-width: 2px;
    }
}

/* Reduced motion */
@media (prefers-reduced-motion: reduce) {

    .base-dropdown__trigger,
    .base-dropdown__content,
    .base-dropdown__option,
    .base-dropdown__icon {
        transition: none;
    }

    .base-dropdown-enter-active,
    .base-dropdown-leave-active {
        transition: none;
    }
}
</style>