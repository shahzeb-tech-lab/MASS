export type AiActionStatus =
  | "pending"
  | "running"
  | "completed"
  | "failed"
  | "cancelled";

export type AiActionType =
  | "email"
  | "calendar"
  | "task"
  | "automation"
  | "search"
  | "other";

export interface AiAction {
  id: string;
  userId: string;

  type: AiActionType;
  title: string;
  description?: string;

  status: AiActionStatus;

  createdAt: string;
  startedAt?: string | null;
  completedAt?: string | null;

  error?: string | null;

  metadata?: Record<string, unknown>;
}

export interface AiActionSummary {
  total: number;
  completed: number;
  pending: number;
  failed: number;
}

export interface AiActionResponse {
  actions: AiAction[];
  summary: AiActionSummary;
}