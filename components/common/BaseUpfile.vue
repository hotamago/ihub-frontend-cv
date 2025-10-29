<template>
    <div class="base-upfile" :class="upfileClasses">
        <label v-if="label" class="base-upfile__label" :for="inputId">
            {{ label }}
            <span v-if="required" class="base-upfile__required">*</span>
        </label>

        <div class="base-upfile__container" :class="containerClasses" @click="triggerFileUpload" @drop="handleFileDrop"
            @dragover.prevent @dragenter.prevent @dragleave="handleDragLeave" @dragenter="handleDragEnter"
            :style="containerStyle">

            <div class="base-upfile__content">
                <!-- Upload Icon -->
                <div class="base-upfile__icon">
                    <slot name="icon">
                        <div v-if="internalLoading" class="base-upfile__loading-icon">
                            <Icon name="heroicons:arrow-path" class="base-upfile__spinner" />
                        </div>
                        <Icon v-else :name="iconName" class="base-upfile__icon-element" />
                    </slot>
                </div>

                <!-- Upload Text -->
                <div class="base-upfile__text">
                    <p class="base-upfile__primary-text">
                        <slot name="primary-text">
                            {{ internalLoading ? 'Uploading...' : primaryText }}
                        </slot>
                    </p>
                    <p v-if="secondaryText && !internalLoading" class="base-upfile__secondary-text">
                        <slot name="secondary-text">
                            {{ secondaryText }}
                        </slot>
                    </p>
                    <p v-if="internalLoading" class="base-upfile__upload-status">
                        {{ uploadStatusText }}
                    </p>
                </div>

                <!-- Progress Bar -->
                <div v-if="showProgress && (progress > 0 || internalProgress > 0)" class="base-upfile__progress">
                    <div class="base-upfile__progress-bar" :style="{ width: (internalProgress || progress) + '%' }">
                    </div>
                    <div class="base-upfile__progress-text">
                        {{ Math.round(internalProgress || progress) }}%
                    </div>
                </div>

                <!-- Uploading Files List -->
                <div v-if="uploadingFiles.length > 0" class="base-upfile__uploading">
                    <div v-for="(file, index) in uploadingFiles" :key="index" class="base-upfile__uploading-file">
                        <div class="base-upfile__uploading-file-info">
                            <Icon name="heroicons:document" class="base-upfile__uploading-file-icon" />
                            <div class="base-upfile__uploading-file-details">
                                <span class="base-upfile__uploading-file-name">{{ file.name }}</span>
                                <span class="base-upfile__uploading-file-size">{{ formatFileSize(file.size) }}</span>
                            </div>
                        </div>
                        <div class="base-upfile__uploading-file-status">
                            <div v-if="file.status === 'uploading'" class="base-upfile__uploading-file-progress">
                                <div class="base-upfile__uploading-file-progress-bar"
                                    :style="{ width: file.progress + '%' }"></div>
                            </div>
                            <Icon v-else-if="file.status === 'success'" name="heroicons:check-circle"
                                class="base-upfile__uploading-file-success" />
                            <Icon v-else-if="file.status === 'error'" name="heroicons:x-circle"
                                class="base-upfile__uploading-file-error" />
                        </div>
                    </div>
                </div>
            </div>

            <!-- Hidden File Input -->
            <input ref="fileInput" :id="inputId" type="file" :accept="acceptedTypes" :multiple="multiple"
                class="base-upfile__input" @change="handleFileSelect"
                :disabled="disabled || loading || internalLoading" />
        </div>

        <!-- Selected Files Display -->
        <div v-if="uploadedFiles.length > 0" class="base-upfile__selected">
            <div v-for="(file, index) in uploadedFiles" :key="index" class="base-upfile__file" :class="fileClasses">
                <div class="base-upfile__file-info">
                    <Icon name="heroicons:document" class="base-upfile__file-icon" />
                    <div class="base-upfile__file-details">
                        <span class="base-upfile__file-name">{{ file.original_filename }}</span>
                        <span class="base-upfile__file-size">{{ formatFileSize(file.file_size) }}</span>
                    </div>
                </div>
                <button v-if="!disabled && !loading && !internalLoading" type="button" class="base-upfile__file-remove"
                    @click.stop="removeFile(index)" :aria-label="`Remove ${file.original_filename}`">
                    <Icon name="heroicons:x-mark" class="base-upfile__file-remove-icon" />
                </button>
            </div>
        </div>

        <!-- Error Message -->
        <div v-if="errorMessage" class="base-upfile__error">
            {{ errorMessage }}
        </div>

        <!-- Description -->
        <div v-if="description" class="base-upfile__description">
            {{ description }}
        </div>
    </div>
