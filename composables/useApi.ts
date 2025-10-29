/**
 * API Composable for FastAPI Backend Integration
 * Generated from OpenAPI specification
 */

// Add import at the top of the file after existing imports
import axios from "axios";
import type {
  ApiCallResponse,
  PaginationParams,
  UserOwnGetResponse,
  UserUpdateInfo,
  UserUpdatePassword,
  UserLogin,
  UserRegister,
  UserRegisterResponse,
  UploadFileResponse,
  NotificationResponse,
  NotificationCreate,
  NotificationUpdate,
  NotificationSettingsResponse,
  NotificationSettingsUpdate,
  NewsResponse,
  NewsListResponse,
  NewsCreate,
  NewsUpdate,
  EventResponse,
  EventListResponse,
  EventCreate,
  EventUpdate,
  StartupResponse,
  StartupListResponse,
  StartupCreate,
  StartupUpdate,
  StartupFounderResponse,
  StartupFounderCreate,
  StartupFounderUpdate,
  CommentResponse,
  CommentCreate,
  MessageResponse,
  AdminUserResponse,
  AdminUserListResponse,
  AdminUserStatsResponse,
  AdminUpdateUserPassword,
  AdminUpdateUserPermission,
  AdminBulkUpdatePermission,
  AdminGenerateTokenResponse,
  UserProfilePublic,
} from "~/types/apiTypes";

type AxiosRequestConfig = import("axios").AxiosRequestConfig;

// API endpoints constants
export const API_ENDPOINTS = {
  // User endpoints (authenticated)
  USERS: {
    GET_OWN: "/users/get",
    UPDATE_INFO: "/users/update-info",
    UPDATE_PASSWORD: "/users/update-password",
    NOTIFICATION_SETTINGS: "/users/notification-settings",
  },

  // Admin user management endpoints (authenticated, admin only)
  ADMIN_USERS: {
    LIST: "/users/admin/list",
    GET_BY_ID: (userId: string) => `/users/admin/${userId}`,
    DELETE: (userId: string) => `/users/admin/${userId}`,
    UPDATE_PASSWORD: (userId: string) => `/users/admin/${userId}/password`,
    UPDATE_PERMISSION: (userId: string) => `/users/admin/${userId}/permission`,
    GENERATE_TOKEN: (userId: string) => `/users/admin/${userId}/generate-token`,
    UPDATE_INFO: (userId: string) => `/users/admin/${userId}/info`,
    STATS: "/users/admin/stats",
    BULK_UPDATE_PERMISSION: "/users/admin/bulk-update-permission",
    SEARCH: "/users/admin/search",
  },

  // Upload endpoints (authenticated)
  UPLOAD: {
    FILE: "/upload",
  },

  // Notification endpoints (authenticated)
  NOTIFICATIONS: {
    LIST: "/notifications/",
    CREATE: "/notifications/",
    MARK_ALL_READ: "/notifications/mark-all-read",
  },

  // Individual notification endpoints (authenticated)
  NOTIFICATION: {
    GET: (id: string) => `/notification/${id}`,
    UPDATE: (id: string) => `/notification/${id}`,
    DELETE: (id: string) => `/notification/${id}`,
    MARK_READ: (id: string) => `/notification/${id}/mark-read`,
  },

  // News endpoints (authenticated)
  NEWS: {
    PUBLIC: "/news/public",
    LIST: "/news/",
    CREATE: "/news/",
    CATEGORIES: "/news/categories",
  },

  // Individual news item endpoints (authenticated)
  NEWS_ITEM: {
    GET: (id: string) => `/news-item/${id}`,
    UPDATE: (id: string) => `/news-item/${id}`,
    DELETE: (id: string) => `/news-item/${id}`,
    COMMENTS: (id: string) => `/news-item/${id}/comments`,
    LIKE: (id: string) => `/news-item/${id}/like`,
  },

  // Events endpoints (authenticated)
  EVENTS: {
    PUBLIC: "/events/public",
    LIST: "/events/",
    CREATE: "/events/",
    MY_EVENTS: "/events/my-events",
    CATEGORIES: "/events/categories",
    UPCOMING: "/events/upcoming",
    PAST: "/events/past",
  },

  // Individual event endpoints (authenticated)
  EVENT: {
    GET: (id: string) => `/event/${id}`,
    UPDATE: (id: string) => `/event/${id}`,
    DELETE: (id: string) => `/event/${id}`,
    JOINERS: (id: string) => `/event/${id}/joiners`,
    JOIN: (id: string) => `/event/${id}/join`,
  },

  // Startups endpoints (authenticated)
  STARTUPS: {
    PUBLIC: "/startups/public",
    OWNER: "/startups/owner",
    LIST: "/startups/",
    CATEGORIES: "/startups/categories",
    SEARCH: "/startups/search",
    FEATURED: "/startups/featured",
  },

  // Individual startup endpoints (authenticated)
  STARTUP: {
    PUBLIC_BY_ID: (id: string) => `/startup/public/${id}`,
    GET: (id: string) => `/startup/${id}`,
    UPDATE: (id: string) => `/startup/${id}`,
    DELETE: (id: string) => `/startup/${id}`,
    CREATE: "/startup/",
    FOUNDERS: (id: string) => `/startup/${id}/founders`,
    ADD_FOUNDER: (id: string) => `/startup/${id}/founders`,
  },

  // Individual founder endpoints (authenticated)
  FOUNDER: {
    UPDATE: (founderId: string) => `/founder/${founderId}`,
    REMOVE: (founderId: string) => `/founder/${founderId}`,
  },

  // Competition endpoints (authenticated)
  COMPETITIONS: {
    PUBLIC: "/competitions/public",
    LIST: "/competitions/",
    CREATE: "/competitions/",
    MY_COMPETITIONS: "/competitions/my-competitions",
    CATEGORIES: "/competitions/categories",
    UPCOMING: "/competitions/upcoming",
    ACTIVE: "/competitions/active",
    FEATURED: "/competitions/featured",
  },

  // Individual competition endpoints (authenticated)
  COMPETITION: {
    GET: (id: string) => `/competition/${id}`,
    UPDATE: (id: string) => `/competition/${id}`,
    DELETE: (id: string) => `/competition/${id}`,
  },
} as const;

