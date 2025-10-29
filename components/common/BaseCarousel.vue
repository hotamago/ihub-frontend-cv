<template>
    <div class="base-carousel" :class="carouselClasses">
        <!-- Carousel Container -->
        <div ref="carouselRef" class="base-carousel__container" :style="containerStyles" @touchstart="handleTouchStart"
            @touchmove="handleTouchMove" @touchend="handleTouchEnd" @mouseenter="handleMouseEnter"
            @mouseleave="handleMouseLeave">
            <!-- Slides Container -->
            <div class="base-carousel__slides" :style="slidesStyles" @transitionend="handleTransitionEnd">
                <div v-for="(item, index) in items" :key="`slide-${index}`" class="base-carousel__slide"
                    :class="{ 'base-carousel__slide--active': index === currentIndex }" :style="getSlideStyles(index)">
                    <slot name="slide" :item="item" :index="index" :isActive="index === currentIndex">
                        <!-- Default slide content -->
                        <div class="base-carousel__slide-content">
                            <NuxtImg v-if="item.image" :src="item.image"
                                :alt="item.alt || $t('carousel.slideImage', { index: index + 1 })"
                                class="base-carousel__slide-image" loading="lazy" />
                            <div v-if="item.title || item.description" class="base-carousel__slide-text">
                                <h3 v-if="item.title" class="base-carousel__slide-title">
                                    {{ item.title }}
                                </h3>
                                <p v-if="item.description" class="base-carousel__slide-description">
                                    {{ item.description }}
                                </p>
                            </div>
                        </div>
                    </slot>
                </div>
            </div>

            <!-- Navigation Arrows -->
            <button v-if="showArrows" class="base-carousel__arrow base-carousel__arrow--prev"
                :class="{ 'base-carousel__arrow--disabled': !canGoPrevious }" :aria-label="$t('carousel.previousSlide')"
                @click="goToPrevious" @keydown.enter="goToPrevious" @keydown.space="goToPrevious">
                <Icon name="heroicons:chevron-left" class="base-carousel__arrow-icon" />
            </button>

            <button v-if="showArrows" class="base-carousel__arrow base-carousel__arrow--next"
                :class="{ 'base-carousel__arrow--disabled': !canGoNext }" :aria-label="$t('carousel.nextSlide')"
                @click="goToNext" @keydown.enter="goToNext" @keydown.space="goToNext">
                <Icon name="heroicons:chevron-right" class="base-carousel__arrow-icon" />
            </button>

            <!-- Indicators -->
            <div v-if="showIndicators" class="base-carousel__indicators">
                <button v-for="(item, index) in items" :key="`indicator-${index}`" class="base-carousel__indicator"
                    :class="{ 'base-carousel__indicator--active': index === currentIndex }"
                    :aria-label="$t('carousel.goToSlide', { slide: index + 1, total: items.length })"
                    @click="goToSlide(index)" @keydown.enter="goToSlide(index)" @keydown.space="goToSlide(index)" />
            </div>

            <!-- Progress Bar -->
            <div v-if="showProgress" class="base-carousel__progress">
                <div class="base-carousel__progress-bar" :style="{ width: `${progressPercentage}%` }" />
            </div>
        </div>

        <!-- Thumbnails -->
        <div v-if="showThumbnails" class="base-carousel__thumbnails">
            <button v-for="(item, index) in items" :key="`thumbnail-${index}`" class="base-carousel__thumbnail"
                :class="{ 'base-carousel__thumbnail--active': index === currentIndex }"
                :aria-label="$t('carousel.goToSlide', { slide: index + 1, total: items.length })"
                @click="goToSlide(index)">
                <NuxtImg v-if="item.thumbnail || item.image" :src="item.thumbnail || item.image"
                    :alt="item.alt || $t('carousel.thumbnailImage', { index: index + 1 })"
                    class="base-carousel__thumbnail-image" loading="lazy" />
            </button>
        </div>
    </div>
</template>

<script setup lang="ts">
import { useI18nHelpers } from '~/composables/useI18nHelpers'

