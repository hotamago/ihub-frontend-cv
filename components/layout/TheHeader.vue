<template>
    <header class="header-sticky backdrop-blur-sm sticky top-0 z-50 border-b"
        style="background-color: var(--color-bg-primary); border-bottom-color: var(--color-border-primary);">
        <div class="container mx-auto px-6 flex justify-between items-center py-5">
            <!-- Logo -->
            <NuxtLink to="/" class="flex items-center gap-2">
                <NuxtImg src="/images/logos/logo.png" alt="logo" class="w-10 h-10" />
            </NuxtLink>

            <!-- Desktop Navigation -->
            <nav class="hidden md:flex items-center space-x-8">
                <template v-for="item in mainNavigation" :key="item.key">
                    <!-- Simple Navigation Link -->
                    <NuxtLink v-if="!item.children" :to="item.href || '#'" class="font-semibold transition-colors"
                        style="color: var(--color-text-secondary);"
                        onmouseover="this.style.color='var(--color-text-primary)'"
                        onmouseout="this.style.color='var(--color-text-secondary)'">
                        {{ $t(item.translationKey) }}
                    </NuxtLink>

                    <!-- Dropdown Navigation -->
                    <div v-else class="relative group">
                        <button class="font-semibold flex items-center gap-1 transition-colors"
                            style="color: var(--color-text-secondary);"
                            onmouseover="this.style.color='var(--color-text-primary)'"
                            onmouseout="this.style.color='var(--color-text-secondary)'">
                            {{ $t(item.translationKey) }}
                            <Icon :name="item.icon || 'heroicons:chevron-down'"
                                class="h-4 w-4 transition-transform group-hover:rotate-180" />
                        </button>
                        <!-- Dropdown Menu -->
                        <div class="absolute top-full left-0 w-64 rounded-lg shadow-lg border opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50"
                            style="background-color: var(--color-bg-primary); border-color: var(--color-border-primary);">
                            <div class="py-2">
                                <NuxtLink v-for="child in item.children" :key="child.key" :to="child.href || '#'"
                                    class="block px-4 py-3 transition-colors"
                                    style="color: var(--color-text-secondary);"
                                    onmouseover="this.style.backgroundColor='var(--color-bg-secondary)'; this.style.color='var(--color-text-primary)'"
                                    onmouseout="this.style.backgroundColor='transparent'; this.style.color='var(--color-text-secondary)'">
                                    <div class="font-semibold">{{ $t(child.translationKey) }}</div>
                                    <div v-if="child.descriptionKey" class="text-sm"
                                        style="color: var(--color-text-tertiary);">
                                        {{ $t(child.descriptionKey) }}
                                    </div>
                                </NuxtLink>
                            </div>
                        </div>
                    </div>
                </template>
            </nav>

            <!-- Right side actions -->
            <div class="flex items-center gap-4">
                <!-- Theme Switcher - Hidden on mobile, shown on desktop -->
                <div class="hidden md:block">
                    <ThemeSwitcher />
                </div>

                <!-- Language Switcher - Hidden on mobile, shown on desktop -->
                <div class="hidden md:block">
                    <LanguageSwitcher />
                </div>

                <!-- Authenticated User Interface -->
                <template v-if="isLoggedIn">
                    <!-- Notification Icon -->
                    <div class="relative hidden md:block notification-dropdown">
                        <button @click="toggleNotificationDropdown" class="relative p-2 rounded-lg transition-colors"
                            style="color: var(--color-text-secondary);"
                            onmouseover="this.style.color='var(--color-text-primary)'; this.style.backgroundColor='var(--color-bg-secondary)'"
                            onmouseout="this.style.color='var(--color-text-secondary)'; this.style.backgroundColor='transparent'">
                            <Icon name="heroicons:bell" class="h-6 w-6" />
                            <!-- Notification Badge -->
                            <span v-if="unreadCount > 0"
                                class="absolute -top-1 -right-1 h-5 w-5 rounded-full text-xs font-bold flex items-center justify-center"
                                style="background-color: var(--color-red-500); color: white;">
                                {{ unreadCount > 99 ? '99+' : unreadCount }}
                            </span>
                        </button>

                        <!-- Notification Dropdown -->
                        <Transition name="dropdown">
                            <div v-if="isNotificationDropdownOpen"
                                class="absolute top-full right-0 w-80 rounded-lg shadow-lg border mt-2 z-50"
                                style="background-color: var(--color-bg-primary); border-color: var(--color-border-primary);">
                                <div class="p-4 border-b" style="border-bottom-color: var(--color-border-primary);">
                                    <h3 class="font-semibold" style="color: var(--color-text-primary);">
                                        {{ $t('notifications.title') }}
                                    </h3>
                                </div>
                                <div class="max-h-64 overflow-y-auto">
                                    <div v-if="notifications.length === 0" class="p-4 text-center"
                                        style="color: var(--color-text-tertiary);">
                                        {{ $t('notifications.noNotifications') }}
                                    </div>
                                    <div v-else>
                                        <div v-for="notification in notifications" :key="notification.id"
                                            class="p-4 border-b cursor-pointer transition-colors"
                                            style="border-bottom-color: var(--color-border-primary);"
                                            onmouseover="this.style.backgroundColor='var(--color-bg-secondary)'"
                                            onmouseout="this.style.backgroundColor='transparent'">
                                            <div class="font-medium" style="color: var(--color-text-primary);">
                                                {{ notification.type }}
                                            </div>
                                            <div class="text-sm mt-1" style="color: var(--color-text-secondary);">
                                                {{ notification.content }}
                                            </div>
                                            <div class="text-xs mt-2" style="color: var(--color-text-tertiary);">
                                                {{ new Date(notification.date_created).toLocaleDateString() }}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </Transition>
                    </div>

                    <!-- User Avatar -->
                    <div class="relative hidden md:block user-dropdown">
                        <button @click="toggleUserDropdown"
                            class="flex items-center gap-2 p-2 rounded-lg transition-colors"
                            style="color: var(--color-text-secondary);"
                            onmouseover="this.style.color='var(--color-text-primary)'; this.style.backgroundColor='var(--color-bg-secondary)'"
                            onmouseout="this.style.color='var(--color-text-secondary)'; this.style.backgroundColor='transparent'">
                            <!-- Avatar Image or Fallback -->
                            <div v-if="userAvatar" class="w-8 h-8 rounded-full overflow-hidden">
                                <NuxtImg :src="userAvatar" :alt="userDisplayName" class="w-full h-full object-cover" />
                            </div>
                            <div v-else class="w-8 h-8 rounded-full flex items-center justify-center"
                                style="background-color: var(--color-cyan-custom); color: white; font-weight: bold;">
                                {{ userDisplayName.charAt(0).toUpperCase() }}
                            </div>
                            <Icon name="heroicons:chevron-down" class="h-4 w-4 transition-transform"
                                :class="{ 'rotate-180': isUserDropdownOpen }" />
                        </button>

                        <!-- User Dropdown Menu -->
                        <Transition name="dropdown">
                            <div v-if="isUserDropdownOpen"
                                class="absolute top-full right-0 w-64 rounded-lg shadow-lg border mt-2 z-50"
                                style="background-color: var(--color-bg-primary); border-color: var(--color-border-primary);">
                                <!-- User Info Section -->
                                <div class="p-4 border-b" style="border-bottom-color: var(--color-border-primary);">
                                    <div class="flex items-center gap-3">
                                        <div v-if="userAvatar" class="w-10 h-10 rounded-full overflow-hidden">
                                            <NuxtImg :src="userAvatar" :alt="userDisplayName"
                                                class="w-full h-full object-cover" />
                                        </div>
                                        <div v-else class="w-10 h-10 rounded-full flex items-center justify-center"
                                            style="background-color: var(--color-cyan-custom); color: white; font-weight: bold;">
                                            {{ userDisplayName.charAt(0).toUpperCase() }}
                                        </div>
                                        <div>
                                            <div class="font-semibold" style="color: var(--color-text-primary);">
                                                {{ userDisplayName }}
                                            </div>
                                            <div class="text-sm" style="color: var(--color-text-tertiary);">
                                                {{ user?.email }}
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <!-- Menu Items -->
                                <div class="py-2">
                                    <!-- Account -->
                                    <NuxtLink to="/account/profile" @click="closeAllDropdowns"
                                        class="flex items-center gap-3 px-4 py-3 transition-colors"
                                        style="color: var(--color-text-secondary);"
                                        onmouseover="this.style.backgroundColor='var(--color-bg-secondary)'; this.style.color='var(--color-text-primary)'"
                                        onmouseout="this.style.backgroundColor='transparent'; this.style.color='var(--color-text-secondary)'">
                                        <Icon name="heroicons:user" class="h-5 w-5" />
                                        <span>{{ $t('user.account') }}</span>
                                    </NuxtLink>

                                    <!-- Dashboard (if user has permissions) -->
                                    <NuxtLink v-if="canAccessDashboard" to="/dashboard" @click="closeAllDropdowns"
                                        class="flex items-center gap-3 px-4 py-3 transition-colors"
                                        style="color: var(--color-text-secondary);"
                                        onmouseover="this.style.backgroundColor='var(--color-bg-secondary)'; this.style.color='var(--color-text-primary)'"
                                        onmouseout="this.style.backgroundColor='transparent'; this.style.color='var(--color-text-secondary)'">
                                        <Icon name="heroicons:academic-cap" class="h-5 w-5" />
                                        <span>{{ $t('user.dashboard') }}</span>
                                    </NuxtLink>

                                    <!-- Settings -->
                                    <NuxtLink to="/account/settings" @click="closeAllDropdowns"
                                        class="flex items-center gap-3 px-4 py-3 transition-colors"
                                        style="color: var(--color-text-secondary);"
                                        onmouseover="this.style.backgroundColor='var(--color-bg-secondary)'; this.style.color='var(--color-text-primary)'"
                                        onmouseout="this.style.backgroundColor='transparent'; this.style.color='var(--color-text-secondary)'">
                                        <Icon name="heroicons:cog-6-tooth" class="h-5 w-5" />
                                        <span>{{ $t('user.settings') }}</span>
                                    </NuxtLink>

                                    <!-- Divider -->
                                    <div class="border-t my-2" style="border-top-color: var(--color-border-primary);">
                                    </div>

                                    <!-- Logout -->
                                    <button @click="handleLogout"
                                        class="flex items-center gap-3 px-4 py-3 w-full text-left transition-colors"
                                        style="color: var(--color-red-500);"
                                        onmouseover="this.style.backgroundColor='var(--color-red-50)'"
                                        onmouseout="this.style.backgroundColor='transparent'">
                                        <Icon name="heroicons:arrow-right-on-rectangle" class="h-5 w-5" />
                                        <span>{{ $t('user.logout') }}</span>
                                    </button>
                                </div>
                            </div>
                        </Transition>
                    </div>
                </template>

                <!-- Login Button - Show when not authenticated -->
                <NuxtLink v-else to="/auth/login"
                    class="hidden md:block btn-primary font-bold py-2 px-6 rounded-full transition-colors"
                    style="background-color: var(--color-cyan-custom); color: var(--color-cyan-text-custom);"
                    onmouseover="this.style.backgroundColor='var(--color-cyan-custom-hover)'"
                    onmouseout="this.style.backgroundColor='var(--color-cyan-custom)'">
                    {{ $t('auth.login.loginButton') }}
                </NuxtLink>

                <!-- Mobile Menu Button -->
                <button @click="toggleMobileMenu"
                    class="mobile-menu__toggle md:hidden flex items-center justify-center p-2 rounded-lg border transition-colors"
                    :class="{ 'mobile-menu__toggle--active': isMobileMenuOpen }"
                    :aria-label="$t('navigation.mobile.toggleMenu')"
                    style="border-color: var(--color-border-primary); background-color: var(--color-bg-primary);"
                    onmouseover="this.style.borderColor='var(--color-border-secondary)'"
                    onmouseout="this.style.borderColor='var(--color-border-primary)'">
                    <Transition name="menu-icon" mode="out-in">
                        <Icon v-if="!isMobileMenuOpen" name="heroicons:bars-3" class="mobile-menu__icon h-6 w-6" />
                        <Icon v-else name="heroicons:x-mark" class="mobile-menu__icon h-6 w-6" />
                    </Transition>
                </button>
            </div>
        </div>

        <!-- Mobile Menu Overlay -->
        <Transition name="mobile-overlay">
            <div v-if="isMobileMenuOpen" class="mobile-menu__overlay fixed inset-0 z-40 md:hidden"
                style="background-color: rgba(0, 0, 0, 0.5);" @click="closeMobileMenu" />
        </Transition>

        <!-- Mobile Menu Panel -->
        <Transition name="mobile-panel">
            <nav v-if="isMobileMenuOpen"
                class="mobile-menu__panel fixed top-0 right-0 h-full w-80 max-w-sm shadow-2xl z-50 md:hidden overflow-y-auto"
                style="background-color: var(--color-bg-primary);">
                <!-- Mobile Header -->
                <div class="mobile-menu__header flex items-center justify-between p-4 border-b"
                    style="border-bottom-color: var(--color-border-primary);">
                    <NuxtLink to="/" @click="closeMobileMenu" class="flex items-center gap-2">
                        <NuxtImg src="/images/logos/logo.png" alt="logo" class="w-8 h-8" />
                        <span class="font-bold text-lg" style="color: var(--color-text-primary);">{{
                            $t('navigation.brand.name') }}</span>
                    </NuxtLink>
                    <button @click="closeMobileMenu" class="mobile-menu__close p-2 rounded-lg transition-colors"
                        :aria-label="$t('navigation.mobile.closeMenu')"
                        onmouseover="this.style.backgroundColor='var(--color-bg-secondary)'"
                        onmouseout="this.style.backgroundColor='transparent'">
                        <Icon name="heroicons:x-mark" class="h-5 w-5" />
                    </button>
                </div>

                <!-- Mobile Menu Items -->
                <div class="mobile-menu__content p-4">
                    <template v-for="item in mainNavigation" :key="item.key">
                        <!-- Simple Mobile Navigation Link -->
                        <NuxtLink v-if="!item.children" :to="item.href || '#'" @click="closeMobileMenu"
                            class="mobile-menu__item flex items-center py-3 px-2 rounded-lg transition-colors"
                            style="color: var(--color-text-secondary);"
                            onmouseover="this.style.color='var(--color-text-primary)'; this.style.backgroundColor='var(--color-bg-secondary)'"
                            onmouseout="this.style.color='var(--color-text-secondary)'; this.style.backgroundColor='transparent'">
                            {{ $t(item.translationKey) }}
                        </NuxtLink>

                        <!-- Mobile Dropdown -->
                        <div v-else class="mobile-menu__dropdown">
                            <button @click="toggleMobileDropdown(item.key)"
                                class="mobile-menu__dropdown-toggle flex items-center justify-between w-full py-3 px-2 rounded-lg transition-colors"
                                style="color: var(--color-text-secondary);"
                                onmouseover="this.style.color='var(--color-text-primary)'; this.style.backgroundColor='var(--color-bg-secondary)'"
                                onmouseout="this.style.color='var(--color-text-primary)'; this.style.backgroundColor='transparent'">
                                <span>{{ $t(item.translationKey) }}</span>
                                <Icon name="heroicons:chevron-down" class="h-4 w-4 transition-transform"
                                    :class="{ 'rotate-180': mobileDropdownStates[item.key] }" />
                            </button>
                            <Transition name="mobile-dropdown">
                                <div v-if="mobileDropdownStates[item.key]"
                                    class="mobile-menu__dropdown-content ml-4 mt-2">
                                    <NuxtLink v-for="child in item.children" :key="child.key" :to="child.href || '#'"
                                        @click="closeMobileMenu"
                                        class="mobile-menu__dropdown-item block py-2 px-3 rounded-lg transition-colors"
                                        style="color: var(--color-text-secondary);"
                                        onmouseover="this.style.color='var(--color-text-primary)'; this.style.backgroundColor='var(--color-bg-secondary)'"
                                        onmouseout="this.style.color='var(--color-text-primary)'; this.style.backgroundColor='transparent'">
                                        <div class="font-medium">{{ $t(child.translationKey) }}</div>
                                        <div v-if="child.descriptionKey" class="text-sm"
                                            style="color: var(--color-text-primary);">
                                            {{ $t(child.descriptionKey) }}
                                        </div>
                                    </NuxtLink>
                                </div>
                            </Transition>
                        </div>
                    </template>

                    <!-- Mobile Menu Divider -->
                    <div class="mobile-menu__divider border-t my-4"
                        style="border-top-color: var(--color-border-primary);">
                    </div>

                    <!-- Mobile Theme Switcher -->
                    <div class="mobile-menu__section">
                        <div class="mobile-menu__section-title text-sm font-medium mb-2 px-2"
                            style="color: var(--color-text-tertiary);">
                            {{ $t('common.theme.label') }}
                        </div>
                        <ThemeSwitcher />
                    </div>

                    <!-- Mobile Menu Divider -->
                    <div class="mobile-menu__divider border-t my-4"
                        style="border-top-color: var(--color-border-primary);">
                    </div>

                    <!-- Mobile Language Switcher -->
                    <div class="mobile-menu__section">
                        <div class="mobile-menu__section-title text-sm font-medium mb-2 px-2"
                            style="color: var(--color-text-tertiary);">
                            {{ $t('common.language') }}
                        </div>
                        <LanguageSwitcher />
                    </div>

                    <!-- Mobile Menu Divider -->
                    <div class="mobile-menu__divider border-t my-4"
                        style="border-top-color: var(--color-border-primary);">
                    </div>

                    <!-- Mobile User Section -->
                    <template v-if="isLoggedIn">
                        <!-- Mobile User Info -->
                        <div class="mobile-menu__user-info p-4 border-t"
                            style="border-top-color: var(--color-border-primary);">
                            <div class="flex items-center gap-3">
                                <div v-if="userAvatar" class="w-12 h-12 rounded-full overflow-hidden">
                                    <NuxtImg :src="userAvatar" :alt="userDisplayName"
                                        class="w-full h-full object-cover" />
                                </div>
                                <div v-else class="w-12 h-12 rounded-full flex items-center justify-center"
                                    style="background-color: var(--color-cyan-custom); color: white; font-weight: bold;">
                                    {{ userDisplayName.charAt(0).toUpperCase() }}
                                </div>
                                <div>
                                    <div class="font-semibold" style="color: var(--color-text-primary);">
                                        {{ userDisplayName }}
                                    </div>
                                    <div class="text-sm" style="color: var(--color-text-tertiary);">
                                        {{ user?.email }}
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Mobile User Menu Items -->
                        <div class="mobile-menu__user-actions p-4">
                            <NuxtLink to="/account/profile" @click="closeMobileMenu"
                                class="mobile-menu__item flex items-center gap-3 py-3 px-2 rounded-lg transition-colors"
                                style="color: var(--color-text-secondary);"
                                onmouseover="this.style.color='var(--color-text-primary)'; this.style.backgroundColor='var(--color-bg-secondary)'"
                                onmouseout="this.style.color='var(--color-text-secondary)'; this.style.backgroundColor='transparent'">
                                <Icon name="heroicons:user" class="h-5 w-5" />
                                <span>{{ $t('user.account') }}</span>
                            </NuxtLink>

                            <NuxtLink v-if="canAccessDashboard" to="/dashboard" @click="closeMobileMenu"
                                class="mobile-menu__item flex items-center gap-3 py-3 px-2 rounded-lg transition-colors"
                                style="color: var(--color-text-secondary);"
                                onmouseover="this.style.color='var(--color-text-primary)'; this.style.backgroundColor='var(--color-bg-secondary)'"
                                onmouseout="this.style.color='var(--color-text-secondary)'; this.style.backgroundColor='transparent'">
                                <Icon name="heroicons:academic-cap" class="h-5 w-5" />
                                <span>{{ $t('user.dashboard') }}</span>
                            </NuxtLink>

                            <NuxtLink to="/account/settings" @click="closeMobileMenu"
                                class="mobile-menu__item flex items-center gap-3 py-3 px-2 rounded-lg transition-colors"
                                style="color: var(--color-text-secondary);"
                                onmouseover="this.style.color='var(--color-text-primary)'; this.style.backgroundColor='var(--color-bg-secondary)'"
                                onmouseout="this.style.color='var(--color-text-secondary)'; this.style.backgroundColor='transparent'">
                                <Icon name="heroicons:cog-6-tooth" class="h-5 w-5" />
                                <span>{{ $t('user.settings') }}</span>
                            </NuxtLink>

                            <button @click="handleLogout; closeMobileMenu()"
                                class="mobile-menu__item flex items-center gap-3 py-3 px-2 rounded-lg transition-colors w-full text-left"
                                style="color: var(--color-red-500);"
                                onmouseover="this.style.backgroundColor='var(--color-red-50)'"
                                onmouseout="this.style.backgroundColor='transparent'">
                                <Icon name="heroicons:arrow-right-on-rectangle" class="h-5 w-5" />
                                <span>{{ $t('user.logout') }}</span>
                            </button>
                        </div>
                    </template>

                    <!-- Mobile Login Button - Show when not authenticated -->
                    <NuxtLink v-else to="/auth/login" @click="closeMobileMenu"
                        class="mobile-menu__cta w-full font-bold py-3 px-6 rounded-lg transition-colors text-center block"
                        style="background-color: var(--color-cyan-custom); color: var(--color-cyan-text-custom);"
                        onmouseover="this.style.backgroundColor='var(--color-cyan-custom-hover)'"
                        onmouseout="this.style.backgroundColor='var(--color-cyan-custom)'">
                        {{ $t('auth.login.loginButton') }}
                    </NuxtLink>
                </div>
            </nav>
        </Transition>
    </header>
