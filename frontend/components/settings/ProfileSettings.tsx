"use client";

import { useCurrentUser } from "@/hooks/useCurrentUser";
import styles from "./Settings.module.css";

export default function ProfileSettings() {
  const { user, loading } = useCurrentUser();

  if (loading) {
    return (
      <article className={styles.card}>
        <div className={styles.cardHeader}>
          <span className={styles.eyebrow}>PROFILE</span>
          <h2>Your workspace</h2>
        </div>

        <div className={styles.loading}>
          Loading profile...
        </div>
      </article>
    );
  }

  if (!user) {
    return (
      <article className={styles.card}>
        <div className={styles.cardHeader}>
          <span className={styles.eyebrow}>PROFILE</span>
          <h2>Your workspace</h2>
        </div>

        <div className={styles.empty}>
          Unable to load your profile.
        </div>
      </article>
    );
  }

  const initials = user.name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <article className={styles.card}>
      <div className={styles.cardHeader}>
        <div>
          <span className={styles.eyebrow}>PROFILE</span>
          <h2>Your workspace</h2>
        </div>
      </div>

      <div className={styles.profile}>
        <div className={styles.avatar}>
          {user.avatarUrl ? (
            <img
              src={user.avatarUrl}
              alt={user.name}
            />
          ) : (
            initials
          )}
        </div>

        <div className={styles.profileInfo}>
          <strong>{user.name}</strong>
          <span>{user.email}</span>
        </div>
      </div>
    </article>
  );
}