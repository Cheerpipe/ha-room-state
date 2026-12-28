/** How long an overlay lasts: a small label that opens the native menu. */
import { mdiMenuDown } from "@mdi/js";
import { css, html, nothing } from "lit";
import { renderIcon } from "../icon";
import { endText, type End } from "../room";
import type { ControlView } from "./view";

/** In minutes. */
const DURATIONS = [15, 30, 60, 120, 240];
const NO_LIMIT = "none";
const TIME = "time";

interface MenuOption {
  value: string;
  label: string;
}

const valueOf = ({ moment, time }: End): string =>
  moment ?? (time ? TIME : NO_LIMIT);

/** The moments to come. Until the present one would mean a whole day. */
const menuOptions = ({ room, text, hass }: ControlView): MenuOption[] => {
  const duration = (minutes: number) =>
    new Intl.NumberFormat(hass.locale.language, {
      style: "unit",
      unit: minutes < 60 ? "minute" : "hour",
      unitDisplay: "long",
    }).format(minutes < 60 ? minutes : minutes / 60);
  const options = [
    { value: NO_LIMIT, label: text("card.no_limit") },
    ...DURATIONS.map((value) => ({
      value: String(value),
      label: duration(value),
    })),
    ...room.moments
      .filter(({ selected }) => !selected)
      .map(({ id }) => ({ value: id, label: endText(hass, { moment: id }) })),
  ];
  const value = valueOf(room.end!);
  // An end that an automation or the clock set, which the menu doesn't offer.
  return options.some((option) => option.value === value)
    ? options
    : [{ value, label: room.ends }, ...options];
};

const optionIcon = ({ room }: ControlView, value: string) => {
  const moment = room.moments.find(({ id }) => id === value);
  return moment
    ? renderIcon(moment, room)
    : html`<ha-icon
        class="icon"
        .icon=${value === NO_LIMIT ? "mdi:timer-off-outline" : "mdi:timer-outline"}
      ></ha-icon>`;
};

/** From this width, in pixels, there is room for the name of the moment. */
const WORDS = 400;

/** "Until 22:13", "Until dawn", "Until ☾" or a crossed timer. */
const renderEnd = (view: ControlView, end: End) => {
  const { room, text, width } = view;
  if (end.time) return html`<span>${room.ends}</span>`;
  const value = valueOf(end);
  const known = room.moments.some(({ id }) => id === value);
  if (end.moment && (!known || width >= WORDS))
    return html`<span>${room.ends}</span>`;
  return html`
    ${end.moment ? html`<span>${text("card.until_short")}</span>` : nothing}
    ${optionIcon(view, value)}
  `;
};

export const renderUntil = (view: ControlView) => {
  const { room, shows, text } = view;
  if (!shows("until")) return nothing;
  if (!room.end) {
    // The end of what the home has is changed on the home.
    return room.homeEnd
      ? html`<span class="until fixed" title=${room.ends}>
          ${renderEnd(view, room.homeEnd)}
        </span>`
      : nothing;
  }
  const value = valueOf(room.end);
  const label = value === NO_LIMIT ? text("card.no_limit") : room.ends;
  return html`
    <ha-dropdown
      class="until-menu"
      placement="bottom-end"
      @wa-select=${(ev: CustomEvent<{ item: { value: string } }>) => {
        ev.stopPropagation();
        const chosen = ev.detail.item.value;
        if (chosen === value) return;
        if (chosen === NO_LIMIT) view.setEnd({});
        else if (DURATIONS.includes(Number(chosen)))
          view.setEnd({ minutes: Number(chosen) });
        else view.setEnd({ moment: chosen });
      }}
    >
      <button
        slot="trigger"
        type="button"
        class="until"
        aria-label=${`${text("card.duration")}: ${label}`}
        title=${label}
        ?disabled=${room.unavailable}
      >
        <ha-ripple></ha-ripple>
        ${renderEnd(view, room.end)}
        <ha-svg-icon class="arrow" .path=${mdiMenuDown}></ha-svg-icon>
      </button>
      ${menuOptions(view).map(
        (option) => html`
          <ha-dropdown-item
            .value=${option.value}
            .selected=${option.value === value}
          >
            <span slot="icon">${optionIcon(view, option.value)}</span>
            ${option.label}
          </ha-dropdown-item>
        `,
      )}
    </ha-dropdown>
  `;
};

export const untilStyles = css`
  @layer room {
    .until-menu {
      flex: none;
      pointer-events: auto;
    }
    .until {
      position: relative;
      overflow: hidden;
      flex: none;
      min-height: 40px;
      box-sizing: border-box;
      padding: 0 6px 0 12px;
      display: flex;
      align-items: center;
      gap: 4px;
      border-radius: 20px;
      background: color-mix(in srgb, var(--scene-ink) 14%, transparent);
      color: var(--scene-ink);
      font-size: var(--ha-font-size-s, 12px);
      font-weight: var(--ha-font-weight-medium);
      white-space: nowrap;
      --mdc-icon-size: 20px;
    }
    .until:focus-visible {
      box-shadow: 0 0 0 2px var(--scene-ink);
    }
    .until.fixed {
      padding: 0 12px;
      background: none;
    }
  }
`;
