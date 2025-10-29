interface LoadingState {
  id: string;
  visible?: boolean;
  type?: "spinner" | "loader" | "progress" | "custom";
  variant?: "default" | "overlay" | "page" | "inline";
  message?: string;
  description?: string;
  progress?: number;
  size?: "sm" | "md" | "lg" | "xl";
  color?:
    | "primary"
    | "secondary"
    | "success"
    | "error"
    | "warning"
    | "info"
    | "gray"
    | "inherit";
  backdrop?: boolean;
  backdropBlur?: boolean;
  backdropColor?: string;
  closable?: boolean;
  persistent?: boolean;
  zIndex?: number;
  spinnerType?:
    | "spin"
    | "pulse"
    | "bounce"
    | "bars"
    | "dots"
    | "ring"
    | "square";
  createdAt?: number;
}

type LoadingOptions = Omit<LoadingState, "id" | "visible" | "createdAt">;

interface LoadingSystemState {
  loadingStates: LoadingState[];
  maxLoadingStates: number;
  defaultVariant: LoadingState["variant"];
  defaultBackdrop: boolean;
  defaultPersistent: boolean;
}

const loadingSystemState = reactive<LoadingSystemState>({
  loadingStates: [],
  maxLoadingStates: 3,
  defaultVariant: "overlay",
  defaultBackdrop: true,
  defaultPersistent: false,
});

let loadingCounter = 0;

const generateLoadingId = (): string => {
  return `loading-${++loadingCounter}-${Date.now()}`;
};