</template>

<script setup lang="ts">
import { getMainNavigation, type NavigationItem } from '~/constants/navigation'
import LanguageSwitcher from '~/components/common/LanguageSwitcher.vue'
import ThemeSwitcher from '~/components/common/ThemeSwitcher.vue'

// Navigation configuration
const mainNavigation: NavigationItem[] = getMainNavigation()

// Authentication state
const { isLoggedIn, logout } = useAuthState()
const { userProfile: user, canAccessDashboard, initializeProfile } = useUserProfile()
console.log("Debug: user", user.value)

// Notifications state
const { getNotifications } = useNotificationsApi()
const notifications = ref<NotificationResponse[]>([])
const unreadCount = ref(0)
const isNotificationDropdownOpen = ref(false)
const isUserDropdownOpen = ref(false)

// Mobile menu state
const isMobileMenuOpen = ref(false)
const mobileDropdownStates = ref<Record<string, boolean>>({})

// Load notifications
const loadNotifications = async () => {
    if (!isLoggedIn.value) return

    try {
        const result = await getNotifications({ page: 1, page_size: 10, unread_only: true })
        if (result.data) {
            notifications.value = result.data
            unreadCount.value = result.data.length
        }
    } catch (error) {
        console.error('Failed to load notifications:', error)
    }
}

