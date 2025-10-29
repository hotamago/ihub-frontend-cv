<template>
  <div class="news-page">
    <!-- Page Header -->
    <section class="news-page__header">
      <div class="container">
        <div class="news-page__header-content">
          <h1 class="news-page__title">{{ $t('news.pageTitle') }}</h1>
          <nav class="news-page__breadcrumb">
            <NuxtLink to="/" class="news-page__breadcrumb-link">{{ $t('news.breadcrumb.home') }}</NuxtLink>
            <span class="news-page__breadcrumb-separator">/</span>
            <span class="news-page__breadcrumb-current">{{ $t('news.breadcrumb.news') }}</span>
          </nav>
        </div>
      </div>
    </section>

    <!-- Featured Article and Sidebar -->
    <section class="news-page__featured">
      <div class="container">
        <div class="news-page__featured-grid">
          <!-- Featured Article -->
          <article v-if="featuredArticle" class="news-page__featured-article">
            <NewsCard :article="featuredArticle" variant="featured" :show-description="true"
              @click="navigateToArticle" />
          </article>
          <article v-else class="news-page__featured-article">
            <div class="flex items-center justify-center h-64 bg-gray-100 rounded-lg">
              <p class="text-gray-500">Loading featured article...</p>
            </div>
          </article>

          <!-- Sidebar Articles -->
          <aside class="news-page__sidebar">
            <div class="news-page__sidebar-articles">
              <NewsCard v-for="article in sidebarArticles" :key="article.id" :article="article" variant="sidebar"
                :show-image="false" @click="navigateToArticle" />
            </div>
          </aside>
        </div>
      </div>
    </section>

    <!-- News Sections -->
    <section class="news-page__sections">
      <div class="container">
        <!-- Startup Updates Section -->
        <div class="news-section">
          <div class="news-section__header">
            <h2 class="news-section__title">{{ $t('news.sections.startupUpdates.title') }}</h2>
          </div>
          <ListPort :articles="startupArticles" :title="$t('news.sections.startupUpdates.title')" :show-title="false"
            :show-search="true" :show-pagination="true" :show-sidebar="false" :page-size="9"
            :page-size-options="[9, 18, 27, 36]" @article-click="navigateToArticle" />
        </div>

        <!-- HUB Updates Section -->
        <div class="news-section">
          <div class="news-section__header">
            <h2 class="news-section__title">{{ $t('news.sections.hubUpdates.title') }}</h2>
          </div>
          <ListPort :articles="hubArticles" :title="$t('news.sections.hubUpdates.title')" :show-title="false"
            :show-search="true" :show-pagination="true" :show-sidebar="false" :page-size="9"
            :page-size-options="[9, 18, 27, 36]" @article-click="navigateToArticle" />
        </div>

        <!-- Expert Sharing Section -->
        <div class="news-section">
          <div class="news-section__header">
            <h2 class="news-section__title">{{ $t('news.sections.expertSharing.title') }}</h2>
          </div>
          <ListPort :articles="expertArticles" :title="$t('news.sections.expertSharing.title')" :show-title="false"
            :show-search="true" :show-pagination="true" :show-sidebar="false" :page-size="3"
            :page-size-options="[3, 6, 9]" @article-click="navigateToArticle" />
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { useI18nHelpers } from '~/composables/useI18nHelpers'
import NewsCard from '~/components/news/NewsCard.vue'
import ListPort from '~/components/news/ListPorts.vue'
import { useNewsApi, type NewsResponse } from '~/composables/useApi'

// Types
interface NewsArticle {
  id: string
  title: string
  description?: string
  image: string
  date: string
  readTime?: string
  likes: number
  views: number
  tags?: Array<{
    type: string
    label: string
  }>
  author?: string
}

// Composables
const { t } = useI18nHelpers()
const router = useRouter()
const { getPublicNews } = useNewsApi()

// SEO
useSeoMeta({
  title: t('news.meta.title'),
  description: t('news.meta.description'),
  ogTitle: t('news.meta.title'),
  ogDescription: t('news.meta.description')
})

// Reactive data
const loading = ref(false)
const error = ref<string | null>(null)

// News data
const featuredArticle = ref<NewsArticle | null>(null)
const sidebarArticles = ref<NewsArticle[]>([])
const startupArticles = ref<NewsArticle[]>([])
const hubArticles = ref<NewsArticle[]>([])
const expertArticles = ref<NewsArticle[]>([])

