<template>
    <div class="markdown-renderer">
        <MdPreview :modelValue="content" :theme="previewTheme" :code-theme="codeTheme" :language="currentLocale"
            :class="markdownClass" v-bind="$attrs" />
    </div>
</template>

<script setup lang="ts">
import { MdPreview } from 'md-editor-v3';
import 'md-editor-v3/lib/style.css';
import { useTheme } from '~/composables/useTheme';
import { useI18n } from 'vue-i18n';
import { computed } from 'vue';
import type { Themes } from 'md-editor-v3';

const props = withDefaults(defineProps<{
    content: string;
    class?: string;
}>(), {
    content: '',
    class: ''
});

const { locale: currentLocale } = useI18n();
const { currentTheme } = useTheme();

const mapThemeName: Record<string, Themes> = {
    "light": "light",
    "dark": "dark",
    "green-hacker": "dark",
}

const previewTheme = computed(() => mapThemeName[currentTheme.value] || 'light');
const codeTheme = computed(() => mapThemeName[currentTheme.value] || 'light');

const markdownClass = computed(() => {
    return `markdown-content ${props.class}`;
});
</script>

<style scoped>
@reference "tailwindcss";
@reference "@/assets/css/variables.css";

.markdown-renderer {
    @apply w-full;
}

.markdown-content {
    @apply text-base leading-relaxed;
    color: var(--color-text-secondary);
}

.markdown-content :deep(h1),
.markdown-content :deep(h2),
.markdown-content :deep(h3),
.markdown-content :deep(h4),
.markdown-content :deep(h5),
.markdown-content :deep(h6) {
    @apply font-bold mb-4 mt-6;
    color: var(--color-text-primary);
}

.markdown-content :deep(h1) {
    @apply text-2xl;
}

.markdown-content :deep(h2) {
    @apply text-xl;
}

.markdown-content :deep(h3) {
    @apply text-lg;
}

.markdown-content :deep(p) {
    @apply mb-4;
}

.markdown-content :deep(ul),
.markdown-content :deep(ol) {
    @apply mb-4 pl-6;
}

.markdown-content :deep(li) {
    @apply mb-2;
}

.markdown-content :deep(blockquote) {
    @apply border-l-4 pl-4 italic my-4;
    border-color: var(--color-cyan-custom);
    color: var(--color-text-tertiary);
}

.markdown-content :deep(a) {
    @apply underline;
    color: var(--color-cyan-custom);
}

.markdown-content :deep(a:hover) {
    color: var(--color-cyan-custom-hover);
}

.markdown-content :deep(code) {
    @apply bg-gray-100 px-2 py-1 rounded text-sm;
    background-color: var(--color-bg-secondary);
    color: var(--color-text-primary);
}

.markdown-content :deep(pre) {
    @apply bg-gray-100 p-4 rounded-lg overflow-x-auto my-4;
    background-color: var(--color-bg-secondary);
    border: 1px solid var(--color-border-primary);
}

.markdown-content :deep(pre code) {
    @apply bg-transparent p-0;
    background-color: transparent;
}

.markdown-content :deep(table) {
    @apply w-full border-collapse my-4;
    border: 1px solid var(--color-border-primary);
}

.markdown-content :deep(th),
.markdown-content :deep(td) {
    @apply border px-4 py-2 text-left;
    border-color: var(--color-border-primary);
}

.markdown-content :deep(th) {
    @apply font-semibold;
    background-color: var(--color-bg-secondary);
    color: var(--color-text-primary);
}

.markdown-content :deep(img) {
    @apply max-w-full h-auto rounded-lg my-4;
    box-shadow: var(--shadow-md);
}

.markdown-content :deep(hr) {
    @apply my-6;
    border-color: var(--color-border-primary);
}

.markdown-content :deep(strong) {
    @apply font-semibold;
    color: var(--color-text-primary);
}

.markdown-content :deep(em) {
    @apply italic;
}

.markdown-content :deep(del) {
    @apply line-through;
    color: var(--color-text-tertiary);
}

/* Dark theme adjustments */
.markdown-content :deep(.md-preview) {
    background-color: transparent;
}

.markdown-content :deep(.md-preview .md-preview-html) {
    background-color: transparent;
}
</style>