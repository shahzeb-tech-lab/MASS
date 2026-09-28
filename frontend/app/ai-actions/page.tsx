"use client";
import Link from "next/link";

import { useAiActions } from "@/hooks/useAiActions";

import styles from "@/components/ai-actions/AiActions.module.css";

export default function AiActionsPage() {
  const {
    actions,
    summary,
    loading,
    error,
    refresh,
  } = useAiActions();

  return (
    <section className={styles.page}>
      <header className={styles.header}>
        <div>
          <span className={styles.eyebrow}>
            AI ACTIVITY
          </span>

          <h1 className={styles.title}>
            AI Actions
          </h1>

          <p className={styles.description}>
            Review actions performed by MASS and track their
            execution status and activity details.
          </p>
        </div>

        <div className={styles.headerActions}>
          <button
            type="button"
            className={styles.refreshButton}
            onClick={() => void refresh()}
            disabled={loading}
          >
            {loading ? "Refreshing..." : "Refresh"}
          </button>

          <Link
            href="/assistant"
            className={styles.assistantButton}
          >
            <span aria-hidden="true">✦</span>
            Open AI Assistant
          </Link>
        </div>
      </header>

      {error && (
        <div className={styles.error} role="alert">
          Unable to load AI actions. Backend connection may not
          be available yet.
        </div>
      )}

      <section className={styles.statusGrid}>
        <article className={styles.statusCard}>
          <span className={styles.cardLabel}>
            TOTAL ACTIONS
          </span>

          <strong className={styles.cardValue}>
            {loading ? "—" : summary?.total ?? "—"}
          </strong>

          <span className={styles.cardDescription}>
            Recorded AI actions
          </span>
        </article>

        <article className={styles.statusCard}>
          <span className={styles.cardLabel}>
            COMPLETED
          </span>

          <strong className={styles.cardValue}>
            {loading ? "—" : summary?.completed ?? "—"}
          </strong>

          <span className={styles.cardDescription}>
            Successfully completed actions
          </span>
        </article>

        <article className={styles.statusCard}>
          <span className={styles.cardLabel}>
            PENDING
          </span>

          <strong className={styles.cardValue}>
            {loading ? "—" : summary?.pending ?? "—"}
          </strong>

          <span className={styles.cardDescription}>
            Actions awaiting execution
          </span>
        </article>
      </section>

      <section
        className={styles.panel}
        aria-labelledby="actions-title"
      >
        <div className={styles.panelHeader}>
          <div>
            <span className={styles.eyebrow}>
              ACTION HISTORY
            </span>

            <h2
              id="actions-title"
              className={styles.panelTitle}
            >
              Recent AI actions
            </h2>
          </div>
        </div>

        {actions.length === 0 ? (
          <div className={styles.emptyState}>
            <div
              className={styles.emptyIcon}
              aria-hidden="true"
            >
              ✦
            </div>

            <div>
              <h3>
                {loading
                  ? "Loading AI actions..."
                  : "No AI actions yet"}
              </h3>

              <p>
                {loading
                  ? "MASS is retrieving your action history."
                  : "Actions performed by MASS will appear here once the AI assistant starts executing connected workflows."}
              </p>
            </div>
          </div>
        ) : (
          <div className={styles.actionList}>
            {actions.map((action) => (
              <article
                key={action.id}
                className={styles.actionItem}
              >
                <div className={styles.actionIcon}>
                  ✦
                </div>

                <div className={styles.actionContent}>
                  <strong>{action.title}</strong>

                  {action.description && (
                    <p>{action.description}</p>
                  )}
                </div>

                <span
                  className={`${styles.actionStatus} ${
                    styles[`status-${action.status}`]
                  }`}
                >
                  {action.status}
                </span>
              </article>
            ))}
          </div>
        )}
      </section>
    </section>
  );
}