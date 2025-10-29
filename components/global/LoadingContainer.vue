<template>
    <Teleport to="body">
        <div v-if="hasAnyLoading" class="loading-container">
            <!-- Page Loading States -->
            <Transition v-for="loading in pageLoadingStates" :key="loading.id" name="loading-page">
                <div v-if="loading.visible" class="loading-container__page" :class="getPageClasses(loading)"
                    :style="getPageStyles(loading)">
                    <div v-if="loading.backdrop" class="loading-container__backdrop"
                        :class="getBackdropClasses(loading)" />
                    <div class="loading-container__content" :class="getContentClasses(loading)">
                        <LoadingContent :loading="loading" @close="handleClose" />
                    </div>
                </div>
            </Transition>

            <!-- Overlay Loading States -->
            <Transition v-for="loading in overlayLoadingStates" :key="loading.id" name="loading-overlay">
                <div v-if="loading.visible" class="loading-container__overlay" :class="getOverlayClasses(loading)"
                    :style="getOverlayStyles(loading)">
                    <div v-if="loading.backdrop" class="loading-container__backdrop"
                        :class="getBackdropClasses(loading)" />
                    <div class="loading-container__content" :class="getContentClasses(loading)">
                        <LoadingContent :loading="loading" @close="handleClose" />
                    </div>
                </div>
            </Transition>

            <!-- Inline Loading States (positioned within their containers) -->
            <Transition v-for="loading in inlineLoadingStates" :key="loading.id" name="loading-inline">
                <div v-if="loading.visible" class="loading-container__inline" :class="getInlineClasses(loading)"
                    :style="getInlineStyles(loading)">
                    <LoadingContent :loading="loading" @close="handleClose" />
                </div>
            </Transition>
        </div>
    </Teleport>
</template>

<script setup lang="ts">
import type { LoadingState } from '~/composables/useLoading'

// Loading Content Component
const LoadingContent = defineComponent({
    props: {
        loading: {
            type: Object as PropType<LoadingState>,
            required: true
        }
    },
    emits: ['close'],
    setup(props, { emit }) {
        const handleClose = () => {
            if (props.loading.closable) {
                emit('close', props.loading.id)
            }
        }

        return {
            handleClose
        }
    },
    template: `
        <div class="loading-content" :class="contentClasses">
            <!-- Close button -->
            <button v-if="loading.closable" type="button" class="loading-content__close" 
                @click="handleClose" :aria-label="'Close loading'">
                <Icon name="heroicons:x-mark" class="loading-content__close-icon" />
            </button>

            <!-- Spinner -->
            <BaseSpinner v-if="loading.type === 'spinner'" 
                :type="loading.spinnerType || 'spin'"
                :size="loading.size || 'md'"
                :color="loading.color || 'primary'"
                :show-text="!!loading.message"
                :text="loading.message" />

            <!-- Loader -->
            <BaseLoader v-else-if="loading.type === 'loader'"
                :variant="loading.spinnerType || 'spinner'"
                :size="loading.size || 'md'"
                :color="loading.color || 'primary'"
                :text="loading.message" />

            <!-- Progress -->
            <BaseProgress v-else-if="loading.type === 'progress'"
                :value="loading.progress || 0"
                :type="'linear'"
                :size="loading.size || 'md'"
                :variant="loading.color || 'primary'"
                :show-value="true"
                :label="loading.message" />

            <!-- Custom content slot -->
            <div v-else-if="loading.type === 'custom'" class="loading-content__custom">
                <slot name="custom" :loading="loading">
                    <BaseSpinner :size="loading.size || 'md'" :color="loading.color || 'primary'" />
                </slot>
            </div>

            <!-- Description -->
            <p v-if="loading.description" class="loading-content__description">
                {{ loading.description }}
            </p>
        </div>
    `,
    computed: {
        contentClasses() {
            return [
                'loading-content--' + (this.loading.size || 'md'),
                'loading-content--' + (this.loading.type || 'spinner'),
                {
                    'loading-content--closable': this.loading.closable
                }
            ]
        }
    }
})

// Use the composable directly
const loading = useLoading()

// Get loading states by variant
const pageLoadingStates = loading.getLoadingByVariant('page')
const overlayLoadingStates = loading.getLoadingByVariant('overlay')
const inlineLoadingStates = loading.getLoadingByVariant('inline')