// Toggle notification dropdown
const toggleNotificationDropdown = () => {
    isNotificationDropdownOpen.value = !isNotificationDropdownOpen.value
    isUserDropdownOpen.value = false
}

// Toggle user dropdown
const toggleUserDropdown = () => {
    isUserDropdownOpen.value = !isUserDropdownOpen.value
    isNotificationDropdownOpen.value = false
}

// Close all dropdowns
const closeAllDropdowns = () => {
    isNotificationDropdownOpen.value = false
    isUserDropdownOpen.value = false
}

// Handle logout
const handleLogout = async () => {
    try {
        logout()
        closeAllDropdowns()
        await navigateTo('/')
    } catch (error) {
        console.error('Logout error:', error)
    }
}

// Get user display name
const userDisplayName = computed(() => {
    if (!user.value?.info) return 'User'
    const info = user.value.info as Record<string, unknown>
    return (info.name as string) || (info.firstName as string) || user.value.email || 'User'
})

// Get user avatar
const userAvatar = computed(() => {
    if (!user.value?.info) return null
    const info = user.value.info as Record<string, unknown>
    return (info.avatarUrl as string) || (info.profilePicture as string) || null
})

// Mobile menu functions
const toggleMobileMenu = () => {
    isMobileMenuOpen.value = !isMobileMenuOpen.value
    // Close all dropdowns when menu opens/closes
    if (!isMobileMenuOpen.value) {
        closeMobileDropdowns()
    }
}

