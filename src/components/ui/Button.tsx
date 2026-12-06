import type { ButtonHTMLAttributes, ReactNode } from "react";
import styles from "./Button.module.css";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "ghost";
  size?: "md" | "sm";
  block?: boolean;
  /** Small second line under the label, e.g. "2 children · Winter Season". */
  hint?: ReactNode;
}

export function Button({ variant = "primary", size = "md", block, hint, className, children, type = "button", ...rest }: ButtonProps) {
  const cls = [styles.button, styles[variant], styles[size], block && styles.block, className].filter(Boolean).join(" ");
  return (
    <button type={type} className={cls} {...rest}>
      <span>{children}</span>
      {hint ? <small className={styles.hint}>{hint}</small> : null}
    </button>
  );
}
