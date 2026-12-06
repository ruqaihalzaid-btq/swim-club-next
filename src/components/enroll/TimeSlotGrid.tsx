"use client";

import { useLanguage } from "@/i18n/LanguageProvider";
import { formatHour } from "@/lib/format";
import styles from "./TimeSlotGrid.module.css";

export interface TimeSlot {
  hour: number;
  placesLeft: number;
}

interface TimeSlotGridProps {
  slots: TimeSlot[];
  selectedHour: number | null;
  onSelect: (hour: number) => void;
}

const tone = (left: number) => (left <= 0 ? styles.full : left <= 3 ? styles.low : styles.ok);

export function TimeSlotGrid({ slots, selectedHour, onSelect }: TimeSlotGridProps) {
  const { t, lang } = useLanguage();
  return (
    <div className={styles.grid}>
      {slots.map(({ hour, placesLeft }) => {
        const selected = hour === selectedHour;
        return (
          <button
            key={hour}
            type="button"
            className={[styles.slot, selected && styles.selected].filter(Boolean).join(" ")}
            disabled={placesLeft <= 0 && !selected}
            aria-pressed={selected}
            onClick={() => onSelect(hour)}
          >
            <b>{formatHour(hour, lang)}</b>
            <span className={tone(placesLeft)}>{placesLeft <= 0 ? t.full : t.left(placesLeft)}</span>
          </button>
        );
      })}
    </div>
  );
}
