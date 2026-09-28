export type AutomationStatus = "active" | "paused" | "draft";

export type AutomationTrigger =
  | "email_received"
  | "calendar_event"
  | "task_created"
  | "schedule"
  | "manual";

export type AutomationAction =
  | "create_task"
  | "send_email"
  | "create_calendar_event"
  | "update_task"
  | "run_ai"
  | "notify";

export interface AutomationCondition {
  id: string;
  field: string;
  operator: string;
  value: string;
}

export interface AutomationStep {
  id: string;
  type: "trigger" | "condition" | "context" | "action";
  label: string;
  value?: string;
}

export interface Automation {
  id: string;
  userId: string;
  name: string;
  description?: string | null;
  status: AutomationStatus;

  trigger: AutomationTrigger;

  conditions: AutomationCondition[];

  actions: AutomationAction[];

  steps: AutomationStep[];

  useRagContext: boolean;

  createdAt: string;
  updatedAt: string;
  lastExecutedAt?: string | null;
}

export interface AutomationSummary {
  total: number;
  active: number;
  paused: number;
  drafts: number;
}

export interface AutomationResponse {
  automations: Automation[];
  summary: AutomationSummary;
}

export interface CreateAutomationInput {
  name: string;
  description?: string;
  trigger: AutomationTrigger;
  conditions: AutomationCondition[];
  actions: AutomationAction[];
  useRagContext: boolean;
  status?: AutomationStatus;
}

export interface UpdateAutomationInput
  extends Partial<CreateAutomationInput> {
  status?: AutomationStatus;
}