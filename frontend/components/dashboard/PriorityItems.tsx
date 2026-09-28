import styles from "./Dashboard.module.css";

export interface PriorityItemData {
  id: string;
  sender: string;
  subject: string;
  preview?: string;
  timestamp?: string;
  timestampValue?: string;
  priority?: "high" | "medium" | "normal";
}

interface PriorityItemProps {
  item: PriorityItemData;
}

export default function PriorityItem({
  item,
}: PriorityItemProps) {
  const priorityClass = item.priority
    ? styles[`priority-${item.priority}`]
    : undefined;

  return (
    <article className={styles.priorityItem}>
      <span
        className={styles.priorityIndicator}
        aria-hidden="true"
      />

      <div className={styles.priorityContent}>
        <div className={styles.priorityTop}>
          <strong>{item.sender}</strong>

          {item.timestamp && (
            <time
              dateTime={item.timestampValue}
            >
              {item.timestamp}
            </time>
          )}
        </div>

        <h3>{item.subject}</h3>

        {item.preview && (
          <p>{item.preview}</p>
        )}
      </div>

      {item.priority && (
        <span
          className={`${styles.priorityBadge} ${priorityClass ?? ""}`}
        >
          {item.priority}
        </span>
      )}
    </article>
  );
}