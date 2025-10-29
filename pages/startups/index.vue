<template>
  <div>
    <!-- Startups Section -->
    <section class="events-section px-8 py-8">
      <ListPorts :title="$t('startups.title')" :items="startups" :custom-filters="startupFilters"
        :show-upcoming-section="true" :show-during-section="true" :show-past-section="false" :grid-columns="3"
        :variant="'default'" :size="'md'" :show-sidebar="false" @item-click="viewStartup"
        @filter-change="handleStartupFilterChange" @search="handleStartupSearch" />
    </section>
  </div>
</template>

<script lang="ts" setup>
import { useStartupsApi } from '~/composables/useApi'
import type { StartupResponse } from '~/types/apiTypes'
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

interface StartupItem extends ListPortsItem {
  image: string
}

interface FilterChangeEvent {
  location?: string
  university?: string
  club?: string
  [key: string]: string | string[] | number | boolean | undefined
}

// Composables
const router = useRouter()
const { getPublicStartups } = useStartupsApi()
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
const startups = ref<StartupItem[]>([])

// Custom filters
const startupFilters = computed(() => {
  const locationOptions = generateOptionsFromItems(startups.value, 'location')
  const universityOptions = generateOptionsFromItems(startups.value, 'university')
  const clubOptions = generateOptionsFromItems(startups.value, 'club')

  return [
    createLocationFilter(locationOptions),
    createUniversityFilter(universityOptions),
    createClubFilter(clubOptions),
    createTimeFilter()
  ]
})

// Transform API response to component format
const transformStartupToItem = (startup: StartupResponse): ListPortsItem => {
  return {
    id: startup.id,
    title: startup.name || '',
    description: startup.description || '',
    image: startup.logo_url || '/images/lessons/thumbnail_default.svg',
    location: (startup.info?.location as string) || 'TBD',
    date: new Date(startup.date_created * 1000).toLocaleDateString(),
    university: (startup.info?.university as string) || undefined,
    club: (startup.info?.club as string) || undefined,
    status: 'upcoming' // Startups don't have time-based status, default to upcoming
  }
}

// Load startups data
const loadStartupsData = async () => {
  loading.value = true
  error.value = null

  try {
    const response = await getPublicStartups({ page: 1, page_size: 20 })
    if (response.data) {
      startups.value = response.data.startups.map(transformStartupToItem) as StartupItem[]
    }
  } catch (err) {
    console.error('Error loading startups data:', err)
    error.value = 'Failed to load startups data'
  } finally {
    loading.value = false
  }
}

// Event handlers
const viewStartup = (item: ListPortsItem) => {
  router.push(`/startups/${item.id}`)
}

const handleStartupFilterChange = (filters: FilterChangeEvent) => {
  console.log('Startup filters changed:', filters)
  // TODO: Implement filtering logic
}

const handleStartupSearch = (searchTerm: string) => {
  console.log('Startup search:', searchTerm)
  // TODO: Implement search logic
}

// Lifecycle
onMounted(() => {
  loadStartupsData()
})
</script>

<style scoped>
.events-section {
  background-color: var(--color-bg-secondary);
}
</style>