// Public API endpoints constants (no authentication required)
export const API_NON_ENDPOINTS = {
  // User endpoints (public)
  USERS: {
    LOGIN: "/users/login",
    REGISTER: "/users/register",
    GET_PROFILE: (userId: string) => `/users/profile/${userId}`,
  },

  // News endpoints (public)
  NEWS: {
    LIST: "/news/",
    CATEGORIES: "/news/categories",
  },

  // Individual news item endpoints (public)
  NEWS_ITEM: {
    GET: (id: string) => `/news-item/${id}`,
    COMMENTS: (id: string) => `/news-item/${id}/comments`,
  },

  // Events endpoints (public)
  EVENTS: {
    LIST: "/events/",
    CATEGORIES: "/events/categories",
    UPCOMING: "/events/upcoming",
    PAST: "/events/past",
  },

  // Individual event endpoints (public)
  EVENT: {
    GET: (id: string) => `/event/${id}`,
    JOINERS: (id: string) => `/event/${id}/joiners`,
  },

  // Startups endpoints (public)
  STARTUPS: {
    LIST: "/startups/",
    CATEGORIES: "/startups/categories",
    SEARCH: "/startups/search",
    FEATURED: "/startups/featured",
  },

  // Individual startup endpoints (public)
  STARTUP: {
    GET: (id: string) => `/startup/${id}`,
    FOUNDERS: (id: string) => `/startup/${id}/founders`,
  },

  // Competition endpoints (public)
  COMPETITIONS: {
    LIST: "/competitions/",
    CATEGORIES: "/competitions/categories",
    UPCOMING: "/competitions/upcoming",
    ACTIVE: "/competitions/active",
    FEATURED: "/competitions/featured",
  },

  // Individual competition endpoints (public)
  COMPETITION: {
    GET: (id: string) => `/competition/${id}`,
  },
} as const;

