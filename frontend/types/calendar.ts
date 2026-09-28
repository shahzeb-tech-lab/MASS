export type CalendarEventStatus =
  | "confirmed"
  | "tentative"
  | "cancelled";

export type CalendarEventType =
  | "meeting"
  | "focus"
  | "personal"
  | "reminder"
  | "other";

export interface CalendarAttendee {
  id?: string;
  name?: string;
  email: string;
  responseStatus?:
    | "accepted"
    | "declined"
    | "tentative"
    | "needsAction";
}

export interface CalendarEvent {
  id: string;
  userId: string;

  title: string;
  description?: string | null;

  startAt: string;
  endAt: string;

  timezone?: string | null;

  location?: string | null;

  type: CalendarEventType;
  status: CalendarEventStatus;

  attendees: CalendarAttendee[];

  calendarId?: string | null;

  source?: "google" | "internal";

  createdAt: string;
  updatedAt: string;
}

export interface CalendarSummary {
  totalEvents: number;
  meetings: number;
  focusBlocks: number;
  upcomingEvents: number;
}

export interface CalendarResponse {
  events: CalendarEvent[];
  summary: CalendarSummary;
  timezone?: string | null;
}

export interface FreeSlotRequest {
  startDate: string;
  endDate: string;
  durationMinutes: number;
  workingHoursOnly?: boolean;
  includeRagContext?: boolean;
}

export interface FreeSlot {
  startAt: string;
  endAt: string;
  durationMinutes: number;

  reason?: string;

  context?: {
    sourceId: string;
    sourceType: string;
    title: string;
    relevanceScore?: number;
  }[];
}

export interface FreeSlotResponse {
  slots: FreeSlot[];
}

export interface CreateCalendarEventInput {
  title: string;
  description?: string;
  startAt: string;
  endAt: string;
  timezone?: string;
  location?: string;
  attendees?: string[];
  type?: CalendarEventType;
}