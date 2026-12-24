/** The buttons that put an overlay on the room, or take it off. */
import { mdiDotsHorizontal, mdiPinOutline } from "@mdi/js";
import { css, html, nothing } from "lit";
import { classMap } from "lit/directives/class-map.js";
import { styleMap } from "lit/directives/style-map.js";
import { colorVars } from "../colors";
import { renderIcon } from "../icon";
import type { Option } from "../room";
import { mainOverlays } from "./config";
import type { ControlView } from "./view";

const renderOption = (
  view: ControlView,
  option: Option,
  labels: boolean,
) => html`
  <button
    type="button"
    class=${classMap({ option: true, colored: true, selected: option.selected })}
    data-option=${option.id}
    style=${styleMap(colorVars(option.color))}
    aria-pressed=${String(option.selected)}
    aria-label=${option.name}
    title=${labels ? nothing : option.name}
    ?disabled=${view.room.unavailable}
    @click=${() => view.setOverlay(option.id)}
  >
    <ha-ripple ?disabled=${view.room.unavailable}></ha-ripple>
    ${renderIcon(option, view.room)}
    ${labels ? html`<span class="label">${option.name}</span>` : nothing}
  </button>
`;

/** Which overlays are at hand, and which behind the last button. */
const split = ({ room, config, shows }: ControlView) => {
  const ids = mainOverlays(
    config,
    room.overlays.map(({ id }) => id),
  );
  const main = ids.map((id) => room.overlays.find((item) => item.id === id)!);
  const rest = shows("more")
    ? room.overlays.filter(({ id }) => !ids.includes(id))
    : [];
  return { main, rest, pins: shows("pins") ? room.pins : [] };
};

/** Shows the option in force if it is one of those it hides. */
const renderMore = (
  view: ControlView,
  rest: Option[],
  pins: Option[],
  labels: boolean,
) => {
  const { room, text } = view;
  const chosen = [...rest, ...pins].find(({ selected }) => selected);
  const label = text(rest.length ? "card.more" : "card.pin");
  return html`
    <button
      type="button"
      class=${classMap({
        option: true,
        more: true,
        colored: true,
        selected: Boolean(chosen),
      })}
      style=${styleMap(colorVars(chosen?.color))}
      aria-expanded=${String(view.moreOpen)}
      aria-label=${chosen ? `${label}: ${chosen.name}` : label}
      title=${labels ? nothing : label}
      ?disabled=${room.unavailable}
      @click=${view.toggleMore}
    >
      <ha-ripple ?disabled=${room.unavailable}></ha-ripple>
      ${
        chosen
          ? renderIcon(chosen, room)
          : html`<ha-svg-icon
              class="icon"
              .path=${rest.length ? mdiDotsHorizontal : mdiPinOutline}
            ></ha-svg-icon>`
      }
      ${
        labels
          ? html`<span class="label">${chosen?.name ?? label}</span>`
          : nothing
      }
    </button>
  `;
};

/** The length of rows that are about as long as each other. */
const balanced = (count: number, most: number): string =>
  String(Math.ceil(count / Math.ceil(count / most)));

/** How many buttons go in a row on a narrow card: with names, or round. */
export const columns = (count: number): Record<string, string> => ({
  "--_count": String(count),
  "--_narrow": balanced(count, 4),
  "--_round": balanced(count, 5),
});

export const renderOptions = (view: ControlView) => {
  const { main, rest, pins } = split(view);
  const labels = view.shows("labels");
  const hasMore = rest.length + pins.length > 0;
  return html`
    <div
      class="options"
      role="group"
      aria-label=${view.text("card.overlay")}
      style=${styleMap(columns(main.length + (hasMore ? 1 : 0)))}
    >
      ${main.map((option) => renderOption(view, option, labels))}
      ${hasMore ? renderMore(view, rest, pins, labels) : nothing}
    </div>
    ${
      hasMore && view.moreOpen
        ? html`
            <div class="panel">
              ${
                rest.length
                  ? html`<div
                      class="options rest"
                      style=${styleMap(columns(rest.length))}
                    >
                      ${rest.map((option) => renderOption(view, option, true))}
                    </div>`
                  : nothing
              }
              ${
                pins.length
                  ? html`
                      <div class="caption">${view.text("card.pin_info")}</div>
                      <div
                        class="options pins"
                        style=${styleMap(columns(pins.length))}
                      >
                        ${pins.map((pin) => renderOption(view, pin, true))}
                      </div>
                    `
                  : nothing
              }
            </div>
          `
        : nothing
    }
  `;
};

export const optionsStyles = css`
  @layer room {
    .options {
      /* On a narrow card, more than four go in two rows. */
      --_columns: var(--_narrow, 4);
      display: flex;
      flex-wrap: wrap;
      gap: var(--ha-space-2, 8px);
    }
    @container (min-width: 480px) {
      .options {
        --_columns: var(--_count, 4);
      }
    }
    .options > .option {
      flex: 1 1
        max(
          56px,
          (100% - (var(--_columns) - 1) * 8px) / var(--_columns) - 0.1px
        );
    }
    .option {
      position: relative;
      overflow: hidden;
      min-width: 0;
      min-height: 56px;
      padding: var(--ha-space-2, 8px) var(--ha-space-1, 4px);
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: var(--ha-space-1, 4px);
      border-radius: var(--room-option-radius);
      background: var(--room-option-background);
      color: var(--primary-text-color);
      font-size: var(--ha-font-size-s);
      line-height: var(--ha-line-height-condensed, 1.2);
      font-weight: var(--ha-font-weight-medium);
      transition:
        background-color 180ms ease-in-out,
        color 180ms ease-in-out,
        box-shadow 180ms ease-in-out;
      --mdc-icon-size: 20px;
      --ha-ripple-color: var(--option-color);
    }
    .option.selected {
      background: var(--option-color);
      color: var(--option-text-color);
      --ha-ripple-color: var(--option-text-color);
    }
    .option .label {
      max-width: 100%;
      overflow: hidden;
      text-overflow: ellipsis;
      hyphens: auto;
      overflow-wrap: anywhere;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      text-align: center;
    }
    .panel {
      display: flex;
      flex-direction: column;
      gap: var(--ha-space-2, 8px);
    }
    .caption {
      font-size: var(--ha-font-size-s);
      line-height: 16px;
      color: var(--secondary-text-color);
    }
  }
`;
