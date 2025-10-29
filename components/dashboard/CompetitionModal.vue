<template>
    <BaseModal :model-value="modelValue"
        :title="isEditMode ? t('dashboard.competitions.dialog.editTitle') : t('dashboard.competitions.dialog.createTitle')"
        size="xl" :show-footer="true" :cancel-text="t('common.cancel')"
        :confirm-text="isEditMode ? t('common.update') : t('common.create')" :loading="saving" @confirm="handleSave"
        @cancel="handleCancel" @close="handleClose" @update:model-value="handleUpdateModelValue">
        <div class="competition-form">
            <!-- Basic Information Section -->
            <div class="form-section">
                <h3 class="section-title">{{ t('dashboard.competitions.form.basicInfo') }}</h3>

                <div class="form-row">
                    <div class="form-field">
                        <label for="title" class="form-label">{{ t('dashboard.competitions.form.title') }} *</label>
                        <InputText id="title" v-model="form.title"
                            :placeholder="t('dashboard.competitions.form.titlePlaceholder')" class="w-full"
                            :class="{ 'p-invalid': formErrors.title }" />
                        <small v-if="formErrors.title" class="p-error">{{ formErrors.title }}</small>
                    </div>
                </div>

                <div class="form-row">
                    <div class="form-field">
                        <label for="subtitle" class="form-label">{{ t('dashboard.competitions.form.subtitle') }}</label>
                        <InputText id="subtitle" v-model="form.subtitle"
                            :placeholder="t('dashboard.competitions.form.subtitlePlaceholder')" class="w-full" />
                    </div>
                </div>

                <div class="form-row">
                    <div class="form-field">
                        <label for="short_description" class="form-label">{{
                            t('dashboard.competitions.form.shortDescription') }}</label>
                        <Textarea id="short_description" v-model="form.short_description"
                            :placeholder="t('dashboard.competitions.form.shortDescriptionPlaceholder')" rows="3"
                            class="w-full" />
                    </div>
                </div>

                <div class="form-row">
                    <div class="form-field">
                        <label for="description" class="form-label">{{ t('dashboard.competitions.form.description') }}
                            *</label>
                        <BaseMarkdownEditor v-model="form.description"
                            :placeholder="t('dashboard.competitions.form.descriptionPlaceholder')"
                            :class="{ 'p-invalid': formErrors.description }" />
                        <small v-if="formErrors.description" class="p-error">{{ formErrors.description }}</small>
                    </div>
                </div>
            </div>

            <!-- Media Section -->
            <div class="form-section">
                <h3 class="section-title">{{ t('dashboard.competitions.form.media') }}</h3>

                <div class="form-row">
                    <div class="form-field">
                        <label for="hero_image" class="form-label">{{ t('dashboard.competitions.form.heroImage') }}
                            *</label>
                        <BaseUpfile v-model="heroImageUrl" :accepted-types="'image/*'" :max-file-size="5000000"
                            :primary-text="t('dashboard.competitions.form.chooseHeroImage')"
                            :secondary-text="t('dashboard.competitions.form.heroImageHelp')"
                            upload-folder="competition-hero-images" :is-public="true" @change="onHeroImageSelect" />
                        <small v-if="formErrors.hero_image" class="p-error">{{ formErrors.hero_image }}</small>
                    </div>
                </div>
            </div>

            <!-- Competition Details Section -->
            <div class="form-section">
                <h3 class="section-title">{{ t('dashboard.competitions.form.competitionDetails') }}</h3>

                <div class="form-row two-columns">
                    <div class="form-field">
                        <label for="category" class="form-label">{{ t('dashboard.competitions.form.category') }}
                            *</label>
                        <Dropdown id="category" v-model="form.category" :options="categoryOptions" option-label="label"
                            option-value="value" :placeholder="t('dashboard.competitions.form.categoryPlaceholder')"
                            class="w-full" :class="{ 'p-invalid': formErrors.category }" />
                        <small v-if="formErrors.category" class="p-error">{{ formErrors.category }}</small>
                    </div>

                    <div class="form-field">
                        <label for="difficulty" class="form-label">{{ t('dashboard.competitions.form.difficulty')
                            }}</label>
                        <Dropdown id="difficulty" v-model="form.difficulty" :options="difficultyOptions"
                            option-label="label" option-value="value"
                            :placeholder="t('dashboard.competitions.form.difficultyPlaceholder')" class="w-full" />
                    </div>
                </div>

                <div class="form-row two-columns">
                    <div class="form-field">
                        <label for="status" class="form-label">{{ t('dashboard.competitions.form.status') }} *</label>
                        <Dropdown id="status" v-model="form.status" :options="statusOptions" option-label="label"
                            option-value="value" :placeholder="t('dashboard.competitions.form.statusPlaceholder')"
                            class="w-full" :class="{ 'p-invalid': formErrors.status }" />
                        <small v-if="formErrors.status" class="p-error">{{ formErrors.status }}</small>
                    </div>

                    <div class="form-field">
                        <label for="is_online" class="form-label">{{ t('dashboard.competitions.form.isOnline')
                            }}</label>
                        <div class="checkbox-field">
                            <Checkbox id="is_online" v-model="form.is_online" :binary="true" />
                            <label for="is_online" class="checkbox-label">
                                {{ t('dashboard.competitions.form.isOnlineLabel') }}
                            </label>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Dates Section -->
            <div class="form-section">
                <h3 class="section-title">{{ t('dashboard.competitions.form.dates') }}</h3>

                <div class="form-row two-columns">
                    <div class="form-field">
                        <label for="start_date" class="form-label">{{ t('dashboard.competitions.form.startDate') }}
                            *</label>
                        <Calendar id="start_date" v-model="startDate" :show-icon="true" :show-time="true"
                            :placeholder="t('dashboard.competitions.form.startDatePlaceholder')" class="w-full"
                            :class="{ 'p-invalid': formErrors.start_date }" />
                        <small v-if="formErrors.start_date" class="p-error">{{ formErrors.start_date }}</small>
                    </div>

                    <div class="form-field">
                        <label for="end_date" class="form-label">{{ t('dashboard.competitions.form.endDate') }}
                            *</label>
                        <Calendar id="end_date" v-model="endDate" :show-icon="true" :show-time="true"
                            :placeholder="t('dashboard.competitions.form.endDatePlaceholder')" class="w-full"
                            :class="{ 'p-invalid': formErrors.end_date }" />
                        <small v-if="formErrors.end_date" class="p-error">{{ formErrors.end_date }}</small>
                    </div>
                </div>

                <div class="form-row two-columns">
                    <div class="form-field">
                        <label for="registration_start_date" class="form-label">{{
                            t('dashboard.competitions.form.registrationStartDate') }}</label>
                        <Calendar id="registration_start_date" v-model="registrationStartDate" :show-icon="true"
                            :show-time="true"
                            :placeholder="t('dashboard.competitions.form.registrationStartDatePlaceholder')"
                            class="w-full" />
                    </div>

                    <div class="form-field">
                        <label for="registration_end_date" class="form-label">{{
                            t('dashboard.competitions.form.registrationEndDate') }}</label>
                        <Calendar id="registration_end_date" v-model="registrationEndDate" :show-icon="true"
                            :show-time="true"
                            :placeholder="t('dashboard.competitions.form.registrationEndDatePlaceholder')"
                            class="w-full" />
                    </div>
                </div>

                <div class="form-row">
                    <div class="form-field">
                        <label for="submission_deadline" class="form-label">{{
                            t('dashboard.competitions.form.submissionDeadline') }}</label>
                        <Calendar id="submission_deadline" v-model="submissionDeadline" :show-icon="true"
                            :show-time="true"
                            :placeholder="t('dashboard.competitions.form.submissionDeadlinePlaceholder')"
                            class="w-full" />
                    </div>
                </div>
            </div>

            <!-- Settings Section -->
            <div class="form-section">
                <h3 class="section-title">{{ t('dashboard.competitions.form.settings') }}</h3>

                <div class="form-row two-columns">
                    <div class="form-field">
                        <div class="checkbox-field">
                            <Checkbox id="is_published" v-model="form.is_published" :binary="true" />
                            <label for="is_published" class="checkbox-label">
                                {{ t('dashboard.competitions.form.publish') }}
                            </label>
                        </div>
                    </div>

                    <div class="form-field">
                        <div class="checkbox-field">
                            <Checkbox id="is_featured" v-model="form.is_featured" :binary="true" />
                            <label for="is_featured" class="checkbox-label">
                                {{ t('dashboard.competitions.form.featured') }}
                            </label>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Media & Content Section -->
            <div class="form-section">
                <h3 class="section-title">{{ t('dashboard.competitions.form.mediaContent') }}</h3>

                <div class="form-row">
                    <div class="form-field">
                        <label for="video" class="form-label">{{ t('dashboard.competitions.form.video') }}</label>
                        <InputText id="video" v-model="form.info!.video"
                            :placeholder="t('dashboard.competitions.form.videoPlaceholder')" class="w-full" />
                    </div>
                </div>

                <div class="form-row">
                    <div class="form-field">
                        <label for="gallery" class="form-label">{{ t('dashboard.competitions.form.gallery') }}</label>
                        <BaseUpfile v-model="galleryUrls" :accepted-types="'image/*'" :max-file-size="5000000"
                            :primary-text="t('dashboard.competitions.form.chooseImages')"
                            :secondary-text="t('dashboard.competitions.form.galleryHelp')"
                            upload-folder="competition-gallery" :is-public="true" :multiple="true"
                            @change="onGallerySelect" />
                    </div>
                </div>

                <div class="form-row">
                    <div class="form-field">
                        <label for="tags" class="form-label">{{ t('dashboard.competitions.form.tags') }}</label>
                        <InputText id="tags" v-model="tagsInput"
                            :placeholder="t('dashboard.competitions.form.tagsPlaceholder')" class="w-full"
                            @keydown.enter.prevent="addTag" />
                        <div v-if="form.info && form.info.tags && form.info.tags.length > 0"
                            class="tags-container mt-2">
                            <span v-for="(tag, index) in form.info.tags" :key="index" class="tag-item">
                                {{ tag }}
                                <button type="button" @click="removeTag(index)" class="tag-remove">
                                    <Icon name="heroicons:x-mark" class="w-3 h-3" />
                                </button>
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Prizes Section -->
            <div class="form-section">
                <h3 class="section-title">{{ t('dashboard.competitions.form.prizes') }}</h3>

                <div class="prizes-list">
                    <div v-for="(prize, index) in form.info!.prizes" :key="index" class="prize-item">
                        <div class="prize-header">
                            <h4>{{ t('dashboard.competitions.form.prize') }} {{ index + 1 }}</h4>
                            <BaseButton variant="outline" severity="danger" size="sm" @click="removePrize(index)"
                                :disabled="form.info!.prizes.length <= 1">
                                {{ t('common.remove') }}
                            </BaseButton>
                        </div>

                        <div class="form-row two-columns">
                            <div class="form-field">
                                <label class="form-label">{{ t('dashboard.competitions.form.prizeTitle') }}</label>
                                <InputText v-model="prize.title"
                                    :placeholder="t('dashboard.competitions.form.prizeTitlePlaceholder')"
                                    class="w-full" />
                            </div>
                            <div class="form-field">
                                <label class="form-label">{{ t('dashboard.competitions.form.prizeAmount') }}</label>
                                <InputText v-model="prize.amount"
                                    :placeholder="t('dashboard.competitions.form.prizeAmountPlaceholder')"
                                    class="w-full" />
                            </div>
                        </div>

                        <div class="form-row two-columns">
                            <div class="form-field">
                                <label class="form-label">{{ t('dashboard.competitions.form.prizeType') }}</label>
                                <Dropdown v-model="prize.type" :options="prizeTypeOptions" option-label="label"
                                    option-value="value"
                                    :placeholder="t('dashboard.competitions.form.prizeTypePlaceholder')"
                                    class="w-full" />
                            </div>
                            <div class="form-field">
                                <label class="form-label">{{ t('dashboard.competitions.form.prizeOrder') }}</label>
                                <InputNumber v-model="prize.order" :min="0" class="w-full" />
                            </div>
                        </div>

                        <div class="form-row">
                            <div class="form-field">
                                <label class="form-label">{{ t('dashboard.competitions.form.prizeDescription')
                                    }}</label>
                                <BaseMarkdownEditor v-model="prize.description"
                                    :placeholder="t('dashboard.competitions.form.prizeDescriptionPlaceholder')" />
                            </div>
                        </div>
                    </div>
                </div>

                <BaseButton variant="outline" @click="addPrize" class="mt-4">
                    {{ t('dashboard.competitions.form.addPrize') }}
                </BaseButton>
            </div>

            <!-- Timeline Section -->
            <div class="form-section">
                <h3 class="section-title">{{ t('dashboard.competitions.form.timeline') }}</h3>

                <div class="timeline-list">
                    <div v-for="(item, index) in form.info!.timeline" :key="index" class="timeline-item">
                        <div class="timeline-header">
                            <h4>{{ t('dashboard.competitions.form.timelineItem') }} {{ index + 1 }}</h4>
                            <BaseButton variant="outline" severity="danger" size="sm"
                                @click="removeTimelineItem(index)">
                                {{ t('common.remove') }}
                            </BaseButton>
                        </div>

                        <div class="form-row two-columns">
                            <div class="form-field">
                                <label class="form-label">{{ t('dashboard.competitions.form.timelineDate') }}</label>
                                <InputText v-model="item.date"
                                    :placeholder="t('dashboard.competitions.form.timelineDatePlaceholder')"
                                    class="w-full" />
                            </div>
                            <div class="form-field">
                                <label class="form-label">{{ t('dashboard.competitions.form.timelineTime') }}</label>
                                <InputText v-model="item.time"
                                    :placeholder="t('dashboard.competitions.form.timelineTimePlaceholder')"
                                    class="w-full" />
                            </div>
                        </div>

                        <div class="form-row two-columns">
                            <div class="form-field">
                                <label class="form-label">{{ t('dashboard.competitions.form.timelineTitle') }}</label>
                                <InputText v-model="item.title"
                                    :placeholder="t('dashboard.competitions.form.timelineTitlePlaceholder')"
                                    class="w-full" />
                            </div>
                            <div class="form-field">
                                <label class="form-label">{{ t('dashboard.competitions.form.timelineVariant') }}</label>
                                <Dropdown v-model="item.variant" :options="timelineVariantOptions" option-label="label"
                                    option-value="value"
                                    :placeholder="t('dashboard.competitions.form.timelineVariantPlaceholder')"
                                    class="w-full" />
                            </div>
                        </div>

                        <div class="form-row">
                            <div class="form-field">
                                <label class="form-label">{{ t('dashboard.competitions.form.timelineDescription')
                                    }}</label>
                                <BaseMarkdownEditor v-model="item.description"
                                    :placeholder="t('dashboard.competitions.form.timelineDescriptionPlaceholder')" />
                            </div>
                        </div>
                    </div>
                </div>

                <BaseButton variant="outline" @click="addTimelineItem" class="mt-4">
                    {{ t('dashboard.competitions.form.addTimelineItem') }}
                </BaseButton>
            </div>

            <!-- Additional Information Section -->
            <div class="form-section">
                <h3 class="section-title">{{ t('dashboard.competitions.form.additionalInfo') }}</h3>

                <div class="form-row">
                    <div class="form-field">
                        <label for="requirements" class="form-label">{{ t('dashboard.competitions.form.requirements')
                        }}</label>
                        <BaseMarkdownEditor v-model="requirementsValue"
                            :placeholder="t('dashboard.competitions.form.requirementsPlaceholder')" />
                    </div>
                </div>

                <div class="form-row">
                    <div class="form-field">
                        <label for="rules" class="form-label">{{ t('dashboard.competitions.form.rules') }}</label>
                        <BaseMarkdownEditor v-model="rulesValue"
                            :placeholder="t('dashboard.competitions.form.rulesPlaceholder')" />
                    </div>
                </div>

                <div class="form-row">
                    <div class="form-field">
                        <label for="judging" class="form-label">{{ t('dashboard.competitions.form.judging') }}</label>
                        <BaseMarkdownEditor v-model="judgingValue"
                            :placeholder="t('dashboard.competitions.form.judgingPlaceholder')" />
                    </div>
                </div>

                <div class="form-row">
                    <div class="form-field">
                        <label for="eligibility" class="form-label">{{ t('dashboard.competitions.form.eligibility')
                            }}</label>
                        <BaseMarkdownEditor v-model="eligibilityValue"
                            :placeholder="t('dashboard.competitions.form.eligibilityPlaceholder')" />
                    </div>
                </div>
            </div>

            <!-- Location & Contact Section -->
            <div class="form-section">
                <h3 class="section-title">{{ t('dashboard.competitions.form.locationContact') }}</h3>

                <div class="form-row two-columns">
                    <div class="form-field">
                        <label for="location" class="form-label">{{ t('dashboard.competitions.form.location') }}</label>
                        <InputText id="location" v-model="form.info!.location"
                            :placeholder="t('dashboard.competitions.form.locationPlaceholder')" class="w-full" />
                    </div>

                    <div class="form-field">
                        <label for="venue" class="form-label">{{ t('dashboard.competitions.form.venue') }}</label>
                        <InputText id="venue" v-model="form.info!.venue"
                            :placeholder="t('dashboard.competitions.form.venuePlaceholder')" class="w-full" />
                    </div>
                </div>

                <div class="form-row two-columns">
                    <div class="form-field">
                        <label for="contact_email" class="form-label">{{ t('dashboard.competitions.form.contactEmail')
                        }}</label>
                        <InputText id="contact_email" v-model="form.info!.contact!.email" type="email"
                            :placeholder="t('dashboard.competitions.form.contactEmailPlaceholder')" class="w-full" />
                    </div>

                    <div class="form-field">
                        <label for="contact_phone" class="form-label">{{ t('dashboard.competitions.form.contactPhone')
                        }}</label>
                        <InputText id="contact_phone" v-model="form.info!.contact!.phone"
                            :placeholder="t('dashboard.competitions.form.contactPhonePlaceholder')" class="w-full" />
                    </div>
                </div>

                <div class="form-row">
                    <div class="form-field">
                        <label for="contact_website" class="form-label">{{
                            t('dashboard.competitions.form.contactWebsite') }}</label>
                        <InputText id="contact_website" v-model="form.info!.contact!.website" type="url"
                            :placeholder="t('dashboard.competitions.form.contactWebsitePlaceholder')" class="w-full" />
                    </div>
                </div>
            </div>

            <!-- Team & Organizer Section -->
            <div class="form-section">
                <h3 class="section-title">{{ t('dashboard.competitions.form.teamOrganizer') }}</h3>

                <div class="form-row two-columns">
                    <div class="form-field">
                        <label for="team_size_min" class="form-label">{{ t('dashboard.competitions.form.teamSizeMin')
                        }}</label>
                        <InputNumber id="team_size_min" v-model="form.info!.team_size!.min" :min="1" :max="20"
                            class="w-full" />
                    </div>

                    <div class="form-field">
                        <label for="team_size_max" class="form-label">{{ t('dashboard.competitions.form.teamSizeMax')
                        }}</label>
                        <InputNumber id="team_size_max" v-model="form.info!.team_size!.max" :min="1" :max="50"
                            class="w-full" />
                    </div>
                </div>

                <div class="form-row">
                    <div class="form-field">
                        <label for="organizer_name" class="form-label">{{ t('dashboard.competitions.form.organizerName')
                        }}</label>
                        <InputText id="organizer_name" v-model="form.info!.organizer!.name"
                            :placeholder="t('dashboard.competitions.form.organizerNamePlaceholder')" class="w-full" />
                    </div>
                </div>

                <div class="form-row">
                    <div class="form-field">
                        <label for="organizer_logo" class="form-label">{{ t('dashboard.competitions.form.organizerLogo')
                        }}</label>
                        <BaseUpfile v-model="form.info!.organizer!.logo" :accepted-types="'image/*'"
                            :max-file-size="2000000"
                            :primary-text="t('dashboard.competitions.form.chooseOrganizerLogo')"
                            :secondary-text="t('dashboard.competitions.form.organizerLogoHelp')"
                            upload-folder="organizer-logos" :is-public="true" />
                    </div>
                </div>

                <div class="form-row">
                    <div class="form-field">
                        <label for="organizer_description" class="form-label">{{
                            t('dashboard.competitions.form.organizerDescription') }}</label>
                        <Textarea id="organizer_description" v-model="form.info!.organizer!.description"
                            :placeholder="t('dashboard.competitions.form.organizerDescriptionPlaceholder')" rows="3"
                            class="w-full" />
                    </div>
                </div>

                <div class="form-row">
                    <div class="form-field">
                        <label for="organizer_website" class="form-label">{{
                            t('dashboard.competitions.form.organizerWebsite') }}</label>
                        <InputText id="organizer_website" v-model="form.info!.organizer!.website" type="url"
                            :placeholder="t('dashboard.competitions.form.organizerWebsitePlaceholder')"
                            class="w-full" />
                    </div>
                </div>
            </div>

            <!-- Sponsors Section -->
            <div class="form-section">
                <h3 class="section-title">{{ t('dashboard.competitions.form.sponsors') }}</h3>

                <div class="sponsors-list">
                    <div v-for="(sponsor, index) in form.info!.sponsors" :key="index" class="sponsor-item">
                        <div class="sponsor-header">
                            <h4>{{ t('dashboard.competitions.form.sponsor') }} {{ index + 1 }}</h4>
                            <BaseButton variant="outline" severity="danger" size="sm" @click="removeSponsor(index)">
                                {{ t('common.remove') }}
                            </BaseButton>
                        </div>

                        <div class="form-row two-columns">
                            <div class="form-field">
                                <label class="form-label">{{ t('dashboard.competitions.form.sponsorName') }}</label>
                                <InputText v-model="sponsor.name"
                                    :placeholder="t('dashboard.competitions.form.sponsorNamePlaceholder')"
                                    class="w-full" />
                            </div>
                            <div class="form-field">
                                <label class="form-label">{{ t('dashboard.competitions.form.sponsorTier') }}</label>
                                <Dropdown v-model="sponsor.tier" :options="sponsorTierOptions" option-label="label"
                                    option-value="value"
                                    :placeholder="t('dashboard.competitions.form.sponsorTierPlaceholder')"
                                    class="w-full" />
                            </div>
                        </div>

                        <div class="form-row two-columns">
                            <div class="form-field">
                                <label class="form-label">{{ t('dashboard.competitions.form.sponsorLogo') }}</label>
                                <BaseUpfile v-model="sponsor.logo" :accepted-types="'image/*'" :max-file-size="2000000"
                                    :primary-text="t('dashboard.competitions.form.chooseSponsorLogo')"
                                    upload-folder="sponsor-logos" :is-public="true" />
                            </div>
                            <div class="form-field">
                                <label class="form-label">{{ t('dashboard.competitions.form.sponsorUrl') }}</label>
                                <InputText v-model="sponsor.url" type="url"
                                    :placeholder="t('dashboard.competitions.form.sponsorUrlPlaceholder')"
                                    class="w-full" />
                            </div>
                        </div>
                    </div>
                </div>

                <BaseButton variant="outline" @click="addSponsor" class="mt-4">
                    {{ t('dashboard.competitions.form.addSponsor') }}
                </BaseButton>
            </div>

            <!-- Partners Section -->
            <div class="form-section">
                <h3 class="section-title">{{ t('dashboard.competitions.form.partners') }}</h3>

                <div class="partners-list">
                    <div v-for="(partner, index) in form.info!.partners" :key="index" class="partner-item">
                        <div class="partner-header">
                            <h4>{{ t('dashboard.competitions.form.partner') }} {{ index + 1 }}</h4>
                            <BaseButton variant="outline" severity="danger" size="sm" @click="removePartner(index)">
                                {{ t('common.remove') }}
                            </BaseButton>
                        </div>

                        <div class="form-row two-columns">
                            <div class="form-field">
                                <label class="form-label">{{ t('dashboard.competitions.form.partnerName') }}</label>
                                <InputText v-model="partner.name"
                                    :placeholder="t('dashboard.competitions.form.partnerNamePlaceholder')"
                                    class="w-full" />
                            </div>
                            <div class="form-field">
                                <label class="form-label">{{ t('dashboard.competitions.form.partnerLogo') }}</label>
                                <BaseUpfile v-model="partner.logo" :accepted-types="'image/*'" :max-file-size="2000000"
                                    :primary-text="t('dashboard.competitions.form.choosePartnerLogo')"
                                    upload-folder="partner-logos" :is-public="true" />
                            </div>
                        </div>

                        <div class="form-row two-columns">
                            <div class="form-field">
                                <label class="form-label">{{ t('dashboard.competitions.form.partnerUrl') }}</label>
                                <InputText v-model="partner.url" type="url"
                                    :placeholder="t('dashboard.competitions.form.partnerUrlPlaceholder')"
                                    class="w-full" />
                            </div>
                            <div class="form-field">
                                <label class="form-label">{{ t('dashboard.competitions.form.partnerDescription')
                                }}</label>
                                <BaseMarkdownEditor v-model="partner.description"
                                    :placeholder="t('dashboard.competitions.form.partnerDescriptionPlaceholder')" />
                            </div>
                        </div>
                    </div>
                </div>

                <BaseButton variant="outline" @click="addPartner" class="mt-4">
                    {{ t('dashboard.competitions.form.addPartner') }}
                </BaseButton>
            </div>

            <!-- Meta Information Section -->
            <div class="form-section">
                <h3 class="section-title">{{ t('dashboard.competitions.form.seoMeta') }}</h3>

                <div class="form-row">
                    <div class="form-field">
                        <label class="form-label">{{ t('dashboard.competitions.form.metaTitle') }}</label>
                        <InputText v-model="form.info!.meta!.title"
                            :placeholder="t('dashboard.competitions.form.metaTitlePlaceholder')" class="w-full" />
                    </div>
                </div>

                <div class="form-row">
                    <div class="form-field">
                        <label class="form-label">{{ t('dashboard.competitions.form.metaDescription') }}</label>
                        <Textarea v-model="form.info!.meta!.description"
                            :placeholder="t('dashboard.competitions.form.metaDescriptionPlaceholder')" rows="3"
                            class="w-full" />
                    </div>
                </div>

                <div class="form-row">
                    <div class="form-field">
                        <label class="form-label">{{ t('dashboard.competitions.form.metaKeywords') }}</label>
                        <InputText v-model="metaKeywordsInput"
                            :placeholder="t('dashboard.competitions.form.metaKeywordsPlaceholder')" class="w-full"
                            @keydown.enter.prevent="addMetaKeyword" />
                        <div v-if="form.info && form.info.meta && form.info.meta.keywords.length > 0"
                            class="tags-container mt-2">
                            <span v-for="(keyword, index) in form.info.meta.keywords" :key="index" class="tag-item">
                                {{ keyword }}
                                <button type="button" @click="removeMetaKeyword(index)" class="tag-remove">
                                    <Icon name="heroicons:x-mark" class="w-3 h-3" />
                                </button>
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </BaseModal>
</template>