// Transform API response to component format
const transformNewsToArticle = (news: NewsResponse): NewsArticle => {
  return {
    id: news.id,
    title: news.title || '',
    description: news.content || '',
    image: news.thumbnail_url || '/images/lessons/thumbnail_default.svg',
    date: news.date_created ? new Date(news.date_created).toLocaleDateString() : new Date(news.date_created * 1000).toLocaleDateString(),
    readTime: '4 phút đọc', // This would need to be calculated based on content length
    likes: news.like_count || 0,
    views: 0, // API doesn't provide view count yet
    tags: news.tags ? Object.entries(news.tags).map(([key, value]) => ({
      type: key,
      label: String(value)
    })) : undefined
  }
}

// Load news data
const loadNewsData = async () => {
  loading.value = true
  error.value = null

  try {
    // Load featured article (latest published news)
    const featuredResponse = await getPublicNews({ page: 1, page_size: 1 })
    if (featuredResponse.data && featuredResponse.data.news.length > 0) {
      featuredArticle.value = transformNewsToArticle(featuredResponse.data.news[0])
    }

    // Load sidebar articles (next 4 articles)
    const sidebarResponse = await getPublicNews({ page: 1, page_size: 4 })
    if (sidebarResponse.data) {
      sidebarArticles.value = sidebarResponse.data.news.slice(1, 5).map(transformNewsToArticle)
    }

    // Load startup articles (filtered by category if available)
    const startupResponse = await getPublicNews({ page: 1, page_size: 9, category: 'startup' })
    if (startupResponse.data) {
      startupArticles.value = startupResponse.data.news.map(transformNewsToArticle)
    } else {
      // Fallback to general news if no startup category
      const generalResponse = await getPublicNews({ page: 2, page_size: 9 })
      if (generalResponse.data) {
        startupArticles.value = generalResponse.data.news.map(transformNewsToArticle)
      }
    }

    // Load hub articles (filtered by category if available)
    const hubResponse = await getPublicNews({ page: 1, page_size: 9, category: 'hub' })
    if (hubResponse.data) {
      hubArticles.value = hubResponse.data.news.map(transformNewsToArticle)
    } else {
      // Fallback to general news if no hub category
      const generalResponse = await getPublicNews({ page: 3, page_size: 9 })
      if (generalResponse.data) {
        hubArticles.value = generalResponse.data.news.map(transformNewsToArticle)
      }
    }

    // Load expert articles (filtered by category if available)
    const expertResponse = await getPublicNews({ page: 1, page_size: 3, category: 'expert' })
    if (expertResponse.data) {
      expertArticles.value = expertResponse.data.news.map(transformNewsToArticle)
    } else {
      // Fallback to general news if no expert category
      const generalResponse = await getPublicNews({ page: 4, page_size: 3 })
      if (generalResponse.data) {
        expertArticles.value = generalResponse.data.news.map(transformNewsToArticle)
      }
    }

  } catch (err) {
    console.error('Error loading news data:', err)
    error.value = 'Failed to load news data'

    // Set fallback data
    featuredArticle.value = {
      id: 'fallback',
      title: 'Welcome to 1HUB Network News',
      description: 'Stay updated with the latest news and insights from our startup ecosystem.',
      date: new Date().toLocaleDateString(),
      readTime: '2 phút đọc',
      image: '/images/lessons/thumbnail_default.svg',
      likes: 0,
      views: 0
    }
  } finally {
    loading.value = false
  }
}

// Navigation handler
const navigateToArticle = (article: NewsArticle) => {
  router.push(`/news/${article.id}`)
}

// Lifecycle
onMounted(() => {
  loadNewsData()
})
</script>

<style scoped>
@reference "tailwindcss";
@reference "@/assets/css/variables.css";

.news-page {
  background-color: var(--color-bg-primary);
  min-height: 100vh;
}

.container {
  @apply max-w-7xl mx-auto px-4 sm:px-6 lg:px-8;
}

/* Header */
.news-page__header {
  @apply py-8;
  background-color: var(--color-bg-primary);
}

.news-page__header-content {
  @apply text-center;
}

.news-page__title {
  @apply text-4xl font-bold mb-4;
  color: var(--color-text-primary);
}

.news-page__breadcrumb {
  @apply flex justify-center space-x-4 text-sm;
  color: var(--color-text-tertiary);
}

.news-page__breadcrumb-link {
  @apply hover:underline;
  color: var(--color-text-secondary);
}

.news-page__breadcrumb-separator {
  color: var(--color-text-tertiary);
}

.news-page__breadcrumb-current {
  color: var(--color-text-secondary);
}

/* Featured Section */
.news-page__featured {
  @apply mb-12;
}

.news-page__featured-grid {
  @apply grid grid-cols-1 lg:grid-cols-3 gap-8;
}