// Enhanced API fetch helper
export const useApiCall = async <T = unknown>(
  endpoint: string,
  type: "api" | "api-non" = "api",
  options: Partial<AxiosRequestConfig> & { body?: unknown } = {}
): Promise<ApiCallResponse<T>> => {
  const config = useRuntimeConfig();
  const baseUrl = config.public.apiBase;
  const apiVersion = config.public.apiVersion;

  const url = `${baseUrl}/${type}/${apiVersion}${endpoint}`;

  const { body, ...restOptions } = options;
  const requestData = body ?? restOptions.data;
  const isFormData = requestData instanceof FormData;

  const axiosOptions: AxiosRequestConfig = {
    ...restOptions,
    url,
    data: requestData,
    headers: {
      Accept: "application/json",
      ...(isFormData ? {} : { "Content-Type": "application/json" }),
      ...options.headers,
    },
  };

  try {
    const response = await axios(axiosOptions);
    return { data: response.data.data, error: null };
  } catch (error) {
    console.error("API Error:", error);

    let errorMessage: string;

    if (axios.isAxiosError(error)) {
      if (error.code === "ECONNREFUSED" || error.code === "ERR_NETWORK") {
        errorMessage =
          "Unable to connect to server. Please check your internet connection and try again.";
      } else if (error.response?.data?.detail?.message) {
        errorMessage = error.response.data.detail.message;
        if (error.response.data.detail.error) {
          console.error("API Error:", error.response.data.detail.error);
        }
      } else {
        errorMessage = error.message;
      }
    } else {
      errorMessage = "An unknown error occurred.";
    }

    return { data: null, error: errorMessage };
  }
};

// Authentication helper
export const useAuth = () => {
  const token = useCookie("auth-token", {
    default: () => "",
    secure: true,
    httpOnly: false,
    sameSite: "strict",
  });

  const setAuthToken = (newToken: string) => {
    token.value = newToken;
  };

  const clearAuthToken = () => {
    token.value = "";
  };

  const getAuthHeaders = () => {
    return token.value
      ? {
          Authorization: `Bearer ${token.value}`,
          "x-token": token.value,
        }
      : {};
  };

  const isAuthenticated = computed(() => !!token.value);

  return {
    token: readonly(token),
    setAuthToken,
    clearAuthToken,
    getAuthHeaders,
    isAuthenticated,
  };
};

// API helper functions

// User API functions
export const useUserApi = () => {
  const { getAuthHeaders } = useAuth();

  const getOwnUser = async () => {
    return useApiCall<UserOwnGetResponse>(API_ENDPOINTS.USERS.GET_OWN, "api", {
      method: "POST",
      headers: getAuthHeaders(),
    });
  };

  const updateUserInfo = async (data: UserUpdateInfo) => {
    return useApiCall<UserOwnGetResponse>(
      API_ENDPOINTS.USERS.UPDATE_INFO,
      "api",
      {
        method: "PUT",
        body: data,
        headers: getAuthHeaders(),
      }
    );
  };

  const updateUserPassword = async (data: UserUpdatePassword) => {
    return useApiCall<string>(API_ENDPOINTS.USERS.UPDATE_PASSWORD, "api", {
      method: "PUT",
      body: data,
      headers: getAuthHeaders(),
    });
  };

  const login = async (data: UserLogin) => {
    return useApiCall<string>(API_NON_ENDPOINTS.USERS.LOGIN, "api-non", {
      method: "POST",
      body: data,
    });
  };

  const register = async (data: UserRegister) => {
    return useApiCall<UserRegisterResponse>(
      API_NON_ENDPOINTS.USERS.REGISTER,
      "api-non",
      {
        method: "POST",
        body: data,
      }
    );
  };

  const getUserProfile = async (userId: string) => {
    return useApiCall<UserProfilePublic>(
      API_NON_ENDPOINTS.USERS.GET_PROFILE(userId),
      "api-non"
    );
  };

  return {
    getOwnUser,
    updateUserInfo,
    updateUserPassword,
    login,
    register,
    getUserProfile,
  };
};

