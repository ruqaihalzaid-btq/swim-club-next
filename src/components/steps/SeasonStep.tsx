"use client";

import { useLanguage } from "@/i18n/LanguageProvider";
import { SEASONS } from "@/lib/catalog";
import { useEnrollment } from "@/state/EnrollmentProvider";
import { SectionLabel } from "@/components/ui";
import { AppNav } from "@/components/layout/AppNav";
import { Screen } from "@/components/layout/Screen";
import { PoolHero } from "@/components/enroll/PoolHero";
import { SeasonCard } from "@/components/enroll/SeasonCard";
import styles from "./steps.module.css";

const SEASONS_ID = "seasons";

export function SeasonStep() {
  const { t } = useLanguage();
  const { dispatch } = useEnrollment();
  const scrollToSeasons = () => document.getElementById(SEASONS_ID)?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <Screen scrollKey="season" header={<AppNav onEnroll={scrollToSeasons} />}>
      <PoolHero onPickSeason={scrollToSeasons} />
      <p className={styles.intro}>
        {t.introLead} <b>{t.introBold}</b>
      </p>
      <SectionLabel id={SEASONS_ID}>{t.seasons}</SectionLabel>
      {SEASONS.map((season) => (
        <SeasonCard key={season.id} season={season} onSelect={(seasonId) => dispatch({ type: "selectSeason", seasonId })} />
      ))}
      <div className={styles.deal}>
        <b>−10%</b>
        <span>{t.deal}</span>
      </div>
    </Screen>
  );
}
