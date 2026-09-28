import type {
  DraftReplyResponse,
  InboxResponse,
} from "@/types/inbox";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

async function request<T>(
  path: string,
  options?: RequestInit,
): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    credentials: "include",
    headers: {
      Accept: "application/json",
      ...(options?.body
        ? { "Content-Type": "application/json" }
        : {}),
      ...options?.headers,
    },
    ...options,
  });

  if (!response.ok) {
    throw new Error(
      `Inbox request failed with status ${response.status}`,
    );
  }

  return response.json() as Promise<T>;
}

export async function getInbox(
  limit = 20,
): Promise<InboxResponse> {
  return request<InboxResponse>(
    `/api/inbox?limit=${limit}`,
  );
}

export async function createReplyDraft(
  emailId: string,
): Promise<DraftReplyResponse> {
  return request<DraftReplyResponse>(
    `/api/inbox/${encodeURIComponent(emailId)}/draft`,
    {
      method: "POST",
      body: JSON.stringify({
        action: "draft_reply",
      }),
    },
  );
}