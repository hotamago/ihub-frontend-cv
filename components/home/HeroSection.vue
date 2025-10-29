<template>
    <section ref="heroSection" class="hero-section py-24 hero-bg relative overflow-hidden" @mousemove="handleMouseMove"
        @mouseleave="handleMouseLeave">
        <!-- Dynamic Background Layers -->
        <div class="hero-background-layers">
            <!-- Dynamic Gradient Overlay -->
            <div ref="gradientOverlay"
                class="hero-gradient-overlay absolute inset-0 pointer-events-none transition-all duration-300 ease-out"
                :style="gradientStyle"></div>

            <!-- Floating Geometric Shapes -->
            <div class="hero-floating-shapes absolute inset-0 pointer-events-none">
                <div v-for="(shape, index) in floatingShapes" :key="index"
                    class="hero-shape absolute rounded-full opacity-10 transition-all duration-700 ease-out"
                    :class="shape.class" :style="getShapeStyle(shape, index)"></div>
            </div>

            <!-- Interactive Grid Pattern -->
            <div ref="gridPattern" class="hero-grid-pattern absolute inset-0 pointer-events-none opacity-30"
                :style="gridPatternStyle"></div>
        </div>

        <div class="container mx-auto px-6 grid md:grid-cols-2 gap-10 items-center relative z-10">
            <div ref="textContent" class="text-left transition-transform duration-500 ease-out"
                :style="textParallaxStyle">
                <h1 class="hero-title-primary text-8xl md:text-9xl font-extrabold"
                    style="color: var(--color-cyan-custom);">{{
                        $t('home.hero.title1') }}</h1>
                <h1 class="hero-title-secondary text-8xl md:text-9xl font-extrabold mt-2"
                    style="color: var(--color-text-primary);">{{
                        $t('home.hero.title2') }}</h1>
                <p class="hero-subtitle mt-6 text-xl" style="color: var(--color-text-secondary);">{{
                    $t('home.hero.subtitle') }}</p>
                <NuxtLink to="/auth/register"
                    class="hero-cta mt-10 inline-flex items-center gap-3 font-bold py-3 px-8 rounded-full transition-all duration-300 text-lg transform hover:scale-105"
                    style="background-color: var(--color-cyan-custom); color: var(--color-cyan-text-custom);"
                    onmouseover="this.style.backgroundColor='var(--color-cyan-custom-hover)'"
                    onmouseout="this.style.backgroundColor='var(--color-cyan-custom)'">
                    {{ $t('home.hero.cta') }}
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24"
                        stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                            d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                </NuxtLink>
            </div>
            <div class="hidden md:flex justify-center items-center">
                <div ref="logoContainer"
                    class="hero-logo-container p-12 rounded-3xl shadow-xl transform hover:scale-105 transition-transform duration-300"
                    style="background-color: var(--color-bg-primary);" :style="logoParallaxStyle">
                    <NuxtImg src="/images/logos/logo.png" alt="logo" class="w-full h-full object-contain" placeholder
                        lazy />
                </div>
            </div>
        </div>

        <!-- Cursor Follow Element -->
        <div ref="cursorFollow"
            class="hero-cursor-follow fixed pointer-events-none z-20 rounded-full transition-all duration-200 ease-out"
            :style="cursorFollowStyle"></div>
    </section>
</template>

<script setup lang="ts">
// Define interfaces
interface FloatingShape {
    size: number
    class: string
    intensity: number
    delay: number
}

// Reactive refs
const heroSection = ref<HTMLElement>()
const gradientOverlay = ref<HTMLElement>()
const gridPattern = ref<HTMLElement>()
const textContent = ref<HTMLElement>()
const logoContainer = ref<HTMLElement>()
const cursorFollow = ref<HTMLElement>()

// Mouse position and effects state
const mousePosition = reactive({ x: 0, y: 0 })
const sectionBounds = reactive({ width: 0, height: 0, left: 0, top: 0 })
const isMouseInside = ref(false)

// Floating shapes configuration
const floatingShapes = ref<FloatingShape[]>([
    { size: 120, class: 'bg-cyan-400', intensity: 0.8, delay: 0 },
    { size: 80, class: 'bg-blue-300', intensity: 1.2, delay: 100 },
    { size: 60, class: 'bg-purple-300', intensity: 0.6, delay: 200 },
    { size: 100, class: 'bg-pink-300', intensity: 1.0, delay: 150 },
    { size: 40, class: 'bg-indigo-300', intensity: 1.4, delay: 50 },
    { size: 90, class: 'bg-cyan-300', intensity: 0.9, delay: 250 }
])

