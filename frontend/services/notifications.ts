import type {
  Notification,
  NotificationsResponse,
} from "@/types/notification";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

async function parseResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    let message = `Request failed with status ${response.status}`;

    try {
      const data = await response.json();

      if (data?.message) {
        message = data.message;
      } else if (data?.detail) {
        message = data.detail;
      }
    } catch {
      // Keep default message.
    }

    throw new Error(message);
  }

  return response.json() as Promise<T>;
}

export async function getNotifications(
  limit = 50,
): Promise<NotificationsResponse> {
  const response = await fetch(
    `${API_BASE_URL}/api/notifications?limit=${limit}`,
    {
      method: "GET",
      credentials: "include",
      headers: {
        Accept: "application/json",
      },
      cache: "no-store",
    },
  );

  return parseResponse<NotificationsResponse>(response);
}

export async function markNotificationRead(
  notificationId: string,
): Promise<Notification> {
  const response = await fetch(
    `${API_BASE_URL}/api/notifications/${notificationId}/read`,
    {
      method: "PATCH",
      credentials: "include",
      headers: {
        Accept: "application/json",
      },
    },
  );

  return parseResponse<Notification>(response);
}

export async function markAllNotificationsRead(): Promise<void> {
  const response = await fetch(
    `${API_BASE_URL}/api/notifications/read-all`,
    {
      method: "PATCH",
      credentials: "include",
      headers: {
        Accept: "application/json",
      },
    },
  );

  await parseResponse<{ success: boolean }>(response);
}