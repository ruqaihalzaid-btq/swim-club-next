import { CLUB_RULES } from "@/lib/config";
import type { ChildDraft } from "@/lib/types";

/**
 * Where class capacity comes from.
 * Today this is a stable made-up number so the demo shows busy and full classes.
 * To go live, replace `takenPlaces` with data from your booking API/database,
 * the rest of the app keeps working unchanged.
 */
export function takenPlaces(seasonId: string, groupId: string, hour: number): number {
  let h = 0;
  for (const c of seasonId + groupId + hour) h = (h * 31 + c.charCodeAt(0)) % 997;
  const afterSchool = (hour === 16 || hour === 17) && groupId !== "sharks";
  return afterSchool ? CLUB_RULES.maxPerClass : h % (CLUB_RULES.maxPerClass + 1);
}

/** Places left in a class, counting brothers/sisters already placed in this booking. */
export function placesLeft(
  seasonId: string,
  groupId: string,
  hour: number,
  children: ChildDraft[],
  exceptChildId?: string,
): number {
  const siblings = children.filter((c) => c.id !== exceptChildId && c.groupId === groupId && c.hour === hour).length;
  return Math.max(0, CLUB_RULES.maxPerClass - takenPlaces(seasonId, groupId, hour) - siblings);
}
