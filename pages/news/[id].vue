<template>
  <div class="news-detail-page">
    <!-- Loading State -->
    <div v-if="loading" class="flex items-center justify-center min-h-screen">
      <BaseSpinner size="lg" />
      <p class="text-lg ml-3">Loading article...</p>
    </div>

    <!-- Error State -->
    <div v-else-if="error" class="flex items-center justify-center min-h-screen">
      <div class="text-center">
        <p class="text-lg text-red-600 mb-4">{{ error }}</p>
        <BaseButton @click="loadArticleData" variant="primary">
          Try Again
        </BaseButton>
      </div>
    </div>

    <!-- Article Content -->
    <main v-else-if="article" class="news-detail__main">
      <div class="container">
        <article class="news-detail__article">
          <!-- Breadcrumb -->
          <nav class="news-detail__breadcrumb">
            <NuxtLink to="/" class="news-detail__breadcrumb-link">{{ $t('news.breadcrumb.home') }}</NuxtLink>
            <span class="news-detail__breadcrumb-separator">•</span>
            <NuxtLink to="/news" class="news-detail__breadcrumb-link">{{ $t('news.breadcrumb.news') }}</NuxtLink>
            <span class="news-detail__breadcrumb-separator">•</span>
            <span class="news-detail__breadcrumb-current">{{ article.title }}</span>
          </nav>

          <!-- Article Header -->
          <header class="news-detail__header">
            <h1 class="news-detail__title">
              {{ article.title }}
            </h1>
            <div class="news-detail__meta">
              <span class="news-detail__date">{{ formatDate(article.date_created) }}</span>
              <span class="news-detail__read-time">{{ calculateReadTime(article.content || '') }}</span>
              <div class="news-detail__stats">
                <div class="news-detail__stat">
                  <Icon name="heroicons:heart" class="news-detail__stat-icon" />
                  <span>{{ article.like_count || 0 }}</span>
                </div>
                <div class="news-detail__stat">
                  <Icon name="heroicons:eye" class="news-detail__stat-icon" />
                  <span>{{ article.share_count || 0 }}</span>
                </div>
                <div class="news-detail__stat">
                  <Icon name="heroicons:chat-bubble-left" class="news-detail__stat-icon" />
                  <span>{{ article.comment_count || 0 }}</span>
                </div>
              </div>
            </div>

            <!-- Tags -->
            <div v-if="transformTags(article.tags).length > 0" class="news-detail__tags">
              <span v-for="tag in transformTags(article.tags)" :key="tag.type" class="news-detail__tag"
                :class="`news-detail__tag--${tag.type}`">
                {{ tag.label }}
              </span>
            </div>
          </header>

          <!-- Article Content -->
          <div class="news-detail__content">
            <!-- Article Image -->
            <div v-if="article.thumbnail_url" class="news-detail__image">
              <NuxtImg :src="article.thumbnail_url" :alt="article.title || ''" class="news-detail__img"
                loading="lazy" />
            </div>

            <!-- Article Text Content -->
            <div v-if="article.content" class="news-detail__text">
              <BaseMarkdownRenderer :content="article.content" />
            </div>

            <!-- Fallback content if no content from API -->
            <div v-else class="news-detail__text">
              <p>{{ $t('news.detail.noContent') }}</p>
            </div>

            <!-- Author Info -->
            <div class="news-detail__author">
              <span class="news-detail__author-label">{{ $t('news.detail.author') }}:</span>
              <span class="news-detail__author-name">1HUB Network</span>
            </div>
          </div>
        </article>

        <!-- Related Topics -->
        <section v-if="relatedArticles.length > 0" class="news-detail__related">
          <h2 class="news-detail__related-title">{{ $t('news.detail.relatedTopics') }}</h2>
          <div class="news-detail__related-grid">
            <article v-for="relatedArticle in relatedArticles" :key="relatedArticle.id"
              class="news-card news-card--related" @click="navigateToArticle(relatedArticle)">
              <div class="news-card__image">
                <NuxtImg :src="relatedArticle.thumbnail_url || '/images/lessons/thumbnail_default.svg'"
                  :alt="relatedArticle.title || ''" class="news-card__img" loading="lazy" />
              </div>
              <div class="news-card__content">
                <div v-if="transformTags(relatedArticle.tags).length > 0" class="news-card__tags">
                  <span v-for="tag in transformTags(relatedArticle.tags).slice(0, 2)" :key="tag.type"
                    class="news-card__tag" :class="`news-card__tag--${tag.type}`">
                    {{ tag.label }}
                  </span>
                </div>
                <h3 class="news-card__title news-card__title--related">{{ relatedArticle.title }}</h3>
                <div class="news-card__meta">
                  <span class="news-card__date">{{ formatDate(relatedArticle.date_created) }}</span>
                  <span class="news-card__read-time">{{ calculateReadTime(relatedArticle.content || '') }}</span>
                </div>
                <div class="news-card__stats">
                  <div class="news-card__stat">
                    <Icon name="heroicons:heart" class="news-card__stat-icon" />
                    <span>{{ relatedArticle.like_count || 0 }}</span>
                  </div>
                  <div class="news-card__stat">
                    <Icon name="heroicons:eye" class="news-card__stat-icon" />
                    <span>{{ relatedArticle.share_count || 0 }}</span>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </section>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { useNewsApi } from '~/composables/useApi'