<script setup lang="ts">
import { ref, reactive, computed, watch } from 'vue'
import type {
    CompetitionResponse,
    CompetitionCreate,
    CompetitionUpdate,
    CompetitionStatus,
    DifficultyLevel
} from '~/types/apiTypes'

interface Props {
    modelValue: boolean
    competition?: CompetitionResponse | null
    saving?: boolean
}

interface Emits {
    (e: 'update:modelValue', value: boolean): void
    (e: 'save', data: CompetitionCreate | CompetitionUpdate): void
    (e: 'cancel'): void
}

const props = withDefaults(defineProps<Props>(), {
    modelValue: false,
    competition: null,
    saving: false
})

const emit = defineEmits<Emits>()

// Composables
const { t } = useI18n()

// Reactive data
const heroImageUrl = ref<string | null>(null)
const galleryUrls = ref<string[]>([])
const tagsInput = ref<string>('')
const metaKeywordsInput = ref<string>('')

// Date fields for Calendar components - these will be separate from form dates
const startDate = ref<Date | null>(null)
const endDate = ref<Date | null>(null)
const registrationStartDate = ref<Date | null>(null)
const registrationEndDate = ref<Date | null>(null)
const submissionDeadline = ref<Date | null>(null)

// Form data using CompetitionCreate type directly with proper initialization
const getDefaultForm = (): CompetitionCreate => ({
    title: '',
    subtitle: null,
    description: '',
    short_description: null,
    hero_image: '',
    status: 'draft',
    start_date: '',
    end_date: '',
    registration_start_date: null,
    registration_end_date: null,
    submission_deadline: null,
    category: '',
    difficulty: null,
    is_online: false,
    is_published: false,
    is_featured: false,
    info: {
        gallery: null,
        video: null,
        organizer: {
            name: '',
            logo: '',
            description: '',
            website: null
        },
        stats: null,
        requirements: '',
        rules: '',
        judging: '',
        eligibility: '',
        meta: {
            title: '',
            description: '',
            keywords: [],
            og_image: null,
            twitter_card: null
        },
        team_size: {
            min: 1,
            max: 5
        },
        tags: [],
        location: null,
        venue: null,
        contact: {
            email: null,
            phone: null,
            website: null,
            social: null
        },
        prizes: [],
        timeline: [],
        sections: [],
        sponsors: [],
        partners: []
    }
})

