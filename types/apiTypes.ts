/**
 * Comprehensive API Types for FastAPI Backend Integration
 * This file consolidates all API-related types from useApi.ts, userAuthTypes.ts, and competitionTypes.ts
 */

// ============================================================================
// BASE API TYPES
// ============================================================================

// Type definitions for API responses
export interface ApiErrorResponse {
  detail: {
    message: string;
  };
}

export interface IResponse<T = unknown> {
  data: T | null;
  status?: string;
  message?: string;
  error?: string;
}

// API call response interface
export interface ApiCallResponse<T = unknown> {
  data: T | null;
  error: string | null;
}

// Pagination parameters
export interface PaginationParams {
  page?: number;
  page_size?: number;
}

// Message response
export interface MessageResponse {
  message: string;
}

// ============================================================================
// PERMISSION TYPES
// ============================================================================

// Permission types based on the API schema
export interface NamesPermission {
  news: boolean;
  events: boolean;
  startups: boolean;
  competitions: boolean;
  academy: boolean;
  startup: boolean;
  website: boolean;
  users: boolean;
  admin: boolean;
  all: boolean;
}

// Available permission keys for type safety
export type PermissionKey = keyof NamesPermission;

// Permission constants for easy reference
export const PERMISSIONS = {
  NEWS: "news" as const,
  EVENTS: "events" as const,
  STARTUPS: "startups" as const,
  COMPETITIONS: "competitions" as const,
  ACADEMY: "academy" as const,
  STARTUP: "startup" as const,
  WEBSITE: "website" as const,
  USERS: "users" as const,
  ADMIN: "admin" as const,
  ALL: "all" as const,
} as const;

// Permission labels for UI display
export const PERMISSION_LABELS: Record<PermissionKey, string> = {
  news: "Manage News",
  events: "Manage Events",
  startups: "Manage Startups",
  competitions: "Manage Competitions",
  academy: "Manage Academy",
  startup: "Manage Startup",
  website: "Manage Website",
  users: "Manage Users",
  admin: "Administrator",
  all: "All Permissions",
};

// Permission descriptions for tooltips/help text
export const PERMISSION_DESCRIPTIONS: Record<PermissionKey, string> = {
  news: "Can create, edit, and delete news articles",
  events: "Can create, edit, and delete events and competitions",
  startups: "Can manage startup profiles and information",
  competitions: "Can create, edit, and delete competitions",
  academy: "Can manage academy content and courses",
  startup: "Can manage individual startup profiles",
  website: "Can manage website pages and content",
  users: "Can manage user accounts and profiles",
  admin: "Full administrative access to all features",
  all: "Has all permissions granted",
};

// Permission severity levels for UI components
export const PERMISSION_SEVERITY: Record<
  PermissionKey,
  "info" | "warning" | "danger" | "success"
> = {
  news: "info",
  events: "warning",
  startups: "success",
  competitions: "warning",
  academy: "info",
  startup: "success",
  website: "info",
  users: "warning",
  admin: "danger",
  all: "danger",
};

// ============================================================================
// USER TYPES
// ============================================================================

// User profile types
export interface UserSocial {
  website?: string | null;
  facebook?: string | null;
  linkedin?: string | null;
}

export interface UserAcademic {
  currentlyAtUniversity: string;
  university?: string | null;
  major?: string | null;
}

export interface UserHub {
  isHubMember: string;
  club?: string | null;
  role?: string | null;
}

export interface UserHonorReward {
  title: string;
  issuer: string;
}

export interface UserExperience {
  id: string;
  title: string;
  company: string;
  role: string;
  startDate: string;
  endDate?: string | null;
  isCurrent: boolean;
  duration?: string | null;
  logo?: string | null;
  info?: Record<string, unknown> | null;
}

export interface UserEducation {
  id: string;
  institution: string;
  major: string;
  degree: string;
  startDate: string;
  isCurrent: boolean;
  endDate?: string | null;
  logo?: string | null;
  info?: Record<string, unknown> | null;
}

