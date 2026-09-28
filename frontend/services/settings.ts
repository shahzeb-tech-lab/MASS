import type {
  SettingsResponse,
  UserSettings,
} from "@/types/settings";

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

export async function getSettings(): Promise<UserSettings> {
  const response = await fetch(`${API_BASE_URL}/api/settings`, {
    method: "GET",
    credentials: "include",
    headers: {
      Accept: "application/json",
    },
    cache: "no-store",
  });

  const data = await parseResponse<SettingsResponse>(response);

  return data.settings;
}

export async function updateSettings(
  settings: Partial<UserSettings>,
): Promise<UserSettings> {
  const response = await fetch(`${API_BASE_URL}/api/settings`, {
    method: "PATCH",
    credentials: "include",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify(settings),
  });

  const data = await parseResponse<SettingsResponse>(response);

  return data.settings;
}