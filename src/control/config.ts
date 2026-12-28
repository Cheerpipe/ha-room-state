/** The options of the card that changes the state of a room. */
import type { Layouts, RoomConfig } from "../elements";
import type { Option } from "../room";

export const CONTROL_TYPE = "room-state-card";
export const CONTROL_EDITOR = `${CONTROL_TYPE}-editor`;

export interface ControlConfig extends RoomConfig {
  layout?: "horizon";
  /** The overlays to show, in order. */
  overlays?: string[];
}

/** There is only one, so nobody has to choose it. */
export const CONTROL_LAYOUTS: Layouts = {
  horizon: {
    name: true,
    state: true,
    info: true,
    until: true,
    labels: true,
  },
};

const OLD_LAYOUTS = ["buttons", "disc"];
const OLD_OPTIONS = ["moment", "show_icon", "show_more", "show_pins"];

/** Leaves out what version 0.0.4 had, for its cards to keep working. */
export const upgradeConfig = <Config extends RoomConfig>(
  config: Config,
): Config => {
  if (!config) return config;
  const old = OLD_LAYOUTS.includes(config.layout as string);
  return Object.fromEntries(
    Object.entries(config).filter(
      ([key]) =>
        !OLD_OPTIONS.includes(key) &&
        // The names on the buttons were off by default in one of them.
        !(old && (key === "layout" || key === "show_labels")),
    ),
  ) as Config;
};

/**
 * The overlays to show, in order. All of them, unless some that still exist
 * were chosen: the list of version 0.0.4 could have nothing but `auto`.
 */
export const shownOverlays = (
  { overlays = [] }: ControlConfig,
  all: Option[],
): Option[] => {
  const chosen = overlays.flatMap(
    (id) => all.find((option) => option.id === id) ?? [],
  );
  return chosen.length ? chosen : all;
};