export interface UserCertification {
  id: string;
  name: string;
  issuingAuthority: string;
  issueDate: string;
  credentialId?: string | null;
  logo?: string | null;
  info?: Record<string, unknown> | null;
}

export interface UserInfo {
  name?: string | null;
  phone?: string | null;
  gender?: string | null;
  dateOfBirth?: string | null;
  location?: string | null;
  title?: string | null;
  avatar?: string | null;
  coverPhoto?: string | null;
  region?: string | null;
  social?: UserSocial | null;
  cvFileUrl?: string | null;
  academic?: UserAcademic | null;
  hub?: UserHub | null;
  honorsRewards: UserHonorReward[];
  experience: UserExperience[];
  education: UserEducation[];
  certifications: UserCertification[];
}

// Main User Profile interface
export interface UserProfile {
  id: string;
  date_created: number;
  date_updated: number;
  email?: string | null;
  google_token?: string | null;
  facebook_token?: string | null;
  info?: UserInfo | null;
  permission?: number | null;
  names_permission?: NamesPermission | null;
}

// Public user profile interface (for public API access)
export interface UserProfilePublic {
  id: string;
  date_created: number;
  date_updated: number;
  info?: UserInfo | null;
}

// User API types
export interface UserOwnGetResponse {
  id: string;
  date_created: number;
  date_updated: number;
  email?: string | null;
  google_token?: string | null;
  facebook_token?: string | null;
  info?: Record<string, unknown> | null;
  permission?: number | null;
  names_permission?: NamesPermission | null;
}

export interface UserUpdateInfo {
  info?: Record<string, unknown> | null;
}

export interface UserUpdatePassword {
  password: string;
  new_password: string;
  confirm_password: string;
}

export interface UserLogin {
  email?: string | null;
  password?: string | null;
  google_token?: string | null;
  facebook_token?: string | null;
}

export interface UserRegister {
  email?: string | null;
  password?: string | null;
  google_token?: string | null;
  facebook_token?: string | null;
  info?: Record<string, unknown> | null;
}

export interface UserRegisterResponse {
  id: string;
  date_created: number;
  date_updated: number;
  email?: string | null;
  google_id?: string | null;
  facebook_id?: string | null;
  info?: Record<string, unknown> | null;
}

// User profile update types
export interface UserProfileUpdate {
  info?: UserInfo | null;
}

export interface PasswordUpdate {
  password: string;
  new_password: string;
  confirm_password: string;
}

// ============================================================================
// AUTH TYPES
// ============================================================================

// Permission requirement types for page metadata
export interface AuthRequirement {
  requirePermissions?: PermissionKey[];
  requireAdmin?: boolean;
  requireAnyPermission?: boolean;
}

// Auth metadata for page routes
export interface AuthMeta {
  auth?: AuthRequirement;
}

// Helper type for page meta with auth requirements
export interface PageMetaWithAuth {
  auth?: AuthRequirement;
}

// Auth state types
export interface AuthState {
  isAuthenticated: boolean;
  user: UserProfile | null;
  permissions: NamesPermission | null;
  loading: boolean;
}

// Auth middleware result types
export interface AuthMiddlewareResult {
  allowed: boolean;
  redirect?: string;
  reason?: string;
}

// Permission check result
export interface PermissionCheckResult {
  hasPermission: boolean;
  missingPermissions: PermissionKey[];
  hasAdminAccess: boolean;
}

// Auth utility types
export type AuthGuard = (permissions?: PermissionKey[]) => boolean;
export type AdminGuard = () => boolean;
export type PermissionGuard = (permission: PermissionKey) => boolean;

