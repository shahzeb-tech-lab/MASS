"use client";

import {
  Bell,
  Check,
  ChevronRight,
  ExternalLink,
  Menu,
  Moon,
  Search,
  Sun,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

import MASSLogo from "@/components/ui/MASSLogo";
import { useCurrentUser } from "@/hooks/useCurrentUser";
import { useNotifications } from "@/hooks/useNotifications";

import styles from "./Header.module.css";

interface HeaderProps {
  collapsed: boolean;
  onMenuClick?: () => void;
  mobileMenuOpen?: boolean;
}

type Theme = "light" | "dark";

function getNotificationIcon(type: string) {
  switch (type) {
    case "success":
      return <Check size={15} strokeWidth={2.4} />;

    case "warning":
      return <span className={styles.notificationSymbol}>!</span>;

    case "error":
      return <X size={15} strokeWidth={2.4} />;

    case "approval":
      return <Check size={15} strokeWidth={2.4} />;

    case "calendar":
      return <span className={styles.notificationSymbol}>C</span>;

    case "automation":
      return <span className={styles.notificationSymbol}>⚙</span>;

    case "ai":
      return <span className={styles.notificationSymbol}>✦</span>;

    case "info":
    default:
      return <span className={styles.notificationSymbol}>i</span>;
  }
}

function getNotificationTypeClass(type: string) {
  switch (type) {
    case "success":
      return styles.notificationSuccess;

    case "warning":
      return styles.notificationWarning;

    case "error":
      return styles.notificationError;

    case "approval":
      return styles.notificationApproval;

    case "calendar":
      return styles.notificationCalendar;

    case "automation":
      return styles.notificationAutomation;

    case "ai":
      return styles.notificationAi;

    case "info":
    default:
      return styles.notificationInfo;
  }
}

function formatNotificationTime(value: string) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  const diff = Date.now() - date.getTime();
  const seconds = Math.floor(diff / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (seconds < 60) {
    return "Just now";
  }

  if (minutes < 60) {
    return `${minutes}m ago`;
  }

  if (hours < 24) {
    return `${hours}h ago`;
  }

  if (days < 7) {
    return `${days}d ago`;
  }

  return new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
  }).format(date);
}

