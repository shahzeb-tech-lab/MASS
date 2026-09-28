"use client";

import {
  useCallback,
  useEffect,
  useState,
} from "react";

import {
  createCalendarEvent,
  deleteCalendarEvent,
  findFreeSlots,
  getCalendarEvents,
} from "@/services/calendar";

import type {
  CalendarEvent,
  CalendarResponse,
  CreateCalendarEventInput,
  FreeSlot,
  FreeSlotRequest,
} from "@/types/calendar";

interface UseCalendarResult {
  events: CalendarEvent[];

  summary: CalendarResponse["summary"] | null;

  timezone: string | null;

  slots: FreeSlot[];

  loading: boolean;
  slotsLoading: boolean;
  saving: boolean;

  error: string | null;
  slotsError: string | null;

  refresh: (
    startDate?: string,
    endDate?: string,
  ) => Promise<void>;

  findSlots: (
    request: FreeSlotRequest,
  ) => Promise<FreeSlot[]>;

  createEvent: (
    data: CreateCalendarEventInput,
  ) => Promise<CalendarEvent | null>;

  removeEvent: (
    eventId: string,
  ) => Promise<void>;
}

export function useCalendar(): UseCalendarResult {
  const [events, setEvents] = useState<
    CalendarEvent[]
  >([]);

  const [summary, setSummary] = useState<
    CalendarResponse["summary"] | null
  >(null);

  const [timezone, setTimezone] =
    useState<string | null>(null);

  const [slots, setSlots] = useState<FreeSlot[]>(
    [],
  );

  const [loading, setLoading] = useState(true);
  const [slotsLoading, setSlotsLoading] =
    useState(false);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState<string | null>(
    null,
  );

  const [slotsError, setSlotsError] =
    useState<string | null>(null);

  const refresh = useCallback(
    async (
      startDate?: string,
      endDate?: string,
    ) => {
      setLoading(true);
      setError(null);

      try {
        const result =
          await getCalendarEvents(
            startDate,
            endDate,
          );

        setEvents(result.events);
        setSummary(result.summary);
        setTimezone(
          result.timezone ?? null,
        );
      } catch (err) {
        setEvents([]);
        setSummary(null);

        setError(
          err instanceof Error
            ? err.message
            : "Unable to load calendar.",
        );
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const findSlots = useCallback(
    async (request: FreeSlotRequest) => {
      setSlotsLoading(true);
      setSlotsError(null);

      try {
        const result =
          await findFreeSlots(request);

        setSlots(result.slots);

        return result.slots;
      } catch (err) {
        setSlots([]);

        setSlotsError(
          err instanceof Error
            ? err.message
            : "Unable to find free slots.",
        );

        return [];
      } finally {
        setSlotsLoading(false);
      }
    },
    [],
  );

  const createEvent = useCallback(
    async (
      data: CreateCalendarEventInput,
    ) => {
      setSaving(true);
      setError(null);

      try {
        const event =
          await createCalendarEvent(data);

        setEvents((current) => [
          ...current,
          event,
        ]);

        return event;
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Unable to create calendar event.",
        );

        return null;
      } finally {
        setSaving(false);
      }
    },
    [],
  );

  const removeEvent = useCallback(
    async (eventId: string) => {
      setSaving(true);
      setError(null);

      try {
        await deleteCalendarEvent(eventId);

        setEvents((current) =>
          current.filter(
            (event) =>
              event.id !== eventId,
          ),
        );
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Unable to delete calendar event.",
        );
      } finally {
        setSaving(false);
      }
    },
    [],
  );

  return {
    events,
    summary,
    timezone,
    slots,

    loading,
    slotsLoading,
    saving,

    error,
    slotsError,

    refresh,
    findSlots,
    createEvent,
    removeEvent,
  };
}