import type { NewsResponse } from '~/types/apiTypes'

// Route params
const route = useRoute()
const newsId = route.params.id as string

// Composables
const router = useRouter()
const { getPublicNewsById, getPublicNews } = useNewsApi()
const { error: showErrorToast } = useMyToast()
const { show: showLoading, hide: hideLoading } = useLoading()

// Reactive data
const loading = ref(false)
const error = ref<string | null>(null)
const article = ref<NewsResponse | null>(null)
const relatedArticles = ref<NewsResponse[]>([])

// SEO
useSeoMeta({
  title: () => article.value?.title ? `${article.value.title} - 1HUB Network` : 'News - 1HUB Network',
  description: () => article.value?.content || 'Read the latest news from 1HUB Network',
  ogTitle: () => article.value?.title || 'News - 1HUB Network',
  ogDescription: () => article.value?.content || 'Read the latest news from 1HUB Network',
  ogImage: () => article.value?.thumbnail_url || '/images/lessons/thumbnail_default.svg'
})

// Calculate read time based on content length
const calculateReadTime = (content: string): string => {
  const wordsPerMinute = 200
  const words = content.trim().split(/\s+/).length
  const minutes = Math.ceil(words / wordsPerMinute)
  return `${minutes} ${minutes === 1 ? 'minute' : 'minutes'} read`
}

// Format date from timestamp
const formatDate = (timestamp: number): string => {
  return new Date(timestamp * 1000).toLocaleDateString()
}

// Transform tags object to array
const transformTags = (tags: Record<string, unknown> | null | undefined) => {
  if (!tags) return []
  return Object.entries(tags).map(([key, value]) => ({
    type: key,
    label: String(value)
  }))
}

// Load article data
const loadArticleData = async () => {
  if (!newsId) {
    error.value = 'Invalid article ID'
    return
  }

  loading.value = true
  const loadingId = showLoading('Loading article...')
  error.value = null

  try {
    // Load the specific article
    const articleResponse = await getPublicNewsById(newsId)
    if (articleResponse.error || !articleResponse.data) {
      error.value = articleResponse.error || 'Article not found'
      showErrorToast(articleResponse.error || 'Article not found')
      return
    }

    article.value = articleResponse.data

    // Load related articles (same category or recent articles)
    const relatedResponse = await getPublicNews({
      page: 1,
      page_size: 3,
      category: article.value.category || undefined
    })

    if (relatedResponse.data) {
      relatedArticles.value = relatedResponse.data.news
        .filter(news => news.id !== newsId)
    }

  } catch (err) {
    console.error('Error loading article data:', err)
    error.value = 'Failed to load article'
    showErrorToast('An unexpected error occurred')
  } finally {
    loading.value = false
    hideLoading(loadingId)
  }
}

// Navigation handler
const navigateToArticle = (relatedArticle: NewsResponse) => {
  router.push(`/news/${relatedArticle.id}`)
}

// Lifecycle
onMounted(() => {
  loadArticleData()
})

// Watch for route changes
watch(() => route.params.id, (newId) => {
  if (newId && newId !== newsId) {
    loadArticleData()
  }
})
</script>

<style scoped>
@reference "tailwindcss";
@reference "@/assets/css/variables.css";

.news-detail-page {
  background-color: var(--color-bg-primary);
  min-height: 100vh;
}

.container {
  @apply max-w-4xl mx-auto px-4 py-10;
}

/* Main Article */
.news-detail__main {
  background-color: var(--color-bg-primary);
}

