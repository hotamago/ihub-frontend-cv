<template>
    <article class="news-card" :class="cardClasses" @click="handleClick">
        <!-- Image -->
        <div v-if="showImage" class="news-card__image">
            <NuxtImg :src="article.image" :alt="article.title" class="news-card__img" loading="lazy" />
        </div>

        <!-- Content -->
        <div class="news-card__content">
            <!-- Tags -->
            <div v-if="showTags && article.tags" class="news-card__tags">
                <span v-for="tag in article.tags" :key="`${tag.type}-${tag.label}`" class="news-card__tag"
                    :class="`news-card__tag--${tag.type}`">
                    {{ tag.label }}
                </span>
            </div>

            <!-- Author (for expert sharing) -->
            <div v-if="showAuthor && article.author" class="news-card__author">
                <span class="news-card__author-name">{{ article.author }}</span>
            </div>

            <!-- Title -->
            <h3 class="news-card__title" :class="titleClasses">
                {{ article.title }}
            </h3>

            <!-- Description -->
            <p v-if="showDescription && article.description" class="news-card__description">
                {{ article.description }}
            </p>

            <!-- Meta -->
            <div class="news-card__meta">
                <span class="news-card__date">{{ article.date }}</span>
                <span v-if="article.readTime" class="news-card__read-time">{{ article.readTime }}</span>
            </div>

            <!-- Stats -->
            <div v-if="showStats" class="news-card__stats">
                <div class="news-card__stat">
                    <Icon name="heroicons:heart" class="news-card__stat-icon" />
                    <span>{{ article.likes }}</span>
                </div>
                <div class="news-card__stat">
                    <Icon name="heroicons:eye" class="news-card__stat-icon" />
                    <span>{{ article.views }}</span>
                </div>
            </div>
        </div>
    </article>
</template>

<script setup lang="ts">
// Types
interface NewsTag {
    type: string
    label: string
}

interface NewsArticle {
    id: string
    title: string
    description?: string
    image: string
    date: string
    readTime?: string
    likes: number
    views: number
    author?: string
    tags?: NewsTag[]
}

interface NewsCardProps {
    article: NewsArticle
    variant?: 'default' | 'featured' | 'sidebar' | 'grid' | 'related'
    showImage?: boolean
    showTags?: boolean
    showAuthor?: boolean
    showDescription?: boolean
    showStats?: boolean
    clickable?: boolean
}

interface NewsCardEmits {
    (e: 'click', article: NewsArticle): void
}

// Props with defaults
const props = withDefaults(defineProps<NewsCardProps>(), {
    variant: 'default',
    showImage: true,
    showTags: true,
    showAuthor: false,
    showDescription: false,
    showStats: true,
    clickable: true
})

const emit = defineEmits<NewsCardEmits>()

// Computed properties
const cardClasses = computed(() => [
    'news-card',
    `news-card--${props.variant}`,
    {
        'news-card--clickable': props.clickable
    }
])

const titleClasses = computed(() => [
    'news-card__title',
    `news-card__title--${props.variant}`
])

// Methods
const handleClick = () => {
    if (props.clickable) {
        emit('click', props.article)
    }
}
</script>

<style scoped>
@reference "tailwindcss";
@reference "@/assets/css/variables.css";

.news-card {
    @apply bg-white rounded-lg shadow-md overflow-hidden transition-all duration-200;
    background-color: var(--color-bg-primary);
    border: 1px solid var(--color-border-primary);
}

.news-card--clickable {
    @apply cursor-pointer;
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

.news-card--related {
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

.news-card--related .news-card__img {
    @apply h-36;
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

.news-card__author {
    @apply text-xs mb-2;
    color: var(--color-text-tertiary);
}

.news-card__author-name {
    @apply font-semibold;
    color: var(--color-text-secondary);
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

.news-card__title--related {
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

/* Responsive */
@media (max-width: 768px) {
    .news-card__content {
        @apply p-3;
    }

    .news-card--featured .news-card__content {
        @apply p-4;
    }
}
</style>