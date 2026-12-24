import { describe, expect, it } from "vitest";
import { areaPath, lightScale, linePath } from "../src/history/chart";
import {
  clip,
  mergeHistories,
  startOf,
  thinOut,
  toChanges,
  toPoints,
  toSegments,
  usualOf,
  valueAt,
  type HistoryState,
} from "../src/history/data";
import { placeTags } from "../src/history/background";
import { daysBefore } from "../src/history/card";

const MINUTE = 60;
const at = (
  minutes: number,
  s: string,
  a?: Record<string, unknown>,
): HistoryState => ({ s, lu: minutes * MINUTE, a });
const ms = (minutes: number) => minutes * MINUTE * 1000;

const brief = (segments: ReturnType<typeof toSegments>) =>
  segments.map(({ id, start, end, open }) => [
    id,
    start / 60_000,
    end / 60_000,
    Boolean(open),
  ]);

describe("history", () => {
  it("adds only what is new, as after a reconnection", () => {
    const known = { a: [at(1, "x"), at(2, "y")] };
    expect(
      mergeHistories(known, { a: [at(2, "y"), at(3, "z")], b: [at(1, "q")] }),
    ).toEqual({ a: [at(1, "x"), at(2, "y"), at(3, "z")], b: [at(1, "q")] });
  });

  it("joins the updates of one state into a segment", () => {
    const states = [at(0, "night"), at(10, "night"), at(20, "dawn")];
    expect(brief(toSegments(states, ms(30)))).toEqual([
      ["night", 0, 20, true],
      ["dawn", 20, 30, false],
    ]);
  });

  it("ignores a restart, but not a long time without a state", () => {
    const states = [
      at(0, "night"),
      at(10, "unavailable"),
      at(12, "night"),
      at(20, "unavailable"),
      at(80, "day"),
    ];
    expect(brief(toSegments(states, ms(90)))).toEqual([
      ["night", 0, 20, true],
      // Nobody knows when it changed.
      ["day", 80, 90, true],
    ]);
  });

  it("leaves out what the filter does, and ends the one before", () => {
    const states = [
      at(0, "night", { source: "moment" }),
      at(10, "Sleep", { source: "home" }),
      at(20, "Sleep", { source: "room" }),
      at(30, "day", { source: "moment" }),
    ];
    const overlays = toSegments(
      states,
      ms(40),
      (s) => s.a?.source !== "moment",
    );
    expect(brief(overlays)).toEqual([
      ["Sleep", 10, 20, false],
      ["Sleep", 20, 30, false],
    ]);
  });

  it("clips to the day", () => {
    const segments = toSegments([at(0, "night"), at(20, "day")], ms(30));
    expect(brief(clip(segments, { start: ms(10), end: ms(25) }))).toEqual([
      ["night", 10, 20, true],
      ["day", 20, 25, false],
    ]);
  });

  it("reads numbers, and gaps where there are none", () => {
    const points = toPoints([at(1, "5"), at(2, "unavailable"), at(3, "0")]);
    expect(points.map(({ value }) => value)).toEqual([5, null, 0]);
    expect(valueAt(points, ms(1.5))).toBe(5);
    expect(valueAt(points, ms(2.5))).toBeNull();
    expect(valueAt(points, 0)).toBeNull();
  });

  it("draws few points, but every gap", () => {
    const states = Array.from({ length: 1000 }, (_, i) => at(i, String(i)));
    states[500] = at(500, "unknown");
    const thin = thinOut(toPoints(states), { start: 0, end: ms(1000) }, 50);
    expect(thin.length).toBeLessThan(60);
    expect(thin.filter(({ value }) => value === null)).toHaveLength(1);
    expect(thin.at(-1)).toEqual({ time: ms(1000), value: 999 });
  });

  it("tells what led to each change", () => {
    const moments = toSegments(
      [at(0, "night"), at(10, "dawn"), at(20, "day", { corrected: true })],
      ms(30),
    );
    const changes = toChanges(moments, {
      // Written right after the moment.
      reason: [
        { s: "sun", lu: 0 },
        { s: "room_light", lu: 10 * MINUTE + 0.01 },
        { s: "exterior_light", lu: 20 * MINUTE },
      ],
      light: toPoints([at(9, "6")]),
      levels: { dawn: toPoints([at(0, "5")]), day: toPoints([at(0, "9")]) },
    });
    expect(changes).toEqual([
      {
        id: "dawn",
        time: ms(10),
        corrected: false,
        reason: "room_light",
        level: 5,
        light: 6,
        rising: true,
      },
      expect.objectContaining({ id: "day", corrected: true, level: undefined }),
    ]);
  });

  it("takes the start of the morning and of the evening", () => {
    const moments = toSegments(
      [
        at(0, "night"),
        at(6, "day"),
        at(8, "dusk"),
        at(9, "day"),
        at(18, "dusk"),
      ],
      ms(24),
    );
    expect(startOf(moments, "day")).toBe(ms(6));
    expect(startOf(moments, "dusk")).toBe(ms(18));
    expect(startOf(moments, "night")).toBeUndefined();
    expect(usualOf([3, 1, 2, 10])).toEqual({
      earliest: 1,
      median: 2.5,
      latest: 10,
    });
    expect(usualOf([])).toBeUndefined();
  });

  it("counts days on the calendar, whatever the clocks do", () => {
    // Chile left daylight saving time on April 5, 2026.
    const start = new Date("2026-04-06T04:00:00Z");
    expect(daysBefore(start, 2, "America/Santiago").toISOString()).toBe(
      "2026-04-04T03:00:00.000Z",
    );
  });
});

describe("chart", () => {
  it("fits the light in whole decades", () => {
    const scale = lightScale([0, 1200, null]);
    expect(scale.ticks).toEqual([1, 10, 100, 1000, 10000]);
    expect(scale.y(0)).toBe(1);
    expect(scale.y(100)).toBeCloseTo(0.5);
    expect(lightScale([1000]).top).toBe(1000);
  });

  it("breaks the line where there is no reading", () => {
    const points = toPoints([
      at(0, "1"),
      at(1, "10"),
      at(2, "unknown"),
      at(3, "100"),
      at(4, "100"),
    ]);
    const line = linePath(points, { start: 0, end: ms(4) }, lightScale([100]));
    expect(line).toBe("M0.0 200.0L250.0 100.0M750.0 0.0L1000.0 0.0");
    expect(areaPath(line).match(/Z/g)).toHaveLength(2);
  });

  it("puts the tags in rows, without one over another", () => {
    const tag = (at: number) => ({
      change: { id: "day", time: at } as never,
      name: "Amanecer",
      time: "06:00",
      at,
    });
    const placed = placeTags([0.2, 0.25, 0.8, 0.26, 0.27].map(tag), 400);
    expect(placed.map(({ row }) => row)).toEqual([0, 1, 0, 2]);
    for (const { left } of placed) expect(left).toBeGreaterThanOrEqual(4);
  });
});
