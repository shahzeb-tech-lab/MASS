"use client";

import styles from "./Notifications.module.css";

interface NotificationHeaderProps {
  unreadCount: number;
  refreshing: boolean;
  onRefresh: () => void;
  onMarkAllRead: () => void;
}

export default function NotificationHeader({
  unreadCount,
  refreshing,
  onRefresh,
  onMarkAllRead,
}: NotificationHeaderProps) {
  return (
    <section className={styles.pageHeading}>
      <div className={styles.headingContent}>
        <span className={styles.eyebrow}>NOTIFICATION CENTER</span>

        <h1>Stay ahead, without the noise.</h1>

        <p>
          Approvals, AI activity and important changes from your
          workspace.
        </p>
      </div>

      <div className={styles.headingActions}>
        <button
          type="button"
          className={styles.secondaryButton}
          onClick={onRefresh}
          disabled={refreshing}
        >
          {refreshing ? "Refreshing..." : "Refresh"}
        </button>

        <button
          type="button"
          className={styles.primaryButton}
          onClick={onMarkAllRead}
          disabled={unreadCount === 0}
        >
          Mark all read
        </button>
      </div>
    </section>
  );
}