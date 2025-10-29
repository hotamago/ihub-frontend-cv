<template>
    <section class="py-24 deep-scroll" style="background-color: var(--color-bg-primary);">
        <div class="container mx-auto px-6 deep-scroll-content">
            <div class="text-center mb-16">
                <h2 class="text-5xl font-extrabold text-dark-slate text-parallax">
                    {{ $t('home.partners.title') }} <span class="text-cyan-custom">{{ $t('home.partners.titleHighlight')
                    }}</span>
                </h2>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <div class="border p-6 rounded-xl parallax-stagger magnetic-element">
                    <h3 class="text-xl font-semibold mb-6">{{ $t('home.partners.categories.strategic') }}</h3>
                    <div class="flex flex-wrap gap-4 justify-center">
                        <div class="w-16 h-16 rounded-full flex items-center justify-center parallax-float"
                            style="background-color: var(--color-bg-secondary);">
                            <img src="https://i.imgur.com/0o3X1Ab.png" alt="Partner Logo"
                                class="w-12 h-12 object-contain">
                        </div>
                        <div class="w-16 h-16 rounded-full flex items-center justify-center parallax-float--slow"
                            style="background-color: var(--color-bg-secondary);">
                            <img src="https://i.imgur.com/0o3X1Ab.png" alt="Partner Logo"
                                class="w-12 h-12 object-contain">
                        </div>
                        <div class="w-16 h-16 rounded-full flex items-center justify-center parallax-float--fast"
                            style="background-color: var(--color-bg-secondary);">
                            <img src="https://i.imgur.com/0o3X1Ab.png" alt="Partner Logo"
                                class="w-12 h-12 object-contain">
                        </div>
                        <div class="w-16 h-16 rounded-full flex items-center justify-center parallax-float"
                            style="background-color: var(--color-bg-secondary);">
                            <img src="https://i.imgur.com/0o3X1Ab.png" alt="Partner Logo"
                                class="w-12 h-12 object-contain">
                        </div>
                        <div class="w-16 h-16 rounded-full flex items-center justify-center parallax-float--slow"
                            style="background-color: var(--color-bg-secondary);">
                            <img src="https://i.imgur.com/0o3X1Ab.png" alt="Partner Logo"
                                class="w-12 h-12 object-contain">
                        </div>
                        <div class="w-16 h-16 rounded-full flex items-center justify-center parallax-float--fast"
                            style="background-color: var(--color-bg-secondary);">
                            <img src="https://i.imgur.com/0o3X1Ab.png" alt="Partner Logo"
                                class="w-12 h-12 object-contain">
                        </div>
                    </div>
                </div>
                <div class="border p-6 rounded-xl parallax-stagger magnetic-element">
                    <h3 class="text-xl font-semibold mb-6">{{ $t('home.partners.categories.media') }}</h3>
                    <div class="flex flex-wrap gap-4 justify-center">
                        <div class="w-16 h-16 rounded-full flex items-center justify-center parallax-float"
                            style="background-color: var(--color-bg-secondary);">
                            <img src="https://i.imgur.com/0o3X1Ab.png" alt="Partner Logo"
                                class="w-12 h-12 object-contain">
                        </div>
                        <div class="w-16 h-16 rounded-full flex items-center justify-center parallax-float--slow"
                            style="background-color: var(--color-bg-secondary);">
                            <img src="https://i.imgur.com/0o3X1Ab.png" alt="Partner Logo"
                                class="w-12 h-12 object-contain">
                        </div>
                        <div class="w-16 h-16 rounded-full flex items-center justify-center parallax-float--fast"
                            style="background-color: var(--color-bg-secondary);">
                            <img src="https://i.imgur.com/0o3X1Ab.png" alt="Partner Logo"
                                class="w-12 h-12 object-contain">
                        </div>
                        <div class="w-16 h-16 rounded-full flex items-center justify-center parallax-float"
                            style="background-color: var(--color-bg-secondary);">
                            <img src="https://i.imgur.com/0o3X1Ab.png" alt="Partner Logo"
                                class="w-12 h-12 object-contain">
                        </div>
                    </div>
                </div>
                <div class="border p-6 rounded-xl parallax-stagger magnetic-element">
                    <h3 class="text-xl font-semibold mb-6">{{ $t('home.partners.categories.community') }}</h3>
                    <div class="flex flex-wrap gap-4 justify-center">
                        <div class="w-16 h-16 rounded-full flex items-center justify-center parallax-float--slow"
                            style="background-color: var(--color-bg-secondary);">
                            <img src="https://i.imgur.com/0o3X1Ab.png" alt="Partner Logo"
                                class="w-12 h-12 object-contain">
                        </div>
                        <div class="w-16 h-16 rounded-full flex items-center justify-center parallax-float"
                            style="background-color: var(--color-bg-secondary);">
                            <img src="https://i.imgur.com/0o3X1Ab.png" alt="Partner Logo"
                                class="w-12 h-12 object-contain">
                        </div>
                        <div class="w-16 h-16 rounded-full flex items-center justify-center parallax-float--fast"
                            style="background-color: var(--color-bg-secondary);">
                            <img src="https://i.imgur.com/0o3X1Ab.png" alt="Partner Logo"
                                class="w-12 h-12 object-contain">
                        </div>
                        <div class="w-16 h-16 rounded-full flex items-center justify-center parallax-float"
                            style="background-color: var(--color-bg-secondary);">
                            <img src="https://i.imgur.com/0o3X1Ab.png" alt="Partner Logo"
                                class="w-12 h-12 object-contain">
                        </div>
                        <div class="w-16 h-16 rounded-full flex items-center justify-center parallax-float--slow"
                            style="background-color: var(--color-bg-secondary);">
                            <img src="https://i.imgur.com/0o3X1Ab.png" alt="Partner Logo"
                                class="w-12 h-12 object-contain">
                        </div>
                    </div>
                </div>
                <div class="border p-6 rounded-xl parallax-stagger magnetic-element">
                    <h3 class="text-xl font-semibold mb-6">{{ $t('home.partners.categories.venture') }}</h3>
                    <div class="flex flex-wrap gap-4 justify-center">
                        <div class="w-16 h-16 rounded-full flex items-center justify-center parallax-float--fast"
                            style="background-color: var(--color-bg-secondary);">
                            <img src="https://i.imgur.com/0o3X1Ab.png" alt="Partner Logo"
                                class="w-12 h-12 object-contain">
                        </div>
                        <div class="w-16 h-16 rounded-full flex items-center justify-center parallax-float"
                            style="background-color: var(--color-bg-secondary);">
                            <img src="https://i.imgur.com/0o3X1Ab.png" alt="Partner Logo"
                                class="w-12 h-12 object-contain">
                        </div>
                        <div class="w-16 h-16 rounded-full flex items-center justify-center parallax-float--slow"
                            style="background-color: var(--color-bg-secondary);">
                            <img src="https://i.imgur.com/0o3X1Ab.png" alt="Partner Logo"
                                class="w-12 h-12 object-contain">
                        </div>
                        <div class="w-16 h-16 rounded-full flex items-center justify-center parallax-float"
                            style="background-color: var(--color-bg-secondary);">
                            <img src="https://i.imgur.com/0o3X1Ab.png" alt="Partner Logo"
                                class="w-12 h-12 object-contain">
                        </div>
                    </div>
                </div>
                <div class="border p-6 rounded-xl parallax-stagger magnetic-element">
                    <h3 class="text-xl font-semibold mb-6">{{ $t('home.partners.categories.state') }}</h3>
                    <div class="flex flex-wrap gap-4 justify-center">
                        <div class="w-16 h-16 rounded-full flex items-center justify-center parallax-float"
                            style="background-color: var(--color-bg-secondary);">
                            <img src="https://i.imgur.com/0o3X1Ab.png" alt="Partner Logo"
                                class="w-12 h-12 object-contain">
                        </div>
                        <div class="w-16 h-16 rounded-full flex items-center justify-center parallax-float--slow"
                            style="background-color: var(--color-bg-secondary);">
                            <img src="https://i.imgur.com/0o3X1Ab.png" alt="Partner Logo"
                                class="w-12 h-12 object-contain">
                        </div>
                        <div class="w-16 h-16 rounded-full flex items-center justify-center parallax-float--fast"
                            style="background-color: var(--color-bg-secondary);">
                            <img src="https://i.imgur.com/0o3X1Ab.png" alt="Partner Logo"
                                class="w-12 h-12 object-contain">
                        </div>
                    </div>
                </div>
                <div class="border p-6 rounded-xl parallax-stagger magnetic-element">
                    <h3 class="text-xl font-semibold mb-6">{{ $t('home.partners.categories.university') }}</h3>
                    <div class="flex flex-wrap gap-4 justify-center">
                        <div class="w-16 h-16 rounded-full flex items-center justify-center parallax-float--slow"
                            style="background-color: var(--color-bg-secondary);">
                            <img src="https://i.imgur.com/0o3X1Ab.png" alt="Partner Logo"
                                class="w-12 h-12 object-contain">
                        </div>
                        <div class="w-16 h-16 rounded-full flex items-center justify-center parallax-float"
                            style="background-color: var(--color-bg-secondary);">
                            <img src="https://i.imgur.com/0o3X1Ab.png" alt="Partner Logo"
                                class="w-12 h-12 object-contain">
                        </div>
                        <div class="w-16 h-16 rounded-full flex items-center justify-center parallax-float--fast"
                            style="background-color: var(--color-bg-secondary);">
                            <img src="https://i.imgur.com/0o3X1Ab.png" alt="Partner Logo"
                                class="w-12 h-12 object-contain">
                        </div>
                        <div class="w-16 h-16 rounded-full flex items-center justify-center parallax-float"
                            style="background-color: var(--color-bg-secondary);">
                            <img src="https://i.imgur.com/0o3X1Ab.png" alt="Partner Logo"
                                class="w-12 h-12 object-contain">
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>

<script setup lang="ts">
import { useParallax } from '@/composables/useParallax'

// Initialize parallax effects for this section
const _parallax = useParallax()
</script>

<style scoped>
.text-dark-slate {
    color: var(--color-text-primary);
}

.text-cyan-custom {
    color: var(--color-text-primary);
}
</style>