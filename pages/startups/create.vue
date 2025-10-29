<template>
  <div class="min-h-screen" style="background-color: var(--color-bg-secondary);">
    <!-- Main Content -->
    <main class="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div class="max-w-4xl mx-auto">
        <h1 class="text-4xl md:text-5xl font-bold mb-4" style="color: var(--color-text-primary);">Startup profile</h1>

        <!-- Pitch Deck Upload -->
        <div class="p-6 rounded-lg shadow-sm mb-6" style="background-color: var(--color-bg-primary);">
          <BaseUpfile v-model="form.pitchDeck" label="Upload pitch deck"
            primary-text="Click to upload pitch deck or drag and drop" secondary-text="PDF only (Max 10MB)"
            accepted-types=".pdf,application/pdf" :max-file-size="10485760" :multiple="false" :max-files="1"
            icon-name="heroicons:document-arrow-up" upload-folder="pitch-decks" :is-public="false"
            :auto-upload="true" />
          <p class="text-xs mt-2" style="color: var(--color-text-tertiary);">See requirement <button type="button"
              class="font-medium" style="color: var(--color-cyan-custom);"
              onmouseover="this.style.textDecoration='underline'" onmouseout="this.style.textDecoration='none'"
              @click="showPitchDeckModal = true">here</button>
          </p>
        </div>
        <p class="text-center text-sm mb-8" style="color: var(--color-text-tertiary);">Key details about your startup
          will be automatically
          extracted to complete your profile faster.</p>

        <!-- Form Sections -->
        <form @submit.prevent="handleSubmit" class="space-y-6" style="position: relative; z-index: 1;">
          <!-- 1. Basic Information -->
          <BaseCollapse v-model="collapseState.basicInfo" title="1. Basic information">
            <div class="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div class="col-span-1">
                <BaseUpfile v-model="form.logo" label="Logo *" primary-text="Click to upload logo or drag and drop"
                  secondary-text="PNG, JPG, GIF up to 3MB" accepted-types="image/*" :max-file-size="3145728"
                  :multiple="false" :max-files="1" icon-name="heroicons:photo" upload-folder="logos" :is-public="true"
                  :auto-upload="true" />
              </div>
              <div class="col-span-2 space-y-6">
                <div>
                  <label for="name" class="block text-sm font-medium" style="color: var(--color-text-secondary);">Name
                    <span style="color: var(--color-error-500);">*</span></label>
                  <BaseInput v-model="form.name" placeholder="/" required />
                </div>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label for="entity-type" class="block text-sm font-medium"
                      style="color: var(--color-text-secondary);">Legal entity type <span
                        style="color: var(--color-error-500);">*</span></label>
                    <BaseSelect v-model="form.entityType" :options="entityTypeOptions" placeholder="Choose option"
                      required />
                  </div>
                  <div>
                    <label for="founding-year" class="block text-sm font-medium"
                      style="color: var(--color-text-secondary);">Founding year <span
                        style="color: var(--color-error-500);">*</span></label>
                    <BaseInput v-model="form.foundingYear" type="date" required />
                  </div>
                </div>
              </div>
              <div class="md:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label for="business-reg-no" class="block text-sm font-medium"
                    style="color: var(--color-text-secondary);">Official Business
                    Registration Number</label>
                  <BaseInput v-model="form.businessRegNo" placeholder="xxxxxxxxxxxxxxxxxx" />
                </div>
                <div>
                  <label for="location" class="block text-sm font-medium"
                    style="color: var(--color-text-secondary);">Location/Region <span
                      style="color: var(--color-error-500);">*</span></label>
                  <BaseInput v-model="form.location" value="Vietnam" required />
                </div>
                <div>
                  <label for="team-size" class="block text-sm font-medium"
                    style="color: var(--color-text-secondary);">Team size <span
                      style="color: var(--color-error-500);">*</span></label>
                  <BaseSelect v-model="form.teamSize" :options="teamSizeOptions" required />
                </div>
                <div>
                  <label for="licenses" class="block text-sm font-medium"
                    style="color: var(--color-text-secondary);">Business
                    Licenses/Certifications</label>
                  <BaseInput v-model="form.licenses" value="Vietnamese" />
                </div>
                <div>
                  <label for="funding-stage" class="block text-sm font-medium"
                    style="color: var(--color-text-secondary);">Current Funding Stage
                    <span style="color: var(--color-error-500);">*</span></label>
                  <BaseSelect v-model="form.fundingStage" :options="fundingStageOptions" placeholder="Choose option"
                    required />
                </div>
                <div>
                  <label for="status" class="block text-sm font-medium"
                    style="color: var(--color-text-secondary);">Status <span
                      style="color: var(--color-error-500);">*</span></label>
                  <BaseSelect v-model="form.status" :options="statusOptions" placeholder="Choose option" required />
                </div>
              </div>
              <div class="md:col-span-3">
                <label for="one-liner" class="block text-sm font-medium" style="color: var(--color-text-secondary);">One
                  liner <span style="color: var(--color-error-500);">*</span></label>
                <BaseMarkdownEditor v-model="form.oneLiner" placeholder="Description here" />
              </div>
              <div class="md:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-6">
                <div class="md:col-span-1">
                  <label for="website" class="block text-sm font-medium"
                    style="color: var(--color-text-secondary);">Website</label>
                  <BaseInput v-model="form.website" placeholder="Link website" />
                </div>
                <div class="md:col-span-1">
                  <label for="facebook" class="block text-sm font-medium"
                    style="color: var(--color-text-secondary);">Facebook</label>
                  <BaseInput v-model="form.facebook" placeholder="Link Facebook" />
                </div>
                <div class="md:col-span-1">
                  <label for="linkedin" class="block text-sm font-medium"
                    style="color: var(--color-text-secondary);">Linkedin</label>
                  <BaseInput v-model="form.linkedin" placeholder="Link Linkedin" />
                </div>
              </div>
            </div>
          </BaseCollapse>

          <!-- 2. Ownership Structure -->
          <BaseCollapse v-model="collapseState.ownership" title="2. Ownership Structure">
            <div class="mt-6 space-y-4">
              <div>
                <BaseListInput v-model="form.founders" label="Founder/Co-founder (eKYC-verified) *" :fields="[
                  { key: 'name', placeholder: 'Name', required: true },
                  { key: 'role', placeholder: 'Role', required: true }
                ]" :min-items="1" add-button-text="Add Founder" item-class="grid grid-cols-1 md:grid-cols-2 gap-4" />
              </div>
              <div>
                <BaseListInput v-model="form.equity" label="Equity distribution *" :fields="[
                  { key: 'shareholder', placeholder: 'Shareholder name', required: true },
                  { key: 'percentage', placeholder: '% share', required: true }
                ]" :min-items="1" add-button-text="Add Equity" item-class="grid grid-cols-1 md:grid-cols-2 gap-4" />
              </div>
            </div>
          </BaseCollapse>

          <!-- 3. Business and Market Information -->
          <BaseCollapse v-model="collapseState.business" title="3. Business and Market information">
            <div class="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label for="industry-field" class="block text-sm font-medium"
                  style="color: var(--color-text-secondary);">Industry/field <span
                    style="color: var(--color-error-500);">*</span></label>
                <BaseHierarchicalDropdown v-model="form.industry" :options="industryOptions"
                  placeholder="Choose multi options" multiple required searchable />
              </div>
              <div>
                <label for="business-model" class="block text-sm font-medium"
                  style="color: var(--color-text-secondary);">Business model <span
                    style="color: var(--color-error-500);">*</span></label>
                <BaseSelect v-model="form.businessModel" :options="businessModelOptions"
                  placeholder="Choose multi options" multiple required />
              </div>
              <div class="col-span-2">
                <label for="product-desc" class="block text-sm font-medium"
                  style="color: var(--color-text-secondary);">Product/Service Description
                  <span style="color: var(--color-error-500);">*</span></label>
                <BaseMarkdownEditor v-model="form.productDesc" placeholder="Description here" />
              </div>
              <div class="col-span-2">
                <label for="target-market" class="block text-sm font-medium"
                  style="color: var(--color-text-secondary);">Target market & Customer
                  Segments <span style="color: var(--color-error-500);">*</span></label>
                <BaseMarkdownEditor v-model="form.targetMarket" placeholder="Description here" />
              </div>
              <div class="col-span-2">
                <label for="problem-solution" class="block text-sm font-medium"
                  style="color: var(--color-text-secondary);">Problem-Solution
                  statement <span style="color: var(--color-error-500);">*</span></label>
                <BaseMarkdownEditor v-model="form.problemSolution" placeholder="What problem the startup solves?" />
              </div>
            </div>
          </BaseCollapse>

          <!-- 4. Traction & Growth Metrics -->
          <BaseCollapse v-model="collapseState.traction" title="4. Traction & Growth Metrics">
            <div class="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label for="revenue" class="block text-sm font-medium"
                  style="color: var(--color-text-secondary);">Revenue & Business
                  Performance</label>
                <BaseInput v-model="form.revenue" placeholder="Annual Revenue, growth rate..." />
                <p class="mt-2 text-xs" style="color: var(--color-text-tertiary);">(Optional but useful for funding
                  rounds)</p>
              </div>
              <div>
                <label for="active-users" class="block text-sm font-medium"
                  style="color: var(--color-text-secondary);">Active user/Customer <span
                    style="color: var(--color-error-500);">*</span></label>
                <BaseInput v-model="form.activeUsers" placeholder="Number of user/customer" required />
              </div>
              <div class="col-span-2">
                <label for="product-readiness" class="block text-sm font-medium"
                  style="color: var(--color-text-secondary);">Product readiness <span
                    style="color: var(--color-error-500);">*</span></label>
                <BaseSelect v-model="form.productReadiness" :options="productReadinessOptions"
                  placeholder="Choose option" required />
              </div>
            </div>
          </BaseCollapse>

          <!-- 5. Funding and investment data -->
          <BaseCollapse v-model="collapseState.funding" title="5. Funding and investment data">
            <div class="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label for="total-funding" class="block text-sm font-medium"
                  style="color: var(--color-text-secondary);">Total Funding Raised <span
                    style="color: var(--color-error-500);">*</span></label>
                <BaseInput v-model="form.totalFunding" placeholder="Enter amount number" required />
              </div>
              <div>
                <label for="investors" class="block text-sm font-medium"
                  style="color: var(--color-text-secondary);">Past & Current investors <span
                    style="color: var(--color-error-500);">*</span></label>
                <BaseSelect v-model="form.investors" :options="investorOptions" placeholder="Choose multi options"
                  multiple required />
              </div>
              <div class="col-span-2">
                <label for="fundraising-goal" class="block text-sm font-medium"
                  style="color: var(--color-text-secondary);">Fundraising goal <span
                    style="color: var(--color-error-500);">*</span></label>
                <BaseSelect v-model="form.fundraisingGoal" :options="fundraisingGoalOptions"
                  placeholder="How much funding needed & expected investor type" multiple required />
              </div>
            </div>
          </BaseCollapse>

          <!-- 6. Support document -->
          <BaseCollapse v-model="collapseState.documents" title="6. Support document">
            <div class="mt-6 space-y-6">
              <div>
                <label class="block text-sm font-medium" style="color: var(--color-text-secondary);">Introduction Video
                  URL</label>
                <BaseInput v-model="form.introVideoUrl" type="url"
                  placeholder="https://example.com/video-url (max 3 min)" prefix-icon="heroicons:play" />
                <p class="text-xs mt-2" style="color: var(--color-text-tertiary);">Please provide a URL to your
                  introduction video (max 3 minutes)</p>
              </div>
              <div>
                <BaseUpfile v-model="form.supportingDocuments" label="Additional Supporting Documents"
                  primary-text="Click to upload supporting documents or drag and drop"
                  secondary-text="PDF, DOC, DOCX, XLS, XLSX up to 10MB each (Market research, financial projections, etc.)"
                  accepted-types=".pdf,.doc,.docx,.xls,.xlsx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/vnd.ms-excel,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
                  :max-file-size="10485760" :multiple="true" :max-files="5" icon-name="heroicons:document"
                  upload-folder="documents" :is-public="false" :auto-upload="true" />
              </div>
            </div>
          </BaseCollapse>

          <!-- 7. Verification & Compliance data -->
          <BaseCollapse v-model="collapseState.verification" title="7. Verification & Compliance data">
            <div class="mt-6 space-y-4">
              <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label class="block text-sm font-medium"
                    style="color: var(--color-text-secondary);">Certification</label>
                  <BaseSelect v-model="form.certification.type" :options="certificationOptions"
                    placeholder="Choose option" />
                </div>
                <div class="md:col-span-2">
                  <label class="block text-sm font-medium" style="color: var(--color-text-secondary);">Detail</label>
                  <BaseInput v-model="form.certification.detail" placeholder="Detail" />
                </div>
              </div>
              <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label class="block text-sm font-medium" style="color: var(--color-text-secondary);">Participate
                    in</label>
                  <BaseSelect v-model="form.participation.type" :options="participationOptions"
                    placeholder="Choose option" />
                </div>
                <div class="md:col-span-2">
                  <label class="block text-sm font-medium" style="color: var(--color-text-secondary);">Detail</label>
                  <BaseInput v-model="form.participation.detail" placeholder="Detail" />
                </div>
              </div>
            </div>
          </BaseCollapse>

          <!-- 8. Team & Advisory Board -->
          <BaseCollapse v-model="collapseState.team" title="8. Team & Advisory Board">
            <div class="mt-6 space-y-6">
              <div>
                <BaseListInput v-model="form.executives" label="Co-founder & Key Executives *" :fields="[
                  { key: 'name', placeholder: 'Name', required: true },
                  { key: 'role', placeholder: 'Role', required: true },
                  { key: 'background', placeholder: 'Background', required: true }
                ]" :min-items="1" add-button-text="Add Executive" item-class="grid grid-cols-1 md:grid-cols-3 gap-4" />
              </div>
              <div>
                <BaseListInput v-model="form.advisors" label="Advisors & Board members *" :fields="[
                  { key: 'name', placeholder: 'Name', required: true },
                  { key: 'role', placeholder: 'Role', required: true },
                  { key: 'background', placeholder: 'Background', required: true }
                ]" :min-items="1" add-button-text="Add Advisor" item-class="grid grid-cols-1 md:grid-cols-3 gap-4" />
              </div>
            </div>
          </BaseCollapse>

          <!-- 9. Expectation & Goals -->
          <BaseCollapse v-model="collapseState.expectations" title="9. Expectation & Goals">
            <div class="mt-6 space-y-6">
              <div>
                <label class="block text-sm font-medium" style="color: var(--color-text-secondary);">Would you like to
                  join the HUB Challenge – our
                  global startup competition?</label>
                <BaseSelect v-model="form.joinChallenge" :options="challengeOptions" />
              </div>
              <p class="text-sm" style="color: var(--color-text-secondary);">Joining HUB Challenge helps fast-track your
                access to funding,
                mentoring, and the full HUB ecosystem.</p>
              <div v-if="form.joinChallenge === 'yes-interested'">
                <label class="block text-sm font-medium" style="color: var(--color-text-secondary);">Why do you apply to
                  HUB Challenge? <span style="color: var(--color-error-500);">*</span></label>
                <BaseInput v-model="form.applyReason" placeholder="Why do you apply to HUB Challenge?" required />
              </div>
              <div v-if="form.joinChallenge === 'yes-interested'">
                <label class="block text-sm font-medium" style="color: var(--color-text-secondary);">What do you hope to
                  gain from HUB Challenge?
                  <span style="color: var(--color-error-500);">*</span></label>
                <BaseInput v-model="form.hopeToGain" placeholder="What do you hope to gain from HUB Challenge?"
                  required />
              </div>
              <div>
                <label class="block text-sm font-medium" style="color: var(--color-text-secondary);">Any specific
                  support you are looking
                  for?</label>
                <BaseInput v-model="form.specificSupport" placeholder="Any specific support you are looking for?" />
              </div>
            </div>
          </BaseCollapse>

          <!-- 10. Partners -->
          <BaseCollapse v-model="collapseState.partners" title="10. Partners">
            <div class="mt-6">
              <BaseUpfile v-model="form.partnerLogos" label="Partner Logos"
                primary-text="Click to upload partner logos or drag and drop"
                secondary-text="PNG, JPG, GIF up to 3MB each" accepted-types="image/*" :max-file-size="3145728"
                :multiple="true" :max-files="10" icon-name="heroicons:photo" upload-folder="partners" :is-public="true"
                :auto-upload="true" />
            </div>
          </BaseCollapse>

          <!-- 11. News and updates -->
          <BaseCollapse v-model="collapseState.news" title="11. News and updates">
            <div class="mt-6 space-y-6">
              <div>
                <BaseListInput v-model="form.news" label="Startup news" :fields="[
                  { key: 'link', placeholder: 'Link to news/article (in 1Hub platform)', required: false }
                ]" :min-items="1" add-button-text="Add News" item-class="grid grid-cols-1 gap-4" />
              </div>
              <div>
                <BaseListInput v-model="form.milestones" label="Milestone *" :fields="[
                  { key: 'date', placeholder: 'Date', required: true },
                  { key: 'event', placeholder: 'Event/Content', required: true }
                ]" :min-items="1" add-button-text="Add Milestone" item-class="grid grid-cols-1 md:grid-cols-2 gap-4" />
              </div>
              <div>
                <BaseListInput v-model="form.recruitment" label="Recruitment" :fields="[
                  { key: 'position', placeholder: 'Enter the position here', required: false }
                ]" :min-items="1" add-button-text="Add Position" item-class="grid grid-cols-1 gap-4" />
              </div>
            </div>
          </BaseCollapse>

          <!-- 12. Agreement & Final submission -->
          <BaseCollapse v-model="collapseState.agreement" title="12. Agreement & Final submission">
            <div class="mt-6 space-y-6">
              <div>
                <label for="how-hear" class="block text-sm font-medium" style="color: var(--color-text-secondary);">How
                  did you hear about
                  HUB?</label>
                <BaseSelect v-model="form.howHear" :options="howHearOptions" placeholder="Choose option" />
              </div>
              <div class="checkbox-container">
                <BaseInput v-model="form.confirmInfo" type="checkbox"
                  label="I confirm that all provided information is accurate" />
              </div>
              <div class="checkbox-container">
                <BaseInput v-model="form.agreeTerms" type="checkbox"
                  label="I agree to the terms & conditions of Hub Challenge" />
              </div>
            </div>
          </BaseCollapse>
        </form>

        <!-- Action Buttons -->
        <div class="mt-10 flex justify-center items-center space-x-4">
          <BaseButton type="button" variant="secondary" @click="saveDraft">Save as draft</BaseButton>
          <BaseButton type="button" variant="secondary" :disabled="!canPreview" @click="preview">Preview</BaseButton>
          <BaseButton type="submit" variant="primary" @click="handleSubmit">Submit</BaseButton>
        </div>
      </div>

      <!-- Pitch Deck Requirements Modal -->
      <BaseModal v-model="showPitchDeckModal" title="Pitch Deck Requirements" size="lg">
        <div class="space-y-6">
          <div class="bg-gray-50 p-4 rounded-lg" style="background-color: var(--color-bg-secondary);">
            <h3 class="font-semibold mb-3" style="color: var(--color-text-primary);">Format Requirements</h3>
            <ul class="space-y-2 text-sm" style="color: var(--color-text-secondary);">
              <li class="flex items-start gap-2">
                <Icon name="heroicons:check-circle" class="w-5 h-5 mt-0.5" style="color: var(--color-success-500);" />
                <span><strong>Format:</strong> PDF only (Max 10MB)</span>
              </li>
              <li class="flex items-start gap-2">
                <Icon name="heroicons:check-circle" class="w-5 h-5 mt-0.5" style="color: var(--color-success-500);" />
                <span><strong>Recommended Length:</strong> 10-15 slides</span>
              </li>
              <li class="flex items-start gap-2">
                <Icon name="heroicons:check-circle" class="w-5 h-5 mt-0.5" style="color: var(--color-success-500);" />
                <span>Clear, concise, and visually engaging</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 class="font-semibold mb-4" style="color: var(--color-text-primary);">Key Sections to Include</h3>
            <div class="space-y-4">
              <div class="flex items-start gap-3">
                <div class="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold mt-0.5"
                  style="background-color: var(--color-cyan-custom); color: var(--color-cyan-text);">1</div>
                <div>
                  <span class="font-medium" style="color: var(--color-text-secondary);">Problem Statement</span>
                  <p class="text-xs mt-1" style="color: var(--color-text-tertiary);">What problem are you solving?</p>
                </div>
              </div>
              <div class="flex items-start gap-3">
                <div class="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold mt-0.5"
                  style="background-color: var(--color-cyan-custom); color: var(--color-cyan-text);">2</div>
                <div>
                  <span class="font-medium" style="color: var(--color-text-secondary);">Solution & Unique Value
                    Proposition</span>
                  <p class="text-xs mt-1" style="color: var(--color-text-tertiary);">How is your startup different?</p>
                </div>
              </div>
              <div class="flex items-start gap-3">
                <div class="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold mt-0.5"
                  style="background-color: var(--color-cyan-custom); color: var(--color-cyan-text);">3</div>
                <div>
                  <span class="font-medium" style="color: var(--color-text-secondary);">Market Opportunity</span>
                  <p class="text-xs mt-1" style="color: var(--color-text-tertiary);">Who are your target customers? How
                    big is the market?</p>
                </div>
              </div>
              <div class="flex items-start gap-3">
                <div class="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold mt-0.5"
                  style="background-color: var(--color-cyan-custom); color: var(--color-cyan-text);">4</div>
                <div>
                  <span class="font-medium" style="color: var(--color-text-secondary);">Business Model</span>
                  <p class="text-xs mt-1" style="color: var(--color-text-tertiary);">How do you make money?</p>
                </div>
              </div>
              <div class="flex items-start gap-3">
                <div class="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold mt-0.5"
                  style="background-color: var(--color-cyan-custom); color: var(--color-cyan-text);">5</div>
                <div>
                  <span class="font-medium" style="color: var(--color-text-secondary);">Traction & Milestones</span>
                  <p class="text-xs mt-1" style="color: var(--color-text-tertiary);">Any revenue, partnerships, or user
                    growth?</p>
                </div>
              </div>
              <div class="flex items-start gap-3">
                <div class="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold mt-0.5"
                  style="background-color: var(--color-cyan-custom); color: var(--color-cyan-text);">6</div>
                <div>
                  <span class="font-medium" style="color: var(--color-text-secondary);">Go-to-Market Strategy</span>
                  <p class="text-xs mt-1" style="color: var(--color-text-tertiary);">How will you acquire customers?</p>
                </div>
              </div>
              <div class="flex items-start gap-3">
                <div class="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold mt-0.5"
                  style="background-color: var(--color-cyan-custom); color: var(--color-cyan-text);">7</div>
                <div>
                  <span class="font-medium" style="color: var(--color-text-secondary);">Competitive Landscape</span>
                  <p class="text-xs mt-1" style="color: var(--color-text-tertiary);">Who are your competitors & how do
                    you stand out?</p>
                </div>
              </div>
              <div class="flex items-start gap-3">
                <div class="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold mt-0.5"
                  style="background-color: var(--color-cyan-custom); color: var(--color-cyan-text);">8</div>
                <div>
                  <span class="font-medium" style="color: var(--color-text-secondary);">Financial Projections</span>
                  <p class="text-xs mt-1" style="color: var(--color-text-tertiary);">Revenue forecast & funding needs
                  </p>
                </div>
              </div>
              <div class="flex items-start gap-3">
                <div class="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold mt-0.5"
                  style="background-color: var(--color-cyan-custom); color: var(--color-cyan-text);">9</div>
                <div>
                  <span class="font-medium" style="color: var(--color-text-secondary);">What do you need from investors,
                    mentors, or partners?</span>
                </div>
              </div>
            </div>
          </div>

          <div class="bg-blue-50 p-4 rounded-lg" style="background-color: var(--color-bg-secondary);">
            <h3 class="font-semibold mb-2" style="color: var(--color-text-primary);">Important Notes</h3>
            <ul class="space-y-2 text-sm" style="color: var(--color-text-secondary);">
              <li class="flex items-start gap-2">
                <Icon name="heroicons:information-circle" class="w-4 h-4 mt-0.5"
                  style="color: var(--color-info-500);" />
                <span>Do not include confidential information (e.g., patents, sensitive financials)</span>
              </li>
              <li class="flex items-start gap-2">
                <Icon name="heroicons:information-circle" class="w-4 h-4 mt-0.5"
                  style="color: var(--color-info-500);" />
                <span>Updates can be made at any time before the submission deadline</span>
              </li>
            </ul>
          </div>
        </div>
      </BaseModal>
    </main>
  </div>