const form = reactive<CompetitionCreate>(getDefaultForm())

// Form errors
const formErrors = reactive({
    title: '',
    description: '',
    hero_image: '',
    status: '',
    start_date: '',
    end_date: '',
    category: ''
})

// Computed
const isEditMode = computed(() => !!props.competition)

// Computed properties for markdown editors to ensure string values
const requirementsValue = computed({
    get: () => form.info!.requirements || '',
    set: (value: string) => { form.info!.requirements = value }
})

const rulesValue = computed({
    get: () => form.info!.rules || '',
    set: (value: string) => { form.info!.rules = value }
})

const judgingValue = computed({
    get: () => form.info!.judging || '',
    set: (value: string) => { form.info!.judging = value }
})

const eligibilityValue = computed({
    get: () => form.info!.eligibility || '',
    set: (value: string) => { form.info!.eligibility = value }
})



// Options for dropdowns
const statusOptions = [
    { label: t('dashboard.competitions.status.draft'), value: 'draft' as CompetitionStatus },
    { label: t('dashboard.competitions.status.upcoming'), value: 'upcoming' as CompetitionStatus },
    { label: t('dashboard.competitions.status.registration'), value: 'registration' as CompetitionStatus },
    { label: t('dashboard.competitions.status.active'), value: 'active' as CompetitionStatus },
    { label: t('dashboard.competitions.status.judging'), value: 'judging' as CompetitionStatus },
    { label: t('dashboard.competitions.status.completed'), value: 'completed' as CompetitionStatus },
    { label: t('dashboard.competitions.status.cancelled'), value: 'cancelled' as CompetitionStatus }
]

