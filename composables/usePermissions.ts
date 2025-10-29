import type { NamesPermission } from "~/composables/useApi";

export const usePermissions = () => {
  const { userProfile, loading, loadUserProfile } = useUserProfile();

  // For backward compatibility, expose user as a ref
  const user = computed(() => userProfile.value);

  // Load user data and permissions (now uses cached profile)
  const loadUserPermissions = async () => {
    try {
      const result = await loadUserProfile();
      return result.success;
    } catch (error) {
      console.error("Error loading user permissions:", error);
      return false;
    }
  };

  // Check if user has specific permission
  const hasPermission = (permission: keyof NamesPermission): boolean => {
    if (!user.value?.names_permission) return false;
    return user.value.names_permission[permission] || false;
  };

  // Check if user is admin
  const isAdmin = computed(() => {
    return hasPermission("admin") || hasPermission("all");
  });

  // Check if user can manage news
  const canManageNews = computed(() => {
    return isAdmin.value || hasPermission("news");
  });

  // Check if user can manage events
  const canManageEvents = computed(() => {
    return isAdmin.value || hasPermission("events");
  });

  // Check if user can manage startups
  const canManageStartups = computed(() => {
    return isAdmin.value || hasPermission("startups");
  });

  // Check if user has any management permissions
  const hasAnyManagementPermission = computed(() => {
    return (
      isAdmin.value ||
      hasPermission("news") ||
      hasPermission("events") ||
      hasPermission("startups")
    );
  });

  // Get all user permissions as an object
  const getUserPermissions = computed(() => {
    return (
      user.value?.names_permission || {
        news: false,
        events: false,
        startups: false,
        admin: false,
        all: false,
      }
    );
  });

  // Check if user can access dashboard
  const canAccessDashboard = computed(() => {
    return isAdmin.value || hasAnyManagementPermission.value;
  });

  return {
    user: readonly(user),
    loading: readonly(loading),
    loadUserPermissions,
    hasPermission,
    isAdmin,
    canManageNews,
    canManageEvents,
    canManageStartups,
    hasAnyManagementPermission,
    getUserPermissions,
    canAccessDashboard,
  };
};
