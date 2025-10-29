<template>
    <div class="dashboard-container">
        <!-- Dashboard Header -->
        <div class="dashboard-header">
            <div class="header-content">
                <h1 class="dashboard-title">{{ $t('dashboard.title') }}</h1>
                <p class="dashboard-subtitle">{{ $t('dashboard.subtitle') }}</p>
            </div>
            <div class="header-actions">
                <BaseButton variant="primary" size="md" @click="refreshDashboard">
                    <Icon name="mdi:refresh" class="mr-2" />
                    {{ $t('dashboard.actions.refresh') }}
                </BaseButton>
            </div>
        </div>

        <!-- Dashboard Stats -->
        <div class="stats-grid">
            <DashboardStatCard :title="$t('dashboard.stats.users.title')" :value="stats.users"
                :change="stats.usersChange" :icon="'mdi:account-group'" :color="'primary'" />
            <DashboardStatCard :title="$t('dashboard.stats.news.title')" :value="stats.news" :change="stats.newsChange"
                :icon="'mdi:newspaper'" :color="'info'" />
            <DashboardStatCard :title="$t('dashboard.stats.competitions.title')" :value="stats.competitions"
                :change="stats.competitionsChange" :icon="'mdi:trophy'" :color="'warning'" />
            <DashboardStatCard :title="$t('dashboard.stats.pages.title')" :value="stats.pages"
                :change="stats.pagesChange" :icon="'mdi:file-document'" :color="'success'" />
        </div>

        <!-- Dashboard Content -->
        <div class="dashboard-content">
            <!-- Quick Actions -->
            <div class="quick-actions-section">
                <h2 class="section-title">{{ $t('dashboard.quickActions.title') }}</h2>
                <div class="quick-actions-grid">
                    <QuickActionCard :title="$t('dashboard.quickActions.addUser.title')"
                        :description="$t('dashboard.quickActions.addUser.description')" :icon="'mdi:account-plus'"
                        :color="'primary'" @click="navigateToUserManagement" />
                    <QuickActionCard :title="$t('dashboard.quickActions.addNews.title')"
                        :description="$t('dashboard.quickActions.addNews.description')" :icon="'mdi:newspaper-plus'"
                        :color="'info'" @click="navigateToNewsManagement" />
                    <QuickActionCard :title="$t('dashboard.quickActions.addCompetition.title')"
                        :description="$t('dashboard.quickActions.addCompetition.description')" :icon="'mdi:trophy-plus'"
                        :color="'warning'" @click="navigateToCompetitionManagement" />
                    <QuickActionCard :title="$t('dashboard.quickActions.addEvent.title')"
                        :description="$t('dashboard.quickActions.addEvent.description')" :icon="'mdi:calendar-plus'"
                        :color="'secondary'" @click="navigateToEventManagement" />
                    <QuickActionCard :title="$t('dashboard.quickActions.addStartup.title')"
                        :description="$t('dashboard.quickActions.addStartup.description')"
                        :icon="'mdi:rocket-launch-plus'" :color="'success'" @click="navigateToStartupManagement" />
                    <QuickActionCard :title="$t('dashboard.quickActions.addAcademy.title')"
                        :description="$t('dashboard.quickActions.addAcademy.description')" :icon="'mdi:school-plus'"
                        :color="'info'" @click="navigateToAcademyManagement" />
                    <QuickActionCard :title="$t('dashboard.quickActions.addWebsite.title')"
                        :description="$t('dashboard.quickActions.addWebsite.description')" :icon="'mdi:web-plus'"
                        :color="'secondary'" @click="navigateToWebsiteManagement" />
                </div>
            </div>

            <!-- Management Sections -->
            <div class="management-sections">
                <!-- User Management -->
                <div class="management-section">
                    <div class="section-header">
                        <h2 class="section-title">{{ $t('dashboard.userManagement.title') }}</h2>
                        <BaseButton variant="outline" size="sm" @click="navigateToUserManagement">
                            {{ $t('dashboard.userManagement.viewAll') }}
                        </BaseButton>
                    </div>
                    <UserManagementWidget />
                </div>

                <!-- News Management -->
                <div class="management-section">
                    <div class="section-header">
                        <h2 class="section-title">{{ $t('dashboard.newsManagement.title') }}</h2>
                        <BaseButton variant="outline" size="sm" @click="navigateToNewsManagement">
                            {{ $t('dashboard.newsManagement.viewAll') }}
                        </BaseButton>
                    </div>
                    <NewsManagementWidget />
                </div>

                <!-- Competition Management -->
                <div class="management-section">
                    <div class="section-header">
                        <h2 class="section-title">{{ $t('dashboard.competitionManagement.title') }}</h2>
                        <BaseButton variant="outline" size="sm" @click="navigateToCompetitionManagement">
                            {{ $t('dashboard.competitionManagement.viewAll') }}
                        </BaseButton>
                    </div>
                    <CompetitionManagementWidget />
                </div>

                <!-- Event Management -->
                <div class="management-section">
                    <div class="section-header">
                        <h2 class="section-title">{{ $t('dashboard.eventManagement.title') }}</h2>
                        <BaseButton variant="outline" size="sm" @click="navigateToEventManagement">
                            {{ $t('dashboard.eventManagement.viewAll') }}
                        </BaseButton>
                    </div>
                    <EventManagementWidget />
                </div>

                <!-- Academy Management -->
                <div class="management-section">
                    <div class="section-header">
                        <h2 class="section-title">{{ $t('dashboard.academyManagement.title') }}</h2>
                        <BaseButton variant="outline" size="sm" @click="navigateToAcademyManagement">
                            {{ $t('dashboard.academyManagement.viewAll') }}
                        </BaseButton>
                    </div>
                    <AcademyManagementWidget />
                </div>

                <!-- Website Management -->
                <div class="management-section">
                    <div class="section-header">
                        <h2 class="section-title">{{ $t('dashboard.websiteManagement.title') }}</h2>
                        <BaseButton variant="outline" size="sm" @click="navigateToWebsiteManagement">
                            {{ $t('dashboard.websiteManagement.viewAll') }}
                        </BaseButton>
                    </div>
                    <WebsiteManagementWidget />
                </div>

                <!-- Startup Management -->
                <div class="management-section">
                    <div class="section-header">
                        <h2 class="section-title">{{ $t('dashboard.startupManagement.title') }}</h2>
                        <BaseButton variant="outline" size="sm" @click="navigateToStartupManagement">
                            {{ $t('dashboard.startupManagement.viewAll') }}
                        </BaseButton>
                    </div>
                    <StartupManagementWidget />
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useNewsApi, useEventsApi, useStartupsApi, useAdminUserApi } from '~/composables/useApi'
import { useI18n } from 'vue-i18n'
import { PERMISSIONS } from '~/types/apiTypes'

