import { test } from "node:test";
import assert from "node:assert/strict";
import { quote } from "./pricing.ts";
import { isPaymentReady } from "./validation.ts";
import { formatHour, formatMoney } from "./format.ts";

test("one child pays full price", () => {
  assert.deepEqual(quote(180, 1).total, 180);
});

test("each extra child gets 10% off", () => {
  const q = quote(180, 3);
  assert.equal(q.subtotal, 540);
  assert.equal(q.discount, 36);
  assert.equal(q.total, 504);
});

test("payment needs a phone number and either a full card or the wallet", () => {
  const empty = { number: "", expiry: "", cvc: "" };
  const card = { number: "4242 4242 4242 4242", expiry: "12/28", cvc: "123" };
  assert.equal(isPaymentReady("050", "wallet", empty), false);
  assert.equal(isPaymentReady("0501234567", "wallet", empty), true);
  assert.equal(isPaymentReady("0501234567", "card", empty), false);
  assert.equal(isPaymentReady("0501234567", "card", card), true);
});

test("formatting", () => {
  assert.equal(formatMoney(342), "$342");
  assert.equal(formatHour(7, "en"), "7 AM");
  assert.equal(formatHour(17, "ar"), "5 م");
});
