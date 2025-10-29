<template>
  <div v-if="competition" class="competition-detail">
    <!-- Hero Section -->
    <section class="hero-section relative text-center text-white py-20 md:py-32 bg-gray-800">
      <div class="absolute inset-0">
        <NuxtImg :src="competition.hero_image" :alt="competition.title" class="w-full h-full object-cover opacity-50" />
      </div>
      <div class="relative z-10 container mx-auto px-6">
        <h1 class="text-6xl md:text-8xl font-black" style="color: var(--color-cyan-custom);">
          {{ competition.title }}
        </h1>
        <p v-if="competition.subtitle" class="mt-4 max-w-3xl mx-auto text-lg md:text-xl font-light">
          {{ competition.subtitle }}
        </p>
        <NuxtLink v-if="isRegistrationOpen(competition)" to="#"
          class="apply-brackets inline-block mt-8 font-semibold tracking-wider"
          style="color: var(--color-cyan-custom);">
          Register Now
        </NuxtLink>
        <div v-if="competition.info.gallery && competition.info.gallery.length > 1"
          class="mt-16 md:mt-24 flex justify-center">
          <NuxtImg :src="competition.info.gallery[1]" :alt="competition.title" class="w-full max-w-2xl" />
        </div>
      </div>
    </section>

    <!-- Stats Section -->
    <section v-if="competition.info.stats" class="stats-section py-12 md:py-20"
      style="background-color: var(--color-bg-primary);">
      <div class="container mx-auto px-6">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div v-for="(stat, index) in competition.info.stats" :key="index">
            <p class="text-4xl md:text-5xl font-bold" style="color: var(--color-text-primary);">
              {{ stat.number }}
            </p>
            <p class="mt-2" style="color: var(--color-text-secondary);">
              {{ stat.label }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- About Contest Section -->
    <section class="about-section py-16 md:py-24" style="background-color: var(--color-bg-secondary);">
      <div class="container mx-auto px-6 text-center">
        <h2 class="text-4xl md:text-5xl font-bold">
          About <span style="color: var(--color-cyan-custom);">{{ competition.title }}</span>
        </h2>
        <div class="mt-12">
          <h3 class="text-lg font-semibold" style="color: var(--color-text-secondary);">
            Organized by
          </h3>
          <NuxtImg v-if="competition.info.organizer" :src="competition.info.organizer.logo"
            :alt="competition.info.organizer.name" class="h-10 mx-auto mt-4" />
          <p class="max-w-3xl mx-auto mt-6 leading-relaxed" style="color: var(--color-text-secondary);">
            {{ competition.description }}
          </p>
        </div>
      </div>
    </section>

    <!-- Prizes Section -->
    <section v-if="competition.info.prizes.length > 0" class="prizes-section py-16 md:py-24 text-white"
      style="background-color: var(--color-bg-inverse); background-image: url('https://www.transparenttextures.com/patterns/low-contrast-linen.png');">
      <div class="container mx-auto px-6">
        <h2 class="text-4xl md:text-5xl font-bold text-center">Prizes & Awards</h2>

        <!-- Main Prizes -->
        <div v-if="prizesByType.main.length > 0" class="mt-16 grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          <div v-for="(prize, index) in prizesByType.main" :key="index"
            :class="{ 'transform md:-translate-y-8': index === 0 }">
            <NuxtImg v-if="prize.image" :src="prize.image" :alt="prize.title" class="h-24 mx-auto" />
            <h3 class="mt-4 text-xl font-semibold"
              :style="index === 0 ? 'color: var(--color-warning-500);' : 'color: var(--color-border-tertiary);'">
              {{ prize.title }}
            </h3>
            <p class="mt-2 text-3xl font-bold" :class="index === 0 ? 'md:text-4xl' : ''"
              :style="index === 0 ? 'color: var(--color-warning-400);' : ''">
              {{ prize.amount }}
            </p>
            <p class="mt-2 text-sm" style="color: var(--color-text-tertiary);">
              {{ prize.description }}
            </p>
          </div>
        </div>

        <!-- Special Prizes -->
        <div v-if="prizesByType.special.length > 0"
          class="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 text-center max-w-4xl mx-auto">
          <div v-for="(prize, index) in prizesByType.special" :key="index">
            <NuxtImg v-if="prize.image" :src="prize.image" :alt="prize.title" class="h-24 mx-auto" />
            <h3 class="mt-4 text-lg font-semibold">{{ prize.title }}</h3>
            <p class="mt-2 text-2xl font-bold">{{ prize.amount }}</p>
            <p class="mt-2 text-sm" style="color: var(--color-text-tertiary);">
              {{ prize.description }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Timeline Section -->
    <section v-if="competition.info.timeline.length > 0" class="timeline-section py-16 md:py-24"
      style="background-color: var(--color-bg-primary);">
      <div class="container mx-auto px-6">
        <h2 class="text-4xl md:text-5xl font-bold text-center mb-16">
          Competition Timeline
        </h2>
        <BaseTimeline :items="timelineItems" variant="vertical" alignment="left" size="lg" :animated="true" />
      </div>
    </section>

    <!-- Custom Sections -->
    <section v-for="(section, index) in visibleSections" :key="index" class="custom-section py-16 md:py-24"
      :style="(section.order || 0) % 2 === 0 ? 'background-color: var(--color-bg-primary);' : 'background-color: var(--color-bg-secondary);'">
      <div class="container mx-auto px-6">
        <div class="max-w-4xl mx-auto">
          <h2 class="text-4xl md:text-5xl font-bold text-center mb-12">
            {{ section.title }}
          </h2>
          <div class="prose prose-lg max-w-none" style="color: var(--color-text-primary);">
            <BaseMarkdownEditor :model-value="section.content" :readonly="true" :toolbar="false"
              class="markdown-content" />
          </div>
        </div>
      </div>
    </section>

    <!-- Partners Section -->
    <section v-if="competition.info.sponsors && competition.info.sponsors.length > 0"
      class="partners-section py-16 md:py-24" style="background-color: var(--color-bg-secondary);">
      <div class="container mx-auto px-6">
        <h2 class="text-4xl md:text-5xl font-bold text-center">
          Our <span style="color: var(--color-cyan-custom);">Partners</span>
        </h2>

        <!-- Sponsors by tier -->
        <div v-for="(sponsors, tier) in sponsorsByTier" :key="tier" class="mt-16">
          <h3 class="text-2xl font-semibold text-center mb-8 capitalize" style="color: var(--color-text-primary);">
            {{ tier }} Partners
          </h3>
          <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center justify-items-center">
            <div v-for="(sponsor, index) in sponsors" :key="index" class="partner-item">
              <NuxtImg :src="sponsor.logo" :alt="sponsor.name" class="partner-logo" />
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Contact Section -->
    <section v-if="competition.info.contact" class="contact-section py-16 md:py-24"
      style="background-color: var(--color-bg-primary);">
      <div class="container mx-auto px-6 text-center">
        <h2 class="text-4xl md:text-5xl font-bold mb-8">
          Get In Touch
        </h2>
        <div class="max-w-2xl mx-auto">
          <div v-if="competition.info.contact?.email" class="mb-4">
            <a :href="`mailto:${competition.info.contact.email}`" class="text-lg"
              style="color: var(--color-cyan-custom);">
              {{ competition.info.contact.email }}
            </a>
          </div>
          <div v-if="competition.info.contact?.phone" class="mb-4">
            <a :href="`tel:${competition.info.contact.phone}`" class="text-lg" style="color: var(--color-cyan-custom);">
              {{ competition.info.contact.phone }}
            </a>
          </div>
          <div v-if="competition.info.contact?.social" class="flex justify-center gap-4 mt-8">
            <a v-for="(url, platform) in competition.info.contact.social" :key="platform" :href="url || '#'"
              target="_blank" rel="noopener noreferrer"
              class="social-link p-3 rounded-full transition-opacity hover:opacity-80"
              style="background-color: var(--color-cyan-custom); color: var(--color-cyan-text-custom);">
              <Icon :name="`mdi:${platform}`" class="w-6 h-6" />
            </a>
          </div>
        </div>
      </div>
    </section>
  </div>

  <!-- Loading state -->
  <div v-else class="min-h-screen flex items-center justify-center">
    <BaseSpinner size="lg" />
  </div>
</template>

<script setup lang="ts">
// Import types
import type { CompetitionTimelineItem } from '~/types/competitionTypes'

// Composables
const { getCompetition, getPrizesByType, getSponsorsByTier, getVisibleSections, isRegistrationOpen } = useCompetition()

// Route params
const route = useRoute()
const competitionId = route.params.id as string

// Fetch competition data
const { data: competition, error } = await useLazyAsyncData(
  `competition-${competitionId}`,
  () => getCompetition(competitionId)
)

// Handle errors
if (error.value || !competition.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Competition not found'
  })
}

