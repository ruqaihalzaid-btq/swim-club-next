import type { ReactNode } from "react";
import styles from "./Badge.module.css";

export type BadgeTone = "success" | "warning" | "neutral";

export function Badge({ tone = "neutral", children }: { tone?: BadgeTone; children: ReactNode }) {
  return <span className={`${styles.badge} ${styles[tone]}`}>{children}</span>;
}

/** Outlined pill used as a section heading ("Seasons", "Group", "Time"). */
export function SectionLabel({ children, id }: { children: ReactNode; id?: string }) {
  return (
    <h3 id={id} className={styles.label}>
      {children}
    </h3>
  );
}
