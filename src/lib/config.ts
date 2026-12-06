/** Club rules. Change them here and the whole app follows. */
export const CLUB_RULES = {
  maxPerClass: 10,
  /** Discount on every child after the first (0.1 = 10%). */
  siblingDiscount: 0.1,
  maxChildrenPerBooking: 5,
  minAge: 3,
  maxAge: 12,
  /** Class start hours (24h). The last class starts at 17:00 and ends at 18:00. */
  classHours: [7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17],
  classLengthHours: 1,
  currency: "USD",
} as const;

export const AGES: number[] = Array.from(
  { length: CLUB_RULES.maxAge - CLUB_RULES.minAge + 1 },
  (_, i) => CLUB_RULES.minAge + i,
);
