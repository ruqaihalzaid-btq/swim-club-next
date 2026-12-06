"use client";

import { useLanguage } from "@/i18n/LanguageProvider";
import type { Group } from "@/lib/types";
import { Card } from "@/components/ui";
import styles from "./GroupOption.module.css";

interface GroupOptionProps {
  group: Group;
  childAge: number;
  selected: boolean;
  onSelect: () => void;
}

export function GroupOption({ group, childAge, selected, onSelect }: GroupOptionProps) {
  const { t, tx } = useLanguage();
  const fits = childAge >= group.minAge && childAge <= group.maxAge;
  return (
    <Card className={styles.option} selected={selected} disabled={!fits} onSelect={onSelect}>
      <span className={styles.icon} aria-hidden="true">{group.emoji}</span>
      <span className={styles.text}>
        <span className={styles.name}>{tx(group.name)}</span>
        <span className={styles.desc}>{tx(group.description)}</span>
      </span>
      {fits ? <span className={styles.fit}>{t.ageFits(childAge)}</span> : null}
    </Card>
  );
}