const closeMobileMenu = () => {
    isMobileMenuOpen.value = false
    closeMobileDropdowns()
}

const closeMobileDropdowns = () => {
    Object.keys(mobileDropdownStates.value).forEach(key => {
        mobileDropdownStates.value[key] = false
    })
}

const toggleMobileDropdown = (key: string) => {
    // Close other dropdowns first
    Object.keys(mobileDropdownStates.value).forEach(dropdownKey => {
        if (dropdownKey !== key) {
            mobileDropdownStates.value[dropdownKey] = false
        }
    })

    // Toggle the selected dropdown
    mobileDropdownStates.value[key] = !mobileDropdownStates.value[key]
}

// Close menu when route changes
const route = useRoute()
watch(() => route.path, () => {
    closeMobileMenu()
    closeAllDropdowns()
})

// Load notifications when user is authenticated
watch(isLoggedIn, (loggedIn) => {
    if (loggedIn) {
        loadNotifications()
        // User data is automatically loaded by global token-validation middleware
    } else {
        notifications.value = []
        unreadCount.value = 0
        // User profile is automatically cleared by useUserProfile when token is cleared
    }
})

// Prevent body scroll when mobile menu is open (client-side only)
onMounted(async () => {
    watch(isMobileMenuOpen, (isOpen: boolean) => {
        if (isOpen) {
            document.body.style.overflow = 'hidden'
        } else {
            document.body.style.overflow = ''
        }
    })

    // Load notifications on mount if user is logged in
    if (isLoggedIn.value) {
        await initializeProfile()
        loadNotifications()
    }
})

