"use client";

import { useLanguage } from "@/i18n/LanguageProvider";
import { IconButton, ProgressBar } from "@/components/ui";
import { LanguageToggle } from "./LanguageToggle";
import styles from "./ScreenHeader.module.css";

interface ScreenHeaderProps {
  title: string;
  step: number;
  totalSteps: number;
  onBack: () => void;
}

export function ScreenHeader({ title, step, totalSteps, onBack }: ScreenHeaderProps) {
  const { t, dir } = useLanguage();
  return (
    <header className={styles.header}>
      <div className={styles.row}>
        <IconButton label={t.back} onClick={onBack}>
          {dir === "rtl" ? "›" : "‹"}
        </IconButton>
        <h1 className={styles.title}>{title}</h1>
        <span className={styles.count}>{t.stepOf(step, totalSteps)}</span>
        <LanguageToggle />
      </div>
      <ProgressBar value={step} max={totalSteps} label={t.stepOf(step, totalSteps)} />
    </header>
  );
}