// Computed styles for dynamic effects
const gradientStyle = computed(() => {
    if (!isMouseInside.value) return {}

    const x = (mousePosition.x / sectionBounds.width) * 100
    const y = (mousePosition.y / sectionBounds.height) * 100

    return {
        background: `radial-gradient(600px circle at ${x}% ${y}%, 
            rgba(34, 211, 238, 0.15) 0%, 
            rgba(59, 130, 246, 0.08) 25%, 
            rgba(168, 85, 247, 0.05) 50%, 
            transparent 80%)`
    }
})

const gridPatternStyle = computed(() => {
    if (!isMouseInside.value) return {}

    const offsetX = (mousePosition.x / sectionBounds.width - 0.5) * 20
    const offsetY = (mousePosition.y / sectionBounds.height - 0.5) * 20

    return {
        transform: `translate(${offsetX}px, ${offsetY}px)`,
        backgroundImage: `
            linear-gradient(rgba(34, 211, 238, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(34, 211, 238, 0.1) 1px, transparent 1px)
        `,
        backgroundSize: '50px 50px'
    }
})

const textParallaxStyle = computed(() => {
    if (!isMouseInside.value) return {}

    const offsetX = (mousePosition.x / sectionBounds.width - 0.5) * 10
    const offsetY = (mousePosition.y / sectionBounds.height - 0.5) * 10

    return {
        transform: `translate(${offsetX}px, ${offsetY}px)`
    }
})

const logoParallaxStyle = computed(() => {
    if (!isMouseInside.value) return {}

    const offsetX = (mousePosition.x / sectionBounds.width - 0.5) * -15
    const offsetY = (mousePosition.y / sectionBounds.height - 0.5) * -15

    return {
        transform: `translate(${offsetX}px, ${offsetY}px)`
    }
})

const cursorFollowStyle = computed(() => {
    if (!isMouseInside.value) {
        return {
            opacity: 0,
            transform: 'scale(0)'
        }
    }

    const x = (mousePosition.x - 10) / sectionBounds.width * 100
    const y = (mousePosition.y - 10) / sectionBounds.height * 100

    return {
        left: `${x}%`,
        top: `${y}%`,
        width: '20px',
        height: '20px',
        background: 'radial-gradient(circle, rgba(34, 211, 238, 0.4) 0%, rgba(34, 211, 238, 0.1) 70%, transparent 100%)',
        opacity: 1,
        transform: 'scale(1)',
        boxShadow: '0 0 20px rgba(34, 211, 238, 0.3)'
    }
})

// Get individual shape styles
const getShapeStyle = (shape: FloatingShape, index: number) => {
    if (!isMouseInside.value) {
        return {
            width: `${shape.size}px`,
            height: `${shape.size}px`,
            left: `${20 + (index * 15) % 60}%`,
            top: `${20 + (index * 20) % 60}%`,
            transform: 'translate(0px, 0px)'
        }
    }

    const offsetX = (mousePosition.x / sectionBounds.width - 0.5) * shape.intensity * 30
    const offsetY = (mousePosition.y / sectionBounds.height - 0.5) * shape.intensity * 30

    return {
        width: `${shape.size}px`,
        height: `${shape.size}px`,
        left: `${20 + (index * 15) % 60}%`,
        top: `${20 + (index * 20) % 60}%`,
        transform: `translate(${offsetX}px, ${offsetY}px)`,
        transitionDelay: `${shape.delay}ms`
    }
}

// Mouse event handlers
const handleMouseMove = (event: MouseEvent) => {
    if (!heroSection.value) return

    const rect = heroSection.value.getBoundingClientRect()
    // Relative position for section-based effects
    const relativeX = event.clientX - rect.left
    const relativeY = event.clientY - rect.top

    // Update section bounds
    sectionBounds.width = rect.width
    sectionBounds.height = rect.height
    sectionBounds.left = rect.left
    sectionBounds.top = rect.top

    // Use relative position for section-based effects
    mousePosition.x = relativeX
    mousePosition.y = relativeY

    // For cursor follow effect, we'll calculate in cursorFollowStyle computed
    isMouseInside.value = true
}

const handleMouseLeave = () => {
    isMouseInside.value = false
}

// Update section bounds on mount and resize
const updateSectionBounds = () => {
    if (!heroSection.value) return

    const rect = heroSection.value.getBoundingClientRect()
    sectionBounds.width = rect.width
    sectionBounds.height = rect.height
    sectionBounds.left = rect.left
    sectionBounds.top = rect.top
}

// Lifecycle hooks
onMounted(() => {
    updateSectionBounds()
    window.addEventListener('resize', updateSectionBounds)
})

onUnmounted(() => {
    window.removeEventListener('resize', updateSectionBounds)
})
</script>

<style scoped>
.hero-section {
    background-color: var(--color-bg-secondary);
    position: relative;
    overflow: hidden;
}

.hero-bg {
    background-image:
        radial-gradient(circle at 10% 20%, rgba(220, 220, 220, 0.1) 1px, transparent 1px),
        radial-gradient(circle at 90% 80%, rgba(220, 220, 220, 0.1) 1px, transparent 1px);
    background-size: 50px 50px;
}

