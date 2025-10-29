<template>
    <div class="base-timeline" :class="timelineClasses">
        <h2 v-if="title" class="base-timeline__title">{{ title }}</h2>

        <div class="base-timeline__container">
            <div v-for="(item, index) in items" :key="index" class="base-timeline__item" :class="getItemClasses(index)">
                <div class="base-timeline__marker">
                    <div class="base-timeline__dot"></div>
                    <div v-if="index < items.length - 1" class="base-timeline__line"></div>
                </div>

                <div class="base-timeline__content">
                    <BaseCard :variant="item.variant || 'default'" :shadow="item.shadow !== false"
                        :hoverable="item.hoverable" :clickable="item.clickable" @click="handleItemClick(item, index)">
                        <template #header v-if="item.time || item.date">
                            <div class="base-timeline__header">
                                <span v-if="item.time" class="base-timeline__time">{{ item.time }}</span>
                                <span v-if="item.date" class="base-timeline__date">{{ item.date }}</span>
                            </div>
                        </template>

                        <div class="base-timeline__body">
                            <h3 v-if="item.title" class="base-timeline__item-title">{{ item.title }}</h3>
                            <p v-if="item.description" class="base-timeline__description">{{ item.description }}</p>
                            <slot :name="`item-${index}`" :item="item" :index="index" />
                        </div>

                        <template #footer v-if="item.footer">
                            <div class="base-timeline__footer">
                                {{ item.footer }}
                            </div>
                        </template>
                    </BaseCard>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
interface TimelineItem {
    title?: string
    description?: string
    time?: string
    date?: string
    footer?: string
    variant?: 'default' | 'outlined' | 'elevated' | 'filled'
    shadow?: boolean
    hoverable?: boolean
    clickable?: boolean
    data?: Record<string, unknown>
}

interface BaseTimelineProps {
    title?: string
    items: TimelineItem[]
    variant?: 'default' | 'vertical' | 'horizontal'
    alignment?: 'left' | 'center' | 'right'
    size?: 'sm' | 'md' | 'lg'
    showConnectors?: boolean
    animated?: boolean
}

interface BaseTimelineEmits {
    (e: 'item-click', item: TimelineItem, index: number): void
}

const props = withDefaults(defineProps<BaseTimelineProps>(), {
    variant: 'default',
    alignment: 'left',
    size: 'md',
    showConnectors: true,
    animated: true
})

const emit = defineEmits<BaseTimelineEmits>()

const timelineClasses = computed(() => [
    'base-timeline--' + props.variant,
    'base-timeline--' + props.alignment,
    'base-timeline--' + props.size,
    {
        'base-timeline--no-connectors': !props.showConnectors,
        'base-timeline--animated': props.animated
    }
])

const getItemClasses = (index: number) => [
    'base-timeline__item--' + (index % 2 === 0 ? 'even' : 'odd'),
    {
        'base-timeline__item--last': index === props.items.length - 1
    }
]

const handleItemClick = (item: TimelineItem, index: number) => {
    if (item.clickable) {
        emit('item-click', item, index)
    }
}
</script>

<style scoped>
/* =============================================
   BASE TIMELINE COMPONENT STYLES
   ============================================= */

.base-timeline {
    position: relative;
    width: 100%;
}

.base-timeline__title {
    font-size: var(--font-size-3xl);
    font-weight: var(--font-weight-bold);
    color: var(--color-text-primary);
    margin-bottom: var(--spacing-2xl);
    text-align: center;
}

.base-timeline__container {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: var(--spacing-xl);
}

.base-timeline__container::after {
    content: '';
    position: absolute;
    width: 2px;
    background: var(--color-border-primary);
    top: 10px;
    bottom: 0;
    left: 16px;
    margin-left: -1px;
    z-index: 1;
}

.base-timeline__item {
    position: relative;
    display: flex;
    align-items: flex-start;
    gap: var(--spacing-lg);
    z-index: 2;
}

.base-timeline__marker {
    position: relative;
    flex-shrink: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 32px;
    margin-top: var(--spacing-sm);
}

.base-timeline__dot {
    width: 16px;
    height: 16px;
    border-radius: 50%;
    background: var(--color-cyan-custom);
    border: 3px solid var(--color-bg-primary);
    box-shadow: 0 0 0 3px var(--color-cyan-custom);
    z-index: 2;
    position: relative;
}

.base-timeline__line {
    display: none;
}

.base-timeline__content {
    flex: 1;
    min-width: 0;
}

.base-timeline__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: var(--spacing-sm);
}

.base-timeline__time {
    font-size: var(--font-size-sm);
    font-weight: var(--font-weight-medium);
    color: var(--color-cyan-text);
}

.base-timeline__date {
    font-size: var(--font-size-sm);
    color: var(--color-text-tertiary);
}

.base-timeline__body {
    display: flex;
    flex-direction: column;
    gap: var(--spacing-sm);
}

