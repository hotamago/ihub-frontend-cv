<template>
    <section class="ecosystems-section bg-dark-slate text-white py-24 ecosystem-parallax">
        <div class="container mx-auto px-6">
            <h2 class="ecosystem-title text-5xl font-extrabold text-parallax">{{ $t('home.ecosystems.title') }}</h2>
            <p class="ecosystem-subtitle mt-4 text-lg text-parallax" style="color: var(--color-text-tertiary);">{{
                $t('home.ecosystems.subtitle') }}
            </p>
            <div class="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px"
                style="background-color: var(--color-border-secondary);">
                <div
                    class="ecosystem-card bg-dark-slate p-8 transition-all duration-300 hover:bg-dark-slate-light ecosystem-card-parallax parallax-stagger magnetic-element">
                    <svg class="h-8 w-8 text-cyan-custom mb-4 parallax-float" xmlns="http://www.w3.org/2000/svg"
                        fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round"
                            d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
                    </svg>
                    <h3 class="text-2xl font-bold">{{ $t('home.ecosystems.items.network.title') }}</h3>
                    <p class="mt-2" style="color: var(--color-text-tertiary);">{{
                        $t('home.ecosystems.items.network.description') }}</p>
                </div>
                <div
                    class="ecosystem-card bg-dark-slate p-8 transition-all duration-300 hover:bg-dark-slate-light ecosystem-card-parallax parallax-stagger magnetic-element">
                    <svg class="h-8 w-8 text-cyan-custom mb-4 parallax-float--slow" xmlns="http://www.w3.org/2000/svg"
                        fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round"
                            d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.63 2.25c-2.59 1.9-3.97 4.88-3.97 8.25 0 1.45.23 2.85.66 4.2m6.11 3.04a6 6 0 00-7.13-3.04M1.13 11.87a15.04 15.04 0 011.66-5.43m12.44 12.44a15.04 15.04 0 01-5.43 1.66m3.77-3.77a6 6 0 01-3.77 3.77M11.87 1.13a15.04 15.04 0 015.43 1.66" />
                    </svg>
                    <h3 class="text-2xl font-bold">{{ $t('home.ecosystems.items.startups.title') }}</h3>
                    <p class="mt-2" style="color: var(--color-text-tertiary);">{{
                        $t('home.ecosystems.items.startups.description') }}</p>
                </div>
                <div
                    class="ecosystem-card bg-dark-slate p-8 transition-all duration-300 hover:bg-dark-slate-light ecosystem-card-parallax parallax-stagger magnetic-element">
                    <svg class="h-8 w-8 text-cyan-custom mb-4 parallax-float--fast" xmlns="http://www.w3.org/2000/svg"
                        fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                        <path
                            d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0l-2.072-1.036A48.225 48.225 0 0112 4.5a48.225 48.225 0 0110.072 4.611l-2.072 1.036m-16.142 0a48.225 48.225 0 00-2.072-1.036" />
                    </svg>
                    <h3 class="text-2xl font-bold">{{ $t('home.ecosystems.items.academy.title') }}</h3>
                    <p class="mt-2" style="color: var(--color-text-tertiary);">{{
                        $t('home.ecosystems.items.academy.description') }}</p>
                </div>
                <div
                    class="ecosystem-card bg-dark-slate p-8 transition-all duration-300 hover:bg-dark-slate-light ecosystem-card-parallax parallax-stagger magnetic-element">
                    <svg class="h-8 w-8 text-cyan-custom mb-4 parallax-float" xmlns="http://www.w3.org/2000/svg"
                        fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round"
                            d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
                    </svg>
                    <h3 class="text-2xl font-bold">{{ $t('home.ecosystems.items.challenge.title') }}</h3>
                    <p class="mt-2" style="color: var(--color-text-tertiary);">{{
                        $t('home.ecosystems.items.challenge.description') }}</p>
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
.ecosystems-section {
    background-color: var(--color-bg-primary);
    color: var(--color-text-primary);
}

.ecosystem-title {
    color: var(--color-text-primary);
    font-weight: var(--font-weight-extrabold);
}

.ecosystem-subtitle {
    color: var(--color-border-secondary);
    font-size: var(--font-size-lg);
}

.ecosystem-card {
    background-color: var(--color-bg-primary);
    padding: var(--spacing-2xl);
    transition: all var(--transition-normal);
    border: 1px solid transparent;
}

.ecosystem-card:hover {
    background-color: var(--color-bg-primary-light);
    transform: translateY(-2px);
}

.ecosystem-card svg {
    color: var(--color-cyan-custom);
    width: 2rem;
    height: 2rem;
    margin-bottom: var(--spacing-lg);
}

.ecosystem-card h3 {
    color: var(--color-text-primary);
    font-size: var(--font-size-2xl);
    font-weight: var(--font-weight-bold);
    margin-bottom: var(--spacing-sm);
}

.ecosystem-card p {
    color: var(--color-border-secondary);
    line-height: var(--line-height-relaxed);
}

/* Responsive adjustments */
@media (max-width: 1024px) {
    .ecosystems-section .grid {
        grid-template-columns: repeat(2, 1fr);
    }
}

@media (max-width: 768px) {
    .ecosystem-title {
        font-size: 3rem;
        text-align: center;
    }

    .ecosystem-subtitle {
        text-align: center;
        font-size: var(--font-size-base);
    }

    .ecosystems-section .grid {
        grid-template-columns: 1fr;
        gap: 0;
    }

    .ecosystem-card {
        text-align: center;
        padding: var(--spacing-xl);
    }
}

@media (max-width: 480px) {
    .ecosystem-title {
        font-size: 2.5rem;
    }

    .ecosystem-card h3 {
        font-size: var(--font-size-xl);
    }

    .ecosystem-card p {
        font-size: var(--font-size-sm);
    }
}
</style>