"use client";

import PageContainer from "@/components/layout/PageContainer";
import NotificationHeader from "@/components/notifications/NotificationHeader";
import NotificationList from "@/components/notifications/NotificationList";
import { useNotifications } from "@/hooks/useNotifications";
import styles from "@/components/notifications/Notifications.module.css";

export default function NotificationsPage() {
  const {
    notifications,
    unreadCount,
    total,
    loading,
    refreshing,
    actionId,
    error,
    refresh,
    markRead,
    markAllRead,
  } = useNotifications();

  return (
    <PageContainer>
      <main>
        <NotificationHeader
          unreadCount={unreadCount}
          refreshing={refreshing}
          onRefresh={() => void refresh()}
          onMarkAllRead={() => void markAllRead()}
        />

        {error && (
          <div className={styles.errorState} role="alert">
            <span>{error}</span>

            <button
              type="button"
              className={styles.retryButton}
              onClick={() => void refresh()}
            >
              Retry
            </button>
          </div>
        )}

        <section className={styles.notificationSection}>
          <header className={styles.sectionHeader}>
            <div>
              <span className={styles.eyebrow}>RECENT UPDATES</span>

              <h2>
                {unreadCount} unread notifications
              </h2>
            </div>

            <span className={styles.countBadge}>
              {total}
            </span>
          </header>

          {loading ? (
            <div className={styles.loadingState}>
              <div className={styles.emptyIcon}>···</div>

              <h3>Loading notifications</h3>

              <p>
                Checking your latest workspace activity.
              </p>
            </div>
          ) : (
            <NotificationList
              notifications={notifications}
              actionId={actionId}
              onRead={(id) => void markRead(id)}
            />
          )}
        </section>
      </main>
    </PageContainer>
  );
}