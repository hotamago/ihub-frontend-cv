// Re-export file for backward compatibility
// This file re-exports all auth-related types from the merged userAuthTypes.ts
//
// DEPRECATED: Use '~/types/userAuthTypes' for new imports
// This file is maintained for backward compatibility only

export type {
  NamesPermission,
  PermissionKey,
  AuthRequirement,
  AuthMeta,
  PageMetaWithAuth,
  AuthState,
  AuthMiddlewareResult,
  PermissionCheckResult,
  AuthGuard,
  AdminGuard,
  PermissionGuard,
  AuthHelpers,
} from "./apiTypes";

export {
  PERMISSIONS,
  PERMISSION_LABELS,
  PERMISSION_DESCRIPTIONS,
  PERMISSION_SEVERITY,
  AUTH_REQUIREMENTS,
} from "./apiTypes";
