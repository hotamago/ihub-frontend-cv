<template>
    <Teleport to="body">
        <TransitionGroup name="toast" tag="div" class="fixed top-4 right-4 space-y-3 max-w-sm"
            style="z-index: var(--z-index-popover);">
            <div v-for="toast in toasts" :key="toast.id"
                class="toast-container relative overflow-hidden rounded-xl shadow-2xl border backdrop-blur-sm"
                :class="[getVariantClass(toast.variant), { 'pointer-events-none': !toast.closable }]">

                <!-- Progress Bar -->
                <div v-if="toast.duration && toast.duration > 0"
                    class="absolute top-0 left-0 h-1 bg-current opacity-20 transition-all duration-300 ease-linear"
                    :style="{ width: `${getProgressWidth(toast)}%` }">
                </div>

                <!-- Toast Content -->
                <div class="flex items-start p-4">
                    <!-- Icon -->
                    <div v-if="toast.showIcon" class="flex-shrink-0 mr-3 mt-0.5">
                        <Icon :name="getIconName(toast.variant)" class="w-5 h-5" :class="getIconClass(toast.variant)" />
                    </div>

                    <!-- Content -->
                    <div class="flex-1 min-w-0">
                        <h4 v-if="toast.title" class="font-semibold text-sm mb-1 leading-tight">
                            {{ toast.title }}
                        </h4>
                        <p class="text-sm leading-relaxed" :class="{ 'mt-1': toast.title }">
                            {{ toast.message }}
                        </p>
                    </div>

                    <!-- Close Button -->
                    <button v-if="toast.closable" @click="remove(toast.id)"
                        class="flex-shrink-0 ml-3 p-1 rounded-lg transition-all duration-200 hover:bg-black/10 active:scale-95"
                        :aria-label="$t('common.close')">
                        <Icon name="mdi:close" class="w-4 h-4" />
                    </button>
                </div>

                <!-- Action Buttons (if any) -->
                <div v-if="toast.actions && toast.actions.length > 0" class="px-4 pb-3 flex gap-2">
                    <button v-for="action in toast.actions" :key="action.key"
                        @click="handleAction(toast.id, action.key)"
                        class="px-3 py-1.5 text-xs font-medium rounded-lg transition-all duration-200 hover:bg-black/10 active:scale-95"
                        :class="action.variant === 'primary' ? 'bg-current bg-opacity-20 hover:bg-opacity-30' : ''">
                        {{ action.label }}
                    </button>
                </div>
            </div>
        </TransitionGroup>
    </Teleport>
</template>

<script setup lang="ts">
const { toasts, remove } = useMyToast()

// Calculate progress bar width based on remaining time
function getProgressWidth(toast: { duration?: number; createdAt: number }): number {
    if (!toast.duration || toast.duration <= 0) return 100

    const elapsed = Date.now() - toast.createdAt
    const remaining = Math.max(0, toast.duration - elapsed)
    return (remaining / toast.duration) * 100
}

function getVariantClass(variant: "default" | "success" | "error" | "warning" | "info" | undefined) {
    const baseClasses = 'border-l-4'
    const variantClasses: Record<string, string> = {
        'default': 'bg-gray-50 text-gray-900 border-gray-400 dark:bg-gray-800 dark:text-gray-100 dark:border-gray-600',
        'success': 'bg-green-50 text-green-900 border-green-500 dark:bg-green-900/20 dark:text-green-100 dark:border-green-400',
        'error': 'bg-red-50 text-red-900 border-red-500 dark:bg-red-900/20 dark:text-red-100 dark:border-red-400',
        'warning': 'bg-yellow-50 text-yellow-900 border-yellow-500 dark:bg-yellow-900/20 dark:text-yellow-100 dark:border-yellow-400',
        'info': 'bg-blue-50 text-blue-900 border-blue-500 dark:bg-blue-900/20 dark:text-blue-100 dark:border-blue-400'
    }
    return `${baseClasses} ${variantClasses[variant ?? 'default']}`
}

function getIconName(variant: "default" | "success" | "error" | "warning" | "info" | undefined) {
    const iconMap: Record<string, string> = {
        'success': 'mdi:check-circle',
        'error': 'mdi:alert-circle',
        'warning': 'mdi:alert',
        'info': 'mdi:information',
        'default': 'mdi:bell'
    }
    return iconMap[variant ?? 'default'] || 'mdi:bell'
}

function getIconClass(variant: "default" | "success" | "error" | "warning" | "info" | undefined) {
    const iconClasses: Record<string, string> = {
        'success': 'text-green-600 dark:text-green-400',
        'error': 'text-red-600 dark:text-red-400',
        'warning': 'text-yellow-600 dark:text-yellow-400',
        'info': 'text-blue-600 dark:text-blue-400',
        'default': 'text-gray-600 dark:text-gray-400'
    }
    return iconClasses[variant ?? 'default'] || iconClasses.default
}

function handleAction(toastId: string, actionKey: string) {
    // Emit action event that can be handled by the toast creator
    const toast = toasts.value.find(t => t.id === toastId)
    if (toast?.onAction) {
        toast.onAction(actionKey)
    }
    remove(toastId)
}
</script>

<style scoped>
/* Toast Animations */
.toast-enter-active,
.toast-leave-active {
    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.toast-enter-from {
    opacity: 0;
    transform: translateX(100%) scale(0.95);
}

.toast-leave-to {
    opacity: 0;
    transform: translateX(100%) scale(0.95);
}

.toast-move {
    transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

/* Toast Container Styles */
.toast-container {
    min-width: 320px;
    max-width: 400px;
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
}

/* Dark mode adjustments */
@media (prefers-color-scheme: dark) {
    .toast-container {
        box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.3), 0 4px 6px -2px rgba(0, 0, 0, 0.2);
    }
}

/* Responsive adjustments */
@media (max-width: 640px) {
    .toast-container {
        min-width: 280px;
        max-width: calc(100vw - 2rem);
    }
}

/* Progress bar animation */
.toast-container .absolute {
    animation: progress-shrink linear forwards;
}

@keyframes progress-shrink {
    from {
        width: 100%;
    }

    to {
        width: 0%;
    }
}

/* Hover effects */
.toast-container:hover {
    transform: translateY(-1px);
    box-shadow: 0 12px 30px -8px rgba(0, 0, 0, 0.15);
}

/* Focus styles for accessibility */
.toast-container button:focus {
    outline: 2px solid currentColor;
    outline-offset: 2px;
}
</style>