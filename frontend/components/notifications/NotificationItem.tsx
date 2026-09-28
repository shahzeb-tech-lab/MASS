"use client";

import type { Notification } from "@/types/notification";
import styles from "./Notifications.module.css";

interface NotificationItemProps {
  notification: Notification;
  actionLoading: boolean;
  onRead: (id: string) => void;
}

function getNotificationLetter(type: Notification["type"]) {
  switch (type) {
    case "approval":
      return "A";

    case "calendar":
      return "C";

    case "automation":
      return "⚙";

    case "ai":
      return "✦";

    case "success":
      return "✓";

    case "warning":
      return "!";

    case "error":
      return "×";

    default:
      return "i";
  }
}

function getTypeClass(type: Notification["type"]) {
  switch (type) {
    case "approval":
      return styles.kindApproval;

    case "calendar":
      return styles.kindCalendar;

    case "automation":
      return styles.kindAutomation;

    case "ai":
      return styles.kindAi;

    case "success":
      return styles.kindSuccess;

    case "warning":
      return styles.kindWarning;

    case "error":
      return styles.kindError;

    default:
      return styles.kindInfo;
  }
}

function formatNotificationTime(value: string) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

export default function NotificationItem({
  notification,
  actionLoading,
  onRead,
}: NotificationItemProps) {
  return (
    <button
      type="button"
      className={`${styles.notificationItem} ${
        !notification.read ? styles.unread : ""
      }`}
      onClick={() => {
        if (!notification.read) {
          onRead(notification.id);
        }
      }}
      disabled={actionLoading}
    >
      <span
        className={`${styles.notificationKind} ${getTypeClass(
          notification.type,
        )}`}
        aria-hidden="true"
      >
        {getNotificationLetter(notification.type)}
      </span>

      <span className={styles.notificationCopy}>
        <span className={styles.notificationTitleRow}>
          <strong>{notification.title}</strong>

          {!notification.read && (
            <span className={styles.unreadLabel}>Unread</span>
          )}
        </span>

        <span className={styles.notificationDetail}>
          {notification.detail}
        </span>

        <small>
          {formatNotificationTime(notification.createdAt)}
        </small>
      </span>

      {!notification.read && (
        <span
          className={styles.unreadDot}
          aria-label="Unread notification"
        />
      )}
    </button>
  );
}