"use client";

import type { Task } from "@/types/task";
import TaskCard from "./TaskCard";
import styles from "./Tasks.module.css";

interface TaskListProps {
  tasks: Task[];
  loading: boolean;
  updatingId: string | null;
  deletingId: string | null;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function TaskList({
  tasks,
  loading,
  updatingId,
  deletingId,
  onToggle,
  onDelete,
}: TaskListProps) {
  if (loading) {
    return (
      <div className={styles.emptyState}>
        <span className={styles.emptyIcon}>
          ···
        </span>

        <div>
          <h3>Loading tasks</h3>
          <p>
            Loading your MASS task workspace.
          </p>
        </div>
      </div>
    );
  }

  if (tasks.length === 0) {
    return (
      <div className={styles.emptyState}>
        <span className={styles.emptyIcon}>
          ✓
        </span>

        <div>
          <h3>No tasks yet</h3>
          <p>
            Create a task to start building your
            workspace queue.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.taskList}>
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          updating={updatingId === task.id}
          deleting={deletingId === task.id}
          onToggle={() => onToggle(task.id)}
          onDelete={() => onDelete(task.id)}
        />
      ))}
    </div>
  );
}