// Use auth middleware to protect this page
definePageMeta({
    middleware: ['auth'],
    auth: {
        requireAdmin: true,
        requirePermissions: [
            PERMISSIONS.NEWS,
            PERMISSIONS.EVENTS,
            PERMISSIONS.STARTUPS,
            PERMISSIONS.COMPETITIONS,
            PERMISSIONS.ACADEMY,
            PERMISSIONS.STARTUP,
            PERMISSIONS.WEBSITE,
            PERMISSIONS.USERS
        ],
        requireAnyPermission: true
    }
})

// Types
interface DashboardStats {
    users: number
    usersChange: number
    news: number
    newsChange: number
    competitions: number
    competitionsChange: number
    pages: number
    pagesChange: number
}

// Composables
const router = useRouter()
const { getPublicNews } = useNewsApi()
const { getPublicEvents } = useEventsApi()
const { getPublicStartups } = useStartupsApi()
const { getUsers } = useAdminUserApi()
const toast = useMyToast()
const { t } = useI18n()

// Reactive data
const stats = ref<DashboardStats>({
    users: 0,
    usersChange: 0,
    news: 0,
    newsChange: 0,
    competitions: 0,
    competitionsChange: 0,
    pages: 0,
    pagesChange: 0
})

const loading = ref(false)

// Methods
const refreshDashboard = async () => {
    try {
        loading.value = true
        await loadDashboardStats()
    } catch (error) {
        console.error('Error refreshing dashboard:', error)
    } finally {
        loading.value = false
    }
}

