"use client";

import type { InboxEmail } from "@/types/inbox";
import EmailCard from "./EmailCard";
import styles from "./Inbox.module.css";

interface EmailListProps {
  emails: InboxEmail[];
  selectedId: string | null;
  loading?: boolean;
  onSelect: (email: InboxEmail) => void;
}

export default function EmailList({
  emails,
  selectedId,
  loading = false,
  onSelect,
}: EmailListProps) {
  if (loading) {
    return (
      <div className={styles.listState}>
        <strong>Loading inbox</strong>
        <span>
          Retrieving your connected email data.
        </span>
      </div>
    );
  }

  if (emails.length === 0) {
    return (
      <div className={styles.listState}>
        <span className={styles.listStateIcon}>✉</span>
        <strong>No emails found</strong>
        <span>
          No messages match the current inbox view.
        </span>
      </div>
    );
  }

  return (
    <div className={styles.emailList}>
      {emails.map((email) => (
        <EmailCard
          key={email.id}
          email={email}
          selected={email.id === selectedId}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
}