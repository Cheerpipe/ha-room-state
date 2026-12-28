/** The landscape of each state, and where everything goes in it. */
import { MOMENTS } from "../entities";
import type { Option } from "../room";

export interface Scene {
  high: string;
  low: string;
  /** What is written on the sky. */
  ink: string;
  far: string;
  /** The ground, where white can always be read. */
  near: string;
}

const SCENES: Record<string, Scene> = {
  dawn: {
    high: "#a9c4e6",
    low: "#ffcf9f",
    ink: "#33251f",
    far: "#b98a8c",
    near: "#5e4a63",
  },
  day: {
    high: "#6fb8ec",
    low: "#d8effc",
    ink: "#0d2a40",
    far: "#8fc49a",
    near: "#2f6e55",
  },
  dusk: {
    high: "#3d3072",
    low: "#b8563c",
    ink: "#ffffff",
    far: "#7a3f68",
    near: "#35234d",
  },
  night: {
    high: "#080d2c",
    low: "#2f3f8a",
    ink: "#ffffff",
    far: "#1d2a66",
    near: "#0a1034",
  },
};

/** In the color of an overlay, but never too light to read white on it. */
const tinted = (color: string): Scene => {
  const shade = (light: number, chroma: number) =>
    `oklch(from ${color} min(l, ${light}) calc(c * ${chroma}) h)`;
  return {
    high: shade(0.25, 0.6),
    low: shade(0.47, 1),
    ink: "#ffffff",
    far: shade(0.34, 0.8),
    near: shade(0.21, 0.5),
  };
};

export const sceneOf = ({ id, isMoment, color }: Option): Scene =>
  (isMoment && SCENES[id]) || tinted(color ?? "var(--room-accent-color)");

/** Under this width, in pixels, the moments go without their names. */
export const NARROW = 260;

export interface Way {
  /** Where each moment is along the card, in percent. */
  places: Record<string, number>;
  /** How far down the way goes at a point, in percent. */
  level(x: number): number;
  /** The same in CSS, for what moves along the way by changing `ALONG`. */
  top: string;
  /** Between a moment and the next, in percent. */
  step: number;
}

/** Where something is along the way, in percent, as a number that CSS animates. */
export const ALONG = "--room-state-along";

// Only a registered property has steps in between, and `@property` does not
// work inside a card. Without it, or if it was already there, all still shows.
try {
  CSS.registerProperty({
    name: ALONG,
    syntax: "<number>",
    inherits: false,
    initialValue: "0",
  });
} catch {
  // The circle jumps instead of moving.
}

/** The middle of the way, and how far it goes up and down from it. */
const MIDDLE = 38;
const SWING = 22;

/** The light: up at dawn, highest by day, and lowest at night. */
export const wayOf = (width: number): Way => {
  const edge = width < NARROW ? 18 : 15;
  const span = 100 - 2 * edge;
  const step = span / (MOMENTS.length - 1);
  return {
    places: Object.fromEntries(MOMENTS.map((id, i) => [id, edge + i * step])),
    level: (x) =>
      MIDDLE - SWING * Math.sin(((x - edge) / span) * 1.5 * Math.PI),
    top: `calc(1% * (${MIDDLE} - ${SWING} * sin((var(${ALONG}) - ${edge}) / ${span} * 270deg)))`,
    step,
  };
};

export type Stretch = [from: number, to: number];

/** What is left of a stretch when the line goes around some places. */
export const around = (
  stretch: Stretch,
  places: number[],
  gap: number,
): Stretch[] =>
  places.reduce<Stretch[]>(
    (parts, place) =>
      parts.flatMap(([from, to]): Stretch[] => {
        if (place + gap <= from || place - gap >= to) return [[from, to]];
        const sides: Stretch[] = [
          [from, place - gap],
          [place + gap, to],
        ];
        return sides.filter(([start, end]) => end - start > 0.5);
      }),
    [stretch],
  );

/** The next day starts again on the left. */
export const stretchesTo = (from: number, to: number): Stretch[] =>
  to > from
    ? [[from, to]]
    : [
        [from, 100],
        [0, to],
      ];

export const linePath = (
  [from, to]: Stretch,
  level: (x: number) => number,
): string => {
  const steps = Math.max(2, Math.ceil(to - from));
  return Array.from({ length: steps + 1 }, (_, i) => {
    const x = from + ((to - from) * i) / steps;
    return `${i ? "L" : "M"}${x.toFixed(2)} ${level(x).toFixed(2)}`;
  }).join("");
};

export const nearest = (
  ids: string[],
  places: Record<string, number>,
  x: number,
): string =>
  ids.reduce((best, id) =>
    Math.abs(places[id] - x) < Math.abs(places[best] - x) ? id : best,
  );

const DAY = 24 * 3600_000;
/** The attribute of `sun.sun` that is closest to the start of each moment. */
const EVENTS: Record<string, string> = {
  dawn: "next_dawn",
  day: "next_rising",
  dusk: "next_setting",
  night: "next_dusk",
};

/**
 * How much of a moment has gone, from 0 to 1. The light decides when moments
 * change, so the sun only says about how long is left.
 */
export const progress = (
  moments: string[],
  moment: string,
  sun: Record<string, unknown> | undefined,
  now: number,
): number => {
  const times = moments.map((id) => Date.parse(String(sun?.[EVENTS[id]])));
  if (times.length < 2 || times.some(Number.isNaN)) return 0;
  const next = times.indexOf(Math.min(...times));
  const bySun = (next - 1 + times.length) % times.length;
  const gone = now - (times[bySun] - DAY);
  const left = times[next] - now;
  const index = moments.indexOf(moment);
  if (index === bySun) {
    return Math.min(1, Math.max(0, gone / Math.max(1, gone + left)));
  }
  // The next one is late, or this one came early. With only two, both are next
  // to each other, and the closest change tells.
  const late = (index + 1) % times.length === bySun;
  return late && (times.length > 2 || gone < left) ? 1 : 0;
};
