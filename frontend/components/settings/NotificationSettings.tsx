"use client";

import type { UserSettings } from "@/types/settings";
import styles from "./Settings.module.css";

interface Props {
  settings: UserSettings;
  saving: boolean;
  onUpdate: (
    changes: Partial<UserSettings>,
  ) => void;
}

export default function NotificationSettings({
  settings,
  saving,
  onUpdate,
}: Props) {
  return (
    <article className={styles.card}>
      <div className={styles.cardHeader}>
        <div>
          <span className={styles.eyebrow}>
            NOTIFICATIONS
          </span>

          <h2>Stay informed</h2>
        </div>
      </div>

      <div className={styles.settingRow}>
        <div>
          <strong>Daily briefing</strong>

          <p>
            Receive your priorities and important workspace
            updates through the notification system.
          </p>
        </div>

        <button
          type="button"
          className={`${styles.toggle} ${
            settings.dailyBriefingEnabled
              ? styles.toggleActive
              : ""
          }`}
          disabled={saving}
          onClick={() =>
            onUpdate({
              dailyBriefingEnabled:
                !settings.dailyBriefingEnabled,
            })
          }
          aria-label="Toggle daily briefing"
          aria-pressed={settings.dailyBriefingEnabled}
        >
          <span />
        </button>
      </div>
    </article>
  );
}