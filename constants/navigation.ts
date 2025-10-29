export interface NavigationItem {
  key: string;
  href?: string;
  translationKey: string;
  icon?: string;
  children?: NavigationItem[];
  external?: boolean;
  description?: string;
  descriptionKey?: string;
}

export interface NavigationConfig {
  main: NavigationItem[];
  auth: NavigationItem[];
  utility: NavigationItem[];
}

export const navigationConfig: NavigationConfig = {
  main: [
    {
      key: "about",
      href: "/about",
      translationKey: "navigation.aboutHub",
    },
    // {
    //   key: "challenge",
    //   href: "/challenge",
    //   translationKey: "navigation.hubChallenge",
    // },
    {
      key: "startups",
      href: "/startups",
      translationKey: "navigation.forStartups",
    },
    {
      key: "community",
      translationKey: "navigation.community",
      icon: "heroicons:chevron-down",
      children: [
        {
          key: "academy",
          href: "/academy",
          translationKey: "navigation.communityDropdown.hubAcademy",
          descriptionKey: "navigation.communityDropdown.hubAcademyDescription",
        },
        // {
        //   key: "accelerator",
        //   href: "/accelerator",
        //   translationKey: "navigation.communityDropdown.hubAccelerator",
        //   descriptionKey:
        //     "navigation.communityDropdown.hubAcceleratorDescription",
        // },
        // {
        //   key: "launch",
        //   href: "/launch",
        //   translationKey: "navigation.communityDropdown.launchHub",
        //   descriptionKey: "navigation.communityDropdown.launchHubDescription",
        // },
        {
          key: "cofounder-matching",
          href: "/cofounder-matching",
          translationKey: "navigation.communityDropdown.cofounderMatching",
          descriptionKey:
            "navigation.communityDropdown.cofounderMatchingDescription",
        },
      ],
    },
    {
      key: "investors",
      translationKey: "navigation.forInvestors",
      icon: "heroicons:chevron-down",
      children: [
        {
          key: "events-competition",
          href: "/events-competition",
          translationKey: "navigation.investorsDropdown.eventsCompetition",
          descriptionKey:
            "navigation.investorsDropdown.eventsCompetitionDescription",
        },
        // {
        //   key: "network-showcase",
        //   href: "/network-showcase",
        //   translationKey: "navigation.investorsDropdown.networkShowcase",
        //   descriptionKey:
        //     "navigation.investorsDropdown.networkShowcaseDescription",
        // },
        {
          key: "news",
          href: "/news",
          translationKey: "navigation.investorsDropdown.news",
          descriptionKey: "navigation.investorsDropdown.newsDescription",
        },
      ],
    },
  ],
  auth: [
    {
      key: "login",
      href: "/auth/login",
      translationKey: "auth.login.loginButton",
    },
    {
      key: "register",
      href: "/auth/register",
      translationKey: "auth.register.registerButton",
    },
  ],
  utility: [
    {
      key: "theme-switcher",
      translationKey: "common.theme.label",
    },
    {
      key: "language-switcher",
      translationKey: "common.language",
    },
  ],
};

export const getNavigationItem = (key: string): NavigationItem | undefined => {
  const findItem = (items: NavigationItem[]): NavigationItem | undefined => {
    for (const item of items) {
      if (item.key === key) return item;
      if (item.children) {
        const found = findItem(item.children);
        if (found) return found;
      }
    }
    return undefined;
  };

  return findItem([
    ...navigationConfig.main,
    ...navigationConfig.auth,
    ...navigationConfig.utility,
  ]);
};

export const getMainNavigation = (): NavigationItem[] => navigationConfig.main;
export const getAuthNavigation = (): NavigationItem[] => navigationConfig.auth;
export const getUtilityNavigation = (): NavigationItem[] =>
  navigationConfig.utility;
