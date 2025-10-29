export interface ToastAction {
  key: string;
  label: string;
  variant?: "default" | "primary";
}

export interface Toast {
  id: string;
  variant: "default" | "success" | "error" | "warning" | "info";
  title?: string;
  message: string;
  duration?: number;
  closable?: boolean;
  showIcon?: boolean;
  createdAt: number;
  actions?: ToastAction[];
  onAction?: (actionKey: string) => void;
}

export interface ToastOptions {
  title?: string;
  duration?: number;
  closable?: boolean;
  showIcon?: boolean;
  actions?: ToastAction[];
  onAction?: (actionKey: string) => void;
}

export interface ToastInput {
  variant?: Toast["variant"];
  title?: string;
  message: string;
  duration?: number;
  closable?: boolean;
  showIcon?: boolean;
  actions?: ToastAction[];
  onAction?: (actionKey: string) => void;
}
