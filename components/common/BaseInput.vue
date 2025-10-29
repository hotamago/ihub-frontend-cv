<template>
    <div class="base-input">
        <label v-if="label && type !== 'checkbox'" :for="inputId" class="base-input__label"
            :class="{ 'base-input__label--required': required }">
            {{ label }}
            <span v-if="required" class="base-input__required">*</span>
        </label>

        <div class="base-input__wrapper" :class="wrapperClasses">
            <!-- Custom Checkbox -->
            <template v-if="type === 'checkbox'">
                <div class="base-input__checkbox-container">
                    <input :id="inputId" ref="inputRef" type="checkbox" :checked="!!modelValue" :disabled="disabled"
                        :required="required" :aria-label="ariaLabel"
                        :aria-describedby="errorMessage ? `${inputId}-error` : undefined" :aria-invalid="hasError"
                        class="base-input__checkbox-input" @change="handleChange" @blur="handleBlur"
                        @focus="handleFocus" @keydown="handleKeydown">
                    <div class="base-input__checkbox-visual" :class="checkboxVisualClasses">
                        <Icon v-if="!!modelValue" name="heroicons:check" class="base-input__checkbox-icon" />
                    </div>
                </div>
                <label v-if="label" :for="inputId" class="base-input__checkbox-label">
                    {{ label }}
                    <span v-if="required" class="base-input__required">*</span>
                </label>
            </template>

            <!-- Regular Input -->
            <template v-else>
                <div v-if="$slots.prefix || prefixIcon" class="base-input__prefix">
                    <slot name="prefix">
                        <Icon v-if="prefixIcon" :name="prefixIcon" class="base-input__icon" />
                    </slot>
                </div>

                <input :id="inputId" ref="inputRef" :type="computedType" :value="modelValue" :placeholder="placeholder"
                    :disabled="disabled" :readonly="readonly" :required="required" :maxlength="maxlength"
                    :minlength="minlength" :min="min" :max="max" :step="step" :autocomplete="autocomplete"
                    :aria-label="ariaLabel" :aria-describedby="errorMessage ? `${inputId}-error` : undefined"
                    :aria-invalid="hasError" :class="inputClasses" @input="handleInput" @change="handleChange"
                    @blur="handleBlur" @focus="handleFocus" @keydown="handleKeydown">

                <div v-if="$slots.suffix || suffixIcon || (type === 'password' && showPasswordToggle)"
                    class="base-input__suffix">
                    <slot name="suffix">
                        <button v-if="type === 'password' && showPasswordToggle" type="button"
                            class="base-input__password-toggle" @click="togglePasswordVisibility">
                            <Icon :name="showPassword ? 'heroicons:eye-slash' : 'heroicons:eye'"
                                class="base-input__icon" />
                        </button>
                        <Icon v-else-if="suffixIcon" :name="suffixIcon" class="base-input__icon" />
                    </slot>
                </div>
            </template>
        </div>

        <div v-if="helperText || errorMessage" class="base-input__helper">
            <p v-if="errorMessage" :id="`${inputId}-error`" class="base-input__error" role="alert">
                {{ errorMessage }}
            </p>
            <p v-else-if="helperText" class="base-input__helper-text">
                {{ helperText }}
            </p>
        </div>
    </div>
</template>

<script setup lang="ts">
interface BaseInputProps {
    modelValue?: string | number | boolean
    type?: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url' | 'search' | 'date' | 'datetime-local' | 'time' | 'checkbox'
    label?: string
    placeholder?: string
    disabled?: boolean
    readonly?: boolean
    required?: boolean
    maxlength?: number
    minlength?: number
    min?: string | number
    max?: string | number
    step?: string | number
    autocomplete?: string
    ariaLabel?: string
    helperText?: string
    errorMessage?: string
    prefixIcon?: string
    suffixIcon?: string
    showPasswordToggle?: boolean
    size?: 'sm' | 'md' | 'lg'
    variant?: 'default' | 'filled' | 'outlined'
}

interface BaseInputEmits {
    (e: 'update:modelValue', value: string | boolean): void
    (e: 'blur' | 'focus', event: FocusEvent): void
    (e: 'input', event: Event): void
    (e: 'keydown', event: KeyboardEvent): void
}

