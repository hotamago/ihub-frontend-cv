<template>
    <div class="base-list-input">
        <div class="base-list-header">
            <label class="base-list-label">
                {{ label }}
                <span v-if="required" class="base-list-required">*</span>
            </label>
            <BaseButton type="button" variant="ghost" size="sm" class="base-list-add-btn"
                :disabled="!!(maxItems && modelValue.length >= maxItems)" @click="addItem">
                <Icon name="heroicons:plus" class="base-list-add-icon" />
                <span v-if="addButtonText" class="base-list-add-text">{{ addButtonText }}</span>
            </BaseButton>
        </div>

        <div class="base-list-items">
            <TransitionGroup name="list-item" tag="div" class="base-list-items-container">
                <div v-for="(item, index) in modelValue" :key="`item-${index}`" class="base-list-item">
                    <div class="base-list-item-header">
                        <span class="base-list-item-number">{{ index + 1 }}</span>
                        <BaseButton v-if="modelValue.length > minItems" type="button" variant="ghost" size="sm"
                            class="base-list-remove-btn" @click="removeItem(index)">
                            <Icon name="heroicons:trash" class="base-list-remove-icon" />
                            <span v-if="removeButtonText" class="base-list-remove-text">{{ removeButtonText }}</span>
                        </BaseButton>
                    </div>

                    <!-- Dynamic field rendering -->
                    <div class="base-list-fields" :class="itemClass">
                        <div v-for="(field, fieldIndex) in fields" :key="fieldIndex" class="base-list-field">
                            <BaseInput :model-value="String(item[field.key] || '')" :placeholder="field.placeholder"
                                type="text" :prefix-icon="field.icon" :required="field.required"
                                :error-message="field.errorMessage" variant="outlined" size="md"
                                @update:model-value="updateItem(index, field.key, $event)" />
                        </div>
                    </div>
                </div>
            </TransitionGroup>
        </div>
    </div>
</template>

<script lang="ts" setup>
interface Field {
    key: string
    placeholder: string
    type?: string
    icon?: string
    required?: boolean
    errorMessage?: string
}

type ItemType = Record<string, string | number | boolean | null>

interface Props {
    modelValue: ItemType[]
    label: string
    fields: Field[]
    minItems?: number
    maxItems?: number
    addButtonText?: string
    removeButtonText?: string
    itemClass?: string
    required?: boolean
}

const props = withDefaults(defineProps<Props>(), {
    minItems: 1,
    maxItems: undefined,
    addButtonText: '',
    removeButtonText: '',
    itemClass: 'grid grid-cols-1 md:grid-cols-2 gap-4',
    required: false
})

const emit = defineEmits<{
    'update:modelValue': [value: ItemType[]]
    'add': [item: ItemType, index: number]
    'remove': [item: ItemType, index: number]
}>()



const createEmptyItem = (): ItemType => {
    const item: ItemType = {}
    props.fields.forEach((field: Field) => {
        item[field.key] = ''
    })
    return item
}

const addItem = () => {
    const newItem = createEmptyItem()
    const newValue = [...props.modelValue, newItem]
    emit('update:modelValue', newValue)
    emit('add', newItem, newValue.length - 1)
}

const removeItem = (index: number) => {
    if (props.modelValue.length > props.minItems) {
        const itemToRemove = props.modelValue[index]
        const newValue = props.modelValue.filter((_: ItemType, i: number) => i !== index)
        emit('update:modelValue', newValue)
        emit('remove', itemToRemove, index)
    }
}

const updateItem = (index: number, key: string, value: string | number | boolean | null) => {
    const newValue = [...props.modelValue]
    newValue[index] = { ...newValue[index], [key]: value }
    emit('update:modelValue', newValue)
}
</script>

<style scoped>
/* =============================================
   BASE LIST INPUT COMPONENT STYLES
   ============================================= */

.base-list-input {
    position: relative;
    width: 100%;
    margin-bottom: var(--spacing-lg);
}

/* Header styling */
.base-list-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: var(--spacing-lg);
    padding-bottom: var(--spacing-sm);
    border-bottom: 1px solid var(--color-border-primary);
}

.base-list-label {
    display: block;
    font-size: var(--font-size-sm);
    font-weight: var(--font-weight-medium);
    color: var(--color-text-secondary);
    line-height: var(--line-height-tight);
}

.base-list-required {
    color: var(--color-error-500);
    margin-left: var(--spacing-xs);
}

.base-list-add-btn {
    display: flex;
    align-items: center;
    gap: var(--spacing-sm);
    color: var(--color-cyan-custom);
    border-color: var(--color-cyan-custom);
    transition: var(--transition-fast);
}

.base-list-add-btn:hover {
    background-color: var(--color-cyan-custom);
    color: var(--color-text-inverse);
    box-shadow: var(--shadow-sm);
}

.base-list-add-btn:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    background-color: var(--color-bg-secondary);
    color: var(--color-text-disabled);
    border-color: var(--color-border-primary);
}

.base-list-add-icon {
    width: 1rem;
    height: 1rem;
}

.base-list-add-text {
    font-size: var(--font-size-sm);
    font-weight: var(--font-weight-medium);
}

/* Items container */
.base-list-items {
    width: 100%;
}

.base-list-items-container {
    display: flex;
    flex-direction: column;
    gap: var(--spacing-lg);
}

