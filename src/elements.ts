/** The options that both cards share, and what each layout can show. */
import type { ActionConfig, EntityName, LovelaceCardConfig } from "./ha/types";

export const DOMAIN = "room_state";

export const APPEARANCES = ["card", "plain"] as const;
export type Appearance = (typeof APPEARANCES)[number];

export interface RoomConfig extends LovelaceCardConfig {
  layout?: string;
  /** A room of the integration, or its home. */
  device?: string;
  name?: EntityName;
  color?: string;
  appearance?: Appearance;
  tap_action?: ActionConfig;
  hold_action?: ActionConfig;
  double_tap_action?: ActionConfig;
}

/** The elements of a layout, and whether it shows each by default. */
export type Layouts = Record<string, Record<string, boolean>>;

export const layoutOf = (layouts: Layouts, config: RoomConfig): string =>
  config.layout ?? Object.keys(layouts)[0];

export const elementsOf = (layouts: Layouts, config: RoomConfig): string[] =>
  Object.keys(layouts[layoutOf(layouts, config)] ?? {});

export const shownByDefault = (
  layouts: Layouts,
  config: RoomConfig,
  element: string,
): boolean => layouts[layoutOf(layouts, config)]?.[element] ?? false;

/** Whether the layout has the element and the options leave it visible. */
export const isShown = (
  layouts: Layouts,
  config: RoomConfig,
  element: string,
): boolean =>
  elementsOf(layouts, config).includes(element) &&
  ((config[`show_${element}`] as boolean | undefined) ??
    shownByDefault(layouts, config, element));

/** Throws, as Home Assistant expects, for an option with another value. */
export const assertOneOf = (
  config: RoomConfig,
  option: string,
  values: readonly string[],
): void => {
  const value = config[option];
  if (value !== undefined && !values.includes(value as string)) {
    throw new Error(`"${option}" must be one of: ${values.join(", ")}`);
  }
};

export const assertRoomConfig = (
  config: RoomConfig,
  layouts: Layouts,
): void => {
  if (!config) throw new Error("Invalid configuration");
  assertOneOf(config, "layout", Object.keys(layouts));
  assertOneOf(config, "appearance", APPEARANCES);
  if (config.device !== undefined && typeof config.device !== "string") {
    throw new Error('"device" must be the ID of a device');
  }
};
