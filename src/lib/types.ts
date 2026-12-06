export type Lang = "en" | "ar";

/** A piece of text in every supported language. */
export type Localized = Record<Lang, string>;

export type SeasonStatus = "open" | "few" | "soon";

export interface Season {
  id: string;
  name: Localized;
  dates: Localized;
  /** First class day, shown on the booking ticket. */
  startDate: Localized;
  days: Localized;
  weeks: number;
  /** Price per child for the whole season, in whole currency units. */
  price: number;
  status: SeasonStatus;
}

export interface Group {
  id: string;
  name: Localized;
  description: Localized;
  emoji: string;
  minAge: number;
  maxAge: number;
}

export interface ChildDraft {
  /** Stable id so React keys survive add/remove. */
  id: string;
  name: string;
  age: number | null;
  groupId: string | null;
  hour: number | null;
}

export type PaymentMethod = "card" | "wallet";

export interface CardDetails {
  number: string;
  expiry: string;
  cvc: string;
}
