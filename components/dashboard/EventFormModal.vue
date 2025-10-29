<template>
    <BaseModal :model-value="modelValue"
        :title="isEditMode ? t('dashboard.events.dialog.editTitle') : t('dashboard.events.dialog.createTitle')"
        size="xl" :show-footer="true" :cancel-text="t('common.cancel')"
        :confirm-text="isEditMode ? t('common.update') : t('common.create')" :loading="saving" @confirm="handleSave"
        @cancel="handleCancel" @close="handleClose" @update:model-value="handleUpdateModelValue">
        <div class="event-form">
            <!-- Basic Information Section -->
            <div class="form-section">
                <h3 class="section-title">{{ t('dashboard.events.form.basicInfo') }}</h3>

                <div class="form-row">
                    <div class="form-field">
                        <label for="title" class="form-label">{{ t('dashboard.events.form.title') }} *</label>
                        <InputText id="title" v-model="form.title"
                            :placeholder="t('dashboard.events.form.titlePlaceholder')" class="w-full"
                            :class="{ 'p-invalid': formErrors.title }" />
                        <small v-if="formErrors.title" class="p-error">{{ formErrors.title }}</small>
                    </div>
                </div>

                <div class="form-row">
                    <div class="form-field">
                        <label for="category" class="form-label">{{ t('dashboard.events.form.category') }} *</label>
                        <Dropdown id="category" v-model="form.category" :options="categoryOptions" option-label="label"
                            option-value="value" :placeholder="t('dashboard.events.form.categoryPlaceholder')"
                            class="w-full" :class="{ 'p-invalid': formErrors.category }" />
                        <small v-if="formErrors.category" class="p-error">{{ formErrors.category }}</small>
                    </div>
                </div>

                <div class="form-row">
                    <div class="form-field">
                        <label for="thumbnail" class="form-label">{{ t('dashboard.events.form.thumbnail') }}</label>
                        <div class="thumbnail-upload">
                            <div v-if="form.thumbnail_url" class="thumbnail-preview">
                                <Image :src="form.thumbnail_url" :alt="form.title" width="100" height="100"
                                    class="thumbnail-image" preview />
                                <Button icon="pi pi-trash" class="p-button-text p-button-danger p-button-sm"
                                    @click="removeThumbnail" :aria-label="t('dashboard.events.form.removeThumbnail')" />
                            </div>
                            <FileUpload v-else mode="basic" :auto="true" accept="image/*" :max-file-size="5000000"
                                @select="onThumbnailSelect" :choose-label="t('dashboard.events.form.chooseThumbnail')"
                                class="w-full" />
                        </div>
                        <small class="form-help">{{ t('dashboard.events.form.thumbnailHelp') }}</small>
                    </div>
                </div>
            </div>

            <!-- Date & Time Section -->
            <div class="form-section">
                <h3 class="section-title">{{ t('dashboard.events.form.dateTime') }}</h3>

                <div class="form-row">
                    <div class="form-field">
                        <label for="start_date" class="form-label">{{ t('dashboard.events.form.startDate') }} *</label>
                        <Calendar id="start_date" v-model="startDate" :show-icon="true" :show-time="true"
                            :placeholder="t('dashboard.events.form.startDatePlaceholder')" class="w-full"
                            :class="{ 'p-invalid': formErrors.start_date }" />
                        <small v-if="formErrors.start_date" class="p-error">{{ formErrors.start_date }}</small>
                    </div>
                </div>

                <div class="form-row">
                    <div class="form-field">
                        <label for="end_date" class="form-label">{{ t('dashboard.events.form.endDate') }} *</label>
                        <Calendar id="end_date" v-model="endDate" :show-icon="true" :show-time="true"
                            :placeholder="t('dashboard.events.form.endDatePlaceholder')" class="w-full"
                            :class="{ 'p-invalid': formErrors.end_date }" />
                        <small v-if="formErrors.end_date" class="p-error">{{ formErrors.end_date }}</small>
                    </div>
                </div>
            </div>

            <!-- Content Section -->
            <div class="form-section">
                <h3 class="section-title">{{ t('dashboard.events.form.content') }}</h3>

                <div class="form-row">
                    <div class="form-field">
                        <label for="info" class="form-label">{{ t('dashboard.events.form.description') }} *</label>
                        <Textarea id="info" v-model="form.info"
                            :placeholder="t('dashboard.events.form.descriptionPlaceholder')" rows="6" class="w-full"
                            :class="{ 'p-invalid': formErrors.info }" />
                        <small v-if="formErrors.info" class="p-error">{{ formErrors.info }}</small>
                        <small class="form-help">{{ t('dashboard.events.form.descriptionHelp') }}</small>
                    </div>
                </div>

                <div class="form-row">
                    <div class="form-field">
                        <label for="tags" class="form-label">{{ t('dashboard.events.form.tags') }}</label>
                        <MultiSelect id="tags" v-model="form.tags" :options="tagOptions"
                            :placeholder="t('dashboard.events.form.tagsPlaceholder')" class="w-full" />
                        <small class="form-help">{{ t('dashboard.events.form.tagsHelp') }}</small>
                    </div>
                </div>
            </div>

            <!-- Settings Section -->
            <div class="form-section">
                <h3 class="section-title">{{ t('dashboard.events.form.settings') }}</h3>

                <div class="form-row">
                    <div class="form-field">
                        <div class="checkbox-field">
                            <Checkbox id="is_published" v-model="form.is_published" :binary="true" />
                            <label for="is_published" class="checkbox-label">
                                {{ t('dashboard.events.form.publish') }}
                            </label>
                        </div>
                        <small class="form-help">{{ t('dashboard.events.form.publishHelp') }}</small>
                    </div>
                </div>
            </div>
        </div>
    </BaseModal>