// Types
interface CarouselItem {
    id?: string | number
    image?: string
    thumbnail?: string
    alt?: string
    title?: string
    description?: string
    [key: string]: unknown
}

interface BaseCarouselProps {
    items: CarouselItem[]
    autoplay?: boolean
    autoplaySpeed?: number
    loop?: boolean
    showArrows?: boolean
    showIndicators?: boolean
    showThumbnails?: boolean
    showProgress?: boolean
    height?: string
    width?: string
    transitionDuration?: number
    pauseOnHover?: boolean
    swipeable?: boolean
    keyboard?: boolean
    startIndex?: number
    slidesToShow?: number
    slidesToScroll?: number
    infinite?: boolean
    responsive?: boolean
}

interface BaseCarouselEmits {
    (e: 'slideChange', index: number): void
    (e: 'slideClick', item: CarouselItem, index: number): void
    (e: 'autoplayStart' | 'autoplayStop'): void
}

// Props with defaults
const props = withDefaults(defineProps<BaseCarouselProps>(), {
    autoplay: false,
    autoplaySpeed: 5000,
    loop: true,
    showArrows: true,
    showIndicators: true,
    showThumbnails: false,
    showProgress: false,
    height: '400px',
    width: '100%',
    transitionDuration: 300,
    pauseOnHover: true,
    swipeable: true,
    keyboard: true,
    startIndex: 0,
    slidesToShow: 1,
    slidesToScroll: 1,
    infinite: true,
    responsive: true
})

const emit = defineEmits<BaseCarouselEmits>()

// Composables
const { t: _t } = useI18nHelpers()

// Refs
const carouselRef = ref<HTMLElement>()
const autoplayTimer = ref<NodeJS.Timeout | null>(null)
const isTransitioning = ref(false)
const touchStartX = ref(0)
const touchStartY = ref(0)
const touchEndX = ref(0)
const touchEndY = ref(0)
const isHovered = ref(false)

// Reactive state
const currentIndex = ref(props.startIndex)
const slideDirection = ref<'next' | 'prev' | null>(null)

// Computed properties
const totalSlides = computed(() => props.items.length)
const maxIndex = computed(() => totalSlides.value - 1)

const canGoPrevious = computed(() => {
    if (props.infinite) return true
    return currentIndex.value > 0
})

const canGoNext = computed(() => {
    if (props.infinite) return true
    return currentIndex.value < maxIndex.value
})

const progressPercentage = computed(() => {
    if (!props.autoplay || !props.autoplaySpeed) return 0
    const elapsed = Date.now() - (autoplayStartTime.value || Date.now())
    return Math.min((elapsed / props.autoplaySpeed) * 100, 100)
})

const carouselClasses = computed(() => [
    'base-carousel',
    {
        'base-carousel--autoplay': props.autoplay,
        'base-carousel--loop': props.loop,
        'base-carousel--infinite': props.infinite,
        'base-carousel--responsive': props.responsive,
        'base-carousel--hovered': isHovered.value
    }
])

const containerStyles = computed(() => ({
    height: props.height,
    width: props.width
}))

const slidesStyles = computed(() => ({
    transform: `translateX(-${currentIndex.value * 100}%)`,
    transition: isTransitioning.value ? `transform ${props.transitionDuration}ms ease-in-out` : 'none'
}))

// Autoplay management
const autoplayStartTime = ref<number | null>(null)

const startAutoplay = () => {
    if (!props.autoplay || isHovered.value) return

    stopAutoplay()
    autoplayStartTime.value = Date.now()

    autoplayTimer.value = setInterval(() => {
        if (!isHovered.value && !isTransitioning.value) {
            goToNext()
        }
    }, props.autoplaySpeed)

    emit('autoplayStart')
}

const stopAutoplay = () => {
    if (autoplayTimer.value) {
        clearInterval(autoplayTimer.value)
        autoplayTimer.value = null
    }
    autoplayStartTime.value = null
    emit('autoplayStop')
}

