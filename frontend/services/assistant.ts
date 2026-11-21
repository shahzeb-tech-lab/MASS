import type { AssistantMessage } from "@/types/assistant";
import type { RetrievedContext } from "@/types/rag";

export interface AssistantChatRequest {
  messages: AssistantMessage[];
}

export interface AssistantChatResponse {
  message?: string;
  content?: string;
  response?: string;
  answer?: string;
  assistantMessage?: AssistantMessage;
  sources?: RetrievedContext[];
}

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ||
  "http://localhost:8000";

function getApiUrl(path: string): string {
  return `${API_BASE_URL}${path}`;
}

function extractAssistantContent(
  data: AssistantChatResponse,
): string {
  if (typeof data.message === "string") {
    return data.message;
  }

  if (typeof data.content === "string") {
    return data.content;
  }

  if (typeof data.response === "string") {
    return data.response;
  }

  if (typeof data.answer === "string") {
    return data.answer;
  }

  if (
    data.assistantMessage &&
    typeof data.assistantMessage.content === "string"
  ) {
    return data.assistantMessage.content;
  }

  return "";
}

export async function sendAssistantMessage(
  messages: AssistantMessage[],
): Promise<{ message: AssistantMessage; sources: RetrievedContext[] }> {
  const requestBody: AssistantChatRequest = {
    messages,
  };

  const response = await fetch(
    getApiUrl("/api/assistant/chat"),
    {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },

      credentials: "include",

      body: JSON.stringify(requestBody),
    },
  );

  let data: AssistantChatResponse | null = null;

  try {
    data = (await response.json()) as AssistantChatResponse;
  } catch {
    data = null;
  }

  if (!response.ok) {
    const errorMessage =
      data && typeof data.message === "string"
        ? data.message
        : `Assistant request failed with status ${response.status}`;

    throw new Error(errorMessage);
  }

  if (!data) {
    throw new Error(
      "MASS returned an empty response.",
    );
  }

  const content = extractAssistantContent(data).trim();

  if (!content) {
    throw new Error(
      "MASS returned a response without message content.",
    );
  }

  return {
    message: {
      id: data.assistantMessage?.id ?? crypto.randomUUID(),
      role: "assistant",
      content,
      createdAt: data.assistantMessage?.createdAt ?? new Date().toISOString(),
    },
    sources: data.sources ?? [],
  };
}