// Admin User Management API functions
export const useAdminUserApi = () => {
  const { getAuthHeaders } = useAuth();

  const getUsers = async (
    params?: PaginationParams & { email?: string; permission?: number }
  ) => {
    const queryString = params
      ? "?" +
        new URLSearchParams(
          Object.entries(params)
            .filter(([_, v]) => v !== undefined)
            .map(([k, v]) => [k, String(v)])
        ).toString()
      : "";

    return useApiCall<AdminUserListResponse>(
      API_ENDPOINTS.ADMIN_USERS.LIST + queryString,
      "api",
      {
        headers: getAuthHeaders(),
      }
    );
  };

  const getUserById = async (userId: string) => {
    return useApiCall<AdminUserResponse>(
      API_ENDPOINTS.ADMIN_USERS.GET_BY_ID(userId),
      "api",
      {
        headers: getAuthHeaders(),
      }
    );
  };

  const deleteUser = async (userId: string) => {
    return useApiCall<string>(API_ENDPOINTS.ADMIN_USERS.DELETE(userId), "api", {
      method: "DELETE",
      headers: getAuthHeaders(),
    });
  };

  const updateUserPassword = async (
    userId: string,
    data: AdminUpdateUserPassword
  ) => {
    return useApiCall<string>(
      API_ENDPOINTS.ADMIN_USERS.UPDATE_PASSWORD(userId),
      "api",
      {
        method: "PUT",
        body: data,
        headers: getAuthHeaders(),
      }
    );
  };

  const updateUserPermission = async (
    userId: string,
    data: AdminUpdateUserPermission
  ) => {
    return useApiCall<AdminUserResponse>(
      API_ENDPOINTS.ADMIN_USERS.UPDATE_PERMISSION(userId),
      "api",
      {
        method: "PUT",
        body: data,
        headers: getAuthHeaders(),
      }
    );
  };

  const generateUserToken = async (userId: string) => {
    return useApiCall<AdminGenerateTokenResponse>(
      API_ENDPOINTS.ADMIN_USERS.GENERATE_TOKEN(userId),
      "api",
      {
        method: "POST",
        headers: getAuthHeaders(),
      }
    );
  };

  const updateUserInfo = async (userId: string, data: UserUpdateInfo) => {
    return useApiCall<AdminUserResponse>(
      API_ENDPOINTS.ADMIN_USERS.UPDATE_INFO(userId),
      "api",
      {
        method: "PUT",
        body: data,
        headers: getAuthHeaders(),
      }
    );
  };

  const getUserStats = async () => {
    return useApiCall<AdminUserStatsResponse>(
      API_ENDPOINTS.ADMIN_USERS.STATS,
      "api",
      {
        headers: getAuthHeaders(),
      }
    );
  };

  const bulkUpdatePermission = async (data: AdminBulkUpdatePermission) => {
    return useApiCall<string>(
      API_ENDPOINTS.ADMIN_USERS.BULK_UPDATE_PERMISSION,
      "api",
      {
        method: "POST",
        body: data,
        headers: getAuthHeaders(),
      }
    );
  };

  const searchUsers = async (query: string, params?: PaginationParams) => {
    const searchParams = { query, ...params };
    const queryString =
      "?" +
      new URLSearchParams(
        Object.entries(searchParams)
          .filter(([_, v]) => v !== undefined)
          .map(([k, v]) => [k, String(v)])
      ).toString();

    return useApiCall<AdminUserListResponse>(
      API_ENDPOINTS.ADMIN_USERS.SEARCH + queryString,
      "api",
      {
        headers: getAuthHeaders(),
      }
    );
  };

  return {
    getUsers,
    getUserById,
    deleteUser,
    updateUserPassword,
    updateUserPermission,
    generateUserToken,
    updateUserInfo,
    getUserStats,
    bulkUpdatePermission,
    searchUsers,
  };
};

