import styles from "./Dashboard.module.css";

interface OverviewCardProps {
  label: string;
  description: string;
  value?: number | string | null;
  icon: string;
  status?: string | null;
}

export default function OverviewCard({
  label,
  description,
  value = null,
  icon,
  status = null,
}: OverviewCardProps) {
  return (
    <article className={styles.statCard}>
      <div className={styles.statTop}>
        <span
          className={styles.statIcon}
          aria-hidden="true"
        >
          {icon}
        </span>

        {status && (
          <span className={styles.statStatus}>
            {status}
          </span>
        )}
      </div>

      <div className={styles.statContent}>
        <span className={styles.statValue}>
          {value ?? "—"}
        </span>

        <h3>{label}</h3>

        <p>{description}</p>
      </div>
    </article>
  );
}