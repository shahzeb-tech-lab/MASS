export type ThemePreference = "system" | "light" | "dark";

export type ExternalActionMode =
  | "approval_required"
  | "low_risk_auto"
  | "always_ask";

export interface UserSettings {
  theme: ThemePreference;
  timezone: string;
  dailyBriefingEnabled: boolean;
  externalActionMode: ExternalActionMode;
}

export interface SettingsResponse {
  settings: UserSettings;
}