// Predefined auth requirements for common use cases
export const AUTH_REQUIREMENTS = {
  // Basic authentication only
  AUTH_ONLY: {} as AuthRequirement,

  // Admin access required
  ADMIN_ONLY: {
    requireAdmin: true,
  } as AuthRequirement,

  // News management
  NEWS_MANAGEMENT: {
    requirePermissions: [PERMISSIONS.NEWS],
  } as AuthRequirement,

  // Events management
  EVENTS_MANAGEMENT: {
    requirePermissions: [PERMISSIONS.EVENTS],
  } as AuthRequirement,

  // Startups management
  STARTUPS_MANAGEMENT: {
    requirePermissions: [PERMISSIONS.STARTUPS],
  } as AuthRequirement,

  // Competitions management
  COMPETITIONS_MANAGEMENT: {
    requirePermissions: [PERMISSIONS.COMPETITIONS],
  } as AuthRequirement,

  // Academy management
  ACADEMY_MANAGEMENT: {
    requirePermissions: [PERMISSIONS.ACADEMY],
  } as AuthRequirement,

  // Website management
  WEBSITE_MANAGEMENT: {
    requirePermissions: [PERMISSIONS.WEBSITE],
  } as AuthRequirement,

  // Page management (same as website management)
  PAGE_MANAGEMENT: {
    requirePermissions: [PERMISSIONS.WEBSITE],
  } as AuthRequirement,

  // Users management
  USERS_MANAGEMENT: {
    requirePermissions: [PERMISSIONS.USERS],
  } as AuthRequirement,

  // Any management permission
  ANY_MANAGEMENT: {
    requirePermissions: [
      PERMISSIONS.NEWS,
      PERMISSIONS.EVENTS,
      PERMISSIONS.STARTUPS,
      PERMISSIONS.COMPETITIONS,
      PERMISSIONS.ACADEMY,
      PERMISSIONS.WEBSITE,
      PERMISSIONS.USERS,
    ],
    requireAnyPermission: true,
  } as AuthRequirement,

  // Dashboard access (admin or any management permission)
  DASHBOARD_ACCESS: {
    requireAdmin: true,
    requirePermissions: [
      PERMISSIONS.NEWS,
      PERMISSIONS.EVENTS,
      PERMISSIONS.STARTUPS,
      PERMISSIONS.COMPETITIONS,
      PERMISSIONS.ACADEMY,
      PERMISSIONS.WEBSITE,
      PERMISSIONS.USERS,
    ],
    requireAnyPermission: true,
  } as AuthRequirement,
} as const;

// Helper functions type definitions
export interface AuthHelpers {
  hasPermission: (permission: PermissionKey) => boolean;
  hasAnyPermission: (permissions: PermissionKey[]) => boolean;
  hasAllPermissions: (permissions: PermissionKey[]) => boolean;
  isAdmin: () => boolean;
  canAccessDashboard: () => boolean;
  getMissingPermissions: (required: PermissionKey[]) => PermissionKey[];
  checkAuthRequirements: (
    requirements: AuthRequirement
  ) => PermissionCheckResult;
}

// ============================================================================
// UPLOAD TYPES
// ============================================================================

export interface UploadFileResponse {
  filename: string;
  original_filename: string;
  file_path: string;
  file_url: string;
  file_size: number;
  content_type: string;
  public: boolean;
  upload_timestamp: string;
}

// ============================================================================
// NOTIFICATION TYPES
// ============================================================================

export interface NotificationResponse {
  id: string;
  date_created: number;
  date_updated: number;
  user_id: string;
  type: string;
  content: string;
  trigger_at: string;
  read_at?: string | null;
}

export interface NotificationCreate {
  type: string;
  content: string;
  trigger_at: string;
}

export interface NotificationUpdate {
  type?: string | null;
  content?: string | null;
  trigger_at?: string | null;
}

export interface NotificationSettingsResponse {
  id: string;
  date_created: number;
  date_updated: number;
  user_id: string;
  email_enabled: boolean;
  push_enabled: boolean;
  sms_enabled: boolean;
}

export interface NotificationSettingsUpdate {
  email_enabled?: boolean | null;
  push_enabled?: boolean | null;
  sms_enabled?: boolean | null;
}