</template>

<script lang="ts" setup>
import { ref, computed } from 'vue'
import { useMyToast } from '~/composables/useMyToast'
import { useLoading } from '~/composables/useLoading'

// Composables
const { success: showSuccessToast, error: showErrorToast } = useMyToast()
const { show: showLoading, hideAll: hideLoading } = useLoading()

// Form data
const form = ref({
  name: '',
  logo: null,
  pitchDeck: null,
  entityType: '',
  foundingYear: '',
  businessRegNo: '',
  location: 'Vietnam',
  teamSize: '',
  licenses: 'Vietnamese',
  fundingStage: '',
  status: '',
  oneLiner: '',
  website: '',
  facebook: '',
  linkedin: '',
  founders: [{ name: '', role: '' }],
  equity: [{ shareholder: '', percentage: '' }],
  industry: [],
  businessModel: [],
  productDesc: '',
  targetMarket: '',
  problemSolution: '',
  revenue: '',
  activeUsers: '',
  productReadiness: '',
  totalFunding: '',
  investors: [],
  fundraisingGoal: [],
  introVideoUrl: '',
  supportingDocuments: [],
  certification: { type: '', detail: '' },
  participation: { type: '', detail: '' },
  executives: [{ name: '', role: '', background: '' }],
  advisors: [{ name: '', role: '', background: '' }],
  joinChallenge: 'Yes, I\'m interested',
  applyReason: '',
  hopeToGain: '',
  specificSupport: '',
  partnerLogos: [],
  news: [{ link: '' }],
  milestones: [{ date: '', event: '' }],
  recruitment: [{ position: '' }],
  howHear: '',
  confirmInfo: false,
  agreeTerms: false
})