export default function Header({
  collapsed,
  onMenuClick,
  mobileMenuOpen = false,
}: HeaderProps) {
  const router = useRouter();

  const { user, loading } = useCurrentUser();

  const {
    notifications,
    unreadCount,
    loading: notificationsLoading,
    actionId,
    error: notificationError,
    refresh: refreshNotifications,
    markRead,
    markAllRead,
  } = useNotifications();

  const [theme, setTheme] = useState<Theme>("light");
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [notificationsOpen, setNotificationsOpen] =
    useState(false);

  const notificationRef =
    useRef<HTMLDivElement | null>(null);

  const searchInputRef =
    useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const savedTheme =
      window.localStorage.getItem("mass-theme") as
        | Theme
        | null;

    const initialTheme =
      savedTheme === "dark" ||
      savedTheme === "light"
        ? savedTheme
        : document.documentElement.classList.contains(
              "dark",
            )
          ? "dark"
          : "light";

    setTheme(initialTheme);

    document.documentElement.classList.toggle(
      "dark",
      initialTheme === "dark",
    );

    document.documentElement.style.colorScheme =
      initialTheme;
  }, []);

  const toggleTheme = () => {
    setTheme((currentTheme) => {
      const nextTheme =
        currentTheme === "dark"
          ? "light"
          : "dark";

      document.documentElement.classList.toggle(
        "dark",
        nextTheme === "dark",
      );

      document.documentElement.style.colorScheme =
        nextTheme;

      window.localStorage.setItem(
        "mass-theme",
        nextTheme,
      );

      return nextTheme;
    });
  };

  const openSearch = () => {
    setNotificationsOpen(false);
    setSearchOpen(true);
  };

  const closeSearch = () => {
    setSearchOpen(false);
    setSearchQuery("");
  };

  const toggleNotifications = () => {
    setSearchOpen(false);
    setNotificationsOpen((current) => !current);
  };

  useEffect(() => {
    if (!searchOpen) return;

    const timer = window.setTimeout(() => {
      searchInputRef.current?.focus();
    }, 50);

    return () => {
      window.clearTimeout(timer);
    };
  }, [searchOpen]);

  useEffect(() => {
    if (!notificationsOpen) return;

    const handlePointerDown = (
      event: PointerEvent,
    ) => {
      const target = event.target as Node;

      if (
        notificationRef.current &&
        !notificationRef.current.contains(target)
      ) {
        setNotificationsOpen(false);
      }
    };

    document.addEventListener(
      "pointerdown",
      handlePointerDown,
    );

    return () => {
      document.removeEventListener(
        "pointerdown",
        handlePointerDown,
      );
    };
  }, [notificationsOpen]);

  useEffect(() => {
    if (!searchOpen && !notificationsOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;

      if (searchOpen) {
        closeSearch();
      }

      if (notificationsOpen) {
        setNotificationsOpen(false);
      }
    };

    window.addEventListener(
      "keydown",
      handleKeyDown,
    );

    return () => {
      window.removeEventListener(
        "keydown",
        handleKeyDown,
      );
    };
  }, [searchOpen, notificationsOpen]);

  const handleNotificationClick = async (
    id: string,
    actionUrl?: string | null,
  ) => {
    const notification = notifications.find(
      (item) => item.id === id,
    );

    if (!notification) return;

    if (!notification.read) {
      await markRead(id);
    }

    if (actionUrl) {
      setNotificationsOpen(false);
      router.push(actionUrl);
    }
  };

  const handleMarkAllRead = async () => {
    await markAllRead();
  };

  const handleRefreshNotifications =
    async () => {
      await refreshNotifications();
    };

  const initials = user?.name
    ? user.name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((part) =>
          part.charAt(0).toUpperCase(),
        )
        .join("")
    : "U";

  const visibleNotifications =
    notifications.slice(0, 5);

  return (
    <>
      <header
        className={`${styles.header} ${
          collapsed
            ? styles.collapsed
            : styles.expanded
        }`}
      >
        <div
          className={styles.ambientGlow}
          aria-hidden="true"
        />

        <div
          className={styles.ambientLine}
          aria-hidden="true"
        />

        <div className={styles.left}>
          <button
            type="button"
            className={styles.mobileMenuButton}
            onClick={onMenuClick}
            aria-label={
              mobileMenuOpen
                ? "Close navigation"
                : "Open navigation"
            }
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X
                size={20}
                strokeWidth={2}
              />
            ) : (
              <Menu
                size={20}
                strokeWidth={2}
              />
            )}
          </button>

          <div className={styles.compactBrand}>
            <MASSLogo variant="compact" />

            <strong className={styles.wordmark}>
              MASS
            </strong>
          </div>
        </div>

        <div
          className={styles.centerBrand}
          aria-label="MASS Multi-Agent Smart System"
        >
          <div className={styles.centerBrandMain}>
            <div className={styles.centerLogoWrap}>
              <span
                className={styles.logoAura}
                aria-hidden="true"
              />

              <div className={styles.centerLogo}>
                <MASSLogo variant="compact" />
              </div>
            </div>

            <strong className={styles.centerMass}>
              MASS
            </strong>

            <span
              className={styles.centerSeparator}
              aria-hidden="true"
            >
              —
            </span>

            <span className={styles.centerTitle}>
              Multi-Agent Smart System
            </span>
          </div>

          <span className={styles.centerTagline}>
            One System. Every Task. Smarter.
          </span>
        </div>

        <div className={styles.right}>
          <button
            type="button"
            className={styles.iconButton}
            onClick={openSearch}
            aria-label="Search MASS"
            title="Search MASS"
          >
            <Search
              size={18}
              strokeWidth={2}
            />
          </button>

          <button
            type="button"
            className={styles.iconButton}
            onClick={toggleTheme}
            aria-label={
              theme === "dark"
                ? "Switch to light mode"
                : "Switch to dark mode"
            }
            title={
              theme === "dark"
                ? "Switch to light mode"
                : "Switch to dark mode"
            }
          >
            {theme === "dark" ? (
              <Sun
                size={18}
                strokeWidth={2}
              />
            ) : (
              <Moon
                size={18}
                strokeWidth={2}
              />
            )}
          </button>

          <div
            ref={notificationRef}
            className={styles.notificationWrapper}
          >
            <button
              type="button"
              className={`${styles.iconButton} ${
                notificationsOpen
                  ? styles.notificationActive
                  : ""
              }`}
              onClick={toggleNotifications}
              aria-label={
                unreadCount > 0
                  ? `${unreadCount} unread notifications`
                  : "Open notifications"
              }
              aria-expanded={notificationsOpen}
              title="Notifications"
            >
              <Bell
                size={18}
                strokeWidth={2}
              />

              {unreadCount > 0 && (
                <span
                  className={
                    styles.notificationBadge
                  }
                  aria-label={`${unreadCount} unread`}
                >
                  {unreadCount > 99
                    ? "99+"
                    : unreadCount}
                </span>
              )}
            </button>

            {notificationsOpen && (
              <div
                className={
                  styles.notificationPanel
                }
                role="dialog"
                aria-label="Notifications"
              >
                <div
                  className={
                    styles.notificationPanelHeader
                  }
                >
                  <div>
                    <span
                      className={
                        styles.notificationEyebrow
                      }
                    >
                      WORKSPACE
                    </span>

                    <h3>
                      Notifications
                    </h3>
                  </div>

                  <div
                    className={
                      styles.notificationHeaderActions
                    }
                  >
                    {unreadCount > 0 && (
                      <button
                        type="button"
                        className={
                          styles.markAllButton
                        }
                        onClick={() =>
                          void handleMarkAllRead()
                        }
                        disabled={
                          actionId !== null
                        }
                      >
                        Mark all read
                      </button>
                    )}

                    <button
                      type="button"
                      className={
                        styles.refreshNotificationButton
                      }
                      onClick={() =>
                        void handleRefreshNotifications()
                      }
                      disabled={
                        notificationsLoading
                      }
                      aria-label="Refresh notifications"
                      title="Refresh notifications"
                    >
                      ↻
                    </button>
                  </div>
                </div>

                <div
                  className={
                    styles.notificationPanelSummary
                  }
                >
                  <span>
                    {unreadCount > 0
                      ? `${unreadCount} unread`
                      : "All caught up"}
                  </span>

                  <span>
                    {notifications.length} recent
                  </span>
                </div>

                <div
                  className={
                    styles.notificationPanelBody
                  }
                >
                  {notificationsLoading ? (
                    <div
                      className={
                        styles.notificationPanelState
                      }
                    >
                      <span
                        className={
                          styles.notificationLoader
                        }
                      />

                      <strong>
                        Loading notifications
                      </strong>

                      <span>
                        Checking your latest workspace
                        activity.
                      </span>
                    </div>
                  ) : notificationError ? (
                    <div
                      className={
                        styles.notificationPanelState
                      }
                    >
                      <strong>
                        Unable to load
                      </strong>

                      <span>
                        {notificationError}
                      </span>

                      <button
                        type="button"
                        className={
                          styles.notificationRetry
                        }
                        onClick={() =>
                          void handleRefreshNotifications()
                        }
                      >
                        Try again
                      </button>
                    </div>
                  ) : visibleNotifications.length ===
                    0 ? (
                    <div
                      className={
                        styles.notificationPanelState
                      }
                    >
                      <span
                        className={
                          styles.notificationEmptyIcon
                        }
                      >
                        ✓
                      </span>

                      <strong>
                        You're all caught up
                      </strong>

                      <span>
                        New workspace activity will
                        appear here.
                      </span>
                    </div>
                  ) : (
                    <div
                      className={
                        styles.notificationDropdownList
                      }
                    >
                      {visibleNotifications.map(
                        (notification) => (
                          <button
                            key={notification.id}
                            type="button"
                            className={`${styles.notificationDropdownItem} ${
                              !notification.read
                                ? styles.notificationUnread
                                : ""
                            }`}
                            onClick={() =>
                              void handleNotificationClick(
                                notification.id,
                                notification.actionUrl,
                              )
                            }
                            disabled={
                              actionId ===
                              notification.id
                            }
                          >
                            <span
                              className={`${styles.notificationTypeIcon} ${getNotificationTypeClass(
                                notification.type,
                              )}`}
                            >
                              {getNotificationIcon(
                                notification.type,
                              )}
                            </span>

                            <span
                              className={
                                styles.notificationDropdownCopy
                              }
                            >
                              <span
                                className={
                                  styles.notificationDropdownTitle
                                }
                              >
                                {notification.title}
                              </span>

                              <span
                                className={
                                  styles.notificationDropdownDetail
                                }
                              >
                                {notification.detail}
                              </span>

                              <span
                                className={
                                  styles.notificationDropdownMeta
                                }
                              >
                                {formatNotificationTime(
                                  notification.createdAt,
                                )}
                              </span>
                            </span>

                            {!notification.read && (
                              <span
                                className={
                                  styles.notificationUnreadDot
                                }
                                aria-hidden="true"
                              />
                            )}

                            {notification.actionUrl && (
                              <ExternalLink
                                size={13}
                                strokeWidth={2}
                                className={
                                  styles.notificationActionIcon
                                }
                              />
                            )}
                          </button>
                        ),
                      )}
                    </div>
                  )}
                </div>

                <div
                  className={
                    styles.notificationPanelFooter
                  }
                >
                  <button
                    type="button"
                    className={
                      styles.viewAllNotifications
                    }
                    onClick={() => {
                      setNotificationsOpen(false);
                      router.push("/notifications");
                    }}
                  >
                    <span>
                      View all notifications
                    </span>

                    <ChevronRight
                      size={16}
                      strokeWidth={2}
                    />
                  </button>
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            className={styles.avatar}
            aria-label={
              loading
                ? "Loading profile"
                : user
                  ? `Open profile for ${user.name}`
                  : "Open profile"
            }
            title={
              loading
                ? "Loading profile"
                : user?.name ?? "Profile"
            }
          >
            {user?.avatarUrl ? (
              <img
                src={user.avatarUrl}
                alt=""
              />
            ) : (
              initials
            )}
          </button>
        </div>
      </header>

      {searchOpen && (
        <div
          className={styles.searchOverlay}
          role="dialog"
          aria-modal="true"
          aria-label="Search MASS"
          onMouseDown={(event) => {
            if (
              event.target ===
              event.currentTarget
            ) {
              closeSearch();
            }
          }}
        >
          <div className={styles.searchPanel}>
            <div
              className={styles.searchHeader}
            >
              <div
                className={styles.searchHeading}
              >
                <Search
                  size={20}
                  strokeWidth={2}
                />

                <div>
                  <strong>
                    Search MASS
                  </strong>

                  <span>
                    Search your workspace
                  </span>
                </div>
              </div>

              <button
                type="button"
                className={styles.searchClose}
                onClick={closeSearch}
                aria-label="Close search"
                title="Close search"
              >
                <X
                  size={18}
                  strokeWidth={2}
                />
              </button>
            </div>

            <div
              className={styles.searchInputWrap}
            >
              <Search
                size={18}
                strokeWidth={2}
              />

              <input
                ref={searchInputRef}
                type="search"
                value={searchQuery}
                onChange={(event) =>
                  setSearchQuery(
                    event.target.value,
                  )
                }
                placeholder="Search emails, tasks, calendar, memories..."
                aria-label="Search workspace"
                autoComplete="off"
              />
            </div>

            <div
              className={styles.searchEmpty}
            >
              {searchQuery.trim() ? (
                <>
                  <strong>
                    Search is ready
                  </strong>

                  <span>
                    Searching for “
                    {searchQuery.trim()}
                    ” will connect to your MASS
                    workspace search.
                  </span>
                </>
              ) : (
                <>
                  <strong>
                    Search your workspace
                  </strong>

                  <span>
                    Find emails, tasks, meetings,
                    automations and memories from
                    your connected workspace.
                  </span>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}