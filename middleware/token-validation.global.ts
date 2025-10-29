export default defineNuxtRouteMiddleware(async (_to) => {
  const { isAuthenticated } = useAuth();
  const { loadUserProfile } = useUserProfile();

  // Only proceed if we have a token
  if (!isAuthenticated.value) {
    return; // Let other middleware handle authentication redirects
  }

  try {
    // Load user profile to validate token and cache user data
    const result = await loadUserProfile();

    if (!result.success) {
      console.error("Token validation failed:", result.error);
      // Clear invalid token and redirect to login
      const { clearAuthToken } = useAuth();
      const { clearUserProfile } = useUserProfile();
      clearAuthToken();
      clearUserProfile();
      return navigateTo("/auth/login");
    }

    // Token is valid and user profile is loaded/cached
    console.log("Token validated successfully");
  } catch (error) {
    console.error("Error during token validation:", error);
    // Clear invalid token and redirect to login
    const { clearAuthToken } = useAuth();
    const { clearUserProfile } = useUserProfile();
    clearAuthToken();
    clearUserProfile();
    return navigateTo("/auth/login");
  }
});
