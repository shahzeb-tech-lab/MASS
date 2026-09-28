import type { FreeSlot } from "@/types/calendar";

import styles from "./Calendar.module.css";

interface MeetingCardProps {
  slot: FreeSlot;
  onSelect?: () => void;
}

function formatSlot(value: string) {
  return new Intl.DateTimeFormat(
    "en-IN",
    {
      weekday: "short",
      day: "numeric",
      month: "short",
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    },
  ).format(new Date(value));
}

export default function MeetingCard({
  slot,
  onSelect,
}: MeetingCardProps) {
  return (
    <article className={styles.slotCard}>
      <div className={styles.slotIcon}>
        ◷
      </div>

      <div className={styles.slotContent}>
        <strong>
          {formatSlot(slot.startAt)}
        </strong>

        <span>
          Ends at{" "}
          {formatSlot(slot.endAt)}
        </span>

        {slot.reason && (
          <small>{slot.reason}</small>
        )}

        {slot.context &&
          slot.context.length > 0 && (
            <span className={styles.contextBadge}>
              RAG context used
            </span>
          )}
      </div>

      {onSelect && (
        <button
          type="button"
          className={styles.selectButton}
          onClick={onSelect}
        >
          Select
        </button>
      )}
    </article>
  );
}