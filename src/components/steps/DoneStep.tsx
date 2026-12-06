"use client";

import { useState } from "react";
import { useLanguage } from "@/i18n/LanguageProvider";
import { findGroup } from "@/lib/catalog";
import { formatHour, formatMoney } from "@/lib/format";
import { quote } from "@/lib/pricing";
import { useEnrollment } from "@/state/EnrollmentProvider";
import { selectSeason } from "@/state/enrollment";
import { Button } from "@/components/ui";
import { Screen } from "@/components/layout/Screen";
import { BookingTicket } from "@/components/enroll/BookingTicket";
import { useChildName } from "./useChildName";
import styles from "./steps.module.css";

export function DoneStep() {
  const { t, tx, lang } = useLanguage();
  const { state, dispatch } = useEnrollment();
  const nameOf = useChildName();
  const [addedToCalendar, setAddedToCalendar] = useState(false);
  const season = selectSeason(state);
  if (!season) return null;

  return (
    <Screen scrollKey="done">
      <div className={styles.done}>
        <div className={styles.bigCheck} aria-hidden="true">✓</div>
        <h2>{t.allSet}</h2>
        <p role="status">{t.paid(formatMoney(quote(season.price, state.children.length).total), state.payment.phone)}</p>
        {state.children.map((child, i) => {
          const group = findGroup(child.groupId);
          return (
            <BookingTicket
              key={child.id}
              icon={group?.emoji ?? "🏊"}
              title={`${nameOf(child, i)} · ${group ? tx(group.name) : ""}`}
              detail={t.ticket(tx(season.days), child.hour !== null ? formatHour(child.hour, lang) : "", tx(season.startDate))}
            />
          );
        })}
        <div className={styles.actions}>
          <Button variant="ghost" block onClick={() => setAddedToCalendar(true)}>
            {addedToCalendar ? t.addedToCalendar : t.addToCalendar}
          </Button>
          <Button block onClick={() => dispatch({ type: "reset" })}>
            {t.done}
          </Button>
        </div>
      </div>
    </Screen>
  );
}
