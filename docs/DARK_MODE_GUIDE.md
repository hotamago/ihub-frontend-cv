# Dark Mode Guide for 1HUB Frontend

This guide explains how to use the comprehensive dark mode system implemented with Tailwind CSS and CSS variables.

## 🌓 Overview

Our dark mode system combines:

- **CSS Variables** for dynamic theming
- **Tailwind CSS** dark mode classes
- **Vue composable** for theme management
- **Automatic system preference detection**
- **Manual theme switching**

## 🎨 Color System

### Dynamic Colors (Recommended)

These colors automatically respond to theme changes:

```vue
<template>
  <!-- Backgrounds -->
  <div class="bg-background-primary">Primary background</div>
  <div class="bg-background-secondary">Secondary background</div>
  <div class="bg-background-tertiary">Tertiary background</div>

  <!-- Text -->
  <p class="text-text-primary">Primary text</p>
  <p class="text-text-secondary">Secondary text</p>
  <p class="text-text-tertiary">Tertiary text</p>

  <!-- Borders -->
  <div class="border border-border-primary">Primary border</div>
</template>
```

### Tailwind Dark Mode Classes

Use `dark:` prefix for dark mode specific styles:

```vue
<template>
  <!-- Basic dark mode -->
  <div class="bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
    Content that changes based on theme
  </div>

  <!-- Color scales -->
  <div class="bg-primary-100 dark:bg-primary-800">
    Primary color that adapts
  </div>

  <!-- Interactive elements -->
  <button
    class="bg-primary-500 hover:bg-primary-600 
                 dark:bg-primary-400 dark:hover:bg-primary-300"
  >
    Button with dark mode hover states
  </button>
</template>
```

### Brand Colors

1HUB specific colors available globally:

```vue
<template>
  <div class="bg-cyan-custom">Cyan custom color</div>
  <div class="bg-dark-slate">Dark slate color</div>
  <div class="bg-light-gray">Light gray color</div>
</template>
```

## 🎛️ Theme Management

### Using the Theme Composable

```vue
<script setup>
const {
  currentTheme, // 'light' | 'dark'
  isDarkMode, // boolean computed
  toggleTheme, // function to toggle theme
  setTheme, // function to set specific theme
  getCurrentThemeInfo, // theme metadata
} = useTheme();

// Toggle between light and dark
const handleToggle = () => {
  toggleTheme();
};

// Set specific theme
const switchToLight = () => {
  setTheme("light");
};

const switchToDark = () => {
  setTheme("dark");
};
</script>
```

### Theme Initialization

The theme system automatically:

1. Checks for saved theme in localStorage
2. Falls back to system preference
3. Sets the appropriate CSS classes and attributes

## 🎯 Available Color Scales

### Primary Colors

```html
<!-- Light: Blue-500, Dark: Blue-400 -->
<div class="bg-primary-500 dark:bg-primary-400">Primary</div>

<!-- Full scale: 50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950 -->
<div class="bg-primary-50 dark:bg-primary-950">Lightest/Darkest</div>
```

### Secondary Colors

```html
<!-- Slate color scale -->
<div class="bg-secondary-100 dark:bg-secondary-800">Secondary</div>
```

### Semantic Colors

```html
<!-- Success -->
<div class="bg-success-500 dark:bg-success-400">Success</div>

<!-- Warning -->
<div class="bg-warning-500 dark:bg-warning-400">Warning</div>

<!-- Error -->
<div class="bg-error-500 dark:bg-error-400">Error</div>

<!-- Info -->
<div class="bg-info-500 dark:bg-info-400">Info</div>
```

## 🛠️ Best Practices

### 1. Use Dynamic Colors for Layouts

```vue
<template>
  <!-- Good: Automatically adapts to theme -->
  <div class="bg-background-primary text-text-primary">Main content area</div>
</template>
```

### 2. Use Tailwind Classes for Components