.news-detail__article {
  @apply space-y-6;
}

/* Breadcrumb */
.news-detail__breadcrumb {
  @apply flex items-center space-x-2 text-xs mb-6;
  color: var(--color-text-tertiary);
}

.news-detail__breadcrumb-link {
  @apply hover:underline;
  color: var(--color-text-secondary);
}

.news-detail__breadcrumb-separator {
  color: var(--color-text-tertiary);
}

.news-detail__breadcrumb-current {
  color: var(--color-text-primary);
  font-weight: 500;
}

/* Article Header */
.news-detail__header {
  @apply space-y-4;
}

.news-detail__title {
  @apply text-3xl md:text-4xl font-bold leading-tight;
  color: var(--color-text-primary);
}

.news-detail__meta {
  @apply flex items-center space-x-4 text-sm;
  color: var(--color-text-tertiary);
}

.news-detail__date,
.news-detail__read-time {
  color: var(--color-text-tertiary);
}

.news-detail__stats {
  @apply flex items-center space-x-4;
}

.news-detail__stat {
  @apply flex items-center space-x-1;
  color: var(--color-text-tertiary);
}

.news-detail__stat-icon {
  @apply w-4 h-4;
}

/* Tags */
.news-detail__tags {
  @apply flex flex-wrap gap-2;
}

.news-detail__tag {
  @apply px-3 py-1 rounded-full text-xs font-medium;
}

.news-detail__tag--startup {
  background-color: var(--color-success-500);
  color: white;
}

.news-detail__tag--news {
  background-color: var(--color-info-500);
  color: white;
}

.news-detail__tag--event {
  background-color: var(--color-warning-500);
  color: white;
}

.news-detail__tag--competition {
  background-color: var(--color-error-500);
  color: white;
}

/* Article Content */
.news-detail__content {
  @apply space-y-6;
}

.news-detail__text {
  @apply text-base leading-relaxed;
  color: var(--color-text-secondary);
}

.news-detail__image {
  @apply my-6;
}

.news-detail__img {
  @apply w-full h-96 object-cover rounded-lg;
  box-shadow: var(--shadow-md);
}

.news-detail__author {
  @apply flex items-center space-x-2 italic text-right mt-8 pt-6 border-t;
  border-color: var(--color-border-primary);
  color: var(--color-text-tertiary);
}

.news-detail__author-label {
  color: var(--color-text-tertiary);
}

.news-detail__author-name {
  color: var(--color-text-secondary);
  font-weight: 500;
}

/* Related Topics */
.news-detail__related {
  @apply mt-16 space-y-6;
}

.news-detail__related-title {
  @apply text-2xl font-semibold mb-6;
  color: var(--color-text-primary);
}

.news-detail__related-grid {
  @apply grid grid-cols-1 md:grid-cols-3 gap-6;
}

/* News Card (reused from index page) */
.news-card {
  @apply bg-white rounded-lg shadow-md overflow-hidden cursor-pointer transition-all duration-200;
  background-color: var(--color-bg-primary);
  border: 1px solid var(--color-border-primary);
}

.news-card:hover {
  @apply transform -translate-y-1 shadow-lg;
  border-color: var(--color-border-secondary);
}

.news-card--related {
  @apply shadow-sm;
}

.news-card__image {
  @apply relative;
}

.news-card__img {
  @apply w-full h-48 object-cover;
}

.news-card__content {
  @apply p-4;
}

.news-card__tags {
  @apply flex items-center space-x-2 text-xs mb-2;
}

.news-card__tag {
  @apply px-2 py-1 rounded text-xs font-medium;
}

.news-card__tag--startup {
  background-color: var(--color-success-500);
  color: white;
}

.news-card__tag--news {
  background-color: var(--color-info-500);
  color: white;
}

.news-card__tag--event {
  background-color: var(--color-warning-500);
  color: white;
}

.news-card__tag--competition {
  background-color: var(--color-error-500);
  color: white;
}

.news-card__title {
  @apply font-semibold mb-2;
  color: var(--color-text-primary);
}

.news-card__title--related {
  @apply text-sm;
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

/* Responsive */
@media (max-width: 768px) {
  .news-detail__title {
    @apply text-2xl;
  }

  .news-detail__related-grid {
    @apply grid-cols-1;
  }

  .news-detail__meta {
    @apply flex-col items-start space-y-2;
  }

  .news-detail__stats {
    @apply justify-start;
  }
}
</style>