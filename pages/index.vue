<template>
    <div class="home-page parallax-container">
        <HeroSection class="onload-slide-up" />
        <AchievementsSection class="reveal-left" />
        <EcosystemsSection class="reveal-scale" />
        <EmpowerSection class="reveal-right" />
        <PartnersSection class="reveal-up" />
        <JourneySection class="reveal-left" />
        <!-- Additional sections will be added here -->
        <section class="py-24 deep-scroll reveal-up">
            <div class="container mx-auto px-6 text-center deep-scroll-content">
                <h2 class="text-5xl font-extrabold text-cyan-custom text-parallax">{{ $t('home.cta.title') }}</h2>
                <p class="mt-4 text-xl max-w-2xl mx-auto text-parallax" style="color: var(--color-text-secondary);">{{
                    $t('home.cta.description') }}
                </p>
                <NuxtLink to="/auth/register"
                    class="mt-10 inline-block relative font-bold text-dark-slate py-3 px-10 text-lg border-2 border-dark-slate hover:bg-dark-slate hover:text-white transition duration-300 magnetic-element">
                    <span
                        class="absolute left-0 top-0 -mt-1.5 -ml-1.5 h-3 w-3 border-t-2 border-l-2 border-dark-slate"></span>
                    <span
                        class="absolute right-0 top-0 -mt-1.5 -mr-1.5 h-3 w-3 border-t-2 border-r-2 border-dark-slate"></span>
                    {{ $t('home.cta.action') }}
                    <span
                        class="absolute left-0 bottom-0 -mb-1.5 -ml-1.5 h-3 w-3 border-b-2 border-l-2 border-dark-slate"></span>
                    <span
                        class="absolute right-0 bottom-0 -mb-1.5 -mr-1.5 h-3 w-3 border-b-2 border-r-2 border-dark-slate"></span>
                </NuxtLink>
            </div>
        </section>
    </div>
</template>

<script setup lang="ts">
// Import the components
import HeroSection from '@/components/home/HeroSection.vue';
import AchievementsSection from '@/components/home/AchievementsSection.vue';
import EcosystemsSection from '@/components/home/EcosystemsSection.vue';
import EmpowerSection from '@/components/home/EmpowerSection.vue';
import PartnersSection from '@/components/home/PartnersSection.vue';
import JourneySection from '@/components/home/JourneySection.vue';
import { useParallax } from '@/composables/useParallax';

// Use home layout for this page
definePageMeta({ layout: 'default' })

// Initialize parallax effects
const _parallax = useParallax();
</script>

<style scoped>
.home-page {
    min-height: 100vh;
    background-color: var(--color-bg-secondary);
}

/* Ensure proper spacing between sections */
.home-page main {
    background-color: var(--color-bg-secondary);
}

/* CTA Section styles */
.home-page section:last-of-type {
    background-color: var(--color-bg-secondary);
}

.text-cyan-custom {
    color: var(--color-cyan-custom);
}

.text-dark-slate {
    color: var(--color-text-primary);
}

.border-dark-slate {
    border-color: var(--color-text-primary);
}
</style>