.base-timeline__item-title {
    font-size: var(--font-size-lg);
    font-weight: var(--font-weight-semibold);
    color: var(--color-text-primary);
    margin: 0;
    line-height: var(--line-height-tight);
}

.base-timeline__description {
    font-size: var(--font-size-base);
    color: var(--color-text-secondary);
    line-height: var(--line-height-normal);
    margin: 0;
}

.base-timeline__footer {
    font-size: var(--font-size-sm);
    color: var(--color-text-tertiary);
    margin-top: var(--spacing-sm);
}

/* Variants */
.base-timeline--vertical {
    /* Default vertical layout */
}

.base-timeline--horizontal {
    .base-timeline__container {
        flex-direction: row;
        overflow-x: auto;
        gap: var(--spacing-lg);
        padding-bottom: var(--spacing-lg);
    }

    .base-timeline__container::after {
        display: none;
    }

    .base-timeline__item {
        flex-direction: column;
        min-width: 280px;
        flex-shrink: 0;
    }

    .base-timeline__marker {
        width: 100%;
        margin-top: 0;
        margin-bottom: var(--spacing-sm);
    }

    .base-timeline__line {
        display: none;
    }
}

/* Alignment variants */
.base-timeline--center {
    .base-timeline__item {
        justify-content: center;
    }

    .base-timeline__content {
        text-align: center;
    }
}

.base-timeline--right {
    .base-timeline__item {
        justify-content: flex-end;
    }

    .base-timeline__content {
        text-align: right;
    }
}

/* Size variants */
.base-timeline--sm {
    .base-timeline__title {
        font-size: var(--font-size-2xl);
        margin-bottom: var(--spacing-xl);
    }

    .base-timeline__container {
        gap: var(--spacing-lg);
    }

    .base-timeline__item-title {
        font-size: var(--font-size-base);
    }

    .base-timeline__description {
        font-size: var(--font-size-sm);
    }
}

.base-timeline--lg {
    .base-timeline__title {
        font-size: var(--font-size-4xl);
        margin-bottom: var(--spacing-3xl);
    }

    .base-timeline__container {
        gap: var(--spacing-2xl);
    }

    .base-timeline__item-title {
        font-size: var(--font-size-xl);
    }

    .base-timeline__description {
        font-size: var(--font-size-lg);
    }
}

/* No connectors variant */
.base-timeline--no-connectors {
    .base-timeline__line {
        display: none;
    }
}

/* Animation */
.base-timeline--animated {
    .base-timeline__item {
        opacity: 0;
        transform: translateY(20px);
        animation: timelineFadeIn 0.6s ease-out forwards;
    }

    .base-timeline__item:nth-child(1) {
        animation-delay: 0.1s;
    }

    .base-timeline__item:nth-child(2) {
        animation-delay: 0.2s;
    }

    .base-timeline__item:nth-child(3) {
        animation-delay: 0.3s;
    }

    .base-timeline__item:nth-child(4) {
        animation-delay: 0.4s;
    }

    .base-timeline__item:nth-child(5) {
        animation-delay: 0.5s;
    }

    .base-timeline__item:nth-child(6) {
        animation-delay: 0.6s;
    }

    .base-timeline__item:nth-child(7) {
        animation-delay: 0.7s;
    }

    .base-timeline__item:nth-child(8) {
        animation-delay: 0.8s;
    }

    .base-timeline__item:nth-child(9) {
        animation-delay: 0.9s;
    }

    .base-timeline__item:nth-child(10) {
        animation-delay: 1.0s;
    }
}

@keyframes timelineFadeIn {
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

/* Responsive design */
@media (max-width: 768px) {
    .base-timeline__item {
        flex-direction: column;
        gap: var(--spacing-md);
    }

    .base-timeline__marker {
        width: 100%;
        margin-top: 0;
        margin-bottom: var(--spacing-sm);
    }

    .base-timeline__line {
        display: none;
    }

    .base-timeline__header {
        flex-direction: column;
        align-items: flex-start;
        gap: var(--spacing-xs);
    }

    .base-timeline--horizontal {
        .base-timeline__container {
            flex-direction: column;
        }

        .base-timeline__item {
            min-width: auto;
        }
    }

    .base-timeline__container::after {
        display: none;
    }
}

/* Dark theme adjustments */
:root[data-theme="dark"] {
    .base-timeline__dot {
        border-color: var(--color-bg-primary);
    }

    .base-timeline__container::after {
        background: var(--color-border-primary);
    }
}

/* Green hacker theme adjustments */
:root[data-theme="green-hacker"] {
    .base-timeline__dot {
        background: var(--color-hacker-green-primary);
        border-color: var(--color-bg-primary);
        box-shadow: 0 0 0 3px var(--color-hacker-green-primary), 0 0 10px var(--color-hacker-green-glow);
    }

    .base-timeline__container::after {
        background: var(--color-hacker-green-dark);
    }

    .base-timeline__time {
        color: var(--color-hacker-green-primary);
    }
}
</style>