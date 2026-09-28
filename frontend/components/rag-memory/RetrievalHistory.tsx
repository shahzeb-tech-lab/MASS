import type { RetrievedContext } from "@/types/rag";
import styles from "./RagMemory.module.css";

interface RetrievalHistoryProps {
  contexts: RetrievedContext[];
}

export default function RetrievalHistory({
  contexts,
}: RetrievalHistoryProps) {
  if (contexts.length === 0) {
    return (
      <div className={styles.emptyState}>
        <div className={styles.emptyIcon}>⌕</div>

        <div>
          <h3>No retrieval history</h3>

          <p>
            Retrieved context will appear here after MASS
            performs RAG searches.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.retrievalList}>
      {contexts.map((context) => (
        <article
          key={context.id}
          className={styles.retrievalItem}
        >
          <div>
            <span className={styles.retrievalSource}>
              {context.source.title}
            </span>

            <p>{context.content}</p>
          </div>

          <span className={styles.relevance}>
            {Math.round(context.relevanceScore * 100)}%
          </span>
        </article>
      ))}
    </div>
  );
}