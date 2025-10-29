# BaseTimeline Component Documentation

## Overview

The `BaseTimeline` component is a flexible and customizable timeline component that displays a series of events or milestones in chronological order. It supports multiple variants, alignments, sizes, and themes while maintaining consistency with the project's design system.

## Features

- ✅ **Multiple Variants**: Default (vertical), horizontal, and custom layouts
- ✅ **Alignment Options**: Left, center, and right alignment
- ✅ **Size Variants**: Small, medium, and large sizes
- ✅ **Theme Support**: Compatible with light, dark, and green hacker themes
- ✅ **Responsive Design**: Mobile-first approach with responsive breakpoints
- ✅ **Animation**: Optional staggered fade-in animations
- ✅ **Interactive**: Clickable timeline items with event handling
- ✅ **Internationalization**: Full i18n support with translation keys
- ✅ **Accessibility**: Semantic HTML and ARIA-friendly structure
- ✅ **Customizable**: Extensive prop options for customization

## Basic Usage

```vue
<template>
  <BaseTimeline
    :title="$t('timeline.title')"
    :items="timelineItems"
    @item-click="handleItemClick"
  />
</template>

<script setup lang="ts">
const timelineItems = ref([
  {
    time: "13:00 - 13:35",
    date: "13/04/2024",
    title: "Opening Ceremony",
    description: "Official opening of the event with partners and guests.",
    variant: "default",
    shadow: true,
    hoverable: true,
  },
  {
    time: "13:35 - 15:00",
    date: "13/04/2024",
    title: "Network Launch",
    description:
      "Introduction and launch of the network with strategic partners.",
    variant: "default",
    shadow: true,
    hoverable: true,
  },
]);

const handleItemClick = (item, index) => {
  console.log("Clicked item:", item, "at index:", index);
};
</script>
```

## Props

### BaseTimelineProps

| Prop             | Type                                      | Default     | Description                                    |
| ---------------- | ----------------------------------------- | ----------- | ---------------------------------------------- |
| `title`          | `string`                                  | `undefined` | Main title displayed above the timeline        |
| `items`          | `TimelineItem[]`                          | `[]`        | Array of timeline items to display             |
| `variant`        | `'default' \| 'vertical' \| 'horizontal'` | `'default'` | Layout variant of the timeline                 |
| `alignment`      | `'left' \| 'center' \| 'right'`           | `'left'`    | Alignment of timeline items                    |
| `size`           | `'sm' \| 'md' \| 'lg'`                    | `'md'`      | Size variant affecting typography and spacing  |
| `showConnectors` | `boolean`                                 | `true`      | Whether to show connecting lines between items |
| `animated`       | `boolean`                                 | `true`      | Whether to show staggered fade-in animations   |

### TimelineItem

| Property      | Type                                                | Default     | Description                                |
| ------------- | --------------------------------------------------- | ----------- | ------------------------------------------ |
| `title`       | `string`                                            | `undefined` | Title of the timeline item                 |
| `description` | `string`                                            | `undefined` | Description text for the item              |
| `time`        | `string`                                            | `undefined` | Time range (e.g., "13:00 - 13:35")         |
| `date`        | `string`                                            | `undefined` | Date of the event                          |
| `footer`      | `string`                                            | `undefined` | Footer text for the item                   |
| `variant`     | `'default' \| 'outlined' \| 'elevated' \| 'filled'` | `'default'` | Card variant for the item                  |
| `shadow`      | `boolean`                                           | `true`      | Whether to show shadow on the card         |
| `hoverable`   | `boolean`                                           | `false`     | Whether the card should have hover effects |
| `clickable`   | `boolean`                                           | `false`     | Whether the card is clickable              |
| `data`        | `Record<string, unknown>`                           | `undefined` | Additional data for the item               |

## Events

| Event        | Payload                               | Description                                       |
| ------------ | ------------------------------------- | ------------------------------------------------- |
| `item-click` | `(item: TimelineItem, index: number)` | Emitted when a clickable timeline item is clicked |

## Variants

### Layout Variants

#### Default (Vertical)

```vue
<BaseTimeline :items="items" variant="default" />
```

- Traditional vertical timeline layout
- Items stacked from top to bottom
- Connecting lines between items
- Best for chronological events

#### Horizontal

```vue
<BaseTimeline :items="items" variant="horizontal" />
```

- Horizontal scrolling layout
- Items arranged side by side
- No connecting lines
- Best for overview of events

### Alignment Variants

#### Left Aligned (Default)

```vue
<BaseTimeline :items="items" alignment="left" />
```

#### Center Aligned

```vue
<BaseTimeline :items="items" alignment="center" />
```

#### Right Aligned

```vue
<BaseTimeline :items="items" alignment="right" />
```

### Size Variants

#### Small

```vue
<BaseTimeline :items="items" size="sm" />
```

#### Medium (Default)

```vue
<BaseTimeline :items="items" size="md" />
```

#### Large

```vue
<BaseTimeline :items="items" size="lg" />
```

## Card Variants

Each timeline item uses the `BaseCard` component with these variants:

- **default**: Standard card with border and background
- **outlined**: Transparent background with border
- **elevated**: Card with shadow and no border
- **filled**: Card with filled background

## Advanced Usage

### Interactive Timeline

