/** The time of day, for when the light got it wrong. */
import { mdiChevronDown } from "@mdi/js";
import { css, html, nothing } from "lit";
import { styleMap } from "lit/directives/style-map.js";
import { colorVars } from "../colors";
import { renderIcon } from "../icon";
import type { Option } from "../room";
import type { ControlView } from "./view";

export const showsMoment = ({ config, momentOpen }: ControlView): boolean =>
  config.moment === "visible" || (config.moment === "collapsed" && momentOpen);

/** The row that opens the control when it is collapsed. */
export const renderMomentToggle = (view: ControlView) => {
  if (view.config.moment !== "collapsed") return nothing;
  const current = view.room.moments.find(({ selected }) => selected);
  return html`
    <button
      type="button"
      class="moment-toggle"
      aria-expanded=${String(view.momentOpen)}
      @click=${view.toggleMoment}
    >
      <span class="title">${view.text("card.moment")}</span>
      ${
        current
          ? html`<span class="value">
              ${renderIcon(current, view.room)}${current.name}
            </span>`
          : nothing
      }
      <ha-svg-icon class="chevron" .path=${mdiChevronDown}></ha-svg-icon>
    </button>
  `;
};

/**
 * The icon and the name of a moment. The native control writes on the selected
 * one in white, which can't be read on yellow, so the name goes with the icon.
 */
const renderFace = (view: ControlView, moment: Option) => html`
  <div
    style=${styleMap({
      display: "flex",
      "flex-direction": "column",
      "align-items": "center",
      gap: "4px",
      "max-width": "100%",
      "line-height": "1.2",
      color: moment.selected ? "var(--option-text-color)" : undefined,
    })}
  >
    ${renderIcon(moment, view.room)}
    <span>${moment.name}</span>
  </div>
`;

/** The native segmented control, in the color of the moment. */
export const renderMomentSelect = (view: ControlView) => {
  const { room } = view;
  const current = room.moments.find(({ selected }) => selected);
  return html`
    <ha-control-select
      class="moment-select colored"
      style=${styleMap(colorVars(current?.color))}
      .label=${view.text("card.moment")}
      .value=${current?.id}
      .options=${room.moments.map((moment) => ({
        value: moment.id,
        ariaLabel: moment.name,
        icon: renderFace(view, moment),
      }))}
      .disabled=${room.unavailable}
      @value-changed=${(ev: CustomEvent<{ value?: string }>) => {
        ev.stopPropagation();
        const { value } = ev.detail;
        if (value && value !== current?.id) view.setMoment(value);
      }}
    ></ha-control-select>
  `;
};

export const renderMoment = (view: ControlView) => {
  const { moment = "hidden" } = view.config;
  if (moment === "hidden") return nothing;
  return html`
    <div class="moment">
      ${
        moment === "collapsed"
          ? renderMomentToggle(view)
          : html`<div class="title">${view.text("card.moment")}</div>`
      }
      ${
        showsMoment(view)
          ? html`
              ${renderMomentSelect(view)}
              <div class="caption">${view.text("card.moment_info")}</div>
            `
          : nothing
      }
    </div>
  `;
};

export const momentStyles = css`
  @layer room {
    .moment {
      display: flex;
      flex-direction: column;
      gap: var(--ha-space-2, 8px);
    }
    .title {
      font-size: var(--ha-font-size-m);
      line-height: 20px;
      font-weight: var(--ha-font-weight-medium);
      color: var(--primary-text-color);
    }
    .moment-toggle {
      width: 100%;
      min-height: 40px;
      display: flex;
      align-items: center;
      gap: var(--ha-space-2, 8px);
      text-align: start;
      border-radius: var(--room-option-radius);
      color: var(--secondary-text-color);
      font-size: var(--ha-font-size-m);
      --mdc-icon-size: 20px;
    }
    .moment-toggle .title {
      flex: 1;
    }
    .moment-toggle .value {
      display: flex;
      align-items: center;
      gap: var(--ha-space-1, 4px);
      --mdc-icon-size: 18px;
    }
    .chevron {
      transition: transform 180ms ease-in-out;
    }
    [aria-expanded="true"] > .chevron {
      transform: rotate(180deg);
    }
    .moment-select {
      --control-select-color: var(--option-color);
      --control-select-thickness: 56px;
      --control-select-border-radius: var(--room-option-radius);
      font-size: var(--ha-font-size-s);
    }
  }
`;
