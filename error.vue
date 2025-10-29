<template>
    <div class="error-page" :class="errorClasses">
        <!-- Language and Theme Switchers -->
        <div class="error-switchers">
            <LanguageSwitcher />
            <ThemeSwitcher />
        </div>

        <div class="error-container">
            <!-- Background Animation -->
            <div class="error-background">
                <div class="error-particles"></div>
                <div class="error-grid"></div>
            </div>

            <!-- Error Content -->
            <div class="error-content">
                <!-- Error Icon -->
                <div class="error-icon" :class="iconClasses">
                    <Icon :name="errorIcon" class="error-icon-svg" />
                </div>

                <!-- Error Code -->
                <h1 class="error-code" :class="codeClasses">
                    {{ errorCode }}
                </h1>

                <!-- Error Title -->
                <h2 class="error-title">
                    {{ errorTitle }}
                </h2>

                <!-- Error Message -->
                <p class="error-message">
                    {{ errorMessage }}
                </p>

                <!-- Error Details (Dev Mode) -->
                <div v-if="isDev && error.stack" class="error-details">
                    <BaseCollapse v-model="showDetails" :title="$t('error.details.title')">
                        <pre class="error-stack">{{ error.stack }}</pre>
                    </BaseCollapse>
                </div>

                <!-- Actions -->
                <div class="error-actions">
                    <BaseButton variant="primary" size="lg" @click="handleRetry" :loading="retrying">
                        <Icon name="heroicons:arrow-path" class="w-5 h-5 mr-2" v-if="!retrying" />
                        {{ $t('error.actions.retry') }}
                    </BaseButton>

                    <BaseButton variant="outline" size="lg" @click="goHome">
                        <Icon name="heroicons:home" class="w-5 h-5 mr-2" />
                        {{ $t('error.actions.home') }}
                    </BaseButton>

                    <BaseButton v-if="canGoBack" variant="ghost" size="lg" @click="goBack">
                        <Icon name="heroicons:arrow-left" class="w-5 h-5 mr-2" />
                        {{ $t('error.actions.back') }}
                    </BaseButton>
                </div>

                <!-- Additional Help -->
                <div class="error-help">
                    <p class="error-help-text">{{ $t('error.help.text') }}</p>
                    <div class="error-help-links">
                        <NuxtLink to="/support" class="error-help-link">
                            <Icon name="heroicons:life-buoy" class="w-4 h-4" />
                            {{ $t('error.help.support') }}
                        </NuxtLink>
                        <NuxtLink to="/docs" class="error-help-link">
                            <Icon name="heroicons:book-open" class="w-4 h-4" />
                            {{ $t('error.help.docs') }}
                        </NuxtLink>
                        <a href="mailto:support@1hub.asia" class="error-help-link">
                            <Icon name="heroicons:envelope" class="w-4 h-4" />
                            {{ $t('error.help.contact') }}
                        </a>
                    </div>
                </div>
            </div>

            <!-- Footer -->
            <footer class="error-footer mt-2">
                <p>&copy; {{ currentYear }} 1HUB Network. {{ $t('error.footer.rights') }}</p>
            </footer>
        </div>

        <!-- Toast Container -->
        <ToastContainer />
    </div>
</template>

<script setup lang="ts">
// Import required components
import LanguageSwitcher from '@/components/common/LanguageSwitcher.vue'
import ThemeSwitcher from '@/components/common/ThemeSwitcher.vue'

interface NuxtError {
    statusCode?: number
    statusMessage?: string
    message?: string
    stack?: string
    data?: Record<string, unknown>
}

interface ErrorProps {
    error: NuxtError
}

const props = defineProps<ErrorProps>()

// Composables
const { t } = useI18n()

// Reactive state
const retrying = ref(false)
const showDetails = ref(false)
const isDev = import.meta.dev

// Computed properties
const errorCode = computed(() => {
    return props.error?.statusCode || 500
})

const errorTitle = computed(() => {
    const code = errorCode.value
    const titleKeys: { [key: number]: string } = {
        400: 'error.titles.400',
        401: 'error.titles.401',
        403: 'error.titles.403',
        404: 'error.titles.404',
        408: 'error.titles.408',
        500: 'error.titles.500',
        502: 'error.titles.502',
        503: 'error.titles.503'
    }

    return t(titleKeys[code] || 'error.titles.default')
})