</template>

<script setup lang="ts">
import type { EventResponse, EventCreate, EventUpdate } from '~/types/apiTypes'

interface Props {
    modelValue: boolean
    event?: EventResponse | null
    saving?: boolean
    categoryOptions?: Array<{ label: string; value: string }>
}

interface Emits {
    (e: 'update:modelValue', value: boolean): void
    (e: 'save', data: EventCreate | EventUpdate): void
    (e: 'cancel'): void
}

const props = withDefaults(defineProps<Props>(), {
    modelValue: false,
    event: null,
    saving: false,
    categoryOptions: () => []
})

const emit = defineEmits<Emits>()

// Composables
const { t } = useI18n()

// Reactive data
const isEditMode = computed(() => !!props.event)

// Date fields for Calendar components
const startDate = ref<Date | null>(null)
const endDate = ref<Date | null>(null)

// Form data
const form = reactive({
    title: '',
    category: '',
    thumbnail_url: '',
    info: '',
    tags: [] as string[],
    is_published: false
})

const formErrors = reactive({
    title: '',
    category: '',
    start_date: '',
    end_date: '',
    info: ''
})

// Tag options
const tagOptions = [
    { label: 'Hackathon', value: 'hackathon' },
    { label: 'Workshop', value: 'workshop' },
    { label: 'Competition', value: 'competition' },
    { label: 'Networking', value: 'networking' },
    { label: 'Conference', value: 'conference' },
    { label: 'Meetup', value: 'meetup' },
    { label: 'Seminar', value: 'seminar' },
    { label: 'Training', value: 'training' }
]

// Methods
const handleUpdateModelValue = (value: boolean) => {
    emit('update:modelValue', value)
}

const handleSave = () => {
    if (!validateForm()) return

    const eventData = {
        title: form.title,
        category: form.category,
        thumbnail_url: form.thumbnail_url,
        start_date: startDate.value ? startDate.value.toISOString() : null,
        end_date: endDate.value ? endDate.value.toISOString() : null,
        info: form.info ? JSON.parse(form.info) : {},
        tags: form.tags.reduce((acc, tag) => {
            acc[tag] = true
            return acc
        }, {} as Record<string, unknown>),
        is_published: form.is_published
    }

    emit('save', eventData)
}

const handleCancel = () => {
    emit('cancel')
}

const handleClose = () => {
    emit('update:modelValue', false)
}

