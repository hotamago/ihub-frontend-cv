<template>
  <div class="event-detail">
    <!-- Hero Section -->
    <section class="event-detail__hero">
      <div class="container">
        <div class="event-detail__hero-content">
          <h1 class="event-detail__hero-title">{{ $t('eventDetail.hero.title') }}</h1>
          <p class="event-detail__hero-subtitle">
            {{ $t('eventDetail.hero.subtitle') }}
          </p>
        </div>

        <!-- Hero Image -->
        <div class="event-detail__hero-image">
          <div class="event-detail__hero-bg">
            <div class="event-detail__hero-overlay"></div>
            <div class="event-detail__hero-text">
              <div class="event-detail__hero-glow">{{ $t('eventDetail.hero.glowText') }}</div>
              <div class="event-detail__hero-description">{{ $t('eventDetail.hero.description') }}</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Main Content -->
    <div class="container">
      <div class="event-detail__grid">
        <!-- Left Column -->
        <div class="event-detail__main">
          <!-- About Section -->
          <section class="event-detail__section">
            <h2 class="event-detail__section-title">{{ $t('eventDetail.about.title') }}</h2>
            <p class="event-detail__section-text">
              {{ $t('eventDetail.about.description') }}
            </p>
          </section>

          <!-- Organizer Section -->
          <section class="event-detail__section">
            <div class="event-detail__organizer">
              <h2 class="event-detail__section-title">{{ $t('eventDetail.organizer.title') }}</h2>
              <div class="event-detail__organizer-info">
                <div class="event-detail__organizer-logo">
                  <span class="event-detail__organizer-letter">H</span>
                </div>
                <span class="event-detail__organizer-name">{{ $t('eventDetail.organizer.name') }}</span>
              </div>
            </div>
          </section>

          <!-- Partners Section -->
          <section class="event-detail__section">
            <h2 class="event-detail__section-title">{{ $t('eventDetail.partners.title') }}</h2>
            <div class="event-detail__partners">
              <div v-for="(partner, index) in partners" :key="index" class="event-detail__partner">
                <span class="event-detail__partner-letter">{{ partner.letter }}</span>
              </div>
            </div>
          </section>

          <!-- Timeline Section -->
          <section class="event-detail__section">
            <BaseTimeline :title="$t('eventDetail.timeline.title')" :items="timelineItems" variant="vertical"
              size="lg" />
          </section>

          <!-- Speakers Section -->
          <section class="event-detail__section">
            <h2 class="event-detail__section-title">{{ $t('eventDetail.speakers.title') }}</h2>

            <!-- Speaker Grid -->
            <div class="event-detail__speakers-grid">
              <div v-for="(speaker, index) in speakers" :key="index" class="event-detail__speaker-placeholder">
                <span class="event-detail__speaker-placeholder-text">{{ $t('eventDetail.speakers.placeholder', {
                  number:
                    index + 1
                }) }}</span>
              </div>
            </div>

            <!-- Featured Speaker -->
            <BaseCard variant="elevated" class="event-detail__featured-speaker">
              <div class="event-detail__featured-content">
                <div class="event-detail__featured-image">
                  <span class="event-detail__featured-placeholder">{{ $t('eventDetail.speakers.photoPlaceholder')
                  }}</span>
                </div>
                <div class="event-detail__featured-info">
                  <h3 class="event-detail__featured-name">{{ $t('eventDetail.speakers.featured.name') }}</h3>
                  <p class="event-detail__featured-role">{{ $t('eventDetail.speakers.featured.role') }}</p>
                  <ul class="event-detail__featured-achievements">
                    <li v-for="(achievement, index) in featuredSpeakerAchievements" :key="index">
                      {{ achievement }}
                    </li>
                  </ul>
                  <div class="event-detail__featured-social">
                    <a href="#" class="event-detail__social-link">
                      <Icon name="mdi:facebook" class="event-detail__social-icon" />
                    </a>
                    <a href="#" class="event-detail__social-link">
                      <Icon name="mdi:linkedin" class="event-detail__social-icon" />
                    </a>
                    <a href="#" class="event-detail__social-link">
                      <Icon name="mdi:web" class="event-detail__social-icon" />
                    </a>
                  </div>
                </div>
              </div>
            </BaseCard>
          </section>
        </div>

        <!-- Right Column - Sidebar -->
        <div class="event-detail__sidebar">
          <div class="event-detail__sidebar-sticky">
            <!-- Event Card -->
            <BaseCard variant="elevated" class="event-detail__event-card">
              <!-- Hero Image -->
              <div class="event-detail__card-hero">
                <div class="event-detail__card-overlay"></div>
                <div class="event-detail__card-text">
                  <div class="event-detail__card-glow">{{ $t('eventDetail.hero.glowText') }}</div>
                </div>
              </div>

              <!-- Countdown Timer -->
              <div class="event-detail__countdown">
                <div class="event-detail__countdown-grid">
                  <div class="event-detail__countdown-item">
                    <div class="event-detail__countdown-number">{{ countdown.days }}</div>
                    <div class="event-detail__countdown-label">{{ $t('eventDetail.countdown.days') }}</div>
                  </div>
                  <div class="event-detail__countdown-item">
                    <div class="event-detail__countdown-number">{{ countdown.hours }}</div>
                    <div class="event-detail__countdown-label">{{ $t('eventDetail.countdown.hours') }}</div>
                  </div>
                  <div class="event-detail__countdown-item">
                    <div class="event-detail__countdown-number">{{ countdown.minutes }}</div>
                    <div class="event-detail__countdown-label">{{ $t('eventDetail.countdown.minutes') }}</div>
                  </div>
                </div>

                <!-- Action Buttons -->
                <BaseButton variant="primary" size="lg" :label="$t('eventDetail.actions.signUp')" full-width
                  class="event-detail__action-btn" />
                <BaseButton variant="outline" size="lg" :label="$t('eventDetail.actions.share')" full-width
                  class="event-detail__action-btn" />

                <!-- General Information -->
                <div class="event-detail__info">
                  <h3 class="event-detail__info-title">{{ $t('eventDetail.info.title') }}</h3>
                  <div class="event-detail__info-list">
                    <div class="event-detail__info-item">
                      <Icon name="mdi:calendar" class="event-detail__info-icon" />
                      <span>{{ $t('eventDetail.info.date') }}</span>
                    </div>
                    <div class="event-detail__info-item">
                      <Icon name="mdi:map-marker" class="event-detail__info-icon" />
                      <span>{{ $t('eventDetail.info.location') }}</span>
                    </div>
                  </div>
                </div>
              </div>
            </BaseCard>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { useI18nHelpers } from '~/composables/useI18nHelpers'

