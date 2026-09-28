"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import MASSLogo from "@/components/ui/MASSLogo";
import styles from "./WelcomeScreen.module.css";

const descriptionText =
  "Your intelligent workspace for email, calendar, tasks and automated workflows.";

export default function WelcomeScreen() {
  const router = useRouter();

  const [description, setDescription] = useState("");

  useEffect(() => {
    let index = 0;

    const typingTimer = window.setInterval(() => {
      index += 1;

      setDescription(descriptionText.slice(0, index));

      if (index >= descriptionText.length) {
        window.clearInterval(typingTimer);
      }
    }, 28);

    const redirectTimer = window.setTimeout(() => {
      sessionStorage.setItem("welcomeShown", "true");
      router.replace("/dashboard");
    }, 5200);

    return () => {
      window.clearInterval(typingTimer);
      window.clearTimeout(redirectTimer);
    };
  }, [router]);

  return (
    <main className={styles.welcomeScreen}>
      {/* Ambient background */}
      <div className={styles.backgroundGrid} aria-hidden="true" />

      <div
        className={`${styles.glow} ${styles.glowOne}`}
        aria-hidden="true"
      />

      <div
        className={`${styles.glow} ${styles.glowTwo}`}
        aria-hidden="true"
      />

      <div
        className={`${styles.glow} ${styles.glowThree}`}
        aria-hidden="true"
      />

      {/* Decorative particles */}
      <div className={styles.particles} aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
        <span />
        <span />
        <span />
        <span />
      </div>

      {/* Main content */}
      <section className={styles.content}>
        {/* MASS Logo */}
        <div className={styles.logoArea}>
          <div className={styles.logoGlow} aria-hidden="true" />

          <div className={styles.logo}>
            <MASSLogo variant="full" />
          </div>
        </div>

        {/* Product identity */}
        <div className={styles.identity}>
          <p className={styles.eyebrow}>
            <span className={styles.eyebrowLine} />

            <span>MULTI-AGENT SMART SYSTEM</span>

            <span className={styles.eyebrowLine} />
          </p>
        </div>

        {/* Main title */}
        <h1 className={styles.title}>
          <span className={styles.titleLine}>
            <span>One System.</span>
          </span>

          <span
            className={`${styles.titleLine} ${styles.titleLineTwo}`}
          >
            <span>Every Task.</span>
          </span>

          <span
            className={`${styles.titleLine} ${styles.titleAccent}`}
          >
            <span>Smarter.</span>
          </span>
        </h1>

        {/* Typing description */}
        <div className={styles.descriptionWrapper}>
          <p className={styles.description}>
            {description}

            <span
              className={styles.cursor}
              aria-hidden="true"
            />
          </p>
        </div>

        {/* Loading */}
        <div className={styles.loadingArea}>
          <div className={styles.loadingTrack}>
            <span className={styles.loadingProgress} />
          </div>

          <div className={styles.loadingMeta}>
            <span>INITIALIZING WORKSPACE</span>

            <span
              className={styles.loadingDots}
              aria-hidden="true"
            >
              <i />
              <i />
              <i />
            </span>
          </div>
        </div>

        {/* Status */}
        <p className={styles.status}>
          <span
            className={styles.statusIndicator}
            aria-hidden="true"
          />

          Preparing your workspace...
        </p>
      </section>

      {/* Bottom branding */}
      <footer className={styles.footer}>
        <span>MASS</span>

        <span
          className={styles.footerDivider}
          aria-hidden="true"
        >
          •
        </span>

        <span>Multi-Agent Smart System</span>
      </footer>
    </main>
  );
}