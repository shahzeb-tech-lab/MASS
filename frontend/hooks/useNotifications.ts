"use client";

import { useCallback, useEffect, useState } from "react";
import {
  getNotifications,
  markAllNotificationsRead,
  markNotificationRead,
} from "@/services/notifications";
import type { Notification } from "@/types/notification";

interface UseNotificationsResult {
  notifications: Notification[];
  unreadCount: number;
  total: number;
  loading: boolean;
  refreshing: boolean;
  actionId: string | null;
  error: string | null;
  refresh: () => Promise<void>;
  markRead: (id: string) => Promise<void>;
  markAllRead: () => Promise<void>;
}

export function useNotifications(): UseNotificationsResult {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [total, setTotal] = useState(0);

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [actionId, setActionId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const loadNotifications = useCallback(async (isRefresh = false) => {
    try {
      if (isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      setError(null);

      const response = await getNotifications();

      setNotifications(response.notifications ?? []);
      setUnreadCount(response.unreadCount ?? 0);
      setTotal(response.total ?? response.notifications.length);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to load notifications.",
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    void loadNotifications();
  }, [loadNotifications]);

  const markRead = useCallback(async (id: string) => {
    try {
      setActionId(id);
      setError(null);

      const updated = await markNotificationRead(id);

      setNotifications((current) =>
        current.map((notification) =>
          notification.id === id ? updated : notification,
        ),
      );

      setUnreadCount((current) =>
        updated.read ? Math.max(0, current - 1) : current,
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to update notification.",
      );
    } finally {
      setActionId(null);
    }
  }, []);

  const markAllRead = useCallback(async () => {
    try {
      setError(null);

      await markAllNotificationsRead();

      setNotifications((current) =>
        current.map((notification) => ({
          ...notification,
          read: true,
        })),
      );

      setUnreadCount(0);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to mark notifications as read.",
      );
    }
  }, []);

  return {
    notifications,
    unreadCount,
    total,
    loading,
    refreshing,
    actionId,
    error,
    refresh: () => loadNotifications(true),
    markRead,
    markAllRead,
  };
}