const hasAnyLoading = computed(() => {
    const allStates = loading.getAllLoadingStates()
    return allStates.value.some((loading: LoadingState) => loading.visible)
})

const getPageClasses = (loading: LoadingState) => [
    'loading-container__page--' + (loading.size || 'md'),
    {
        'loading-container__page--closable': loading.closable
    }
]

const getOverlayClasses = (loading: LoadingState) => [
    'loading-container__overlay--' + (loading.size || 'md'),
    {
        'loading-container__overlay--closable': loading.closable
    }
]

const getInlineClasses = (loading: LoadingState) => [
    'loading-container__inline--' + (loading.size || 'md')
]

const getBackdropClasses = (loading: LoadingState) => [
    {
        'loading-container__backdrop--blur': loading.backdropBlur,
        'loading-container__backdrop--dark': !loading.backdropColor || loading.backdropColor === 'dark',
        'loading-container__backdrop--light': loading.backdropColor === 'light',
        'loading-container__backdrop--transparent': loading.backdropColor === 'transparent'
    }
]

const getContentClasses = (loading: LoadingState) => [
    'loading-container__content--' + (loading.size || 'md')
]

const getPageStyles = (loading: LoadingState) => ({
    zIndex: loading.zIndex || 9998
})

const getOverlayStyles = (loading: LoadingState) => ({
    zIndex: loading.zIndex || 9997
})

const getInlineStyles = (loading: LoadingState) => ({
    zIndex: loading.zIndex || 1000
})

const handleClose = (loadingId: string) => {
    loading.hide(loadingId)
}
</script>

<style scoped>
/* =============================================
   LOADING CONTAINER STYLES
   ============================================= */

.loading-container {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    pointer-events: none;
    font-family: var(--font-family-base);
}

/* =============================================
   PAGE LOADING STYLES
   ============================================= */

.loading-container__page {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    pointer-events: auto;
}

/* =============================================
   OVERLAY LOADING STYLES
   ============================================= */

.loading-container__overlay {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    pointer-events: auto;
}

/* =============================================
   INLINE LOADING STYLES
   ============================================= */

.loading-container__inline {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    pointer-events: auto;
    min-height: 200px;
}

/* =============================================
   BACKDROP STYLES
   ============================================= */

.loading-container__backdrop {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(0, 0, 0, 0.5);
    transition: var(--transition-fast);
}

.loading-container__backdrop--blur {
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
}

.loading-container__backdrop--dark {
    background-color: rgba(0, 0, 0, 0.7);
}

.loading-container__backdrop--light {
    background-color: rgba(255, 255, 255, 0.8);
}

.loading-container__backdrop--transparent {
    background-color: transparent;
}

/* =============================================
   CONTENT STYLES
   ============================================= */

.loading-container__content {
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    gap: var(--spacing-md);
    pointer-events: auto;
}

.loading-container__content--sm {
    gap: var(--spacing-sm);
}

.loading-container__content--md {
    gap: var(--spacing-md);
}

.loading-container__content--lg {
    gap: var(--spacing-lg);
}

.loading-container__content--xl {
    gap: var(--spacing-xl);
}

/* =============================================
   LOADING CONTENT COMPONENT STYLES
   ============================================= */

.loading-content {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    max-width: 90vw;
    padding: var(--spacing-lg);
    border-radius: var(--border-radius-lg);
    background-color: var(--color-bg-primary);
    box-shadow: var(--shadow-lg);
    border: 1px solid var(--color-border-primary);
}

.loading-content--sm {
    padding: var(--spacing-md);
    max-width: 300px;
}

.loading-content--md {
    padding: var(--spacing-lg);
    max-width: 400px;
}

.loading-content--lg {
    padding: var(--spacing-xl);
    max-width: 500px;
}

.loading-content--xl {
    padding: calc(var(--spacing-xl) * 1.5);
    max-width: 600px;
}

.loading-content--closable {
    padding-top: calc(var(--spacing-lg) + var(--spacing-lg));
}

.loading-content__close {
    position: absolute;
    top: var(--spacing-md);
    right: var(--spacing-md);
    display: flex;
    align-items: center;
    justify-content: center;
    width: 2rem;
    height: 2rem;
    border: none;
    background: none;
    cursor: pointer;
    border-radius: var(--border-radius-sm);
    transition: var(--transition-fast);
    color: var(--color-text-tertiary);
}

