import type { HassEntity } from "home-assistant-js-websocket";
import { vi } from "vitest";
import type { HomeAssistant } from "../src/ha/types";

export const HOME = "home-1";
export const ROOM = "room-1";

const OVERLAYS = ["Sleep", "Away", "Guests", "Movie"];
const MOMENTS = ["dawn", "day", "dusk", "night"];
const APPEARANCE = {
  dawn: { icon: null, color: "#f4a259" },
  day: { icon: null, color: "#fddb4a" },
  dusk: { icon: null, color: "#e76f51" },
  night: { icon: null, color: "#3d5a98" },
  Sleep: { icon: "mdi:sleep", color: "#5c6bc0" },
  Away: { icon: "mdi:walk", color: null },
};

const stateObj = (
  entity_id: string,
  state: string,
  attributes: Record<string, unknown> = {},
): HassEntity =>
  ({
    entity_id,
    state,
    attributes,
    last_changed: new Date().toISOString(),
    last_updated: new Date().toISOString(),
    context: { id: "", user_id: null, parent_id: null },
  }) as HassEntity;

/** Entity IDs are renamed on purpose: only the registry identifies them. */
const entitiesOf = (
  prefix: string,
  isHome: boolean,
): [string, string, string, Record<string, unknown>?][] => [
  [`sensor.${prefix}_a`, "state", "night", { source: "moment" }],
  [`sensor.${prefix}_b`, "moment", "night", { options: MOMENTS }],
  [`sensor.${prefix}_c`, "reason", "room_light"],
  [`sensor.${prefix}_d`, "daylight", "12", { sensors: ["sensor.lux"] }],
  [
    `select.${prefix}_e`,
    "overlay",
    isHome ? "auto" : "home",
    {
      options: [
        ...(isHome ? ["auto"] : ["home", "auto"]),
        ...OVERLAYS,
        ...MOMENTS,
      ],
      returns_to: isHome ? "auto" : "home",
      usually_follows: isHome ? "auto" : "home",
      appearance: APPEARANCE,
    },
  ],
  [`number.${prefix}_f`, "level_dawn", "5"],
  [`number.${prefix}_g`, "level_day", "30"],
  [`number.${prefix}_h`, "level_dusk", "30"],
  [`number.${prefix}_i`, "level_night", "5"],
];

export type Changes = Record<string, [string, Record<string, unknown>?]>;

export const makeHass = (changes: Changes = {}): HomeAssistant => {
  const states: HomeAssistant["states"] = {
    "sensor.lux": stateObj("sensor.lux", "15"),
  };
  const entities: HomeAssistant["entities"] = {};
  for (const [device, prefix] of [
    [HOME, "casa"],
    [ROOM, "pieza"],
  ]) {
    for (const [id, translation_key, state, attributes] of entitiesOf(
      prefix,
      device === HOME,
    )) {
      states[id] = stateObj(id, state, attributes);
      entities[id] = {
        entity_id: id,
        device_id: device,
        platform: "room_state",
        translation_key,
      };
    }
  }
  for (const [id, [state, attributes]] of Object.entries(changes)) {
    states[id] = stateObj(id, state, {
      ...states[id]?.attributes,
      ...attributes,
    });
  }
  const names: Record<string, string> = { [HOME]: "Home", [ROOM]: "Bedroom" };
  return {
    states,
    entities,
    devices: {
      [HOME]: { id: HOME, name: "Home", name_by_user: null },
      [ROOM]: {
        id: ROOM,
        name: "Bedroom",
        name_by_user: null,
        via_device_id: HOME,
      },
    },
    language: "en",
    locale: { language: "en", time_format: "24", time_zone: "server" },
    config: { state: "RUNNING", time_zone: "America/Santiago" },
    themes: {},
    connection: { subscribeMessage: vi.fn().mockResolvedValue(vi.fn()) },
    localize: (key: string) => key,
    callWS: vi.fn(),
    callService: vi.fn().mockResolvedValue(undefined),
    formatEntityState: (obj: HassEntity, state?: string) => {
      const value = state ?? obj.state;
      return value[0].toUpperCase() + value.slice(1);
    },
    formatEntityStateToParts: () => [],
    formatEntityName: (obj: HassEntity, name: unknown) =>
      typeof name === "string"
        ? name
        : names[entities[obj.entity_id]!.device_id!],
  } as unknown as HomeAssistant;
};