// Navigation methods
const goToSlide = (index: number) => {
    if (index === currentIndex.value || isTransitioning.value) return

    const direction = index > currentIndex.value ? 'next' : 'prev'
    slideDirection.value = direction

    if (props.infinite) {
        currentIndex.value = index
    } else {
        currentIndex.value = Math.max(0, Math.min(index, maxIndex.value))
    }

    isTransitioning.value = true
    emit('slideChange', currentIndex.value)

    // Reset autoplay timer
    if (props.autoplay) {
        startAutoplay()
    }
}

const goToNext = () => {
    if (!canGoNext.value && !props.infinite) return

    const nextIndex = props.infinite
        ? (currentIndex.value + 1) % totalSlides.value
        : Math.min(currentIndex.value + 1, maxIndex.value)

    goToSlide(nextIndex)
}

const goToPrevious = () => {
    if (!canGoPrevious.value && !props.infinite) return

    const prevIndex = props.infinite
        ? currentIndex.value === 0 ? maxIndex.value : currentIndex.value - 1
        : Math.max(currentIndex.value - 1, 0)

    goToSlide(prevIndex)
}

// Touch/swipe handling
const handleTouchStart = (event: TouchEvent) => {
    if (!props.swipeable) return

    touchStartX.value = event.touches[0].clientX
    touchStartY.value = event.touches[0].clientY
}

const handleTouchMove = (event: TouchEvent) => {
    if (!props.swipeable) return

    touchEndX.value = event.touches[0].clientX
    touchEndY.value = event.touches[0].clientY
}

const handleTouchEnd = () => {
    if (!props.swipeable) return

    const deltaX = touchStartX.value - touchEndX.value
    const deltaY = touchStartY.value - touchEndY.value

    // Check if horizontal swipe is more significant than vertical
    if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 50) {
        if (deltaX > 0) {
            goToNext()
        } else {
            goToPrevious()
        }
    }
}

// Mouse events
const handleMouseEnter = () => {
    isHovered.value = true
    if (props.pauseOnHover && props.autoplay) {
        stopAutoplay()
    }
}

const handleMouseLeave = () => {
    isHovered.value = false
    if (props.autoplay) {
        startAutoplay()
    }
}

// Transition handling
const handleTransitionEnd = () => {
    isTransitioning.value = false
    slideDirection.value = null
}

// Keyboard navigation
const handleKeydown = (event: KeyboardEvent) => {
    if (!props.keyboard) return

    switch (event.key) {
        case 'ArrowLeft':
            event.preventDefault()
            goToPrevious()
            break
        case 'ArrowRight':
            event.preventDefault()
            goToNext()
            break
        case 'Home':
            event.preventDefault()
            goToSlide(0)
            break
        case 'End':
            event.preventDefault()
            goToSlide(maxIndex.value)
            break
    }
}

// Slide styles
const getSlideStyles = (_index: number) => ({
    width: `${100 / props.slidesToShow}%`
})

// Lifecycle
onMounted(() => {
    if (props.autoplay) {
        startAutoplay()
    }

    if (props.keyboard) {
        document.addEventListener('keydown', handleKeydown)
    }
})

onUnmounted(() => {
    stopAutoplay()
    if (props.keyboard) {
        document.removeEventListener('keydown', handleKeydown)
    }
})

// Watch for prop changes
watch(() => props.autoplay, (newValue) => {
    if (newValue) {
        startAutoplay()
    } else {
        stopAutoplay()
    }
})

watch(() => props.autoplaySpeed, () => {
    if (props.autoplay) {
        startAutoplay()
    }
})

// Expose methods for parent components
defineExpose({
    goToSlide,
    goToNext,
    goToPrevious,
    startAutoplay,
    stopAutoplay,
    currentIndex: readonly(currentIndex)
})
</script>

<style scoped>
/* =============================================
   BASE CAROUSEL COMPONENT STYLES
   ============================================= */

.base-carousel {
    position: relative;
    width: 100%;
    overflow: hidden;
    border-radius: var(--border-radius-lg, 0.5rem);
    background-color: var(--color-bg-secondary);
    box-shadow: var(--shadow-sm);
}

