<template>
    <section class="achievements-section container mx-auto px-6 py-20">
        <div class="text-center md:text-left mb-12">
            <h2 class="achievement-title text-5xl font-extrabold" style="color: var(--color-text-primary);">{{
                $t('home.achievements.title1') }}
            </h2>
            <h2 class="achievement-title-accent text-5xl font-extrabold" style="color: var(--color-cyan-custom);">{{
                $t('home.achievements.title2') }}</h2>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div class="achievement-card p-8 rounded-2xl shadow-lg text-left transform hover:scale-105 transition-transform duration-300"
                style="background-color: var(--color-bg-primary);">
                <h3 class="stat-number text-6xl font-extrabold" style="color: var(--color-text-primary);">{{
                    $t('home.achievements.stats.regions.number') }}</h3>
                <p class="stat-label text-2xl font-semibold mt-2" style="color: var(--color-cyan-custom);">{{
                    $t('home.achievements.stats.regions.label') }}</p>
            </div>
            <div class="achievement-card p-8 rounded-2xl shadow-lg text-left transform hover:scale-105 transition-transform duration-300"
                style="background-color: var(--color-bg-primary);">
                <h3 class="stat-number text-6xl font-extrabold" style="color: var(--color-text-primary);">{{
                    $t('home.achievements.stats.members.number') }}</h3>
                <p class="stat-label text-2xl font-semibold mt-2" style="color: var(--color-cyan-custom);">{{
                    $t('home.achievements.stats.members.label') }}</p>
            </div>
            <div class="achievement-card p-8 rounded-2xl shadow-lg text-left transform hover:scale-105 transition-transform duration-300"
                style="background-color: var(--color-bg-primary);">
                <h3 class="stat-number text-6xl font-extrabold" style="color: var(--color-text-primary);">{{
                    $t('home.achievements.stats.startups.number') }}</h3>
                <p class="stat-label text-2xl font-semibold mt-2" style="color: var(--color-cyan-custom);">{{
                    $t('home.achievements.stats.startups.label') }}</p>
            </div>
            <div class="achievement-card p-8 rounded-2xl shadow-lg text-left transform hover:scale-105 transition-transform duration-300"
                style="background-color: var(--color-bg-primary);">
                <h3 class="stat-number text-6xl font-extrabold" style="color: var(--color-text-primary);">{{
                    $t('home.achievements.stats.events.number') }}</h3>
                <p class="stat-label text-2xl font-semibold mt-2" style="color: var(--color-cyan-custom);">{{
                    $t('home.achievements.stats.events.label') }}</p>
            </div>
        </div>
    </section>
</template>

<style scoped>
.achievements-section {
    background-color: var(--color-bg-secondary);
}

.achievement-title {
    color: var(--color-text-primary);
    line-height: 1.1;
}

.achievement-title-accent {
    color: var(--color-cyan-custom);
    line-height: 1.1;
}

.achievement-card {
    background-color: var(--color-bg-primary);
    box-shadow: var(--shadow-lg);
    border-radius: var(--border-radius-2xl);
    padding: var(--spacing-2xl);
    transition: all var(--transition-normal);
}

.achievement-card:hover {
    box-shadow: var(--shadow-xl);
    transform: translateY(-4px);
}

.stat-number {
    color: var(--color-text-primary);
    font-weight: var(--font-weight-extrabold);
    line-height: 1;
}

.stat-label {
    color: var(--color-cyan-custom);
    font-weight: var(--font-weight-semibold);
    margin-top: var(--spacing-sm);
}

/* Responsive adjustments */
@media (max-width: 768px) {

    .achievement-title,
    .achievement-title-accent {
        font-size: 3rem;
        text-align: center;
    }

    .stat-number {
        font-size: 4rem;
    }

    .stat-label {
        font-size: 1.5rem;
    }

    .achievement-card {
        text-align: center;
        padding: var(--spacing-xl);
    }
}

@media (max-width: 480px) {

    .achievement-title,
    .achievement-title-accent {
        font-size: 2.5rem;
    }

    .stat-number {
        font-size: 3rem;
    }

    .stat-label {
        font-size: 1.25rem;
    }
}
</style>