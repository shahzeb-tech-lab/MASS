export type TaskPriority =
  | "low"
  | "medium"
  | "high"
  | "urgent";

export type TaskSource =
  | "user"
  | "ai"
  | "automation";

export type TaskStatus =
  | "pending"
  | "in_progress"
  | "completed";

export interface Task {
  id: string;
  userId: string;
  title: string;
  description?: string | null;
  priority: TaskPriority;
  dueDate?: string | null;
  source: TaskSource;
  status: TaskStatus;
  createdAt: string;
  updatedAt: string;
}

export interface TasksResponse {
  tasks: Task[];
  total?: number;
  openCount?: number;
  completedCount?: number;
}

export interface CreateTaskInput {
  title: string;
  description?: string;
  priority?: TaskPriority;
  dueDate?: string | null;
}

export interface UpdateTaskInput {
  title?: string;
  description?: string;
  priority?: TaskPriority;
  dueDate?: string | null;
  status?: TaskStatus;
}