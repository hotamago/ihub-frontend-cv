# iHub API Integration Documentation

This document provides a comprehensive guide for integrating with the iHub FastAPI backend using the auto-generated TypeScript API client.

## Configuration

### Environment Setup

The API integration automatically switches between development and production environments:

- **Development**: `http://localhost:8080`
- **Production**: `https://ihub-api.xpath.asia`

### Environment Variables

You can override the default configuration using environment variables:

```bash
# .env file
API_BASE_URL=http://localhost:8080
API_VERSION=v1.0
NODE_ENV=development
```

### Nuxt Runtime Config

The API configuration is handled through Nuxt's runtime config:

```typescript
// nuxt.config.ts
runtimeConfig: {
  public: {
    apiBase: process.env.API_BASE_URL || (process.env.NODE_ENV === 'production' 
      ? 'https://ihub-api.xpath.asia' 
      : 'http://localhost:8080'),
    apiVersion: process.env.API_VERSION || 'v1.0'
  }
}
```

## API Endpoints

The following API endpoints are available:

### Authentication APIs (`useUserApi`)

```typescript
const { login, register, getOwnUser, updateUserInfo, updateUserPassword } = useUserApi()

// Login
const loginResult = await login({
  email: 'user@example.com',
  password: 'password123'
})

// Register
const registerResult = await register({
  email: 'user@example.com',
  password: 'password123',
  info: { name: 'John Doe' }
})

// Get current user
const userResult = await getOwnUser()

// Update user info
const updateResult = await updateUserInfo({
  info: { name: 'Updated Name', phone: '+1234567890' }
})
```

### News APIs (`useNewsApi`)

```typescript
const { 
  getPublicNews, 
  getPublicNewsById, 
  getAllNews, 
  createNews, 
  updateNews, 
  deleteNews, 
  toggleLike, 
  getNewsCategories 
} = useNewsApi()

// Get public news (no auth required)
const newsResult = await getPublicNews({ 
  page: 1, 
  page_size: 10, 
  category: 'technology' 
})

// Get news by ID
const singleNews = await getPublicNewsById('news-id-123')

// Create news (auth required)
const newNews = await createNews({
  title: 'Breaking News',
  content: 'This is the news content...',
  category: 'technology',
  is_published: true
})

// Toggle like on news
const likeResult = await toggleLike('news-id-123')
```

### Events APIs (`useEventsApi`)

```typescript
const { 
  getPublicEvents, 
  getPublicEventById, 
  getAllEvents, 
  createEvent, 
  updateEvent, 
  deleteEvent, 
  toggleJoinEvent, 
  getMyEvents, 
  getUpcomingEvents, 
  getPastEvents 
} = useEventsApi()

// Get public events
const eventsResult = await getPublicEvents({ 
  page: 1, 
  page_size: 10, 
  upcoming: true 
})

// Create event (auth required)
const newEvent = await createEvent({
  title: 'Tech Meetup',
  start_date: '2024-12-01T18:00:00Z',
  end_date: '2024-12-01T20:00:00Z',
  category: 'networking',
  info: { location: 'Online' }
})

// Join/leave event
const joinResult = await toggleJoinEvent('event-id-123')

// Get my events
const myEvents = await getMyEvents({ event_type: 'joined' })
```

### Startups APIs (`useStartupsApi`)

```typescript
const { 
  getPublicStartups, 
  getPublicStartupById, 
  getAllStartups, 
  getOwnerStartups, 
  createStartup, 
  updateStartup, 
  deleteStartup, 
  searchStartups, 
  getFeaturedStartups 
} = useStartupsApi()

// Get public startups
const startupsResult = await getPublicStartups({ 
  page: 1, 
  page_size: 10, 
  category: 'fintech' 
})

// Search startups
const searchResult = await searchStartups('AI startup', { 
  category: 'technology' 
})

// Create startup (auth required)
const newStartup = await createStartup({
  name: 'My Startup',
  description: 'An innovative AI company',
  category: 'technology',
  website_url: 'https://mystartup.com'
})
```

### Upload APIs (`useUploadApi`)

```typescript
const { uploadFile } = useUploadApi()

// Upload file
const fileResult = await uploadFile(
  file,           // File object
  'avatars',      // folder (optional)
  true           // public (optional)
)
```

### Notifications APIs (`useNotificationsApi`)

```typescript
const { 
  getNotifications, 
  createNotification, 
  markNotificationRead, 
  markAllNotificationsRead, 
  getNotificationSettings, 
  updateNotificationSettings 
} = useNotificationsApi()

// Get notifications
const notifications = await getNotifications({ 
  page: 1, 
  page_size: 20, 
  unread_only: true 
})

// Mark notification as read
const readResult = await markNotificationRead('notification-id-123')
```

## Helper Utilities

### API Configuration (`useApiConfig`)

```typescript
const { apiConfig, getFullApiUrl } = useApiConfig()

// Get current API configuration
console.log(apiConfig.value)
// Output: { baseUrl: 'http://localhost:8080', version: 'v1.0', environment: 'development', ... }

// Get full API URL
const fullUrl = getFullApiUrl('/users/get', 'api')
// Output: 'http://localhost:8080/api/v1.0/users/get'
```

### API Operations (`useApiOperations`)