const { t } = useI18nHelpers()

// Route params
const route = useRoute()
// TODO: Use eventId when API integration is implemented
const _eventId = route.params.id

// Event data (in real app, this would come from API)
const eventDate = new Date('2024-04-13T13:00:00')

// Countdown timer
const countdown = ref({
  days: '03',
  hours: '03',
  minutes: '05'
})

// Partners data
const partners = ref([
  { letter: 'HC' },
  { letter: 'HC' },
  { letter: 'HC' },
  { letter: 'HC' },
  { letter: 'HC' }
])

// Timeline items
const timelineItems = ref([
  {
    time: '13:00 - 13:35',
    date: '13/04/2024',
    title: t('eventDetail.timeline.opening.title'),
    description: t('eventDetail.timeline.opening.description')
  },
  {
    time: '13:35 - 15:00',
    date: '13/04/2024',
    title: t('eventDetail.timeline.networkLaunch.title'),
    description: t('eventDetail.timeline.networkLaunch.description')
  },
  {
    time: '15:00 - 16:15',
    date: '13/04/2024',
    title: t('eventDetail.timeline.workshopStartup.title'),
    description: t('eventDetail.timeline.workshopStartup.description')
  },
  {
    time: '16:15 - 17:10',
    date: '13/04/2024',
    title: t('eventDetail.timeline.workshopAI.title'),
    description: t('eventDetail.timeline.workshopAI.description')
  },
  {
    time: '17:10 - 17:40',
    date: '13/04/2024',
    title: t('eventDetail.timeline.closing.title'),
    description: t('eventDetail.timeline.closing.description')
  }
])

// Speakers data
const speakers = ref(Array.from({ length: 4 }, (_, i) => ({ id: i + 1 })))

// Featured speaker achievements
const featuredSpeakerAchievements = ref([
  t('eventDetail.speakers.featured.achievement1'),
  t('eventDetail.speakers.featured.achievement2'),
  t('eventDetail.speakers.featured.achievement3')
])

// Update countdown timer
const updateCountdown = () => {
  const now = new Date().getTime()
  const distance = eventDate.getTime() - now

  const days = Math.floor(distance / (1000 * 60 * 60 * 24))
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60))

  countdown.value = {
    days: days.toString().padStart(2, '0'),
    hours: hours.toString().padStart(2, '0'),
    minutes: minutes.toString().padStart(2, '0')
  }
}

// Set up countdown timer
onMounted(() => {
  updateCountdown()
  const timer = setInterval(updateCountdown, 60000) // Update every minute

  onUnmounted(() => {
    clearInterval(timer)
  })
})

// SEO
useSeoMeta({
  title: t('eventDetail.meta.title'),
  description: t('eventDetail.meta.description'),
  ogTitle: t('eventDetail.meta.title'),
  ogDescription: t('eventDetail.meta.description')
})
</script>