.loading-content__close:hover {
    background-color: var(--color-bg-secondary);
    color: var(--color-text-primary);
}

.loading-content__close:focus {
    outline: 2px solid var(--color-cyan-custom);
    outline-offset: 2px;
}

.loading-content__close-icon {
    width: 1rem;
    height: 1rem;
}

.loading-content__description {
    margin-top: var(--spacing-md);
    color: var(--color-text-secondary);
    font-size: var(--font-size-sm);
    line-height: var(--line-height-relaxed);
    max-width: 300px;
}

.loading-content__custom {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: var(--spacing-md);
}

/* =============================================
   TRANSITIONS
   ============================================= */

.loading-page-enter-active,
.loading-page-leave-active,
.loading-overlay-enter-active,
.loading-overlay-leave-active,
.loading-inline-enter-active,
.loading-inline-leave-active {
    transition: all var(--transition-fast) ease-out;
}

.loading-page-enter-from,
.loading-overlay-enter-from {
    opacity: 0;
}

.loading-page-leave-to,
.loading-overlay-leave-to {
    opacity: 0;
}

.loading-inline-enter-from {
    opacity: 0;
    transform: scale(0.95);
}

.loading-inline-leave-to {
    opacity: 0;
    transform: scale(0.95);
}

/* Content transition */
.loading-page-enter-from .loading-container__content,
.loading-overlay-enter-from .loading-container__content {
    transform: scale(0.9) translateY(20px);
}

.loading-page-leave-to .loading-container__content,
.loading-overlay-leave-to .loading-container__content {
    transform: scale(0.9) translateY(20px);
}

/* =============================================
   THEME SPECIFIC STYLES
   ============================================= */

/* Green hacker theme special effects */
[data-theme="green-hacker"] .loading-content,
.green-hacker .loading-content {
    background-color: var(--color-hacker-black);
    border-color: var(--color-hacker-green-dark);
    color: var(--color-hacker-green-secondary);
    box-shadow: 0 0 30px rgba(0, 255, 0, 0.3);
}

[data-theme="green-hacker"] .loading-container__backdrop--dark,
.green-hacker .loading-container__backdrop--dark {
    background-color: rgba(0, 20, 0, 0.8);
}

[data-theme="green-hacker"] .loading-content__close,
.green-hacker .loading-content__close {
    color: var(--color-hacker-green-secondary);
}

[data-theme="green-hacker"] .loading-content__close:hover,
.green-hacker .loading-content__close:hover {
    background-color: rgba(0, 255, 0, 0.1);
    color: var(--color-hacker-green-primary);
}

/* =============================================
   RESPONSIVE DESIGN
   ============================================= */

@media (max-width: 768px) {
    .loading-content {
        margin: var(--spacing-md);
        max-width: calc(100vw - 2 * var(--spacing-md));
    }

    .loading-content--lg,
    .loading-content--xl {
        padding: var(--spacing-lg);
    }
}

@media (max-width: 480px) {
    .loading-content {
        margin: var(--spacing-sm);
        max-width: calc(100vw - 2 * var(--spacing-sm));
        padding: var(--spacing-md);
    }

    .loading-content__description {
        font-size: var(--font-size-xs);
    }
}

/* =============================================
   ACCESSIBILITY
   ============================================= */

/* High contrast mode */
@media (prefers-contrast: high) {
    .loading-content {
        border-width: 2px;
    }

    .loading-content__close {
        border: 1px solid var(--color-border-primary);
    }

    .loading-container__backdrop {
        background-color: rgba(0, 0, 0, 0.8);
    }
}

/* Reduced motion */
@media (prefers-reduced-motion: reduce) {

    .loading-page-enter-active,
    .loading-page-leave-active,
    .loading-overlay-enter-active,
    .loading-overlay-leave-active,
    .loading-inline-enter-active,
    .loading-inline-leave-active {
        transition: none;
    }

    .loading-page-enter-from,
    .loading-page-leave-to,
    .loading-overlay-enter-from,
    .loading-overlay-leave-to,
    .loading-inline-enter-from,
    .loading-inline-leave-to {
        transform: none;
    }

    .loading-container__backdrop {
        transition: none;
    }

    .loading-content__close {
        transition: none;
    }
}
</style>