const props = withDefaults(defineProps<BaseInputProps>(), {
    modelValue: undefined,
    type: 'text',
    label: undefined,
    placeholder: undefined,
    disabled: false,
    readonly: false,
    required: false,
    maxlength: undefined,
    minlength: undefined,
    min: undefined,
    max: undefined,
    step: undefined,
    autocomplete: undefined,
    ariaLabel: undefined,
    helperText: undefined,
    errorMessage: undefined,
    prefixIcon: undefined,
    suffixIcon: undefined,
    showPasswordToggle: true,
    size: 'md',
    variant: 'outlined'
})

const emit = defineEmits<BaseInputEmits>()

const inputRef = ref<HTMLInputElement>()
const showPassword = ref(false)
const isFocused = ref(false)

const inputId = computed(() => {
    return `input-${Math.random().toString(36).substr(2, 9)}`
})

const computedType = computed(() => {
    if (props.type === 'password') {
        return showPassword.value ? 'text' : 'password'
    }
    return props.type
})

const hasError = computed(() => {
    return !!props.errorMessage
})

const wrapperClasses = computed(() => {
    return [
        'base-input__wrapper--' + props.variant,
        'base-input__wrapper--' + props.size,
        {
            'base-input__wrapper--focused': isFocused.value,
            'base-input__wrapper--error': hasError.value,
            'base-input__wrapper--disabled': props.disabled,
            'base-input__wrapper--checkbox': props.type === 'checkbox'
        }
    ]
})

const inputClasses = computed(() => {
    return [
        'base-input__field',
        'base-input__field--' + props.size,
        {
            'base-input__field--with-prefix': !!props.prefixIcon || !!slots.prefix,
            'base-input__field--with-suffix': !!props.suffixIcon || !!slots.suffix || (props.type === 'password' && props.showPasswordToggle)
        }
    ]
})

const checkboxVisualClasses = computed(() => {
    return [
        'base-input__checkbox-visual--' + props.size,
        {
            'base-input__checkbox-visual--checked': !!props.modelValue,
            'base-input__checkbox-visual--focused': isFocused.value,
            'base-input__checkbox-visual--error': hasError.value,
            'base-input__checkbox-visual--disabled': props.disabled
        }
    ]
})

const slots = useSlots()

const handleInput = (event: Event) => {
    const target = event.target as HTMLInputElement
    if (props.type !== 'checkbox') {
        emit('update:modelValue', target.value)
    }
    emit('input', event)
}

const handleChange = (event: Event) => {
    const target = event.target as HTMLInputElement
    if (props.type === 'checkbox') {
        emit('update:modelValue', target.checked)
    }
}

const handleBlur = (event: FocusEvent) => {
    isFocused.value = false
    emit('blur', event)
}

const handleFocus = (event: FocusEvent) => {
    isFocused.value = true
    emit('focus', event)
}

const handleKeydown = (event: KeyboardEvent) => {
    emit('keydown', event)
}

const togglePasswordVisibility = () => {
    showPassword.value = !showPassword.value
}

const focus = () => {
    inputRef.value?.focus()
}

const blur = () => {
    inputRef.value?.blur()
}

const select = () => {
    inputRef.value?.select()
}

defineExpose({
    focus,
    blur,
    select,
    inputRef
})
</script>

<style scoped>
/* =============================================
   BASE INPUT COMPONENT STYLES
   ============================================= */

.base-input {
    position: relative;
    width: 100%;
}

.base-input__label {
    display: block;
    font-size: var(--font-size-sm);
    font-weight: var(--font-weight-medium);
    color: var(--color-text-secondary);
    margin-bottom: var(--spacing-sm);
    line-height: var(--line-height-tight);
}

.base-input__label--required {
    color: var(--color-text-primary);
}

.base-input__required {
    color: var(--color-error-500);
    margin-left: var(--spacing-xs);
}

.base-input__wrapper {
    position: relative;
    display: flex;
    align-items: center;
    width: 100%;
    min-width: 0;
    transition: var(--transition-fast);
}

/* =============================================
   CHECKBOX SPECIFIC STYLING
   ============================================= */

.base-input__wrapper--checkbox {
    width: auto;
    padding: 1em;
    min-width: auto;
    display: inline-flex;
    align-items: center;
    gap: var(--spacing-sm);
    border: none;
    background: transparent;
    min-height: auto;
}

.base-input__checkbox-container {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
}

.base-input__checkbox-input {
    position: absolute;
    opacity: 0;
    width: 100%;
    height: 100%;
    margin: 0;
    padding: 0;
    cursor: pointer;
    z-index: 1;
}

