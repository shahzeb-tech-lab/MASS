"use client";

import type { InboxEmail } from "@/types/inbox";
import styles from "./Inbox.module.css";

interface EmailCardProps {
  email: InboxEmail;
  selected: boolean;
  onSelect: (email: InboxEmail) => void;
}

function getInitials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");
}

export default function EmailCard({
  email,
  selected,
  onSelect,
}: EmailCardProps) {
  return (
    <button
      type="button"
      className={`${styles.emailCard} ${
        selected ? styles.emailCardSelected : ""
      } ${email.unread ? styles.emailCardUnread : ""}`}
      onClick={() => onSelect(email)}
      aria-pressed={selected}
    >
      <span
        className={styles.emailAvatar}
        aria-hidden="true"
      >
        {getInitials(email.sender)}
      </span>

      <span className={styles.emailCardContent}>
        <span className={styles.emailCardTop}>
          <strong>{email.sender}</strong>

          {email.timestamp && (
            <time dateTime={email.timestampValue}>
              {email.timestamp}
            </time>
          )}
        </span>

        <span className={styles.emailSubject}>
          {email.subject}
        </span>

        <span className={styles.emailPreview}>
          {email.preview || "No preview available."}
        </span>

        <span className={styles.emailMeta}>
          {email.priority && (
            <span
              className={`${styles.priorityBadge} ${
                email.priority === "high"
                  ? styles.priorityHigh
                  : email.priority === "medium"
                    ? styles.priorityMedium
                    : styles.priorityNormal
              }`}
            >
              {email.priority}
            </span>
          )}

          {email.category && (
            <span>{email.category}</span>
          )}

          {email.hasAttachments && (
            <span>
              📎
              {email.attachmentCount
                ? ` ${email.attachmentCount}`
                : ""}
            </span>
          )}

          {email.requiresApproval && (
            <span className={styles.approvalBadge}>
              Approval
            </span>
          )}

          {email.unread && (
            <span className={styles.unreadBadge}>
              Unread
            </span>
          )}
        </span>
      </span>
    </button>
  );
}