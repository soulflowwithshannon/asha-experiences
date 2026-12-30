"use client";

import { useSyncExternalStore } from "react";
import { PAYMENT_PLAN_CLOSES, NINE_MONTH_PLAN_ENDS } from "@/lib/kenya";

/** Which Kenya payment plan is on offer right now:
 *  "ten"  – books in December 2026: $1,000, then 10 payments of $590 (Jan to Oct)
 *  "nine" – books in January 2027: $1,000, then 9 payments of $656 (Feb to Oct)
 *  "none" – later: $1,000, with the rest split over the months that are left
 *  The static HTML always holds "ten"; the browser checks the real date. */
export type KenyaPlan = "ten" | "nine" | "none";

function currentPlan(): KenyaPlan {
  const now = Date.now();
  if (now < PAYMENT_PLAN_CLOSES.getTime()) return "ten";
  return now < NINE_MONTH_PLAN_ENDS.getTime() ? "nine" : "none";
}

export function useKenyaPlan(): KenyaPlan {
  return useSyncExternalStore<KenyaPlan>(() => () => {}, currentPlan, () => "ten");
}
