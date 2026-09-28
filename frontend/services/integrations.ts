import type {
  Integration,
  IntegrationActionResponse,
  IntegrationsResponse,
} from "@/types/integration";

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
      // Keep the default error message.
    }

    throw new Error(message);
  }

  return response.json() as Promise<T>;
}

export async function getIntegrations(): Promise<Integration[]> {
  const response = await fetch(`${API_BASE_URL}/api/integrations`, {
    method: "GET",
    credentials: "include",
    headers: {
      Accept: "application/json",
    },
    cache: "no-store",
  });

  const data = await parseResponse<IntegrationsResponse>(response);

  return data.integrations ?? [];
}

export async function connectIntegration(
  integrationId: string,
): Promise<IntegrationActionResponse> {
  const response = await fetch(
    `${API_BASE_URL}/api/integrations/${integrationId}/connect`,
    {
      method: "POST",
      credentials: "include",
      headers: {
        Accept: "application/json",
      },
    },
  );

  return parseResponse<IntegrationActionResponse>(response);
}

export async function disconnectIntegration(
  integrationId: string,
): Promise<Integration> {
  const response = await fetch(
    `${API_BASE_URL}/api/integrations/${integrationId}/disconnect`,
    {
      method: "POST",
      credentials: "include",
      headers: {
        Accept: "application/json",
      },
    },
  );

  const data = await parseResponse<IntegrationActionResponse>(response);

  return data.integration;
}