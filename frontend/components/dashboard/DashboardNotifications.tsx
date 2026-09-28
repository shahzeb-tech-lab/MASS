"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import styles from "./Dashboard.module.css";

interface DashboardNotification {
  id: string;
  title: string;
  message: string;
  type:
    | "info"
    | "success"
    | "warning"
    | "error"
    | "ai";
  read: boolean;
  createdAt: string;
}

interface NotificationsResponse {
  notifications: DashboardNotification[];
}

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ??
  "http://localhost:8000";

const notificationIcons: Record<
  DashboardNotification["type"],
  string
> = {
  info: "i",
  success: "✓",
  warning: "!",
  error: "×",
  ai: "✦",
};

export default function DashboardNotifications() {
  const [notifications, setNotifications] = useState<
    DashboardNotification[]
  >([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] =
    useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadNotifications() {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(
          `${API_BASE_URL}/api/notifications?limit=5`,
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
            `Notifications request failed: ${response.status}`,
          );
        }

        const data =
          (await response.json()) as NotificationsResponse;

        if (!cancelled) {
          setNotifications(data.notifications);
        }
      } catch (err) {
        if (!cancelled) {
          setNotifications([]);

          setError(
            err instanceof Error
              ? err.message
              : "Unable to load notifications.",
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void loadNotifications();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section
      className={styles.panel}
      aria-labelledby="dashboard-notifications-title"
    >
      <div className={styles.panelHeader}>
        <div>
          <span className={styles.sectionEyebrow}>
            NOTIFICATIONS
          </span>

          <h2
            id="dashboard-notifications-title"
            className={styles.sectionTitle}
          >
            Recent notifications
          </h2>
        </div>

        <Link
          href="/notifications"
          className={styles.panelAction}
        >
          View all
        </Link>
      </div>

      {loading ? (
        <div className={styles.emptyState}>
          <div
            className={styles.emptyIcon}
            aria-hidden="true"
          >
            ♢
          </div>

          <div className={styles.emptyContent}>
            <h3>Loading notifications...</h3>

            <p>
              MASS is retrieving your recent
              notifications.
            </p>
          </div>
        </div>
      ) : error ? (
        <div className={styles.emptyState}>
          <div
            className={styles.emptyIcon}
            aria-hidden="true"
          >
            ♢
          </div>

          <div className={styles.emptyContent}>
            <h3>Notifications unavailable</h3>

            <p>
              Connect the MASS backend to load your
              notifications.
            </p>
          </div>
        </div>
      ) : notifications.length === 0 ? (
        <div className={styles.emptyState}>
          <div
            className={styles.emptyIcon}
            aria-hidden="true"
          >
            ♢
          </div>

          <div className={styles.emptyContent}>
            <h3>No notifications available</h3>

            <p>
              Important system updates, AI activity,
              and relevant alerts will appear here
              when available.
            </p>
          </div>
        </div>
      ) : (
        <div className={styles.dashboardNotificationList}>
          {notifications.map((notification) => (
            <article
              key={notification.id}
              className={`${styles.dashboardNotificationItem} ${
                !notification.read
                  ? styles.unreadNotification
                  : ""
              }`}
            >
              <div
                className={`${styles.notificationIcon} ${
                  styles[
                    `notificationType${capitalize(
                      notification.type,
                    )}`
                  ]
                }`}
                aria-hidden="true"
              >
                {notificationIcons[notification.type]}
              </div>

              <div
                className={
                  styles.dashboardNotificationContent
                }
              >
                <div
                  className={
                    styles.dashboardNotificationTitle
                  }
                >
                  <h3>{notification.title}</h3>

                  {!notification.read && (
                    <span
                      className={
                        styles.unreadNotificationDot
                      }
                      aria-label="Unread"
                    />
                  )}
                </div>

                <p>{notification.message}</p>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

function capitalize(value: string) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}