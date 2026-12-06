import { forwardRef, useId, type InputHTMLAttributes } from "react";
import styles from "./TextField.module.css";

interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  /** Read by screen readers; shown only when `showLabel` is set. */
  label: string;
  showLabel?: boolean;
}

export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(function TextField(
  { label, showLabel, className, ...rest },
  ref,
) {
  const id = useId();
  return (
    <div className={[styles.field, className].filter(Boolean).join(" ")}>
      <label htmlFor={id} className={showLabel ? styles.label : "visually-hidden"}>
        {label}
      </label>
      <input ref={ref} id={id} className={styles.input} {...rest} />
    </div>
  );
});
