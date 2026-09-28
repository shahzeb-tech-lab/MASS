"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import MASSLogo from "@/components/ui/MASSLogo";
import { useCurrentUser } from "@/hooks/useCurrentUser";

import styles from "./Sidebar.module.css";

interface SidebarProps {
  collapsed: boolean;
  mobileOpen: boolean;
  onToggle: () => void;
  onMobileClose: () => void;
}

const navigation = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: "⌂",
  },
  {
    label: "AI Assistant",
    href: "/assistant",
    icon: "✦",
  },
  {
    label: "Inbox",
    href: "/inbox",
    icon: "✉",
  },
  {
    label: "Calendar",
    href: "/dashboard/calendar",
    icon: "◷",
  },
  {
    label: "Tasks",
    href: "/tasks",
    icon: "✓",
  },
  {
    label: "Automations",
    href: "/automations",
    icon: "⚡",
  },
  {
    label: "Integrations",
    href: "/integrations",
    icon: "⌘",
  },
  {
    label: "Notifications",
    href: "/notifications",
    icon: "♢",
  },
  {
    label: "AI Actions",
    href: "/ai-actions",
    icon: "↗",
  },
  {
    label: "RAG & Memory",
    href: "/rag-memory",
    icon: "◈",
  },
  {
    label: "Settings",
    href: "/settings",
    icon: "⚙",
  },
];

export default function Sidebar({
  collapsed,
  mobileOpen,
  onToggle,
  onMobileClose,
}: SidebarProps) {
  const pathname = usePathname();

  const { user, loading } = useCurrentUser();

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

  const drawerOpen = mobileOpen;

  return (
    <aside
      className={[
        styles.sidebar,
        collapsed ? styles.collapsed : "",
        drawerOpen ? styles.mobileOpen : "",
      ]
        .filter(Boolean)
        .join(" ")}
      aria-label="MASS navigation"
    >
      {/* BRAND */}
      <div className={styles.brand}>
        <Link
          href="/dashboard"
          className={styles.logo}
          aria-label="MASS Dashboard"
          onClick={onMobileClose}
        >
          <MASSLogo
            variant={
              collapsed && !mobileOpen
                ? "compact"
                : "full"
            }
          />
        </Link>

        {/* DESKTOP COLLAPSE BUTTON */}
        <button
          type="button"
          className={styles.toggle}
          onClick={onToggle}
          aria-label={
            collapsed
              ? "Expand sidebar"
              : "Collapse sidebar"
          }
          title={
            collapsed
              ? "Expand sidebar"
              : "Collapse sidebar"
          }
        >
          {collapsed ? "›" : "‹"}
        </button>

        {/* MOBILE CLOSE BUTTON */}
        <button
          type="button"
          className={styles.mobileClose}
          onClick={onMobileClose}
          aria-label="Close navigation"
          title="Close navigation"
        >
          ×
        </button>
      </div>

      {/* NAVIGATION */}
      <nav
        className={styles.navigation}
        aria-label="Main navigation"
      >
        <div className={styles.nav}>
          {navigation.map((item) => {
            const active =
              item.href === "/dashboard"
                ? pathname === "/dashboard"
                : pathname === item.href ||
                  pathname.startsWith(
                    `${item.href}/`,
                  );

            return (
              <Link
                key={item.href}
                href={item.href}
                className={[
                  styles.link,
                  active ? styles.active : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
                aria-current={
                  active ? "page" : undefined
                }
                title={
                  collapsed && !mobileOpen
                    ? item.label
                    : undefined
                }
                onClick={onMobileClose}
              >
                <span
                  className={styles.icon}
                  aria-hidden="true"
                >
                  {item.icon}
                </span>

                <span className={styles.linkLabel}>
                  {item.label}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* USER PROFILE */}
      <div className={styles.bottom}>
        <Link
          href="/settings"
          className={[
            styles.profile,
            collapsed && !mobileOpen
              ? styles.profileCollapsed
              : "",
          ]
            .filter(Boolean)
            .join(" ")}
          title={
            collapsed && !mobileOpen
              ? user?.name ?? "Profile"
              : undefined
          }
          onClick={onMobileClose}
        >
          <span className={styles.avatar}>
            {user?.avatarUrl ? (
              <img
                src={user.avatarUrl}
                alt=""
              />
            ) : (
              initials
            )}
          </span>

          <span className={styles.profileInfo}>
            <span className={styles.profileName}>
              {loading
                ? "Loading..."
                : user?.name ?? "User"}
            </span>

            <span
              className={styles.profileWorkspace}
            >
              {loading
                ? "Loading profile"
                : user?.email ?? "Account"}
            </span>
          </span>
        </Link>
      </div>
    </aside>
  );
}