const errorMessage = computed(() => {
    const code = errorCode.value
    const messageKeys: { [key: number]: string } = {
        400: 'error.messages.400',
        401: 'error.messages.401',
        403: 'error.messages.403',
        404: 'error.messages.404',
        408: 'error.messages.408',
        500: 'error.messages.500',
        502: 'error.messages.502',
        503: 'error.messages.503'
    }

    return props.error?.statusMessage || t(messageKeys[code] || 'error.messages.default')
})

const errorIcon = computed(() => {
    const code = errorCode.value
    const iconMap: { [key: number]: string } = {
        400: 'heroicons:exclamation-triangle',
        401: 'heroicons:lock-closed',
        403: 'heroicons:shield-exclamation',
        404: 'heroicons:magnifying-glass',
        408: 'heroicons:clock',
        500: 'heroicons:server',
        502: 'heroicons:wifi',
        503: 'heroicons:wrench-screwdriver'
    }

    return iconMap[code] || 'heroicons:exclamation-circle'
})

const errorClasses = computed(() => [
    'error-page--' + Math.floor(errorCode.value / 100) + 'xx',
    'error-page--' + errorCode.value,
    {
        'error-page--client': errorCode.value < 500,
        'error-page--server': errorCode.value >= 500
    }
])

const iconClasses = computed(() => [
    'error-icon--' + Math.floor(errorCode.value / 100) + 'xx'
])

const codeClasses = computed(() => [
    'error-code--' + Math.floor(errorCode.value / 100) + 'xx'
])

const canGoBack = computed(() => {
    return typeof window !== 'undefined' && window.history.length > 1
})

const currentYear = computed(() => {
    return new Date().getFullYear()
})

// Methods
const handleRetry = async () => {
    retrying.value = true

    try {
        // Wait a bit for better UX
        await new Promise(resolve => setTimeout(resolve, 500))

        // Try to reload the current page
        if (typeof window !== 'undefined') {
            window.location.reload()
        }
    } catch {
        console.error('Retry failed')
    } finally {
        retrying.value = false
    }
}

const goHome = async () => {
    try {
        await navigateTo('/')
    } catch {
        // Fallback to window.location if navigation fails
        if (typeof window !== 'undefined') {
            window.location.href = '/'
        }
    }
}

const goBack = () => {
    if (typeof window !== 'undefined') {
        window.history.back()
    }
}

// SEO and Meta
useHead({
    title: computed(() => `${errorCode.value} - ${errorTitle.value}`),
    meta: [
        {
            name: 'description',
            content: computed(() => errorMessage.value)
        },
        {
            name: 'robots',
            content: 'noindex'
        }
    ]
})

// Set status code for SSR
if (import.meta.server) {
    const nuxtApp = useNuxtApp()
    nuxtApp.ssrContext!.event.node.res.statusCode = errorCode.value
}
</script>

<style scoped>
/* =============================================
   ERROR PAGE STYLES
   ============================================= */

.error-page {
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    overflow: hidden;
    background: linear-gradient(135deg, var(--color-bg-primary) 0%, var(--color-bg-secondary) 100%);
    font-family: var(--font-family-sans);
}

.error-switchers {
    position: fixed;
    top: var(--spacing-lg);
    right: var(--spacing-lg);
    z-index: 100;
    display: flex;
    gap: var(--spacing-md);
    align-items: center;
    animation: fadeInUp 0.8s ease-out 0.3s both;
}

.error-switchers>* {
    backdrop-filter: blur(10px);
    border-radius: var(--border-radius-lg);
}

.error-container {
    position: relative;
    z-index: 10;
    max-width: 600px;
    width: 100%;
    padding: var(--spacing-2xl);
    text-align: center;
}

.error-background {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 1;
    opacity: 0.1;
}

.error-particles {
    position: absolute;
    width: 100%;
    height: 100%;
    background-image:
        radial-gradient(circle at 25% 25%, var(--color-cyan-custom) 1px, transparent 1px),
        radial-gradient(circle at 75% 75%, var(--color-cyan-custom) 1px, transparent 1px);
    background-size: 50px 50px;
    animation: float 20s ease-in-out infinite;
}

