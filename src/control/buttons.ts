/** A tile of the room, with a button for each overlay. */
import { css, html, nothing } from "lit";
import { styleMap } from "lit/directives/style-map.js";
import { colorVars } from "../colors";
import { renderIcon } from "../icon";
import { renderMoment } from "./moment";
import { renderOptions } from "./options";
import type { ControlView } from "./view";

/** "Night · Automatic, since 20:37", with the parts that are shown. */
export const statusLine = ({ room, shows }: ControlView): string =>
  [shows("state") && room.current.name, shows("info") && room.info]
    .filter(Boolean)
    .join(" · ");

export interface TileOptions {
  interactive: boolean;
  gestures: object;
  fixedHeight: boolean;
  onAction: (ev: CustomEvent) => void;
}

export const renderButtons = (view: ControlView, tile: TileOptions) => {
  const { room, shows } = view;
  const line = statusLine(view);
  const body = html`${renderOptions(view)} ${renderMoment(view)}`;
  if (!shows("icon") && !shows("name") && !line) {
    return html`<div class="content bare">${body}</div>`;
  }
  return html`
    <ha-tile-container
      class="colored"
      style=${styleMap(colorVars(room.current.color))}
      .fixedInfoHeight=${tile.fixedHeight}
      .interactive=${tile.interactive}
      .actionHandlerOptions=${tile.gestures}
      @action=${tile.onAction}
    >
      ${
        shows("icon")
          ? html`<ha-tile-icon
              slot="icon"
              .interactive=${tile.interactive}
              .accessibleLabel=${`${room.name}: ${room.current.name}`}
              .actionHandlerOptions=${tile.gestures}
              @action=${(ev: CustomEvent) => {
                ev.stopPropagation();
                tile.onAction(ev);
              }}
            >
              <span slot="icon">${renderIcon(room.current, room)}</span>
            </ha-tile-icon>`
          : nothing
      }
      <ha-tile-info slot="info">
        ${shows("name") ? html`<span slot="primary">${room.name}</span>` : nothing}
        ${line ? html`<span slot="secondary">${line}</span>` : nothing}
      </ha-tile-info>
      <div slot="features" class="content">${body}</div>
    </ha-tile-container>
  `;
};

export const buttonsStyles = css`
  @layer room {
    ha-tile-container {
      --tile-color: var(--option-color);
    }
    ha-tile-icon {
      --tile-icon-color: var(--option-icon-color);
    }
    .buttons .content {
      gap: var(--ha-space-3, 12px);
    }
    .buttons .bare {
      padding: var(--ha-space-3, 12px);
    }
    .buttons.plain .content {
      padding-inline: 0;
    }
  }
`;