</template>

<script setup lang="ts">
import type { UploadFileResponse } from '~/types/apiTypes'

interface UploadingFile {
    name: string
    size: number
    status: 'uploading' | 'success' | 'error'
    progress: number
    error?: string
}

interface BaseUpfileProps {
    modelValue?: string | string[] | null
    label?: string
    description?: string
    placeholder?: string
    primaryText?: string
    secondaryText?: string
    acceptedTypes?: string
    maxFileSize?: number // in bytes
    maxFiles?: number
    multiple?: boolean
    required?: boolean
    disabled?: boolean
    loading?: boolean
    showProgress?: boolean
    progress?: number
    variant?: 'default' | 'bordered' | 'filled'
    size?: 'sm' | 'md' | 'lg'
    iconName?: string
    errorMessage?: string
    validateFile?: (file: File) => boolean | string
    uploadFolder?: string
    isPublic?: boolean
    autoUpload?: boolean
}

interface BaseUpfileEmits {
    (e: 'update:modelValue', value: string | string[] | null): void
    (e: 'change', urls: string[]): void
    (e: 'error' | 'upload-error', error: string): void
    (e: 'remove', url: string, index: number): void
    (e: 'drop', event: DragEvent): void
    (e: 'upload-start', file: File): void
    (e: 'upload-success', response: UploadFileResponse): void
}

const props = withDefaults(defineProps<BaseUpfileProps>(), {
    primaryText: 'Click to upload or drag and drop',
    secondaryText: 'Select files to upload',
    acceptedTypes: '*',
    maxFileSize: 10 * 1024 * 1024, // 10MB
    maxFiles: 1,
    multiple: false,
    required: false,
    disabled: false,
    loading: false,
    showProgress: false,
    progress: 0,
    variant: 'default',
    size: 'md',
    iconName: 'heroicons:document-arrow-up',
    validateFile: () => true,
    uploadFolder: 'uploads',
    isPublic: true,
    autoUpload: true
})

const emit = defineEmits<BaseUpfileEmits>()

const fileInput = ref<HTMLInputElement>()
const isDragOver = ref(false)
const uploadedFiles = ref<UploadFileResponse[]>([])
const uploadingFiles = ref<UploadingFile[]>([])
const internalLoading = ref(false)
const internalProgress = ref(0)

// Composables
const { uploadFile } = useUploadApi()
const { error: showErrorToast, success: showSuccessToast } = useMyToast()

const inputId = computed(() => `upfile-${Math.random().toString(36).substr(2, 9)}`)

const uploadStatusText = computed(() => {
    if (uploadingFiles.value.length === 0) return ''

    const uploading = uploadingFiles.value.filter(f => f.status === 'uploading').length
    const success = uploadingFiles.value.filter(f => f.status === 'success').length
    const error = uploadingFiles.value.filter(f => f.status === 'error').length

    if (uploading > 0) {
        return `Uploading ${uploading} file${uploading > 1 ? 's' : ''}...`
    } else if (success > 0 && error === 0) {
        return `Successfully uploaded ${success} file${success > 1 ? 's' : ''}`
    } else if (error > 0) {
        return `Uploaded ${success} file${success > 1 ? 's' : ''}, ${error} failed`
    }

    return ''
})

