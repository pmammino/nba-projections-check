// Turning the calibration numbers into plain English.
//
// For every stat RotoWire publishes a FLOOR (a bad night: 1 in 4 results should come in below it) and a
// CEILING (a big night: 1 in 4 should come in above it). Each price is a distribution fitted to those. After a
// game we look at where the real number landed and compare how often it fell below the floor / above the
// ceiling with how often the fitted distribution says it should. This file reads the two sides separately,
// because they mean different things:
//
//   below the floor   bad nights.  Fewer than expected -> the floor is too LOW -> the model is too pessimistic.
//   above the ceiling big nights.  More than expected  -> the ceiling is too LOW -> the model is too pessimistic.
//
// A model that is too pessimistic makes UNDERS look better than they are; too optimistic makes OVERS look
// better than they are. That is the sentence a bettor needs, so it is the one each verdict ends with.

export interface Cal {
  n: number; below: number; exp_below: number; above: number; exp_above: number; inside: number; exp_inside: number;
  q_lo?: number; q_hi?: number;   // the percentiles the floor/ceiling were fitted as (default 25 / 75)
}

/** One line when the model has been told the feed's floor/ceiling is not a true 25th/75th percentile. */
export function levelNote(c: Cal): string | null {
  const moved = (q: number | undefined, d: number) => q !== undefined && Math.abs(q - d) > 0.005;
  const parts: string[] = [];
  if (moved(c.q_lo, 0.25)) parts.push(`the floor is priced as the ${Math.round(c.q_lo! * 100)}th percentile, not the 25th`);
  if (moved(c.q_hi, 0.75)) parts.push(`the ceiling as the ${Math.round(c.q_hi! * 100)}th, not the 75th`);
  return parts.length ? `Adjusted: results showed ${parts.join(" and ")}, so prices use that.` : null;
}

export type Frequency = "rare" | "ok" | "frequent";
export type Status = "early" | "ok" | "watch" | "bad";

export interface Assessment {
  status: Status;
  title: string;        // a few words
  summary: string;      // what is happening, with the numbers
  action: string;       // what it means for betting
  low: Frequency;       // bad nights: rarer / as expected / more common than the model thinks
  high: Frequency;      // big nights
  tolerance: number;
}

/** Fewer graded player-games than this and a gap could be luck. */
export const MIN_GAMES = 100;

/** How far realised can sit from expected before it is more than noise (about a 95% band, never under 4 points). */
export const tolerance = (n: number) => Math.max(0.04, 1.96 * Math.sqrt(0.22 / Math.max(n, 1)));

const freq = (real: number, exp: number, tol: number): Frequency =>
  real - exp > tol ? "frequent" : real - exp < -tol ? "rare" : "ok";

const pc = (x: number) => `${(x * 100).toFixed(x < 0.1 ? 1 : 0)}%`;

