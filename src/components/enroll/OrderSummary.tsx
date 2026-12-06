"use client";

import { useLanguage } from "@/i18n/LanguageProvider";
import { findGroup } from "@/lib/catalog";
import { formatHour, formatMoney } from "@/lib/format";
import type { Quote } from "@/lib/pricing";
import type { ChildDraft, Season } from "@/lib/types";
import { Card } from "@/components/ui";
import styles from "./OrderSummary.module.css";

interface OrderSummaryProps {
  season: Season;
  childList: ChildDraft[];
  quote: Quote;
  displayName: (child: ChildDraft, index: number) => string;
}

export function OrderSummary({ season, childList, quote, displayName }: OrderSummaryProps) {
  const { t, tx, lang } = useLanguage();
  return (
    <Card>
      <ul className={styles.lines}>
        {childList.map((child, i) => {
          const group = findGroup(child.groupId);
          return (
            <li key={child.id} className={styles.line}>
              <div>
                <div className={styles.who}>{group?.emoji} {displayName(child, i)}</div>
                <div className={styles.sub}>
                  {group ? tx(group.name) : ""} · {tx(season.days)} · {child.hour !== null ? formatHour(child.hour, lang) : ""}
                </div>
              </div>
              <span>{formatMoney(quote.lines[i]?.price ?? season.price)}</span>
            </li>
          );
        })}
        {quote.discount > 0 ? (
          <li className={`${styles.line} ${styles.discount}`}>
            <span>{t.siblingDiscount}</span>
            <span>−{formatMoney(quote.discount)}</span>
          </li>
        ) : null}
      </ul>
      <div className={styles.total}>
        <span>{t.total}</span>
        <b>{formatMoney(quote.total)}</b>
      </div>
    </Card>
  );
}
