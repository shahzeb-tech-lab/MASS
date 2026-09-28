import type { InboxEmail } from "@/types/inbox";
import styles from "./Inbox.module.css";

interface AiEmailSummaryProps {
  email: InboxEmail;
}

export default function AiEmailSummary({
  email,
}: AiEmailSummaryProps) {
  return (
    <section className={styles.aiSummary}>
      <div className={styles.detailSectionHeading}>
        <span className={styles.sectionIcon}>✦</span>

        <div>
          <span className={styles.sectionEyebrow}>
            AI ANALYSIS
          </span>

          <h3>Message summary</h3>
        </div>
      </div>

      <p>
        {email.aiSummary ||
          email.preview ||
          "AI summary will appear here when the message has been processed."}
      </p>
    </section>
  );
}