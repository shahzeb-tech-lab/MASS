"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import styles from "./Dashboard.module.css";

interface ScheduleEvent {
  id: string;
  title: string;
  start: string;
  end: string;
  location?: string | null;
  description?: string | null;
  allDay?: boolean;
}

interface TodayScheduleResponse {
  events: ScheduleEvent[];
}

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ??
  "http://localhost:8000";

export default function TodaySchedule() {
  const [events, setEvents] = useState<ScheduleEvent[]>(
    [],
  );

  const [loading, setLoading] = useState(true);

  const [error, setError] =
    useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadTodaySchedule() {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(
          `${API_BASE_URL}/api/calendar/events?date=today`,
          {
            method: "GET",
            credentials: "include",
            headers: {
              "Content-Type": "application/json",
            },
          },
        );

        if (!response.ok) {
          throw new Error(
            `Today's schedule request failed: ${response.status}`,
          );
        }

        const data =
          (await response.json()) as TodayScheduleResponse;

        if (!cancelled) {
          setEvents(data.events);
        }
      } catch (err) {
        if (!cancelled) {
          setEvents([]);

          setError(
            err instanceof Error
              ? err.message
              : "Unable to load today's schedule.",
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void loadTodaySchedule();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section
      className={styles.panel}
      aria-labelledby="today-schedule-title"
    >
      <div className={styles.panelHeader}>
        <div>
          <span className={styles.sectionEyebrow}>
            CALENDAR
          </span>

          <h2
            id="today-schedule-title"
            className={styles.sectionTitle}
          >
            Today&apos;s schedule
          </h2>
        </div>

        <Link
          href="/dashboard/calendar"
          className={styles.panelAction}
        >
          View calendar
        </Link>
      </div>

      {loading ? (
        <div className={styles.emptyState}>
          <div
            className={styles.emptyIcon}
            aria-hidden="true"
          >
            ◷
          </div>

          <div className={styles.emptyContent}>
            <h3>Loading schedule...</h3>

            <p>
              MASS is retrieving today&apos;s calendar
              events.
            </p>
          </div>
        </div>
      ) : error ? (
        <div className={styles.emptyState}>
          <div
            className={styles.emptyIcon}
            aria-hidden="true"
          >
            ◷
          </div>

          <div className={styles.emptyContent}>
            <h3>Calendar unavailable</h3>

            <p>
              Connect your calendar and the MASS backend
              to retrieve today&apos;s schedule.
            </p>
          </div>
        </div>
      ) : events.length === 0 ? (
        <div className={styles.emptyState}>
          <div
            className={styles.emptyIcon}
            aria-hidden="true"
          >
            ◷
          </div>

          <div className={styles.emptyContent}>
            <h3>No events today</h3>

            <p>
              No calendar events are available for
              today.
            </p>
          </div>
        </div>
      ) : (
        <div className={styles.scheduleList}>
          {events.map((event) => (
            <article
              key={event.id}
              className={styles.scheduleItem}
            >
              <div className={styles.scheduleTime}>
                <strong>
                  {event.allDay
                    ? "All day"
                    : formatTime(event.start)}
                </strong>

                {!event.allDay && (
                  <span>
                    {formatTime(event.end)}
                  </span>
                )}
              </div>

              <div className={styles.scheduleContent}>
                <strong>{event.title}</strong>

                {event.location && (
                  <span>{event.location}</span>
                )}

                {event.description && (
                  <p>{event.description}</p>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

function formatTime(value: string) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat("en-IN", {
    hour: "numeric",
    minute: "2-digit",
  }).format(date);
}