// Collapse state for each section
const collapseState = ref({
  basicInfo: true,
  ownership: false,
  business: false,
  traction: false,
  funding: false,
  documents: false,
  verification: false,
  team: false,
  expectations: false,
  partners: false,
  news: false,
  agreement: false
})

// Modal state for pitch deck requirements
const showPitchDeckModal = ref(false)

// Options for dropdowns
const entityTypeOptions = [
  { label: 'Private Limited Company', value: 'private-limited' },
  { label: 'Public Limited Company', value: 'public-limited' },
  { label: 'Partnership', value: 'partnership' },
  { label: 'Sole Proprietorship', value: 'sole-proprietorship' },
  { label: 'Other', value: 'other' }
]

const teamSizeOptions = [
  { label: '1-5', value: '1-5' },
  { label: '6-10', value: '6-10' },
  { label: '11-20', value: '11-20' },
  { label: '21-50', value: '21-50' },
  { label: '51-100', value: '51-100' },
  { label: '100+', value: '100+' }
]

const fundingStageOptions = [
  { label: 'Ideation', value: 'ideation' },
  { label: 'Validation', value: 'validation' },
  { label: 'MVP', value: 'mvp' },
  { label: 'Pre-seed', value: 'pre-seed' },
  { label: 'Seed Stage', value: 'seed-stage' },
  { label: 'Series A', value: 'series-a' },
  { label: 'Series B+', value: 'series-b-plus' },
  { label: 'Pre-IPO', value: 'pre-ipo' },
  { label: 'Others', value: 'others' }
]

