import type { ReactNode } from "react";

import styles from "./Layout.module.css";

interface PageContainerProps {
  children: ReactNode;
  className?: string;
}

export default function PageContainer({
  children,
  className = "",
}: PageContainerProps) {
  return (
    <div
      className={`${styles.pageContainer} ${className}`}
    >
      {children}
    </div>
  );
}