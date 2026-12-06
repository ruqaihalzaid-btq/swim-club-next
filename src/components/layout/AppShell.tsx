"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useLanguage } from "@/i18n/LanguageProvider";
import { LanguageToggle } from "./LanguageToggle";
import { LogoMark } from "./Logo";
import styles from "./AppShell.module.css";

interface AppShellProps {
  /** Step list for the side panel (desktop only). */
  steps: { label: string; current: boolean; enabled: boolean; onOpen: () => void }[];
  children: ReactNode;
}

/**
 * Phone: the app fills the screen.
 * Tablet: the app sits in a phone frame.
 * Desktop: side panel + phone frame that tilts in 3D with the mouse.
 */
export function AppShell({ steps, children }: AppShellProps) {
  const { t, dir } = useLanguage();
  const [tilt, setTilt] = useState(true);
  const device = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = device.current;
    if (!el) return;
    if (!tilt) {
      el.style.setProperty("--ry", "0deg");
      el.style.setProperty("--rx", "0deg");
      return;
    }
    const base = dir === "rtl" ? 14 : -14;
    el.style.setProperty("--ry", `${base}deg`);
    el.style.setProperty("--rx", "6deg");
    const onMove = (e: MouseEvent) => {
      const x = e.clientX / window.innerWidth - 0.5;
      const y = e.clientY / window.innerHeight - 0.5;
      el.style.setProperty("--ry", `${base + x * 14}deg`);
      el.style.setProperty("--rx", `${6 - y * 10}deg`);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [tilt, dir]);

  return (
    <div className={styles.stage}>
      <aside className={styles.side}>
        <div className={styles.brand}>
          <LogoMark />
          <span>{t.brand}</span>
        </div>
        <h1 className={styles.sideTitle}>{t.sideTitle}</h1>
        <p className={styles.sideText}>{t.sideText}</p>
        <ol className={styles.steps}>
          {steps.map((s, i) => (
            <li key={s.label}>
              <button type="button" className={s.current ? styles.stepOn : undefined} disabled={!s.enabled} onClick={s.onOpen} aria-current={s.current ? "step" : undefined}>
                {i + 1}. {s.label}
              </button>
            </li>
          ))}
        </ol>
        <div className={styles.sideActions}>
          <button type="button" className={styles.outline} onClick={() => setTilt((v) => !v)} aria-pressed={tilt}>
            {t.view3d(tilt)}
          </button>
          <LanguageToggle variant="outline" />
        </div>
      </aside>
      <div className={styles.deviceWrap}>
        <div ref={device} className={styles.device}>
          <div className={styles.screen}>{children}</div>
          <div className={styles.notch} aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