const statusOptions = [
  { label: 'Live/active', value: 'live-active' },
  { label: 'Paused', value: 'paused' },
  { label: 'Acquired/Exited', value: 'acquired-exited' },
  { label: 'Closed', value: 'closed' }
]

const industryOptions = [
  {
    label: 'Business & Enterprise Solutions (B2B SaaS & Services)', value: 'business-enterprise-solutions', children: [
      { label: 'Analytics & AI', value: 'analytics-ai' },
      { label: 'Engineering & Infrastructure', value: 'engineering-infrastructure' },
      { label: 'Finance & Accounting', value: 'finance-accounting' },
      { label: 'HR & Workforce Management', value: 'hr-workforce-management' },
      { label: 'Marketing & Sales', value: 'marketing-sales' },
      { label: 'Productivity & Collaboration', value: 'productivity-collaboration' },
      { label: 'Retail & E-commerce Solutions', value: 'retail-ecommerce-solutions' },
      { label: 'Logistics & Supply Chain', value: 'logistics-supply-chain' },
      { label: 'LegalTech & Compliance', value: 'legaltech-compliance' }
    ]
  },
  {
    label: 'Fintech & Financial Services', value: 'fintech-financial-services', children: [
      { label: 'Payments & Transactions', value: 'payments-transactions' },
      { label: 'Banking & Exchange', value: 'banking-exchange' },
      { label: 'Credit & Lending', value: 'credit-lending' },
      { label: 'Wealth & Asset Management', value: 'wealth-asset-management' },
      { label: 'Insurance & InsurTech', value: 'insurance-insurtech' }
    ]
  },
  {
    label: 'Consumer & Lifestyle (B2C Startups)', value: 'consumer-lifestyle', children: [
      { label: 'Fashion & Beauty', value: 'fashion-beauty' },
      { label: 'Food & Beverage', value: 'food-beverage' },
      { label: 'Gaming & Entertainment', value: 'gaming-entertainment' },
      { label: 'Home & Personal Services', value: 'home-personal-services' },
      { label: 'Content & Media', value: 'content-media' },
      { label: 'Job & Career Services', value: 'job-career-services' },
      { label: 'Social & Community', value: 'social-community' },
      { label: 'Transportation & Mobility', value: 'transportation-mobility' },
      { label: 'Travel, Leisure & Tourism', value: 'travel-leisure-tourism' }
    ]
  },
  {
    label: 'Healthcare & Biotech', value: 'healthcare-biotech', children: [
      { label: 'Consumer Health & Wellness', value: 'consumer-health-wellness' },
      { label: 'Diagnostics & Medical Devices', value: 'diagnostics-medical-devices' },
      { label: 'Therapeutics & Drug Development', value: 'therapeutics-drug-development' },
      { label: 'Healthcare IT & Services', value: 'healthcare-it-services' }
    ]
  },
  {
    label: 'Real Estate & Construction', value: 'real-estate-construction', children: [
      { label: 'PropTech & Smart Real Estate', value: 'proptech-smart-real-estate' },
      { label: 'Construction & Infrastructure', value: 'construction-infrastructure' }
    ]
  },
  {
    label: 'Industrial & DeepTech', value: 'industrial-deeptech', children: [
      { label: 'Agriculture & AgTech', value: 'agriculture-agtech' },
      { label: 'Automotive & Mobility Tech', value: 'automotive-mobility-tech' },
      { label: 'ClimateTech & Energy', value: 'climatetech-energy' },
      { label: 'Manufacturing & Robotics', value: 'manufacturing-robotics' },
      { label: 'Aerospace & SpaceTech', value: 'aerospace-spacetech' }
    ]
  },
  {
    label: 'Public & Government Sector (B2G Startups)', value: 'public-government-sector', children: [
      { label: 'CivicTech & Smart Cities', value: 'civictech-smart-cities' },
      { label: 'GovTech & Policy Innovation', value: 'govtech-policy-innovation' }
    ]
  },
  { label: 'Unspecified / Emerging Sectors', value: 'unspecified-emerging-sectors' }
]

