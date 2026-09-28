import type {
  Automation,
  AutomationResponse,
  CreateAutomationInput,
  UpdateAutomationInput,
} from "@/types/automation";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

async function apiRequest<T>(
  endpoint: string,
  options?: RequestInit,
): Promise<T> {
  const response = await fetch(
    `${API_BASE_URL}${endpoint}`,
    {
      ...options,
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
        ...(options?.headers ?? {}),
      },
    },
  );

  if (!response.ok) {
    throw new Error(
      `Automations request failed: ${response.status}`,
    );
  }

  return response.json() as Promise<T>;
}

export async function getAutomations(): Promise<AutomationResponse> {
  return apiRequest<AutomationResponse>(
    "/api/automations",
  );
}

export async function getAutomation(
  automationId: string,
): Promise<Automation> {
  return apiRequest<Automation>(
    `/api/automations/${encodeURIComponent(automationId)}`,
  );
}

export async function createAutomation(
  data: CreateAutomationInput,
): Promise<Automation> {
  return apiRequest<Automation>("/api/automations", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function updateAutomation(
  automationId: string,
  data: UpdateAutomationInput,
): Promise<Automation> {
  return apiRequest<Automation>(
    `/api/automations/${encodeURIComponent(automationId)}`,
    {
      method: "PATCH",
      body: JSON.stringify(data),
    },
  );
}

export async function deleteAutomation(
  automationId: string,
): Promise<void> {
  await apiRequest<void>(
    `/api/automations/${encodeURIComponent(automationId)}`,
    {
      method: "DELETE",
    },
  );
}

export async function toggleAutomation(
  automationId: string,
  status: "active" | "paused",
): Promise<Automation> {
  return updateAutomation(automationId, {
    status,
  });
}