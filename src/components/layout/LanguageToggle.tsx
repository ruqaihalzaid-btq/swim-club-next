"use client";

import { useLanguage } from "@/i18n/LanguageProvider";
import styles from "./LanguageToggle.module.css";

export function LanguageToggle({ variant = "solid" }: { variant?: "solid" | "outline" }) {
  const { t, toggleLang } = useLanguage();
  return (
    <button type="button" className={`${styles.toggle} ${styles[variant]}`} onClick={toggleLang} aria-label={t.otherLangLabel}>
      {t.otherLang}
    </button>
  );
}
