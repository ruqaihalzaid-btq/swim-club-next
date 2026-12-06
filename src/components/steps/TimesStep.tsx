"use client";

import { useEffect, useRef } from "react";
import { useLanguage } from "@/i18n/LanguageProvider";
import { CLUB_RULES } from "@/lib/config";
import { GROUPS } from "@/lib/catalog";
import { placesLeft } from "@/services/availability";
import { useEnrollment } from "@/state/EnrollmentProvider";
import { firstChildWithoutTime, selectActiveChild, selectSeason, timesComplete } from "@/state/enrollment";
import { Button, Chip, SectionLabel } from "@/components/ui";
import { Screen, StepIntro } from "@/components/layout/Screen";
import { ScreenHeader } from "@/components/layout/ScreenHeader";
import { GroupOption } from "@/components/enroll/GroupOption";
import { TimeSlotGrid } from "@/components/enroll/TimeSlotGrid";
import { useChildName } from "./useChildName";
import styles from "./steps.module.css";

const AUTO_ADVANCE_MS = 350;

export function TimesStep() {
  const { t, tx } = useLanguage();
  const { state, dispatch } = useEnrollment();
  const nameOf = useChildName();
  const season = selectSeason(state);
  const child = selectActiveChild(state);
  const advanceTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(advanceTimer.current), []);

  if (!season || !child || child.age === null) return null;
  const index = state.children.indexOf(child);
  const missing = firstChildWithoutTime(state);

  const pickTime = (hour: number) => {
    dispatch({ type: "setTime", childId: child.id, hour });
    // Move on to the next child who still needs a time.
    const next = state.children.find((c) => c.id !== child.id && c.hour === null);
    clearTimeout(advanceTimer.current);
    if (next) advanceTimer.current = setTimeout(() => dispatch({ type: "focusChild", childId: next.id }), AUTO_ADVANCE_MS);
  };

  const slots = child.groupId
    ? CLUB_RULES.classHours.map((hour) => ({ hour, placesLeft: placesLeft(season.id, child.groupId!, hour, state.children, child.id) }))
    : [];

  return (
    <Screen
      scrollKey={`times-${child.id}`}
      header={<ScreenHeader title={t.groupAndTime} step={2} totalSteps={3} onBack={() => dispatch({ type: "back" })} />}
      footer={
        <Button block disabled={!timesComplete(state)} onClick={() => dispatch({ type: "goTo", step: "pay" })}>
          {missing ? t.pickFor(nameOf(missing, state.children.indexOf(missing))) : t.review}
        </Button>
      }
    >
      {state.children.length > 1 ? (
        <div className={styles.tabs} role="tablist">
          {state.children.map((c, i) => (
            <Chip key={c.id} role="tab" aria-selected={c.id === child.id} selected={c.id === child.id} onClick={() => dispatch({ type: "focusChild", childId: c.id })}>
              {nameOf(c, i)} {c.hour !== null ? <span className={styles.check}>✓</span> : null}
            </Chip>
          ))}
        </div>
      ) : null}
      <StepIntro title={t.classOf(nameOf(child, index))} hint={t.classInfo(tx(season.days), CLUB_RULES.maxPerClass)} />
      <SectionLabel>{t.group}</SectionLabel>
      {GROUPS.map((group) => (
        <GroupOption
          key={group.id}
          group={group}
          childAge={child.age!}
          selected={child.groupId === group.id}
          onSelect={() => dispatch({ type: "setGroup", childId: child.id, groupId: group.id })}
        />
      ))}
      <SectionLabel>{t.time}</SectionLabel>
      <TimeSlotGrid slots={slots} selectedHour={child.hour} onSelect={pickTime} />
    </Screen>
  );
}