export const useLoading = () => {
  const show = (options: LoadingOptions | string = {}): string => {
    let loadingOptions: LoadingOptions;

    if (typeof options === "string") {
      loadingOptions = {
        message: options,
        type: "spinner",
      };
    } else {
      loadingOptions = options;
    }

    const loadingState: LoadingState = {
      id: generateLoadingId(),
      visible: true,
      createdAt: Date.now(),
      type: "spinner",
      variant: loadingSystemState.defaultVariant,
      backdrop: loadingSystemState.defaultBackdrop,
      persistent: loadingSystemState.defaultPersistent,
      ...loadingOptions,
    };

    // Remove oldest loading state if we exceed max
    if (
      loadingSystemState.loadingStates.length >=
      loadingSystemState.maxLoadingStates
    ) {
      const oldestLoading = loadingSystemState.loadingStates[0];
      if (oldestLoading && !oldestLoading.persistent) {
        hide(oldestLoading.id);
      }
    }

    loadingSystemState.loadingStates.push(loadingState);

    return loadingState.id;
  };

  const hide = (id: string): void => {
    const index = loadingSystemState.loadingStates.findIndex(
      (loading) => loading.id === id
    );
    if (index > -1) {
      loadingSystemState.loadingStates[index].visible = false;
      // Remove from array after animation
      setTimeout(() => {
        const currentIndex = loadingSystemState.loadingStates.findIndex(
          (loading) => loading.id === id
        );
        if (currentIndex > -1) {
          loadingSystemState.loadingStates.splice(currentIndex, 1);
        }
      }, 300); // Match transition duration
    }
  };

  const hideAll = (): void => {
    loadingSystemState.loadingStates.forEach((loading) => {
      if (!loading.persistent) {
        loading.visible = false;
      }
    });
    // Clear non-persistent loading states after animations
    setTimeout(() => {
      loadingSystemState.loadingStates =
        loadingSystemState.loadingStates.filter(
          (loading) => loading.persistent && loading.visible
        );
    }, 300);
  };

  const update = (id: string, options: Partial<LoadingOptions>): void => {
    const loadingState = loadingSystemState.loadingStates.find(
      (l) => l.id === id
    );
    if (loadingState) {
      Object.assign(loadingState, options);
    }
  };

  const updateProgress = (id: string, progress: number): void => {
    update(id, { progress: Math.max(0, Math.min(100, progress)) });
  };

  // Convenience methods for different loading types
  const showSpinner = (
    message?: string,
    options?: Omit<LoadingOptions, "type" | "message">
  ): string => {
    return show({
      message,
      type: "spinner",
      ...options,
    });
  };

  const showProgress = (
    progress: number = 0,
    message?: string,
    options?: Omit<LoadingOptions, "type" | "progress" | "message">
  ): string => {
    return show({
      message,
      type: "progress",
      progress,
      ...options,
    });
  };

  const showLoader = (
    message?: string,
    options?: Omit<LoadingOptions, "type" | "message">
  ): string => {
    return show({
      message,
      type: "loader",
      ...options,
    });
  };

  const showOverlay = (
    message?: string,
    options?: Omit<LoadingOptions, "variant" | "message">
  ): string => {
    return show({
      message,
      variant: "overlay",
      ...options,
    });
  };

  const showPage = (
    message?: string,
    options?: Omit<LoadingOptions, "variant" | "message">
  ): string => {
    return show({
      message,
      variant: "page",
      ...options,
    });
  };

  // Promise-based loading for async operations
  const promise = <T>(
    promise: Promise<T>,
    options: LoadingOptions | string = {}
  ): Promise<T> => {
    const loadingId = show(options);

    return promise.finally(() => {
      hide(loadingId);
    });
  };

  // Async function wrapper
  const wrap = <T extends unknown[], R>(
    fn: (...args: T) => Promise<R>,
    loadingOptions: LoadingOptions | string = {}
  ) => {
    return async (...args: T): Promise<R> => {
      const loadingId = show(loadingOptions);
      try {
        return await fn(...args);
      } finally {
        hide(loadingId);
      }
    };
  };

  // Configuration methods
  const configure = (
    config: Partial<Omit<LoadingSystemState, "loadingStates">>
  ): void => {
    Object.assign(loadingSystemState, config);
  };

  // Getters
  const getLoadingByVariant = (variant: LoadingState["variant"]) => {
    return computed(() =>
      loadingSystemState.loadingStates.filter(
        (loading) => loading.variant === variant
      )
    );
  };

  const getAllLoadingStates = () => {
    return computed(() => loadingSystemState.loadingStates);
  };

  const getLoadingCount = () => {
    return computed(() => loadingSystemState.loadingStates.length);
  };

  const getVisibleLoadingCount = () => {
    return computed(
      () =>
        loadingSystemState.loadingStates.filter((loading) => loading.visible)
          .length
    );
  };

  const isLoading = () => {
    return computed(() =>
      loadingSystemState.loadingStates.some((loading) => loading.visible)
    );
  };

  const hasOverlayLoading = () => {
    return computed(() =>
      loadingSystemState.loadingStates.some(
        (loading) =>
          loading.visible &&
          (loading.variant === "overlay" || loading.variant === "page")
      )
    );
  };

  return {
    // Core methods
    show,
    hide,
    hideAll,
    update,
    updateProgress,

    // Convenience methods
    showSpinner,
    showProgress,
    showLoader,
    showOverlay,
    showPage,

    // Promise/async integration
    promise,
    wrap,

    // Configuration
    configure,

    // Getters
    loadingStates: readonly(loadingSystemState.loadingStates),
    getLoadingByVariant,
    getAllLoadingStates,
    getLoadingCount,
    getVisibleLoadingCount,
    isLoading,
    hasOverlayLoading,

    // State
    maxLoadingStates: toRef(loadingSystemState, "maxLoadingStates"),
    defaultVariant: toRef(loadingSystemState, "defaultVariant"),
    defaultBackdrop: toRef(loadingSystemState, "defaultBackdrop"),
    defaultPersistent: toRef(loadingSystemState, "defaultPersistent"),
  };
};

// Plugin for global registration
export const loadingPlugin = defineNuxtPlugin(() => {
  const loading = useLoading();

  return {
    provide: {
      loading: {
        show: loading.show,
        hide: loading.hide,
        hideAll: loading.hideAll,
        update: loading.update,
        updateProgress: loading.updateProgress,
        showSpinner: loading.showSpinner,
        showProgress: loading.showProgress,
        showLoader: loading.showLoader,
        showOverlay: loading.showOverlay,
        showPage: loading.showPage,
        promise: loading.promise,
        wrap: loading.wrap,
        configure: loading.configure,
        isLoading: loading.isLoading,
      },
    },
  };
});

// Types export for use in other files
export type { LoadingState, LoadingOptions, LoadingSystemState };
