# BaseCarousel Component

A comprehensive, accessible, and customizable carousel component for Nuxt 3 applications with full theme support and internationalization.

## Features

- 🎯 **Fully Accessible** - ARIA labels, keyboard navigation, screen reader support
- 🎨 **Theme Compatible** - Works with light, dark, and green-hacker themes
- 🌍 **Internationalized** - Multi-language support with i18n
- 📱 **Responsive** - Mobile-first design with touch/swipe support
- ⚡ **Performance Optimized** - Lazy loading, smooth transitions
- 🎛️ **Highly Configurable** - Extensive props for customization
- 🎪 **Multiple Display Modes** - Single slide, multiple slides, thumbnails
- 🔄 **Autoplay Support** - Configurable autoplay with pause on hover
- 🎮 **Programmatic Control** - Exposed methods for external control

## Basic Usage

```vue
<template>
  <BaseCarousel
    :items="carouselItems"
    height="400px"
    :autoplay="true"
    :autoplay-speed="5000"
  />
</template>

<script setup>
const carouselItems = ref([
  {
    id: 1,
    image: "/path/to/image1.jpg",
    alt: "Description of image 1",
    title: "Slide Title 1",
    description: "Slide description 1",
  },
  {
    id: 2,
    image: "/path/to/image2.jpg",
    alt: "Description of image 2",
    title: "Slide Title 2",
    description: "Slide description 2",
  },
]);
</script>
```

## Props

| Prop                 | Type             | Default   | Description                         |
| -------------------- | ---------------- | --------- | ----------------------------------- |
| `items`              | `CarouselItem[]` | `[]`      | Array of carousel items (required)  |
| `autoplay`           | `boolean`        | `false`   | Enable automatic slide transitions  |
| `autoplaySpeed`      | `number`         | `5000`    | Autoplay interval in milliseconds   |
| `loop`               | `boolean`        | `true`    | Enable infinite loop                |
| `showArrows`         | `boolean`        | `true`    | Show navigation arrows              |
| `showIndicators`     | `boolean`        | `true`    | Show slide indicators               |
| `showThumbnails`     | `boolean`        | `false`   | Show thumbnail navigation           |
| `showProgress`       | `boolean`        | `false`   | Show progress bar                   |
| `height`             | `string`         | `'400px'` | Carousel height                     |
| `width`              | `string`         | `'100%'`  | Carousel width                      |
| `transitionDuration` | `number`         | `300`     | Transition duration in milliseconds |
| `pauseOnHover`       | `boolean`        | `true`    | Pause autoplay on hover             |
| `swipeable`          | `boolean`        | `true`    | Enable touch/swipe navigation       |
| `keyboard`           | `boolean`        | `true`    | Enable keyboard navigation          |
| `startIndex`         | `number`         | `0`       | Initial slide index                 |
| `slidesToShow`       | `number`         | `1`       | Number of slides to show at once    |
| `slidesToScroll`     | `number`         | `1`       | Number of slides to scroll          |
| `infinite`           | `boolean`        | `true`    | Enable infinite scrolling           |
| `responsive`         | `boolean`        | `true`    | Enable responsive behavior          |

## CarouselItem Interface

```typescript
interface CarouselItem {
  id?: string | number;
  image?: string;
  thumbnail?: string;
  alt?: string;
  title?: string;
  description?: string;
  [key: string]: unknown;
}
```

## Events

| Event           | Payload                               | Description                 |
| --------------- | ------------------------------------- | --------------------------- |
| `slideChange`   | `(index: number)`                     | Fired when slide changes    |
| `slideClick`    | `(item: CarouselItem, index: number)` | Fired when slide is clicked |
| `autoplayStart` | `()`                                  | Fired when autoplay starts  |
| `autoplayStop`  | `()`                                  | Fired when autoplay stops   |

## Exposed Methods

The component exposes the following methods for programmatic control:

```typescript
// Access via template ref
const carouselRef = ref()

// Available methods
carouselRef.value.goToSlide(index: number)
carouselRef.value.goToNext()
carouselRef.value.goToPrevious()
carouselRef.value.startAutoplay()
carouselRef.value.stopAutoplay()
carouselRef.value.currentIndex // readonly
```

## Custom Slide Content

Use the `slide` slot to customize slide content:

```vue
<BaseCarousel :items="items" height="500px">
  <template #slide="{ item, index, isActive }">
    <div class="custom-slide">
      <img :src="item.image" :alt="item.alt" />
      <div class="slide-content">
        <h3>{{ item.title }}</h3>
        <p>{{ item.description }}</p>
      </div>
    </div>
  </template>
</BaseCarousel>
```

## Advanced Examples

### Multiple Slides Display

```vue
<BaseCarousel
  :items="items"
  height="300px"
  :slides-to-show="3"
  :slides-to-scroll="1"
  :infinite="true"
/>
```

### Controlled Carousel

```vue
<template>
  <div>
    <div class="controls">
      <BaseButton @click="carousel?.goToPrevious()">Previous</BaseButton>
      <BaseButton @click="carousel?.goToNext()">Next</BaseButton>
      <BaseButton @click="carousel?.goToSlide(2)">Go to Slide 3</BaseButton>
    </div>

    <BaseCarousel
      ref="carousel"
      :items="items"
      :autoplay="false"
      @slide-change="handleSlideChange"
    />
  </div>
</template>

<script setup>
const carousel = ref()
const currentSlide = ref(0)

const handleSlideChange = (index: number) => {
  currentSlide.value = index
}
</script>
```

### Carousel with Thumbnails and Progress

```vue
<BaseCarousel
  :items="items"
  height="400px"
  :show-thumbnails="true"
  :show-progress="true"
  :autoplay="true"
  :autoplay-speed="4000"
/>
```

## Keyboard Navigation

The carousel supports keyboard navigation when `keyboard` prop is enabled:

- `Arrow Left` - Previous slide
- `Arrow Right` - Next slide
- `Home` - First slide
- `End` - Last slide
- `Enter` / `Space` - Activate buttons

## Touch/Swipe Support

On touch devices, the carousel supports:

- Swipe left/right to navigate
- Tap indicators to jump to specific slides
- Tap thumbnails to navigate

## Theme Support

The component automatically adapts to the current theme:

- **Light Theme**: Clean, modern appearance
- **Dark Theme**: Dark backgrounds with light text
- **Green Hacker Theme**: Matrix-style green accents

## Accessibility Features

- ARIA labels for all interactive elements
- Keyboard navigation support
- Screen reader friendly
- Focus management
- Reduced motion support
- High contrast compatibility

## CSS Customization

The component uses CSS custom properties for easy theming:

```css
.base-carousel {
  --carousel-border-radius: 0.5rem;
  --carousel-shadow: var(--shadow-sm);
  --carousel-bg: var(--color-bg-secondary);
}

.base-carousel__arrow {
  --arrow-size: 3rem;
  --arrow-bg: var(--color-bg-secondary);
  --arrow-color: var(--color-text-primary);
}
```

## Performance Considerations

- Images are lazy-loaded using `@nuxt/image`
- Transitions are hardware-accelerated
- Autoplay is paused when tab is not visible
- Touch events are debounced for smooth performance

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile browsers (iOS Safari, Chrome Mobile)
- Touch device support
- Keyboard navigation support

## Demo

Visit `/carousel-demo` to see all features in action with various configurations and examples.
