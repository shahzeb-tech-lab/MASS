"use client";

import type { Task } from "@/types/task";
import styles from "./Tasks.module.css";

interface TaskCardProps {
  task: Task;
  updating: boolean;
  deleting: boolean;
  onToggle: () => void;
  onDelete: () => void;
}

export default function TaskCard({
  task,
  updating,
  deleting,
  onToggle,
  onDelete,
}: TaskCardProps) {
  const completed =
    task.status === "completed";

  return (
    <article
      className={`${styles.taskItem} ${
        completed ? styles.completed : ""
      }`}
    >
      <button
        type="button"
        className={styles.taskCheck}
        onClick={onToggle}
        disabled={updating || deleting}
        aria-label={
          completed
            ? "Reopen task"
            : "Complete task"
        }
        aria-pressed={completed}
      >
        {completed ? "✓" : ""}
      </button>

      <div className={styles.taskCopy}>
        <strong>{task.title}</strong>

        {task.description && (
          <span>{task.description}</span>
        )}

        <div className={styles.taskMeta}>
          <span>
            {task.dueDate
              ? new Date(
                  task.dueDate,
                ).toLocaleDateString()
              : "No due date"}
          </span>

          <span>
            {task.priority} priority
          </span>

          <span>
            {task.source}
          </span>
        </div>
      </div>

      <button
        type="button"
        className={styles.deleteButton}
        onClick={onDelete}
        disabled={updating || deleting}
        aria-label={`Delete ${task.title}`}
      >
        {deleting ? "..." : "×"}
      </button>
    </article>
  );
}