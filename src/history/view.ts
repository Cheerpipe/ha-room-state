import type { HomeAssistant } from "../ha/types";
import type { TranslationKey } from "../localize/localize";
import type { Describe, Room } from "../room";
import type { HistoryConfig, Range } from "./config";
import type { Change, Period, Point, Segment } from "./data";

/** A day of the room, from midnight to midnight. */
export interface Day extends Period {
  /** Days before today. */
  offset: number;
  /** The end or, for today, now. */
  until: number;
  moments: Segment[];
  overlays: Segment[];
}

/** The light of the day that is shown. */
export interface Light {
  /** Daylight in the room. */
  daylight: Point[];
  /** What each sensor measured, with the lamps. */
  sensors: Point[][];
  changes: Change[];
}

export interface HistoryView {
  hass: HomeAssistant;
  config: HistoryConfig;
  room: Room;
  describe: Describe;
  /** Whether it is the home, whose overlays are its own. */
  isHome: boolean;
  day: Day;
  light: Light;
  /** The last days, from the oldest to today. */
  week: Day[];
  range: Range;
  /** Width of the card, to know which labels fit. */
  width: number;
  /** Time under the pointer. */
  cursor?: number;
  /** Time of the change that is open in the log. */
  open?: number;
  loading: boolean;
  failed: boolean;
  shows(element: string): boolean;
  text(key: TranslationKey, values?: Record<string, string>): string;
  time(ms: number): string;
  lux(value: number): string;
  setCursor(time?: number): void;
  setOpen(time?: number): void;
  setRange(range: Range): void;
  setDay(offset: number): void;
}

/** Position of a time in the day, from 0 to 1. */
export const position = (time: number, { start, end }: Period): number =>
  (time - start) / (end - start);

export const percent = (value: number): string =>
  `${(value * 100).toFixed(3)}%`;

export const span = (segment: Period, period: Period) => ({
  left: percent(position(segment.start, period)),
  width: percent(
    position(segment.end, period) - position(segment.start, period),
  ),
});