// Click outside handler to close dropdowns
const handleClickOutside = (event: Event) => {
    const target = event.target as Element
    if (!target.closest('.user-dropdown') && !target.closest('.notification-dropdown')) {
        closeAllDropdowns()
    }
}

// Add click outside listener
onMounted(() => {
    document.addEventListener('click', handleClickOutside)
})

// Clean up on unmount
onUnmounted(() => {
    // Reset body overflow when component is unmounted
    if (typeof document !== 'undefined') {
        document.body.style.overflow = ''
    }
    // Remove click outside listener
    document.removeEventListener('click', handleClickOutside)
})
</script>

<style scoped>
/* =============================================
   HEADER COMPONENT STYLES
   ============================================= */

.header-sticky {
    backdrop-filter: blur(8px);
}

.btn-primary {
    background-color: var(--color-cyan-custom);
    transition: background-color var(--transition-normal);
}

.btn-primary:hover {
    background-color: var(--color-cyan-custom-hover);
}

/* =============================================
   MOBILE MENU STYLES
   ============================================= */

.mobile-menu__toggle {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0.5rem;
    border: 1px solid var(--color-border-primary);
    border-radius: var(--border-radius-lg);
    background-color: var(--color-bg-primary);
    color: var(--color-text-primary);
    cursor: pointer;
    transition: var(--transition-normal);
}

