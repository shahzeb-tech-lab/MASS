"use client";

import EventCard from "./EventCard";

import type { CalendarEvent } from "@/types/calendar";

import styles from "./Calendar.module.css";

interface CalendarViewProps {
  events: CalendarEvent[];
  timezone?: string | null;
  loading?: boolean;
}

export default function CalendarView({
  events,
  timezone,
  loading = false,
}: CalendarViewProps) {
  if (loading) {
    return (
      <div className={styles.emptyState}>
        <div className={styles.loadingMark}>
          ◷
        </div>

        <h3>Loading calendar...</h3>

        <p>
          MASS is retrieving your calendar
          events.
        </p>
      </div>
    );
  }

  if (events.length === 0) {
    return (
      <div className={styles.emptyState}>
        <div className={styles.emptyIcon}>
          ◷
        </div>

        <h3>No calendar events</h3>

        <p>
          Events from your connected calendar
          will appear here.
        </p>
      </div>
    );
  }

  return (
    <div className={styles.eventList}>
      {events.map((event) => (
        <EventCard
          key={event.id}
          event={event}
          timezone={timezone}
        />
      ))}
    </div>
  );
}