// Computed properties
const prizesByType = computed(() => {
  if (!competition.value) return { main: [], special: [], participation: [] }
  return getPrizesByType(competition.value)
})

const sponsorsByTier = computed(() => {
  if (!competition.value) return {}
  return getSponsorsByTier(competition.value)
})

const visibleSections = computed(() => {
  if (!competition.value) return []
  return getVisibleSections(competition.value)
})

// Timeline items adapted for BaseTimeline component
const timelineItems = computed(() => {
  if (!competition.value) return []
  return competition.value.info.timeline.map((item: CompetitionTimelineItem) => ({
    ...item,
    variant: 'default' as const // BaseTimeline uses different variant types
  }))
})

// SEO Meta
useSeoMeta({
  title: () => competition.value?.info.meta?.title || competition.value?.title,
  description: () => competition.value?.info.meta?.description || competition.value?.description,
  ogTitle: () => competition.value?.info.meta?.title || competition.value?.title,
  ogDescription: () => competition.value?.info.meta?.description || competition.value?.description,
  ogImage: () => competition.value?.info.meta?.og_image || competition.value?.hero_image,
  twitterCard: 'summary_large_image',
  keywords: () => competition.value?.info.meta?.keywords?.join(', ')
})
</script>

<style scoped>
/* Custom styles for competition detail page */