.mobile-menu__toggle:hover {
    border-color: var(--color-border-secondary);
    background-color: var(--color-bg-secondary);
}

.mobile-menu__toggle--active {
    border-color: var(--color-cyan-custom);
    background-color: var(--color-cyan-custom)/5;
}

.mobile-menu__icon {
    width: 1.5rem;
    height: 1.5rem;
    color: var(--color-text-primary);
}

.mobile-menu__overlay {
    position: fixed;
    inset: 0;
    background-color: rgba(0, 0, 0, 0.5);
    z-index: var(--z-index-modal-backdrop);
    backdrop-filter: blur(2px);
}

.mobile-menu__panel {
    position: fixed;
    top: 0;
    right: 0;
    height: 100vh;
    width: 20rem;
    max-width: calc(100vw - 2rem);
    background-color: var(--color-bg-primary);
    box-shadow: var(--shadow-2xl);
    z-index: var(--z-index-modal);
    overflow-y: auto;
    overflow-x: hidden;
}

.mobile-menu__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 1rem;
    border-bottom: 1px solid var(--color-border-primary);
    background-color: var(--color-bg-primary);
    position: sticky;
    top: 0;
    z-index: 10;
}

.mobile-menu__close {
    padding: 0.5rem;
    border-radius: var(--border-radius-lg);
    color: var(--color-text-secondary);
    cursor: pointer;
    transition: var(--transition-fast);
    border: none;
    background: none;
}

