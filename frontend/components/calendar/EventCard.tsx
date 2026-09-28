import type { CalendarEvent } from "@/types/calendar";

import styles from "./Calendar.module.css";

interface EventCardProps {
  event: CalendarEvent;
  timezone?: string | null;
}

function formatTime(
  value: string,
  timezone?: string | null,
) {
  return new Intl.DateTimeFormat(
    "en-IN",
    {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
      timeZone:
        timezone || undefined,
    },
  ).format(new Date(value));
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat(
    "en-IN",
    {
      weekday: "short",
      day: "numeric",
      month: "short",
    },
  ).format(new Date(value));
}

export default function EventCard({
  event,
  timezone,
}: EventCardProps) {
  return (
    <article className={styles.eventCard}>
      <div className={styles.eventTime}>
        <strong>
          {formatTime(
            event.startAt,
            timezone,
          )}
        </strong>

        <span>
          {formatDate(event.startAt)}
        </span>
      </div>

      <div className={styles.eventBody}>
        <div className={styles.eventTitleRow}>
          <h3>{event.title}</h3>

          <span
            className={`${styles.eventStatus} ${
              styles[
                `eventStatus-${event.status}`
              ]
            }`}
          >
            {event.status}
          </span>
        </div>

        {event.description && (
          <p>{event.description}</p>
        )}

        <div className={styles.eventMeta}>
          <span>
            {event.type}
          </span>

          <span>
            {formatTime(
              event.startAt,
              timezone,
            )}{" "}
            –{" "}
            {formatTime(
              event.endAt,
              timezone,
            )}
          </span>

          {event.location && (
            <span>
              {event.location}
            </span>
          )}

          {event.attendees.length > 0 && (
            <span>
              {event.attendees.length} attendee
              {event.attendees.length > 1
                ? "s"
                : ""}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}