const businessModelOptions = [
  { label: 'B2B', value: 'b2b' },
  { label: 'B2C', value: 'b2c' },
  { label: 'B2B2C', value: 'b2b2c' },
  { label: 'Marketplace', value: 'marketplace' },
  { label: 'SaaS', value: 'saas' },
  { label: 'Hardware', value: 'hardware' },
  { label: 'Other', value: 'other' }
]

const productReadinessOptions = [
  { label: 'MVP', value: 'mvp' },
  { label: 'Beta', value: 'beta' },
  { label: 'Market-ready', value: 'market-ready' },
  { label: 'Scaling', value: 'scaling' }
]

const investorOptions = [
  { label: 'Angel Investors', value: 'angel-investors' },
  { label: 'Venture Capital', value: 'venture-capital' },
  { label: 'Private Equity', value: 'private-equity' },
  { label: 'Corporate Investors', value: 'corporate-investors' },
  { label: 'Government Grants', value: 'government-grants' },
  { label: 'Crowdfunding', value: 'crowdfunding' }
]

const fundraisingGoalOptions = [
  { label: 'Under $100K', value: 'under-100k' },
  { label: '$100K - $500K', value: '100k-500k' },
  { label: '$500K - $1M', value: '500k-1m' },
  { label: '$1M - $5M', value: '1m-5m' },
  { label: '$5M+', value: '5m-plus' }
]