const difficultyOptions = [
    { label: t('dashboard.competitions.difficulty.beginner'), value: 'beginner' as DifficultyLevel },
    { label: t('dashboard.competitions.difficulty.intermediate'), value: 'intermediate' as DifficultyLevel },
    { label: t('dashboard.competitions.difficulty.advanced'), value: 'advanced' as DifficultyLevel },
    { label: t('dashboard.competitions.difficulty.expert'), value: 'expert' as DifficultyLevel }
]

const categoryOptions = ref([
    { label: t('dashboard.competitions.categories.hackathon'), value: 'hackathon' },
    { label: t('dashboard.competitions.categories.coding'), value: 'coding' },
    { label: t('dashboard.competitions.categories.innovation'), value: 'innovation' },
    { label: t('dashboard.competitions.categories.business'), value: 'business' },
    { label: t('dashboard.competitions.categories.design'), value: 'design' },
    { label: t('dashboard.competitions.categories.ai'), value: 'ai' },
    { label: t('dashboard.competitions.categories.mobile'), value: 'mobile' },
    { label: t('dashboard.competitions.categories.web'), value: 'web' }
])

const prizeTypeOptions = ref([
    { label: t('dashboard.competitions.prizeTypes.main'), value: 'main' },
    { label: t('dashboard.competitions.prizeTypes.special'), value: 'special' },
    { label: t('dashboard.competitions.prizeTypes.participation'), value: 'participation' }
])

