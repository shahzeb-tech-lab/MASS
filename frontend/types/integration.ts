export type IntegrationCategory =
  | "communication"
  | "planning"
  | "productivity"
  | "career"
  | "other";

export type IntegrationProvider =
  | "gmail"
  | "google_calendar"
  | "telegram"
  | "whatsapp_business"
  | "linkedin";

export type IntegrationConnectionStatus =
  | "connected"
  | "disconnected"
  | "available"
  | "coming_soon"
  | "error";

export interface Integration {
  id: string;
  provider: IntegrationProvider;
  name: string;
  description: string;
  category: IntegrationCategory;
  status: IntegrationConnectionStatus;
  connected: boolean;
  connectedAt?: string | null;
  accountLabel?: string | null;
  lastSyncedAt?: string | null;
}

export interface IntegrationsResponse {
  integrations: Integration[];
}

export interface IntegrationActionResponse {
  integration: Integration;
  authorizationUrl?: string | null;
  message?: string;
}