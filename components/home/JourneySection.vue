<template>
    <section class="py-24 deep-scroll">
        <div class="container mx-auto px-6 deep-scroll-content">
            <h2 class="text-6xl md:text-8xl font-extrabold text-cyan-custom -mb-4 md:-mb-8 text-parallax">{{
                $t('home.journey.title1')
            }}</h2>
            <h2 class="text-6xl md:text-8xl font-extrabold text-dark-slate text-parallax">{{ $t('home.journey.title2')
            }}</h2>
            <div class="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <a href="#"
                    class="group bg-dark-slate text-white p-8 rounded-2xl flex flex-col justify-between hover:scale-105 transition-transform duration-300 parallax-stagger magnetic-element">
                    <div>
                        <div class="flex justify-between items-start">
                            <h3 class="text-4xl font-bold" v-html="$t('home.journey.roles.founder.title')"></h3>
                            <svg xmlns="http://www.w3.org/2000/svg"
                                class="h-8 w-8 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform parallax-float"
                                fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                                <path stroke-linecap="round" stroke-linejoin="round"
                                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                            </svg>
                        </div>
                        <p class="mt-4" style="color: var(--color-text-tertiary);">{{
                            $t('home.journey.roles.founder.description') }}</p>
                    </div>
                </a>
                <a href="#"
                    class="group bg-dark-slate-light text-white p-8 rounded-2xl flex flex-col justify-between hover:scale-105 transition-transform duration-300 parallax-stagger magnetic-element">
                    <div>
                        <div class="flex justify-between items-start">
                            <h3 class="text-4xl font-bold" v-html="$t('home.journey.roles.investors.title')"></h3>
                            <svg xmlns="http://www.w3.org/2000/svg"
                                class="h-8 w-8 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform parallax-float--slow"
                                fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                                <path stroke-linecap="round" stroke-linejoin="round"
                                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                            </svg>
                        </div>
                        <p class="mt-4" style="color: var(--color-text-tertiary);">{{
                            $t('home.journey.roles.investors.description') }}</p>
                    </div>
                </a>
                <a href="#"
                    class="group text-dark-slate p-8 rounded-2xl flex flex-col justify-between hover:scale-105 transition-transform duration-300 parallax-stagger magnetic-element"
                    style="background-color: var(--color-bg-primary);">
                    <div>
                        <div class="flex justify-between items-start">
                            <h3 class="text-4xl font-bold" v-html="$t('home.journey.roles.experts.title')"></h3>
                            <svg xmlns="http://www.w3.org/2000/svg"
                                class="h-8 w-8 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform parallax-float--fast"
                                fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                                <path stroke-linecap="round" stroke-linejoin="round"
                                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                            </svg>
                        </div>
                        <p class="mt-4" style="color: var(--color-text-secondary);">{{
                            $t('home.journey.roles.experts.description') }}</p>
                    </div>
                </a>
                <a href="#"
                    class="group text-dark-slate p-8 rounded-2xl flex flex-col justify-between md:col-span-2 lg:col-span-1 hover:scale-105 transition-transform duration-300 parallax-stagger magnetic-element"
                    style="background-color: var(--color-bg-secondary);">
                    <div>
                        <div class="flex justify-between items-start">
                            <h3 class="text-4xl font-bold" v-html="$t('home.journey.roles.hubRegion.title')"></h3>
                            <svg xmlns="http://www.w3.org/2000/svg"
                                class="h-8 w-8 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform parallax-float"
                                fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                                <path stroke-linecap="round" stroke-linejoin="round"
                                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                            </svg>
                        </div>
                        <p class="mt-4" style="color: var(--color-text-secondary);">{{
                            $t('home.journey.roles.hubRegion.description') }}</p>
                    </div>
                </a>
                <a href="#"
                    class="group bg-dark-slate-light text-white p-8 rounded-2xl flex flex-col justify-between hover:scale-105 transition-transform duration-300 parallax-stagger magnetic-element">
                    <div>
                        <div class="flex justify-between items-start">
                            <h3 class="text-4xl font-bold" v-html="$t('home.journey.roles.others.title')"></h3>
                            <svg xmlns="http://www.w3.org/2000/svg"
                                class="h-8 w-8 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform parallax-float--slow"
                                fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                                <path stroke-linecap="round" stroke-linejoin="round"
                                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                            </svg>
                        </div>
                        <p class="mt-4" style="color: var(--color-text-tertiary);">{{
                            $t('home.journey.roles.others.description') }}</p>
                    </div>
                </a>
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
.text-cyan-custom {
    color: var(--color-cyan-custom);
}

.text-dark-slate {
    color: var(--color-text-primary);
}

.bg-dark-slate {
    background-color: var(--color-bg-primary);
}

.bg-dark-slate-light {
    background-color: var(--color-bg-secondary);
    /* fallback color */
}
</style>