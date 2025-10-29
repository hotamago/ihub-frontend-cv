<template>
    <div class="news-management-widget">
        <div class="widget-content">
            <!-- Recent News List -->
            <div class="recent-news">
                <h4 class="widget-subtitle">{{ $t('dashboard.newsManagement.recentNews') }}</h4>
                <div v-if="loading" class="loading-container">
                    <BaseSpinner size="sm" />
                    <span class="loading-text">{{ $t('common.loading') }}</span>
                </div>
                <div v-else-if="error" class="error-container">
                    <Icon name="mdi:alert-circle" class="error-icon" />
                    <span class="error-text">{{ error }}</span>
                    <button class="retry-button" @click="loadRecentNews">
                        {{ $t('common.retry') }}
                    </button>
                </div>
                <div v-else-if="recentNews.length === 0" class="empty-container">
                    <Icon name="mdi:newspaper-off" class="empty-icon" />
                    <span class="empty-text">{{ $t('dashboard.newsManagement.noNews') }}</span>
                </div>
                <div v-else class="news-list">
                    <div v-for="article in recentNews" :key="article.id" class="news-item">
                        <div class="news-thumbnail">
                            <img v-if="article.thumbnail_url" :src="article.thumbnail_url" :alt="article.title"
                                class="thumbnail-image" />
                            <div v-else class="thumbnail-placeholder">
                                <Icon name="mdi:newspaper" />
                            </div>
                        </div>
                        <div class="news-info">
                            <div class="news-title">{{ article.title }}</div>
                            <div class="news-meta">
                                <span class="news-date">{{ formatDate(article.date_created) }}</span>
                                <span class="news-status"
                                    :class="`news-status--${article.is_published ? 'published' : 'draft'}`">
                                    {{ $t(`dashboard.newsManagement.status.${article.is_published ? 'published' :
                                        'draft'}`) }}
                                </span>
                            </div>
                        </div>
                        <div class="news-actions">
                            <button class="action-icon-button" @click="viewArticle(article.id)"
                                :title="$t('dashboard.newsManagement.actions.view')">
                                <Icon name="mdi:eye" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Quick Actions -->
            <div class="quick-actions">
                <h4 class="widget-subtitle">{{ $t('dashboard.newsManagement.quickActions') }}</h4>
                <div class="actions-list">
                    <button class="action-button" @click="addNewArticle" :disabled="loading">
                        <Icon name="mdi:newspaper-plus" />
                        {{ $t('dashboard.newsManagement.actions.addArticle') }}
                    </button>
                    <button class="action-button" @click="viewAllArticles" :disabled="loading">
                        <Icon name="mdi:newspaper" />
                        {{ $t('dashboard.newsManagement.actions.viewAll') }}
                    </button>
                    <button class="action-button" @click="manageCategories" :disabled="loading">
                        <Icon name="mdi:tag" />
                        {{ $t('dashboard.newsManagement.actions.manageCategories') }}
                    </button>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useNewsApi } from '~/composables/useApi'
import { useMyToast } from '~/composables/useMyToast'
import { useLoading } from '~/composables/useLoading'

// Types
interface NewsArticle {
    id: string
    title: string
    thumbnail_url?: string
    is_published: boolean
    date_created: number
    category?: string
}

// Composables
const router = useRouter()
const { getAllNews } = useNewsApi()
const { error: showError } = useMyToast()
const { showSpinner, hide } = useLoading()

// Reactive data
const recentNews = ref<NewsArticle[]>([])
const loading = ref(false)
const error = ref<string | null>(null)

// Methods
const loadRecentNews = async () => {
    loading.value = true
    error.value = null
    const loadingId = showSpinner('Loading recent news...')

    try {
        const response = await getAllNews({
            page: 1,
            page_size: 5,
            is_published: undefined // Get both published and draft
        })

        if (response.data) {
            recentNews.value = response.data.news.map(news => ({
                id: news.id,
                title: news.title || 'Untitled',
                thumbnail_url: news.thumbnail_url || undefined,
                is_published: news.is_published || false,
                date_created: news.date_created,
                category: news.category || undefined
            }))
        } else {
            recentNews.value = []
        }
    } catch (err) {
        console.error('Error loading recent news:', err)
        error.value = 'Failed to load recent news'
        showError('Failed to load recent news')
    } finally {
        loading.value = false
        hide(loadingId)
    }
}

const formatDate = (timestamp: number): string => {
    const date = new Date(timestamp * 1000) // Convert Unix timestamp to milliseconds
    return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
    })
}

const viewArticle = (articleId: string) => {
    router.push(`/news/${articleId}`)
}

