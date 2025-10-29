<template>
    <div class="language-switcher relative">
        <button @click="toggleDropdown"
            class="language-switcher__button flex items-center gap-2 px-3 py-2 rounded-lg border transition-colors"
            :class="{ 'language-switcher__button--active': isDropdownOpen }"
            style="border-color: var(--color-border-primary); background-color: var(--color-bg-primary); color: var(--color-text-primary);"
            onmouseover="this.style.borderColor='var(--color-border-secondary)'; this.style.backgroundColor='var(--color-bg-secondary)'"
            onmouseout="this.style.borderColor='var(--color-border-primary)'; this.style.backgroundColor='var(--color-bg-primary)'">
            <span class="language-switcher__flag">{{ currentLanguage.flag }}</span>
            <span class="hidden sm:inline language-switcher__name">{{ currentLanguage.nativeName }}</span>
            <Icon name="heroicons:chevron-down" class="language-switcher__icon h-4 w-4 transition-transform"
                :class="{ 'rotate-180': isDropdownOpen }" />
        </button>

        <!-- Dropdown Menu -->
        <Transition name="language-dropdown">
            <div v-if="isDropdownOpen"
                class="language-switcher__dropdown absolute top-full right-0 mt-2 w-48 rounded-lg shadow-lg border z-50"
                style="background-color: var(--color-bg-primary); border-color: var(--color-border-primary);">
                <div class="language-switcher__options py-2">
                    <button v-for="language in availableLanguages" :key="language.code"
                        @click="handleLanguageSwitch(language.code)"
                        class="language-switcher__option flex items-center gap-3 w-full px-4 py-3 text-left transition-colors"
                        :class="{ 'language-switcher__option--active': language.code === currentLanguage.code }"
                        style="color: var(--color-text-primary);"
                        onmouseover="this.style.backgroundColor='var(--color-bg-secondary)'"
                        onmouseout="this.style.backgroundColor='transparent'">
                        <span class="language-switcher__option-flag">{{ language.flag }}</span>
                        <span class="language-switcher__option-name">{{ language.nativeName }}</span>
                        <Icon v-if="language.code === currentLanguage.code" name="heroicons:check"
                            class="language-switcher__check h-4 w-4 ml-auto" style="color: var(--color-cyan-custom);" />
                    </button>
                </div>
            </div>
        </Transition>
    </div>
</template>

<script setup lang="ts">
import { useI18nHelpers } from '~/composables/useI18nHelpers'

const { currentLanguage, availableLanguages, switchLanguageInstant } = useI18nHelpers()

const isDropdownOpen = ref(false)

const toggleDropdown = () => {
    isDropdownOpen.value = !isDropdownOpen.value
}

const handleLanguageSwitch = async (languageCode: string) => {
    await switchLanguageInstant(languageCode) // Use instant switching for better UX
    isDropdownOpen.value = false
}

// Close dropdown when clicking outside
onMounted(() => {
    const handleClickOutside = (event: Event) => {
        const target = event.target as HTMLElement
        if (!target.closest('.language-switcher')) {
            isDropdownOpen.value = false
        }
    }

    document.addEventListener('click', handleClickOutside)

    onUnmounted(() => {
        document.removeEventListener('click', handleClickOutside)
    })
})
</script>

<style scoped>
/* =============================================
   LANGUAGE SWITCHER COMPONENT STYLES
   ============================================= */

.language-switcher {
    position: relative;
    display: inline-block;
}

.language-switcher__button {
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

.language-switcher__button:hover {
    border-color: var(--color-border-secondary);
    background-color: var(--color-bg-secondary);
}

.language-switcher__button--active {
    border-color: var(--color-cyan-custom);
    box-shadow: 0 0 0 3px rgba(34, 211, 238, 0.1);
}

.language-switcher__flag {
    font-size: 1.125rem;
    line-height: 1;
}

.language-switcher__name {
    font-size: var(--font-size-sm);
    font-weight: var(--font-weight-medium);
    color: var(--color-text-primary);
}

.language-switcher__icon {
    width: 1rem;
    height: 1rem;
    color: var(--color-text-secondary);
    transition: transform var(--transition-normal);
}

.language-switcher__dropdown {
    position: absolute;
    top: 100%;
    right: 0;
    margin-top: 0.5rem;
    width: 12rem;
    background-color: var(--color-bg-primary);
    border: 1px solid var(--color-border-primary);
    border-radius: var(--border-radius-lg);
    box-shadow: var(--shadow-lg);
    z-index: var(--z-index-dropdown);
}

.language-switcher__options {
    padding: 0.5rem 0;
}

.language-switcher__option {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    width: 100%;
    padding: 0.75rem 1rem;
    border: none;
    background: none;
    color: var(--color-text-primary);
    font-size: var(--font-size-sm);
    text-align: left;
    cursor: pointer;
    transition: var(--transition-fast);
}

.language-switcher__option:hover {
    background-color: var(--color-bg-secondary);
}

.language-switcher__option--active {
    background-color: rgba(34, 211, 238, 0.1);
    color: var(--color-cyan-custom);
}

.language-switcher__option-flag {
    font-size: 1.125rem;
    line-height: 1;
}

.language-switcher__option-name {
    font-weight: var(--font-weight-medium);
    flex: 1;
}

.language-switcher__check {
    width: 1rem;
    height: 1rem;
    color: var(--color-cyan-custom);
}

/* =============================================
   DROPDOWN ANIMATIONS
   ============================================= */

.language-dropdown-enter-active,
.language-dropdown-leave-active {
    transition: all var(--transition-fast);
    transform-origin: top right;
}

.language-dropdown-enter-from {
    opacity: 0;
    transform: scale(0.95) translateY(-0.5rem);
}

.language-dropdown-leave-to {
    opacity: 0;
    transform: scale(0.95) translateY(-0.5rem);
}

/* =============================================
   RESPONSIVE DESIGN
   ============================================= */

@media (max-width: 640px) {
    .language-switcher__dropdown {
        right: auto;
        left: 0;
        width: 10rem;
    }

    .language-switcher__button {
        min-width: 2.5rem;
        padding: 0.375rem 0.5rem;
    }

    .language-switcher__name {
        display: none;
    }
}
</style>