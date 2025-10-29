import type { AuthRequirement, PermissionKey } from "~/types/authTypes";

export default defineNuxtRouteMiddleware(async (to) => {
  const { isAuthenticated } = useAuth();
  const { isAdminAsync, hasPermissionAsync, initializeProfile } =
    useUserProfile();

  // Check if user is authenticated
  if (!isAuthenticated.value) {
    return navigateTo("/auth/login");
  }

  // Initialize profile if not loaded
  await initializeProfile();

  // Get metadata about auth
  const metaAuth = to.meta.auth as AuthRequirement | undefined;
  if (metaAuth) {
    // Check admin requirement
    if (metaAuth.requireAdmin && !(await isAdminAsync())) {
      return navigateTo("/unauthorized");
    }

    // Check specific permissions
    if (metaAuth.requirePermissions && metaAuth.requirePermissions.length > 0) {
      if (metaAuth.requireAnyPermission) {
        // User needs at least one of the required permissions
        let hasAnyPermission = false;
        for (const permission of metaAuth.requirePermissions) {
          if (await hasPermissionAsync(permission as PermissionKey)) {
            hasAnyPermission = true;
            break;
          }
        }
        if (!hasAnyPermission) {
          return navigateTo("/unauthorized");
        }
      } else {
        // User needs all required permissions
        for (const permission of metaAuth.requirePermissions) {
          if (!(await hasPermissionAsync(permission as PermissionKey))) {
            return navigateTo("/unauthorized");
          }
        }
      }
    }
  }

  // For dashboard routes, check admin permissions (fallback for backward compatibility)
  if (to.path.startsWith("/dashboard")) {
    // User profile should already be loaded by global token-validation middleware
    // Just check if user has admin permissions
    if (!(await isAdminAsync())) {
      return navigateTo("/unauthorized");
    }
  }
});
