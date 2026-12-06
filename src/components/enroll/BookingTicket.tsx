import type { ReactNode } from "react";
import styles from "./BookingTicket.module.css";

export function BookingTicket({ icon, title, detail }: { icon: string; title: ReactNode; detail: ReactNode }) {
  return (
    <div className={styles.ticket}>
      <span className={styles.icon} aria-hidden="true">{icon}</span>
      <span>
        <b>{title}</b>
        <span className={styles.detail}>{detail}</span>
      </span>
    </div>
  );
}
