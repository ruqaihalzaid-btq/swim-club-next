import type { Group, Season } from "./types.ts";

/**
 * Seasons and groups. Sample data: replace with the club's real
 * seasons (or load them from an API / CMS) without touching the UI.
 */
export const SEASONS: Season[] = [
  {
    id: "winter",
    name: { en: "Winter Season", ar: "موسم الشتاء" },
    dates: { en: "4 Jan – 26 Mar", ar: "4 يناير – 26 مارس" },
    startDate: { en: "4 Jan", ar: "4 يناير" },
    days: { en: "Sun & Tue", ar: "الأحد والثلاثاء" },
    weeks: 12,
    price: 180,
    status: "open",
  },
  {
    id: "spring",
    name: { en: "Spring Season", ar: "موسم الربيع" },
    dates: { en: "5 Apr – 25 Jun", ar: "5 أبريل – 25 يونيو" },
    startDate: { en: "5 Apr", ar: "5 أبريل" },
    days: { en: "Sun & Tue", ar: "الأحد والثلاثاء" },
    weeks: 12,
    price: 180,
    status: "few",
  },
  {
    id: "summer",
    name: { en: "Summer Splash", ar: "موسم الصيف" },
    dates: { en: "5 Jul – 27 Aug", ar: "5 يوليو – 27 أغسطس" },
    startDate: { en: "5 Jul", ar: "5 يوليو" },
    days: { en: "Mon, Wed & Thu", ar: "الاثنين والأربعاء والخميس" },
    weeks: 8,
    price: 150,
    status: "soon",
  },
];

export const GROUPS: Group[] = [
  {
    id: "starfish",
    name: { en: "Starfish", ar: "نجمة البحر" },
    description: { en: "Ages 3–5 · first splashes", ar: "من 3 إلى 5 سنوات · أول رشّات الماء" },
    emoji: "⭐",
    minAge: 3,
    maxAge: 5,
  },
  {
    id: "dolphins",
    name: { en: "Dolphins", ar: "الدلافين" },
    description: { en: "Ages 6–8 · learn to swim", ar: "من 6 إلى 8 سنوات · تعلّم السباحة" },
    emoji: "🐬",
    minAge: 6,
    maxAge: 8,
  },
  {
    id: "sharks",
    name: { en: "Sharks", ar: "أسماك القرش" },
    description: { en: "Ages 9–12 · strokes & stamina", ar: "من 9 إلى 12 سنة · أنواع السباحة واللياقة" },
    emoji: "🦈",
    minAge: 9,
    maxAge: 12,
  },
];

export const findSeason = (id: string | null) => SEASONS.find((s) => s.id === id) ?? null;
export const findGroup = (id: string | null) => GROUPS.find((g) => g.id === id) ?? null;
export const groupForAge = (age: number) =>
  GROUPS.find((g) => age >= g.minAge && age <= g.maxAge) ?? null;
export const isSeasonBookable = (s: Season) => s.status !== "soon";
