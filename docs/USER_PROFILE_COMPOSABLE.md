# User Profile Composable

The `useUserProfile` composable has been updated to provide proper async loading and prevent multiple API calls.

## Key Features

- **Singleton Pattern**: Prevents multiple API calls across different components
- **Async Methods**: Ensures profile is loaded before use
- **Backward Compatibility**: Sync methods still available but may return false if profile not loaded
- **Caching**: 5-minute cache to reduce API calls
- **Global State**: Shared state across all composable instances

## Usage Patterns

### Recommended: Async Methods

```typescript
// In components or pages
const {
  getUserProfile,
  isAdminAsync,
  hasPermissionAsync,
  canAccessDashboardAsync,
} = useUserProfile();

// Always await to ensure profile is loaded
const profile = await getUserProfile();
const isAdmin = await isAdminAsync();
const canAccess = await hasPermissionAsync("news");
const canAccessDashboard = await canAccessDashboardAsync();
```

### In Middleware (Updated)

```typescript
// middleware/auth.ts
export default defineNuxtRouteMiddleware(async (to) => {
  const { isAuthenticated } = useAuth();
  const { isAdminAsync, hasPermissionAsync, initializeProfile } =
    useUserProfile();

  if (!isAuthenticated.value) {
    return navigateTo("/auth/login");
  }

  // Initialize profile if not loaded
  await initializeProfile();

  // Use async methods
  if (metaAuth.requireAdmin && !(await isAdminAsync())) {
    return navigateTo("/unauthorized");
  }

  // Check permissions
  for (const permission of metaAuth.requirePermissions) {
    if (!(await hasPermissionAsync(permission))) {
      return navigateTo("/unauthorized");
    }
  }
});
```

### In Components (Updated)

```typescript
// components/SomeComponent.vue
const { initializeProfile, userProfile } = useUserProfile();

// Initialize in onMounted
onMounted(async () => {
  if (isAuthenticated.value) {
    await initializeProfile();
  }
});

// Or use async methods directly
const handleAction = async () => {
  const isAdmin = await isAdminAsync();
  if (isAdmin) {
    // Perform admin action
  }
};
```

### Backward Compatibility: Sync Methods

```typescript
// Still works but may return false if profile not loaded
const { isAdmin, hasPermission, userProfile } = useUserProfile();

// These are reactive but may be false initially
const canAccess = computed(() => isAdmin.value || hasPermission("news"));
```

## Available Methods

### Async Methods (Recommended)

- `getUserProfile()` - Get user profile, loads if not cached
- `isAdminAsync()` - Check if user is admin
- `hasPermissionAsync(permission)` - Check specific permission
- `hasAnyManagementPermissionAsync()` - Check any management permission
- `getUserPermissionsAsync()` - Get all permissions
- `canAccessDashboardAsync()` - Check dashboard access

### Sync Methods (Backward Compatibility)

- `isAdmin` - Computed property
- `hasPermission(permission)` - Function
- `hasAnyManagementPermission` - Computed property
- `getUserPermissions` - Computed property
- `canAccessDashboard` - Computed property

### Utility Methods

- `loadUserProfile(forceRefresh?)` - Load profile from API
- `clearUserProfile()` - Clear cached profile
- `updateUserProfile(profile)` - Update cached profile
- `initializeProfile()` - Initialize if authenticated and not loaded

## Migration Guide

### Before (Problematic)

```typescript
const { isAdmin, hasPermission } = useUserProfile();

// This might be false even if user is admin because profile not loaded
if (isAdmin.value) {
  // This might not work
}
```

### After (Recommended)

```typescript
const { isAdminAsync, hasPermissionAsync } = useUserProfile();

// Always await to ensure profile is loaded
const isAdmin = await isAdminAsync();
if (isAdmin) {
  // This will work correctly
}
```

## Performance Benefits

1. **Single API Call**: Multiple components using the composable won't trigger multiple API calls
2. **Caching**: 5-minute cache reduces unnecessary API calls
3. **Promise Deduplication**: If multiple components request profile simultaneously, only one API call is made
4. **Global State**: Profile is shared across all composable instances

## Error Handling

```typescript
try {
  const profile = await getUserProfile();
  // Use profile
} catch (error) {
  console.error("Failed to load user profile:", error);
  // Handle error (redirect to login, show error message, etc.)
}
```
