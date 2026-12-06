import type { CardDetails, PaymentMethod } from "./types.ts";

export const digitsOnly = (v: string) => v.replace(/\D/g, "");

export const isPhoneValid = (phone: string) => digitsOnly(phone).length >= 8;

export const isCardValid = (c: CardDetails) =>
  digitsOnly(c.number).length >= 13 && digitsOnly(c.expiry).length === 4 && digitsOnly(c.cvc).length >= 3;

export const isPaymentReady = (phone: string, method: PaymentMethod, card: CardDetails) =>
  isPhoneValid(phone) && (method === "wallet" || isCardValid(card));
