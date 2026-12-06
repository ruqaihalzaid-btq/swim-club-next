"use client";

import { useLanguage } from "@/i18n/LanguageProvider";
import { Button } from "@/components/ui";
import { LanguageToggle } from "./LanguageToggle";
import { LogoMark } from "./Logo";
import styles from "./AppNav.module.css";

export function AppNav({ onEnroll }: { onEnroll: () => void }) {
  const { t } = useLanguage();
  return (
    <header className={styles.nav}>
      <div className={styles.logo}>
        <LogoMark />
        <span>{t.logo}</span>
      </div>
      <LanguageToggle />
      <Button size="sm" onClick={onEnroll}>
        {t.enroll}
      </Button>
    </header>
  );
}
