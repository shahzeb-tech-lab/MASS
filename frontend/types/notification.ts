export type NotificationType =
  | "info"
  | "success"
  | "warning"
  | "error"
  | "ai"
  | "approval"
  | "calendar"
  | "automation";

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  detail: string;
  createdAt: string;
  read: boolean;
  actionUrl?: string | null;
  metadata?: Record<string, unknown>;
}

export interface NotificationsResponse {
  notifications: Notification[];
  unreadCount: number;
  total: number;
}