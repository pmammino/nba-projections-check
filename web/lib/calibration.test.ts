import { describe, expect, it } from "vitest";
import { MIN_GAMES, assess, levelNote, overall, tolerance, type Cal } from "./calibration";

const cal = (over: Partial<Cal> = {}): Cal => ({
  n: 600, below: 0.12, exp_below: 0.12, above: 0.2, exp_above: 0.2, inside: 0.68, exp_inside: 0.68, ...over,
});

describe("assess", () => {
  it("says there is not enough data under the minimum", () => {
    const a = assess(cal({ n: MIN_GAMES - 1, below: 0.9 }));
    expect(a.status).toBe("early");
    expect(a.title).toMatch(/too early/i);
  });

  it("calls a stat that matches its own numbers healthy", () => {
    const a = assess(cal());
    expect(a.status).toBe("ok");
    expect(a.title).toBe("Working as designed");
  });

  it("reads the REAL points numbers (3.7% below the floor vs 14.6% expected) as floor too low: distrust unders", () => {
    // From the live data, 619 graded player-games.
    const a = assess({ n: 619, below: 0.0372, exp_below: 0.1464, above: 0.2213, exp_above: 0.2262, inside: 0.7415, exp_inside: 0.6275 });
    expect(a.low).toBe("rare");
    expect(a.high).toBe("ok");
    expect(a.status).toBe("bad");                      // an 11-point gap is far beyond noise
    expect(a.title).toMatch(/floor is too low/i);
    expect(a.action).toMatch(/UNDER prices look better than they really are/);
    expect(a.summary).toContain("3.7%");
    expect(a.summary).toContain("15%");
  });

  it("reads too many bad nights as too optimistic: distrust overs", () => {
    const a = assess(cal({ below: 0.25 }));
    expect(a.low).toBe("frequent");
    expect(a.action).toMatch(/OVER prices look better/);
  });

  it("a range that is too narrow on both sides is the dangerous case", () => {
    const a = assess(cal({ below: 0.2, above: 0.3 }));
    expect(a.title).toMatch(/too narrow/i);
    expect(a.status).toBe("bad");
    expect(a.action).toMatch(/BOTH directions/);
  });

  it("a range that is too wide on both sides is cautious, not dangerous", () => {
    const a = assess(cal({ below: 0.05, above: 0.1 }));
    expect(a.title).toMatch(/too wide/i);
    expect(a.action).toMatch(/Not dangerous/);
  });

  it("a gap that is within noise for a small sample is not flagged, but the same gap on a big sample is", () => {
    const gap = { below: 0.12 + 0.07 };
    expect(assess(cal({ n: 110, ...gap })).status).toBe("ok");        // 7 points is inside noise at 110 games
    expect(assess(cal({ n: 5000, ...gap })).status).not.toBe("ok");   // and well outside it at 5,000
    expect(tolerance(110)).toBeGreaterThan(tolerance(5000));
    expect(tolerance(1e9)).toBe(0.04);                                 // never tighter than 4 points
  });
});

describe("overall", () => {
  it("is 'too early' when no stat has enough games", () => {
    const o = overall({ pts: cal({ n: 20 }), reb: cal({ n: 30 }) });
    expect(o.status).toBe("early");
    expect(o.detail).toContain("30");
  });

  it("names the stats with a problem, using their labels", () => {
    const o = overall({ pts: cal({ below: 0.01 }), ast: cal() }, (s) => ({ pts: "Points", ast: "Assists" })[s] ?? s);
    expect(o.status).toBe("bad");
    expect(o.headline).toMatch(/some stats/);
    expect(o.detail).toContain("Points");
    expect(o.detail).not.toContain("Assists");
    expect(o.counts).toEqual({ ok: 1, watch: 0, bad: 1, early: 0 });
  });

  it("says working when everything is, and ignores early stats in the judgement", () => {
    const o = overall({ pts: cal(), reb: cal(), blk: cal({ n: 10, below: 0.9 }) });
    expect(o.status).toBe("ok");
    expect(o.detail).toMatch(/not whether it beats the betting market/);
    expect(o.counts.early).toBe(1);
  });
});

describe("levelNote", () => {
  it("says nothing at 25/75 and explains an adjusted floor", () => {
    expect(levelNote(cal())).toBeNull();
    expect(levelNote(cal({ q_lo: 0.25, q_hi: 0.75 }))).toBeNull();
    expect(levelNote(cal({ q_lo: 0.091 }))).toMatch(/floor is priced as the 9th percentile, not the 25th/);
  });
});
