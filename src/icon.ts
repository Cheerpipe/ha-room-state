import { html } from "lit";
import type { Option, Room } from "./room";

/** The icon the user chose or, for a moment, the one Home Assistant uses. */
export const renderIcon = (
  option: Pick<Option, "id" | "icon" | "isMoment">,
  room: Pick<Room, "momentObj" | "stateObj">,
) =>
  option.icon
    ? html`<ha-icon class="icon" .icon=${option.icon}></ha-icon>`
    : html`<ha-state-icon
        class="icon"
        .stateObj=${option.isMoment ? room.momentObj : room.stateObj}
        .stateValue=${option.id}
        .icon=${option.isMoment ? undefined : "mdi:layers-outline"}
      ></ha-state-icon>`;
