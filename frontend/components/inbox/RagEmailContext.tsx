import type { InboxEmail } from "@/types/inbox";
import styles from "./Inbox.module.css";

interface RagEmailContextProps {
  email: InboxEmail;
}

export default function RagEmailContext({
  email,
}: RagEmailContextProps) {
  const contextItems = [
    {
      label: "Email context",
      value: email.category ?? "Available",
    },
    {
      label: "Calendar relation",
      value: email.meetingRequest
        ? "Meeting request detected"
        : "No meeting relation detected",
    },
    {
      label: "Recommended action",
      value:
        email.recommendedAction ??
        "No recommendation available",
    },
  ];

  return (
    <section className={styles.ragContext}>
      <div className={styles.detailSectionHeading}>
        <span className={styles.sectionIcon}>R</span>

        <div>
          <span className={styles.sectionEyebrow}>
            RAG & MEMORY
          </span>

          <h3>Relevant context</h3>
        </div>
      </div>

      <div className={styles.contextList}>
        {contextItems.map((item) => (
          <div
            className={styles.contextItem}
            key={item.label}
          >
            <span>{item.label}</span>
            <strong>{item.value}</strong>
          </div>
        ))}
      </div>
    </section>
  );
}