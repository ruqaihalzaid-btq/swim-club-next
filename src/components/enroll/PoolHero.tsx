"use client";

import { useLanguage } from "@/i18n/LanguageProvider";
import styles from "./PoolHero.module.css";

const TOP = [118, 222], BOTTOM = [-90, 430], Y_TOP = 128, Y_BOTTOM = 330, LANES = 6;

const ropes = Array.from({ length: LANES - 1 }, (_, i) => {
  const k = i + 1;
  return { x1: TOP[0] + ((TOP[1] - TOP[0]) * k) / LANES, x2: BOTTOM[0] + ((BOTTOM[1] - BOTTOM[0]) * k) / LANES, color: k % 2 ? "#e2483d" : "#ffd23f" };
});
const ripples = Array.from({ length: 14 }, (_, r) => ({
  y: 138 + r * r * 1.05 + r * 4,
  amp: 1 + r * 0.35,
  width: 0.8 + r * 0.12,
  opacity: 0.12 + r * 0.012,
}));

/** Open-air pool by the sea, drawn in SVG so it is sharp at any size and costs no image download. */
function PoolArt() {
  return (
    <svg className={styles.art} viewBox="0 0 340 330" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="ph-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5fb4e6" /><stop offset="1" stopColor="#d9f0fb" /></linearGradient>
        <linearGradient id="ph-sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2c7fb8" /><stop offset="1" stopColor="#1a6aa3" /></linearGradient>
        <linearGradient id="ph-water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2bb3e8" /><stop offset=".5" stopColor="#1597d6" /><stop offset="1" stopColor="#0a5d95" /></linearGradient>
        <radialGradient id="ph-sun"><stop offset="0" stopColor="#fffbe6" /><stop offset=".35" stopColor="#fff3b0" stopOpacity=".9" /><stop offset="1" stopColor="#fff3b0" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width="340" height="112" fill="url(#ph-sky)" />
      <circle cx="250" cy="92" r="46" fill="url(#ph-sun)" />
      <path d="M0 70 q30 -10 60 0 q20 -8 40 0 h-100z" fill="#fff" opacity=".7" />
      <rect y="100" width="340" height="18" fill="url(#ph-sea)" />
      <path d="M200 104 h90 M215 110 h60" stroke="#fff6c8" strokeWidth="1.5" opacity=".7" />
      <rect y="116" width="340" height="214" fill="#ecd6ae" />
      <polygon points={`${TOP[0] - 6},${Y_TOP - 6} ${TOP[1] + 6},${Y_TOP - 6} ${BOTTOM[1] + 30},${Y_BOTTOM} ${BOTTOM[0] - 30},${Y_BOTTOM}`} fill="#f7e8c9" />
      <polygon points={`${TOP[0]},${Y_TOP} ${TOP[1]},${Y_TOP} ${BOTTOM[1]},${Y_BOTTOM} ${BOTTOM[0]},${Y_BOTTOM}`} fill="url(#ph-water)" />
      <g className={styles.ripple}>
        {ripples.map((r) => (
          <path key={r.y} d={`M-40 ${r.y} q 15 -${r.amp} 30 0` + " t 30 0".repeat(13)} stroke="#fff" strokeWidth={r.width} fill="none" opacity={r.opacity} />
        ))}
      </g>
      {ropes.map((r) => (
        <g key={r.x1}>
          <line x1={r.x1} y1={Y_TOP} x2={r.x2} y2={Y_BOTTOM} stroke="#fff" strokeWidth="3" strokeDasharray="7 7" opacity=".9" />
          <line x1={r.x1} y1={Y_TOP} x2={r.x2} y2={Y_BOTTOM} stroke={r.color} strokeWidth="3" strokeDasharray="7 7" strokeDashoffset="7" />
        </g>
      ))}
    </svg>
  );
}

export function PoolHero({ onPickSeason }: { onPickSeason: () => void }) {
  const { t } = useLanguage();
  return (
    <section className={styles.hero} aria-label={t.brand}>
      <PoolArt />
      <div className={styles.shade} />
      <ul className={styles.facts}>
        {t.heroFacts.map((f) => <li key={f}>{f}</li>)}
      </ul>
      <h2 className={styles.title}>
        {t.heroTitle.map((line) => <span key={line}>{line}</span>)}
      </h2>
      <div className={styles.glass}>
        <b>10</b>
        <span>{t.maxKids[0]}<br />{t.maxKids[1]}</span>
        <button type="button" className={styles.go} onClick={onPickSeason}>{t.pickSeason}</button>
      </div>
    </section>
  );
}
