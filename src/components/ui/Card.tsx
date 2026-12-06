import type { HTMLAttributes, ReactNode } from "react";
import styles from "./Card.module.css";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  selected?: boolean;
  disabled?: boolean;
  /** When given, the card is a real button (keyboard + screen reader friendly). */
  onSelect?: () => void;
  children: ReactNode;
}

export function Card({ selected, disabled, onSelect, className, children, ...rest }: CardProps) {
  const cls = [styles.card, onSelect && styles.interactive, selected && styles.selected, disabled && styles.disabled, className]
    .filter(Boolean)
    .join(" ");
  if (onSelect) {
    return (
      <button type="button" className={cls} onClick={onSelect} disabled={disabled} aria-pressed={selected}>
        {children}
      </button>
    );
  }
  return (
    <div className={cls} {...rest}>
      {children}
    </div>
  );
}