// News API functions
export const useNewsApi = () => {
  const { getAuthHeaders } = useAuth();

  const getPublicNews = async (
    params?: PaginationParams & { category?: string }
  ) => {
    const queryString = params
      ? "?" +
        new URLSearchParams(
          Object.entries(params)
            .filter(([_, v]) => v !== undefined)
            .map(([k, v]) => [k, String(v)])
        ).toString()
      : "";

    return useApiCall<NewsListResponse>(
      API_NON_ENDPOINTS.NEWS.LIST + queryString,
      "api-non"
    );
  };

  const getPublicNewsById = async (id: string) => {
    return useApiCall<NewsResponse>(
      API_NON_ENDPOINTS.NEWS_ITEM.GET(id),
      "api-non"
    );
  };

  const getAllNews = async (
    params?: PaginationParams & { category?: string; is_published?: boolean }
  ) => {
    const queryString = params
      ? "?" +
        new URLSearchParams(
          Object.entries(params)
            .filter(([_, v]) => v !== undefined)
            .map(([k, v]) => [k, String(v)])
        ).toString()
      : "";

    return useApiCall<NewsListResponse>(
      API_ENDPOINTS.NEWS.LIST + queryString,
      "api",
      {
        headers: getAuthHeaders(),
      }
    );
  };

  const createNews = async (data: NewsCreate) => {
    return useApiCall<NewsResponse>(API_ENDPOINTS.NEWS.CREATE, "api", {
      method: "POST",
      body: data,
      headers: getAuthHeaders(),
    });
  };

  const updateNews = async (id: string, data: NewsUpdate) => {
    return useApiCall<NewsResponse>(API_ENDPOINTS.NEWS_ITEM.UPDATE(id), "api", {
      method: "PUT",
      body: data,
      headers: getAuthHeaders(),
    });
  };

  const deleteNews = async (id: string) => {
    return useApiCall<string>(API_ENDPOINTS.NEWS_ITEM.DELETE(id), "api", {
      method: "DELETE",
      headers: getAuthHeaders(),
    });
  };

  const toggleLike = async (id: string) => {
    return useApiCall<Record<string, unknown>>(
      API_ENDPOINTS.NEWS_ITEM.LIKE(id),
      "api",
      {
        method: "POST",
        headers: getAuthHeaders(),
      }
    );
  };

  const getNewsCategories = async () => {
    return useApiCall<string[]>(API_NON_ENDPOINTS.NEWS.CATEGORIES, "api-non");
  };

  // Comment functions
  const getNewsComments = async (newsId: string, params?: PaginationParams) => {
    const queryString = params
      ? "?" +
        new URLSearchParams(
          Object.entries(params)
            .filter(([_, v]) => v !== undefined)
            .map(([k, v]) => [k, String(v)])
        ).toString()
      : "";

    return useApiCall<Record<string, unknown>>(
      API_NON_ENDPOINTS.NEWS_ITEM.COMMENTS(newsId) + queryString,
      "api-non"
    );
  };

  const createNewsComment = async (newsId: string, data: CommentCreate) => {
    return useApiCall<CommentResponse>(
      API_ENDPOINTS.NEWS_ITEM.COMMENTS(newsId),
      "api",
      {
        method: "POST",
        body: data,
        headers: getAuthHeaders(),
      }
    );
  };

  return {
    getPublicNews,
    getPublicNewsById,
    getAllNews,
    createNews,
    updateNews,
    deleteNews,
    toggleLike,
    getNewsCategories,
    getNewsComments,
    createNewsComment,
  };
};

