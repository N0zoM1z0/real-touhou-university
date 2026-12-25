/**
 * Who is indoors at what hour (`presence.ts`). Most of the cast has a post inside a hall and a life outside it.
 * Nobody is in two places at once: while the indoor one is on duty, the outdoor one is not there.
 */

type Hours = readonly [from: number, to: number];
const h = (n: number) => Math.round(n * 60);
const span = (from: number, to: number): Hours => [h(from), h(to)];

/** Keyed by `roomId/characterId`. A span may run past midnight. Anyone missing here is always at their indoor post. */
export const INDOOR_HOURS: Readonly<Record<string, ReadonlyArray<Hours>>> = {
  "hakurei_shrine/reimu": [span(12, 13.25), span(20, 5.5)],
  "hakurei_shrine/suwako": [span(12, 13.25)],
  "boundary_hall/ran": [span(8.5, 13.25)],
  "boundary_hall/chen": [span(9, 15)],
  "boundary_mezzanine/yukari": [span(5, 11), span(15, 18)],
  "boundary_roof/koishi": [span(16, 21)],
  "phantasm_hall/koishi": [span(21, 5)],
  "phantasm_hall/flandre": [span(5, 18.5)],
  // Out on the steps for an hour of night air, on Sakuya's insistence
  "misty_lake_library/patchouli": [span(5, 13.25), span(17, 21)],
  "misty_lake_library/sakuya": [span(8.5, 12), span(15, 17)],
  "seven_day_lab/marisa": [span(10.25, 13.25), span(21, 1)],
  "seven_day_lab/alice": [span(10.25, 12)],
  "kappa_workshop/nitori": [span(13.25, 18), span(22, 6)],
  "kappa_workshop/cirno": [span(13.25, 15)],
  "tengu_press/aya": [span(18, 6)],
  "tengu_press/sanae": [span(15, 18)],
  "eientei_clinic/reisen": [span(8.5, 13.25)],
  "eientei_clinic/kaguya": [span(5, 13.25)],
  "mystia_izakaya/mystia": [span(17, 2)],
  "mystia_izakaya/yuyuko": [span(12, 13.25), span(18, 21)],
  "mystia_izakaya/youmu": [span(12, 13.25), span(18, 21)],
  "hieda_history_hall/akyuu": [span(8.5, 15), span(20, 7)],
  // Homeroom is outside, and runs until 10:15
  "hieda_history_hall/keine": [span(10.25, 13.25), span(23, 6)],
  "hieda_history_hall/kosuzu": [span(8.5, 10.25)],
  // At the counter in the afternoon, and again when she ought to be asleep
  "suzunaan/kosuzu": [span(13.25, 17), span(20, 22.5)],
  "kourindou/rinnosuke": [span(15.5, 14.5)],
  "kourindou/mokou": [span(18, 21)],
  // Past eleven, once the princess has been dealt with
  "lost_3/mokou": [span(23, 5)],
  "eientei_garden/kaguya": [span(15, 19), span(23, 5)],
  // Home once the barrow is back
  "eientei_garden/reisen": [span(18.5, 8.5)],
  // At home whenever nobody is serving anything elsewhere
  // Up at three in the afternoon. Dinner is at eight
  "sdm_hall/remilia": [span(15, 20)],
  "sdm_dining/remilia": [span(20, 1)],
  "sdm_salon/remilia": [span(1, 5)],
  "sdm_dining/sakuya": [span(20, 22)],
  // Down where it is quiet, or was
  "sdm_stacks/patchouli": [span(13.25, 17), span(22, 5)],
  "sdm_hall/flandre": [span(20, 23)],
  "sdm_cellar/flandre": [span(23, 5)],
  "hakugyokurou/yuyuko": [span(13.5, 17.5), span(21.25, 7.5)],
  "hakugyokurou/youmu": [span(13.5, 17.5), span(21.25, 7.5)],
};

/** Is this character at any indoor post at this minute? */
export function isIndoors(charId: string, minute: number): boolean {
  return Object.keys(INDOOR_HOURS).some((k) => k.endsWith(`/${charId}`) && onDutyIndoors(k.slice(0, k.indexOf("/")), charId, minute));
}

export function onDutyIndoors(roomId: string, charId: string, minute: number): boolean {
  const spans = INDOOR_HOURS[`${roomId}/${charId}`];
  if (!spans) return true;
  return spans.some(([a, b]) => (a <= b ? minute >= a && minute < b : minute >= a || minute < b));
}