const upfileClasses = computed(() => [
    'base-upfile--' + props.variant,
    'base-upfile--' + props.size,
    {
        'base-upfile--disabled': props.disabled,
        'base-upfile--loading': props.loading || internalLoading.value,
        'base-upfile--error': props.errorMessage,
        'base-upfile--required': props.required
    }
])

const containerClasses = computed(() => [
    'base-upfile__container--' + props.variant,
    'base-upfile__container--' + props.size,
    {
        'base-upfile__container--drag-over': isDragOver.value,
        'base-upfile__container--disabled': props.disabled,
        'base-upfile__container--loading': props.loading || internalLoading.value,
        'base-upfile__container--has-files': uploadedFiles.value.length > 0,
        'base-upfile__container--uploading': uploadingFiles.value.length > 0
    }
])

const fileClasses = computed(() => [
    'base-upfile__file--' + props.size
])

const containerStyle = computed(() => {
    if (isDragOver.value) {
        return {
            borderColor: 'var(--color-cyan-custom)',
            backgroundColor: 'rgba(34, 211, 238, 0.05)'
        }
    }
    if (internalLoading.value) {
        return {
            borderColor: 'var(--color-cyan-custom)',
            backgroundColor: 'rgba(34, 211, 238, 0.02)'
        }
    }
    return {}
})

const triggerFileUpload = () => {
    if (!props.disabled && !props.loading && !internalLoading.value) {
        fileInput.value?.click()
    }
}

const handleFileSelect = (event: Event) => {
    const target = event.target as HTMLInputElement
    if (target.files) {
        processFiles(Array.from(target.files))
    }
}

const handleFileDrop = (event: DragEvent) => {
    event.preventDefault()
    isDragOver.value = false

    if (props.disabled || props.loading || internalLoading.value) return

    const files = event.dataTransfer?.files
    if (files) {
        processFiles(Array.from(files))
        emit('drop', event)
    }
}

const handleDragEnter = () => {
    if (!props.disabled && !props.loading && !internalLoading.value) {
        isDragOver.value = true
    }
}

const handleDragLeave = (event: DragEvent) => {
    // Only remove drag state if leaving the container entirely
    const rect = (event.currentTarget as HTMLElement).getBoundingClientRect()
    const x = event.clientX
    const y = event.clientY

    if (x < rect.left || x >= rect.right || y < rect.top || y >= rect.bottom) {
        isDragOver.value = false
    }
}

const processFiles = async (files: File[]) => {
    const validFiles: File[] = []
    const errorMessages: string[] = []

    for (const file of files) {
        // Check file count limit
        if (uploadedFiles.value.length + validFiles.length >= props.maxFiles) {
            errorMessages.push(`Maximum ${props.maxFiles} file(s) allowed`)
            break
        }

        // Check file size
        if (file.size > props.maxFileSize) {
            errorMessages.push(`${file.name} exceeds maximum size of ${formatFileSize(props.maxFileSize)}`)
            continue
        }

        // Check file type
        if (props.acceptedTypes !== '*' && !isFileTypeAccepted(file)) {
            errorMessages.push(`${file.name} is not an accepted file type`)
            continue
        }

        // Custom validation
        const customValidation = props.validateFile(file)
        if (typeof customValidation === 'string') {
            errorMessages.push(customValidation)
            continue
        } else if (!customValidation) {
            errorMessages.push(`${file.name} failed validation`)
            continue
        }

        validFiles.push(file)
    }

    if (errorMessages.length > 0) {
        emit('error', errorMessages.join('; '))
        return
    }

    if (props.autoUpload) {
        await uploadFiles(validFiles)
    } else {
        // Store files for manual upload later
        // This would need additional logic for manual upload handling
        console.warn('Manual upload not implemented yet')
    }
}