/* Interactive Background Effects */
.hero-background-layers {
    position: absolute;
    inset: 0;
    pointer-events: none;
    z-index: 0;
}

.hero-gradient-overlay {
    mix-blend-mode: overlay;
    transition: all 0.3s ease-out;
}

.hero-floating-shapes {
    z-index: 1;
}

.hero-shape {
    will-change: transform;
    backdrop-filter: blur(1px);
    transition: transform 0.7s cubic-bezier(0.4, 0, 0.2, 1);
}

.hero-shape:nth-child(even) {
    animation: float-gentle 8s ease-in-out infinite;
}

.hero-shape:nth-child(odd) {
    animation: float-gentle 6s ease-in-out infinite reverse;
}

@keyframes float-gentle {

    0%,
    100% {
        transform: translateY(0px) rotate(0deg);
    }

    50% {
        transform: translateY(-10px) rotate(180deg);
    }
}

.hero-grid-pattern {
    z-index: 2;
    transition: transform 0.1s ease-out, opacity 0.3s ease-out;
    background-size: 50px 50px;
    background-position: 0 0;
}

.hero-cursor-follow {
    z-index: 20;
    pointer-events: none;
    mix-blend-mode: screen;
    transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
}

/* Enhanced existing styles */
.hero-title-primary {
    color: var(--color-cyan-custom);
    text-shadow: 0 4px 8px rgba(34, 211, 238, 0.1);
    will-change: transform;
}

.hero-title-secondary {
    color: var(--color-text-primary);
    text-shadow: 0 4px 8px rgba(38, 50, 56, 0.1);
    will-change: transform;
}

.hero-subtitle {
    color: var(--color-text-secondary);
    font-weight: 400;
    line-height: 1.6;
}

.hero-cta {
    background-color: var(--color-cyan-custom);
    box-shadow: 0 4px 14px 0 rgba(34, 211, 238, 0.39);
    transition: all var(--transition-normal);
    will-change: transform;
}

.hero-cta:hover {
    background-color: var(--color-cyan-custom-hover);
    box-shadow: 0 6px 20px 0 rgba(34, 211, 238, 0.6);
}

.hero-logo-container {
    background-color: var(--color-bg-primary);
    box-shadow: var(--shadow-xl);
    will-change: transform;
    position: relative;
    z-index: 10;
}

/* Theme-specific enhancements */
[data-theme="dark"] .hero-gradient-overlay,
.dark .hero-gradient-overlay {
    mix-blend-mode: screen;
}

[data-theme="green-hacker"] .hero-shape,
.green-hacker .hero-shape {
    background: linear-gradient(45deg,
            rgba(0, 255, 0, 0.1) 0%,
            rgba(0, 255, 65, 0.05) 100%) !important;
    border: 1px solid rgba(0, 255, 0, 0.2);
}

[data-theme="green-hacker"] .hero-cursor-follow,
.green-hacker .hero-cursor-follow {
    background: radial-gradient(circle,
            rgba(0, 255, 65, 0.6) 0%,
            rgba(0, 255, 0, 0.2) 70%,
            transparent 100%) !important;
    box-shadow: 0 0 20px rgba(0, 255, 0, 0.5) !important;
}

[data-theme="green-hacker"] .hero-grid-pattern,
.green-hacker .hero-grid-pattern {
    background-image:
        linear-gradient(rgba(0, 255, 0, 0.1) 1px, transparent 1px),
        linear-gradient(90deg, rgba(0, 255, 0, 0.1) 1px, transparent 1px) !important;
}

/* Responsive adjustments */
@media (max-width: 768px) {

    .hero-title-primary,
    .hero-title-secondary {
        font-size: 4rem;
        line-height: 0.9;
    }

    .hero-subtitle {
        font-size: 1.125rem;
        margin-top: 1.5rem;
    }

    .hero-cta {
        margin-top: 2rem;
        font-size: 1rem;
        padding: 0.75rem 2rem;
    }

    .hero-shape {
        opacity: 0.05 !important;
    }

    .hero-cursor-follow {
        display: none;
    }
}

@media (max-width: 480px) {

    .hero-title-primary,
    .hero-title-secondary {
        font-size: 3rem;
    }

    .hero-subtitle {
        font-size: 1rem;
    }

    .hero-floating-shapes {
        display: none;
    }
}

/* Performance optimizations */
@media (prefers-reduced-motion: reduce) {

    .hero-shape,
    .hero-cursor-follow,
    .hero-gradient-overlay,
    .hero-grid-pattern {
        transition: none !important;
        animation: none !important;
        transform: none !important;
    }
}

/* High performance mode */
.hero-section * {
    backface-visibility: hidden;
}
</style>