```vue
<template>
  <!-- Good: Explicit dark mode control -->
  <button
    class="bg-white dark:bg-gray-800 
                 text-gray-900 dark:text-white
                 border border-gray-300 dark:border-gray-600"
  >
    Component button
  </button>
</template>
```

### 3. Combine Both Approaches

```vue
<template>
  <div class="bg-background-primary">
    <!-- Dynamic background -->
    <h1 class="text-text-primary">Title</h1>
    <!-- Dynamic text -->

    <button class="bg-primary-500 dark:bg-primary-400 text-white">
      <!-- Tailwind control -->
      Action Button
    </button>
  </div>
</template>
```

### 4. Theme-Aware Icons

```vue
<script setup>
const { getCurrentThemeInfo } = useTheme();
</script>

<template>
  <Icon :name="getCurrentThemeInfo.icon" />
  <!-- Shows sun icon in light mode, moon icon in dark mode -->
</template>
```

## 🎭 Theme Switcher Component

Create a theme switcher anywhere in your app:

```vue
<template>
  <button
    @click="toggleTheme"
    class="p-2 rounded-lg transition-colors
           bg-background-secondary hover:bg-background-tertiary"
    :title="$t('common.theme.toggle')"
  >
    <Icon :name="getCurrentThemeInfo.icon" class="w-5 h-5" />
    <span class="sr-only">
      {{ $t(`common.theme.${getCurrentThemeInfo.key}`) }}
    </span>
  </button>
</template>

<script setup>
const { toggleTheme, getCurrentThemeInfo } = useTheme();
</script>
```

## 🎨 Custom CSS Variables

All colors are available as CSS variables in both formats:

```css
/* CSS Variables (for custom CSS) */
.custom-element {
  background-color: var(--color-primary-500);
  color: var(--color-text-primary);
}

/* RGB format for Tailwind (automatically handled) */
.tailwind-element {
  /* Tailwind uses: rgb(var(--color-primary-500-rgb) / <alpha-value>) */
}
```

## 📱 System Integration

### Automatic Theme Detection

```javascript
// The system automatically detects:
// 1. Saved theme preference (localStorage)
// 2. System color scheme preference
// 3. Defaults to light mode
```

### CSS Classes Applied

```html
<!-- Light mode -->
<html data-theme="light">
  <!-- Light theme active -->
</html>

<!-- Dark mode -->
<html data-theme="dark" class="dark">
  <!-- Dark theme active -->
</html>
```

## 🔧 Configuration

### Adding New Colors

1. Add to `assets/css/variables.css`:

```css
:root {
  /* Hex value */
  --color-custom-500: #your-color;

  /* RGB value for Tailwind */
  --color-custom-500-rgb: r g b;
}
```

2. Add to `tailwind.config.js`:

```javascript
colors: {
  custom: {
    500: 'rgb(var(--color-custom-500-rgb) / <alpha-value>)'
  }
}
```

### Custom Theme Behavior

Modify the `useTheme` composable to add custom logic:

```typescript
// composables/useTheme.ts
const setTheme = (theme: "light" | "dark") => {
  // Your custom logic here
  currentTheme.value = theme;

  if (isClient()) {
    // Custom DOM manipulation
    document.documentElement.setAttribute("data-theme", theme);
    document.documentElement.classList.toggle("dark", theme === "dark");
  }
};
```

## 🧪 Testing Dark Mode

Use the demo component to test your implementation:

```vue
<template>
  <DarkModeExample />
</template>

<script setup>
import DarkModeExample from "~/components/examples/DarkModeExample.vue";
</script>
```

## 🚀 Quick Start Checklist

- [x] ✅ Tailwind CSS configured with dark mode
- [x] ✅ CSS variables system implemented
- [x] ✅ Theme composable available
- [x] ✅ Automatic initialization
- [ ] 🎯 Update your components to use dark mode classes
- [ ] 🎯 Test theme switching functionality
- [ ] 🎯 Customize colors for your brand

Start using dark mode classes in your components and enjoy automatic theme switching! 🌓
