<template>
  <div class="about-page">
    <!-- Hero Section -->
    <section class="hero-section">
      <div class="container mx-auto px-6 relative z-10 mt-6 mb-4">
        <h1 class="text-6xl md:text-8xl font-bold hub-title">
          {{ $t('about.hero.title') }} <span>{{ $t('about.hero.titleHighlight') }}</span>
        </h1>
        <p class="mt-6 max-w-3xl text-lg text-gray-700">
          {{ $t('about.hero.description') }}
        </p>
      </div>
      <div class="relative bg-white pt-20 pb-32">
        <div class="absolute inset-0 bg-no-repeat bg-cover bg-center opacity-10"
          style="background-image: url('https://i.imgur.com/gO0t2sI.png');"></div>
      </div>
    </section>

    <!-- Our Mission Section -->
    <section class="mission-section relative py-24 px-6 overflow-hidden">
      <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center -z-10">
        <h2 class="text-[15rem] lg:text-[22rem] font-extrabold text-gray-100 leading-none whitespace-nowrap">
          {{ $t('about.mission.backgroundText') }}
        </h2>
      </div>
      <div class="container mx-auto relative z-10 space-y-20">
        <!-- Mission 1 -->
        <div class="flex flex-col md:flex-row items-center gap-8 md:gap-12">
          <div class="flex-1 md:text-right">
            <p class="text-7xl font-bold text-[#1E2C8D]">1</p>
            <h3 class="text-3xl font-semibold mt-2">{{ $t('about.mission.mission1.title') }}</h3>
          </div>
          <div class="flex-1 w-full md:w-auto">
            <img src="https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=800"
              :alt="$t('about.mission.mission1.imageAlt')" class="rounded-xl shadow-lg w-full" />
          </div>
        </div>

        <!-- Mission 2 -->
        <div class="flex flex-col md:flex-row-reverse items-center gap-8 md:gap-12">
          <div class="flex-1">
            <p class="text-7xl font-bold text-[#6F3A9A]">2</p>
            <h3 class="text-3xl font-semibold mt-2">{{ $t('about.mission.mission2.title') }}</h3>
          </div>
          <div class="flex-1 w-full md:w-auto">
            <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=800"
              :alt="$t('about.mission.mission2.imageAlt')" class="rounded-xl shadow-lg w-full" />
          </div>
        </div>

        <!-- Mission 3 -->
        <div class="flex flex-col md:flex-row items-center gap-8 md:gap-12">
          <div class="flex-1 md:text-right">
            <p class="text-7xl font-bold text-red-500">3</p>
            <h3 class="text-3xl font-semibold mt-2">{{ $t('about.mission.mission3.title') }}</h3>
          </div>
          <div class="flex-1 w-full md:w-auto">
            <img src="https://images.unsplash.com/photo-1529400971008-f566de0e6dfc?q=80&w=800"
              :alt="$t('about.mission.mission3.imageAlt')" class="rounded-xl shadow-lg w-full" />
          </div>
        </div>
      </div>
    </section>

    <!-- Events Section -->
    <section class="events-section py-24 bg-white">
      <div class="container mx-auto px-6 text-center">
        <h2 class="text-5xl font-bold mb-16">{{ $t('about.events.title') }}</h2>
        <div class="flex justify-center items-center gap-4 md:gap-8">
          <div class="w-1/4 md:w-1/5">
            <img src="https://images.unsplash.com/photo-1585624898394-3914c33bae82?q=80&w=600"
              :alt="$t('about.events.event1.alt')" class="rounded-xl shadow-md filter grayscale w-full" />
          </div>
          <div class="w-1/2 md:w-2/5 relative">
            <img src="https://images.unsplash.com/photo-1512429211364-969a531818d6?q=80&w=800"
              :alt="$t('about.events.event2.alt')" class="rounded-xl shadow-2xl w-full" />
            <div class="absolute bottom-0 left-0 right-0 bg-white backdrop-blur-sm p-4 rounded-b-xl">
              <div class="flex justify-between items-center text-left">
                <div>
                  <p class="text-sm text-gray-500">{{ $t('about.events.event2.date') }}</p>
                  <h3 class="font-bold text-lg">{{ $t('about.events.event2.title') }}</h3>
                </div>
                <a href="#" class="text-black">
                  <Icon name="heroicons:arrow-top-right-on-square" class="h-6 w-6" />
                </a>
              </div>
            </div>
          </div>
          <div class="w-1/4 md:w-1/5">
            <img src="https://images.unsplash.com/photo-1534250529452-42b7194f13b3?q=80&w=600"
              :alt="$t('about.events.event3.alt')" class="rounded-xl shadow-md filter grayscale w-full" />
          </div>
        </div>
        <div class="flex justify-center mt-8 space-x-2">
          <span class="w-2 h-2 bg-gray-300 rounded-full"></span>
          <span class="w-4 h-2 bg-red-500 rounded-full"></span>
          <span class="w-2 h-2 bg-gray-300 rounded-full"></span>
        </div>
      </div>
    </section>

    <!-- HUB's Ecosystem Section -->
    <section class="ecosystem-section bg-[#1F292E] text-white py-24">
      <div class="container mx-auto px-6 text-center">
        <h2 class="text-5xl font-bold text-white">{{ $t('about.ecosystem.title') }}</h2>
        <p class="mt-4 max-w-2xl mx-auto text-gray-300">{{ $t('about.ecosystem.description') }}</p>
        <a href="#" class="mt-2 text-[#29D0C1] inline-block">{{ $t('about.ecosystem.cta') }}</a>

        <div class="mt-12 relative">
          <img src="https://i.imgur.com/7j4M2g9.png" :alt="$t('about.ecosystem.mapAlt')" class="w-full h-auto" />
        </div>

        <p class="mt-12 max-w-3xl mx-auto text-gray-400">
          {{ $t('about.ecosystem.structure') }}
        </p>
      </div>
    </section>

    <!-- Clubs in Ecosystem Section -->
    <section class="clubs-section py-24 bg-white">
      <div class="container mx-auto px-6">
        <div class="flex justify-between items-center mb-12">
          <h2 class="text-5xl font-bold">{{ $t('about.clubs.title') }}</h2>
          <BaseButton variant="outline" size="md" :label="$t('about.clubs.seeAll')" icon="heroicons:arrow-right"
            icon-position="right" class="bg-gray-100 text-[#29D0C1] hover:bg-gray-200" />
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <!-- Club 1 -->
          <BaseCard class="text-center border-2 border-red-500" :title="$t('about.clubs.club1.name')" padding="lg">
            <template #header>
              <img src="https://i.imgur.com/gK6kP9R.png" :alt="$t('about.clubs.club1.logoAlt')"
                class="h-24 w-24 mx-auto mb-4" />
              <span class="inline-block bg-red-100 text-red-700 text-xs font-semibold px-3 py-1 rounded-full mb-3">
                {{ $t('about.clubs.club1.location') }}
              </span>
            </template>
            <a href="#" class="mt-4 text-xs font-bold text-red-500 flex items-center justify-center gap-1">
              <Icon name="heroicons:magnifying-glass" class="h-4 w-4" />
              {{ $t('about.clubs.explore') }}
            </a>
          </BaseCard>

          <!-- Club 2 -->
          <BaseCard class="text-center" :title="$t('about.clubs.club2.name')" padding="lg">
            <template #header>
              <img src="https://i.imgur.com/V98N7Gj.png" :alt="$t('about.clubs.club2.logoAlt')"
                class="h-24 w-24 mx-auto mb-4" />
              <span class="inline-block bg-red-100 text-red-700 text-xs font-semibold px-3 py-1 rounded-full mb-3">
                {{ $t('about.clubs.club2.location') }}
              </span>
            </template>
          </BaseCard>

          <!-- Club 3 -->
          <BaseCard class="text-center" :title="$t('about.clubs.club3.name')" padding="lg">
            <template #header>
              <img src="https://i.imgur.com/1GvK0c7.png" :alt="$t('about.clubs.club3.logoAlt')"
                class="h-24 w-24 mx-auto mb-4 object-contain" />
              <span class="inline-block bg-red-100 text-red-700 text-xs font-semibold px-3 py-1 rounded-full mb-3">
                {{ $t('about.clubs.club3.location') }}
              </span>
            </template>
          </BaseCard>

          <!-- Club 4 -->
          <BaseCard class="text-center" :title="$t('about.clubs.club4.name')" padding="lg">
            <template #header>
              <img src="https://i.imgur.com/2s4R5oI.png" :alt="$t('about.clubs.club4.logoAlt')"
                class="h-24 w-24 mx-auto mb-4 object-contain" />
              <span class="inline-block bg-red-100 text-red-700 text-xs font-semibold px-3 py-1 rounded-full mb-3">
                {{ $t('about.clubs.club4.location') }}
              </span>
            </template>
          </BaseCard>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="cta-section py-24 text-center">
      <div class="container mx-auto px-6">
        <h2 class="text-4xl md:text-6xl font-bold impact-title leading-tight">
          {{ $t('about.cta.title') }}<br>{{ $t('about.cta.titleHighlight') }}
        </h2>
        <BaseButton variant="primary" size="lg" :label="$t('about.cta.button')" icon="heroicons:arrow-right"
          icon-position="right" class="mt-8 bg-[#29D0C1] hover:bg-opacity-90" />
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
// SEO and meta tags
useHead({
  title: 'About HUB - Leading Vietnam\'s Startup Ecosystem',
  meta: [
    {
      name: 'description',
      content: 'Leading Vietnam\'s startup ecosystem and building a global network to support entrepreneurial youth.'
    }
  ]
})

// Page title for i18n
// const { t } = useI18n() // Not needed as we use $t directly in template
</script>

<style scoped>
.about-page {
  background-color: var(--color-bg-primary);
}

.hub-title {
  color: #1E2C8D;
}

.hub-title span {
  color: #6F3A9A;
}

.impact-title {
  color: #1E2C8D;
}

.impact-title span {
  color: #6F3A9A;
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .hub-title {
    font-size: 3rem;
  }

  .impact-title {
    font-size: 2.5rem;
  }
}
</style>