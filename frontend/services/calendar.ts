import type {
  CalendarEvent,
  CalendarResponse,
  CreateCalendarEventInput,
  FreeSlotRequest,
  FreeSlotResponse,
} from "@/types/calendar";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ??
  "http://localhost:8000";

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
      `Calendar request failed: ${response.status}`,
    );
  }

  return response.json() as Promise<T>;
}

export async function getCalendarEvents(
  startDate?: string,
  endDate?: string,
): Promise<CalendarResponse> {
  const params = new URLSearchParams();

  if (startDate) {
    params.set("startDate", startDate);
  }

  if (endDate) {
    params.set("endDate", endDate);
  }

  const query = params.toString();

  return apiRequest<CalendarResponse>(
    `/api/calendar/events${query ? `?${query}` : ""}`,
  );
}

export async function getCalendarEvent(
  eventId: string,
): Promise<CalendarEvent> {
  return apiRequest<CalendarEvent>(
    `/api/calendar/events/${encodeURIComponent(eventId)}`,
  );
}

export async function findFreeSlots(
  request: FreeSlotRequest,
): Promise<FreeSlotResponse> {
  return apiRequest<FreeSlotResponse>(
    "/api/calendar/free-slots",
    {
      method: "POST",
      body: JSON.stringify(request),
    },
  );
}

export async function createCalendarEvent(
  data: CreateCalendarEventInput,
): Promise<CalendarEvent> {
  return apiRequest<CalendarEvent>(
    "/api/calendar/events",
    {
      method: "POST",
      body: JSON.stringify(data),
    },
  );
}

export async function deleteCalendarEvent(
  eventId: string,
): Promise<void> {
  await apiRequest<void>(
    `/api/calendar/events/${encodeURIComponent(eventId)}`,
    {
      method: "DELETE",
    },
  );
}