// ============================================================================
// NEWS TYPES
// ============================================================================

export interface NewsResponse {
  id: string;
  date_created: number;
  date_updated: number;
  user_id?: string | null;
  title?: string | null;
  thumbnail_url?: string | null;
  category?: string | null;
  tags?: Record<string, unknown> | null;
  like_count?: number | null;
  comment_count?: number | null;
  share_count?: number | null;
  content?: string | null;
  is_published?: boolean | null;
}

export interface NewsListResponse {
  news: NewsResponse[];
  total: number;
  page: number;
  page_size: number;
}

export interface NewsCreate {
  title: string;
  thumbnail_url?: string | null;
  category?: string | null;
  tags?: Record<string, unknown> | null;
  content?: string | null;
  is_published?: boolean | null;
}

export interface NewsUpdate {
  title?: string | null;
  thumbnail_url?: string | null;
  category?: string | null;
  tags?: Record<string, unknown> | null;
  content?: string | null;
  is_published?: boolean | null;
}

// ============================================================================
// EVENT TYPES
// ============================================================================

// Event status types
export type EventStatus =
  | "draft"
  | "upcoming"
  | "active"
  | "completed"
  | "cancelled";

// Event type categories
export type EventType =
  | "workshop"
  | "conference"
  | "hackathon"
  | "meetup"
  | "competition"
  | "seminar"
  | "webinar"
  | "networking"
  | "other";

// Event organizer information
export interface EventOrganizer {
  name: string;
  logo?: string | null;
  description?: string | null;
  website?: string | null;
  email?: string | null;
}

// Event partner information
export interface EventPartner {
  name: string;
  logo?: string | null;
  url?: string | null;
  description?: string | null;
  tier?: "platinum" | "gold" | "silver" | "bronze" | "partner" | null;
}

// Event timeline item
export interface EventTimelineItem {
  time: string;
  date: string;
  title: string;
  description: string;
  variant?: "default" | "success" | "warning" | "error" | "info";
  order?: number;
}

// Event speaker information
export interface EventSpeaker {
  id: string;
  name: string;
  role: string;
  company?: string | null;
  avatar?: string | null;
  bio?: string | null;
  achievements?: string[] | null;
  social?: {
    facebook?: string | null;
    linkedin?: string | null;
    twitter?: string | null;
    website?: string | null;
  } | null;
  is_featured?: boolean;
  order?: number;
}

// Event contact information
export interface EventContact {
  email?: string | null;
  phone?: string | null;
  website?: string | null;
  social?: {
    facebook?: string | null;
    twitter?: string | null;
    instagram?: string | null;
    linkedin?: string | null;
    youtube?: string | null;
    discord?: string | null;
    telegram?: string | null;
  } | null;
}

// Event venue information
export interface EventVenue {
  name?: string | null;
  address?: string | null;
  city?: string | null;
  country?: string | null;
  coordinates?: {
    latitude: number;
    longitude: number;
  } | null;
  capacity?: number | null;
  facilities?: string[] | null;
}

// Event meta information for SEO
export interface EventMeta {
  title: string;
  description: string;
  keywords?: string[] | null;
  og_image?: string | null;
  twitter_card?: string | null;
}

// Comprehensive event information structure
export interface EventInfo {
  // Basic information
  about?: string | null;
  short_description?: string | null;
  long_description?: string | null;

  // Organizer and partners
  organizer?: EventOrganizer | null;
  partners: EventPartner[];

  // Timeline and schedule
  timeline: EventTimelineItem[];

  // Speakers
  speakers: EventSpeaker[];
  featured_speaker_id?: string | null;

  // Location and venue
  venue?: EventVenue | null;
  is_online?: boolean | null;
  online_platform?: string | null;
  online_url?: string | null;

  // Contact and social
  contact?: EventContact | null;

  // Additional information
  requirements?: string | null;
  rules?: string | null;
  registration_info?: string | null;
  gallery?: string[] | null;
  video?: string | null;