// Events API functions
export const useEventsApi = () => {
  const { getAuthHeaders } = useAuth();

  const getPublicEvents = async (
    params?: PaginationParams & { category?: string; upcoming?: boolean }
  ) => {
    const queryString = params
      ? "?" +
        new URLSearchParams(
          Object.entries(params)
            .filter(([_, v]) => v !== undefined)
            .map(([k, v]) => [k, String(v)])
        ).toString()
      : "";

    return useApiCall<EventListResponse>(
      API_NON_ENDPOINTS.EVENTS.LIST + queryString,
      "api-non"
    );
  };

  const getPublicEventById = async (id: string) => {
    return useApiCall<EventResponse>(
      API_NON_ENDPOINTS.EVENT.GET(id),
      "api-non"
    );
  };

  const getAllEvents = async (
    params?: PaginationParams & {
      category?: string;
      is_published?: boolean;
      upcoming?: boolean;
    }
  ) => {
    const queryString = params
      ? "?" +
        new URLSearchParams(
          Object.entries(params)
            .filter(([_, v]) => v !== undefined)
            .map(([k, v]) => [k, String(v)])
        ).toString()
      : "";

    return useApiCall<EventListResponse>(
      API_ENDPOINTS.EVENTS.LIST + queryString,
      "api",
      {
        headers: getAuthHeaders(),
      }
    );
  };

  const createEvent = async (data: EventCreate) => {
    return useApiCall<EventResponse>(API_ENDPOINTS.EVENTS.CREATE, "api", {
      method: "POST",
      body: data,
      headers: getAuthHeaders(),
    });
  };

  const updateEvent = async (id: string, data: EventUpdate) => {
    return useApiCall<EventResponse>(API_ENDPOINTS.EVENT.UPDATE(id), "api", {
      method: "PUT",
      body: data,
      headers: getAuthHeaders(),
    });
  };

  const deleteEvent = async (id: string) => {
    return useApiCall<string>(API_ENDPOINTS.EVENT.DELETE(id), "api", {
      method: "DELETE",
      headers: getAuthHeaders(),
    });
  };

  const toggleJoinEvent = async (id: string) => {
    return useApiCall<Record<string, unknown>>(
      API_ENDPOINTS.EVENT.JOIN(id),
      "api",
      {
        method: "POST",
        headers: getAuthHeaders(),
      }
    );
  };

  const getMyEvents = async (
    params?: PaginationParams & { event_type?: "joined" | "created" }
  ) => {
    const queryString = params
      ? "?" +
        new URLSearchParams(
          Object.entries(params)
            .filter(([_, v]) => v !== undefined)
            .map(([k, v]) => [k, String(v)])
        ).toString()
      : "";

    return useApiCall<EventListResponse>(
      API_ENDPOINTS.EVENTS.MY_EVENTS + queryString,
      "api",
      {
        headers: getAuthHeaders(),
      }
    );
  };

  const getUpcomingEvents = async (
    params?: PaginationParams & { category?: string }
  ) => {
    const queryString = params
      ? "?" +
        new URLSearchParams(
          Object.entries(params)
            .filter(([_, v]) => v !== undefined)
            .map(([k, v]) => [k, String(v)])
        ).toString()
      : "";

    return useApiCall<EventListResponse>(
      API_NON_ENDPOINTS.EVENTS.UPCOMING + queryString,
      "api-non"
    );
  };

  const getPastEvents = async (
    params?: PaginationParams & { category?: string }
  ) => {
    const queryString = params
      ? "?" +
        new URLSearchParams(
          Object.entries(params)
            .filter(([_, v]) => v !== undefined)
            .map(([k, v]) => [k, String(v)])
        ).toString()
      : "";

    return useApiCall<EventListResponse>(
      API_NON_ENDPOINTS.EVENTS.PAST + queryString,
      "api-non"
    );
  };

  const getEventCategories = async () => {
    return useApiCall<string[]>(API_NON_ENDPOINTS.EVENTS.CATEGORIES, "api-non");
  };

  const getEventJoiners = async (
    eventId: string,
    params?: PaginationParams
  ) => {
    const queryString = params
      ? "?" +
        new URLSearchParams(
          Object.entries(params)
            .filter(([_, v]) => v !== undefined)
            .map(([k, v]) => [k, String(v)])
        ).toString()
      : "";

    return useApiCall<Record<string, unknown>>(
      API_NON_ENDPOINTS.EVENT.JOINERS(eventId) + queryString,
      "api-non"
    );
  };

  return {
    getPublicEvents,
    getPublicEventById,
    getAllEvents,
    createEvent,
    updateEvent,
    deleteEvent,
    toggleJoinEvent,
    getMyEvents,
    getUpcomingEvents,
    getPastEvents,
    getEventCategories,
    getEventJoiners,
  };
};