.mobile-menu__close:hover {
    background-color: var(--color-bg-secondary);
    color: var(--color-text-primary);
}

.mobile-menu__content {
    padding: 1rem;
}

.mobile-menu__item {
    display: flex;
    align-items: center;
    padding: 0.75rem 0.5rem;
    color: black;
    font-weight: var(--font-weight-medium);
    border-radius: var(--border-radius-lg);
    transition: var(--transition-fast);
    text-decoration: none;
    margin-bottom: 0.25rem;
}

.mobile-menu__item:hover {
    background-color: var(--color-bg-secondary);
    color: var(--color-text-primary);
}

.mobile-menu__item.router-link-active {
    background-color: var(--color-cyan-custom)/10;
    color: var(--color-cyan-custom);
    font-weight: var(--font-weight-semibold);
}

.mobile-menu__dropdown {
    margin-bottom: 0.25rem;
}

.mobile-menu__dropdown-toggle {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    padding: 0.75rem 0.5rem;
    color: var(--color-text-primary);
    font-weight: var(--font-weight-medium);
    border-radius: var(--border-radius-lg);
    transition: var(--transition-fast);
    background: none;
    border: none;
    cursor: pointer;
    text-align: left;
}

.mobile-menu__dropdown-toggle:hover {
    background-color: var(--color-bg-secondary);
    color: var(--color-text-primary);
}

.mobile-menu__dropdown-content {
    margin-left: 1rem;
    margin-top: 0.5rem;
    padding-left: 0.5rem;
    border-left: 2px solid var(--color-border-primary);
}

.mobile-menu__dropdown-item {
    display: block;
    padding: 0.5rem 0.75rem;
    color: black;
    border-radius: var(--border-radius-lg);
    transition: var(--transition-fast);
    text-decoration: none;
    margin-bottom: 0.25rem;
}

.mobile-menu__dropdown-item:hover {
    background-color: var(--color-bg-secondary);
    color: var(--color-text-primary);
}

.mobile-menu__dropdown-item.router-link-active {
    background-color: var(--color-cyan-custom)/10;
    color: var(--color-cyan-custom);
}

.mobile-menu__dropdown-item .font-medium {
    font-weight: var(--font-weight-medium);
    margin-bottom: 0.125rem;
}

.mobile-menu__dropdown-item .text-sm {
    font-size: var(--font-size-sm);
    color: var(--color-text-disabled);
}

.mobile-menu__divider {
    border-top: 1px solid var(--color-border-primary);
    margin: 1rem 0;
}

.mobile-menu__section {
    margin-bottom: 1rem;
}

.mobile-menu__section-title {
    font-size: var(--font-size-sm);
    font-weight: var(--font-weight-medium);
    color: var(--color-text-disabled);
    margin-bottom: 0.5rem;
    padding: 0 0.5rem;
    text-transform: uppercase;
    letter-spacing: 0.05em;
}

