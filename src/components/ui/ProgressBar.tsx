import styles from "./ProgressBar.module.css";

export function ProgressBar({ value, max, label }: { value: number; max: number; label: string }) {
  return (
    <div className={styles.track} role="progressbar" aria-valuemin={0} aria-valuemax={max} aria-valuenow={value} aria-label={label}>
      <span className={styles.fill} style={{ width: `${(value / max) * 100}%` }} />
    </div>
  );
}
