/** What the integration says about a room, ready to be drawn. */
import type { RoomConfig } from "./elements";
import { isUsable, roomEntities, stateOf, type RoomEntities } from "./entities";
import { formatTime, startOfDay, resolveTimeZone } from "./ha/format";
import type { HassEntity, HomeAssistant } from "./ha/types";
import { localize } from "./localize/localize";

export const AUTO = "auto";
const AUTO_ICON = "mdi:brightness-auto";

/** Something a room can be at: an overlay, or a moment of the day. */
export interface Option {
  id: string;
  name: string;
  icon?: string;
  /** Without a color, the accent of the card. */
  color?: string;
  isMoment: boolean;
  selected: boolean;
}

export interface Room {
  entities: RoomEntities;
  stateObj: HassEntity;
  momentObj: HassEntity | undefined;
  name: string;
  unavailable: boolean;
  /** What the room is at. */
  current: Option;
  /** Where it comes from and how long it lasts. */
  info: string;
  /** Auto and the overlays. */
  overlays: Option[];
  /** The moments, to hold one by hand. */
  pins: Option[];
  /** The moments, with the one the light leads to. */
  moments: Option[];
}

/** Describes overlays and moments by the name that the entities use. */
export type Describe = (id: string) => Omit<Option, "selected">;

export const describer = (
  hass: HomeAssistant,
  entities: RoomEntities,
): Describe => {
  const overlayObj = stateOf(hass, entities.overlay);
  const momentObj = stateOf(hass, entities.moment);
  const appearance = (overlayObj?.attributes.appearance ?? {}) as Record<
    string,
    { icon?: string | null; color?: string | null } | undefined
  >;
  const moments = (momentObj?.attributes.options ?? []) as string[];
  return (id) => {
    const isMoment = moments.includes(id);
    const stateObj = isMoment ? momentObj : overlayObj;
    return {
      id,
      isMoment,
      name: stateObj ? hass.formatEntityState(stateObj, id) : id,
      icon: id === AUTO ? AUTO_ICON : (appearance[id]?.icon ?? undefined),
      color: appearance[id]?.color ?? undefined,
    };
  };
};

/** The time, if it was today: "21:40" says little about another day. */
const timeToday = (hass: HomeAssistant, date: Date): string | undefined => {
  const start = startOfDay(new Date(), resolveTimeZone(hass)).getTime();
  const day = date.getTime() - start;
  return day >= 0 && day < 24 * 3600_000 ? formatTime(hass, date) : undefined;
};

const readInfo = (
  hass: HomeAssistant,
  stateObj: HassEntity,
  momentObj: HassEntity | undefined,
  overlayObj: HassEntity | undefined,
): string => {
  const { source, until, until_next_moment } = stateObj.attributes;
  if (source === "moment") {
    const how = localize(
      hass,
      momentObj?.attributes.corrected ? "card.corrected" : "card.automatic",
    );
    const time = timeToday(hass, new Date(stateObj.last_changed));
    return time ? localize(hass, "card.since", { how, time }) : how;
  }
  const end = until ? new Date(until as string) : undefined;
  const ends = end
    ? localize(hass, "card.until", {
        time:
          timeToday(hass, end) ??
          new Intl.DateTimeFormat(hass.locale.language, {
            weekday: "short",
            hour: "numeric",
            minute: "2-digit",
            timeZone: resolveTimeZone(hass),
          }).format(end),
      })
    : localize(
        hass,
        until_next_moment ? "card.until_next_moment" : "card.until_removed",
      );
  // A room without an overlay of its own shows the one of the home.
  return source === "home" && overlayObj?.state === AUTO
    ? localize(hass, "card.from_home", { ends })
    : ends;
};

export const readRoom = (
  hass: HomeAssistant,
  config: RoomConfig,
): Room | undefined => {
  const entities = roomEntities(hass, config.device);
  const stateObj = stateOf(hass, entities.state);
  if (!stateObj) return undefined;
  const momentObj = stateOf(hass, entities.moment);
  const overlayObj = stateOf(hass, entities.overlay);
  const describe = describer(hass, entities);
  const all = ((overlayObj?.attributes.options ?? []) as string[]).map(
    (id): Option => ({
      ...describe(id),
      selected: id === overlayObj?.state,
    }),
  );
  const usable = isUsable(stateObj.state);
  return {
    entities,
    stateObj,
    momentObj,
    name: hass.formatEntityName(stateObj, config.name ?? { type: "device" }),
    unavailable: !usable,
    current: usable
      ? { ...describe(stateObj.state), selected: true }
      : {
          id: stateObj.state,
          name: hass.formatEntityState(stateObj),
          icon: "mdi:help-circle-outline",
          color: "var(--state-unavailable-color)",
          isMoment: false,
          selected: true,
        },
    info: usable ? readInfo(hass, stateObj, momentObj, overlayObj) : "",
    overlays: all.filter((option) => !option.isMoment),
    pins: all.filter((option) => option.isMoment),
    moments: ((momentObj?.attributes.options ?? []) as string[]).map((id) => ({
      ...describe(id),
      selected: id === momentObj?.state,
    })),
  };
};
