import type { ButtonHTMLAttributes } from "react";
import styles from "./Chip.module.css";

interface ChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  selected?: boolean;
  shape?: "pill" | "circle";
}

/** A toggle button: ages, child tabs, payment method, time slots all build on it. */
export function Chip({ selected, shape = "pill", className, type = "button", ...rest }: ChipProps) {
  const cls = [styles.chip, styles[shape], selected && styles.selected, className].filter(Boolean).join(" ");
  return <button type={type} className={cls} aria-pressed={selected} {...rest} />;
}
