"use client";

import Link from "next/link";

import { useAiActions } from "@/hooks/useAiActions";

import RecentActivity, {
  type RecentActivityItem,
} from "./RecentActivity";

import styles from "./Dashboard.module.css";

export default function RecentAiActions() {
  const {
    actions,
    loading,
    error,
  } = useAiActions();

  const recentItems: RecentActivityItem[] =
    actions.slice(0, 5).map((action) => ({
      id: action.id,
      title: action.title,
      description: action.description,
      timestamp: formatTimestamp(
        action.completedAt ??
          action.startedAt ??
          action.createdAt,
      ),
      timestampValue:
        action.completedAt ??
        action.startedAt ??
        action.createdAt,
      type: mapActionType(action.type),
    }));

  return (
    <section
      className={styles.panel}
      aria-labelledby="recent-ai-actions-title"
    >
      <div className={styles.panelHeader}>
        <div>
          <span className={styles.sectionEyebrow}>
            AI ACTIVITY
          </span>

          <h2
            id="recent-ai-actions-title"
            className={styles.sectionTitle}
          >
            Recent AI actions
          </h2>
        </div>

        <Link
          href="/ai-actions"
          className={styles.panelAction}
        >
          View all
        </Link>
      </div>

      {loading ? (
        <div className={styles.activityEmpty}>
          <div
            className={styles.emptyIcon}
            aria-hidden="true"
          >
            ✦
          </div>

          <div className={styles.emptyContent}>
            <h3>Loading AI actions...</h3>

            <p>
              MASS is retrieving your recent AI
              activity.
            </p>
          </div>
        </div>
      ) : error ? (
        <div className={styles.activityEmpty}>
          <div
            className={styles.emptyIcon}
            aria-hidden="true"
          >
            ✦
          </div>

          <div className={styles.emptyContent}>
            <h3>AI activity unavailable</h3>

            <p>
              Connect the MASS backend to retrieve
              recent AI actions.
            </p>
          </div>
        </div>
      ) : (
        <RecentActivity items={recentItems} />
      )}
    </section>
  );
}

function mapActionType(
  type: string,
): RecentActivityItem["type"] {
  switch (type) {
    case "email":
      return "email";

    case "calendar":
      return "calendar";

    case "task":
      return "task";

    case "automation":
      return "automation";

    case "search":
    case "other":
    default:
      return "ai";
  }
}

function formatTimestamp(
  value?: string | null,
) {
  if (!value) {
    return undefined;
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
  }).format(date);
}