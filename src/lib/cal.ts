/**
 * Shared Cal.com embed configuration. Kept framework-agnostic so both server
 * components (static markup) and the client provider can import it.
 */

/** Base modal config for every booking trigger: open on the month calendar view. */
export const CAL_MODAL_CONFIG = JSON.stringify({ layout: "month_view" });

/**
 * Builds the `data-cal-config` attribute string for a booking trigger, merging
 * optional extras (for example `{ notes: "Interested in: …" }`) over the base
 * month-view layout.
 */
export function buildCalConfig(extra?: Record<string, unknown>): string {
  return JSON.stringify({ layout: "month_view", ...extra });
}