/* Apply button with brackets */
.apply-brackets {
  position: relative;
  padding: 8px 16px;
}

.apply-brackets::before,
.apply-brackets::after {
  content: '';
  position: absolute;
  width: 12px;
  height: 12px;
  border-style: solid;
  border-color: var(--color-cyan-custom);
}

.apply-brackets::before {
  top: 0;
  left: 0;
  border-width: 2px 0 0 2px;
}

.apply-brackets::after {
  bottom: 0;
  right: 0;
  border-width: 0 2px 2px 0;
}

/* Partner logo pyramid */
.partner-logo-pyramid {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.partner-logo-pyramid>div {
  display: flex;
  justify-content: center;
  gap: 8px;
}

.partner-logo {
  width: 48px;
  height: 48px;
  object-fit: contain;
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .hero-section h1 {
    font-size: 3rem;
  }

  .stats-section .grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .partners-section .grid {
    grid-template-columns: repeat(1, 1fr);
  }
}

/* Theme-specific adjustments */
[data-theme="dark"] .hero-section {
  background-color: var(--color-bg-inverse);
}

[data-theme="green-hacker"] .apply-brackets::before,
[data-theme="green-hacker"] .apply-brackets::after {
  border-color: var(--color-hacker-green-primary);
  box-shadow: 0 0 10px rgba(0, 255, 0, 0.3);
}

[data-theme="green-hacker"] .partner-logo {
  filter: brightness(0) saturate(100%) invert(100%) sepia(100%) saturate(10000%) hue-rotate(60deg);
}
</style>