// Startups API functions
export const useStartupsApi = () => {
  const { getAuthHeaders } = useAuth();

  const getPublicStartups = async (
    params?: PaginationParams & { category?: string }
  ) => {
    const queryString = params
      ? "?" +
        new URLSearchParams(
          Object.entries(params)
            .filter(([_, v]) => v !== undefined)
            .map(([k, v]) => [k, String(v)])
        ).toString()
      : "";

    return useApiCall<StartupListResponse>(
      API_NON_ENDPOINTS.STARTUPS.LIST + queryString,
      "api-non"
    );
  };

  const getPublicStartupById = async (id: string) => {
    return useApiCall<StartupResponse>(
      API_NON_ENDPOINTS.STARTUP.GET(id),
      "api-non"
    );
  };

  const getAllStartups = async (
    params?: PaginationParams & { category?: string; is_published?: boolean }
  ) => {
    const queryString = params
      ? "?" +
        new URLSearchParams(
          Object.entries(params)
            .filter(([_, v]) => v !== undefined)
            .map(([k, v]) => [k, String(v)])
        ).toString()
      : "";

    return useApiCall<StartupListResponse>(
      API_ENDPOINTS.STARTUPS.LIST + queryString,
      "api",
      {
        headers: getAuthHeaders(),
      }
    );
  };

  const getOwnerStartups = async (params?: PaginationParams) => {
    const queryString = params
      ? "?" +
        new URLSearchParams(
          Object.entries(params)
            .filter(([_, v]) => v !== undefined)
            .map(([k, v]) => [k, String(v)])
        ).toString()
      : "";

    return useApiCall<StartupListResponse>(
      API_ENDPOINTS.STARTUPS.OWNER + queryString,
      "api",
      {
        headers: getAuthHeaders(),
      }
    );
  };

  const createStartup = async (data: StartupCreate) => {
    return useApiCall<StartupResponse>(API_ENDPOINTS.STARTUP.CREATE, "api", {
      method: "POST",
      body: data,
      headers: getAuthHeaders(),
    });
  };

  const updateStartup = async (id: string, data: StartupUpdate) => {
    return useApiCall<StartupResponse>(
      API_ENDPOINTS.STARTUP.UPDATE(id),
      "api",
      {
        method: "PUT",
        body: data,
        headers: getAuthHeaders(),
      }
    );
  };

  const deleteStartup = async (id: string) => {
    return useApiCall<string>(API_ENDPOINTS.STARTUP.DELETE(id), "api", {
      method: "DELETE",
      headers: getAuthHeaders(),
    });
  };

  const searchStartups = async (
    query: string,
    params?: PaginationParams & { category?: string }
  ) => {
    const searchParams = { q: query, ...params };
    const queryString =
      "?" +
      new URLSearchParams(
        Object.entries(searchParams)
          .filter(([_, v]) => v !== undefined)
          .map(([k, v]) => [k, String(v)])
      ).toString();

    return useApiCall<StartupListResponse>(
      API_NON_ENDPOINTS.STARTUPS.SEARCH + queryString,
      "api-non"
    );
  };

  const getFeaturedStartups = async (params?: PaginationParams) => {
    const queryString = params
      ? "?" +
        new URLSearchParams(
          Object.entries(params)
            .filter(([_, v]) => v !== undefined)
            .map(([k, v]) => [k, String(v)])
        ).toString()
      : "";

    return useApiCall<StartupListResponse>(
      API_NON_ENDPOINTS.STARTUPS.FEATURED + queryString,
      "api-non"
    );
  };

  const getStartupCategories = async () => {
    return useApiCall<string[]>(
      API_NON_ENDPOINTS.STARTUPS.CATEGORIES,
      "api-non"
    );
  };

  // Founder management functions
  const getStartupFounders = async (
    startupId: string,
    params?: PaginationParams
  ) => {
    const queryString = params
      ? "?" +
        new URLSearchParams(
          Object.entries(params)
            .filter(([_, v]) => v !== undefined)
            .map(([k, v]) => [k, String(v)])
        ).toString()
      : "";

    return useApiCall<Record<string, unknown>>(
      API_NON_ENDPOINTS.STARTUP.FOUNDERS(startupId) + queryString,
      "api-non"
    );
  };

  const addStartupFounder = async (
    startupId: string,
    data: StartupFounderCreate
  ) => {
    return useApiCall<StartupFounderResponse>(
      API_ENDPOINTS.STARTUP.ADD_FOUNDER(startupId),
      "api",
      {
        method: "POST",
        body: data,
        headers: getAuthHeaders(),
      }
    );
  };

  const updateStartupFounder = async (
    founderId: string,
    data: StartupFounderUpdate
  ) => {
    return useApiCall<StartupFounderResponse>(
      API_ENDPOINTS.FOUNDER.UPDATE(founderId),
      "api",
      {
        method: "PUT",
        body: data,
        headers: getAuthHeaders(),
      }
    );
  };

  const removeStartupFounder = async (founderId: string) => {
    return useApiCall<string>(API_ENDPOINTS.FOUNDER.REMOVE(founderId), "api", {
      method: "DELETE",
      headers: getAuthHeaders(),
    });
  };

  return {
    getPublicStartups,
    getPublicStartupById,
    getAllStartups,
    getOwnerStartups,
    createStartup,
    updateStartup,
    deleteStartup,
    searchStartups,
    getFeaturedStartups,
    getStartupCategories,
    getStartupFounders,
    addStartupFounder,
    updateStartupFounder,
    removeStartupFounder,
  };
};

