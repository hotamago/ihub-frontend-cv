# Platform - Frontend SSR

A modern Nuxt 3 application with PrimeVue UI components, multi-language support, and FastAPI backend integration.

## 🚀 Features

- **Nuxt 3** - Modern Vue.js framework with SSR
- **PrimeVue** - Rich UI component library
- **Multi-language** - Support for English, Vietnamese, and Japanese
- **TypeScript** - Full type safety
- **Responsive Design** - Mobile-first approach
- **FastAPI Integration** - Ready for backend API connection
- **Modern CSS** - CSS variables and utility classes
- **SEO Optimized** - Meta tags and structured data

## 📁 Project Structure

```
├── assets/
│   ├── css/
│   │   ├── variables.css      # CSS variables and design tokens
│   │   └── global.css         # Global styles and utilities
│   ├── images/                # Static images
│   └── fonts/                 # Custom fonts
├── components/
│   ├── base/                  # Base reusable components
│   ├── layout/                # Layout components (Header, Footer)
│   └── ui/                    # UI components (LoadingSpinner, etc.)
├── composables/
│   └── useApi.ts              # API integration composable
├── layouts/
│   └── default.vue            # Default layout template
├── locales/
│   ├── en.json                # English translations
│   ├── vi.json                # Vietnamese translations
│   └── ja.json                # Japanese translations
├── middleware/                # Route middleware
├── pages/
│   └── index.vue              # Home page
├── plugins/                   # Nuxt plugins
├── server/                    # Server-side code
├── stores/                    # Pinia stores
├── types/                     # TypeScript type definitions
└── utils/                     # Utility functions
```

## 🛠️ Setup

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository

2. Install dependencies
```bash
npm install
```

3. Set up environment variables
```bash
cp .env.example .env
```

4. Start development server
```bash
npm run dev
```

## 🌐 Environment Variables

```env
# API Configuration
API_BASE_URL=http://localhost:8000/api/v1

# Other configurations...
```

## 🎨 CSS Architecture

### CSS Variables
All colors, spacing, typography, and other design tokens are defined in `assets/css/variables.css`:

```css
:root {
  /* Primary Colors */
  --color-primary-500: #3b82f6;
  --color-primary-600: #2563eb;
  
  /* Spacing */
  --spacing-lg: 1rem;
  --spacing-xl: 1.5rem;
  
  /* Typography */
  --font-size-base: 1rem;
  --font-weight-medium: 500;
}
```

### Utility Classes
Global utility classes are available in `assets/css/global.css`:

```css
.flex { display: flex; }
.items-center { align-items: center; }
.gap-lg { gap: var(--spacing-lg); }
.text-primary { color: var(--color-text-primary); }
.btn { /* Button base styles */ }
```

## 🌍 Internationalization

The application supports multiple languages using `@nuxtjs/i18n`:

- **English** (default): `en`
- **Vietnamese**: `vi` 
- **Japanese**: `ja`

### Adding Translations

1. Add new keys to all locale files in `locales/`
2. Use in components: `{{ $t('key.path') }}`
3. Use in composables: `const { t } = useI18n()`

## 🔌 API Integration

### Using the API Composable

```typescript
// Simple API call
const { data, error } = await useApiCall('/users')

// With authentication
const { token, setAuthToken, isAuthenticated } = useAuth()

// API endpoints
import { API_ENDPOINTS } from '~/composables/useApi'
const usersData = await useApiCall(API_ENDPOINTS.USERS)
```

### API Types

Common API response types are defined in `composables/useApi.ts`:

```typescript
interface ApiUser {
  id: string
  email: string
  name: string
  role: string
}

interface ApiProject {
  id: string
  name: string
  status: 'active' | 'completed' | 'paused'
}
```

## 🧩 Components

### Layout Components

- `TheHeader.vue` - Main navigation with language switcher
- `TheFooter.vue` - Footer with links and social media

### UI Components

- `LoadingSpinner.vue` - Reusable loading indicator

### Creating New Components

1. Place in appropriate subfolder under `components/`
2. Use PascalCase naming
3. Include TypeScript interfaces for props
4. Follow the established CSS class patterns

## 📱 Responsive Design

The application uses a mobile-first approach with breakpoints:

- `sm`: 640px
- `md`: 768px  
- `lg`: 1024px
- `xl`: 1280px
- `2xl`: 1536px

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

### Generate Static Site

```bash
npm run generate
```

## 📋 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run generate` - Generate static site

## 🤝 Contributing

1. Follow the established folder structure
2. Use TypeScript for all new code
3. Add translations for all user-facing text
4. Follow the CSS variable system
5. Test responsive design on multiple devices

## 📄 License

This project is licensed under the MIT License.
