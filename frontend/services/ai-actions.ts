import type {
  AiAction,
  AiActionResponse,
  AiActionStatus,
} from "@/types/ai-actions";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

async function apiRequest<T>(
  endpoint: string,
  options?: RequestInit,
): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...(options?.headers ?? {}),
    },
  });

  if (!response.ok) {
    throw new Error(
      `AI actions request failed: ${response.status}`,
    );
  }

  return response.json() as Promise<T>;
}

export async function getAiActions(
  status?: AiActionStatus,
): Promise<AiActionResponse> {
  const query = status
    ? `?status=${encodeURIComponent(status)}`
    : "";

  return apiRequest<AiActionResponse>(
    `/api/ai-actions${query}`,
  );
}

export async function getAiAction(
  actionId: string,
): Promise<AiAction> {
  return apiRequest<AiAction>(
    `/api/ai-actions/${encodeURIComponent(actionId)}`,
  );
}