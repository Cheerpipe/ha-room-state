/** The options of the card that changes the state of a room. */
import type { Layouts, RoomConfig } from "../elements";

export const CONTROL_TYPE = "room-state-card";
export const CONTROL_EDITOR = `${CONTROL_TYPE}-editor`;

export const MOMENT_MODES = ["hidden", "collapsed", "visible"] as const;
export type MomentMode = (typeof MOMENT_MODES)[number];

export interface ControlConfig extends RoomConfig {
  layout?: "buttons" | "disc";
  /** The control that changes the time of day. */
  moment?: MomentMode;
  /** The overlays with a button of their own, in order. */
  overlays?: string[];
}

export const CONTROL_LAYOUTS: Layouts = {
  buttons: {
    icon: true,
    name: true,
    state: true,
    info: true,
    labels: true,
    more: true,
    pins: true,
  },
  disc: {
    name: true,
    icon: true,
    state: true,
    info: true,
    labels: false,
    more: true,
    pins: true,
  },
};

/** How many buttons fit in the first row, with one for the rest. */
const BUTTONS = 3;

/** The overlays with a button, from those the room has. */
export const mainOverlays = (
  config: ControlConfig,
  overlays: string[],
): string[] =>
  config.overlays?.length
    ? config.overlays.filter((id) => overlays.includes(id))
    : config.layout === "disc"
      ? overlays
      : overlays.slice(0, BUTTONS);