const timelineVariantOptions = ref([
    { label: t('dashboard.competitions.timelineVariants.default'), value: 'default' },
    { label: t('dashboard.competitions.timelineVariants.success'), value: 'success' },
    { label: t('dashboard.competitions.timelineVariants.warning'), value: 'warning' },
    { label: t('dashboard.competitions.timelineVariants.error'), value: 'error' },
    { label: t('dashboard.competitions.timelineVariants.info'), value: 'info' }
])

const sponsorTierOptions = ref([
    { label: t('dashboard.competitions.sponsorTiers.platinum'), value: 'platinum' },
    { label: t('dashboard.competitions.sponsorTiers.gold'), value: 'gold' },
    { label: t('dashboard.competitions.sponsorTiers.silver'), value: 'silver' },
    { label: t('dashboard.competitions.sponsorTiers.bronze'), value: 'bronze' },
    { label: t('dashboard.competitions.sponsorTiers.partner'), value: 'partner' }
])

// Methods
const onHeroImageSelect = (urls: string[]) => {
    if (urls.length > 0) {
        form.hero_image = urls[0]
        heroImageUrl.value = urls[0]
    }
}

const onGallerySelect = (urls: string[]) => {
    if (form.info) {
        form.info.gallery = urls
        galleryUrls.value = urls
    }
}

