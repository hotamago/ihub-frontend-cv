<template>
    <section class="py-24 deep-scroll">
        <div class="container mx-auto px-6 text-center deep-scroll-content">
            <h2 class="text-4xl md:text-5xl font-extrabold text-dark-slate leading-tight text-parallax"
                v-html="$t('home.empower.title')">
            </h2>
            <div class="mt-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10">
                <div class="flex flex-col items-center parallax-stagger magnetic-element">
                    <img src="https://i.imgur.com/kS5x84p.png" alt="Brain icon" class="h-24 opacity-80 parallax-float">
                    <p class="mt-4" style="color: var(--color-text-secondary);"
                        v-html="$t('home.empower.features.verifiedProfiles')">
                    </p>
                </div>
                <div class="flex flex-col items-center parallax-stagger magnetic-element">
                    <img src="https://i.imgur.com/kS5x84p.png" alt="Brain icon"
                        class="h-24 opacity-80 parallax-float--slow">
                    <p class="mt-4" style="color: var(--color-text-secondary);"
                        v-html="$t('home.empower.features.knowledge')">
                    </p>
                </div>
                <div class="flex flex-col items-center parallax-stagger magnetic-element">
                    <img src="https://i.imgur.com/kS5x84p.png" alt="Brain icon"
                        class="h-24 opacity-80 parallax-float--fast">
                    <p class="mt-4" style="color: var(--color-text-secondary);"
                        v-html="$t('home.empower.features.globalStage')">
                    </p>
                </div>
                <div class="flex flex-col items-center parallax-stagger magnetic-element">
                    <img src="https://i.imgur.com/kS5x84p.png" alt="Brain icon" class="h-24 opacity-80 parallax-float">
                    <p class="mt-4" style="color: var(--color-text-secondary);"
                        v-html="$t('home.empower.features.connections')">
                    </p>
                </div>
                <div class="flex flex-col items-center parallax-stagger magnetic-element">
                    <img src="https://i.imgur.com/kS5x84p.png" alt="Brain icon"
                        class="h-24 opacity-80 parallax-float--slow">
                    <p class="mt-4" style="color: var(--color-text-secondary);"
                        v-html="$t('home.empower.features.relationships')">
                    </p>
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
</style>