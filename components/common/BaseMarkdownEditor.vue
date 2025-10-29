<template>
    <div class="w-full">
        <MdEditor v-model="localValue" :theme="editorTheme" :preview-theme="previewTheme" :code-theme="codeTheme"
            :toolbars="toolbars" :language="currentLocale"
            :class="'border --color-border-primary rounded-md shadow --shadow-md'" v-bind="$attrs" />
    </div>
</template>

<script setup lang="ts">
import { MdEditor } from 'md-editor-v3';
import 'md-editor-v3/lib/style.css';
import { useTheme } from '~/composables/useTheme';
import { useI18n } from 'vue-i18n';
import { ref, computed, watch } from 'vue';
import type { ToolbarNames, Themes } from 'md-editor-v3';

const props = withDefaults(defineProps<{
    modelValue: string;
    toolbars?: ToolbarNames[];
}>(), {
    modelValue: '',
    toolbars: () => ['bold', 'italic', 'title', 'underline', 'strikeThrough', 'quote', 'unorderedList', 'orderedList', 'task', 'codeRow', 'code', 'link', 'image', 'table', 'mermaid', 'katex', 'revoke', 'next', 'save', 'preview', 'fullscreen'],
});

const emit = defineEmits(['update:modelValue']);
const { locale: currentLocale } = useI18n();
const { currentTheme } = useTheme();
const localValue = ref(props.modelValue);

const mapThemeName: Record<string, Themes> = {
    "light": "light",
    "dark": "dark",
    "green-hacker": "dark",
}

const editorTheme = computed(() => mapThemeName[currentTheme.value] || 'light');
const previewTheme = computed(() => mapThemeName[currentTheme.value] || 'light');
const codeTheme = computed(() => mapThemeName[currentTheme.value] || 'light');

watch(localValue, (newVal) => {
    emit('update:modelValue', newVal);
});

watch(() => props.modelValue, (newVal) => {
    if (newVal !== localValue.value) {
        localValue.value = newVal;
    }
});
</script>

<style scoped>
/* Additional Tailwind-based styling if needed */
</style>