export function assess(c: Cal): Assessment {
  const tol = tolerance(c.n);
  if (c.n < MIN_GAMES) {
    return {
      status: "early", low: "ok", high: "ok", tolerance: tol,
      title: "Too early to tell",
      summary: `Only ${c.n} player-games have been graded for this stat. With so few, a gap between actual and expected can easily be luck.`,
      action: `Wait for at least ${MIN_GAMES} (a few hundred is better) before reading anything into it.`,
    };
  }
  const low = freq(c.below, c.exp_below, tol);
  const high = freq(c.above, c.exp_above, tol);
  const worst = Math.max(Math.abs(c.below - c.exp_below), Math.abs(c.above - c.exp_above));
  const bad = worst > 2 * tol || (low === "frequent" && high === "frequent");

  const lowText = `${pc(c.below)} of games finished below the floor (the model expected ${pc(c.exp_below)})`;
  const highText = `${pc(c.above)} finished above the ceiling (the model expected ${pc(c.exp_above)})`;
  const both = `${lowText}; ${highText}.`;

  const table: Record<string, Omit<Assessment, "status" | "low" | "high" | "tolerance">> = {
    "ok/ok": {
      title: "Working as designed",
      summary: `Bad nights and big nights happen about as often as the model says. ${both}`,
      action: "As far as this check goes, prices on this stat can be taken at face value.",
    },
    "rare/ok": {
      title: "Floor is too low: too pessimistic",
      summary: `Bad nights are rarer than the model thinks. ${lowText}. Big nights match: ${highText}.`,
      action: "The model expects more bad games than actually happen, so its UNDER prices look better than they really are. Be suspicious of any apparent edge on unders here.",
    },
    "frequent/ok": {
      title: "Floor is too high: too optimistic",
      summary: `Bad nights are more common than the model thinks. ${lowText}. Big nights match: ${highText}.`,
      action: "The model expects fewer bad games than actually happen, so its OVER prices look better than they really are. Be suspicious of any apparent edge on overs here.",
    },
    "ok/frequent": {
      title: "Ceiling is too low: too pessimistic",
      summary: `Big nights are more common than the model thinks. ${highText}. Bad nights match: ${lowText}.`,
      action: "Results run higher than the model expects, so its UNDER prices look better than they really are, and overs may be underpriced.",
    },
    "ok/rare": {
      title: "Ceiling is too high: too optimistic",
      summary: `Big nights are rarer than the model thinks. ${highText}. Bad nights match: ${lowText}.`,
      action: "Results run lower than the model expects, so its OVER prices look better than they really are.",
    },
    "rare/rare": {
      title: "Range too wide: too cautious",
      summary: `Results stay in the middle more than the model predicts. ${both}`,
      action: "Not dangerous, but the prices are blurrier than they need to be, so some real edges are probably hidden.",
    },
    "frequent/frequent": {
      title: "Range too narrow: too sure of itself",
      summary: `Results land outside the model's range more often than it predicts. ${both}`,
      action: "This is the dangerous case: the model is more confident than it should be, so apparent edges in BOTH directions are probably not real.",
    },
    "rare/frequent": {
      title: "Results run higher than predicted",
      summary: `Fewer bad nights and more big nights than expected. ${both}`,
      action: "The model is too low on this stat, so its UNDER prices look better than they really are.",
    },
    "frequent/rare": {
      title: "Results run lower than predicted",
      summary: `More bad nights and fewer big nights than expected. ${both}`,
      action: "The model is too high on this stat, so its OVER prices look better than they really are.",
    },
  };
  const t = table[`${low}/${high}`];
  const status: Status = low === "ok" && high === "ok" ? "ok" : bad ? "bad" : "watch";
  return { status, low, high, tolerance: tol, ...t };
}

export interface Overall {
  status: Status;
  headline: string;
  detail: string;
  counts: { ok: number; watch: number; bad: number; early: number };
}

export function overall(cal: Record<string, Cal>, labelOf: (stat: string) => string = (s) => s): Overall {
  const entries = Object.entries(cal).map(([stat, c]) => ({ stat, a: assess(c) }));
  const counts = { ok: 0, watch: 0, bad: 0, early: 0 };
  for (const e of entries) counts[e.a.status]++;
  const judged = counts.ok + counts.watch + counts.bad;
  const names = (st: Status) => entries.filter((e) => e.a.status === st).map((e) => labelOf(e.stat)).join(", ");
  if (!entries.length || judged === 0) {
    const games = Math.max(0, ...entries.map((e) => cal[e.stat].n));
    return { status: "early", counts, headline: "Too early to judge",
      detail: `Only ${games} graded player-games so far, and each stat needs at least ${MIN_GAMES}. Check back after a few more game days.` };
  }
  if (counts.bad > 0) {
    return { status: "bad", counts, headline: "Not working well on some stats yet",
      detail: `${counts.bad} of ${judged} judged stats have a clear problem (${names("bad")}). Until that is fixed, treat apparent edges on those stats with suspicion; the verdicts below say which direction to distrust.` };
  }
  if (counts.watch > 0) {
    return { status: "watch", counts, headline: "Mostly working, with some tilts",
      detail: `${counts.ok} of ${judged} judged stats look right; ${counts.watch} lean one way (${names("watch")}). Worth watching as more games come in.` };
  }
  return { status: "ok", counts, headline: "Working as designed",
    detail: `All ${judged} judged stats land where the model says they should. This checks the model's range, not whether it beats the betting market: the Overview shows that.` };
}
