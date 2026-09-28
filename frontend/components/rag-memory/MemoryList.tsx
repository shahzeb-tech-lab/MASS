import type { UserMemory } from "@/types/rag";
import styles from "./RagMemory.module.css";

interface MemoryListProps {
  memories: UserMemory[];
}

export default function MemoryList({
  memories,
}: MemoryListProps) {
  if (memories.length === 0) {
    return (
      <div className={styles.emptyState}>
        <div className={styles.emptyIcon}>◈</div>

        <div>
          <h3>No memories available</h3>

          <p>
            User memories will appear here when MASS stores
            relevant contextual information.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.memoryList}>
      {memories.map((memory) => (
        <article
          key={memory.id}
          className={styles.memoryItem}
        >
          <div className={styles.memoryContent}>
            <p>{memory.content}</p>

            <div className={styles.memoryMeta}>
              {memory.category && (
                <span>{memory.category}</span>
              )}

              {memory.source && (
                <span>{memory.source}</span>
              )}

              <time>
                {memory.updatedAt}
              </time>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}