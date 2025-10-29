<template>
    <div class="base-select" :class="selectClasses">
        <label v-if="label" :for="selectId" class="base-select__label"
            :class="{ 'base-select__label--required': required }">
            {{ label }}
            <span v-if="required" class="base-select__required">*</span>
        </label>

        <div class="base-select__wrapper">
            <select :id="selectId" v-model="selectedValue" :disabled="disabled" :required="required"
                :multiple="multiple" :size="multiple ? 4 : undefined" class="base-select__element"
                :class="elementClasses" @change="handleChange" @focus="handleFocus" @blur="handleBlur">
                <option v-if="placeholder && !multiple" value="" disabled selected>
                    {{ placeholder }}
                </option>
                <option v-for="(option, index) in options" :key="getOptionKey(option, index)"
                    :value="getOptionValue(option)" :disabled="option.disabled">
                    {{ getOptionLabel(option) }}
                </option>
            </select>

            <div v-if="!multiple" class="base-select__chevron">
                <Icon name="heroicons:chevron-down" class="base-select__icon" />
            </div>
        </div>

        <div v-if="helperText || errorMessage" class="base-select__helper">
            <p v-if="errorMessage" :id="`${selectId}-error`" class="base-select__error" role="alert">
                {{ errorMessage }}
            </p>
            <p v-else-if="helperText" class="base-select__helper-text">
                {{ helperText }}
            </p>
        </div>
    </div>
</template>

<script setup lang="ts">
/* eslint-disable @typescript-eslint/no-explicit-any */
interface BaseSelectOption {
    [key: string]: any
}

interface BaseSelectProps {
    modelValue?: any
    options?: BaseSelectOption[]
    placeholder?: string
    disabled?: boolean
    required?: boolean
    label?: string
    helperText?: string
    errorMessage?: string
    size?: 'sm' | 'md' | 'lg'
    variant?: 'outlined' | 'filled'
    optionLabel?: string
    optionValue?: string
    multiple?: boolean
}

interface BaseSelectEmits {
    (e: 'update:modelValue', value: any): void
    (e: 'change', value: any): void
    (e: 'focus', event: FocusEvent): void
    (e: 'blur', event: FocusEvent): void
}

const props = withDefaults(defineProps<BaseSelectProps>(), {
    modelValue: '',
    options: () => [],
    placeholder: '',
    disabled: false,
    required: false,
    label: '',
    helperText: '',
    errorMessage: '',
    size: 'md',
    variant: 'outlined',
    optionLabel: 'label',
    optionValue: 'value',
    multiple: false
})

const emit = defineEmits<BaseSelectEmits>()

const selectId = computed(() => {
    return `select-${Math.random().toString(36).substr(2, 9)}`
})

const selectedValue = computed({
    get: () => props.modelValue,
    set: (value: any) => emit('update:modelValue', value)
})

const selectClasses = computed(() => [
    'base-select--' + props.size,
    'base-select--' + props.variant,
    {
        'base-select--disabled': props.disabled,
        'base-select--error': !!props.errorMessage,
        'base-select--multiple': props.multiple
    }
])

const elementClasses = computed(() => [
    'base-select__element--' + props.size,
    'base-select__element--' + props.variant,
    {
        'base-select__element--disabled': props.disabled,
        'base-select__element--error': !!props.errorMessage
    }
])

const getOptionKey = (option: BaseSelectOption, index: number): string => {
    return option.id || option.key || option.value || index.toString()
}

const getOptionLabel = (option: BaseSelectOption): string => {
    return option[props.optionLabel] || option.label || option.text || option.toString()
}

const getOptionValue = (option: BaseSelectOption): any => {
    return option[props.optionValue] || option.value || option
}

const handleChange = (event: Event) => {
    const target = event.target as HTMLSelectElement
    const value = props.multiple
        ? Array.from(target.selectedOptions).map(option => option.value)
        : target.value
    emit('update:modelValue', value)
    emit('change', value)
}

const handleFocus = (event: FocusEvent) => {
    emit('focus', event)
}

const handleBlur = (event: FocusEvent) => {
    emit('blur', event)
}
</script>

<style scoped>
.base-select {
    display: flex;
    flex-direction: column;
    gap: var(--spacing-sm);
}

.base-select__label {
    font-size: var(--font-size-sm);
    font-weight: var(--font-weight-medium);
    color: var(--color-text-secondary);
    line-height: var(--line-height-tight);
}

.base-select__label--required .base-select__required {
    color: var(--color-error-500);
    margin-left: var(--spacing-xs);
}

.base-select__wrapper {
    position: relative;
    display: flex;
    align-items: center;
}

.base-select__element {
    width: 100%;
    padding: var(--spacing-md) var(--spacing-lg);
    padding-right: calc(var(--spacing-lg) + 1.5rem);
    font-size: var(--font-size-sm);
    line-height: var(--line-height-tight);
    color: var(--color-text-primary);
    background-color: var(--color-bg-primary);
    border: 1px solid var(--color-border-primary);
    border-radius: var(--border-radius-md);
    transition: all var(--transition-fast);
    appearance: none;
    cursor: pointer;
}

.base-select__element:focus {
    outline: none;
    border-color: var(--color-cyan-custom);
    box-shadow: 0 0 0 3px rgba(34, 211, 238, 0.1);
}

.base-select__element:disabled {
    background-color: var(--color-bg-tertiary);
    color: var(--color-text-disabled);
    cursor: not-allowed;
    opacity: 0.6;
}

.base-select__element--error {
    border-color: var(--color-error-500);
}

.base-select__element--error:focus {
    border-color: var(--color-error-500);
    box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1);
}

.base-select__chevron {
    position: absolute;
    right: var(--spacing-md);
    pointer-events: none;
    display: flex;
    align-items: center;
    justify-content: center;
}

.base-select__icon {
    width: 1rem;
    height: 1rem;
    color: var(--color-text-tertiary);
    transition: transform var(--transition-fast);
}

.base-select__element:focus+.base-select__chevron .base-select__icon {
    transform: rotate(180deg);
}

.base-select__helper {
    margin-top: var(--spacing-xs);
}

.base-select__helper-text {
    font-size: var(--font-size-sm);
    color: var(--color-text-tertiary);
    line-height: var(--line-height-tight);
}

.base-select__error {
    font-size: var(--font-size-sm);
    color: var(--color-error-500);
    line-height: var(--line-height-tight);
    margin: 0;
}

/* Size variants */
.base-select__element--sm {
    padding: var(--spacing-sm) var(--spacing-md);
    padding-right: calc(var(--spacing-md) + 1.25rem);
    font-size: var(--font-size-xs);
}

.base-select__element--lg {
    padding: var(--spacing-lg) var(--spacing-xl);
    padding-right: calc(var(--spacing-xl) + 1.75rem);
    font-size: var(--font-size-base);
}

/* Variant styles */
.base-select__element--filled {
    background-color: var(--color-bg-secondary);
    border-color: var(--color-border-secondary);
}

.base-select__element--filled:focus {
    background-color: var(--color-bg-primary);
    border-color: var(--color-cyan-custom);
}

/* Multiple select styles */
.base-select--multiple .base-select__element {
    padding-right: var(--spacing-lg);
}

.base-select--multiple .base-select__chevron {
    display: none;
}

/* Dark theme adjustments */
@media (prefers-color-scheme: dark) {
    .base-select__element {
        background-color: var(--color-bg-primary);
        color: var(--color-text-primary);
    }

    .base-select__element--filled {
        background-color: var(--color-bg-secondary);
    }
}
</style>