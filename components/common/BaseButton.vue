<template>
    <button :type="type" :disabled="disabled || loading" :class="buttonClasses" :aria-label="ariaLabel"
        @click="handleClick">
        <Icon v-if="loading" name="heroicons:arrow-path" class="animate-spin mr-2 h-4 w-4" />
        <Icon v-else-if="icon && iconPosition === 'left'" :name="icon" class="mr-2 h-4 w-4" />
        <span v-if="$slots.default || label">
            <slot>{{ label }}</slot>
        </span>
        <Icon v-if="icon && iconPosition === 'right'" :name="icon" class="ml-2 h-4 w-4" />
    </button>
</template>

<script setup lang="ts">
interface BaseButtonProps {
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'success'
    size?: 'sm' | 'md' | 'lg' | 'xl'
    type?: 'button' | 'submit' | 'reset'
    disabled?: boolean
    loading?: boolean
    icon?: string
    iconPosition?: 'left' | 'right'
    label?: string
    ariaLabel?: string
    fullWidth?: boolean
    rounded?: boolean
}

interface BaseButtonEmits {
    (e: 'click', event: MouseEvent): void
}

const props = withDefaults(defineProps<BaseButtonProps>(), {
    variant: 'primary',
    size: 'md',
    type: 'button',
    disabled: false,
    loading: false,
    iconPosition: 'left',
    fullWidth: false,
    rounded: false
})

const emit = defineEmits<BaseButtonEmits>()

const handleClick = (event: MouseEvent) => {
    if (!props.disabled && !props.loading) {
        emit('click', event)
    }
}

const buttonClasses = computed(() => {
    const classes = [
        'base-button',
        'inline-flex',
        'items-center',
        'justify-center',
        'font-medium',
        'transition-all',
        'duration-200',
        'focus:outline-none',
        'focus:ring-2',
        'focus:ring-offset-2',
        'disabled:opacity-50',
        'disabled:cursor-not-allowed'
    ]

    // Size classes
    switch (props.size) {
        case 'sm':
            classes.push('px-3', 'py-1.5', 'text-sm')
            break
        case 'md':
            classes.push('px-4', 'py-2', 'text-base')
            break
        case 'lg':
            classes.push('px-6', 'py-3', 'text-lg')
            break
        case 'xl':
            classes.push('px-8', 'py-4', 'text-xl')
            break
    }

    // Variant classes
    switch (props.variant) {
        case 'primary':
            classes.push(
                'base-button--primary',
                'text-white',
                'focus:ring-cyan-500'
            )
            break
        case 'secondary':
            classes.push(
                'base-button--secondary',
                'focus:ring-gray-500'
            )
            break
        case 'outline':
            classes.push(
                'base-button--outline',
                'border-2',
                'focus:ring-cyan-500'
            )
            break
        case 'ghost':
            classes.push(
                'base-button--ghost',
                'focus:ring-gray-500'
            )
            break
        case 'danger':
            classes.push(
                'base-button--danger',
                'text-white',
                'focus:ring-red-500'
            )
            break
        case 'success':
            classes.push(
                'base-button--success',
                'text-white',
                'focus:ring-green-500'
            )
            break
    }

    // Border radius
    if (props.rounded) {
        classes.push('rounded-full')
    } else {
        classes.push('rounded-lg')
    }

    // Full width
    if (props.fullWidth) {
        classes.push('w-full')
    }

    return classes
})
</script>

<style scoped>
/* =============================================
   BASE BUTTON COMPONENT STYLES
   ============================================= */

.base-button {
    position: relative;
    border: none;
    cursor: pointer;
    user-select: none;
    text-decoration: none;
    -webkit-appearance: none;
    -moz-appearance: none;
    appearance: none;
}

/* Primary variant */
.base-button--primary {
    background-color: var(--color-cyan-custom);
    color: var(--color-cyan-text-custom);
}

.base-button--primary:hover:not(:disabled) {
    background-color: var(--color-cyan-custom-hover);
    transform: translateY(-1px);
    box-shadow: var(--shadow-lg);
}

.base-button--primary:active:not(:disabled) {
    transform: translateY(0);
    box-shadow: var(--shadow-md);
}