const uploadFiles = async (files: File[]) => {
    internalLoading.value = true
    internalProgress.value = 0

    // Initialize uploading files
    uploadingFiles.value = files.map(file => ({
        name: file.name,
        size: file.size,
        status: 'uploading' as const,
        progress: 0
    }))

    try {
        const uploadPromises = files.map(async (file, index) => {
            emit('upload-start', file)

            // Simulate progress for better UX
            const progressInterval = setInterval(() => {
                if (uploadingFiles.value[index]) {
                    uploadingFiles.value[index].progress = Math.min(
                        uploadingFiles.value[index].progress + Math.random() * 20,
                        90
                    )
                }
            }, 200)

            const response = await uploadFile(file, props.uploadFolder, props.isPublic)

            clearInterval(progressInterval)

            if (!response.data) {
                throw new Error(`Upload failed for ${file.name}`)
            }

            // Mark as success
            if (uploadingFiles.value[index]) {
                uploadingFiles.value[index].status = 'success'
                uploadingFiles.value[index].progress = 100
            }

            emit('upload-success', response.data)

            // Update overall progress
            internalProgress.value = ((index + 1) / files.length) * 100

            return response.data
        })

        const uploadedResponses = await Promise.all(uploadPromises)

        if (props.multiple) {
            uploadedFiles.value = [...uploadedFiles.value, ...uploadedResponses]
            const urls = uploadedFiles.value.map(file => file.file_url)
            emit('update:modelValue', urls)
            emit('change', urls)
        } else {
            uploadedFiles.value = [uploadedResponses[0]]
            emit('update:modelValue', uploadedResponses[0].file_url)
            emit('change', [uploadedResponses[0].file_url])
        }

        showSuccessToast('Files uploaded successfully')

        // Clear uploading files after a delay
        setTimeout(() => {
            uploadingFiles.value = []
        }, 2000)

    } catch (error) {
        console.error('Upload error:', error)
        const errorMessage = error instanceof Error ? error.message : 'Upload failed'

        // Mark failed files
        uploadingFiles.value.forEach(file => {
            if (file.status === 'uploading') {
                file.status = 'error'
                file.error = errorMessage
            }
        })

        emit('error', errorMessage)
        emit('upload-error', errorMessage)
        showErrorToast(errorMessage)
    } finally {
        internalLoading.value = false
        internalProgress.value = 0
    }
}

const isFileTypeAccepted = (file: File): boolean => {
    if (props.acceptedTypes === '*') return true

    const acceptedTypes = props.acceptedTypes.split(',').map(type => type.trim())

    return acceptedTypes.some(type => {
        if (type.startsWith('.')) {
            return file.name.toLowerCase().endsWith(type.toLowerCase())
        } else if (type.includes('/')) {
            return file.type.match(type.replace('*', '.*'))
        }
        return false
    })
}

const removeFile = (index: number) => {
    const removedFile = uploadedFiles.value[index]
    uploadedFiles.value.splice(index, 1)

    if (props.multiple) {
        const urls = uploadedFiles.value.map(file => file.file_url)
        emit('update:modelValue', urls.length > 0 ? urls : null)
        emit('change', urls)
    } else {
        emit('update:modelValue', null)
        emit('change', [])
    }

    emit('remove', removedFile.file_url, index)
}

const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes'

    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))

    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}

const clearFiles = () => {
    uploadedFiles.value = []
    uploadingFiles.value = []
    emit('update:modelValue', null)
    emit('change', [])
}

// Initialize with modelValue (URLs)
watch(() => props.modelValue, (newValue) => {
    if (newValue) {
        if (Array.isArray(newValue)) {
            // Convert URLs to UploadFileResponse objects for display
            uploadedFiles.value = newValue.map((url, index) => ({
                filename: `file_${index}`,
                original_filename: url.split('/').pop() || `file_${index}`,
                file_path: url,
                file_url: url,
                file_size: 0,
                content_type: 'application/octet-stream',
                public: true,
                upload_timestamp: new Date().toISOString()
            }))
        } else {
            uploadedFiles.value = [{
                filename: 'file',
                original_filename: newValue.split('/').pop() || 'file',
                file_path: newValue,
                file_url: newValue,
                file_size: 0,
                content_type: 'application/octet-stream',
                public: true,
                upload_timestamp: new Date().toISOString()
            }]
        }
    } else {
        uploadedFiles.value = []
    }
}, { immediate: true })

