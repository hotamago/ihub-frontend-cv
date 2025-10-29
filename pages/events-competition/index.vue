<template>
  <div class="events-competition-page">
    <!-- Hero Section -->
    <section class="hero-section px-8 pt-12 pb-8">
      <h1 class="hero-title">
        {{ $t('eventsCompetition.hero.title') }}<br>
        <span class="hero-title-accent">{{ $t('eventsCompetition.hero.accent') }}</span>
      </h1>

      <!-- Hero Carousel -->
      <div class="hero-carousel mt-8">
        <BaseCarousel :items="heroItems" :autoplay="true" :autoplay-speed="4000" :show-arrows="true"
          :show-indicators="true" :show-progress="true" height="200px" class="hero-carousel__container">
          <template #slide="{ item, isActive }">
            <div class="hero-carousel__slide" :class="{ 'hero-carousel__slide--active': isActive }">
              <NuxtImg :src="item.image" :alt="item.title" class="hero-carousel__image" />
              <div class="hero-carousel__overlay">
                <h3 class="hero-carousel__title">{{ item.title }}</h3>
                <p class="hero-carousel__description">{{ item.description }}</p>
              </div>
            </div>
          </template>
        </BaseCarousel>
      </div>

      <!-- Hero Info -->
      <div class="mt-4 flex items-center justify-between">
        <div>
          <span class="text-xs text-gray-400">{{ $t('eventsCompetition.hero.location') }}</span>
          <span class="mx-2 text-xs text-gray-400">{{ $t('eventsCompetition.hero.date') }}</span>
        </div>
        <NuxtLink to="#" class="flex items-center text-lg font-bold">
          {{ $t('eventsCompetition.hero.challenge') }}
          <Icon name="heroicons:arrow-top-right-on-square" class="w-5 h-5 ml-1" />
        </NuxtLink>
      </div>
    </section>

    <!-- Competition Section -->
    <section class="competition-section px-8 py-8 bg-white">
      <ListPorts :title="$t('eventsCompetition.competition.title')" :items="competitions"
        :custom-filters="competitionFilters" :show-upcoming-section="true" :show-during-section="true"
        :show-past-section="false" :grid-columns="3" :variant="'default'" :size="'md'" :show-sidebar="false"
        @item-click="viewCompetition" @filter-change="handleCompetitionFilterChange"
        @search="handleCompetitionSearch" />
    </section>

    <!-- Events Section -->
    <section class="events-section px-8 py-8">
      <ListPorts :title="$t('eventsCompetition.events.title')" :items="events" :custom-filters="eventFilters"
        :show-upcoming-section="true" :show-during-section="true" :show-past-section="false" :grid-columns="3"
        :variant="'default'" :size="'md'" :show-sidebar="false" @item-click="viewEvent"
        @filter-change="handleEventFilterChange" @search="handleEventSearch" />
    </section>
  </div>
</template>

<script lang="ts" setup>
import { useEventsApi } from '~/composables/useApi'
import type { EventResponse } from '~/types/apiTypes'
import { useListPortsFilters } from '~/composables/useListPortsFilters'

// Types
interface ListPortsItem {
  id: string
  title: string
  description: string
  image?: string
  location: string
  date: string
  university?: string
  club?: string
  status: 'upcoming' | 'during' | 'past'
}

interface CompetitionItem extends ListPortsItem {
  image: string
}

interface EventItem extends ListPortsItem {
  image: string
}

interface FilterChangeEvent {
  location?: string
  university?: string
  club?: string
  [key: string]: string | string[] | number | boolean | undefined
}

interface HeroItem {
  id: string
  title: string
  description: string
  image: string
}

// FilterOption interface is now imported from useListPortsFilters

// Meta
definePageMeta({
  title: 'Events & Competitions',
  description: 'Discover upcoming events and competitions in the HUB ecosystem'
})

// Composables
const router = useRouter()
const { getPublicEvents } = useEventsApi()
const {
  createLocationFilter,
  createUniversityFilter,
  createClubFilter,
  createTimeFilter,
  generateOptionsFromItems
} = useListPortsFilters()

// Reactive data
const loading = ref(false)
const error = ref<string | null>(null)

// Hero carousel items
const heroItems = ref<HeroItem[]>([
  {
    id: 'hero-1',
    title: 'Hackathon 2024',
    description: 'Join the biggest hackathon of the year',
    image: '/images/backgrounds/pattern1.svg'
  },
  {
    id: 'hero-2',
    title: 'Startup Pitch Competition',
    description: 'Pitch your innovative ideas to investors',
    image: '/images/backgrounds/pattern1.svg'
  }
])

// Events and competitions data
const competitions = ref<CompetitionItem[]>([])
const events = ref<EventItem[]>([])

// Custom filters
const competitionFilters = computed(() => {
  const locationOptions = generateOptionsFromItems(competitions.value, 'location')
  const universityOptions = generateOptionsFromItems(competitions.value, 'university')
  const clubOptions = generateOptionsFromItems(competitions.value, 'club')

  return [
    createLocationFilter(locationOptions),
    createUniversityFilter(universityOptions),
    createClubFilter(clubOptions),
    createTimeFilter()
  ]
})

