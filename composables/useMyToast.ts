import type { Toast, ToastOptions, ToastInput } from "~/types/toastTypes";

// Use Nuxt's useState for global state management
const toasts = () => useState<Toast[]>("toast-notifications", () => []);
const toastIdCounter = () => useState<number>("toast-counter", () => 0);

export const useMyToast = () => {
  const toastState = toasts();
  const counterState = toastIdCounter();

  const generateId = (): string => {
    return `toast-${++counterState.value}-${Date.now()}`;
  };

  const add = (input: ToastInput): string => {
    const id = generateId();
    const duration = input.duration ?? 5000;

    const toast: Toast = {
      id,
      variant: input.variant ?? "default",
      title: input.title,
      message: input.message,
      duration,
      closable: input.closable ?? true,
      showIcon: input.showIcon ?? true,
      createdAt: Date.now(),
      actions: input.actions,
      onAction: input.onAction,
    };

    toastState.value.push(toast);

    // Auto dismiss if duration is set
    if (duration > 0) {
      setTimeout(() => {
        remove(id);
      }, duration);
    }

    return id;
  };

  const remove = (id: string): void => {
    const index = toastState.value.findIndex((toast) => toast.id === id);
    if (index > -1) {
      toastState.value.splice(index, 1);
    }
  };

  const clear = (): void => {
    toastState.value = [];
  };

  // Convenience methods for different variants
  const success = (message: string, options?: ToastOptions): string => {
    return add({ variant: "success", message, ...options });
  };

  const error = (message: string, options?: ToastOptions): string => {
    return add({ variant: "error", message, duration: 8000, ...options });
  };

  const warning = (message: string, options?: ToastOptions): string => {
    return add({ variant: "warning", message, duration: 6000, ...options });
  };

  const info = (message: string, options?: ToastOptions): string => {
    return add({ variant: "info", message, ...options });
  };

  // Promise-based toast for async operations
  const promise = async <T>(
    promise: Promise<T>,
    messages: {
      loading: string;
      success: string | ((data: T) => string);
      error: string | ((error: Error) => string);
    },
    options?: ToastOptions
  ): Promise<T> => {
    const loadingId = add({
      variant: "info",
      message: messages.loading,
      duration: 0, // Don't auto-dismiss loading toasts
      closable: false,
      ...options,
    });

    try {
      const result = await promise;
      const successMessage =
        typeof messages.success === "function"
          ? messages.success(result)
          : messages.success;

      remove(loadingId);
      add({
        variant: "success",
        message: successMessage,
        duration: 3000,
        ...options,
      });
      return result;
    } catch (error) {
      const errorMessage =
        typeof messages.error === "function"
          ? messages.error(error as Error)
          : messages.error;

      remove(loadingId);
      add({
        variant: "error",
        message: errorMessage,
        duration: 8000,
        ...options,
      });
      throw error;
    }
  };

  return {
    // State
    toasts: readonly(toastState),

    // Methods
    add,
    remove,
    clear,

    // Convenience methods
    success,
    error,
    warning,
    info,
    promise,
  };
};
