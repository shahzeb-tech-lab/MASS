import type { RagSourceType } from "@/types/rag";
import styles from "./RagMemory.module.css";

const sourceLabels: Record<RagSourceType, string> = {
  memory: "User Memory",
  email: "Email",
  calendar: "Calendar",
  task: "Tasks",
  automation: "Automations",
  conversation: "Conversations",
};

const sourceTypes: RagSourceType[] = [
  "memory",
  "email",
  "calendar",
  "task",
  "automation",
  "conversation",
];

export default function ContextSources() {
  return (
    <section
      className={styles.panel}
      aria-labelledby="context-sources-title"
    >
      <div className={styles.panelHeader}>
        <div>
          <span className={styles.eyebrow}>
            CONTEXT SOURCES
          </span>

          <h2
            id="context-sources-title"
            className={styles.title}
          >
            Available sources
          </h2>
        </div>
      </div>

      <div className={styles.sourceList}>
        {sourceTypes.map((source) => (
          <div
            key={source}
            className={styles.sourceItem}
          >
            <span className={styles.sourceIcon}>
              ◈
            </span>

            <span className={styles.sourceName}>
              {sourceLabels[source]}
            </span>

            <span className={styles.sourceStatus}>
              —
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}