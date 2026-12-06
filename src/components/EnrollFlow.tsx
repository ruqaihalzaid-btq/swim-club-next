"use client";

import type { ComponentType } from "react";
import { useLanguage } from "@/i18n/LanguageProvider";
import { useEnrollment } from "@/state/EnrollmentProvider";
import { STEPS, canOpenStep, type Step } from "@/state/enrollment";
import { AppShell } from "./layout/AppShell";
import { SeasonStep } from "./steps/SeasonStep";
import { ChildrenStep } from "./steps/ChildrenStep";
import { TimesStep } from "./steps/TimesStep";
import { PayStep } from "./steps/PayStep";
import { DoneStep } from "./steps/DoneStep";

/** Add a step: add it to STEPS in state/enrollment.ts and map it here. */
const SCREENS: Record<Step, ComponentType> = {
  season: SeasonStep,
  children: ChildrenStep,
  times: TimesStep,
  pay: PayStep,
  done: DoneStep,
};

export function EnrollFlow() {
  const { t } = useLanguage();
  const { state, dispatch } = useEnrollment();
  const Current = SCREENS[state.step];

  const steps = STEPS.map((step, i) => ({
    label: t.steps[i],
    current: step === state.step,
    enabled: canOpenStep(state, step),
    onOpen: () => dispatch({ type: "goTo", step }),
  }));

  return (
    <AppShell steps={steps}>
      <Current />
    </AppShell>
  );
}
