export interface ThemeMode {
  key: "light" | "dark" | "green-hacker";
  label: string;
  icon: string;
}

export const useTheme = () => {
  // Available theme modes
  const themeOptions: ThemeMode[] = [
    {
      key: "light",
      label: "Light",
      icon: "heroicons:sun",
    },
    {
      key: "dark",
      label: "Dark",
      icon: "heroicons:moon",
    },
    {
      key: "green-hacker",
      label: "Green Hacker",
      icon: "heroicons:computer-desktop",
    },
  ];

  // Current theme state - Initialize from localStorage if available
  const getInitialTheme = (): "light" | "dark" | "green-hacker" => {
    if (typeof window !== "undefined") {
      const savedTheme = localStorage.getItem("ihub-theme") as
        | "light"
        | "dark"
        | "green-hacker"
        | null;
      if (savedTheme) {
        return savedTheme;
      }
      // Fall back to system preference
      return window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
    }
    return "light";
  };

  const currentTheme = ref<"light" | "dark" | "green-hacker">(
    getInitialTheme()
  );

  // Check if we're in client-side environment
  const isClient = () => typeof window !== "undefined";

  // Initialize theme state from what's already set by the plugin
  const initializeTheme = () => {
    if (!isClient()) return;

    const savedTheme = localStorage.getItem("ihub-theme") as
      | "light"
      | "dark"
      | "green-hacker"
      | null;

    if (savedTheme) {
      // Sync with what the plugin has already set
      currentTheme.value = savedTheme;
    } else {
      // Initialize if no theme is set
      const systemTheme = window.matchMedia("(prefers-color-scheme: dark)")
        .matches
        ? "dark"
        : "light";
      setTheme(systemTheme);
    }
  };

  // Set theme and apply to DOM
  const setTheme = (theme: "light" | "dark" | "green-hacker") => {
    currentTheme.value = theme;

    if (isClient()) {
      // Save to localStorage
      localStorage.setItem("ihub-theme", theme);

      // Apply to document (this will also trigger the plugin's storage listener)
      document.documentElement.setAttribute("data-theme", theme);

      // Update class for compatibility
      document.documentElement.classList.remove(
        "dark",
        "light",
        "green-hacker"
      );
      document.documentElement.classList.add(theme);

      // Trigger storage event for other tabs/windows
      window.dispatchEvent(
        new StorageEvent("storage", {
          key: "ihub-theme",
          newValue: theme,
          oldValue: currentTheme.value,
        })
      );
    }
  };

  // Toggle between themes in cycle: light -> dark -> green-hacker -> light
  const toggleTheme = () => {
    const currentIndex = themeOptions.findIndex(
      (option) => option.key === currentTheme.value
    );
    const nextIndex = (currentIndex + 1) % themeOptions.length;
    const newTheme = themeOptions[nextIndex].key;
    setTheme(newTheme);
  };

  // Get current theme info
  const getCurrentThemeInfo = computed(() => {
    return (
      themeOptions.find((option) => option.key === currentTheme.value) ||
      themeOptions[0]
    );
  });

  // Check if dark mode is active
  const isDarkMode = computed(() => currentTheme.value === "dark");

  // Check if green hacker mode is active
  const isGreenHackerMode = computed(
    () => currentTheme.value === "green-hacker"
  );

  // Listen to system theme changes (optional)
  const listenToSystemTheme = () => {
    if (!isClient()) return;

    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

    const handleSystemThemeChange = (e: MediaQueryListEvent) => {
      // Only update if no manual theme is saved
      const savedTheme = localStorage.getItem("ihub-theme");
      if (!savedTheme) {
        setTheme(e.matches ? "dark" : "light");
      }
    };

    mediaQuery.addEventListener("change", handleSystemThemeChange);

    // Return cleanup function
    return () => {
      mediaQuery.removeEventListener("change", handleSystemThemeChange);
    };
  };

  // Listen to storage changes to sync across tabs
  const listenToStorageChanges = () => {
    if (!isClient()) return;

    const handleStorageChange = (e: StorageEvent) => {
      if (
        e.key === "ihub-theme" &&
        e.newValue &&
        e.newValue !== currentTheme.value
      ) {
        currentTheme.value = e.newValue as "light" | "dark" | "green-hacker";
      }
    };

    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  };

  return {
    currentTheme: readonly(currentTheme),
    themeOptions,
    getCurrentThemeInfo,
    isDarkMode,
    isGreenHackerMode,
    initializeTheme,
    setTheme,
    toggleTheme,
    listenToSystemTheme,
    listenToStorageChanges,
  };
};
