import { CLUB_RULES } from "@/lib/config";
import { findSeason, groupForAge, isSeasonBookable } from "@/lib/catalog";
import { isPaymentReady } from "@/lib/validation";
import type { CardDetails, ChildDraft, PaymentMethod } from "@/lib/types";

export const STEPS = ["season", "children", "times", "pay", "done"] as const;
export type Step = (typeof STEPS)[number];

export type PaymentStatus = "idle" | "processing" | "failed";

export interface EnrollmentState {
  step: Step;
  seasonId: string | null;
  children: ChildDraft[];
  activeChildId: string | null;
  payment: {
    method: PaymentMethod;
    phone: string;
    card: CardDetails;
    status: PaymentStatus;
    reference: string | null;
  };
}

export type EnrollmentAction =
  | { type: "selectSeason"; seasonId: string }
  | { type: "goTo"; step: Step }
  | { type: "back" }
  | { type: "addChild" }
  | { type: "removeChild"; childId: string }
  | { type: "renameChild"; childId: string; name: string }
  | { type: "setAge"; childId: string; age: number }
  | { type: "setGroup"; childId: string; groupId: string }
  | { type: "setTime"; childId: string; hour: number }
  | { type: "focusChild"; childId: string }
  | { type: "setPaymentMethod"; method: PaymentMethod }
  | { type: "setPhone"; phone: string }
  | { type: "setCard"; field: keyof CardDetails; value: string }
  | { type: "paymentStarted" }
  | { type: "paymentSucceeded"; reference: string }
  | { type: "paymentFailed" }
  | { type: "reset" };

let idCounter = 0;
const newChild = (): ChildDraft => ({ id: `child-${++idCounter}`, name: "", age: null, groupId: null, hour: null });

export function createInitialState(): EnrollmentState {
  return {
    step: "season",
    seasonId: null,
    children: [newChild()],
    activeChildId: null,
    payment: { method: "card", phone: "", card: { number: "", expiry: "", cvc: "" }, status: "idle", reference: null },
  };
}

const updateChild = (state: EnrollmentState, childId: string, patch: Partial<ChildDraft>): EnrollmentState => ({
  ...state,
  children: state.children.map((c) => (c.id === childId ? { ...c, ...patch } : c)),
});

/* ---------------- selectors (derived state, never stored) ---------------- */
export const selectSeason = (s: EnrollmentState) => findSeason(s.seasonId);
export const childrenComplete = (s: EnrollmentState) => s.children.every((c) => c.name.trim() !== "" && c.age !== null);
export const timesComplete = (s: EnrollmentState) => s.children.every((c) => c.groupId !== null && c.hour !== null);
export const firstChildWithoutTime = (s: EnrollmentState) => s.children.find((c) => c.hour === null) ?? null;
export const selectActiveChild = (s: EnrollmentState) =>
  s.children.find((c) => c.id === s.activeChildId) ?? s.children[0];
export const paymentReady = (s: EnrollmentState) =>
  s.payment.status !== "processing" && isPaymentReady(s.payment.phone, s.payment.method, s.payment.card);
export const canAddChild = (s: EnrollmentState) => s.children.length < CLUB_RULES.maxChildrenPerBooking;

/** Can the parent open this step yet? Used by the step list so nobody skips ahead. */
export function canOpenStep(s: EnrollmentState, step: Step): boolean {
  switch (step) {
    case "season": return s.step !== "done";
    case "children": return s.seasonId !== null && s.step !== "done";
    case "times": return s.seasonId !== null && childrenComplete(s) && s.step !== "done";
    case "pay": return s.seasonId !== null && childrenComplete(s) && timesComplete(s) && s.step !== "done";
    case "done": return s.step === "done";
  }
}

/* ---------------- reducer ---------------- */
export function enrollmentReducer(state: EnrollmentState, action: EnrollmentAction): EnrollmentState {
  switch (action.type) {
    case "selectSeason": {
      const season = findSeason(action.seasonId);
      if (!season || !isSeasonBookable(season)) return state;
      return { ...state, seasonId: season.id, step: "children" };
    }
    case "goTo":
      return canOpenStep(state, action.step)
        ? { ...state, step: action.step, activeChildId: action.step === "times" ? state.children[0].id : state.activeChildId }
        : state;
    case "back": {
      const i = STEPS.indexOf(state.step);
      return i > 0 && state.step !== "done" ? { ...state, step: STEPS[i - 1] } : state;
    }
    case "addChild":
      return canAddChild(state) ? { ...state, children: [...state.children, newChild()] } : state;
    case "removeChild":
      if (state.children.length <= 1) return state;
      return { ...state, children: state.children.filter((c) => c.id !== action.childId), activeChildId: null };
    case "renameChild":
      return updateChild(state, action.childId, { name: action.name });
    case "setAge": {
      const child = state.children.find((c) => c.id === action.childId);
      if (!child || child.age === action.age) return state;
      // A new age can mean a new group, so the old time no longer applies.
      return updateChild(state, action.childId, { age: action.age, groupId: groupForAge(action.age)?.id ?? null, hour: null });
    }
    case "setGroup": {
      const child = state.children.find((c) => c.id === action.childId);
      if (!child || child.groupId === action.groupId) return state;
      return updateChild(state, action.childId, { groupId: action.groupId, hour: null });
    }
    case "setTime":
      return updateChild(state, action.childId, { hour: action.hour });
    case "focusChild":
      return { ...state, activeChildId: action.childId };
    case "setPaymentMethod":
      return { ...state, payment: { ...state.payment, method: action.method } };
    case "setPhone":
      return { ...state, payment: { ...state.payment, phone: action.phone } };
    case "setCard":
      return { ...state, payment: { ...state.payment, card: { ...state.payment.card, [action.field]: action.value } } };
    case "paymentStarted":
      return { ...state, payment: { ...state.payment, status: "processing" } };
    case "paymentSucceeded":
      // Card details are cleared as soon as they are no longer needed.
      return {
        ...state,
        step: "done",
        payment: { ...state.payment, status: "idle", reference: action.reference, card: { number: "", expiry: "", cvc: "" } },
      };
    case "paymentFailed":
      return { ...state, payment: { ...state.payment, status: "failed" } };
    case "reset":
      return createInitialState();
  }
}