defineExpose({
    clearFiles,
    triggerFileUpload,
    uploadFiles
})
</script>

<style scoped>
/* =============================================
   BASE UPFILE COMPONENT STYLES
   ============================================= */

.base-upfile {
    display: flex;
    flex-direction: column;
    width: 100%;
    font-family: var(--font-family-sans);
}

.base-upfile__label {
    display: block;
    font-size: var(--font-size-sm);
    font-weight: var(--font-weight-medium);
    color: var(--color-text-secondary);
    margin-bottom: var(--spacing-sm);
}

.base-upfile__required {
    color: var(--color-error-500);
    margin-left: var(--spacing-xs);
}

.base-upfile__container {
    position: relative;
    border: 2px dashed var(--color-border-secondary);
    border-radius: var(--border-radius-lg);
    text-align: center;
    cursor: pointer;
    transition: var(--transition-fast);
    background-color: var(--color-bg-primary);
}

.base-upfile__container:hover:not(.base-upfile__container--disabled) {
    border-color: var(--color-cyan-custom);
    background-color: rgba(34, 211, 238, 0.02);
}

.base-upfile__container--drag-over {
    border-color: var(--color-cyan-custom) !important;
    background-color: rgba(34, 211, 238, 0.05) !important;
}

.base-upfile__container--uploading {
    border-color: var(--color-cyan-custom) !important;
    background-color: rgba(34, 211, 238, 0.02) !important;
}

.base-upfile__container--disabled {
    opacity: 0.5;
    cursor: not-allowed;
}

.base-upfile__container--loading {
    opacity: 0.8;
    cursor: wait;
}

/* Size variants */
.base-upfile__container--sm {
    padding: var(--spacing-lg);
}

.base-upfile__container--md {
    padding: var(--spacing-2xl);
}

.base-upfile__container--lg {
    padding: var(--spacing-3xl);
}

/* Variant styles */
.base-upfile__container--bordered {
    border-style: solid;
    background-color: var(--color-bg-secondary);
}

.base-upfile__container--filled {
    border: none;
    background-color: var(--color-bg-secondary);
}

.base-upfile__content {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: var(--spacing-md);
}

.base-upfile__icon {
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--color-text-tertiary);
}

.base-upfile__icon-element {
    width: 3rem;
    height: 3rem;
}

.base-upfile--sm .base-upfile__icon-element {
    width: 2rem;
    height: 2rem;
}

.base-upfile--lg .base-upfile__icon-element {
    width: 4rem;
    height: 4rem;
}

/* Loading Icon */
.base-upfile__loading-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--color-cyan-custom);
}

.base-upfile__spinner {
    width: 3rem;
    height: 3rem;
    animation: spin 1s linear infinite;
}

.base-upfile--sm .base-upfile__spinner {
    width: 2rem;
    height: 2rem;
}

.base-upfile--lg .base-upfile__spinner {
    width: 4rem;
    height: 4rem;
}

@keyframes spin {
    from {
        transform: rotate(0deg);
    }

    to {
        transform: rotate(360deg);
    }
}

.base-upfile__text {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: var(--spacing-xs);
}

.base-upfile__primary-text {
    font-weight: var(--font-weight-medium);
    color: var(--color-text-secondary);
    margin: 0;
}

.base-upfile__secondary-text {
    font-size: var(--font-size-sm);
    color: var(--color-text-tertiary);
    margin: 0;
}

.base-upfile__upload-status {
    font-size: var(--font-size-sm);
    color: var(--color-cyan-custom);
    margin: 0;
    font-weight: var(--font-weight-medium);
}

.base-upfile__progress {
    width: 100%;
    height: 6px;
    background-color: var(--color-bg-secondary);
    border-radius: var(--border-radius-full);
    overflow: hidden;
    position: relative;
}

