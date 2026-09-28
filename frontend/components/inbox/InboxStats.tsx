import type { InboxStats as InboxStatsData } from "@/types/inbox";
import styles from "./Inbox.module.css";

interface InboxStatsProps {
  stats: InboxStatsData;
  loading?: boolean;
}

export default function InboxStats({
  stats,
  loading = false,
}: InboxStatsProps) {
  const cards = [
    {
      label: "All mail",
      value: stats.total,
      icon: "✉",
    },
    {
      label: "Unread",
      value: stats.unread,
      icon: "●",
    },
    {
      label: "Priority",
      value: stats.priority,
      icon: "!",
    },
    {
      label: "AI action",
      value: stats.actionRequired,
      icon: "✦",
    },
  ];

  return (
    <section className={styles.statsGrid} aria-label="Inbox statistics">
      {cards.map((card) => (
        <article className={styles.statCard} key={card.label}>
          <span className={styles.statIcon} aria-hidden="true">
            {card.icon}
          </span>

          <div>
            <strong>
              {loading ? "…" : card.value}
            </strong>

            <span>{card.label}</span>
          </div>
        </article>
      ))}
    </section>
  );
}