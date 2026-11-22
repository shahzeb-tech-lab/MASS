"use client";

import type { InboxEmail } from "@/types/inbox";
import AiEmailSummary from "./AiEmailSummary";
import RagEmailContext from "./RagEmailContext";
import styles from "./Inbox.module.css";

interface EmailDetailProps {
  email: InboxEmail | null;
  drafting: boolean;
  onDraftReply: () => void;
}

export default function EmailDetail({
  email,
  drafting,
  onDraftReply,
}: EmailDetailProps) {
  if (!email) {
    return (
      <div className={styles.detailEmpty}>
        <span className={styles.detailEmptyIcon}>✉</span>

        <h3>Select an email</h3>

        <p>
          Select a message from your inbox to view its
          contents, AI analysis and relevant context.
        </p>
      </div>
    );
  }

  return (
    <div className={styles.emailDetail}>
      <header className={styles.emailDetailHeader}>
        <div className={styles.detailAvatar}>
          {email.sender.charAt(0).toUpperCase()}
        </div>

        <div className={styles.detailSender}>
          <strong>{email.sender}</strong>

          {email.senderEmail && (
            <span>{email.senderEmail}</span>
          )}

          {email.timestamp && (
            <time dateTime={email.timestampValue}>
              {email.timestamp}
            </time>
          )}
        </div>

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
      </header>

      <div className={styles.emailDetailBody}>
        <h2>{email.subject}</h2>

        <div className={styles.messageBody}>
          {email.body || email.preview || "No message content available."}
        </div>

        {email.hasAttachments && (
          <div className={styles.attachmentNotice}>
            <span>📎</span>

            <div>
              <strong>Attachments</strong>
              <span>
                {email.attachmentCount
                  ? `${email.attachmentCount} attachment${
                      email.attachmentCount > 1 ? "s" : ""
                    }`
                  : "Attachments available"}
              </span>
            </div>
          </div>
        )}

        <AiEmailSummary email={email} />

        <RagEmailContext email={email} />

        {email.meetingRequest && (
          <div className={styles.actionRecommendation}>
            <span className={styles.sectionIcon}>◷</span>

            <div>
              <span className={styles.sectionEyebrow}>
                RECOMMENDED ACTION
              </span>

              <strong>
                Review calendar availability and prepare
                a response.
              </strong>
            </div>
          </div>
        )}

        {email.draftReply && (
          <section aria-label="Draft reply">
            <h3>Draft reply</h3>
            <div className={styles.messageBody}>{email.draftReply}</div>
          </section>
        )}

        {email.requiresApproval && (
          <div className={styles.approvalNotice}>
            <strong>Approval required</strong>

            <span>
              This AI-generated email action must be
              reviewed before it can be sent.
            </span>
          </div>
        )}

        <div className={styles.detailActions}>
          <button
            type="button"
            className={styles.primaryButton}
            onClick={onDraftReply}
            disabled={drafting}
          >
            {drafting
              ? "Preparing draft..."
              : "Draft reply"}
          </button>

          <button
            type="button"
            className={styles.secondaryButton}
            disabled
          >
            More actions
          </button>
        </div>
      </div>
    </div>
  );
}