.mobile-menu__cta {
    display: block;
    width: 100%;
    background-color: var(--color-cyan-custom);
    color: var(--color-text-primary);
    font-weight: var(--font-weight-bold);
    padding: 0.75rem 1.5rem;
    border-radius: var(--border-radius-lg);
    text-align: center;
    text-decoration: none;
    transition: var(--transition-normal);
    margin-top: 0.5rem;
}

.mobile-menu__cta:hover {
    background-color: var(--color-cyan-custom-hover);
    transform: translateY(-1px);
    box-shadow: var(--shadow-md);
}

/* =============================================
   ANIMATIONS
   ============================================= */

/* Menu Icon Animation */
.menu-icon-enter-active,
.menu-icon-leave-active {
    transition: all var(--transition-fast);
}

.menu-icon-enter-from,
.menu-icon-leave-to {
    opacity: 0;
    transform: scale(0.8) rotate(90deg);
}

/* Dropdown Animation */
.dropdown-enter-active,
.dropdown-leave-active {
    transition: all var(--transition-fast);
    transform-origin: top right;
}

.dropdown-enter-from,
.dropdown-leave-to {
    opacity: 0;
    transform: scale(0.95) translateY(-0.5rem);
}

.dropdown-enter-to,
.dropdown-leave-from {
    opacity: 1;
    transform: scale(1) translateY(0);
}

/* Mobile Overlay Animation */
.mobile-overlay-enter-active,
.mobile-overlay-leave-active {
    transition: opacity var(--transition-normal);
}

.mobile-overlay-enter-from,
.mobile-overlay-leave-to {
    opacity: 0;
}

/* Mobile Panel Animation */
.mobile-panel-enter-active,
.mobile-panel-leave-active {
    transition: transform var(--transition-normal);
}

.mobile-panel-enter-from,
.mobile-panel-leave-to {
    transform: translateX(100%);
}

/* Mobile Dropdown Animation */
.mobile-dropdown-enter-active,
.mobile-dropdown-leave-active {
    transition: all var(--transition-fast);
    overflow: hidden;
}

.mobile-dropdown-enter-from,
.mobile-dropdown-leave-to {
    opacity: 0;
    max-height: 0;
    transform: translateY(-0.5rem);
}

.mobile-dropdown-enter-to,
.mobile-dropdown-leave-from {
    opacity: 1;
    max-height: 20rem;
    transform: translateY(0);
}

/* =============================================
   RESPONSIVE DESIGN
   ============================================= */

@media (max-width: 320px) {
    .mobile-menu__panel {
        width: 100vw;
        max-width: 100vw;
    }
}

@media (min-width: 768px) {

    .mobile-menu__toggle,
    .mobile-menu__overlay,
    .mobile-menu__panel {
        display: none !important;
    }
}

/* =============================================
   DROPDOWN POSITIONING
   ============================================= */

.notification-dropdown .absolute {
    right: 0;
    min-width: 320px;
}

.user-dropdown .absolute {
    right: 0;
    min-width: 256px;
}

/* =============================================
   MOBILE USER SECTION STYLES
   ============================================= */

.mobile-menu__user-info {
    background-color: var(--color-bg-secondary);
    border-top: 1px solid var(--color-border-primary);
}

.mobile-menu__user-actions {
    padding: 1rem;
}

.mobile-menu__user-actions .mobile-menu__item {
    margin-bottom: 0.5rem;
}

/* =============================================
   ACCESSIBILITY
   ============================================= */

@media (prefers-reduced-motion: reduce) {

    .mobile-menu__toggle,
    .mobile-menu__item,
    .mobile-menu__dropdown-toggle,
    .mobile-menu__dropdown-item,
    .mobile-menu__cta,
    .mobile-menu__close {
        transition: none;
    }

    .menu-icon-enter-active,
    .menu-icon-leave-active,
    .mobile-overlay-enter-active,
    .mobile-overlay-leave-active,
    .mobile-panel-enter-active,
    .mobile-panel-leave-active,
    .mobile-dropdown-enter-active,
    .mobile-dropdown-leave-active {
        transition: none;
    }
}

/* Focus styles for accessibility */
.mobile-menu__toggle:focus,
.mobile-menu__item:focus,
.mobile-menu__dropdown-toggle:focus,
.mobile-menu__dropdown-item:focus,
.mobile-menu__cta:focus,
.mobile-menu__close:focus {
    outline: 2px solid var(--color-cyan-custom);
    outline-offset: 2px;
}
</style>