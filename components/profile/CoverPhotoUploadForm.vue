<template>
    <div class="cover-photo-upload-form">
        <div class="upload-preview">
            <div class="preview-container">
                <img :src="previewUrl || props.currentCover || '/images/backgrounds/pattern1.svg'"
                    :alt="$t('profile.coverPhotoPreview')" class="preview-image" />
            </div>
        </div>

        <div class="upload-section">
            <BaseUpfile v-model="selectedFileUrl" :label="$t('profile.uploadCoverPhoto')"
                :description="$t('profile.coverPhotoUploadHint')" :primary-text="$t('profile.clickToUpload')"
                :secondary-text="$t('profile.coverPhotoUploadHint')" accepted-types="image/*"
                :max-file-size="10 * 1024 * 1024" :icon-name="'heroicons:cloud-arrow-up'" upload-folder="covers"
                :is-public="true" @change="handleFileChange" />
        </div>

        <div class="form-actions">
            <BaseButton variant="secondary" @click="$emit('cancel')">
                {{ $t('common.cancel') }}
            </BaseButton>
            <BaseButton :disabled="!selectedFileUrl || loading" :loading="loading" @click="handleUpload">
                {{ loading ? $t('common.uploading') : $t('common.upload') }}
            </BaseButton>
        </div>
    </div>
</template>

<script setup lang="ts">
interface Props {
    currentCover?: string | null
}

interface Emits {
    (e: 'save', fileUrl: string): void
    (e: 'cancel'): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

const selectedFileUrl = ref<string | null>(null)
const previewUrl = ref<string | null>(null)
const loading = ref(false)

const handleFileChange = (urls: string[]) => {
    if (urls.length > 0) {
        selectedFileUrl.value = urls[0]
        previewUrl.value = urls[0]
    }
}

const handleUpload = () => {
    if (selectedFileUrl.value) {
        emit('save', selectedFileUrl.value)
    }
}
</script>

<style scoped>
.cover-photo-upload-form {
    padding: 1rem 0;
}

.upload-preview {
    display: flex;
    justify-content: center;
    margin-bottom: 2rem;
}

.preview-container {
    width: 300px;
    height: 150px;
    border-radius: 0.5rem;
    overflow: hidden;
    border: 2px solid var(--color-border-primary);
}

.preview-image {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.upload-section {
    margin-bottom: 2rem;
}

.form-actions {
    display: flex;
    gap: 1rem;
    justify-content: flex-end;
}
</style>