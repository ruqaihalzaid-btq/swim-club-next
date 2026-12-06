import type { ButtonHTMLAttributes } from "react";
import styles from "./IconButton.module.css";

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  tone?: "default" | "danger";
}

export function IconButton({ label, tone = "default", className, type = "button", ...rest }: IconButtonProps) {
  return <button type={type} aria-label={label} title={label} className={[styles.icon, styles[tone], className].filter(Boolean).join(" ")} {...rest} />;
}