.base-input__checkbox-input:disabled {
    cursor: not-allowed;
}

.base-input__checkbox-visual {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 2px solid var(--color-border-primary);
    border-radius: var(--border-radius-sm);
    background-color: var(--color-bg-primary);
    transition: all var(--transition-fast);
    box-shadow: var(--shadow-sm);
}

/* Checkbox size variants */
.base-input__checkbox-visual--sm {
    width: 1rem;
    height: 1rem;
}

.base-input__checkbox-visual--md {
    width: 1.25rem;
    height: 1.25rem;
}

.base-input__checkbox-visual--lg {
    width: 1.5rem;
    height: 1.5rem;
}

/* Checkbox states */
.base-input__checkbox-visual:hover:not(.base-input__checkbox-visual--disabled) {
    border-color: var(--color-border-secondary);
    box-shadow: var(--shadow-md);
    transform: translateY(-1px);
}

.base-input__checkbox-visual--focused {
    border-color: var(--color-cyan-custom);
    box-shadow: 0 0 0 3px rgba(67, 218, 216, 0.1), var(--shadow-md);
}

.base-input__checkbox-visual--checked {
    background-color: var(--color-cyan-custom);
    border-color: var(--color-cyan-custom);
    color: white;
}

.base-input__checkbox-visual--checked:hover:not(.base-input__checkbox-visual--disabled) {
    background-color: var(--color-cyan-custom-hover);
    border-color: var(--color-cyan-custom-hover);
}

.base-input__checkbox-visual--error {
    border-color: var(--color-error-500);
}

.base-input__checkbox-visual--error.base-input__checkbox-visual--focused {
    box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1), var(--shadow-md);
}

.base-input__checkbox-visual--disabled {
    opacity: 0.5;
    cursor: not-allowed;
    box-shadow: none;
    transform: none;
}

.base-input__checkbox-icon {
    width: 0.75rem;
    height: 0.75rem;
    color: currentColor;
    opacity: 0;
    transform: scale(0.5);
    transition: all var(--transition-fast);
}

.base-input__checkbox-visual--checked .base-input__checkbox-icon {
    opacity: 1;
    transform: scale(1);
}

.base-input__checkbox-visual--sm .base-input__checkbox-icon {
    width: 0.625rem;
    height: 0.625rem;
}

.base-input__checkbox-visual--lg .base-input__checkbox-icon {
    width: 1rem;
    height: 1rem;
}

.base-input__checkbox-label {
    display: flex;
    align-items: center;
    font-size: var(--font-size-base);
    font-weight: var(--font-weight-normal);
    color: var(--color-text-primary);
    line-height: var(--line-height-normal);
    cursor: pointer;
    user-select: none;
    transition: color var(--transition-fast);
}

.base-input__checkbox-label:hover {
    color: var(--color-text-secondary);
}

.base-input__wrapper--checkbox .base-input__checkbox-label--disabled {
    opacity: 0.5;
    cursor: not-allowed;
}

.base-input__wrapper--checkbox .base-input__checkbox-label--disabled:hover {
    color: var(--color-text-primary);
}

/* Outlined variant (default) */
.base-input__wrapper--outlined {
    border: 1px solid var(--color-border-primary);
    border-radius: var(--border-radius-md);
    background-color: var(--color-bg-primary);
}

.base-input__wrapper--outlined:hover:not(.base-input__wrapper--disabled) {
    border-color: var(--color-border-secondary);
}

.base-input__wrapper--outlined.base-input__wrapper--focused {
    border-color: var(--color-cyan-custom);
    box-shadow: 0 0 0 3px rgba(34, 211, 238, 0.1);
}

.base-input__wrapper--outlined.base-input__wrapper--error {
    border-color: var(--color-error-500);
}

.base-input__wrapper--outlined.base-input__wrapper--error.base-input__wrapper--focused {
    box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1);
}

/* Filled variant */
.base-input__wrapper--filled {
    border: 1px solid transparent;
    border-radius: var(--border-radius-md);
    background-color: var(--color-bg-secondary);
}

.base-input__wrapper--filled:hover:not(.base-input__wrapper--disabled) {
    background-color: var(--color-bg-tertiary);
}

