/**
 * Competition Composable for managing competition data and API calls
 */

import type {
  CompetitionResponse,
  CompetitionListResponse,
  CompetitionCreate,
  CompetitionUpdate,
  CompetitionPublicListResponse,
  CompetitionStatus,
  DifficultyLevel,
  PaginationParams,
} from "~/types/apiTypes";
import {
  useApiCall,
  API_ENDPOINTS,
  API_NON_ENDPOINTS,
  useAuth,
} from "~/composables/useApi";

// Competition API functions
export const useCompetitionApi = () => {
  const { getAuthHeaders } = useAuth();

  // Get public competitions (no auth required)
  const getPublicCompetitions = async (
    params?: PaginationParams & {
      category?: string;
      status?: CompetitionStatus;
      difficulty?: DifficultyLevel;
      is_online?: boolean;
      is_featured?: boolean;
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

    return useApiCall<CompetitionPublicListResponse>(
      API_NON_ENDPOINTS.COMPETITIONS.LIST + queryString,
      "api-non"
    );
  };

  // Get public competition by ID (no auth required)
  const getPublicCompetitionById = async (id: string) => {
    return useApiCall<CompetitionResponse>(
      API_NON_ENDPOINTS.COMPETITION.GET(id),
      "api-non"
    );
  };

  // Get all competitions (authenticated, admin access)
  const getAllCompetitions = async (
    params?: PaginationParams & {
      category?: string;
      status?: CompetitionStatus;
      difficulty?: DifficultyLevel;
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

    return useApiCall<CompetitionListResponse>(
      API_ENDPOINTS.COMPETITIONS.LIST + queryString,
      "api",
      {
        headers: getAuthHeaders(),
      }
    );
  };

  // Get my competitions (authenticated)
  const getMyCompetitions = async (params?: PaginationParams) => {
    const queryString = params
      ? "?" +
        new URLSearchParams(
          Object.entries(params)
            .filter(([_, v]) => v !== undefined)
            .map(([k, v]) => [k, String(v)])
        ).toString()
      : "";

    return useApiCall<CompetitionListResponse>(
      API_ENDPOINTS.COMPETITIONS.MY_COMPETITIONS + queryString,
      "api",
      {
        headers: getAuthHeaders(),
      }
    );
  };

  // Create competition (authenticated)
  const createCompetition = async (data: CompetitionCreate) => {
    return useApiCall<CompetitionResponse>(
      API_ENDPOINTS.COMPETITIONS.CREATE,
      "api",
      {
        method: "POST",
        body: data,
        headers: getAuthHeaders(),
      }
    );
  };

  // Update competition (authenticated)
  const updateCompetition = async (id: string, data: CompetitionUpdate) => {
    return useApiCall<CompetitionResponse>(
      API_ENDPOINTS.COMPETITION.UPDATE(id),
      "api",
      {
        method: "PUT",
        body: data,
        headers: getAuthHeaders(),
      }
    );
  };

  // Delete competition (authenticated)
  const deleteCompetition = async (id: string) => {
    return useApiCall<string>(API_ENDPOINTS.COMPETITION.DELETE(id), "api", {
      method: "DELETE",
      headers: getAuthHeaders(),
    });
  };

  // Get competition by ID (authenticated)
  const getCompetitionById = async (id: string) => {
    return useApiCall<CompetitionResponse>(
      API_ENDPOINTS.COMPETITION.GET(id),
      "api",
      {
        headers: getAuthHeaders(),
      }
    );
  };

  // Get upcoming competitions (public)
  const getUpcomingCompetitions = async (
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

    return useApiCall<CompetitionPublicListResponse>(
      API_NON_ENDPOINTS.COMPETITIONS.UPCOMING + queryString,
      "api-non"
    );
  };

  // Get active competitions (public)
  const getActiveCompetitions = async (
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

    return useApiCall<CompetitionPublicListResponse>(
      API_NON_ENDPOINTS.COMPETITIONS.ACTIVE + queryString,
      "api-non"
    );
  };

  // Get featured competitions (public)
  const getFeaturedCompetitions = async (params?: PaginationParams) => {
    const queryString = params
      ? "?" +
        new URLSearchParams(
          Object.entries(params)
            .filter(([_, v]) => v !== undefined)
            .map(([k, v]) => [k, String(v)])
        ).toString()
      : "";

    return useApiCall<CompetitionPublicListResponse>(
      API_NON_ENDPOINTS.COMPETITIONS.FEATURED + queryString,
      "api-non"
    );
  };

  // Get competition categories (public)
  const getCompetitionCategories = async () => {
    return useApiCall<string[]>(
      API_NON_ENDPOINTS.COMPETITIONS.CATEGORIES,
      "api-non"
    );
  };

  return {
    getPublicCompetitions,
    getPublicCompetitionById,
    getAllCompetitions,
    getMyCompetitions,
    createCompetition,
    updateCompetition,
    deleteCompetition,
    getCompetitionById,
    getUpcomingCompetitions,
    getActiveCompetitions,
    getFeaturedCompetitions,
    getCompetitionCategories,
  };
};

// Competition data management composable
export const useCompetition = () => {
  const { getPublicCompetitionById } = useCompetitionApi();

  // Get competition data with caching
  const getCompetition = async (id: string) => {
    const { data, error } = await getPublicCompetitionById(id);
    if (error) {
      throw new Error(error);
    }
    return data;
  };

  // Helper function to get prizes by type
  const getPrizesByType = (competition: CompetitionResponse) => {
    const prizes = competition.info.prizes || [];
    return {
      main: prizes.filter((prize) => prize.type === "main" || !prize.type),
      special: prizes.filter((prize) => prize.type === "special"),
      participation: prizes.filter((prize) => prize.type === "participation"),
    };
  };

  // Helper function to get sponsors by tier
  const getSponsorsByTier = (competition: CompetitionResponse) => {
    const sponsors = competition.info.sponsors || [];
    const grouped: Record<string, typeof sponsors> = {};

    sponsors.forEach((sponsor) => {
      const tier = sponsor.tier || "partner";
      if (!grouped[tier]) {
        grouped[tier] = [];
      }
      grouped[tier].push(sponsor);
    });

    return grouped;
  };

  // Helper function to get visible sections
  const getVisibleSections = (competition: CompetitionResponse) => {
    const sections = competition.info.sections || [];
    return sections
      .filter((section) => section.is_visible !== false)
      .sort((a, b) => (a.order || 0) - (b.order || 0));
  };

  // Helper function to check if registration is open
  const isRegistrationOpen = (competition: CompetitionResponse) => {
    if (competition.status !== "registration") {
      return false;
    }

    const now = new Date();
    const startDate = competition.registration_start_date
      ? new Date(competition.registration_start_date)
      : new Date(competition.start_date);
    const endDate = competition.registration_end_date
      ? new Date(competition.registration_end_date)
      : new Date(competition.end_date);

    return now >= startDate && now <= endDate;
  };

  // Helper function to get competition status display info
  const getCompetitionStatusInfo = (competition: CompetitionResponse) => {
    const status = competition.status;

    switch (status) {
      case "draft":
        return { label: "Draft", color: "gray", icon: "mdi:pencil" };
      case "upcoming":
        return { label: "Upcoming", color: "blue", icon: "mdi:calendar-clock" };
      case "registration":
        if (isRegistrationOpen(competition)) {
          return {
            label: "Registration Open",
            color: "green",
            icon: "mdi:account-plus",
          };
        } else {
          return {
            label: "Registration Closed",
            color: "red",
            icon: "mdi:account-remove",
          };
        }
      case "active":
        return { label: "Active", color: "green", icon: "mdi:play-circle" };
      case "judging":
        return { label: "Judging", color: "orange", icon: "mdi:gavel" };
      case "completed":
        return { label: "Completed", color: "purple", icon: "mdi:trophy" };
      case "cancelled":
        return { label: "Cancelled", color: "red", icon: "mdi:close-circle" };
      default:
        return { label: "Unknown", color: "gray", icon: "mdi:help-circle" };
    }
  };

  return {
    getCompetition,
    getPrizesByType,
    getSponsorsByTier,
    getVisibleSections,
    isRegistrationOpen,
    getCompetitionStatusInfo,
  };
};
