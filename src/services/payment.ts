import type { PaymentMethod } from "@/lib/types";

export interface ChargeRequest {
  amount: number;
  currency: string;
  method: PaymentMethod;
  phone: string;
  description: string;
}

export type ChargeResult = { ok: true; reference: string } | { ok: false; error: string };

export interface PaymentProvider {
  charge(request: ChargeRequest): Promise<ChargeResult>;
}

/**
 * Demo provider: waits a moment and succeeds. No money moves.
 * To go live, add a provider that sends the parent to a payment company's
 * secure hosted checkout. Never send raw card numbers to your own server.
 */
export const mockPaymentProvider: PaymentProvider = {
  async charge() {
    await new Promise((r) => setTimeout(r, 900));
    return { ok: true, reference: "DEMO-" + Math.random().toString(36).slice(2, 8).toUpperCase() };
  },
};

export const paymentProvider: PaymentProvider = mockPaymentProvider;