.base-input__wrapper--filled.base-input__wrapper--focused {
    background-color: var(--color-bg-primary);
    border-color: var(--color-cyan-custom);
    box-shadow: 0 0 0 3px rgba(34, 211, 238, 0.1);
}

.base-input__wrapper--filled.base-input__wrapper--error {
    border-color: var(--color-error-500);
}

/* Default variant */
.base-input__wrapper--default {
    border: none;
    border-bottom: 2px solid var(--color-border-primary);
    border-radius: 0;
    background-color: transparent;
}

.base-input__wrapper--default:hover:not(.base-input__wrapper--disabled) {
    border-bottom-color: var(--color-border-secondary);
}

.base-input__wrapper--default.base-input__wrapper--focused {
    border-bottom-color: var(--color-cyan-custom);
}

.base-input__wrapper--default.base-input__wrapper--error {
    border-bottom-color: var(--color-error-500);
}

/* Size variants */
.base-input__wrapper--sm {
    min-height: 2rem;
}

.base-input__wrapper--md {
    min-height: 2.5rem;
}

.base-input__wrapper--lg {
    min-height: 3rem;
}

/* Disabled state */
.base-input__wrapper--disabled {
    opacity: 0.5;
    cursor: not-allowed;
}

.base-input__field {
    flex: 1;
    width: 100%;
    min-width: 0;
    border: none;
    outline: none;
    background: transparent;
    color: var(--color-text-primary);
    font-size: var(--font-size-base);
    font-weight: var(--font-weight-normal);
    line-height: var(--line-height-normal);
    transition: var(--transition-fast);
}

.base-input__field::placeholder {
    color: var(--color-text-tertiary);
}

.base-input__field:disabled {
    cursor: not-allowed;
}

/* Field size variants */
.base-input__field--sm {
    padding: var(--spacing-sm) var(--spacing-md);
    font-size: var(--font-size-sm);
}

.base-input__field--md {
    padding: var(--spacing-md) var(--spacing-lg);
    font-size: var(--font-size-base);
}

.base-input__field--lg {
    padding: var(--spacing-lg) var(--spacing-xl);
    font-size: var(--font-size-lg);
}

/* Field padding adjustments for prefix/suffix */
.base-input__field--with-prefix {
    padding-left: var(--spacing-xs);
}

.base-input__field--with-suffix {
    padding-right: var(--spacing-xs);
}

.base-input__prefix,
.base-input__suffix {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0 var(--spacing-md);
    color: var(--color-text-tertiary);
}

.base-input__icon {
    width: 1rem;
    height: 1rem;
    color: var(--color-text-tertiary);
}

.base-input__password-toggle {
    background: none;
    border: none;
    cursor: pointer;
    padding: var(--spacing-xs);
    border-radius: var(--border-radius-sm);
    color: var(--color-text-tertiary);
    transition: var(--transition-fast);
}

.base-input__password-toggle:hover {
    background-color: var(--color-bg-secondary);
    color: var(--color-text-secondary);
}

.base-input__password-toggle:focus {
    outline: 2px solid var(--color-cyan-custom);
    outline-offset: 2px;
}

.base-input__helper {
    margin-top: var(--spacing-sm);
}

.base-input__helper-text {
    font-size: var(--font-size-sm);
    color: var(--color-text-tertiary);
    line-height: var(--line-height-tight);
}

.base-input__error {
    font-size: var(--font-size-sm);
    color: var(--color-error-500);
    line-height: var(--line-height-tight);
    margin: 0;
}

/* =============================================
   THEME-SPECIFIC CHECKBOX STYLING
   ============================================= */

/* Dark theme checkboxes */
[data-theme="dark"] .base-input__checkbox-visual {
    border-color: var(--color-border-primary);
    background-color: var(--color-bg-secondary);
    box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.2);
}

[data-theme="dark"] .base-input__checkbox-visual--checked {
    background-color: var(--color-cyan-custom);
    border-color: var(--color-cyan-custom);
    box-shadow: 0 0 8px rgba(34, 211, 238, 0.3);
}

[data-theme="dark"] .base-input__checkbox-visual--focused {
    box-shadow: 0 0 0 3px rgba(34, 211, 238, 0.2), inset 0 1px 2px rgba(0, 0, 0, 0.2);
}

/* Green hacker theme special effects */
[data-theme="green-hacker"] .base-input__wrapper--outlined,
.green-hacker .base-input__wrapper--outlined {
    border-color: var(--color-hacker-green-dark);
    background-color: var(--color-hacker-black);
}

