"use client";

import { useLanguage } from "@/i18n/LanguageProvider";
import { isSeasonBookable } from "@/lib/catalog";
import { formatMoney } from "@/lib/format";
import type { Season, SeasonStatus } from "@/lib/types";
import { Badge, Card, type BadgeTone } from "@/components/ui";
import styles from "./SeasonCard.module.css";

const TONE: Record<SeasonStatus, BadgeTone> = { open: "success", few: "warning", soon: "neutral" };

export function SeasonCard({ season, onSelect }: { season: Season; onSelect: (id: string) => void }) {
  const { t, tx } = useLanguage();
  return (
    <Card className={styles.card} onSelect={() => onSelect(season.id)} disabled={!isSeasonBookable(season)}>
      <span className={styles.thumb} aria-hidden="true"><i>{t.weeksShort(season.weeks)}</i></span>
      <span className={styles.info}>
        <span className={styles.name}>{tx(season.name)}</span>
        <span className={styles.meta}>{tx(season.dates)}<br />{tx(season.days)}</span>
        <Badge tone={TONE[season.status]}>{t.status[season.status]}</Badge>
      </span>
      <span className={styles.price}>{formatMoney(season.price)}<small>{t.perChild}</small></span>
    </Card>
  );
}
