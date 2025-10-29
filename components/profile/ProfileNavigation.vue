<template>
    <div class="profile-navigation">
        <nav class="nav-tabs">
            <NuxtLink v-for="tab in tabs" :key="tab.path" :to="tab.path" class="nav-tab"
                :class="{ active: isActive(tab.path) }" @click="$emit('tab-change', tab.path)">
                {{ t(tab.label) }}
            </NuxtLink>
        </nav>
    </div>
</template>

<script setup lang="ts">
const { t } = useI18n()

const props = defineProps<{
    activePath: string
}>()

defineEmits(['tab-change'])

const tabs = [
    { path: '/account/profile', label: 'profile.account' },
    { path: '/account/settings', label: 'profile.settings' }
]

function isActive(path: string) {
    return props.activePath === path
}
</script>

<style scoped>
.profile-navigation {
    background: var(--color-bg-primary);
    border-bottom: 1px solid var(--color-border-primary);
    margin-bottom: 2rem;
}

.nav-tabs {
    display: flex;
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 2rem;
}

.nav-tab {
    padding: 1rem 1.5rem;
    color: var(--color-text-secondary);
    text-decoration: none;
    font-weight: 500;
    border-bottom: 2px solid transparent;
    transition: all 0.2s ease;
    background: none;
    border: none;
    cursor: pointer;
    font-size: inherit;
    font-family: inherit;
}

.nav-tab:hover {
    color: var(--color-text-primary);
}

.nav-tab.active {
    color: var(--color-cyan-custom);
    border-bottom-color: var(--color-cyan-custom);
}

@media (max-width: 768px) {
    .nav-tabs {
        overflow-x: auto;
        padding: 0 1rem;
        gap: 0.5rem;
    }

    .nav-tab {
        white-space: nowrap;
        padding: 0.75rem 1rem;
        font-size: 0.875rem;
    }
}

@media (max-width: 480px) {
    .nav-tabs {
        padding: 0 0.75rem;
        gap: 0.25rem;
    }

    .nav-tab {
        padding: 0.5rem 0.75rem;
        font-size: 0.75rem;
    }
}
</style>