<style scoped>
/* =============================================
   EVENT DETAIL PAGE STYLES
   ============================================= */

.event-detail {
  background-color: var(--color-bg-secondary);
  min-height: 100vh;
}

.container {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 var(--spacing-lg);
}

/* Hero Section */
.event-detail__hero {
  background-color: var(--color-bg-primary);
  padding: var(--spacing-4xl) 0;
}

.event-detail__hero-content {
  text-align: center;
  margin-bottom: var(--spacing-3xl);
}

.event-detail__hero-title {
  font-size: var(--font-size-5xl);
  font-weight: var(--font-weight-bold);
  color: var(--color-cyan-text);
  margin-bottom: var(--spacing-lg);
}

.event-detail__hero-subtitle {
  font-size: var(--font-size-xl);
  color: var(--color-text-secondary);
  max-width: 768px;
  margin: 0 auto;
  line-height: var(--line-height-relaxed);
}

.event-detail__hero-image {
  position: relative;
  max-width: 1024px;
  margin: 0 auto;
}

.event-detail__hero-bg {
  position: relative;
  background: linear-gradient(135deg, var(--color-cyan-custom) 0%, #8b5cf6 100%);
  border-radius: var(--border-radius-2xl);
  overflow: hidden;
  height: 384px;
}

.event-detail__hero-overlay {
  position: absolute;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.2);
}

.event-detail__hero-text {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
}

.event-detail__hero-glow {
  font-size: var(--font-size-6xl);
  font-weight: var(--font-weight-bold);
  color: var(--color-white);
  text-shadow: 0 0 20px rgba(139, 92, 246, 0.8);
  margin-bottom: var(--spacing-lg);
}

.event-detail__hero-description {
  color: var(--color-white);
  font-size: var(--font-size-lg);
}

/* Main Grid */
.event-detail__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--spacing-3xl);
  padding: var(--spacing-3xl) 0;
}

@media (min-width: 1024px) {
  .event-detail__grid {
    grid-template-columns: 2fr 1fr;
  }
}

/* Main Content */
.event-detail__main {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-3xl);
}

.event-detail__section {
  background-color: var(--color-bg-primary);
  border-radius: var(--border-radius-lg);
  padding: var(--spacing-2xl);
  box-shadow: var(--shadow-sm);
}

.event-detail__section-title {
  font-size: var(--font-size-3xl);
  font-weight: var(--font-weight-bold);
  color: var(--color-text-primary);
  margin-bottom: var(--spacing-xl);
}

.event-detail__section-text {
  color: var(--color-text-secondary);
  line-height: var(--line-height-relaxed);
}

/* Organizer Section */
.event-detail__organizer {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.event-detail__organizer-info {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
}

.event-detail__organizer-logo {
  width: 32px;
  height: 32px;
  background-color: var(--color-cyan-custom);
  border-radius: var(--border-radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
}

.event-detail__organizer-letter {
  color: var(--color-white);
  font-weight: var(--font-weight-bold);
  font-size: var(--font-size-sm);
}

.event-detail__organizer-name {
  font-size: var(--font-size-lg);
  font-weight: var(--font-weight-semibold);
  color: var(--color-text-primary);
}

/* Partners Section */
.event-detail__partners {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-xl);
}

.event-detail__partner {
  width: 96px;
  height: 96px;
  background-color: #ef4444;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.event-detail__partner-letter {
  color: var(--color-white);
  font-weight: var(--font-weight-bold);
  font-size: var(--font-size-sm);
}

/* Speakers Section */
.event-detail__speakers-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--spacing-lg);
  margin-bottom: var(--spacing-2xl);
}

@media (min-width: 768px) {
  .event-detail__speakers-grid {
    grid-template-columns: repeat(4, 1fr);
  }
}

.event-detail__speaker-placeholder {
  background-color: var(--color-bg-tertiary);
  border-radius: var(--border-radius-lg);
  height: 128px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.event-detail__speaker-placeholder-text {
  color: var(--color-text-tertiary);
}

/* Featured Speaker */
.event-detail__featured-speaker {
  margin-top: var(--spacing-2xl);
}

.event-detail__featured-content {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xl);
}

@media (min-width: 768px) {
  .event-detail__featured-content {
    flex-direction: row;
  }
}

