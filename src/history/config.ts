/** The options of the card with the history of a room. */
import type { Layouts, RoomConfig } from "../elements";

export const HISTORY_TYPE = "room-state-history-card";
export const HISTORY_EDITOR = `${HISTORY_TYPE}-editor`;

export const RANGES = ["day", "week"] as const;
export type Range = (typeof RANGES)[number];

export interface HistoryConfig extends RoomConfig {
  layout?: "bar" | "background" | "log";
  /** What the bar layout starts with. */
  range?: Range;
}

export const HISTORY_LAYOUTS: Layouts = {
  bar: {
    name: true,
    navigation: true,
    moments: true,
    overlays: true,
    light: true,
    sensors: true,
    times: true,
    legend: true,
    axis: true,
  },
  background: {
    name: true,
    navigation: true,
    overlays: true,
    sensors: true,
    times: true,
    levels: true,
    legend: true,
    axis: true,
  },
  log: {
    name: true,
    navigation: true,
    moments: true,
    overlays: true,
    light: true,
    axis: true,
  },
};

export const WEEK = 7;
