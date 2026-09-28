"use client";

import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";

import styles from "./FloatingMASS.module.css";

export default function FloatingMASS() {
  const router = useRouter();
  const pathname = usePathname();

  const [hovered, setHovered] = useState(false);

  const isAssistantPage =
    pathname === "/assistant" ||
    pathname.startsWith("/assistant/");

  const handleClick = () => {
    if (isAssistantPage) {
      router.back();
      return;
    }

    router.push("/assistant");
  };

  return (
    <div className={styles.wrapper}>
      <div
        className={`${styles.tooltip} ${
          hovered ? styles.tooltipVisible : ""
        }`}
        aria-hidden="true"
      >
        <span className={styles.tooltipIcon}>
          {isAssistantPage ? "×" : "✦"}
        </span>

        <div className={styles.tooltipContent}>
          <strong>
            {isAssistantPage
              ? "Close MASS"
              : "Ask MASS"}
          </strong>

          <span>
            {isAssistantPage
              ? "Return to previous page"
              : "AI workspace assistant"}
          </span>
        </div>
      </div>

      <button
        type="button"
        className={`${styles.button} ${
          isAssistantPage
            ? styles.closeButton
            : ""
        }`}
        onClick={handleClick}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        aria-label={
          isAssistantPage
            ? "Close MASS AI Assistant"
            : "Open MASS AI Assistant"
        }
      >
        <span
          className={styles.outerRing}
          aria-hidden="true"
        />

        <span
          className={styles.energyRing}
          aria-hidden="true"
        />

        <span
          className={styles.core}
          aria-hidden="true"
        >
          <span className={styles.coreGlow} />

          <span className={styles.coreDot}>
            {isAssistantPage ? "×" : ""}
          </span>
        </span>

        {!isAssistantPage && (
          <>
            <span
              className={`${styles.spark} ${styles.sparkOne}`}
              aria-hidden="true"
            >
              ✦
            </span>

            <span
              className={`${styles.spark} ${styles.sparkTwo}`}
              aria-hidden="true"
            >
              ·
            </span>
          </>
        )}

        <span className={styles.massLabel}>
          MASS
        </span>
      </button>
    </div>
  );
}