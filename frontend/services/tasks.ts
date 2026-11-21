import type {
  CreateTaskInput,
  Task,
  TasksResponse,
  UpdateTaskInput,
} from "@/types/task";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

async function parseResponse<T>(
  response: Response,
): Promise<T> {
  if (!response.ok) {
    let message = `Request failed with status ${response.status}`;

    try {
      const data = await response.json();

      if (typeof data?.message === "string") {
        message = data.message;
      } else if (typeof data?.detail === "string") {
        message = data.detail;
      }
    } catch {
      // Keep default error message.
    }

    throw new Error(message);
  }

  return response.json() as Promise<T>;
}

export async function getTasks(params?: {
  status?: string;
  limit?: number;
}): Promise<TasksResponse> {
  const searchParams = new URLSearchParams();

  if (params?.status) {
    searchParams.set("status", params.status);
  }

  if (params?.limit) {
    searchParams.set(
      "limit",
      String(params.limit),
    );
  }

  const query = searchParams.toString();

  const response = await fetch(
    `${API_BASE_URL}/api/tasks${query ? `?${query}` : ""}`,
    {
      method: "GET",
      credentials: "include",
      headers: {
        Accept: "application/json",
      },
      cache: "no-store",
    },
  );

  return parseResponse<TasksResponse>(response);
}

export async function getTask(
  id: string,
): Promise<Task> {
  const response = await fetch(
    `${API_BASE_URL}/api/tasks/${encodeURIComponent(id)}`,
    {
      method: "GET",
      credentials: "include",
      headers: {
        Accept: "application/json",
      },
      cache: "no-store",
    },
  );

  return parseResponse<Task>(response);
}

export async function createTask(
  input: CreateTaskInput,
): Promise<Task> {
  const response = await fetch(
    `${API_BASE_URL}/api/tasks`,
    {
      method: "POST",
      credentials: "include",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(input),
    },
  );

  return parseResponse<Task>(response);
}

export async function updateTask(
  id: string,
  input: UpdateTaskInput,
): Promise<Task> {
  const response = await fetch(
    `${API_BASE_URL}/api/tasks/${encodeURIComponent(id)}`,
    {
      method: "PATCH",
      credentials: "include",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(input),
    },
  );

  return parseResponse<Task>(response);
}

export async function deleteTask(
  id: string,
): Promise<void> {
  const response = await fetch(
    `${API_BASE_URL}/api/tasks/${encodeURIComponent(id)}`,
    {
      method: "DELETE",
      credentials: "include",
    },
  );

  if (!response.ok) {
    let message = `Unable to delete task.`;

    try {
      const data = await response.json();

      if (typeof data?.message === "string") {
        message = data.message;
      }
    } catch {
      // Keep default message.
    }

    throw new Error(message);
  }
}
