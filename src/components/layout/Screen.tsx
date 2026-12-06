"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styles from "./Screen.module.css";

interface ScreenProps {
  header?: ReactNode;
  footer?: ReactNode;
  /** Changes when the step changes, so the page scrolls back to the top. */
  scrollKey: string;
  children: ReactNode;
}

/** One app screen: fixed header, scrolling content, footer kept in thumb reach. */
export function Screen({ header, footer, scrollKey, children }: ScreenProps) {
  const body = useRef<HTMLDivElement>(null);
  useEffect(() => {
    body.current?.scrollTo({ top: 0 });
  }, [scrollKey]);
  return (
    <div className={styles.screen}>
      {header}
      <main ref={body} className={styles.body} key={scrollKey}>
        {children}
      </main>
      {footer ? <div className={styles.footer}>{footer}</div> : null}
    </div>
  );
}

export function StepIntro({ title, hint }: { title: ReactNode; hint?: ReactNode }) {
  return (
    <>
      <h2 className={styles.title}>{title}</h2>
      {hint ? <p className={styles.hint}>{hint}</p> : null}
    </>
  );
}