const loadDashboardStats = async () => {
    try {
        // Load news count
        const newsResponse = await getPublicNews({ page: 1, page_size: 1 })
        const newsCount = newsResponse.data?.total || 0

        // Load events count (including competitions)
        const eventsResponse = await getPublicEvents({ page: 1, page_size: 1 })
        const eventsCount = eventsResponse.data?.total || 0

        // Load competitions count (events with category 'competition')
        const competitionsResponse = await getPublicEvents({
            page: 1,
            page_size: 1,
            category: 'competition'
        })
        const competitionsCount = competitionsResponse.data?.total || 0

        // Load startups count
        const startupsResponse = await getPublicStartups({ page: 1, page_size: 1 })
        const startupsCount = startupsResponse.data?.total || 0

        // Load user count
        const usersResponse = await getUsers({ page: 1, page_size: 1 })
        const usersCount = usersResponse.data?.total || 0

        // Calculate changes (mock data for now since we don't have historical data)
        const mockChanges = {
            users: 12.5,
            news: 8.3,
            competitions: -2.1,
            pages: 5.7
        }

        stats.value = {
            users: usersCount,
            usersChange: mockChanges.users,
            news: newsCount,
            newsChange: mockChanges.news,
            competitions: competitionsCount,
            competitionsChange: mockChanges.competitions,
            pages: eventsCount + startupsCount, // Using events + startups as pages
            pagesChange: mockChanges.pages
        }
    } catch {
        toast.add({ variant: 'error', message: t('dashboard.errors.loadStatsFailed') })
        // Set fallback data
        stats.value = {
            users: 0,
            usersChange: 0,
            news: 0,
            newsChange: 0,
            competitions: 0,
            competitionsChange: 0,
            pages: 0,
            pagesChange: 0
        }
    }
}

const navigateToUserManagement = () => {
    router.push('/dashboard/users')
}

const navigateToNewsManagement = () => {
    router.push('/dashboard/news')
}

const navigateToCompetitionManagement = () => {
    router.push('/dashboard/competitions')
}

const navigateToEventManagement = () => {
    router.push('/dashboard/events')
}

const navigateToStartupManagement = () => {
    router.push('/dashboard/startup')
}

const navigateToAcademyManagement = () => {
    router.push('/dashboard/academy')
}

const navigateToWebsiteManagement = () => {
    router.push('/dashboard/website')
}

// Lifecycle
onMounted(() => {
    loadDashboardStats()
})
</script>

<style scoped>
.dashboard-container {
    min-height: 100vh;
    background-color: var(--color-bg-secondary);
    padding: 2rem;
}

.dashboard-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 2rem;
    padding: 2rem;
    background-color: var(--color-bg-primary);
    border-radius: 12px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.header-content {
    flex: 1;
}

.dashboard-title {
    font-size: 2.5rem;
    font-weight: 700;
    color: var(--color-text-primary);
    margin-bottom: 0.5rem;
}

.dashboard-subtitle {
    font-size: 1.1rem;
    color: var(--color-text-secondary);
    margin: 0;
}

.header-actions {
    display: flex;
    gap: 1rem;
}

.stats-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 1.5rem;
    margin-bottom: 2rem;
}

.dashboard-content {
    display: flex;
    flex-direction: column;
    gap: 2rem;
}

.quick-actions-section {
    background-color: var(--color-bg-primary);
    border-radius: 12px;
    padding: 2rem;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.section-title {
    font-size: 1.5rem;
    font-weight: 600;
    color: var(--color-text-primary);
    margin-bottom: 1.5rem;
}

.quick-actions-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 1rem;
}

.management-sections {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
    gap: 1.5rem;
}

.management-section {
    background-color: var(--color-bg-primary);
    border-radius: 12px;
    padding: 1.5rem;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.section-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1rem;
}

.section-header .section-title {
    margin-bottom: 0;
    font-size: 1.25rem;
}

/* Responsive Design */
@media (max-width: 1200px) {
    .stats-grid {
        grid-template-columns: repeat(2, 1fr);
    }

    .management-sections {
        grid-template-columns: repeat(2, 1fr);
    }
}

@media (max-width: 768px) {
    .dashboard-container {
        padding: 1rem;
    }

    .dashboard-header {
        flex-direction: column;
        gap: 1rem;
        padding: 1.5rem;
    }

    .dashboard-title {
        font-size: 2rem;
    }

    .stats-grid {
        grid-template-columns: 1fr;
        gap: 1rem;
    }

    .quick-actions-grid {
        grid-template-columns: 1fr;
        gap: 0.75rem;
    }

    .management-sections {
        grid-template-columns: 1fr;
        gap: 1rem;
    }

    .section-header {
        flex-direction: column;
        gap: 0.75rem;
        align-items: flex-start;
    }
}

@media (max-width: 480px) {
    .dashboard-container {
        padding: 0.5rem;
    }

    .dashboard-header {
        padding: 1rem;
    }

    .dashboard-title {
        font-size: 1.75rem;
    }

    .quick-actions-section,
    .management-section {
        padding: 1rem;
    }

    .section-title {
        font-size: 1.25rem;
    }
}
</style>