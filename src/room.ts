/** What the integration says about a room, ready to be drawn. */
import type { RoomConfig } from "./elements";
import { isUsable, roomEntities, stateOf, type RoomEntities } from "./entities";
import { formatTime, resolveTimeZone } from "./ha/format";
import type { HassEntity, HomeAssistant } from "./ha/types";
import { localize, type TranslationKey } from "./localize/localize";

export const AUTO = "auto";
export const HOME = "home";
const MODE_ICONS: Record<string, string> = {
  [AUTO]: "mdi:brightness-auto",
  [HOME]: "mdi:home-outline",
};

/** When an overlay ends. Empty if it stays until it is taken off. */
export interface End {
  moment?: string;
  time?: Date;
  minutes?: number;
}

/** Something a room can be at: an overlay, or a moment of the day. */
export interface Option {
  id: string;
  name: string;
  icon?: string;
  /** Without a color, the accent of the card. */
  color?: string;
  isMoment: boolean;
  selected: boolean;
  /** Under the mode that is on, and what is left when it goes. */
  under?: boolean;
}

export interface Room {
  entities: RoomEntities;
  stateObj: HassEntity;
  momentObj: HassEntity | undefined;
  name: string;
  unavailable: boolean;
  /** What the room is at. */
  current: Option;
  /** Whom the state comes from, unless it was put on the room itself. */
  origin: { icon: string; text: string } | undefined;
  /** What was put on the room, if it is not what it goes back to. */
  chosen: Option | undefined;
  end: End | undefined;
  /** The end, in words. */
  ends: string;
  /** The end of what the home has, for a room that follows it. */
  homeEnd: End | undefined;
  /** Whom the room can follow: the home, or its own light. */
  follow: Option[];
  /** The overlays of the user. */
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
      icon: MODE_ICONS[id] ?? appearance[id]?.icon ?? undefined,
      color: appearance[id]?.color ?? undefined,
    };
  };
};

/** The time, if it is less than a day away: it can't be another. */
const timeSoon = (hass: HomeAssistant, date: Date): string | undefined =>
  date.getTime() - Date.now() < 24 * 3600_000
    ? formatTime(hass, date)
    : undefined;

const readEnd = ({ attributes }: HassEntity): End => ({
  moment: (attributes.until_moment as string | null) ?? undefined,
  time: attributes.until ? new Date(attributes.until as string) : undefined,
});

export const endText = (
  hass: HomeAssistant,
  { moment, time }: End,
  current?: string,
): string => {
  if (time) {
    return localize(hass, "card.until", {
      time:
        timeSoon(hass, time) ??
        new Intl.DateTimeFormat(hass.locale.language, {
          weekday: "short",
          hour: "numeric",
          minute: "2-digit",
          timeZone: resolveTimeZone(hass),
        }).format(time),
    });
  }
  if (!moment) return localize(hass, "card.until_removed");
  // At night, "until night" would read as if it were over.
  const again = moment === current ? "until_next" : "until";
  return localize(
    hass,
    (moment === "next"
      ? "card.until_next_moment"
      : `card.${again}_${moment}`) as TranslationKey,
  );
};

/** Nothing if it was put on the room itself: its button already says so. */
const readOrigin = (
  hass: HomeAssistant,
  stateObj: HassEntity,
  momentObj: HassEntity | undefined,
  mode: string | undefined,
  pinned: boolean,
): Room["origin"] => {
  const { source } = stateObj.attributes;
  const corrected = Boolean(momentObj?.attributes.corrected);
  if (mode === HOME) {
    return {
      icon: MODE_ICONS[HOME],
      text: localize(
        hass,
        source !== "home"
          ? corrected
            ? "card.corrected_from_home"
            : "card.auto_from_home"
          : pinned
            ? "card.pinned_by_home"
            : "card.from_home",
      ),
    };
  }
  if (source !== "moment") return undefined;
  return {
    icon: MODE_ICONS[AUTO],
    text: localize(hass, corrected ? "card.corrected" : "card.automatic"),
  };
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
      under:
        id !== overlayObj?.state && id === overlayObj?.attributes.returns_to,
    }),
  );
  const usable = isUsable(stateObj.state);
  const mode = overlayObj?.state;
  const { returns_to: under, usually_follows: usual = under } =
    overlayObj?.attributes ?? {};
  const resting = !usable || (mode === under && mode === usual);
  const stateEnd = readEnd(stateObj);
  const homeEnd =
    mode === HOME &&
    stateObj.attributes.source === "home" &&
    mode === under &&
    (stateEnd.moment || stateEnd.time)
      ? stateEnd
      : undefined;
  const ends = endText(hass, stateEnd, momentObj?.state);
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
    origin: usable
      ? readOrigin(
          hass,
          stateObj,
          momentObj,
          mode,
          describe(stateObj.state).isMoment,
        )
      : undefined,
    chosen: resting ? undefined : all.find(({ selected }) => selected),
    end: resting || homeEnd ? undefined : stateEnd,
    homeEnd,
    ends,
    follow: all.filter(({ id }) => MODE_ICONS[id]),
    overlays: all.filter(({ id, isMoment }) => !isMoment && !MODE_ICONS[id]),
    pins: all.filter((option) => option.isMoment),
    moments: ((momentObj?.attributes.options ?? []) as string[]).map((id) => ({
      ...describe(id),
      selected: id === momentObj?.state,
    })),
  };
};