.base-upfile__progress-bar {
    height: 100%;
    background-color: var(--color-cyan-custom);
    transition: width var(--transition-fast);
    border-radius: var(--border-radius-full);
}

.base-upfile__progress-text {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    font-size: var(--font-size-xs);
    color: var(--color-text-primary);
    font-weight: var(--font-weight-medium);
    background-color: var(--color-bg-primary);
    padding: 0 var(--spacing-xs);
    border-radius: var(--border-radius-sm);
}

/* Uploading Files */
.base-upfile__uploading {
    width: 100%;
    display: flex;
    flex-direction: column;
    gap: var(--spacing-sm);
    margin-top: var(--spacing-sm);
}

.base-upfile__uploading-file {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: var(--spacing-sm);
    background-color: var(--color-bg-secondary);
    border: 1px solid var(--color-border-primary);
    border-radius: var(--border-radius-md);
    transition: var(--transition-fast);
}

.base-upfile__uploading-file-info {
    display: flex;
    align-items: center;
    gap: var(--spacing-sm);
    flex: 1;
    min-width: 0;
}

.base-upfile__uploading-file-icon {
    width: 1.25rem;
    height: 1.25rem;
    color: var(--color-text-tertiary);
    flex-shrink: 0;
}

.base-upfile__uploading-file-details {
    display: flex;
    flex-direction: column;
    min-width: 0;
}

.base-upfile__uploading-file-name {
    font-weight: var(--font-weight-medium);
    color: var(--color-text-primary);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    font-size: var(--font-size-sm);
}

.base-upfile__uploading-file-size {
    font-size: var(--font-size-xs);
    color: var(--color-text-tertiary);
}

.base-upfile__uploading-file-status {
    display: flex;
    align-items: center;
    gap: var(--spacing-sm);
    flex-shrink: 0;
}

.base-upfile__uploading-file-progress {
    width: 60px;
    height: 4px;
    background-color: var(--color-bg-tertiary);
    border-radius: var(--border-radius-full);
    overflow: hidden;
}

.base-upfile__uploading-file-progress-bar {
    height: 100%;
    background-color: var(--color-cyan-custom);
    transition: width var(--transition-fast);
    border-radius: var(--border-radius-full);
}

.base-upfile__uploading-file-success {
    width: 1.25rem;
    height: 1.25rem;
    color: var(--color-success-500);
}

.base-upfile__uploading-file-error {
    width: 1.25rem;
    height: 1.25rem;
    color: var(--color-error-500);
}

.base-upfile__input {
    display: none;
}

/* Selected files */
.base-upfile__selected {
    margin-top: var(--spacing-md);
    display: flex;
    flex-direction: column;
    gap: var(--spacing-sm);
}

.base-upfile__file {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: var(--spacing-sm) var(--spacing-md);
    background-color: var(--color-bg-secondary);
    border: 1px solid var(--color-border-primary);
    border-radius: var(--border-radius-md);
    transition: var(--transition-fast);
}

.base-upfile__file:hover {
    background-color: var(--color-bg-tertiary);
}

.base-upfile__file--sm {
    padding: var(--spacing-xs) var(--spacing-sm);
}

.base-upfile__file--lg {
    padding: var(--spacing-md) var(--spacing-lg);
}

.base-upfile__file-info {
    display: flex;
    align-items: center;
    gap: var(--spacing-sm);
    flex: 1;
    min-width: 0;
}

.base-upfile__file-icon {
    width: 1.25rem;
    height: 1.25rem;
    color: var(--color-text-tertiary);
    flex-shrink: 0;
}

.base-upfile__file-details {
    display: flex;
    flex-direction: column;
    min-width: 0;
}

