"use client";

import type { Notification } from "@/types/notification";
import NotificationItem from "./NotificationItem";
import styles from "./Notifications.module.css";

interface NotificationListProps {
  notifications: Notification[];
  actionId: string | null;
  onRead: (id: string) => void;
}

export default function NotificationList({
  notifications,
  actionId,
  onRead,
}: NotificationListProps) {
  if (notifications.length === 0) {
    return (
      <div className={styles.emptyState}>
        <div className={styles.emptyIcon}>✓</div>

        <h3>No notifications</h3>

        <p>
          New workspace activity and AI updates will appear here.
        </p>
      </div>
    );
  }

  return (
    <div className={styles.notificationList}>
      {notifications.map((notification) => (
        <NotificationItem
          key={notification.id}
          notification={notification}
          actionLoading={actionId === notification.id}
          onRead={onRead}
        />
      ))}
    </div>
  );
}