const eventFilters = computed(() => {
  const locationOptions = generateOptionsFromItems(events.value, 'location')
  const universityOptions = generateOptionsFromItems(events.value, 'university')
  const clubOptions = generateOptionsFromItems(events.value, 'club')

  return [
    createLocationFilter(locationOptions),
    createUniversityFilter(universityOptions),
    createClubFilter(clubOptions),
    createTimeFilter()
  ]
})

// Transform API response to component format
const transformEventToItem = (event: EventResponse): ListPortsItem => {
  const now = new Date()
  const startDate = event.start_date ? new Date(event.start_date) : null
  const endDate = event.end_date ? new Date(event.end_date) : null

  let status: 'upcoming' | 'during' | 'past' = 'upcoming'
  if (startDate && endDate) {
    if (now < startDate) {
      status = 'upcoming'
    } else if (now >= startDate && now <= endDate) {
      status = 'during'
    } else {
      status = 'past'
    }
  }

  return {
    id: event.id,
    title: event.title || '',
    description: event.description || '',
    image: event.hero_image || '/images/lessons/thumbnail_default.svg',
    location: event.info?.venue?.city || event.info?.venue?.name || 'TBD',
    date: startDate ? startDate.toLocaleDateString() : 'TBD',
    university: event.info?.organizer?.name || undefined,
    club: undefined, // Not available in EventInfo
    status
  }
}

// Load events and competitions data
const loadEventsData = async () => {
  loading.value = true
  error.value = null

  try {
    // Load competitions (events with category 'competition')
    const competitionsResponse = await getPublicEvents({
      page: 1,
      page_size: 20,
      category: 'competition'
    })

    if (competitionsResponse.data) {
      competitions.value = competitionsResponse.data.events.map(transformEventToItem) as CompetitionItem[]
    }

    // Load general events (non-competition events)
    const eventsResponse = await getPublicEvents({
      page: 1,
      page_size: 20,
      category: 'event'
    })

    if (eventsResponse.data) {
      events.value = eventsResponse.data.events.map(transformEventToItem) as EventItem[]
    }

    // If no specific categories found, load all events and separate them
    if (competitions.value.length === 0 && events.value.length === 0) {
      const allEventsResponse = await getPublicEvents({ page: 1, page_size: 40 })
      if (allEventsResponse.data) {
        const allEvents = allEventsResponse.data.events.map(transformEventToItem)

        // Separate competitions and events based on some criteria
        // For now, we'll use the first half as competitions and second half as events
        const midPoint = Math.floor(allEvents.length / 2)
        competitions.value = allEvents.slice(0, midPoint) as CompetitionItem[]
        events.value = allEvents.slice(midPoint) as EventItem[]
      }
    }

  } catch (err) {
    console.error('Error loading events data:', err)
    error.value = 'Failed to load events data'
  } finally {
    loading.value = false
  }
}

// Event handlers
const viewCompetition = (item: ListPortsItem) => {
  router.push(`/competition/${item.id}`)
}

const viewEvent = (item: ListPortsItem) => {
  router.push(`/event/${item.id}`)
}

const handleCompetitionFilterChange = (filters: FilterChangeEvent) => {
  console.log('Competition filters changed:', filters)
  // TODO: Implement filtering logic
}

const handleCompetitionSearch = (searchTerm: string) => {
  console.log('Competition search:', searchTerm)
  // TODO: Implement search logic
}

const handleEventFilterChange = (filters: FilterChangeEvent) => {
  console.log('Event filters changed:', filters)
  // TODO: Implement filtering logic
}

const handleEventSearch = (searchTerm: string) => {
  console.log('Event search:', searchTerm)
  // TODO: Implement search logic
}

// Lifecycle
onMounted(() => {
  loadEventsData()
})
</script>

<style scoped>
.events-competition-page {
  background-color: var(--color-bg-secondary);
  min-height: 100vh;
}

.hero-section {
  background-color: var(--color-bg-primary);
}

.hero-title {
  font-size: var(--font-size-5xl);
  font-weight: var(--font-weight-black);
  line-height: var(--line-height-tight);
  color: var(--color-text-primary);
}

.hero-title-accent {
  color: var(--color-cyan-custom);
}

.hero-carousel {
  margin-top: var(--spacing-xl);
}

.hero-carousel__container {
  border-radius: var(--border-radius-lg);
  overflow: hidden;
  box-shadow: var(--shadow-lg);
}

.hero-carousel__slide {
  position: relative;
  height: 100%;
  width: 100%;
}

.hero-carousel__image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.hero-carousel__overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: linear-gradient(transparent, rgba(0, 0, 0, 0.7));
  color: white;
  padding: var(--spacing-lg);
}

.hero-carousel__title {
  font-size: var(--font-size-xl);
  font-weight: var(--font-weight-bold);
  margin-bottom: var(--spacing-sm);
}

.hero-carousel__description {
  font-size: var(--font-size-sm);
  opacity: 0.9;
}

.competition-section {
  background-color: var(--color-bg-primary);
}

.events-section {
  background-color: var(--color-bg-secondary);
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .hero-title {
    font-size: var(--font-size-3xl);
  }

  .hero-carousel__overlay {
    padding: var(--spacing-md);
  }

  .hero-carousel__title {
    font-size: var(--font-size-lg);
  }
}
</style>