.base-upfile__file-name {
    font-weight: var(--font-weight-medium);
    color: var(--color-text-primary);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

.base-upfile__file-size {
    font-size: var(--font-size-xs);
    color: var(--color-text-tertiary);
}

.base-upfile__file-remove {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 1.5rem;
    height: 1.5rem;
    background: none;
    border: none;
    color: var(--color-text-tertiary);
    cursor: pointer;
    border-radius: var(--border-radius-sm);
    transition: var(--transition-fast);
    flex-shrink: 0;
}

.base-upfile__file-remove:hover {
    background-color: var(--color-error-100);
    color: var(--color-error-600);
}

.base-upfile__file-remove-icon {
    width: 1rem;
    height: 1rem;
}

/* Error and description */
.base-upfile__error {
    margin-top: var(--spacing-sm);
    font-size: var(--font-size-sm);
    color: var(--color-error-600);
}

.base-upfile__description {
    margin-top: var(--spacing-sm);
    font-size: var(--font-size-sm);
    color: var(--color-text-tertiary);
}

/* Error state */
.base-upfile--error .base-upfile__container {
    border-color: var(--color-error-500);
}

/* Green hacker theme */
[data-theme="green-hacker"] .base-upfile__container,
.green-hacker .base-upfile__container {
    border-color: var(--color-hacker-green-dark);
    background-color: var(--color-hacker-black);
}

[data-theme="green-hacker"] .base-upfile__container:hover:not(.base-upfile__container--disabled),
.green-hacker .base-upfile__container:hover:not(.base-upfile__container--disabled) {
    border-color: var(--color-hacker-green-primary);
    background-color: rgba(0, 255, 0, 0.05);
}

[data-theme="green-hacker"] .base-upfile__container--uploading,
.green-hacker .base-upfile__container--uploading {
    border-color: var(--color-hacker-green-primary);
    background-color: rgba(0, 255, 0, 0.02);
}

[data-theme="green-hacker"] .base-upfile__icon,
.green-hacker .base-upfile__icon {
    color: var(--color-hacker-green-secondary);
}

[data-theme="green-hacker"] .base-upfile__loading-icon,
.green-hacker .base-upfile__loading-icon {
    color: var(--color-hacker-green-primary);
}

[data-theme="green-hacker"] .base-upfile__primary-text,
.green-hacker .base-upfile__primary-text {
    color: var(--color-hacker-green-primary);
}

[data-theme="green-hacker"] .base-upfile__upload-status,
.green-hacker .base-upfile__upload-status {
    color: var(--color-hacker-green-primary);
}

[data-theme="green-hacker"] .base-upfile__progress-bar,
.green-hacker .base-upfile__progress-bar {
    background-color: var(--color-hacker-green-primary);
}

[data-theme="green-hacker"] .base-upfile__uploading-file-progress-bar,
.green-hacker .base-upfile__uploading-file-progress-bar {
    background-color: var(--color-hacker-green-primary);
}

[data-theme="green-hacker"] .base-upfile__file,
.green-hacker .base-upfile__file {
    background-color: var(--color-hacker-darker);
    border-color: var(--color-hacker-green-dark);
}

[data-theme="green-hacker"] .base-upfile__uploading-file,
.green-hacker .base-upfile__uploading-file {
    background-color: var(--color-hacker-darker);
    border-color: var(--color-hacker-green-dark);
}

/* Responsive design */
@media (max-width: 768px) {

    .base-upfile__container--lg,
    .base-upfile__container--md {
        padding: var(--spacing-lg);
    }

    .base-upfile__icon-element {
        width: 2.5rem;
        height: 2.5rem;
    }

    .base-upfile__spinner {
        width: 2.5rem;
        height: 2.5rem;
    }

    .base-upfile__file {
        padding: var(--spacing-sm);
    }

    .base-upfile__file-details {
        gap: var(--spacing-xs);
    }

    .base-upfile__uploading-file {
        padding: var(--spacing-sm);
    }

    .base-upfile__uploading-file-details {
        gap: var(--spacing-xs);
    }
}

/* Reduced motion */
@media (prefers-reduced-motion: reduce) {

    .base-upfile__container,
    .base-upfile__file,
    .base-upfile__file-remove,
    .base-upfile__progress-bar,
    .base-upfile__uploading-file-progress-bar,
    .base-upfile__spinner {
        transition: none;
        animation: none;
    }
}
</style>