const onThumbnailSelect = (event: { files: File[] }) => {
    if (event.files.length > 0) {
        // TODO: Implement file upload to server
        const file = event.files[0]
        const reader = new FileReader()
        reader.onload = (e) => {
            form.thumbnail_url = e.target?.result as string
        }
        reader.readAsDataURL(file)
    }
}

const removeThumbnail = () => {
    form.thumbnail_url = ''
}

const validateForm = () => {
    let isValid = true

    // Reset errors
    Object.keys(formErrors).forEach(key => {
        formErrors[key as keyof typeof formErrors] = ''
    })

    if (!form.title.trim()) {
        formErrors.title = t('dashboard.events.validation.titleRequired')
        isValid = false
    }

    if (!form.category) {
        formErrors.category = t('dashboard.events.validation.categoryRequired')
        isValid = false
    }

    if (!startDate.value) {
        formErrors.start_date = t('dashboard.events.validation.startDateRequired')
        isValid = false
    }

    if (!endDate.value) {
        formErrors.end_date = t('dashboard.events.validation.endDateRequired')
        isValid = false
    } else if (startDate.value && endDate.value && endDate.value <= startDate.value) {
        formErrors.end_date = t('dashboard.events.validation.endDateAfterStart')
        isValid = false
    }

    if (!form.info.trim()) {
        formErrors.info = t('dashboard.events.validation.descriptionRequired')
        isValid = false
    }

    return isValid
}

const resetForm = () => {
    form.title = ''
    form.category = ''
    form.thumbnail_url = ''
    form.info = ''
    form.tags = []
    form.is_published = false
    startDate.value = null
    endDate.value = null
    Object.keys(formErrors).forEach(key => {
        formErrors[key as keyof typeof formErrors] = ''
    })
}

const populateForm = (event: EventResponse) => {
    form.title = event.title || ''
    form.category = event.category || ''
    form.thumbnail_url = event.thumbnail_url || ''
    form.info = event.info ? JSON.stringify(event.info, null, 2) : ''
    form.tags = event.tags ? Object.keys(event.tags) : []
    form.is_published = event.is_published || false
    startDate.value = event.start_date ? new Date(event.start_date) : null
    endDate.value = event.end_date ? new Date(event.end_date) : null
}

// Watchers
watch(() => props.modelValue, (newValue) => {
    if (newValue) {
        if (props.event) {
            populateForm(props.event)
        } else {
            resetForm()
        }
    }
})

watch(() => props.event, (newEvent) => {
    if (newEvent && props.modelValue) {
        populateForm(newEvent)
    }
})
</script>

<style scoped>
.event-form {
    padding: 1rem 0;
}

.form-section {
    margin-bottom: 2rem;
}

.section-title {
    font-size: 1.25rem;
    font-weight: 600;
    color: var(--color-text-primary);
    margin-bottom: 1rem;
    padding-bottom: 0.5rem;
    border-bottom: 1px solid var(--color-border-primary);
}

.form-row {
    margin-bottom: 1.5rem;
}

.form-field {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
}

.form-label {
    font-weight: 600;
    color: var(--color-text-primary);
}

.form-help {
    color: var(--color-text-secondary);
    font-size: 0.875rem;
}

.checkbox-field {
    display: flex;
    align-items: center;
    gap: 0.5rem;
}

.checkbox-label {
    font-weight: 500;
    color: var(--color-text-primary);
    cursor: pointer;
}

.thumbnail-upload {
    display: flex;
    flex-direction: column;
    gap: 1rem;
}

.thumbnail-preview {
    display: flex;
    align-items: center;
    gap: 1rem;
    padding: 1rem;
    border: 1px solid var(--color-border-primary);
    border-radius: 8px;
    background-color: var(--color-bg-secondary);
}

.thumbnail-image {
    border-radius: 8px;
    object-fit: cover;
}

/* Responsive Design */
@media (max-width: 768px) {
    .event-form {
        padding: 0.5rem 0;
    }

    .form-section {
        margin-bottom: 1.5rem;
    }

    .section-title {
        font-size: 1.1rem;
    }

    .thumbnail-preview {
        flex-direction: column;
        align-items: flex-start;
    }
}
</style>