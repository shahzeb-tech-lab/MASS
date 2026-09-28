import type {
  RagQuery,
  RagResponse,
  RagStatus,
  UserMemory,
} from "@/types/rag";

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
      `API request failed: ${response.status}`,
    );
  }

  return response.json() as Promise<T>;
}

export async function getRagStatus(): Promise<RagStatus> {
  return apiRequest<RagStatus>("/api/rag/status");
}

export async function retrieveContext(
  query: RagQuery,
): Promise<RagResponse> {
  return apiRequest<RagResponse>("/api/rag/retrieve", {
    method: "POST",
    body: JSON.stringify(query),
  });
}

export async function getMemories(): Promise<UserMemory[]> {
  return apiRequest<UserMemory[]>("/api/rag/memories");
}

export async function deleteMemory(
  memoryId: string,
): Promise<void> {
  await apiRequest<void>(
    `/api/rag/memories/${encodeURIComponent(memoryId)}`,
    {
      method: "DELETE",
    },
  );
}