// Tag management methods
const addTag = () => {
    const tag = tagsInput.value.trim()
    if (tag && form.info && form.info.tags && !form.info.tags.includes(tag)) {
        form.info.tags.push(tag)
        tagsInput.value = ''
    }
}

const removeTag = (index: number) => {
    if (form.info && form.info.tags && form.info.tags.length > 0) {
        form.info.tags.splice(index, 1)
    }
}

// Meta keyword management methods
const addMetaKeyword = () => {
    const keyword = metaKeywordsInput.value.trim()
    if (keyword && form.info && form.info.meta && form.info.meta.keywords && !form.info.meta.keywords.includes(keyword)) {
        form.info.meta.keywords.push(keyword)
        metaKeywordsInput.value = ''
    }
}

const removeMetaKeyword = (index: number) => {
    if (form.info && form.info.meta && form.info.meta.keywords && form.info.meta.keywords.length > 0) {
        form.info.meta.keywords.splice(index, 1)
    }
}

// Prize management methods
const addPrize = () => {
    if (form.info) {
        form.info.prizes.push({
            title: '',
            amount: '',
            description: '',
            icon: null,
            image: null,
            order: form.info.prizes.length,
            type: 'main'
        })
    }
}

const removePrize = (index: number) => {
    if (form.info && form.info.prizes.length > 1) {
        form.info.prizes.splice(index, 1)
    }
}