  // SEO and meta
  meta?: EventMeta | null;

  // Tags and categories
  tags?: string[] | null;
  difficulty?: "beginner" | "intermediate" | "advanced" | "expert" | null;

  // Capacity and registration
  max_participants?: number | null;
  current_participants?: number | null;
  registration_deadline?: string | null;

  // Pricing
  is_free?: boolean | null;
  price?: number | null;
  currency?: string | null;

  // Additional fields
  highlights?: string[] | null;
  materials?: string[] | null;
  certificates?: boolean | null;
}

export interface EventResponse {
  id: string;
  date_created: number;
  date_updated: number;
  user_id?: string | null;
  title: string;
  subtitle?: string | null;
  description: string;
  short_description?: string | null;
  hero_image: string;
  status: EventStatus;
  start_date: string;
  end_date: string;
  category: EventType;
  tags?: string[] | null;
  join_count?: number | null;
  is_online?: boolean | null;
  is_published?: boolean | null;
  is_featured?: boolean | null;
  info: EventInfo;
}

export interface EventListResponse {
  events: EventResponse[];
  total: number;
  page: number;
  page_size: number;
}

// Simplified version for lists and cards (public API)
export interface EventSummaryResponse {
  id: string;
  title: string;
  subtitle?: string | null;
  short_description?: string | null;
  hero_image: string;
  status: EventStatus;
  start_date: string;
  end_date: string;
  category: EventType;
  is_online: boolean;
  is_featured: boolean;
  join_count?: number | null;
  info: {
    organizer?: EventOrganizer | null;
    venue?: EventVenue | null;
    tags?: string[] | null;
    difficulty?: "beginner" | "intermediate" | "advanced" | "expert" | null;
  };
}

// Public event list response
export interface EventPublicListResponse {
  events: EventSummaryResponse[];
  total: number;
  page: number;
  page_size: number;
}

export interface EventCreate {
  title: string;
  subtitle?: string | null;
  description: string;
  short_description?: string | null;
  hero_image: string;
  status?: EventStatus;
  start_date: string;
  end_date: string;
  category: EventType;
  tags?: string[] | null;
  is_online?: boolean | null;
  is_published?: boolean | null;
  is_featured?: boolean | null;
  info?: EventInfo | null;
}

export interface EventUpdate {
  title?: string | null;
  subtitle?: string | null;
  description?: string | null;
  short_description?: string | null;
  hero_image?: string | null;
  status?: EventStatus | null;
  start_date?: string | null;
  end_date?: string | null;
  category?: EventType | null;
  tags?: string[] | null;
  is_online?: boolean | null;
  is_published?: boolean | null;
  is_featured?: boolean | null;
  info?: EventInfo | null;
}

// ============================================================================
// STARTUP TYPES
// ============================================================================

export interface StartupResponse {
  id: string;
  date_created: number;
  date_updated: number;
  user_id?: string | null;
  name?: string | null;
  description?: string | null;
  logo_url?: string | null;
  website_url?: string | null;
  category?: string | null;
  tags?: Record<string, unknown> | null;
  info?: Record<string, unknown> | null;
  is_published?: boolean | null;
}

export interface StartupListResponse {
  startups: StartupResponse[];
  total: number;
  page: number;
  page_size: number;
}

export interface StartupCreate {
  name: string;
  description?: string | null;
  logo_url?: string | null;
  website_url?: string | null;
  category?: string | null;
  tags?: Record<string, unknown> | null;
  info?: Record<string, unknown> | null;
  is_published?: boolean | null;
}

export interface StartupUpdate {
  name?: string | null;
  description?: string | null;
  logo_url?: string | null;
  website_url?: string | null;
  category?: string | null;
  tags?: Record<string, unknown> | null;
  info?: Record<string, unknown> | null;
  is_published?: boolean | null;
}

