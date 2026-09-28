import styles from "./Dashboard.module.css";

export interface RecentActivityItem {
  id: string;
  title: string;
  description?: string;
  timestamp?: string;
  timestampValue?: string;
  type?:
    | "ai"
    | "email"
    | "calendar"
    | "task"
    | "automation";
}

interface RecentActivityProps {
  items: RecentActivityItem[];
}

const activityIcons: Record<
  NonNullable<RecentActivityItem["type"]>,
  string
> = {
  ai: "✦",
  email: "✉",
  calendar: "◷",
  task: "✓",
  automation: "⚡",
};

export default function RecentActivity({
  items,
}: RecentActivityProps) {
  if (items.length === 0) {
    return (
      <div className={styles.activityEmpty}>
        <div
          className={styles.emptyIcon}
          aria-hidden="true"
        >
          ✦
        </div>

        <div className={styles.emptyContent}>
          <h3>No recent activity</h3>

          <p>
            Recent MASS activity will appear here when
            actions are performed.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.activityList}>
      {items.map((item) => {
        const icon = item.type
          ? activityIcons[item.type]
          : "•";

        return (
          <article
            key={item.id}
            className={styles.activityItem}
          >
            <div
              className={styles.activityIcon}
              aria-hidden="true"
            >
              {icon}
            </div>

            <div className={styles.activityContent}>
              <strong>{item.title}</strong>

              {item.description && (
                <p>{item.description}</p>
              )}
            </div>

            {item.timestamp && (
              <time
                className={styles.activityTime}
                dateTime={item.timestampValue}
              >
                {item.timestamp}
              </time>
            )}
          </article>
        );
      })}
    </div>
  );
}