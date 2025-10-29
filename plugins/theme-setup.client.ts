export default defineNuxtPlugin(() => {
  // Only run on client-side
  if (import.meta.client) {
    // Initialize theme on plugin load
    const initTheme = () => {
      let savedTheme = localStorage.getItem("ihub-theme") as
        | "light"
        | "dark"
        | "green-hacker"
        | null;

      // If no saved theme, use system preference
      if (!savedTheme) {
        savedTheme = window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light";
      }

      // Apply theme to document immediately to prevent flash
      applyThemeToDOM(savedTheme);

      // Store the initial theme for the composable to pick up
      localStorage.setItem("ihub-theme", savedTheme);
    };

    // Apply theme changes to DOM
    const applyThemeToDOM = (theme: "light" | "dark" | "green-hacker") => {
      // Apply to document
      document.documentElement.setAttribute("data-theme", theme);

      // Update class for Tailwind compatibility
      document.documentElement.classList.remove(
        "dark",
        "light",
        "green-hacker"
      );
      document.documentElement.classList.add(theme);
    };

    // Initialize theme immediately to prevent flash
    initTheme();

    // Listen for system theme changes
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handleSystemThemeChange = (e: MediaQueryListEvent) => {
      // Only update if no manual theme is saved
      const savedTheme = localStorage.getItem("ihub-theme");
      if (!savedTheme) {
        const newTheme = e.matches ? "dark" : "light";
        applyThemeToDOM(newTheme);
        localStorage.setItem("ihub-theme", newTheme);
      }
    };

    mediaQuery.addEventListener("change", handleSystemThemeChange);

    // Listen for theme changes from the composable
    window.addEventListener("storage", (e) => {
      if (e.key === "ihub-theme" && e.newValue) {
        applyThemeToDOM(e.newValue as "light" | "dark" | "green-hacker");
      }
    });
  }
});
