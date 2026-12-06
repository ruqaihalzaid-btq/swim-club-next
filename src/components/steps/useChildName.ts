"use client";

import { useCallback } from "react";
import { useLanguage } from "@/i18n/LanguageProvider";
import type { ChildDraft } from "@/lib/types";

/** "Sara", or "Child 2" while the name is still empty. */
export function useChildName() {
  const { t } = useLanguage();
  return useCallback((child: ChildDraft, index: number) => child.name.trim() || t.childFallback(index + 1), [t]);
}
