"use client";

import { useLanguage } from "@/i18n/LanguageProvider";
import type { CardDetails, PaymentMethod } from "@/lib/types";
import { Chip, SectionLabel, TextField } from "@/components/ui";
import styles from "./PaymentForm.module.css";

interface PaymentFormProps {
  phone: string;
  method: PaymentMethod;
  card: CardDetails;
  onPhone: (phone: string) => void;
  onMethod: (method: PaymentMethod) => void;
  onCard: (field: keyof CardDetails, value: string) => void;
}

export function PaymentForm({ phone, method, card, onPhone, onMethod, onCard }: PaymentFormProps) {
  const { t } = useLanguage();
  return (
    <div>
      <SectionLabel>{t.mobile}</SectionLabel>
      <TextField label={t.mobile} type="tel" inputMode="tel" autoComplete="tel" placeholder={t.mobilePlaceholder} value={phone} onChange={(e) => onPhone(e.target.value)} />

      <SectionLabel>{t.payWith}</SectionLabel>
      <div className={styles.methods} role="group" aria-label={t.payWith}>
        <Chip selected={method === "card"} onClick={() => onMethod("card")}>{t.card}</Chip>
        <Chip selected={method === "wallet"} onClick={() => onMethod("wallet")}>{t.wallet}</Chip>
      </div>

      {method === "card" ? (
        <div className={styles.card}>
          <TextField className={styles.wide} label={t.cardNumber} placeholder={t.cardNumber} inputMode="numeric" autoComplete="cc-number" value={card.number} onChange={(e) => onCard("number", e.target.value)} />
          <TextField label={t.expiry} placeholder={t.expiry} inputMode="numeric" autoComplete="cc-exp" value={card.expiry} onChange={(e) => onCard("expiry", e.target.value)} />
          <TextField label={t.cvc} placeholder={t.cvc} inputMode="numeric" autoComplete="cc-csc" value={card.cvc} onChange={(e) => onCard("cvc", e.target.value)} />
        </div>
      ) : null}
      <p className={styles.notice}>{t.demoNotice}</p>
    </div>
  );
}
