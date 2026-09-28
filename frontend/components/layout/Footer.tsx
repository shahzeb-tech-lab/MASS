"use client";

import Link from "next/link";
import MASSLogo from "@/components/ui/MASSLogo";
import styles from "./Footer.module.css";

const productLinks = [
  { label: "Dashboard", href: "/dashboard" },
  { label: "AI Assistant", href: "/assistant" },
  { label: "Inbox", href: "/inbox" },
  { label: "Calendar", href: "/dashboard/calendar" },
];

const workspaceLinks = [
  { label: "Tasks", href: "/tasks" },
  { label: "Automations", href: "/automations" },
  { label: "Integrations", href: "/integrations" },
  { label: "RAG & Memory", href: "/rag-memory" },
];

const systemLinks = [
  { label: "AI Actions", href: "/ai-actions" },
  { label: "Notifications", href: "/notifications" },
  { label: "Settings", href: "/settings" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.glow} aria-hidden="true" />

      <div className={styles.inner}>
        {/* TOP BRAND AREA */}
        <div className={styles.top}>
          <div className={styles.brandBlock}>
            <Link
              href="/dashboard"
              className={styles.logo}
              aria-label="MASS Dashboard"
            >
              <MASSLogo variant="compact" />
              <span>MASS</span>
            </Link>

            <p className={styles.description}>
              Multi-Agent Smart System for intelligent work,
              contextual memory and AI-powered productivity.
            </p>

            <div className={styles.status}>
              <span className={styles.statusDot} />
              <span>System ready</span>
              <span className={styles.statusDivider} />
              <span>AI Workspace</span>
            </div>
          </div>

          {/* LINK GROUPS */}
          <div className={styles.linksArea}>
            <div className={styles.linkGroup}>
              <span className={styles.groupTitle}>PRODUCT</span>

              {productLinks.map((link) => (
                <Link key={link.href} href={link.href}>
                  {link.label}
                </Link>
              ))}
            </div>

            <div className={styles.linkGroup}>
              <span className={styles.groupTitle}>WORKSPACE</span>

              {workspaceLinks.map((link) => (
                <Link key={link.href} href={link.href}>
                  {link.label}
                </Link>
              ))}
            </div>

            <div className={styles.linkGroup}>
              <span className={styles.groupTitle}>SYSTEM</span>

              {systemLinks.map((link) => (
                <Link key={link.href} href={link.href}>
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* DIVIDER */}
        <div className={styles.divider} />

        {/* BOTTOM BAR */}
        <div className={styles.bottom}>
          <div className={styles.copyright}>
            <span>© {year} MASS</span>
            <span className={styles.dot}>•</span>
            <span>Multi-Agent Smart System</span>
          </div>

          <div className={styles.tagline}>
            <span>One System.</span>
            <span>Every Task.</span>
            <strong>Smarter.</strong>
          </div>
        </div>
      </div>
    </footer>
  );
}