[data-theme="green-hacker"] .base-input__wrapper--outlined.base-input__wrapper--focused,
.green-hacker .base-input__wrapper--outlined.base-input__wrapper--focused {
    border-color: var(--color-hacker-green-primary);
    box-shadow: 0 0 10px rgba(0, 255, 0, 0.3);
}

[data-theme="green-hacker"] .base-input__field,
.green-hacker .base-input__field {
    color: var(--color-hacker-green-primary);
    text-shadow: 0 0 5px rgba(0, 255, 0, 0.2);
}

[data-theme="green-hacker"] .base-input__field::placeholder,
.green-hacker .base-input__field::placeholder {
    color: var(--color-hacker-green-tertiary);
}

[data-theme="green-hacker"] .base-input__icon,
.green-hacker .base-input__icon {
    color: var(--color-hacker-green-secondary);
}

/* Green hacker theme checkboxes */
[data-theme="green-hacker"] .base-input__checkbox-visual,
.green-hacker .base-input__checkbox-visual {
    border-color: var(--color-hacker-green-dark);
    background-color: var(--color-hacker-black);
    box-shadow: 0 0 5px rgba(0, 255, 0, 0.1), inset 0 1px 2px rgba(0, 0, 0, 0.5);
}

[data-theme="green-hacker"] .base-input__checkbox-visual:hover:not(.base-input__checkbox-visual--disabled),
.green-hacker .base-input__checkbox-visual:hover:not(.base-input__checkbox-visual--disabled) {
    border-color: var(--color-hacker-green-secondary);
    box-shadow: 0 0 10px rgba(0, 255, 0, 0.2), inset 0 1px 2px rgba(0, 0, 0, 0.5);
    transform: translateY(-1px);
}

[data-theme="green-hacker"] .base-input__checkbox-visual--focused,
.green-hacker .base-input__checkbox-visual--focused {
    border-color: var(--color-hacker-green-primary);
    box-shadow: 0 0 0 3px rgba(0, 255, 0, 0.2), 0 0 15px rgba(0, 255, 0, 0.3);
}

[data-theme="green-hacker"] .base-input__checkbox-visual--checked,
.green-hacker .base-input__checkbox-visual--checked {
    background-color: var(--color-hacker-green-primary);
    border-color: var(--color-hacker-green-primary);
    color: var(--color-hacker-black);
    box-shadow: 0 0 15px rgba(0, 255, 0, 0.5), 0 0 30px rgba(0, 255, 0, 0.3);
    text-shadow: none;
}

[data-theme="green-hacker"] .base-input__checkbox-visual--checked:hover:not(.base-input__checkbox-visual--disabled),
.green-hacker .base-input__checkbox-visual--checked:hover:not(.base-input__checkbox-visual--disabled) {
    background-color: var(--color-hacker-green-matrix);
    border-color: var(--color-hacker-green-matrix);
    box-shadow: 0 0 20px rgba(0, 255, 65, 0.6), 0 0 40px rgba(0, 255, 65, 0.4);
}

[data-theme="green-hacker"] .base-input__checkbox-label,
.green-hacker .base-input__checkbox-label {
    color: var(--color-hacker-green-primary);
    text-shadow: 0 0 5px rgba(0, 255, 0, 0.2);
    font-family: var(--font-family-hacker);
}

[data-theme="green-hacker"] .base-input__checkbox-label:hover,
.green-hacker .base-input__checkbox-label:hover {
    color: var(--color-hacker-green-matrix);
    text-shadow: 0 0 8px rgba(0, 255, 65, 0.4);
}

/* Responsive design */
@media (max-width: 768px) {
    .base-input__wrapper {
        min-height: 44px;
        /* Minimum touch target size */
    }

    .base-input__field {
        font-size: 16px;
        /* Prevents zoom on iOS */
    }
}

/* High contrast mode */
@media (prefers-contrast: high) {
    .base-input__wrapper--outlined {
        border-width: 2px;
    }

    .base-input__wrapper--filled {
        border-width: 2px;
    }

    .base-input__wrapper--default {
        border-bottom-width: 3px;
    }
}

/* Reduced motion */
@media (prefers-reduced-motion: reduce) {

    .base-input__wrapper,
    .base-input__field,
    .base-input__password-toggle {
        transition: none;
    }
}
</style>