export interface StartupFounderResponse {
  id: string;
  date_created: number;
  date_updated: number;
  user_id: string;
  startup_id: string;
  role?: string | null;
  info?: Record<string, unknown> | null;
}

export interface StartupFounderCreate {
  user_id: string;
  role?: string | null;
  info?: Record<string, unknown> | null;
}

export interface StartupFounderUpdate {
  role?: string | null;
  info?: Record<string, unknown> | null;
}

// ============================================================================
// COMMENT TYPES
// ============================================================================

export interface CommentResponse {
  id: string;
  date_created: number;
  date_updated: number;
  user_id: string;
  news_id: string;
  content: string;
}

export interface CommentCreate {
  content: string;
}

// ============================================================================
// COMPETITION TYPES
// ============================================================================

export type CompetitionStatus =
  | "draft"
  | "upcoming"
  | "registration"
  | "active"
  | "judging"
  | "completed"
  | "cancelled";

export type DifficultyLevel =
  | "beginner"
  | "intermediate"
  | "advanced"
  | "expert";

export type PrizeType = "main" | "special" | "participation";
export type SectionType = "text" | "gallery" | "video" | "faq" | "custom";
export type SponsorTier = "platinum" | "gold" | "silver" | "bronze" | "partner";
export type TimelineVariant =
  | "default"
  | "success"
  | "warning"
  | "error"
  | "info";

export interface CompetitionTimelineItem {
  time: string;
  date: string;
  title: string;
  description: string;
  variant?: TimelineVariant;
  order?: number;
}

export interface CompetitionPrize {
  title: string;
  amount: string;
  description: string;
  icon?: string | null;
  image?: string | null;
  order?: number | null;
  type?: PrizeType;
}

export interface CompetitionStats {
  number: string;
  label: string;
  icon?: string | null;
}

export interface CompetitionPartner {
  name: string;
  logo: string;
  url?: string | null;
  description?: string | null;
}

export interface CompetitionSection {
  title: string;
  content: string; // Markdown content
  order?: number;
  is_visible?: boolean;
  type?: SectionType;
}

export interface CompetitionSponsor {
  name: string;
  logo: string;
  url?: string | null;
  tier: SponsorTier;
  category?: string | null;
}

export interface CompetitionOrganizer {
  name: string;
  logo: string;
  description?: string | null;
  website?: string | null;
}

export interface CompetitionContact {
  email?: string | null;
  phone?: string | null;
  website?: string | null;
  social?: CompetitionSocial | null;
}

export interface CompetitionSocial {
  facebook?: string | null;
  twitter?: string | null;
  instagram?: string | null;
  linkedin?: string | null;
  youtube?: string | null;
  discord?: string | null;
  telegram?: string | null;
}

export interface CompetitionTeamSize {
  min: number;
  max: number;
}

export interface CompetitionMeta {
  title: string;
  description: string;
  keywords?: string[] | null;
  og_image?: string | null;
  twitter_card?: string | null;
}

export interface CompetitionInfo {
  gallery?: string[] | null;
  video?: string | null;
  organizer?: CompetitionOrganizer | null;
  stats?: CompetitionStats[] | null;
  requirements?: string | null;
  rules?: string | null;
  judging?: string | null;
  eligibility?: string | null;
  meta?: CompetitionMeta | null;
  team_size?: CompetitionTeamSize | null;
  tags?: string[] | null;
  location?: string | null;
  venue?: string | null;
  contact?: CompetitionContact | null;
  prizes: CompetitionPrize[];
  timeline: CompetitionTimelineItem[];
  sections: CompetitionSection[];
  sponsors: CompetitionSponsor[];
  partners: CompetitionPartner[];
}

// Main competition response type
export interface CompetitionResponse {
  id: string;
  date_created: number;
  date_updated: number;
  user_id?: string | null;
  title: string;
  subtitle?: string | null;
  description: string;
  short_description?: string | null;
  hero_image: string;
  status: CompetitionStatus;
  start_date: string;
  end_date: string;
  registration_start_date?: string | null;
  registration_end_date?: string | null;
  submission_deadline?: string | null;
  category: string;
  difficulty?: DifficultyLevel | null;
  is_online: boolean;
  is_published: boolean;
  is_featured: boolean;
  info: CompetitionInfo;
}

