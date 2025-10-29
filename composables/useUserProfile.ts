import type { UserOwnGetResponse } from "~/types/apiTypes";

// Global state to prevent multiple instances and API calls
let globalUserProfile: UserOwnGetResponse | null = null;
let globalLoading = false;
let globalLastLoaded: number | null = null;
type LoadProfileResult =
  | { success: true; data: UserOwnGetResponse }
  | { success: false; error: string };
let globalLoadPromise: Promise<LoadProfileResult> | null = null;

// Cache duration in milliseconds (5 minutes)
const CACHE_DURATION = 5 * 60 * 1000;

export const useUserProfile = () => {
  const { getOwnUser } = useUserApi();
  const { isAuthenticated } = useAuth();

  // Local reactive state
  const userProfile = ref<UserOwnGetResponse | null>(globalUserProfile);
  const loading = ref(globalLoading);
  const lastLoaded = ref<number | null>(globalLastLoaded);

  // Check if profile is cached and still valid
  const isProfileCached = computed(() => {
    if (!userProfile.value || !lastLoaded.value) return false;
    return Date.now() - lastLoaded.value < CACHE_DURATION;
  });

  // Load user profile from API (singleton pattern to prevent multiple calls)
  const loadUserProfile = async (forceRefresh = false) => {
    // Don't load if not authenticated
    if (!isAuthenticated.value) {
      globalUserProfile = null;
      globalLastLoaded = null;
      userProfile.value = null;
      lastLoaded.value = null;
      return { success: false, error: "Not authenticated" };
    }

    // Use cached profile if available and not forcing refresh
    if (!forceRefresh && isProfileCached.value) {
      return { success: true, data: userProfile.value };
    }

    // If there's already a loading promise, wait for it
    if (globalLoadPromise && !forceRefresh) {
      return await globalLoadPromise;
    }

    // Create new loading promise
    globalLoadPromise = (async () => {
      globalLoading = true;
      loading.value = true;

      try {
        const { data, error } = await getOwnUser();

        if (error || !data) {
          console.error("Failed to load user profile:", error);
          globalUserProfile = null;
          globalLastLoaded = null;
          userProfile.value = null;
          lastLoaded.value = null;
          return {
            success: false,
            error: error || "Failed to load user profile",
          };
        }

        globalUserProfile = data;
        globalLastLoaded = Date.now();
        userProfile.value = data;
        lastLoaded.value = Date.now();

        return { success: true, data };
      } catch (error) {
        console.error("Error loading user profile:", error);
        globalUserProfile = null;
        globalLastLoaded = null;
        userProfile.value = null;
        lastLoaded.value = null;
        return { success: false, error: "Error loading user profile" };
      } finally {
        globalLoading = false;
        loading.value = false;
        globalLoadPromise = null;
      }
    })();

    return await globalLoadPromise;
  };

  // Clear user profile (useful for logout)
  const clearUserProfile = () => {
    globalUserProfile = null;
    globalLastLoaded = null;
    globalLoadPromise = null;
    userProfile.value = null;
    lastLoaded.value = null;
  };

  // Update user profile in local state (useful after profile updates)
  const updateUserProfile = (profile: UserOwnGetResponse) => {
    globalUserProfile = profile;
    globalLastLoaded = Date.now();
    userProfile.value = profile;
    lastLoaded.value = Date.now();
  };

  // Get user profile (loads if not cached) - this is the main async method
  const getUserProfile = async () => {
    if (!userProfile.value || !isProfileCached.value) {
      const result = await loadUserProfile();
      if (!result.success) {
        throw new Error(result.error || "Failed to load user profile");
      }
    }
    return userProfile.value;
  };

  // Async version of hasPermission
  const hasPermissionAsync = async (
    permission: keyof NonNullable<UserOwnGetResponse["names_permission"]>
  ): Promise<boolean> => {
    const profile = await getUserProfile();
    if (!profile?.names_permission) return false;
    return profile.names_permission[permission] || false;
  };

  // Sync version of hasPermission (for backward compatibility, but may return false if not loaded)
  const hasPermission = (
    permission: keyof NonNullable<UserOwnGetResponse["names_permission"]>
  ): boolean => {
    if (!userProfile.value?.names_permission) return false;
    return userProfile.value.names_permission[permission] || false;
  };

  // Async version of isAdmin
  const isAdminAsync = async (): Promise<boolean> => {
    const profile = await getUserProfile();
    if (!profile?.names_permission) return false;
    return (
      profile.names_permission.admin || profile.names_permission.all || false
    );
  };

  // Sync version of isAdmin (for backward compatibility, but may return false if not loaded)
  const isAdmin = computed(() => {
    return hasPermission("admin") || hasPermission("all");
  });

  // Async version of hasAnyManagementPermission
  const hasAnyManagementPermissionAsync = async (): Promise<boolean> => {
    const profile = await getUserProfile();
    if (!profile?.names_permission) return false;
    return (
      profile.names_permission.admin ||
      profile.names_permission.all ||
      profile.names_permission.news ||
      profile.names_permission.events ||
      profile.names_permission.startups
    );
  };

  // Sync version of hasAnyManagementPermission (for backward compatibility)
  const hasAnyManagementPermission = computed(() => {
    return (
      isAdmin.value ||
      hasPermission("news") ||
      hasPermission("events") ||
      hasPermission("startups")
    );
  });

  // Async version of getUserPermissions
  const getUserPermissionsAsync = async () => {
    const profile = await getUserProfile();
    return (
      profile?.names_permission || {
        news: false,
        events: false,
        startups: false,
        admin: false,
        all: false,
      }
    );
  };

  // Sync version of getUserPermissions (for backward compatibility)
  const getUserPermissions = computed(() => {
    return (
      userProfile.value?.names_permission || {
        news: false,
        events: false,
        startups: false,
        admin: false,
        all: false,
      }
    );
  });

  // Async version of canAccessDashboard
  const canAccessDashboardAsync = async (): Promise<boolean> => {
    const isAdmin = await isAdminAsync();
    const hasAnyManagement = await hasAnyManagementPermissionAsync();
    return isAdmin || hasAnyManagement;
  };

  // Sync version of canAccessDashboard (for backward compatibility)
  const canAccessDashboard = computed(() => {
    return isAdmin.value || hasAnyManagementPermission.value;
  });

  // Initialize profile if authenticated and not loaded
  const initializeProfile = async () => {
    if (isAuthenticated.value && !userProfile.value && !loading.value) {
      await loadUserProfile();
    }
  };

  return {
    // State
    userProfile: readonly(userProfile),
    loading: readonly(loading),
    lastLoaded: readonly(lastLoaded),

    // Computed (sync versions for backward compatibility)
    isProfileCached,
    isAdmin,
    hasAnyManagementPermission,
    getUserPermissions,
    canAccessDashboard,

    // Methods
    loadUserProfile,
    clearUserProfile,
    updateUserProfile,
    getUserProfile,
    hasPermission,
    initializeProfile,

    // Async methods (recommended for new usage)
    hasPermissionAsync,
    isAdminAsync,
    hasAnyManagementPermissionAsync,
    getUserPermissionsAsync,
    canAccessDashboardAsync,
  };
};