/* Individual item styling */
.base-list-item {
    position: relative;
    background: var(--color-bg-primary);
    border: 1px solid var(--color-border-primary);
    border-radius: var(--border-radius-lg);
    padding: var(--spacing-lg);
    transition: var(--transition-fast);
    box-shadow: var(--shadow-sm);
}

.base-list-item:hover {
    border-color: var(--color-cyan-custom);
    box-shadow: var(--shadow-md);
    transform: translateY(-1px);
}

.base-list-item-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: var(--spacing-md);
    padding-bottom: var(--spacing-sm);
    border-bottom: 1px solid var(--color-border-secondary);
}

.base-list-item-number {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 1.5rem;
    height: 1.5rem;
    background-color: var(--color-cyan-custom);
    color: var(--color-text-inverse);
    border-radius: var(--border-radius-full);
    font-size: var(--font-size-sm);
    font-weight: var(--font-weight-medium);
    line-height: 1;
}

.base-list-remove-btn {
    display: flex;
    align-items: center;
    gap: var(--spacing-xs);
    color: var(--color-error-500);
    border-color: var(--color-error-500);
    transition: var(--transition-fast);
    opacity: 0.7;
}

.base-list-remove-btn:hover {
    opacity: 1;
    background-color: var(--color-error-500);
    color: var(--color-text-inverse);
    transform: scale(1.05);
}

.base-list-remove-icon {
    width: 0.875rem;
    height: 0.875rem;
}

.base-list-remove-text {
    font-size: var(--font-size-xs);
    font-weight: var(--font-weight-medium);
}

/* Fields container */
.base-list-fields {
    display: grid;
    gap: var(--spacing-lg);
    width: 100%;
}

.base-list-field {
    flex: 1;
    min-width: 0;
    width: 100%;
}

/* Grid layouts */
.base-list-fields.grid-cols-1 {
    grid-template-columns: 1fr;
}

.base-list-fields.grid-cols-2 {
    grid-template-columns: repeat(2, 1fr);
}

.base-list-fields.grid-cols-3 {
    grid-template-columns: repeat(3, 1fr);
}

.base-list-fields[class*="grid-cols-1"] {
    grid-template-columns: 1fr;
}

.base-list-fields[class*="grid-cols-2"] {
    grid-template-columns: repeat(2, 1fr);
}

.base-list-fields[class*="grid-cols-3"] {
    grid-template-columns: repeat(3, 1fr);
}

/* Animation transitions */
.list-item-enter-active,
.list-item-leave-active {
    transition: all var(--transition-normal);
}

.list-item-enter-from {
    opacity: 0;
    transform: translateY(-10px) scale(0.95);
}

.list-item-leave-to {
    opacity: 0;
    transform: translateY(-10px) scale(0.95);
}

.list-item-move {
    transition: transform var(--transition-normal);
}

/* Empty state */
.base-list-items:empty::after {
    content: "No items added yet";
    display: block;
    text-align: center;
    color: var(--color-text-tertiary);
    font-style: italic;
    padding: var(--spacing-xl);
    border: 2px dashed var(--color-border-secondary);
    border-radius: var(--border-radius-lg);
    background-color: var(--color-bg-secondary);
}

/* Responsive adjustments */
@media (max-width: 768px) {
    .base-list-header {
        flex-direction: column;
        align-items: stretch;
        gap: var(--spacing-md);
    }

    .base-list-add-btn {
        justify-content: center;
    }

    .base-list-fields {
        grid-template-columns: 1fr !important;
        gap: var(--spacing-md);
    }

    .base-list-item {
        padding: var(--spacing-md);
    }

    .base-list-item-header {
        flex-direction: column;
        align-items: stretch;
        gap: var(--spacing-sm);
    }

    .base-list-remove-btn {
        align-self: flex-end;
        width: fit-content;
    }
}

/* High contrast mode */
@media (prefers-contrast: high) {
    .base-list-item {
        border-width: 2px;
    }

    .base-list-header {
        border-bottom-width: 2px;
    }
}

/* Reduced motion */
@media (prefers-reduced-motion: reduce) {

    .base-list-item,
    .base-list-add-btn,
    .base-list-remove-btn,
    .list-item-enter-active,
    .list-item-leave-active,
    .list-item-move {
        transition: none;
    }

    .base-list-item:hover {
        transform: none;
    }

    .base-list-remove-btn:hover {
        transform: none;
    }
}

/* Dark theme adjustments */
[data-theme="dark"] .base-list-item {
    background-color: var(--color-bg-secondary);
    border-color: var(--color-border-primary);
}

[data-theme="dark"] .base-list-item:hover {
    background-color: var(--color-bg-tertiary);
    box-shadow: var(--shadow-md);
}

/* Green hacker theme */
[data-theme="green-hacker"] .base-list-item {
    background-color: var(--color-hacker-black);
    border-color: var(--color-hacker-green-dark);
}

[data-theme="green-hacker"] .base-list-item:hover {
    border-color: var(--color-hacker-green-primary);
    box-shadow: 0 0 10px rgba(0, 255, 0, 0.2);
}

[data-theme="green-hacker"] .base-list-item-number {
    background-color: var(--color-hacker-green-primary);
    color: var(--color-hacker-black);
    box-shadow: 0 0 5px rgba(0, 255, 0, 0.3);
}

[data-theme="green-hacker"] .base-list-label {
    color: var(--color-hacker-green-primary);
    text-shadow: 0 0 5px rgba(0, 255, 0, 0.2);
}

/* Screen reader only class */
.sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
}
</style>