/* Secondary variant */
.base-button--secondary {
    background-color: var(--color-bg-secondary);
    color: var(--color-text-primary);
    border: 1px solid var(--color-border-primary);
}

.base-button--secondary:hover:not(:disabled) {
    background-color: var(--color-bg-tertiary);
    border-color: var(--color-border-secondary);
    transform: translateY(-1px);
    box-shadow: var(--shadow-md);
}

.base-button--secondary:active:not(:disabled) {
    transform: translateY(0);
    box-shadow: var(--shadow-sm);
}

/* Outline variant */
.base-button--outline {
    background-color: transparent;
    color: var(--color-cyan-custom);
    border-color: var(--color-cyan-custom);
}

.base-button--outline:hover:not(:disabled) {
    background-color: var(--color-cyan-custom);
    color: var(--color-cyan-text-custom);
    transform: translateY(-1px);
    box-shadow: var(--shadow-md);
}

.base-button--outline:active:not(:disabled) {
    transform: translateY(0);
    box-shadow: var(--shadow-sm);
}

/* Ghost variant */
.base-button--ghost {
    background-color: transparent;
    color: var(--color-text-primary);
}

.base-button--ghost:hover:not(:disabled) {
    background-color: var(--color-bg-secondary);
    transform: translateY(-1px);
}

.base-button--ghost:active:not(:disabled) {
    transform: translateY(0);
    background-color: var(--color-bg-tertiary);
}

/* Danger variant */
.base-button--danger {
    background-color: var(--color-error-500);
    color: white;
}

.base-button--danger:hover:not(:disabled) {
    background-color: var(--color-error-600);
    transform: translateY(-1px);
    box-shadow: var(--shadow-lg);
}

.base-button--danger:active:not(:disabled) {
    transform: translateY(0);
    box-shadow: var(--shadow-md);
}

/* Success variant */
.base-button--success {
    background-color: var(--color-success-500);
    color: white;
}

.base-button--success:hover:not(:disabled) {
    background-color: var(--color-success-600);
    transform: translateY(-1px);
    box-shadow: var(--shadow-lg);
}

.base-button--success:active:not(:disabled) {
    transform: translateY(0);
    box-shadow: var(--shadow-md);
}

/* Focus ring colors */
.base-button:focus {
    outline: 2px solid var(--color-cyan-custom);
    outline-offset: 2px;
}

/* Green hacker theme special effects */
[data-theme="green-hacker"] .base-button--primary,
.green-hacker .base-button--primary {
    background-color: var(--color-hacker-green-primary);
    color: var(--color-hacker-black);
    text-shadow: 0 0 5px rgba(0, 255, 0, 0.3);
    box-shadow: 0 0 10px rgba(0, 255, 0, 0.2);
}

[data-theme="green-hacker"] .base-button--primary:hover:not(:disabled),
.green-hacker .base-button--primary:hover:not(:disabled) {
    background-color: var(--color-hacker-green-secondary);
    box-shadow: 0 0 15px rgba(0, 255, 0, 0.4);
}

[data-theme="green-hacker"] .base-button--outline,
.green-hacker .base-button--outline {
    border-color: var(--color-hacker-green-primary);
    color: var(--color-hacker-green-primary);
    text-shadow: 0 0 5px rgba(0, 255, 0, 0.3);
}

[data-theme="green-hacker"] .base-button--outline:hover:not(:disabled),
.green-hacker .base-button--outline:hover:not(:disabled) {
    background-color: var(--color-hacker-green-primary);
    color: var(--color-hacker-black);
    box-shadow: 0 0 15px rgba(0, 255, 0, 0.4);
}

/* Responsive design */
@media (max-width: 768px) {
    .base-button {
        min-height: 44px;
        /* Minimum touch target size */
    }
}

/* High contrast mode */
@media (prefers-contrast: high) {
    .base-button {
        border-width: 2px;
    }
}

/* Reduced motion */
@media (prefers-reduced-motion: reduce) {
    .base-button {
        transition: none;
    }

    .base-button:hover:not(:disabled) {
        transform: none;
    }

    .base-button:active:not(:disabled) {
        transform: none;
    }
}
</style>