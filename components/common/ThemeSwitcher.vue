<template>
    <div class="theme-switcher">
        <button @click="toggleTheme"
            class="theme-switcher__button flex items-center gap-2 px-3 py-2 rounded-lg border transition-colors"
            :title="$t('common.theme.toggle')" :aria-label="$t('common.theme.toggle')">
            <Icon :name="getCurrentThemeInfo.icon" class="theme-switcher__icon h-4 w-4 transition-all duration-300"
                :class="{
                    'rotate-180': isDarkMode,
                    'animate-pulse': isGreenHackerMode
                }" />
            <span class="hidden sm:inline theme-switcher__label">{{ getThemeLabel(getCurrentThemeInfo.key) }}</span>
        </button>
    </div>
</template>

<script setup lang="ts">
import { useTheme } from '~/composables/useTheme'

const { getCurrentThemeInfo, isDarkMode, isGreenHackerMode, toggleTheme, initializeTheme, listenToStorageChanges } = useTheme()
const { t } = useI18n()

// Get theme label with explicit translation keys (helps vue-i18n-extract)
const getThemeLabel = (themeKey: string) => {
    // These explicit translation keys help vue-i18n-extract understand what keys are being used
    switch (themeKey) {
        case 'light':
            return t('common.theme.light')
        case 'dark':
            return t('common.theme.dark')
        case 'green-hacker':
            return t('common.theme.green-hacker')
        default:
            return t('common.theme.light')
    }
}

// Initialize theme state and listeners on component mount
onMounted(() => {
    // Sync with existing theme state (set by plugin)
    initializeTheme()

    // Listen to storage changes for cross-tab sync
    const cleanupStorageListener = listenToStorageChanges()

    // Cleanup on unmount
    onUnmounted(() => {
        if (cleanupStorageListener) {
            cleanupStorageListener()
        }
    })
})
</script>

<style scoped>
/* =============================================
   THEME SWITCHER COMPONENT STYLES
   ============================================= */

.theme-switcher {
    position: relative;
    display: inline-block;
}

.theme-switcher__button {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.5rem 0.75rem;
    border: 1px solid var(--color-border-primary);
    border-radius: var(--border-radius-lg);
    background-color: var(--color-bg-primary);
    color: var(--color-text-primary);
    font-size: var(--font-size-sm);
    font-weight: var(--font-weight-medium);
    cursor: pointer;
    transition: var(--transition-normal);
    min-width: 3rem;
}

.theme-switcher__button:hover {
    border-color: var(--color-border-secondary);
    background-color: var(--color-bg-secondary);
    transform: translateY(-1px);
    box-shadow: var(--shadow-sm);
}

.theme-switcher__button:active {
    transform: translateY(0);
    box-shadow: none;
}

.theme-switcher__icon {
    width: 1rem;
    height: 1rem;
    color: var(--color-text-secondary);
    transition: all var(--transition-normal);
}

.theme-switcher__label {
    font-size: var(--font-size-sm);
    font-weight: var(--font-weight-medium);
    color: var(--color-text-primary);
    transition: color var(--transition-normal);
}

/* Icon color changes based on theme */
[data-theme="light"] .theme-switcher__icon,
.light .theme-switcher__icon {
    color: #f59e0b;
    /* Yellow for sun */
}

[data-theme="dark"] .theme-switcher__icon,
.dark .theme-switcher__icon {
    color: #6366f1;
    /* Indigo for moon */
}

[data-theme="green-hacker"] .theme-switcher__icon,
.green-hacker .theme-switcher__icon {
    color: #00ff00;
    /* Matrix green for computer */
    text-shadow: 0 0 10px rgba(0, 255, 0, 0.5);
}

/* Special glow effect for green hacker theme button */
[data-theme="green-hacker"] .theme-switcher__button,
.green-hacker .theme-switcher__button {
    border-color: var(--color-hacker-green-dark);
    box-shadow: 0 0 5px rgba(0, 255, 0, 0.3);
}

[data-theme="green-hacker"] .theme-switcher__button:hover,
.green-hacker .theme-switcher__button:hover {
    border-color: var(--color-hacker-green-secondary);
    box-shadow: 0 0 10px rgba(0, 255, 0, 0.5);
}

/* =============================================
   RESPONSIVE DESIGN
   ============================================= */

@media (max-width: 640px) {
    .theme-switcher__button {
        min-width: 2.5rem;
        padding: 0.375rem 0.5rem;
    }

    .theme-switcher__label {
        display: none;
    }
}

/* =============================================
   ACCESSIBILITY & FOCUS STATES
   ============================================= */

.theme-switcher__button:focus {
    outline: 2px solid var(--color-cyan-custom);
    outline-offset: 2px;
}

/* Special focus for green hacker theme */
[data-theme="green-hacker"] .theme-switcher__button:focus,
.green-hacker .theme-switcher__button:focus {
    outline: 2px solid var(--color-hacker-green-primary);
    outline-offset: 2px;
}

/* High contrast mode support */
@media (prefers-contrast: high) {
    .theme-switcher__button {
        border-width: 2px;
    }
}

/* Reduced motion support */
@media (prefers-reduced-motion: reduce) {

    .theme-switcher__button,
    .theme-switcher__icon,
    .theme-switcher__label {
        transition: none;
    }

    .theme-switcher__icon {
        animation: none !important;
    }
}
</style>