const certificationOptions = [
  { label: 'ISO Certification', value: 'iso-certification' },
  { label: 'Industry Specific', value: 'industry-specific' },
  { label: 'Quality Management', value: 'quality-management' },
  { label: 'Environmental', value: 'environmental' },
  { label: 'Other', value: 'other' }
]

const participationOptions = [
  { label: 'Accelerator Programs', value: 'accelerator-programs' },
  { label: 'Incubator Programs', value: 'incubator-programs' },
  { label: 'Competitions', value: 'competitions' },
  { label: 'Industry Events', value: 'industry-events' },
  { label: 'Other', value: 'other' }
]

const challengeOptions = [
  { label: 'Yes, I\'m interested', value: 'yes-interested' },
  { label: 'Not at the moment', value: 'not-at-moment' },
  { label: 'I want to learn more', value: 'want-to-learn-more' }
]

const howHearOptions = [
  { label: 'Social Media', value: 'social-media' },
  { label: 'Referral', value: 'referral' },
  { label: 'Search Engine', value: 'search-engine' },
  { label: 'Event', value: 'event' },
  { label: 'Advertisement', value: 'advertisement' },
  { label: 'Other', value: 'other' }
]

// Computed
const canPreview = computed(() => {
  return form.value.name && form.value.entityType && form.value.foundingYear
})

// Methods

const saveDraft = async () => {
  try {
    showLoading('Saving draft...')
    // API call to save draft
    showSuccessToast('Draft saved successfully')
  } catch {
    showErrorToast('Failed to save draft')
  } finally {
    hideLoading()
  }
}

const preview = () => {
  // Navigate to preview page
  navigateTo('/startups/preview')
}

const handleSubmit = async () => {
  try {
    showLoading('Submitting startup profile...')
    // Validate form
    if (!form.value.confirmInfo || !form.value.agreeTerms) {
      showErrorToast('Please confirm all agreements')
      return
    }

    // API call to submit form
    showSuccessToast('Startup profile submitted successfully')
    navigateTo('/startups')
  } catch {
    showErrorToast('Failed to submit startup profile')
  } finally {
    hideLoading()
  }
}

// Page meta
definePageMeta({
  layout: 'default',
  title: 'Create Startup Profile'
})
</script>

<style scoped>
/* Custom styles if needed */
.checkbox-container {
  display: flex;
  align-items: flex-start;
  gap: var(--spacing-sm);
}

.checkbox-container :deep(.base-input) {
  width: auto;
}

.checkbox-container :deep(.base-input__wrapper) {
  width: auto;
  min-width: auto;
}
</style>