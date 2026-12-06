import { CLUB_RULES } from "./config.ts";

export interface QuoteLine {
  index: number;
  price: number;
  discount: number;
}

export interface Quote {
  lines: QuoteLine[];
  subtotal: number;
  discount: number;
  total: number;
}

const round2 = (n: number) => Math.round(n * 100) / 100;

/** Price for a booking: the first child pays full price, each extra child gets the sibling discount. */
export function quote(pricePerChild: number, childCount: number, discount = CLUB_RULES.siblingDiscount): Quote {
  const lines = Array.from({ length: Math.max(0, childCount) }, (_, index) => ({
    index,
    price: pricePerChild,
    discount: index === 0 ? 0 : round2(pricePerChild * discount),
  }));
  const subtotal = lines.reduce((sum, l) => sum + l.price, 0);
  const totalDiscount = round2(lines.reduce((sum, l) => sum + l.discount, 0));
  return { lines, subtotal, discount: totalDiscount, total: round2(subtotal - totalDiscount) };
}
