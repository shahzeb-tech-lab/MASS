import styles from "./RagMemory.module.css";

interface MemoryOverviewProps {
  totalMemories?: number | null;
  lastUpdated?: string | null;
}

export default function MemoryOverview({
  totalMemories = null,
  lastUpdated = null,
}: MemoryOverviewProps) {
  return (
    <section className={styles.overviewGrid}>
      <article className={styles.overviewCard}>
        <span className={styles.cardLabel}>
          MEMORIES
        </span>

        <strong className={styles.cardValue}>
          {totalMemories ?? "—"}
        </strong>

        <span className={styles.cardDescription}>
          Stored user context
        </span>
      </article>

      <article className={styles.overviewCard}>
        <span className={styles.cardLabel}>
          LAST UPDATED
        </span>

        <strong className={styles.cardValue}>
          {lastUpdated ?? "—"}
        </strong>

        <span className={styles.cardDescription}>
          Latest memory update
        </span>
      </article>
    </section>
  );
}