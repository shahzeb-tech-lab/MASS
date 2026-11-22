"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

import Sidebar from "./Sidebar";
import Header from "./Header";
import Footer from "./Footer";

import FloatingMASS from "@/components/assistant/FloatingMASS";

import styles from "./AppShell.module.css";

interface AppShellProps {
  children: React.ReactNode;
}

export default function AppShell({
  children,
}: AppShellProps) {
  const pathname = usePathname();

  const [collapsed, setCollapsed] =
    useState(false);

  const [mobileOpen, setMobileOpen] =
    useState(false);

  const isAppRoute =
    pathname.startsWith("/dashboard") ||
    pathname.startsWith("/assistant") ||
    pathname.startsWith("/inbox") ||
    pathname.startsWith("/tasks") ||
    pathname.startsWith("/automations") ||
    pathname.startsWith("/integrations") ||
    pathname.startsWith("/notifications") ||
    pathname.startsWith("/ai-actions") ||
    pathname.startsWith("/rag-memory") ||
    pathname.startsWith("/settings");

  const isAssistantPage =
    pathname === "/assistant";

  /* -------------------------------------------------------
     Close mobile navigation after route change
     ------------------------------------------------------- */

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  /* -------------------------------------------------------
     Lock body scroll when mobile sidebar is open
     ------------------------------------------------------- */

  useEffect(() => {
    if (!mobileOpen) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  /* -------------------------------------------------------
     Escape closes mobile navigation
     ------------------------------------------------------- */

  useEffect(() => {
    if (!mobileOpen) {
      return;
    }

    const handleKeyDown = (
      event: KeyboardEvent,
    ) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };

    window.addEventListener(
      "keydown",
      handleKeyDown,
    );

    return () => {
      window.removeEventListener(
        "keydown",
        handleKeyDown,
      );
    };
  }, [mobileOpen]);

  /* -------------------------------------------------------
     Landing / welcome page
     ------------------------------------------------------- */

  if (!isAppRoute) {
    return <>{children}</>;
  }

  /* -------------------------------------------------------
     Application shell
     ------------------------------------------------------- */

  return (
    <div
      className={`${styles.shell} ${
        collapsed
          ? styles.sidebarCollapsed
          : styles.sidebarExpanded
      }`}
      data-mobile-sidebar-open={
        mobileOpen ? "true" : "false"
      }
    >
      {/* ===================================================
          MOBILE BACKDROP
          =================================================== */}

      {mobileOpen && (
        <button
          type="button"
          className={styles.mobileBackdrop}
          aria-label="Close navigation"
          onClick={() =>
            setMobileOpen(false)
          }
        />
      )}

      {/* ===================================================
          SIDEBAR
          =================================================== */}

      <Sidebar
        collapsed={collapsed}
        mobileOpen={mobileOpen}
        onToggle={() =>
          setCollapsed(
            (current) => !current,
          )
        }
        onMobileClose={() =>
          setMobileOpen(false)
        }
      />

      {/* ===================================================
          HEADER
          =================================================== */}

      <Header
        collapsed={collapsed}
        onMenuClick={() =>
          setMobileOpen(
            (current) => !current,
          )
        }
        mobileMenuOpen={mobileOpen}
      />

      {/* ===================================================
          MAIN CONTENT
          =================================================== */}

      <main className={styles.main}>
        <div className={styles.content}>
          {children}
        </div>

        {!isAssistantPage && <Footer />}
      </main>

      {/* ===================================================
          FLOATING MASS
          =================================================== */}

      <FloatingMASS />
    </div>
  );
}
