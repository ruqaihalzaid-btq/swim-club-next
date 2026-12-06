"use client";

import { forwardRef, useId } from "react";
import { useLanguage } from "@/i18n/LanguageProvider";
import { AGES } from "@/lib/config";
import type { ChildDraft } from "@/lib/types";
import { Card, Chip, IconButton, TextField } from "@/components/ui";
import styles from "./ChildCard.module.css";

const AVATARS = ["🐠", "🐙", "🦀", "🐳", "🐢"];

interface ChildCardProps {
  child: ChildDraft;
  index: number;
  canRemove: boolean;
  onRename: (name: string) => void;
  onAge: (age: number) => void;
  onRemove: () => void;
}

export const ChildCard = forwardRef<HTMLInputElement, ChildCardProps>(function ChildCard(
  { child, index, canRemove, onRename, onAge, onRemove },
  nameRef,
) {
  const { t } = useLanguage();
  const ageLabelId = useId();
  return (
    <Card className={styles.card}>
      <div className={styles.top}>
        <span className={styles.avatar} aria-hidden="true">{AVATARS[index % AVATARS.length]}</span>
        <TextField
          ref={nameRef}
          className={styles.name}
          label={t.childLabel(index + 1)}
          placeholder={t.childNamePlaceholder}
          value={child.name}
          onChange={(e) => onRename(e.target.value)}
          autoComplete="off"
          enterKeyHint="next"
        />
        {canRemove ? <IconButton label={t.remove} tone="danger" onClick={onRemove}>✕</IconButton> : null}
      </div>
      <p className={styles.ageLabel} id={ageLabelId}>{t.age}</p>
      <div className={styles.ages} role="group" aria-labelledby={ageLabelId}>
        {AGES.map((age) => (
          <Chip key={age} shape="circle" selected={child.age === age} onClick={() => onAge(age)}>{age}</Chip>
        ))}
      </div>
    </Card>
  );
});