.news-page__featured-article {
  @apply lg:col-span-2;
}

.news-page__sidebar {
  @apply space-y-4;
}

.news-page__sidebar-articles {
  @apply space-y-4;
}

/* News Card */
.news-card {
  @apply bg-white rounded-lg shadow-md overflow-hidden cursor-pointer transition-all duration-200;
  background-color: var(--color-bg-primary);
  border: 1px solid var(--color-border-primary);
}

.news-card:hover {
  @apply transform -translate-y-1 shadow-lg;
  border-color: var(--color-border-secondary);
}

.news-card--featured {
  @apply shadow-lg;
}

.news-card--sidebar {
  @apply shadow-sm;
}

.news-card--grid {
  @apply shadow-sm;
}

.news-card__image {
  @apply relative;
}

.news-card__img {
  @apply w-full object-cover;
}

.news-card--featured .news-card__img {
  @apply h-64;
}

.news-card--grid .news-card__img {
  @apply h-48;
}

.news-card__content {
  @apply p-4;
}

.news-card--featured .news-card__content {
  @apply p-6;
}

.news-card__tags {
  @apply flex items-center space-x-2 text-xs mb-2;
  color: var(--color-text-tertiary);
}

.news-card__tag {
  @apply px-2 py-1 rounded text-xs font-medium;
}

.news-card__tag--technology {
  @apply bg-blue-100 text-blue-800;
}

.news-card__tag--news {
  @apply bg-gray-100 text-gray-800;
}

.news-card__tag--startup {
  @apply bg-green-100 text-green-800;
}

.news-card__tag--hub {
  @apply bg-purple-100 text-purple-800;
}

.news-card__title {
  @apply font-semibold mb-2;
  color: var(--color-text-primary);
}

.news-card__title--featured {
  @apply text-xl;
}

.news-card__title--sidebar {
  @apply text-sm;
}

.news-card__description {
  @apply text-sm mb-4;
  color: var(--color-text-secondary);
}

.news-card__meta {
  @apply flex justify-between items-center text-xs mb-2;
  color: var(--color-text-tertiary);
}

.news-card__date,
.news-card__read-time {
  color: var(--color-text-tertiary);
}

.news-card__stats {
  @apply flex justify-end space-x-2;
}

.news-card__stat {
  @apply flex items-center space-x-1 text-xs;
  color: var(--color-text-tertiary);
}

.news-card__stat-icon {
  @apply w-3 h-3;
}

.news-card__author {
  @apply text-xs mb-2;
  color: var(--color-text-tertiary);
}

.news-card__author-name {
  @apply font-semibold;
  color: var(--color-text-secondary);
}

/* News Sections */
.news-page__sections {
  @apply space-y-12;
}

.news-section {
  @apply space-y-6;
}

.news-section__header {
  @apply flex flex-col sm:flex-row justify-between items-start sm:items-center;
}

.news-section__title {
  @apply text-2xl font-bold mb-4 sm:mb-0;
  color: var(--color-text-primary);
}

.news-section__controls {
  @apply flex items-center space-x-4;
}

.news-section__filter-btn {
  @apply p-2 rounded-lg transition-colors duration-200;
  color: var(--color-text-tertiary);
  background-color: var(--color-bg-secondary);
}

.news-section__filter-btn:hover {
  color: var(--color-text-secondary);
  background-color: var(--color-bg-tertiary);
}

.news-section__icon {
  @apply w-5 h-5;
}

.news-section__search {
  @apply relative;
}

.news-section__search-input {
  @apply pl-10 pr-4 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-cyan-500 focus:border-transparent;
  color: var(--color-text-primary);
  background-color: var(--color-bg-primary);
  border-color: var(--color-border-primary);
}

.news-section__search-icon {
  @apply absolute left-3 top-2.5 w-4 h-4;
  color: var(--color-text-tertiary);
}

.news-section__grid {
  @apply grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6;
}

.news-section__grid--expert {
  @apply lg:grid-cols-3;
}

.news-section__pagination {
  @apply flex justify-center space-x-2;
}

.news-section__pagination-dot {
  @apply w-3 h-3 rounded-full transition-colors duration-200;
  background-color: var(--color-border-primary);
}

.news-section__pagination-dot:hover {
  background-color: var(--color-border-secondary);
}

.news-section__pagination-dot--active {
  background-color: var(--color-cyan-custom);
}

/* Responsive */
@media (max-width: 768px) {
  .news-page__title {
    @apply text-3xl;
  }

  .news-section__header {
    @apply flex-col space-y-4;
  }

  .news-section__controls {
    @apply w-full justify-between;
  }
}
</style>