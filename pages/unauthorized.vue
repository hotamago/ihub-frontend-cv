<template>
    <div class="unauthorized-page">
        <div class="unauthorized-container">
            <div class="unauthorized-content">
                <div class="unauthorized-icon">
                    <Icon name="mdi:shield-lock" size="64" />
                </div>
                <h1 class="unauthorized-title">{{ $t('unauthorized.title') }}</h1>
                <p class="unauthorized-message">{{ $t('unauthorized.message') }}</p>
                <div class="unauthorized-actions">
                    <BaseButton variant="primary" @click="goHome">
                        {{ $t('unauthorized.goHome') }}
                    </BaseButton>
                    <BaseButton variant="outline" @click="goBack">
                        {{ $t('unauthorized.goBack') }}
                    </BaseButton>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
// Use auth middleware to ensure this page is protected
definePageMeta({
    middleware: ['auth']
})

const router = useRouter()

const goHome = () => {
    router.push('/')
}

const goBack = () => {
    router.back()
}
</script>

<style scoped>
.unauthorized-page {
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: var(--color-bg-secondary);
    padding: 2rem;
}

.unauthorized-container {
    max-width: 500px;
    width: 100%;
    text-align: center;
}

.unauthorized-content {
    background-color: var(--color-bg-primary);
    border-radius: 12px;
    padding: 3rem 2rem;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.unauthorized-icon {
    margin-bottom: 2rem;
    color: var(--color-warning);
}

.unauthorized-title {
    font-size: 2rem;
    font-weight: 700;
    color: var(--color-text-primary);
    margin-bottom: 1rem;
}

.unauthorized-message {
    font-size: 1.1rem;
    color: var(--color-text-secondary);
    margin-bottom: 2rem;
    line-height: 1.6;
}

.unauthorized-actions {
    display: flex;
    gap: 1rem;
    justify-content: center;
    flex-wrap: wrap;
}

@media (max-width: 480px) {
    .unauthorized-page {
        padding: 1rem;
    }

    .unauthorized-content {
        padding: 2rem 1.5rem;
    }

    .unauthorized-title {
        font-size: 1.75rem;
    }

    .unauthorized-actions {
        flex-direction: column;
    }
}
</style>