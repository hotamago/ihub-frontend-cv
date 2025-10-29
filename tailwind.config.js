/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./components/**/*.{js,vue,ts}",
    "./layouts/**/*.vue",
    "./pages/**/*.vue",
    "./plugins/**/*.{js,ts}",
    "./app.vue",
    "./error.vue",
  ],

  // Enable dark mode using class strategy to work with the existing theme system
  darkMode: "class",

  theme: {
    extend: {
      // Colors using CSS variables for seamless theme switching
      colors: {
        // Primary brand colors
        primary: {
          50: "rgb(var(--color-primary-50-rgb) / <alpha-value>)",
          100: "rgb(var(--color-primary-100-rgb) / <alpha-value>)",
          200: "rgb(var(--color-primary-200-rgb) / <alpha-value>)",
          300: "rgb(var(--color-primary-300-rgb) / <alpha-value>)",
          400: "rgb(var(--color-primary-400-rgb) / <alpha-value>)",
          500: "rgb(var(--color-primary-500-rgb) / <alpha-value>)",
          600: "rgb(var(--color-primary-600-rgb) / <alpha-value>)",
          700: "rgb(var(--color-primary-700-rgb) / <alpha-value>)",
          800: "rgb(var(--color-primary-800-rgb) / <alpha-value>)",
          900: "rgb(var(--color-primary-900-rgb) / <alpha-value>)",
          950: "rgb(var(--color-primary-950-rgb) / <alpha-value>)",
          DEFAULT: "rgb(var(--color-primary-500-rgb) / <alpha-value>)",
        },

        // Secondary colors
        secondary: {
          50: "rgb(var(--color-secondary-50-rgb) / <alpha-value>)",
          100: "rgb(var(--color-secondary-100-rgb) / <alpha-value>)",
          200: "rgb(var(--color-secondary-200-rgb) / <alpha-value>)",
          300: "rgb(var(--color-secondary-300-rgb) / <alpha-value>)",
          400: "rgb(var(--color-secondary-400-rgb) / <alpha-value>)",
          500: "rgb(var(--color-secondary-500-rgb) / <alpha-value>)",
          600: "rgb(var(--color-secondary-600-rgb) / <alpha-value>)",
          700: "rgb(var(--color-secondary-700-rgb) / <alpha-value>)",
          800: "rgb(var(--color-secondary-800-rgb) / <alpha-value>)",
          900: "rgb(var(--color-secondary-900-rgb) / <alpha-value>)",
          DEFAULT: "rgb(var(--color-secondary-500-rgb) / <alpha-value>)",
        },

        // Accent colors
        accent: {
          50: "rgb(var(--color-accent-50-rgb) / <alpha-value>)",
          100: "rgb(var(--color-accent-100-rgb) / <alpha-value>)",
          200: "rgb(var(--color-accent-200-rgb) / <alpha-value>)",
          300: "rgb(var(--color-accent-300-rgb) / <alpha-value>)",
          400: "rgb(var(--color-accent-400-rgb) / <alpha-value>)",
          500: "rgb(var(--color-accent-500-rgb) / <alpha-value>)",
          600: "rgb(var(--color-accent-600-rgb) / <alpha-value>)",
          700: "rgb(var(--color-accent-700-rgb) / <alpha-value>)",
          800: "rgb(var(--color-accent-800-rgb) / <alpha-value>)",
          900: "rgb(var(--color-accent-900-rgb) / <alpha-value>)",
          DEFAULT: "rgb(var(--color-accent-500-rgb) / <alpha-value>)",
        },

        // Neutral/Gray colors
        gray: {
          50: "var(--color-gray-50)",
          100: "var(--color-gray-100)",
          200: "var(--color-gray-200)",
          300: "var(--color-gray-300)",
          400: "var(--color-gray-400)",
          500: "var(--color-gray-500)",
          600: "var(--color-gray-600)",
          700: "var(--color-gray-700)",
          800: "var(--color-gray-800)",
          900: "var(--color-gray-900)",
          DEFAULT: "var(--color-gray-500)",
        },

        // Essential colors for better Tailwind compatibility
        white: "var(--color-white)",
        black: "var(--color-black)",

        // 1HUB Brand colors
        "cyan-custom": "var(--color-cyan-custom)",
        "cyan-custom-hover": "var(--color-cyan-custom-hover)",
        "dark-slate": "var(--color-dark-slate)",
        "dark-slate-light": "var(--color-dark-slate-light)",
        "light-gray": "var(--color-light-gray)",

        // Semantic colors
        success: {
          50: "rgb(var(--color-success-50) / <alpha-value>)",
          100: "rgb(var(--color-success-100) / <alpha-value>)",
          200: "rgb(var(--color-success-200) / <alpha-value>)",
          300: "rgb(var(--color-success-300) / <alpha-value>)",
          400: "rgb(var(--color-success-400) / <alpha-value>)",
          500: "rgb(var(--color-success-500) / <alpha-value>)",
          600: "rgb(var(--color-success-600) / <alpha-value>)",
          700: "rgb(var(--color-success-700) / <alpha-value>)",
          800: "rgb(var(--color-success-800) / <alpha-value>)",
          900: "rgb(var(--color-success-900) / <alpha-value>)",
          DEFAULT: "rgb(var(--color-success-500) / <alpha-value>)",
        },

        warning: {
          50: "rgb(var(--color-warning-50) / <alpha-value>)",
          100: "rgb(var(--color-warning-100) / <alpha-value>)",
          200: "rgb(var(--color-warning-200) / <alpha-value>)",
          300: "rgb(var(--color-warning-300) / <alpha-value>)",
          400: "rgb(var(--color-warning-400) / <alpha-value>)",
          500: "rgb(var(--color-warning-500) / <alpha-value>)",
          600: "rgb(var(--color-warning-600) / <alpha-value>)",
          700: "rgb(var(--color-warning-700) / <alpha-value>)",
          800: "rgb(var(--color-warning-800) / <alpha-value>)",
          900: "rgb(var(--color-warning-900) / <alpha-value>)",
          DEFAULT: "rgb(var(--color-warning-500) / <alpha-value>)",
        },

        error: {
          50: "rgb(var(--color-error-50) / <alpha-value>)",
          100: "rgb(var(--color-error-100) / <alpha-value>)",
          200: "rgb(var(--color-error-200) / <alpha-value>)",
          300: "rgb(var(--color-error-300) / <alpha-value>)",
          400: "rgb(var(--color-error-400) / <alpha-value>)",
          500: "rgb(var(--color-error-500) / <alpha-value>)",
          600: "rgb(var(--color-error-600) / <alpha-value>)",
          700: "rgb(var(--color-error-700) / <alpha-value>)",
          800: "rgb(var(--color-error-800) / <alpha-value>)",
          900: "rgb(var(--color-error-900) / <alpha-value>)",
          DEFAULT: "rgb(var(--color-error-500) / <alpha-value>)",
        },

        info: {
          50: "rgb(var(--color-info-50) / <alpha-value>)",
          100: "rgb(var(--color-info-100) / <alpha-value>)",
          200: "rgb(var(--color-info-200) / <alpha-value>)",
          300: "rgb(var(--color-info-300) / <alpha-value>)",
          400: "rgb(var(--color-info-400) / <alpha-value>)",
          500: "rgb(var(--color-info-500) / <alpha-value>)",
          600: "rgb(var(--color-info-600) / <alpha-value>)",
          700: "rgb(var(--color-info-700) / <alpha-value>)",
          800: "rgb(var(--color-info-800) / <alpha-value>)",
          900: "rgb(var(--color-info-900) / <alpha-value>)",
          DEFAULT: "rgb(var(--color-info-500) / <alpha-value>)",
        },

        // Dynamic background and text colors that respond to theme
        "background-primary": "var(--color-bg-primary)",
        "background-secondary": "var(--color-bg-secondary)",
        "background-tertiary": "var(--color-bg-tertiary)",
        "background-inverse": "var(--color-bg-inverse)",

        "text-primary": "var(--color-text-primary)",
        "text-secondary": "var(--color-text-secondary)",
        "text-tertiary": "var(--color-text-tertiary)",
        "text-inverse": "var(--color-text-inverse)",
        "text-disabled": "var(--color-text-disabled)",

        "border-primary": "var(--color-border-primary)",
        "border-secondary": "var(--color-border-secondary)",
        "border-tertiary": "var(--color-border-tertiary)",
      },

      // Spacing scale from CSS variables
      spacing: {
        xs: "var(--spacing-xs)",
        sm: "var(--spacing-sm)",
        md: "var(--spacing-md)",
        lg: "var(--spacing-lg)",
        xl: "var(--spacing-xl)",
        "2xl": "var(--spacing-2xl)",
        "3xl": "var(--spacing-3xl)",
        "4xl": "var(--spacing-4xl)",
        "5xl": "var(--spacing-5xl)",
      },

      // Typography
      fontFamily: {
        sans: "var(--font-family-sans)",
        serif: "var(--font-family-serif)",
        mono: "var(--font-family-mono)",
      },

      fontSize: {
        xs: "var(--font-size-xs)",
        sm: "var(--font-size-sm)",
        base: "var(--font-size-base)",
        lg: "var(--font-size-lg)",
        xl: "var(--font-size-xl)",
        "2xl": "var(--font-size-2xl)",
        "3xl": "var(--font-size-3xl)",
        "4xl": "var(--font-size-4xl)",
        "5xl": "var(--font-size-5xl)",
        "6xl": "var(--font-size-6xl)",
      },

      fontWeight: {
        thin: "var(--font-weight-thin)",
        light: "var(--font-weight-light)",
        normal: "var(--font-weight-normal)",
        medium: "var(--font-weight-medium)",
        semibold: "var(--font-weight-semibold)",
        bold: "var(--font-weight-bold)",
        extrabold: "var(--font-weight-extrabold)",
        black: "var(--font-weight-black)",
      },

      lineHeight: {
        tight: "var(--line-height-tight)",
        snug: "var(--line-height-snug)",
        normal: "var(--line-height-normal)",
        relaxed: "var(--line-height-relaxed)",
        loose: "var(--line-height-loose)",
      },

      // Border radius
      borderRadius: {
        none: "var(--border-radius-none)",
        sm: "var(--border-radius-sm)",
        md: "var(--border-radius-md)",
        lg: "var(--border-radius-lg)",
        xl: "var(--border-radius-xl)",
        "2xl": "var(--border-radius-2xl)",
        full: "var(--border-radius-full)",
      },

      // Box shadows
      boxShadow: {
        sm: "var(--shadow-sm)",
        md: "var(--shadow-md)",
        lg: "var(--shadow-lg)",
        xl: "var(--shadow-xl)",
        "2xl": "var(--shadow-2xl)",
      },

      // Z-index
      zIndex: {
        dropdown: "var(--z-index-dropdown)",
        sticky: "var(--z-index-sticky)",
        fixed: "var(--z-index-fixed)",
        "modal-backdrop": "var(--z-index-modal-backdrop)",
        modal: "var(--z-index-modal)",
        popover: "var(--z-index-popover)",
        tooltip: "var(--z-index-tooltip)",
      },

      // Transitions
      transitionDuration: {
        fast: "var(--transition-fast)",
        normal: "var(--transition-normal)",
        slow: "var(--transition-slow)",
      },

      // Screens/Breakpoints
      screens: {
        sm: "var(--breakpoint-sm)",
        md: "var(--breakpoint-md)",
        lg: "var(--breakpoint-lg)",
        xl: "var(--breakpoint-xl)",
        "2xl": "var(--breakpoint-2xl)",
      },
    },
  },

  plugins: [
    // Add any additional Tailwind plugins here
  ],
};
