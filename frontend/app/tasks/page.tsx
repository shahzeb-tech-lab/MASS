"use client";

import PageContainer from "@/components/layout/PageContainer";
import TaskForm from "@/components/tasks/TaskForm";
import TaskList from "@/components/tasks/TaskList";

import { useTasks } from "@/hooks/useTasks";

import styles from "@/components/tasks/Tasks.module.css";

export default function TasksPage() {
  const {
    tasks,
    loading,
    error,
    creating,
    updatingId,
    deletingId,
    create,
    toggleTask,
    remove,
    refresh,
  } = useTasks();

  const openTasks = tasks.filter(
    (task) => task.status !== "completed",
  );

  return (
    <PageContainer>
      <main className={styles.page}>
        {/* PAGE HEADER */}
        <section className={styles.pageHeader}>
          <div>
            <span className={styles.eyebrow}>
              TASK AGENT
            </span>

            <h1 className={styles.pageTitle}>
              Turn intent into momentum.
            </h1>

            <p className={styles.pageDescription}>
              Capture work, keep priorities visible and let MASS
              suggest the next step.
            </p>
          </div>

          <span className={styles.statusBadge}>
            {loading ? "LOADING" : `${openTasks.length} OPEN`}
          </span>
        </section>

        {/* ERROR */}
        {error && (
          <div className={styles.errorState} role="alert">
            <span>{error}</span>

            <button
              type="button"
              onClick={() => void refresh()}
            >
              Retry
            </button>
          </div>
        )}

        {/* MAIN TASK AREA */}
        <section className={styles.taskGrid}>
          {/* TASK QUEUE */}
          <article className={styles.card}>
            <div className={styles.cardHeader}>
              <div>
                <span className={styles.eyebrow}>
                  TASK QUEUE
                </span>

                <h2>Today and upcoming</h2>
              </div>

              <span className={styles.countBadge}>
                {loading ? "—" : tasks.length}
              </span>
            </div>

            <TaskList
              tasks={tasks}
              loading={loading}
              updatingId={updatingId}
              deletingId={deletingId}
              onToggle={(id) => {
                const task = tasks.find(
                  (item) => item.id === id,
                );

                if (!task) return;

                void toggleTask(task);
              }}
              onDelete={(id) => {
                void remove(id);
              }}
            />
          </article>

          {/* QUICK CAPTURE */}
          <article className={styles.card}>
            <div className={styles.cardHeader}>
              <div>
                <span className={styles.eyebrow}>
                  QUICK CAPTURE
                </span>

                <h2>Add a task</h2>
              </div>
            </div>

            <TaskForm
              creating={creating}
              onCreate={create}
            />
          </article>
        </section>
      </main>
    </PageContainer>
  );
}