// Upload API functions
export const useUploadApi = () => {
  const { getAuthHeaders } = useAuth();

  const uploadFile = async (
    file: File,
    folder?: string,
    isPublic?: boolean
  ) => {
    const formData = new FormData();
    formData.append("file", file);
    if (folder) formData.append("folder", folder);
    if (isPublic !== undefined) formData.append("public", String(isPublic));

    return useApiCall<UploadFileResponse>(API_ENDPOINTS.UPLOAD.FILE, "api", {
      method: "POST",
      body: formData,
      headers: {
        ...getAuthHeaders(),
        // Remove Content-Type to let browser set it with boundary for FormData
      },
    });
  };

  return {
    uploadFile,
  };
};

// Notifications API functions
export const useNotificationsApi = () => {
  const { getAuthHeaders } = useAuth();

  const getNotifications = async (
    params?: PaginationParams & { unread_only?: boolean }
  ) => {
    const queryString = params
      ? "?" +
        new URLSearchParams(
          Object.entries(params)
            .filter(([_, v]) => v !== undefined)
            .map(([k, v]) => [k, String(v)])
        ).toString()
      : "";

    return useApiCall<NotificationResponse[]>(
      API_ENDPOINTS.NOTIFICATIONS.LIST + queryString,
      "api",
      {
        headers: getAuthHeaders(),
      }
    );
  };

  const createNotification = async (data: NotificationCreate) => {
    return useApiCall<NotificationResponse>(
      API_ENDPOINTS.NOTIFICATIONS.CREATE,
      "api",
      {
        method: "POST",
        body: data,
        headers: getAuthHeaders(),
      }
    );
  };

  const getNotification = async (id: string) => {
    return useApiCall<NotificationResponse>(
      API_ENDPOINTS.NOTIFICATION.GET(id),
      "api",
      {
        headers: getAuthHeaders(),
      }
    );
  };

  const updateNotification = async (id: string, data: NotificationUpdate) => {
    return useApiCall<NotificationResponse>(
      API_ENDPOINTS.NOTIFICATION.UPDATE(id),
      "api",
      {
        method: "PUT",
        body: data,
        headers: getAuthHeaders(),
      }
    );
  };

  const deleteNotification = async (id: string) => {
    return useApiCall<MessageResponse>(
      API_ENDPOINTS.NOTIFICATION.DELETE(id),
      "api",
      {
        method: "DELETE",
        headers: getAuthHeaders(),
      }
    );
  };

  const markNotificationRead = async (id: string) => {
    return useApiCall<NotificationResponse>(
      API_ENDPOINTS.NOTIFICATION.MARK_READ(id),
      "api",
      {
        method: "PUT",
        headers: getAuthHeaders(),
      }
    );
  };

  const markAllNotificationsRead = async () => {
    return useApiCall<MessageResponse>(
      API_ENDPOINTS.NOTIFICATIONS.MARK_ALL_READ,
      "api",
      {
        method: "PUT",
        headers: getAuthHeaders(),
      }
    );
  };

  const getNotificationSettings = async () => {
    return useApiCall<NotificationSettingsResponse>(
      API_ENDPOINTS.USERS.NOTIFICATION_SETTINGS,
      "api",
      {
        headers: getAuthHeaders(),
      }
    );
  };

  const updateNotificationSettings = async (
    data: NotificationSettingsUpdate
  ) => {
    return useApiCall<NotificationSettingsResponse>(
      API_ENDPOINTS.USERS.NOTIFICATION_SETTINGS,
      "api",
      {
        method: "PUT",
        body: data,
        headers: getAuthHeaders(),
      }
    );
  };

  return {
    getNotifications,
    createNotification,
    getNotification,
    updateNotification,
    deleteNotification,
    markNotificationRead,
    markAllNotificationsRead,
    getNotificationSettings,
    updateNotificationSettings,
  };
};
