/** The state as a disc of its color, with the moments in a ring around it. */
import { css, html, nothing, svg } from "lit";
import { styleMap } from "lit/directives/style-map.js";
import { colorVars } from "../colors";
import { renderIcon } from "../icon";
import type { Room } from "../room";
import { renderMomentToggle, showsMoment } from "./moment";
import { renderOptions } from "./options";
import type { ControlView } from "./view";

const RADIUS = 40;
const GAP = 4;

const point = (degrees: number) => {
  const angle = (degrees * Math.PI) / 180;
  return [50 + RADIUS * Math.cos(angle), 50 + RADIUS * Math.sin(angle)];
};

const arc = (center: number, half: number): string => {
  const [x1, y1] = point(center - half);
  const [x2, y2] = point(center + half);
  const large = half > 90 ? 1 : 0;
  return `M${x1} ${y1}A${RADIUS} ${RADIUS} 0 ${large} 1 ${x2} ${y2}`;
};

/** Day is at the top and the rest follow clockwise, as the sun goes. */
export const ringAngles = (moments: string[]): number[] => {
  const top = Math.max(0, moments.indexOf("day"));
  return moments.map((_, i) => -90 + ((i - top) * 360) / moments.length);
};

const renderRing = (view: ControlView) => {
  const { moments, unavailable } = view.room;
  const angles = ringAngles(moments.map(({ id }) => id));
  const half = 180 / moments.length - GAP;
  return html`
    <div class="ring" role="group" aria-label=${view.text("card.moment")}>
      <svg viewBox="0 0 100 100" aria-hidden="true">
        ${moments.map(
          (moment, i) => svg`
            <path
              class=${`arc colored${moment.selected ? " selected" : ""}`}
              data-option=${moment.id}
              style=${styleMap(colorVars(moment.color))}
              d=${arc(angles[i], half)}
            ></path>
          `,
        )}
      </svg>
      ${moments.map((moment, i) => {
        const [x, y] = point(angles[i]);
        return html`
          <button
            type="button"
            class=${`arc-button colored${moment.selected ? " selected" : ""}`}
            data-option=${moment.id}
            style=${styleMap({
              ...colorVars(moment.color),
              left: `${x}%`,
              top: `${y}%`,
            })}
            aria-pressed=${String(moment.selected)}
            aria-label=${moment.name}
            title=${moment.name}
            ?disabled=${unavailable}
            @click=${() => view.setMoment(moment.id)}
          >
            ${renderIcon(moment, view.room)}
          </button>
        `;
      })}
    </div>
  `;
};

const renderDisc = (view: ControlView, room: Room) => html`
  <div class="face colored" style=${styleMap(colorVars(room.current.color))}>
    ${view.shows("icon") ? renderIcon(room.current, room) : nothing}
    ${
      view.shows("state")
        ? html`<div class="state">${room.current.name}</div>`
        : nothing
    }
  </div>
`;

export const renderDiscLayout = (view: ControlView) => {
  const { room, shows } = view;
  const ring = showsMoment(view);
  return html`
    <div class="content">
      ${shows("name") ? html`<div class="name">${room.name}</div>` : nothing}
      <div class=${`dial${ring ? " with-ring" : ""}`}>
        ${ring ? renderRing(view) : nothing} ${renderDisc(view, room)}
      </div>
      ${
        shows("info") && room.info
          ? html`<div class="info">${room.info}</div>`
          : nothing
      }
      ${renderOptions(view)} ${renderMomentToggle(view)}
    </div>
  `;
};

export const discStyles = css`
  @layer room {
    .disc .content {
      flex: 1;
    }
    .disc .content {
      padding: var(--ha-space-3, 12px);
      gap: var(--ha-space-4, 16px);
      justify-content: center;
    }
    .name {
      margin-bottom: calc(-1 * var(--ha-space-1, 4px));
      font-size: var(--ha-font-size-l);
      line-height: 24px;
      text-align: center;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .dial {
      --_size: min(100%, var(--room-disc-size, 168px));
      position: relative;
      align-self: center;
      width: var(--_size);
      aspect-ratio: 1;
    }
    .dial.with-ring {
      --_size: min(100%, var(--room-ring-size, 264px));
    }
    .face {
      position: absolute;
      inset: 0;
      border-radius: 50%;
      background: var(--option-color);
      color: var(--option-text-color);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: var(--ha-space-1, 4px);
      transition: background-color 180ms ease-in-out;
      --mdc-icon-size: 44px;
    }
    .with-ring .face {
      inset: 21%;
      --mdc-icon-size: 36px;
    }
    .face .state {
      max-width: 88%;
      font-size: var(--ha-font-size-xl);
      line-height: var(--ha-line-height-condensed, 1.2);
      text-align: center;
      overflow-wrap: anywhere;
    }
    .info {
      margin-top: calc(-1 * var(--ha-space-1, 4px));
      font-size: var(--ha-font-size-m);
      line-height: 20px;
      text-align: center;
      color: var(--secondary-text-color);
    }

    .ring,
    .ring svg {
      position: absolute;
      inset: 0;
    }
    .arc {
      fill: none;
      stroke: var(--room-option-background);
      stroke-width: 14;
      transition: stroke 180ms ease-in-out;
    }
    .arc.selected {
      stroke: var(--option-color);
    }
    .arc-button {
      position: absolute;
      width: 48px;
      height: 48px;
      margin: -24px;
      border-radius: 50%;
      display: grid;
      place-items: center;
      color: var(--primary-text-color);
      --mdc-icon-size: 24px;
    }
    .arc-button.selected {
      color: var(--option-text-color);
    }

    /* Without names the buttons are round, as those of a more-info. */
    .disc .content > .options:not(:has(.label)) {
      --_columns: var(--_round);
      --_gap: 8px;
      align-self: center;
      justify-content: center;
      gap: var(--_gap);
      max-width: calc(var(--_columns) * (48px + var(--_gap)));
    }
    @container (min-width: 500px) {
      .disc .content > .options:not(:has(.label)) {
        --_columns: var(--_count);
      }
    }
    @container (min-width: 320px) {
      .disc .content > .options:not(:has(.label)) {
        --_gap: 12px;
      }
    }
    .disc .content > .options .option:not(:has(.label)) {
      flex: none;
      width: 48px;
      min-height: 0;
      height: 48px;
      border-radius: 50%;
      --mdc-icon-size: 24px;
    }
  }
`;
