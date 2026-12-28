/**
 * Whom the room follows, and the modes. The filled button is the one that was
 * chosen; the outlined one, what the home has on. Whom it follows stays marked
 * under a mode, which goes when its button is pressed again.
 */
import { css, html, nothing } from "lit";
import { classMap } from "lit/directives/class-map.js";
import { styleMap } from "lit/directives/style-map.js";
import { renderIcon } from "../icon";
import type { Option } from "../room";
import { shownOverlays } from "./config";
import type { ControlView } from "./view";

const renderOption = (view: ControlView, option: Option) => {
  const { room } = view;
  const labels = view.shows("labels");
  const isOn = option.selected && room.overlays.includes(option);
  const hint = isOn
    ? view.text("card.take_off", { name: option.name })
    : option.under
      ? view.text("card.goes_back", { name: option.name })
      : option.name;
  return html`
    <button
      type="button"
      class=${classMap({
        option: true,
        selected: option.selected,
        under: Boolean(option.under),
        inherited: !option.selected && option.id === room.current.id,
      })}
      data-option=${option.id}
      aria-pressed=${String(option.selected)}
      aria-label=${option.name}
      title=${labels && hint === option.name ? nothing : hint}
      ?disabled=${room.unavailable}
      @click=${() => (isOn ? view.clearOverlay() : view.setOverlay(option.id))}
    >
      <ha-ripple ?disabled=${room.unavailable}></ha-ripple>
      ${renderIcon(option, room)}
      ${labels ? html`<span class="label">${option.name}</span>` : nothing}
    </button>
  `;
};

/** As many as can be read in a row, and rows about as long as each other. */
export const columns = (count: number, width: number): number => {
  const most = width >= 460 ? 6 : 4;
  return Math.ceil(count / Math.max(1, Math.ceil(count / most)));
};

export const renderGround = (view: ControlView) => {
  const { room, text } = view;
  const overlays = shownOverlays(view.config, room.overlays);
  const row = columns(overlays.length, view.width);
  const tall = overlays.length > row;
  return html`
    <div
      class=${classMap({ ground: true, tall })}
      style=${styleMap({
        "--_follow": tall ? "1" : String(room.follow.length),
        "--_row": String(row),
      })}
    >
      <div class="follow" role="group" aria-label=${text("card.follow")}>
        ${room.follow.map((option) => renderOption(view, option))}
      </div>
      ${
        overlays.length
          ? html`
              <div
                class="overlays"
                role="group"
                aria-label=${text("card.overlay")}
              >
                ${overlays.map((option) => renderOption(view, option))}
              </div>
            `
          : nothing
      }
    </div>
  `;
};

export const groundStyles = css`
  @layer room {
    .ground {
      position: relative;
      /* Without a line of sky between the hills and it. */
      margin-top: -1px;
      padding: 5px 10px 12px;
      display: flex;
      gap: 10px;
      background: var(--scene-near);
    }
    /* With too few rows, the buttons that don't fit are a scroll away. */
    .fixed-height .ground {
      overflow-y: auto;
      scrollbar-width: none;
    }
    .follow {
      flex: var(--_follow) 1 0;
      min-width: 0;
      display: flex;
      border-radius: var(--room-option-radius);
      background: var(--ground-option);
    }
    .follow > .option {
      flex: 1 1 0;
      background: none;
    }
    .tall > .follow {
      flex-direction: column;
    }
    .overlays {
      flex: var(--_row) 1 0;
      min-width: 0;
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }
    .overlays > .option {
      flex: 1 1 calc((100% - (var(--_row) - 1) * 6px) / var(--_row) - 0.1px);
    }
    .option {
      position: relative;
      overflow: hidden;
      min-width: 0;
      min-height: 58px;
      padding: 6px 0;
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 3px;
      border-radius: var(--room-option-radius);
      background: var(--ground-option);
      color: white;
      font-size: 11px;
      line-height: 12px;
      font-weight: var(--ha-font-weight-medium, 500);
      transition:
        background-color 180ms ease-in-out,
        color 180ms ease-in-out,
        box-shadow 180ms ease-in-out;
      --mdc-icon-size: 22px;
      --ha-ripple-color: white;
    }
    .option:disabled {
      color: white;
    }
    .option.selected {
      background: white;
      color: #14182b;
      --ha-ripple-color: #14182b;
    }
    .option.under {
      background: rgb(255 255 255 / 26%);
    }
    .option.inherited {
      box-shadow: inset 0 0 0 2px white;
    }
    .option:focus-visible {
      box-shadow: inset 0 0 0 3px var(--room-accent-color);
    }
    .option .label {
      max-width: 100%;
      overflow: hidden;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      text-align: center;
      text-overflow: ellipsis;
    }
    .unavailable .ground > * {
      opacity: 0.5;
    }
    .unavailable .option.selected {
      background: none;
      color: white;
    }
    @container (min-width: 400px) {
      .option {
        font-size: var(--ha-font-size-s, 12px);
        line-height: 14px;
      }
    }
    @container (min-width: 620px) {
      .option {
        flex-direction: row;
        gap: var(--ha-space-2, 8px);
        min-height: 48px;
      }
    }
    @container (max-width: 319px) {
      .ground {
        flex-direction: column;
        gap: 6px;
      }
      .ground > * {
        flex: none;
      }
      .tall > .follow {
        flex-direction: row;
      }
      .option {
        min-height: 48px;
      }
    }
    /* Half a column of a phone. */
    @container (max-width: 259px) {
      .overlays > .option {
        flex-basis: calc(50% - 3.1px);
        padding-inline: 4px;
      }
      .fixed-height .ground {
        padding-bottom: 8px;
      }
      .fixed-height .option {
        min-height: 44px;
        padding-block: 3px;
      }
    }
  }
`;
