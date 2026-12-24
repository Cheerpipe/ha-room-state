/** Finds the entities of a room, whatever they were renamed to. */
import { DOMAIN } from "./elements";
import type { HassEntity, HomeAssistant } from "./ha/types";

export const MOMENTS = ["dawn", "day", "dusk", "night"] as const;

/** The integration's entity for each role, as `domain.translation_key`. */
const KEYS = {
  state: "sensor.state",
  overlay: "select.overlay",
  moment: "sensor.moment",
  reason: "sensor.reason",
  daylight: "sensor.daylight",
  dawn: "number.level_dawn",
  day: "number.level_day",
  dusk: "number.level_dusk",
  night: "number.level_night",
} as const;
export type Role = keyof typeof KEYS;
export type RoomEntities = Partial<Record<Role, string>>;

type Registries = Pick<HomeAssistant, "entities" | "devices">;

export const roomEntities = (
  hass: Registries,
  device: string | undefined,
): RoomEntities => {
  if (!device) return {};
  const found = new Map<string, string>();
  for (const entry of Object.values(hass.entities)) {
    if (entry?.device_id === device && entry.platform === DOMAIN) {
      const domain = entry.entity_id.split(".")[0];
      found.set(`${domain}.${entry.translation_key}`, entry.entity_id);
    }
  }
  return Object.fromEntries(
    Object.entries(KEYS).flatMap(([role, key]) =>
      found.has(key) ? [[role, found.get(key)]] : [],
    ),
  );
};

/** The room that an entity belongs to. */
export const roomOf = (
  hass: Registries,
  entityId: string,
): string | undefined => {
  const entry = hass.entities[entityId];
  return entry?.platform === DOMAIN
    ? (entry.device_id ?? undefined)
    : undefined;
};

/** The home is the device that the rooms hang from. */
export const isHome = (hass: Registries, device: string | undefined) =>
  !hass.devices[device ?? ""]?.via_device_id;

/** The first room, to start a new card with. */
export const findRoom = (hass: Registries): string | undefined => {
  const devices = Object.values(hass.entities)
    .filter((entry) => entry?.platform === DOMAIN && entry.device_id)
    .map((entry) => entry!.device_id!)
    .filter((device) => hass.devices[device]);
  return devices.find((device) => !isHome(hass, device)) ?? devices[0];
};

export const stateOf = (
  hass: Pick<HomeAssistant, "states">,
  entityId: string | undefined,
): HassEntity | undefined => (entityId ? hass.states[entityId] : undefined);

export const isUsable = (state: string | undefined): state is string =>
  state !== undefined && state !== "unavailable" && state !== "unknown";