const addNewArticle = () => {
    router.push('/dashboard/news/create')
}

const viewAllArticles = () => {
    router.push('/dashboard/news')
}

const manageCategories = () => {
    router.push('/dashboard/news/categories')
}

// Lifecycle
onMounted(() => {
    loadRecentNews()
})
</script>

<style scoped>
.news-management-widget {
    height: 100%;
}

.widget-content {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
    height: 100%;
}

.widget-subtitle {
    font-size: 0.875rem;
    font-weight: 600;
    color: var(--color-text-secondary);
    margin: 0 0 1rem 0;
    text-transform: uppercase;
    letter-spacing: 0.5px;
}

.recent-news {
    flex: 1;
}

.news-list {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
}

.news-item {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    padding: 0.75rem;
    border-radius: 8px;
    background-color: var(--color-bg-secondary);
    transition: all 0.2s ease;
}

.news-item:hover {
    background-color: var(--color-bg-tertiary);
}

.news-thumbnail {
    width: 48px;
    height: 48px;
    border-radius: 6px;
    overflow: hidden;
    flex-shrink: 0;
}

.thumbnail-image {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.thumbnail-placeholder {
    width: 100%;
    height: 100%;
    background-color: var(--color-border-primary);
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--color-text-tertiary);
    font-size: 1.25rem;
}

.news-info {
    flex: 1;
    min-width: 0;
}

.news-title {
    font-size: 0.875rem;
    font-weight: 500;
    color: var(--color-text-primary);
    margin-bottom: 0.25rem;
    line-height: 1.3;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
}

.news-meta {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.75rem;
}

.news-date {
    color: var(--color-text-secondary);
}

.news-status {
    padding: 0.125rem 0.375rem;
    border-radius: 4px;
    font-weight: 500;
}

.news-status--published {
    color: var(--color-success-600);
    background-color: var(--color-success-50);
}

.news-status--draft {
    color: var(--color-warning-600);
    background-color: var(--color-warning-50);
}

.news-status--archived {
    color: var(--color-text-secondary);
    background-color: var(--color-bg-secondary);
}

.news-actions {
    display: flex;
    gap: 0.25rem;
    flex-shrink: 0;
}

.action-icon-button {
    width: 32px;
    height: 32px;
    border: none;
    border-radius: 4px;
    background-color: transparent;
    color: var(--color-text-tertiary);
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.2s ease;
}

.action-icon-button:hover {
    background-color: var(--color-bg-tertiary);
    color: var(--color-primary-600);
}

.quick-actions {
    border-top: 1px solid var(--color-border-primary);
    padding-top: 1rem;
}

.actions-list {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
}

.action-button {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.5rem 0.75rem;
    border: none;
    border-radius: 6px;
    background-color: var(--color-bg-secondary);
    color: var(--color-text-primary);
    font-size: 0.875rem;
    cursor: pointer;
    transition: all 0.2s ease;
    text-align: left;
}

.action-button:hover {
    background-color: var(--color-bg-tertiary);
    color: var(--color-primary-600);
}

.action-button:active {
    transform: translateY(1px);
}

.loading-container,
.error-container,
.empty-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 2rem 1rem;
    text-align: center;
    gap: 0.5rem;
}

.loading-text,
.error-text,
.empty-text {
    font-size: 0.875rem;
    color: var(--color-text-secondary);
}

.error-icon,
.empty-icon {
    font-size: 2rem;
    color: var(--color-text-tertiary);
}

.retry-button {
    padding: 0.5rem 1rem;
    border: 1px solid var(--color-border-primary);
    border-radius: 6px;
    background-color: var(--color-bg-primary);
    color: var(--color-text-primary);
    font-size: 0.875rem;
    cursor: pointer;
    transition: all 0.2s ease;
}

.retry-button:hover {
    background-color: var(--color-bg-secondary);
}

/* Responsive Design */
@media (max-width: 768px) {
    .news-item {
        padding: 0.5rem;
    }

    .news-thumbnail {
        width: 40px;
        height: 40px;
    }

    .news-title {
        font-size: 0.8rem;
    }

    .news-meta {
        font-size: 0.7rem;
    }

    .action-icon-button {
        width: 28px;
        height: 28px;
    }

    .action-button {
        padding: 0.4rem 0.6rem;
        font-size: 0.8rem;
    }
}

@media (max-width: 480px) {
    .news-item {
        flex-direction: column;
        align-items: flex-start;
        gap: 0.5rem;
    }

    .news-actions {
        align-self: flex-end;
    }
}
</style>