```vue
<template>
  <BaseTimeline :items="interactiveItems" @item-click="handleItemClick" />
</template>

<script setup lang="ts">
const interactiveItems = ref([
  {
    time: "09:00 - 10:00",
    title: "Registration",
    description: "Check-in and welcome coffee.",
    variant: "outlined",
    clickable: true,
    hoverable: true,
  },
  {
    time: "10:00 - 11:30",
    title: "Keynote Speech",
    description: "Opening keynote from industry leaders.",
    variant: "elevated",
    clickable: true,
    hoverable: true,
  },
]);

const handleItemClick = (item, index) => {
  // Navigate to detail page or show modal
  navigateTo(`/event/${index}`);
};
</script>
```

### Custom Content with Slots

```vue
<template>
  <BaseTimeline :items="items">
    <template #item-0="{ item, index }">
      <div class="custom-content">
        <img :src="item.image" :alt="item.title" />
        <div class="custom-actions">
          <button @click="registerForEvent(index)">Register</button>
        </div>
      </div>
    </template>
  </BaseTimeline>
</template>
```

### Timeline without Connectors

```vue
<BaseTimeline :items="items" :show-connectors="false" />
```

### Timeline without Animation

```vue
<BaseTimeline :items="items" :animated="false" />
```

## Internationalization

The component supports full i18n integration. Add these keys to your locale files:

```json
{
  "timeline": {
    "title": "Timeline",
    "variants": {
      "default": "Default",
      "vertical": "Vertical",
      "horizontal": "Horizontal"
    },
    "alignments": {
      "left": "Left",
      "center": "Center",
      "right": "Right"
    },
    "sizes": {
      "sm": "Small",
      "md": "Medium",
      "lg": "Large"
    },
    "events": {
      "opening": "Opening",
      "networkLaunch": "Network Launch",
      "workshopStartup": "Workshop: Startup Essentials",
      "workshopAI": "AI & Blockchain Workshop",
      "closing": "Closing"
    }
  }
}
```

## Theme Support

The component automatically adapts to the current theme:

### Light Theme

- Primary colors for dots and accents
- Standard shadows and borders
- Light backgrounds

### Dark Theme

- Adjusted colors for dark backgrounds
- Darker borders and shadows
- Maintained contrast ratios

### Green Hacker Theme

- Neon green accents
- Glowing effects on dots
- Matrix-style color scheme

## CSS Customization

The component uses CSS variables from the design system:

```css
/* Timeline dot */
.base-timeline__dot {
  background: var(--color-primary-500);
  border-color: var(--color-bg-primary);
  box-shadow: 0 0 0 3px var(--color-primary-500);
}

/* Timeline line */
.base-timeline__line {
  background: var(--color-border-primary);
}

/* Text colors */
.base-timeline__time {
  color: var(--color-primary-600);
}

.base-timeline__item-title {
  color: var(--color-text-primary);
}

.base-timeline__description {
  color: var(--color-text-secondary);
}
```

## Responsive Behavior

- **Desktop**: Full layout with all features
- **Tablet**: Maintains layout with adjusted spacing
- **Mobile**:
  - Timeline items stack vertically
  - No connecting lines
  - Header information stacks vertically
  - Horizontal timeline switches to vertical

## Accessibility

- Semantic HTML structure
- Proper heading hierarchy
- ARIA labels for interactive elements
- Keyboard navigation support
- Screen reader friendly

## Performance

- Lazy loading of animations
- Efficient re-rendering with Vue 3 reactivity
- Optimized CSS with CSS variables
- Minimal JavaScript overhead

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- IE11+ (with polyfills)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Examples

### Event Timeline

```vue
<BaseTimeline
  :title="$t('timeline.title')"
  :items="eventItems"
  variant="default"
  alignment="left"
  size="md"
/>
```

### Project Milestones

```vue
<BaseTimeline
  :title="'Project Milestones'"
  :items="milestoneItems"
  variant="horizontal"
  size="lg"
/>
```

### User Journey

```vue
<BaseTimeline
  :title="'User Journey'"
  :items="journeyItems"
  variant="default"
  alignment="center"
  :show-connectors="false"
/>
```

## Troubleshooting

### Common Issues

1. **Items not displaying**: Check that the `items` prop is properly formatted
2. **Styling issues**: Ensure CSS variables are loaded from `variables.css`
3. **Animation not working**: Verify `animated` prop is set to `true`
4. **Click events not firing**: Set `clickable: true` on timeline items

### Debug Mode

Enable debug logging in development:

```vue
<script setup lang="ts">
// In development mode
if (import.meta.dev) {
  console.log("Timeline items:", timelineItems.value);
}
</script>
```

## Related Components

- `BaseCard` - Used for individual timeline items
- `BaseButton` - For interactive elements within timeline items
- `BaseModal` - For displaying detailed information
- `BaseToast` - For notifications on item clicks

## Migration Guide

### From HTML Timeline

If migrating from the HTML timeline design:

1. Convert HTML structure to `TimelineItem` objects
2. Replace hardcoded text with i18n keys
3. Use component props for customization
4. Add event handlers for interactivity

### From Other Timeline Libraries

1. Map existing data structure to `TimelineItem` interface
2. Replace library-specific classes with component props
3. Update event handlers to use component events
4. Test theme compatibility

## Contributing

When contributing to the timeline component:

1. Follow the established TypeScript patterns
2. Add proper JSDoc comments
3. Include unit tests for new features
4. Update documentation for any changes
5. Test across all supported themes
6. Ensure responsive behavior works correctly