.event-detail__featured-image {
  width: 128px;
  height: 128px;
  background-color: var(--color-bg-tertiary);
  border-radius: var(--border-radius-lg);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.event-detail__featured-placeholder {
  color: var(--color-text-tertiary);
}

.event-detail__featured-info {
  flex: 1;
}

.event-detail__featured-name {
  font-size: var(--font-size-2xl);
  font-weight: var(--font-weight-bold);
  color: var(--color-text-primary);
  margin-bottom: var(--spacing-sm);
}

.event-detail__featured-role {
  font-size: var(--font-size-lg);
  color: var(--color-cyan-text);
  margin-bottom: var(--spacing-lg);
}

.event-detail__featured-achievements {
  color: var(--color-text-secondary);
  line-height: var(--line-height-normal);
  margin-bottom: var(--spacing-lg);
  padding-left: var(--spacing-lg);
}

.event-detail__featured-achievements li {
  margin-bottom: var(--spacing-sm);
}

.event-detail__featured-social {
  display: flex;
  gap: var(--spacing-lg);
}

.event-detail__social-link {
  color: var(--color-text-tertiary);
  transition: color var(--transition-fast);
}

.event-detail__social-link:hover {
  color: var(--color-cyan-custom);
}

.event-detail__social-icon {
  width: 24px;
  height: 24px;
}

/* Sidebar */
.event-detail__sidebar-sticky {
  position: sticky;
  top: var(--spacing-lg);
}

.event-detail__event-card {
  overflow: hidden;
}

.event-detail__card-hero {
  position: relative;
  height: 192px;
  background: linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%);
}

.event-detail__card-overlay {
  position: absolute;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.2);
}

.event-detail__card-text {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
}

.event-detail__card-glow {
  font-size: var(--font-size-2xl);
  font-weight: var(--font-weight-bold);
  color: var(--color-white);
  text-shadow: 0 0 20px rgba(139, 92, 246, 0.8);
}

.event-detail__countdown {
  padding: var(--spacing-xl);
}

.event-detail__countdown-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--spacing-lg);
  margin-bottom: var(--spacing-xl);
}

.event-detail__countdown-item {
  text-align: center;
}

.event-detail__countdown-number {
  font-size: var(--font-size-2xl);
  font-weight: var(--font-weight-bold);
  color: var(--color-cyan-text);
}

.event-detail__countdown-label {
  font-size: var(--font-size-sm);
  color: var(--color-text-tertiary);
}

.event-detail__action-btn {
  margin-bottom: var(--spacing-md);
}

.event-detail__info {
  margin-top: var(--spacing-xl);
  padding-top: var(--spacing-xl);
  border-top: 1px solid var(--color-border-primary);
}

.event-detail__info-title {
  font-size: var(--font-size-lg);
  font-weight: var(--font-weight-semibold);
  color: var(--color-text-primary);
  margin-bottom: var(--spacing-lg);
}

.event-detail__info-list {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}

.event-detail__info-item {
  display: flex;
  align-items: center;
  color: var(--color-text-secondary);
}

.event-detail__info-icon {
  width: 20px;
  height: 20px;
  margin-right: var(--spacing-md);
  color: var(--color-text-tertiary);
}

/* Responsive Design */
@media (max-width: 768px) {
  .event-detail__hero {
    padding: var(--spacing-2xl) 0;
  }

  .event-detail__hero-title {
    font-size: var(--font-size-4xl);
  }

  .event-detail__hero-subtitle {
    font-size: var(--font-size-lg);
  }

  .event-detail__hero-bg {
    height: 256px;
  }

  .event-detail__hero-glow {
    font-size: var(--font-size-4xl);
  }

  .event-detail__section {
    padding: var(--spacing-xl);
  }

  .event-detail__organizer {
    flex-direction: column;
    align-items: flex-start;
    gap: var(--spacing-lg);
  }

  .event-detail__partners {
    justify-content: center;
  }

  .event-detail__featured-content {
    text-align: center;
  }

  .event-detail__featured-social {
    justify-content: center;
  }
}

/* Dark theme adjustments */
:root[data-theme="dark"] {
  .event-detail__hero-bg {
    background: linear-gradient(135deg, var(--color-cyan-custom) 0%, #7c3aed 100%);
  }

  .event-detail__card-hero {
    background: linear-gradient(135deg, #7c3aed 0%, #db2777 100%);
  }
}

/* Green hacker theme adjustments */
:root[data-theme="green-hacker"] {
  .event-detail__hero-bg {
    background: linear-gradient(135deg, var(--color-hacker-green-primary) 0%, var(--color-hacker-green-secondary) 100%);
  }

  .event-detail__card-hero {
    background: linear-gradient(135deg, var(--color-hacker-green-primary) 0%, var(--color-hacker-green-secondary) 100%);
  }

  .event-detail__hero-glow,
  .event-detail__card-glow {
    text-shadow: 0 0 20px var(--color-hacker-green-glow);
  }

  .event-detail__partner {
    background-color: var(--color-hacker-green-primary);
  }

  .event-detail__countdown-number {
    color: var(--color-hacker-green-primary);
    text-shadow: 0 0 5px var(--color-hacker-green-glow);
  }
}
</style>