```typescript
const { handleApiError, handleApiSuccess, useApiLoading, usePagination } = useApiOperations()

// Loading state management
const { loading, withLoading } = useApiLoading()

const fetchData = async () => {
  const result = await withLoading(
    getPublicNews({ page: 1, page_size: 10 })
  )
  return result
}

// Pagination helper
const { 
  page, 
  pageSize, 
  total, 
  totalPages, 
  hasNextPage, 
  hasPrevPage, 
  nextPage, 
  prevPage, 
  setPage, 
  updateTotal 
} = usePagination(1, 10)
```

### API Testing (`useApiTester`)

```typescript
const { testConnection, testAuth } = useApiTester()

// Test API connection (useful for debugging)
const connectionTest = await testConnection()
if (connectionTest.success) {
  console.log('API is working!', connectionTest.data)
} else {
  console.error('API connection failed:', connectionTest.error)
}

// Test authentication
const authTest = await testAuth({
  email: 'test@example.com',
  password: 'password123'
})
```

### Environment Setup (`useEnvironmentSetup`)

```typescript
const { logEnvironmentInfo, validateConfiguration } = useEnvironmentSetup()

// Log current environment configuration
logEnvironmentInfo()

// Validate configuration
const isValid = validateConfiguration()
```

## Usage Examples

### Vue Component with News List

```vue
<template>
  <div>
    <h2>Latest News</h2>
    <div v-if="loading">Loading...</div>
    <div v-else>
      <article v-for="article in news" :key="article.id">
        <h3>{{ article.title }}</h3>
        <p>{{ article.content }}</p>
        <button @click="likeArticle(article.id)">
          Like ({{ article.like_count }})
        </button>
      </article>
      
      <!-- Pagination -->
      <div>
        <button @click="prevPage" :disabled="!hasPrevPage">Previous</button>
        <span>Page {{ page }} of {{ totalPages }}</span>
        <button @click="nextPage" :disabled="!hasNextPage">Next</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const { getPublicNews, toggleLike } = useNewsApi()
const { loading, withLoading } = useApiOperations().useApiLoading()
const { 
  page, 
  pageSize, 
  totalPages, 
  hasNextPage, 
  hasPrevPage, 
  nextPage, 
  prevPage, 
  updateTotal 
} = useApiOperations().usePagination()

const news = ref([])

const fetchNews = async () => {
  const result = await withLoading(
    getPublicNews({ 
      page: page.value, 
      page_size: pageSize.value 
    })
  )
  
  if (result.data) {
    news.value = result.data.news
    updateTotal(result.data.total)
  }
}

const likeArticle = async (id) => {
  const result = await toggleLike(id)
  if (result.data) {
    // Refresh news list
    await fetchNews()
  }
}

// Watch for page changes
watch([page], fetchNews)

onMounted(fetchNews)
</script>
```

### Authentication Flow

```vue
<template>
  <div>
    <form @submit.prevent="handleLogin" v-if="!isAuthenticated">
      <input v-model="email" type="email" placeholder="Email" required />
      <input v-model="password" type="password" placeholder="Password" required />
      <button type="submit" :disabled="loading">Login</button>
    </form>
    
    <div v-else>
      <p>Welcome, {{ user?.email }}!</p>
      <button @click="handleLogout">Logout</button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const { login } = useUserApi()
const { token, setAuthToken, clearAuthToken, isAuthenticated } = useAuth()
const { loading, withLoading } = useApiOperations().useApiLoading()

const email = ref('')
const password = ref('')
const user = ref(null)

const handleLogin = async () => {
  const result = await withLoading(
    login({ 
      email: email.value, 
      password: password.value 
    })
  )
  
  if (result.data) {
    setAuthToken(result.data)
    // Fetch user info after login
    const { getOwnUser } = useUserApi()
    const userResult = await getOwnUser()
    if (userResult.data) {
      user.value = userResult.data
    }
  }
}

const handleLogout = () => {
  clearAuthToken()
  user.value = null
}
</script>
```

## Error Handling

All API functions return a consistent response format:

```typescript
interface ApiCallResponse<T> {
  data: T | null;
  error: any | null;
}
```

Always check for errors:

```typescript
const result = await getPublicNews()
if (result.error) {
  console.error('Error fetching news:', result.error)
  // Handle error (show toast, redirect, etc.)
} else {
  console.log('News data:', result.data)
  // Use the data
}
```

## TypeScript Support

All API functions are fully typed with TypeScript interfaces generated from the OpenAPI specification. This provides:

- **Autocomplete**: IDE suggestions for all available properties
- **Type Safety**: Compile-time error checking
- **IntelliSense**: Documentation and parameter hints
- **Refactoring**: Safe renaming and code changes

## Development Tips

1. **Use the API tester** during development to verify connectivity
2. **Check the browser console** for detailed API configuration logs
3. **Validate your environment** using the configuration helpers
4. **Handle loading states** properly for better UX
5. **Implement proper error handling** for all API calls

## Production Deployment

For production deployment:

1. Set `NODE_ENV=production`
2. Ensure the production API URL is accessible
3. Configure CORS settings on the backend
4. Test the API connection using the provided helpers
5. Monitor API calls for errors and performance

## Support

If you encounter issues:

1. Check the browser console for detailed error messages
2. Verify your environment configuration
3. Test the API connection using the built-in helpers
4. Check the backend API documentation
5. Review the OpenAPI specification for endpoint details 