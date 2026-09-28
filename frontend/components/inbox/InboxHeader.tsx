"use client";

import Link from "next/link";
import styles from "./Inbox.module.css";

interface InboxHeaderProps {
  search: string;
  onSearchChange: (value: string) => void;
  onRefresh: () => void;
  refreshing?: boolean;
}

export default function InboxHeader({
  search,
  onSearchChange,
  onRefresh,
  refreshing = false,
}: InboxHeaderProps) {
  return (
    <header className={styles.inboxHeader}>
      <div className={styles.headerHeading}>
        <span className={styles.eyebrow}>EMAIL AGENT</span>

        <h1>Inbox</h1>

        <p>
          Your email workspace, triaged and organized by MASS.
        </p>
      </div>

      <div className={styles.headerActions}>
        <label className={styles.searchBox}>
          <span aria-hidden="true">⌕</span>

          <input
            type="search"
            value={search}
            onChange={(event) =>
              onSearchChange(event.target.value)
            }
            placeholder="Search emails..."
            aria-label="Search emails"
          />
        </label>

        <button
          type="button"
          className={styles.secondaryButton}
          onClick={onRefresh}
          disabled={refreshing}
        >
          {refreshing ? "Refreshing..." : "Refresh"}
        </button>

        <Link
          href="/integrations"
          className={styles.primaryButton}
        >
          Integrations
        </Link>
      </div>
    </header>
  );
}