.error-grid {
    position: absolute;
    width: 100%;
    height: 100%;
    background-image:
        linear-gradient(var(--color-border-primary) 1px, transparent 1px),
        linear-gradient(90deg, var(--color-border-primary) 1px, transparent 1px);
    background-size: 50px 50px;
    animation: slide 15s linear infinite;
}

.error-content {
    position: relative;
    z-index: 10;
    animation: fadeInUp 0.8s ease-out;
}

.error-icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 6rem;
    height: 6rem;
    margin: 0 auto var(--spacing-lg);
    border-radius: 50%;
    background: var(--color-bg-tertiary);
    border: 2px solid var(--color-border-primary);
    animation: pulse 2s ease-in-out infinite;
}

.error-icon--4xx {
    background: linear-gradient(135deg, var(--color-warning-100) 0%, var(--color-warning-200) 100%);
    border-color: var(--color-warning-300);
    color: var(--color-warning-600);
}

.error-icon--5xx {
    background: linear-gradient(135deg, var(--color-error-100) 0%, var(--color-error-200) 100%);
    border-color: var(--color-error-300);
    color: var(--color-error-600);
}

.error-icon-svg {
    width: 3rem;
    height: 3rem;
}

.error-code {
    font-size: 4rem;
    font-weight: var(--font-weight-black);
    line-height: 1;
    margin-bottom: var(--spacing-sm);
    background: linear-gradient(135deg, var(--color-cyan-custom) 0%, var(--color-bg-primary) 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
}

.error-code--4xx {
    background: linear-gradient(135deg, var(--color-warning-500) 0%, var(--color-warning-600) 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
}

.error-code--5xx {
    background: linear-gradient(135deg, var(--color-error-500) 0%, var(--color-error-600) 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
}

.error-title {
    font-size: var(--font-size-2xl);
    font-weight: var(--font-weight-bold);
    color: var(--color-text-primary);
    margin-bottom: var(--spacing-md);
    line-height: var(--line-height-tight);
}

.error-message {
    font-size: var(--font-size-lg);
    color: var(--color-text-secondary);
    margin-bottom: var(--spacing-xl);
    line-height: var(--line-height-relaxed);
}

.error-details {
    margin: var(--spacing-xl) 0;
    text-align: left;
}

.error-stack {
    font-family: var(--font-family-mono);
    font-size: var(--font-size-sm);
    color: var(--color-text-tertiary);
    background: var(--color-bg-tertiary);
    padding: var(--spacing-md);
    border-radius: var(--border-radius-md);
    overflow: auto;
    max-height: 200px;
}

.error-actions {
    display: flex;
    flex-wrap: wrap;
    gap: var(--spacing-md);
    justify-content: center;
    margin-bottom: var(--spacing-xl);
}

.error-help {
    margin-top: var(--spacing-xl);
    padding-top: var(--spacing-xl);
    border-top: 1px solid var(--color-border-primary);
}

.error-help-text {
    font-size: var(--font-size-sm);
    color: var(--color-text-tertiary);
    margin-bottom: var(--spacing-md);
}

.error-help-links {
    display: flex;
    flex-wrap: wrap;
    gap: var(--spacing-lg);
    justify-content: center;
}

.error-help-link {
    display: inline-flex;
    align-items: center;
    gap: var(--spacing-xs);
    font-size: var(--font-size-sm);
    color: var(--color-cyan-custom);
    text-decoration: none;
    transition: var(--transition-fast);
}

.error-help-link:hover {
    color: var(--color-cyan-custom-hover);
    text-decoration: underline;
}

.error-footer {
    position: absolute;
    bottom: var(--spacing-lg);
    left: 50%;
    transform: translateX(-50%);
    font-size: var(--font-size-sm);
    color: var(--color-text-tertiary);
    text-align: center;
    bottom: auto;
}

/* =============================================
   THEME SPECIFIC STYLES
   ============================================= */

/* Green hacker theme */
[data-theme="green-hacker"] .error-page,
.green-hacker .error-page {
    background: linear-gradient(135deg, var(--color-hacker-black) 0%, var(--color-hacker-darker) 100%);
}

[data-theme="green-hacker"] .error-particles,
.green-hacker .error-particles {
    background-image:
        radial-gradient(circle at 25% 25%, var(--color-hacker-green-primary) 1px, transparent 1px),
        radial-gradient(circle at 75% 75%, var(--color-hacker-green-secondary) 1px, transparent 1px);
}

[data-theme="green-hacker"] .error-grid,
.green-hacker .error-grid {
    background-image:
        linear-gradient(var(--color-hacker-green-dark) 1px, transparent 1px),
        linear-gradient(90deg, var(--color-hacker-green-dark) 1px, transparent 1px);
}

[data-theme="green-hacker"] .error-icon,
.green-hacker .error-icon {
    background: var(--color-hacker-darker);
    border-color: var(--color-hacker-green-dark);
    color: var(--color-hacker-green-primary);
    box-shadow: 0 0 20px rgba(0, 255, 0, 0.3);
}

[data-theme="green-hacker"] .error-code,
.green-hacker .error-code {
    background: linear-gradient(135deg, var(--color-hacker-green-primary) 0%, var(--color-hacker-green-secondary) 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    text-shadow: 0 0 10px rgba(0, 255, 0, 0.5);
}

[data-theme="green-hacker"] .error-switchers,
.green-hacker .error-switchers {
    animation: fadeInUp 0.8s ease-out 0.3s both, hackerGlow 2s ease-in-out infinite alternate;
}

[data-theme="green-hacker"] .error-switchers>*,
.green-hacker .error-switchers>* {
    box-shadow: 0 0 10px rgba(0, 255, 0, 0.3);
}

@keyframes hackerGlow {
    0% {
        filter: drop-shadow(0 0 5px rgba(0, 255, 0, 0.3));
    }

    100% {
        filter: drop-shadow(0 0 15px rgba(0, 255, 0, 0.6));
    }
}

/* =============================================
   ANIMATIONS
   ============================================= */

@keyframes float {

    0%,
    100% {
        transform: translateY(0px) rotate(0deg);
    }

    50% {
        transform: translateY(-20px) rotate(180deg);
    }
}

@keyframes slide {
    0% {
        transform: translateX(0);
    }

    100% {
        transform: translateX(50px);
    }
}

@keyframes pulse {

    0%,
    100% {
        transform: scale(1);
    }

    50% {
        transform: scale(1.05);
    }
}

@keyframes fadeInUp {
    0% {
        opacity: 0;
        transform: translateY(30px);
    }

    100% {
        opacity: 1;
        transform: translateY(0);
    }
}

/* =============================================
   RESPONSIVE DESIGN
   ============================================= */

@media (max-width: 768px) {
    .error-container {
        padding: var(--spacing-lg);
    }

    .error-code {
        font-size: 3rem;
    }

    .error-title {
        font-size: var(--font-size-xl);
    }

    .error-message {
        font-size: var(--font-size-base);
    }

    .error-actions {
        flex-direction: column;
        align-items: stretch;
    }

    .error-help-links {
        flex-direction: column;
        align-items: center;
    }

    .error-footer {
        position: relative;
        bottom: auto;
        transform: none;
        margin-top: var(--spacing-xl);
    }

    .error-switchers {
        top: var(--spacing-md);
        right: var(--spacing-md);
        gap: var(--spacing-sm);
    }
}

@media (max-width: 480px) {
    .error-icon {
        width: 4rem;
        height: 4rem;
    }

    .error-icon-svg {
        width: 2rem;
        height: 2rem;
    }

    .error-code {
        font-size: 2.5rem;
    }
}

/* =============================================
   ACCESSIBILITY
   ============================================= */

/* High contrast mode */
@media (prefers-contrast: high) {
    .error-page {
        background: var(--color-bg-primary);
    }

    .error-background {
        display: none;
    }

    .error-icon {
        border-width: 3px;
    }
}

/* Reduced motion */
@media (prefers-reduced-motion: reduce) {

    .error-particles,
    .error-grid,
    .error-icon {
        animation: none;
    }

    .error-content {
        animation: none;
    }
}
</style>