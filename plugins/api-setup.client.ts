import { useEnvironmentSetup, useApiTester } from "~/composables/useApiHelpers";

export default defineNuxtPlugin(() => {
  // Only run on client side
  if (import.meta.client) {
    const { logEnvironmentInfo, validateConfiguration } = useEnvironmentSetup();

    // Log environment information in development
    if (import.meta.dev) {
      logEnvironmentInfo();
      validateConfiguration();
    }

    // Optionally test API connection in development
    if (import.meta.dev) {
      const { testConnection } = useApiTester();

      // Test connection with a delay to avoid blocking the app
      setTimeout(async () => {
        try {
          const result = await testConnection();
          if (result.success) {
            console.log("✅ API connection test passed");
          } else {
            console.warn("⚠️ API connection test failed:", result.error);
            console.log("This might be normal if the backend is not running");
          }
        } catch (error) {
          console.warn("⚠️ API connection test error:", error);
        }
      }, 2000);
    }
  }
});
