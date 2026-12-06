import { CLUB_RULES } from "./config.ts";
import type { Lang } from "./types.ts";

/** Money always uses Western digits so prices read the same in both languages. */
export function formatMoney(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: CLUB_RULES.currency,
    minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatHour(hour24: number, lang: Lang): string {
  const h = hour24 % 12 || 12;
  const suffix = lang === "ar" ? (hour24 < 12 ? "ص" : "م") : hour24 < 12 ? "AM" : "PM";
  return `${h} ${suffix}`;
}
