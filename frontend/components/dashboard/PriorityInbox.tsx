"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import PriorityItem, {
  type PriorityItemData,
} from "./PriorityItems";

import styles from "./Dashboard.module.css";

interface PriorityInboxResponse {
  items: PriorityItemData[];
}

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ??
  "http://localhost:8000";

export default function PriorityInbox() {
  const [items, setItems] = useState<
    PriorityItemData[]
  >([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] =
    useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadPriorityInbox() {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(
          `${API_BASE_URL}/api/inbox/priority?limit=5`,
          {
            method: "GET",
            credentials: "include",
            headers: {
              "Content-Type": "application/json",
            },
          },
        );

        if (!response.ok) {
          throw new Error(
            `Priority inbox request failed: ${response.status}`,
          );
        }

        const data =
          (await response.json()) as PriorityInboxResponse;

        if (!cancelled) {
          setItems(data.items);
        }
      } catch (err) {
        if (!cancelled) {
          setItems([]);

          setError(
            err instanceof Error
              ? err.message
              : "Unable to load priority emails.",
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void loadPriorityInbox();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section
      className={styles.panel}
      aria-labelledby="priority-inbox-title"
    >
      <div className={styles.panelHeader}>
        <div>
          <span className={styles.sectionEyebrow}>
            GMAIL
          </span>

          <h2
            id="priority-inbox-title"
            className={styles.sectionTitle}
          >
            Priority inbox
          </h2>
        </div>

        <Link
          href="/inbox"
          className={styles.panelAction}
        >
          Open inbox
        </Link>
      </div>

      {loading ? (
        <div className={styles.emptyState}>
          <div
            className={styles.emptyIcon}
            aria-hidden="true"
          >
            ✉
          </div>

          <div className={styles.emptyContent}>
            <h3>Loading priority emails...</h3>

            <p>
              MASS is retrieving relevant Gmail
              messages.
            </p>
          </div>
        </div>
      ) : error ? (
        <div className={styles.emptyState}>
          <div
            className={styles.emptyIcon}
            aria-hidden="true"
          >
            ✉
          </div>

          <div className={styles.emptyContent}>
            <h3>Gmail unavailable</h3>

            <p>
              Connect Gmail and the MASS backend to
              retrieve your priority messages.
            </p>
          </div>
        </div>
      ) : items.length === 0 ? (
        <div className={styles.emptyState}>
          <div
            className={styles.emptyIcon}
            aria-hidden="true"
          >
            ✉
          </div>

          <div className={styles.emptyContent}>
            <h3>No priority emails available</h3>

            <p>
              Connect Gmail to let MASS retrieve and
              prioritize relevant messages for your
              workspace.
            </p>
          </div>
        </div>
      ) : (
        <div className={styles.priorityList}>
          {items.map((item) => (
            <PriorityItem
              key={item.id}
              item={item}
            />
          ))}
        </div>
      )}
    </section>
  );
}