.base-carousel__container {
    position: relative;
    overflow: hidden;
    border-radius: inherit;
}

.base-carousel__slides {
    display: flex;
    width: 100%;
    height: 100%;
}

.base-carousel__slide {
    flex-shrink: 0;
    position: relative;
    overflow: hidden;
}

.base-carousel__slide-content {
    position: relative;
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
}

.base-carousel__slide-image {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.3s ease;
}

.base-carousel__slide--active .base-carousel__slide-image {
    transform: scale(1.05);
}

.base-carousel__slide-text {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    padding: var(--spacing-xl);
    background: linear-gradient(transparent, rgba(0, 0, 0, 0.7));
    color: var(--color-text-primary);
}

.base-carousel__slide-title {
    font-size: 1.5rem;
    font-weight: 600;
    margin-bottom: var(--spacing-sm);
    color: inherit;
}

.base-carousel__slide-description {
    font-size: 1rem;
    line-height: 1.5;
    color: inherit;
    opacity: 0.9;
}

/* Navigation Arrows */
.base-carousel__arrow {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    z-index: 10;
    width: 3rem;
    height: 3rem;
    border: none;
    border-radius: 50%;
    background-color: var(--color-bg-secondary);
    color: var(--color-text-primary);
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.2s ease;
    backdrop-filter: blur(4px);
}

.base-carousel__arrow:hover:not(.base-carousel__arrow--disabled) {
    background-color: var(--color-white);
    transform: translateY(-50%) scale(1.1);
    box-shadow: var(--shadow-lg);
}

.base-carousel__arrow--disabled {
    opacity: 0.5;
    cursor: not-allowed;
}

.base-carousel__arrow--prev {
    left: var(--spacing-lg);
}

.base-carousel__arrow--next {
    right: var(--spacing-lg);
}

.base-carousel__arrow-icon {
    width: 1.5rem;
    height: 1.5rem;
}

/* Indicators */
.base-carousel__indicators {
    position: absolute;
    bottom: var(--spacing-lg);
    left: 50%;
    transform: translateX(-50%);
    display: flex;
    gap: var(--spacing-sm);
    z-index: 10;
}

.base-carousel__indicator {
    width: 0.75rem;
    height: 0.75rem;
    border: none;
    border-radius: 50%;
    background-color: rgba(255, 255, 255, 0.5);
    cursor: pointer;
    transition: all 0.2s ease;
}

.base-carousel__indicator:hover {
    background-color: rgba(255, 255, 255, 0.8);
    transform: scale(1.2);
}

.base-carousel__indicator--active {
    background-color: var(--color-white);
    transform: scale(1.2);
}

/* Progress Bar */
.base-carousel__progress {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 0.25rem;
    background-color: rgba(255, 255, 255, 0.3);
    z-index: 10;
}

.base-carousel__progress-bar {
    height: 100%;
    background-color: var(--color-cyan-custom);
    transition: width 0.1s linear;
}

/* Thumbnails */
.base-carousel__thumbnails {
    display: flex;
    gap: var(--spacing-sm);
    padding: var(--spacing-lg);
    overflow-x: auto;
    background-color: var(--color-bg-tertiary);
    border-top: 1px solid var(--color-border-primary);
}

.base-carousel__thumbnail {
    flex-shrink: 0;
    width: 4rem;
    height: 3rem;
    border: 2px solid transparent;
    border-radius: var(--border-radius-md, 0.375rem);
    overflow: hidden;
    cursor: pointer;
    transition: all 0.2s ease;
    background-color: var(--color-bg-secondary);
}

.base-carousel__thumbnail:hover {
    border-color: var(--color-border-secondary);
    transform: scale(1.05);
}

.base-carousel__thumbnail--active {
    border-color: var(--color-cyan-custom);
    box-shadow: 0 0 0 2px var(--color-cyan-custom);
}

