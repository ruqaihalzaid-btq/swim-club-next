"use client";

import { useLanguage } from "@/i18n/LanguageProvider";
import { formatMoney } from "@/lib/format";
import { quote } from "@/lib/pricing";
import { useEnrollment } from "@/state/EnrollmentProvider";
import { paymentReady, selectSeason } from "@/state/enrollment";
import { Button } from "@/components/ui";
import { Screen, StepIntro } from "@/components/layout/Screen";
import { ScreenHeader } from "@/components/layout/ScreenHeader";
import { OrderSummary } from "@/components/enroll/OrderSummary";
import { PaymentForm } from "@/components/enroll/PaymentForm";
import { useChildName } from "./useChildName";
import styles from "./steps.module.css";

export function PayStep() {
  const { t, tx } = useLanguage();
  const { state, dispatch, submitPayment } = useEnrollment();
  const nameOf = useChildName();
  const season = selectSeason(state);
  if (!season) return null;

  const price = quote(season.price, state.children.length);
  const { payment } = state;
  const processing = payment.status === "processing";

  return (
    <Screen
      scrollKey="pay"
      header={<ScreenHeader title={t.pay} step={3} totalSteps={3} onBack={() => dispatch({ type: "back" })} />}
      footer={
        <>
          {payment.status === "failed" ? <p className={styles.error} role="alert">{t.paymentFailed}</p> : null}
          <Button block disabled={!paymentReady(state)} onClick={submitPayment} aria-busy={processing} hint={`${t.kids(state.children.length)} · ${tx(season.name)}`}>
            {processing ? t.paying : t.payAmount(formatMoney(price.total))}
          </Button>
        </>
      }
    >
      <StepIntro title={t.checkAndPay} hint={`${tx(season.name)} · ${tx(season.dates)} · ${t.weeks(season.weeks)}`} />
      <OrderSummary season={season} childList={state.children} quote={price} displayName={nameOf} />
      <PaymentForm
        phone={payment.phone}
        method={payment.method}
        card={payment.card}
        onPhone={(phone) => dispatch({ type: "setPhone", phone })}
        onMethod={(method) => dispatch({ type: "setPaymentMethod", method })}
        onCard={(field, value) => dispatch({ type: "setCard", field, value })}
      />
    </Screen>
  );
}
