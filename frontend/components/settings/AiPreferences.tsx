"use client";

import type {
  ExternalActionMode,
  UserSettings,
} from "@/types/settings";
import styles from "./Settings.module.css";

interface Props {
  settings: UserSettings;
  saving: boolean;
  onUpdate: (
    changes: Partial<UserSettings>,
  ) => void;
}

const labels: Record<
  ExternalActionMode,
  string
> = {
  approval_required: "Ask before external actions",
  low_risk_auto: "Auto-run low-risk actions",
  always_ask: "Always ask",
};

export default function AiPreferences({
  settings,
  saving,
  onUpdate,
}: Props) {
  return (
    <article className={styles.card}>
      <div className={styles.cardHeader}>
        <div>
          <span className={styles.eyebrow}>
            AI PREFERENCES
          </span>

          <h2>Action behavior</h2>
        </div>
      </div>

      <div className={styles.form}>
        <label className={styles.field}>
          <span>External actions</span>

          <select
            value={settings.externalActionMode}
            disabled={saving}
            onChange={(event) =>
              onUpdate({
                externalActionMode:
                  event.target
                    .value as ExternalActionMode,
              })
            }
          >
            {Object.entries(labels).map(
              ([value, label]) => (
                <option
                  key={value}
                  value={value}
                >
                  {label}
                </option>
              ),
            )}
          </select>
        </label>

        <p className={styles.muted}>
          External actions follow the workspace rules and
          approval requirements configured for your account.
        </p>
      </div>
    </article>
  );
}