// Competition list response
export interface CompetitionListResponse {
  competitions: CompetitionResponse[];
  total: number;
  page: number;
  page_size: number;
}

// Competition create/update types
export interface CompetitionCreate {
  title: string;
  subtitle?: string | null;
  description: string;
  short_description?: string | null;
  hero_image: string;
  status?: CompetitionStatus;
  start_date: string;
  end_date: string;
  registration_start_date?: string | null;
  registration_end_date?: string | null;
  submission_deadline?: string | null;
  category: string;
  difficulty?: DifficultyLevel | null;
  is_online?: boolean;
  is_published?: boolean;
  is_featured?: boolean;
  info?: CompetitionInfo | null;
}

export interface CompetitionUpdate {
  title?: string | null;
  subtitle?: string | null;
  description?: string | null;
  short_description?: string | null;
  hero_image?: string | null;
  status?: CompetitionStatus | null;
  start_date?: string | null;
  end_date?: string | null;
  registration_start_date?: string | null;
  registration_end_date?: string | null;
  submission_deadline?: string | null;
  category?: string | null;
  difficulty?: DifficultyLevel | null;
  is_online?: boolean | null;
  is_published?: boolean | null;
  is_featured?: boolean | null;
  info?: CompetitionInfo | null;
}

// Simplified version for lists and cards (public API)
export interface CompetitionSummaryResponse {
  id: string;
  title: string;
  short_description?: string | null;
  hero_image: string;
  status: CompetitionStatus;
  start_date: string;
  end_date: string;
  category: string;
  difficulty?: DifficultyLevel | null;
  is_online: boolean;
  is_featured: boolean;
  info: {
    organizer?: CompetitionOrganizer | null;
    prizes: CompetitionPrize[];
    tags?: string[] | null;
    location?: string | null;
  };
}

// Public competition list response
export interface CompetitionPublicListResponse {
  competitions: CompetitionSummaryResponse[];
  total: number;
  page: number;
  page_size: number;
}

// ============================================================================
// ADMIN USER MANAGEMENT TYPES
// ============================================================================

// Admin user response type (includes additional fields for admin view)
export interface AdminUserResponse {
  id: string;
  date_created: number;
  date_updated: number;
  email?: string | null;
  google_id?: string | null;
  facebook_id?: string | null;
  info?: UserInfo | null;
  permission?: number | null;
  names_permission?: NamesPermission | null;
}

// Admin user list response
export interface AdminUserListResponse {
  users: AdminUserResponse[];
  total: number;
  page: number;
  page_size: number;
}

// Admin user statistics response
export interface AdminUserStatsResponse {
  total_users: number;
  users_with_email: number;
  users_with_google: number;
  users_with_facebook: number;
  admin_users: number;
  users_this_month: number;
  users_this_week: number;
}

// Admin update user password
export interface AdminUpdateUserPassword {
  new_password: string;
}

// Admin update user permission
export interface AdminUpdateUserPermission {
  permission: number;
}

// Admin bulk update permission
export interface AdminBulkUpdatePermission {
  user_ids: string[];
  permission: number;
}

// Admin generate token response
export interface AdminGenerateTokenResponse {
  user_id: string;
  token: string;
  expires_in: number;
}

// ============================================================================
// MIGRATION NOTES
// ============================================================================

// This file consolidates all API-related types for the FastAPI backend integration.
// All legacy types have been removed and replaced with the new API structure.
//
// Key changes:
// - UserProfile now uses UserInfo structure with all fields properly typed
// - UserExperience includes endDate field
// - UserInfo includes title, avatar, coverPhoto, region fields
// - All social, academic, hub, and cvFileUrl fields are properly structured
