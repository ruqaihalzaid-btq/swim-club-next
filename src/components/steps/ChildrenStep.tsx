"use client";

import { useEffect, useRef } from "react";
import { useLanguage } from "@/i18n/LanguageProvider";
import { useEnrollment } from "@/state/EnrollmentProvider";
import { canAddChild, childrenComplete, selectSeason } from "@/state/enrollment";
import { Button } from "@/components/ui";
import { Screen, StepIntro } from "@/components/layout/Screen";
import { ScreenHeader } from "@/components/layout/ScreenHeader";
import { ChildCard } from "@/components/enroll/ChildCard";
import styles from "./steps.module.css";

export function ChildrenStep() {
  const { t, tx } = useLanguage();
  const { state, dispatch } = useEnrollment();
  const season = selectSeason(state);
  const nameInputs = useRef(new Map<string, HTMLInputElement>());
  const previousCount = useRef(state.children.length);

  // When a child is added, put the cursor in their name box.
  useEffect(() => {
    if (state.children.length > previousCount.current) {
      const last = state.children[state.children.length - 1];
      nameInputs.current.get(last.id)?.focus();
    }
    previousCount.current = state.children.length;
  }, [state.children]);

  if (!season) return null;

  return (
    <Screen
      scrollKey="children"
      header={<ScreenHeader title={t.who} step={1} totalSteps={3} onBack={() => dispatch({ type: "back" })} />}
      footer={
        <Button block disabled={!childrenComplete(state)} onClick={() => dispatch({ type: "goTo", step: "times" })}>
          {t.nextTimes}
        </Button>
      }
    >
      <StepIntro title={t.who} hint={`${tx(season.name)} · ${tx(season.dates)}`} />
      {state.children.map((child, index) => (
        <ChildCard
          key={child.id}
          ref={(el) => {
            if (el) nameInputs.current.set(child.id, el);
            else nameInputs.current.delete(child.id);
          }}
          child={child}
          index={index}
          canRemove={state.children.length > 1}
          onRename={(name) => dispatch({ type: "renameChild", childId: child.id, name })}
          onAge={(age) => dispatch({ type: "setAge", childId: child.id, age })}
          onRemove={() => dispatch({ type: "removeChild", childId: child.id })}
        />
      ))}
      {canAddChild(state) ? (
        <button type="button" className={styles.add} onClick={() => dispatch({ type: "addChild" })}>
          {t.addChild} <span className={styles.tag}>{t.save}</span>
        </button>
      ) : null}
    </Screen>
  );
}