// Timeline management methods
const addTimelineItem = () => {
    if (form.info) {
        form.info.timeline.push({
            time: '',
            date: '',
            title: '',
            description: '',
            variant: 'default',
            order: form.info.timeline.length
        })
    }
}

const removeTimelineItem = (index: number) => {
    if (form.info && form.info.timeline.length > 0) {
        form.info.timeline.splice(index, 1)
    }
}

// Sponsor management methods
const addSponsor = () => {
    if (form.info) {
        form.info.sponsors.push({
            name: '',
            logo: '',
            url: null,
            tier: 'bronze',
            category: null
        })
    }
}

const removeSponsor = (index: number) => {
    if (form.info && form.info.sponsors.length > 0) {
        form.info.sponsors.splice(index, 1)
    }
}

// Partner management methods
const addPartner = () => {
    if (form.info) {
        form.info.partners.push({
            name: '',
            logo: '',
            url: null,
            description: ''
        })
    }
}

const removePartner = (index: number) => {
    if (form.info && form.info.partners.length > 0) {
        form.info.partners.splice(index, 1)
    }
}

const resetForm = () => {
    Object.assign(form, getDefaultForm())

    // Clear errors
    Object.keys(formErrors).forEach(key => {
        formErrors[key as keyof typeof formErrors] = ''
    })

    heroImageUrl.value = null

    // Reset date fields
    startDate.value = null
    endDate.value = null
    registrationStartDate.value = null
    registrationEndDate.value = null
    submissionDeadline.value = null
}

const populateForm = (competition: CompetitionResponse) => {
    // Start with a fresh form
    Object.assign(form, getDefaultForm())

    // Copy basic properties
    form.title = competition.title || ''
    form.subtitle = competition.subtitle
    form.description = competition.description || ''
    form.short_description = competition.short_description
    form.hero_image = competition.hero_image || ''
    form.status = competition.status
    form.start_date = competition.start_date || ''
    form.end_date = competition.end_date || ''
    form.registration_start_date = competition.registration_start_date
    form.registration_end_date = competition.registration_end_date
    form.submission_deadline = competition.submission_deadline
    form.category = competition.category || ''
    form.difficulty = competition.difficulty
    form.is_online = competition.is_online || false
    form.is_published = competition.is_published || false
    form.is_featured = competition.is_featured || false

    // Handle info object carefully
    if (competition.info && form.info) {
        // Copy info properties
        form.info.gallery = competition.info.gallery
        form.info.video = competition.info.video
        form.info.requirements = competition.info.requirements
        form.info.rules = competition.info.rules
        form.info.judging = competition.info.judging
        form.info.eligibility = competition.info.eligibility
        form.info.location = competition.info.location
        form.info.venue = competition.info.venue
        form.info.tags = competition.info.tags

        // Handle nested objects
        if (competition.info.organizer && form.info.organizer) {
            form.info.organizer.name = competition.info.organizer.name || ''
            form.info.organizer.logo = competition.info.organizer.logo || ''
            form.info.organizer.description = competition.info.organizer.description
            form.info.organizer.website = competition.info.organizer.website
        }

        if (competition.info.contact && form.info.contact) {
            form.info.contact.email = competition.info.contact.email
            form.info.contact.phone = competition.info.contact.phone
            form.info.contact.website = competition.info.contact.website
            form.info.contact.social = competition.info.contact.social
        }

        if (competition.info.team_size && form.info.team_size) {
            form.info.team_size.min = competition.info.team_size.min || 1
            form.info.team_size.max = competition.info.team_size.max || 5
        }

        // Copy arrays
        form.info.prizes = competition.info.prizes || []
        form.info.timeline = competition.info.timeline || []
        form.info.sections = competition.info.sections || []
        form.info.sponsors = competition.info.sponsors || []
        form.info.partners = competition.info.partners || []
    }

    // Set date fields for Calendar components
    if (competition.start_date) {
        startDate.value = new Date(competition.start_date)
    }
    if (competition.end_date) {
        endDate.value = new Date(competition.end_date)
    }
    if (competition.registration_start_date) {
        registrationStartDate.value = new Date(competition.registration_start_date)
    }
    if (competition.registration_end_date) {
        registrationEndDate.value = new Date(competition.registration_end_date)
    }
    if (competition.submission_deadline) {
        submissionDeadline.value = new Date(competition.submission_deadline)
    }

    heroImageUrl.value = competition.hero_image
}

