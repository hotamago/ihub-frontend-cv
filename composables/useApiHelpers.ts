/**
 * API Helper Utilities
 * Common operations and environment configuration
 */

import { useUserApi } from "./useApi";

// Environment configuration helper
export const useApiConfig = () => {
  const config = useRuntimeConfig();

  const apiConfig = computed(() => ({
    baseUrl: config.public.apiBase,
    version: config.public.apiVersion,
    environment: config.public.environment,
    isProduction: config.public.environment === "production",
    isDevelopment: config.public.environment === "development",
  }));

  const getFullApiUrl = (endpoint: string, type: "api" | "api-non" = "api") => {
    return `${apiConfig.value.baseUrl}/${type}/${apiConfig.value.version}${endpoint}`;
  };

  return {
    apiConfig: readonly(apiConfig),
    getFullApiUrl,
  };
};

// Common API operations helper
export const useApiOperations = () => {
  // Generic error handler
  const handleApiError = (error: unknown, customMessage?: string) => {
    const message =
      customMessage ||
      (error instanceof Error ? error.message : String(error)) ||
      "An error occurred";
    console.error("API Error:", error);
    // You can use your preferred toast/notification library here
    // Example: useToast().error(message)
  };

  // Generic success handler
  const handleApiSuccess = (data: unknown, message?: string) => {
    if (message) {
      // You can use your preferred toast/notification library here
      // Example: useToast().success(message)
      console.log("Success:", message);
    }
    return data;
  };

  // Loading state helper
  const useApiLoading = () => {
    const loading = ref(false);

    const withLoading = async <T>(apiCall: Promise<T>): Promise<T> => {
      loading.value = true;
      try {
        const result = await apiCall;
        return result;
      } finally {
        loading.value = false;
      }
    };

    return {
      loading: readonly(loading),
      withLoading,
    };
  };

  // Pagination helper
  const usePagination = (initialPage = 1, initialPageSize = 10) => {
    const page = ref(initialPage);
    const pageSize = ref(initialPageSize);
    const total = ref(0);

    const totalPages = computed(() => Math.ceil(total.value / pageSize.value));
    const hasNextPage = computed(() => page.value < totalPages.value);
    const hasPrevPage = computed(() => page.value > 1);

    const nextPage = () => {
      if (hasNextPage.value) {
        page.value++;
      }
    };

    const prevPage = () => {
      if (hasPrevPage.value) {
        page.value--;
      }
    };

    const setPage = (newPage: number) => {
      if (newPage >= 1 && newPage <= totalPages.value) {
        page.value = newPage;
      }
    };

    const reset = () => {
      page.value = initialPage;
      total.value = 0;
    };

    return {
      page: readonly(page),
      pageSize: readonly(pageSize),
      total: readonly(total),
      totalPages,
      hasNextPage,
      hasPrevPage,
      nextPage,
      prevPage,
      setPage,
      reset,
      // Mutable refs for updating
      updateTotal: (newTotal: number) => {
        total.value = newTotal;
      },
      updatePageSize: (newPageSize: number) => {
        pageSize.value = newPageSize;
      },
    };
  };

  return {
    handleApiError,
    handleApiSuccess,
    useApiLoading,
    usePagination,
  };
};

// API testing helper (for development)
export const useApiTester = () => {
  const { apiConfig } = useApiConfig();

  const testConnection = async () => {
    try {
      console.log("Testing API connection...", apiConfig.value);

      // Test API status endpoint (no auth required)
      const { getFullApiUrl } = useApiConfig();
      const statusUrl = getFullApiUrl("/status");

      console.log("Testing endpoint:", statusUrl);

      const response = await $fetch(statusUrl, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });

      console.log("API Connection successful:", response);
      return {
        success: true,
        data: response,
        config: apiConfig.value,
        endpoint: statusUrl,
      };
    } catch (error) {
      console.error("API Connection test failed:", error);
      const { getFullApiUrl } = useApiConfig();
      return {
        success: false,
        error: error,
        config: apiConfig.value,
        endpoint: getFullApiUrl("/status"),
      };
    }
  };

  const testAuth = async (credentials: { email: string; password: string }) => {
    try {
      console.log("Testing authentication...");

      const { login } = useUserApi();
      const result = await login(credentials);

      if (result.error) {
        console.error("Auth test failed:", result.error);
        return {
          success: false,
          error: result.error,
        };
      }

      console.log("Auth test successful");
      return {
        success: true,
        token: result.data,
      };
    } catch (error) {
      console.error("Auth test failed:", error);
      return {
        success: false,
        error: error,
      };
    }
  };

  return {
    testConnection,
    testAuth,
  };
};

// Environment setup helper
export const useEnvironmentSetup = () => {
  const { apiConfig } = useApiConfig();

  const logEnvironmentInfo = () => {
    console.log("🚀 iHub Frontend API Configuration");
    console.log("=====================================");
    console.log(`Environment: ${apiConfig.value.environment}`);
    console.log(`API Base URL: ${apiConfig.value.baseUrl}`);
    console.log(`API Version: ${apiConfig.value.version}`);
    console.log(`Is Production: ${apiConfig.value.isProduction}`);
    console.log("=====================================");
  };

  const validateConfiguration = () => {
    const issues = [];

    if (!apiConfig.value.baseUrl) {
      issues.push("API Base URL is not configured");
    }

    if (!apiConfig.value.version) {
      issues.push("API Version is not configured");
    }

    if (
      apiConfig.value.isProduction &&
      apiConfig.value.baseUrl.includes("localhost")
    ) {
      issues.push(
        "Production environment detected but using localhost API URL"
      );
    }

    if (issues.length > 0) {
      console.warn("⚠️ Configuration Issues:");
      issues.forEach((issue) => console.warn(`  - ${issue}`));
      return false;
    }

    console.log("✅ Configuration is valid");
    return true;
  };

  return {
    logEnvironmentInfo,
    validateConfiguration,
  };
};
