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

export default function AppearanceSettings({
  settings,
  saving,
  onUpdate,
}: Props) {
  return (
    <article className={styles.card}>
      <div className={styles.cardHeader}>
        <div>
          <span className={styles.eyebrow}>
            APPEARANCE
          </span>

          <h2>Interface preferences</h2>
        </div>
      </div>

      <div className={styles.form}>
        <label className={styles.field}>
          <span>Theme</span>

          <select
            value={settings.theme}
            disabled={saving}
            onChange={(event) =>
              onUpdate({
                theme: event.target.value as UserSettings["theme"],
              })
            }
          >
            <option value="system">System</option>
            <option value="light">Light</option>
            <option value="dark">Dark</option>
          </select>
        </label>

        <label className={styles.field}>
          <span>Timezone</span>

          <select
            value={settings.timezone}
            disabled={saving}
            onChange={(event) =>
              onUpdate({
                timezone: event.target.value,
              })
            }
          >
            <option value="Asia/Kolkata">
              Asia/Kolkata
            </option>
            <option value="UTC">UTC</option>
            <option value="America/New_York">
              America/New_York
            </option>
          </select>
        </label>
      </div>
    </article>
  );
}