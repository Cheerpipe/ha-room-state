/** From the history of the entities to what the charts draw. Times are in ms. */

/** A state in the compressed format of `history/stream`. */
export interface HistoryState {
  s: string;
  lu: number;
  a?: Record<string, unknown>;
}
export type Histories = Record<string, HistoryState[]>;

export interface Segment {
  id: string;
  start: number;
  end: number;
  /** Whether it was already so when the history starts. */
  open?: boolean;
  attributes: Record<string, unknown>;
}

export interface Point {
  time: number;
  /** Null while the sensor had no reading. */
  value: number | null;
}

export interface Period {
  start: number;
  end: number;
}

/** A restart leaves entities without a state for a while. */
const SHORT_GAP = 15 * 60_000;

/** Rules and light are written in the same instant as the moment they lead to. */
const SAME_INSTANT = 2_000;

/** Adds what is newer. After a reconnection, everything is sent again. */
export const mergeHistories = (
  known: Histories,
  received: Histories,
): Histories => {
  const merged = { ...known };
  for (const [entityId, states] of Object.entries(received)) {
    const old = merged[entityId] ?? [];
    const last = old.at(-1)?.lu ?? -Infinity;
    merged[entityId] = [...old, ...states.filter(({ lu }) => lu > last)];
  }
  return merged;
};

/** Consecutive states as segments, skipping those the filter leaves out. */
export const toSegments = (
  states: HistoryState[] = [],
  until: number,
  accepts: (state: HistoryState) => boolean = () => true,
): Segment[] => {
  const segments: Segment[] = [];
  let current: Segment | undefined;
  let gap = false;
  states.forEach((state, index) => {
    const time = state.lu * 1000;
    if (state.s === "unavailable" || state.s === "unknown") {
      if (current && !gap) current.end = time;
      gap = true;
      return;
    }
    const previous = current;
    if (
      previous &&
      previous.id === state.s &&
      accepts(state) &&
      previous.attributes.source === (state.a?.source ?? undefined) &&
      (!gap || time - previous.end <= SHORT_GAP)
    ) {
      gap = false;
      return;
    }
    // After a long time without a state, nobody knows when it changed.
    const lost = gap && (!previous || time - previous.end > SHORT_GAP);
    if (previous && !lost) previous.end = time;
    gap = false;
    current = undefined;
    if (!accepts(state)) return;
    current = {
      id: state.s,
      start: time,
      end: time,
      open: index === 0 || lost,
      attributes: state.a ?? {},
    };
    segments.push(current);
  });
  if (current && !gap) (current as Segment).end = until;
  return segments;
};

/** The part of each segment within a period. */
export const clip = (segments: Segment[], { start, end }: Period): Segment[] =>
  segments
    .filter((segment) => segment.end > start && segment.start < end)
    .map((segment) => ({
      ...segment,
      start: Math.max(start, segment.start),
      end: Math.min(end, segment.end),
      open: segment.open || segment.start < start,
    }));

export const toPoints = (states: HistoryState[] = []): Point[] =>
  states.map(({ s, lu }) => {
    const value = s.trim() === "" ? NaN : Number(s);
    return { time: lu * 1000, value: Number.isFinite(value) ? value : null };
  });

/** The last item at a time, or undefined before the first. */
const lastAt = <T>(
  items: T[],
  time: number,
  timeOf: (item: T) => number,
): T | undefined => {
  let low = 0;
  let high = items.length;
  while (low < high) {
    const middle = (low + high) >> 1;
    if (timeOf(items[middle]) <= time) low = middle + 1;
    else high = middle;
  }
  return items[low - 1];
};

export const valueAt = (points: Point[], time: number): number | null =>
  lastAt(points, time, (point) => point.time)?.value ?? null;

export const segmentAt = (
  segments: Segment[],
  time: number,
): Segment | undefined =>
  segments.find(({ start, end }) => time >= start && time < end);

/** At most one point for each slice of the period, plus every gap. */
export const thinOut = (
  points: Point[],
  { start, end }: Period,
  slices = 288,
): Point[] => {
  const size = (end - start) / slices;
  const kept: Point[] = [];
  const before = valueAt(points, start);
  if (before !== null) kept.push({ time: start, value: before });
  let slice = -1;
  for (const point of points) {
    if (point.time <= start || point.time > end) continue;
    const at = Math.floor((point.time - start) / size);
    const before = kept.at(-1);
    // Without news, the light stayed as it was: it didn't drift to the next.
    if (
      before &&
      before.value !== null &&
      point.time - before.time > 3 * size
    ) {
      kept.push({ time: point.time - size, value: before.value });
      slice = -1;
    }
    const last = kept.at(-1);
    if (at === slice && last && point.value !== null && last.value !== null) {
      kept[kept.length - 1] = point;
    } else {
      kept.push(point);
    }
    slice = at;
  }
  const last = kept.at(-1);
  if (last && last.value !== null && last.time < end) {
    kept.push({ time: end, value: last.value });
  }
  return kept;
};

export interface Change {
  id: string;
  time: number;
  corrected: boolean;
  /** The rule that settled it. */
  reason?: string;
  /** The level of the moment, if the light settled it. */
  level?: number;
  /** The light at that time. */
  light: number | null;
  /** Whether it takes more light to get there. */
  rising: boolean;
}

export interface Sources {
  reason: HistoryState[];
  light: Point[];
  levels: Partial<Record<string, Point[]>>;
}

/** When the moment changed, and what led to it. */
export const toChanges = (
  moments: Segment[],
  { reason, light, levels }: Sources,
): Change[] =>
  moments
    .filter(({ open }) => !open)
    .map(({ id, start, attributes }) => {
      const time = start + SAME_INSTANT;
      const rule = lastAt(reason, time, ({ lu }) => lu * 1000)?.s;
      const corrected = attributes.corrected === true;
      const byLight = !corrected && (rule?.endsWith("_light") ?? false);
      return {
        id,
        time: start,
        corrected,
        reason: rule,
        level: byLight
          ? (valueAt(levels[id] ?? [], time) ?? undefined)
          : undefined,
        light: valueAt(light, time),
        rising: id === "dawn" || id === "day",
      };
    });

/**
 * When a moment started in a day. Dawn and day belong to the morning, so the
 * first time counts; dusk and night, to the evening.
 */
export const startOf = (moments: Segment[], id: string): number | undefined => {
  const starts = moments.filter((item) => item.id === id && !item.open);
  return (id === "dawn" || id === "day" ? starts[0] : starts.at(-1))?.start;
};

export interface Usual {
  earliest: number;
  median: number;
  latest: number;
}

export const usualOf = (values: number[]): Usual | undefined => {
  if (!values.length) return undefined;
  const sorted = [...values].sort((a, b) => a - b);
  const middle = sorted.length / 2;
  return {
    earliest: sorted[0],
    median: (sorted[Math.floor(middle - 0.5)] + sorted[Math.floor(middle)]) / 2,
    latest: sorted.at(-1)!,
  };
};
