export const useAuthState = () => {
  const { setAuthToken, clearAuthToken, isAuthenticated } = useAuth();
  const { userProfile, loadUserProfile, clearUserProfile } = useUserProfile();

  const isLoggedIn = computed(() => isAuthenticated.value);
  const currentUser = computed(() => userProfile.value);

  // Login function
  const login = async (email: string, password: string) => {
    const { login: loginApi } = useUserApi();

    try {
      const { data: token, error } = await loginApi({ email, password });

      if (error || !token) {
        return { success: false, error: error || "Login failed" };
      }

      // Store token in cookie
      setAuthToken(token);

      // Load user profile
      await loadUserProfile();

      return { success: true };
    } catch (error) {
      console.error("Login error:", error);
      return { success: false, error: error };
    }
  };

  // Logout function
  const logout = () => {
    clearAuthToken();
    clearUserProfile();
  };

  // Initialize auth state on app start
  const initializeAuth = async () => {
    if (isAuthenticated.value) {
      await loadUserProfile();
    }
  };

  return {
    isLoggedIn,
    currentUser,
    login,
    logout,
    initializeAuth,
  };
};
