import {
  navigationConfig,
  getMainNavigation,
  getAuthNavigation,
  getUtilityNavigation,
  getNavigationItem,
  type NavigationItem,
  type NavigationConfig,
} from "~/constants/navigation";

export const useNavigation = () => {
  // Get all navigation sections
  const mainNavigation = computed(() => getMainNavigation());
  const authNavigation = computed(() => getAuthNavigation());
  const utilityNavigation = computed(() => getUtilityNavigation());

  // Get full navigation config
  const navigation = computed(() => navigationConfig);

  // Utility functions
  const findNavigationItem = (key: string): NavigationItem | undefined => {
    return getNavigationItem(key);
  };

  const getNavigationItemsByType = (
    type: "main" | "auth" | "utility"
  ): NavigationItem[] => {
    switch (type) {
      case "main":
        return getMainNavigation();
      case "auth":
        return getAuthNavigation();
      case "utility":
        return getUtilityNavigation();
      default:
        return [];
    }
  };

  const isNavigationItemActive = (
    item: NavigationItem,
    currentPath: string
  ): boolean => {
    if (!item.href) return false;

    if (item.href === currentPath) return true;

    // Check for child routes
    if (item.children) {
      return item.children.some((child) => child.href === currentPath);
    }

    return false;
  };

  const getNavigationItemByPath = (
    path: string
  ): NavigationItem | undefined => {
    const allItems = [
      ...mainNavigation.value,
      ...authNavigation.value,
      ...utilityNavigation.value,
    ];

    const findByPath = (
      items: NavigationItem[]
    ): NavigationItem | undefined => {
      for (const item of items) {
        if (item.href === path) return item;
        if (item.children) {
          const found = findByPath(item.children);
          if (found) return found;
        }
      }
      return undefined;
    };

    return findByPath(allItems);
  };

  const getNavigationBreadcrumbs = (path: string): NavigationItem[] => {
    const breadcrumbs: NavigationItem[] = [];

    const findBreadcrumbs = (
      items: NavigationItem[],
      currentPath: NavigationItem[]
    ): boolean => {
      for (const item of items) {
        const newPath = [...currentPath, item];

        if (item.href === path) {
          breadcrumbs.push(...newPath);
          return true;
        }

        if (item.children && findBreadcrumbs(item.children, newPath)) {
          return true;
        }
      }
      return false;
    };

    findBreadcrumbs(mainNavigation.value, []);
    return breadcrumbs;
  };

  const getNavigationItemsWithChildren = (): NavigationItem[] => {
    return mainNavigation.value.filter(
      (item) => item.children && item.children.length > 0
    );
  };

  const getNavigationItemsWithoutChildren = (): NavigationItem[] => {
    return mainNavigation.value.filter(
      (item) => !item.children || item.children.length === 0
    );
  };

  return {
    // Navigation data
    navigation,
    mainNavigation,
    authNavigation,
    utilityNavigation,

    // Utility functions
    findNavigationItem,
    getNavigationItemsByType,
    isNavigationItemActive,
    getNavigationItemByPath,
    getNavigationBreadcrumbs,
    getNavigationItemsWithChildren,
    getNavigationItemsWithoutChildren,
  };
};

// Export types for use in other components
export type { NavigationItem, NavigationConfig };