const validateForm = (): boolean => {
    let isValid = true

    // Clear previous errors
    Object.keys(formErrors).forEach(key => {
        formErrors[key as keyof typeof formErrors] = ''
    })

    if (!form.title.trim()) {
        formErrors.title = t('dashboard.competitions.validation.titleRequired')
        isValid = false
    }

    if (!form.description.trim()) {
        formErrors.description = t('dashboard.competitions.validation.descriptionRequired')
        isValid = false
    }

    if (!form.hero_image) {
        formErrors.hero_image = t('dashboard.competitions.validation.heroImageRequired')
        isValid = false
    }

    if (!form.status) {
        formErrors.status = t('dashboard.competitions.validation.statusRequired')
        isValid = false
    }

    if (!form.start_date) {
        formErrors.start_date = t('dashboard.competitions.validation.startDateRequired')
        isValid = false
    }

    if (!form.end_date) {
        formErrors.end_date = t('dashboard.competitions.validation.endDateRequired')
        isValid = false
    } else if (form.start_date && form.end_date && new Date(form.end_date) <= new Date(form.start_date)) {
        formErrors.end_date = t('dashboard.competitions.validation.endDateAfterStart')
        isValid = false
    }

    if (!form.category) {
        formErrors.category = t('dashboard.competitions.validation.categoryRequired')
        isValid = false
    }

    return isValid
}

const handleSave = () => {
    if (!validateForm()) return

    // No type conversion needed - form is already CompetitionCreate type
    emit('save', form)
}

const handleCancel = () => {
    emit('cancel')
}

const handleClose = () => {
    emit('update:modelValue', false)
}

const handleUpdateModelValue = (value: boolean) => {
    emit('update:modelValue', value)
}

// Watch for competition changes to populate form
watch(() => props.competition, (newCompetition) => {
    if (newCompetition) {
        populateForm(newCompetition)
    } else {
        resetForm()
    }
}, { immediate: true })

// Watch for modal visibility changes
watch(() => props.modelValue, (newValue) => {
    if (newValue && !props.competition) {
        resetForm()
    }
})

// Watch date fields and sync with form
watch(startDate, (newDate) => {
    if (newDate) {
        form.start_date = newDate.toISOString()
    } else {
        form.start_date = ''
    }
})

watch(endDate, (newDate) => {
    if (newDate) {
        form.end_date = newDate.toISOString()
    } else {
        form.end_date = ''
    }
})

watch(registrationStartDate, (newDate) => {
    if (newDate) {
        form.registration_start_date = newDate.toISOString()
    } else {
        form.registration_start_date = null
    }
})

watch(registrationEndDate, (newDate) => {
    if (newDate) {
        form.registration_end_date = newDate.toISOString()
    } else {
        form.registration_end_date = null
    }
})

watch(submissionDeadline, (newDate) => {
    if (newDate) {
        form.submission_deadline = newDate.toISOString()
    } else {
        form.submission_deadline = null
    }
})
</script>

<style scoped>
.competition-form {
    max-height: 70vh;
    overflow-y: auto;
}

.form-section {
    margin-bottom: 2rem;
    padding-bottom: 1.5rem;
    border-bottom: 1px solid var(--color-border-secondary);
}

.form-section:last-child {
    border-bottom: none;
    margin-bottom: 0;
}

.section-title {
    font-size: 1.125rem;
    font-weight: 600;
    color: var(--color-text-primary);
    margin-bottom: 1rem;
    padding-bottom: 0.5rem;
    border-bottom: 2px solid var(--color-cyan-custom);
}

.form-row {
    margin-bottom: 1.5rem;
}

.form-row.two-columns {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1rem;
}

.form-field {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
}

.form-label {
    font-weight: 600;
    color: var(--color-text-primary);
    font-size: 0.875rem;
}

.checkbox-field {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin-top: 0.5rem;
}

.checkbox-label {
    font-weight: 500;
    color: var(--color-text-primary);
    cursor: pointer;
    font-size: 0.875rem;
}

/* List item styling */
.prize-item,
.timeline-item,
.sponsor-item,
.partner-item {
    border: 1px solid var(--color-border-secondary);
    border-radius: 8px;
    padding: 1rem;
    margin-bottom: 1rem;
    background-color: var(--color-bg-secondary);
}

.prize-header,
.timeline-header,
.sponsor-header,
.partner-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1rem;
    padding-bottom: 0.5rem;
    border-bottom: 1px solid var(--color-border-tertiary);
}

.prize-header h4,
.timeline-header h4,
.sponsor-header h4,
.partner-header h4 {
    margin: 0;
    font-size: 1rem;
    font-weight: 600;
    color: var(--color-text-primary);
}

.prizes-list,
.timeline-list,
.sponsors-list,
.partners-list {
    margin-bottom: 1rem;
}

/* Button with margin top */
.mt-4 {
    margin-top: 1rem;
}

/* Tag styling */
.tags-container {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
}

.tag-item {
    display: inline-flex;
    align-items: center;
    gap: 0.25rem;
    padding: 0.25rem 0.5rem;
    background-color: var(--color-cyan-custom);
    color: var(--color-cyan-text);
    border-radius: 0.375rem;
    font-size: 0.75rem;
    font-weight: 500;
}

.tag-remove {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 1rem;
    height: 1rem;
    border-radius: 50%;
    background-color: rgba(255, 255, 255, 0.2);
    color: var(--color-cyan-text);
    border: none;
    cursor: pointer;
    transition: background-color 0.2s;
}

.tag-remove:hover {
    background-color: rgba(255, 255, 255, 0.3);
}

/* Responsive design */
@media (max-width: 768px) {
    .form-row.two-columns {
        grid-template-columns: 1fr;
        gap: 0;
    }

    .competition-form {
        max-height: 60vh;
    }

    .prize-header,
    .timeline-header,
    .sponsor-header,
    .partner-header {
        flex-direction: column;
        align-items: flex-start;
        gap: 0.5rem;
    }
}
</style>