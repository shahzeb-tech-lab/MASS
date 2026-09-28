"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import styles from "./Dashboard.module.css";

interface PendingTask {
  id: string;
  title: string;
  description?: string | null;
  priority?: "low" | "medium" | "high" | "urgent" | null;
  dueDate?: string | null;
  source?: "user" | "ai" | "automation" | null;
  status: "pending" | "in_progress";
}

interface PendingTasksResponse {
  tasks: PendingTask[];
}

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ??
  "http://localhost:8000";

export default function PendingTasks() {
  const [tasks, setTasks] = useState<PendingTask[]>(
    [],
  );

  const [loading, setLoading] = useState(true);

  const [error, setError] =
    useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadPendingTasks() {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(
          `${API_BASE_URL}/api/tasks?status=pending&limit=5`,
          {
            method: "GET",
            credentials: "include",
            headers: {
              "Content-Type": "application/json",
            },
          },
        );

        if (!response.ok) {
          throw new Error(
            `Pending tasks request failed: ${response.status}`,
          );
        }

        const data =
          (await response.json()) as PendingTasksResponse;

        if (!cancelled) {
          setTasks(data.tasks);
        }
      } catch (err) {
        if (!cancelled) {
          setTasks([]);

          setError(
            err instanceof Error
              ? err.message
              : "Unable to load pending tasks.",
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void loadPendingTasks();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section
      className={styles.panel}
      aria-labelledby="pending-tasks-title"
    >
      <div className={styles.panelHeader}>
        <div>
          <span className={styles.sectionEyebrow}>
            TASKS
          </span>

          <h2
            id="pending-tasks-title"
            className={styles.sectionTitle}
          >
            Pending tasks
          </h2>
        </div>

        <Link
          href="/tasks"
          className={styles.panelAction}
        >
          View tasks
        </Link>
      </div>

      {loading ? (
        <div className={styles.emptyState}>
          <div
            className={styles.emptyIcon}
            aria-hidden="true"
          >
            ✓
          </div>

          <div className={styles.emptyContent}>
            <h3>Loading tasks...</h3>

            <p>
              MASS is retrieving your pending work.
            </p>
          </div>
        </div>
      ) : error ? (
        <div className={styles.emptyState}>
          <div
            className={styles.emptyIcon}
            aria-hidden="true"
          >
            ✓
          </div>

          <div className={styles.emptyContent}>
            <h3>Tasks unavailable</h3>

            <p>
              Connect the MASS backend to load your
              pending tasks.
            </p>
          </div>
        </div>
      ) : tasks.length === 0 ? (
        <div className={styles.emptyState}>
          <div
            className={styles.emptyIcon}
            aria-hidden="true"
          >
            ✓
          </div>

          <div className={styles.emptyContent}>
            <h3>No pending tasks</h3>

            <p>
              Your active tasks and AI-generated
              follow-ups will appear here when
              available.
            </p>
          </div>
        </div>
      ) : (
        <div className={styles.dashboardTaskList}>
          {tasks.map((task) => (
            <article
              key={task.id}
              className={styles.dashboardTaskItem}
            >
              <div className={styles.taskCheckbox}>
                <span aria-hidden="true" />
              </div>

              <div
                className={
                  styles.dashboardTaskContent
                }
              >
                <div
                  className={
                    styles.dashboardTaskTitle
                  }
                >
                  <h3>{task.title}</h3>

                  {task.priority && (
                    <span
                      className={`${styles.taskPriority} ${
                        styles[
                          `taskPriority${capitalize(
                            task.priority,
                          )}`
                        ]
                      }`}
                    >
                      {task.priority}
                    </span>
                  )}
                </div>

                {task.description && (
                  <p>{task.description}</p>
                )}

                <div
                  className={
                    styles.dashboardTaskMeta
                  }
                >
                  {task.dueDate && (
                    <span>
                      Due{" "}
                      {formatTaskDate(task.dueDate)}
                    </span>
                  )}

                  {task.source === "ai" && (
                    <span>AI generated</span>
                  )}

                  {task.source === "automation" && (
                    <span>Automation</span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

function capitalize(value: string) {
  return (
    value.charAt(0).toUpperCase() +
    value.slice(1)
  );
}

function formatTaskDate(value: string) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
  }).format(date);
}