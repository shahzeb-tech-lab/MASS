import type { RagStatus as RagStatusType } from "@/types/rag";
import styles from "./RagMemory.module.css";

interface RagStatusProps {
  status?: RagStatusType | null;
}

export default function RagStatus({
  status = null,
}: RagStatusProps) {
  const isReady =
    status?.enabled === true &&
    status?.connected === true;

  return (
    <section
      className={styles.statusCard}
      aria-labelledby="rag-status-title"
    >
      <div className={styles.statusHeader}>
        <div>
          <span className={styles.eyebrow}>
            AI CONTEXT
          </span>

          <h2
            id="rag-status-title"
            className={styles.title}
          >
            RAG retrieval
          </h2>
        </div>

        <span
          className={`${styles.statusBadge} ${
            isReady
              ? styles.statusReady
              : styles.statusUnavailable
          }`}
        >
          <span className={styles.statusDot} />
          {isReady ? "Ready" : "Not connected"}
        </span>
      </div>

      <p className={styles.statusDescription}>
        MASS retrieves relevant user context and memory to
        provide contextual AI responses.
      </p>

      {status?.lastRetrievalAt && (
        <div className={styles.statusMeta}>
          Last retrieval: {status.lastRetrievalAt}
        </div>
      )}
    </section>
  );
}