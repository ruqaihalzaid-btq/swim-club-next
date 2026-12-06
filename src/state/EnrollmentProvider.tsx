"use client";

import { createContext, useCallback, useContext, useMemo, useReducer, useRef, type Dispatch, type ReactNode } from "react";
import { CLUB_RULES } from "@/lib/config";
import { quote } from "@/lib/pricing";
import { paymentProvider } from "@/services/payment";
import {
  createInitialState,
  enrollmentReducer,
  paymentReady,
  selectSeason,
  type EnrollmentAction,
  type EnrollmentState,
} from "./enrollment";

interface EnrollmentContextValue {
  state: EnrollmentState;
  dispatch: Dispatch<EnrollmentAction>;
  /** Charges through the payment provider; safe against double taps. */
  submitPayment: () => Promise<void>;
}

const EnrollmentContext = createContext<EnrollmentContextValue | null>(null);

export function EnrollmentProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(enrollmentReducer, undefined, createInitialState);

  const inFlight = useRef(false); // blocks a second tap before React re-renders

  const submitPayment = useCallback(async () => {
    const season = selectSeason(state);
    if (!season || !paymentReady(state) || inFlight.current) return;
    inFlight.current = true;
    dispatch({ type: "paymentStarted" });
    const result = await paymentProvider.charge({
      amount: quote(season.price, state.children.length).total,
      currency: CLUB_RULES.currency,
      method: state.payment.method,
      phone: state.payment.phone,
      description: `${season.id}: ${state.children.length} child(ren)`,
    });
    inFlight.current = false;
    dispatch(result.ok ? { type: "paymentSucceeded", reference: result.reference } : { type: "paymentFailed" });
  }, [state]);

  const value = useMemo(() => ({ state, dispatch, submitPayment }), [state, submitPayment]);
  return <EnrollmentContext.Provider value={value}>{children}</EnrollmentContext.Provider>;
}

export function useEnrollment() {
  const ctx = useContext(EnrollmentContext);
  if (!ctx) throw new Error("useEnrollment must be used inside <EnrollmentProvider>");
  return ctx;
}