.base-carousel__thumbnail-image {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

/* Responsive Design */
@media (max-width: 768px) {
    .base-carousel__arrow {
        width: 2.5rem;
        height: 2.5rem;
    }

    .base-carousel__arrow--prev {
        left: var(--spacing-md);
    }

    .base-carousel__arrow--next {
        right: var(--spacing-md);
    }

    .base-carousel__slide-title {
        font-size: 1.25rem;
    }

    .base-carousel__slide-description {
        font-size: 0.875rem;
    }

    .base-carousel__thumbnails {
        padding: var(--spacing-md);
    }

    .base-carousel__thumbnail {
        width: 3rem;
        height: 2.25rem;
    }
}

/* Dark Theme Support */
:root[data-theme="dark"] .base-carousel {
    background-color: var(--color-bg-secondary);
}

:root[data-theme="dark"] .base-carousel__arrow {
    background-color: rgba(0, 0, 0, 0.8);
    color: var(--color-text-primary);
}

:root[data-theme="dark"] .base-carousel__arrow:hover:not(.base-carousel__arrow--disabled) {
    background-color: var(--color-bg-primary);
}

:root[data-theme="dark"] .base-carousel__indicator {
    background-color: rgba(255, 255, 255, 0.3);
}

:root[data-theme="dark"] .base-carousel__indicator:hover {
    background-color: rgba(255, 255, 255, 0.6);
}

:root[data-theme="dark"] .base-carousel__thumbnails {
    background-color: var(--color-bg-secondary);
    border-top-color: var(--color-border-secondary);
}

/* Green Hacker Theme Support */
:root[data-theme="green-hacker"] .base-carousel {
    background-color: var(--color-hacker-dark);
    border: 1px solid var(--color-hacker-green-primary);
}

:root[data-theme="green-hacker"] .base-carousel__arrow {
    background-color: rgba(0, 0, 0, 0.9);
    color: var(--color-hacker-green-primary);
    border: 1px solid var(--color-hacker-green-primary);
}

:root[data-theme="green-hacker"] .base-carousel__arrow:hover:not(.base-carousel__arrow--disabled) {
    background-color: var(--color-hacker-green-primary);
    color: var(--color-hacker-black);
    box-shadow: 0 0 10px var(--color-hacker-green-glow);
}

:root[data-theme="green-hacker"] .base-carousel__indicator {
    background-color: rgba(0, 255, 0, 0.3);
}

:root[data-theme="green-hacker"] .base-carousel__indicator:hover {
    background-color: rgba(0, 255, 0, 0.6);
}

:root[data-theme="green-hacker"] .base-carousel__indicator--active {
    background-color: var(--color-hacker-green-primary);
    box-shadow: 0 0 5px var(--color-hacker-green-glow);
}

:root[data-theme="green-hacker"] .base-carousel__progress-bar {
    background-color: var(--color-hacker-green-primary);
    box-shadow: 0 0 5px var(--color-hacker-green-glow);
}

:root[data-theme="green-hacker"] .base-carousel__thumbnails {
    background-color: var(--color-hacker-dark);
    border-top-color: var(--color-hacker-green-primary);
}

:root[data-theme="green-hacker"] .base-carousel__thumbnail {
    background-color: var(--color-hacker-darker);
    border-color: var(--color-hacker-gray);
}

:root[data-theme="green-hacker"] .base-carousel__thumbnail:hover {
    border-color: var(--color-hacker-green-secondary);
}

:root[data-theme="green-hacker"] .base-carousel__thumbnail--active {
    border-color: var(--color-hacker-green-primary);
    box-shadow: 0 0 0 2px var(--color-hacker-green-primary), 0 0 10px var(--color-hacker-green-glow);
}

/* Accessibility */
.base-carousel__arrow:focus,
.base-carousel__indicator:focus,
.base-carousel__thumbnail:focus {
    outline: 2px solid var(--color-cyan-custom);
    outline-offset: 2px;
}

/* Reduced motion support */
@media (prefers-reduced-motion: reduce) {

    .base-carousel__slides,
    .base-carousel__slide-image,
    .base-carousel__arrow,
    .base-carousel__indicator,
    .base-carousel__thumbnail {
        transition: none;
    }

    .base-carousel__slide--active .base-carousel__slide-image {
        transform: none;
    }
}
</style>
