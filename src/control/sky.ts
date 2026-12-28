/**
 * The moments of the day along the way of the sun. The big circle is what the
 * room is at, and can be taken to a moment. The small one is where the light
 * is, when the room is at something else.
 */
import { css, html, nothing, svg, unsafeCSS } from "lit";
import { classMap } from "lit/directives/class-map.js";
import { styleMap } from "lit/directives/style-map.js";
import { colorVars } from "../colors";
import { renderIcon } from "../icon";
import type { Option } from "../room";
import {
  ALONG,
  around,
  linePath,
  NARROW,
  progress,
  stretchesTo,
  wayOf,
  type Scene,
  type Stretch,
} from "./scene";
import type { ControlView } from "./view";

/** Left, top and size, away from the names. */
const STARS = [
  [5, 30, 2],
  [27, 66, 3],
  [6, 74, 2],
  [47, 54, 2],
  [53, -4, 3],
  [73, 24, 2],
  [81, 4, 3],
  [94, 22, 2],
  [66, 2, 2],
];

const renderWeather = (shown: Option) => {
  if (shown.isMoment && shown.id === "day") {
    return html`<i class="cloud"></i><i class="cloud small"></i>`;
  }
  if (shown.isMoment && shown.id !== "night") return nothing;
  return STARS.map(
    ([left, top, size]) =>
      html`<i
        class="star"
        style=${styleMap({
          left: `${left}%`,
          top: `${top}%`,
          width: `${size}px`,
          height: `${size}px`,
        })}
      ></i>`,
  );
};

/** In pixels: closer than this, the circle is over the name of a moment. */
const NAME_AT = 62;

/** A popup on a phone would come down with the finger that moves the circle. */
const stopSheet = (ev: TouchEvent) => ev.stopPropagation();

export const renderSky = (view: ControlView, scene: Scene) => {
  const { room, width, drag, text, shows } = view;
  const { places, level, top, step } = wayOf(width);
  const percent = (pixels: number) => (pixels / width) * 100;
  const narrow = width < NARROW;
  const real = room.moments.find(({ selected }) => selected);
  // Held at a moment, by the room or by the home, whatever the light says.
  const held =
    room.current.isMoment && room.stateObj.attributes.source !== "moment";
  const shown = view.preview ?? room.current;

  let x = drag?.x ?? places[held ? room.current.id : (real?.id ?? "day")];
  if (!drag && !held && real) {
    // It moves on towards the next moment, without covering it.
    const free = Math.max(0, step - percent(narrow ? 38 : 46));
    const gone = progress(
      room.moments.map(({ id }) => id),
      real.id,
      view.hass.states["sun.sun"]?.attributes,
      Date.now(),
    );
    x = Math.min(x + gone * free, 100 - percent(narrow ? 28 : 40));
  }

  const end = drag ? undefined : (room.end ?? room.homeEnd)?.moment;
  const stops = room.pins.map(({ id }) => places[id]);
  const renderWay = (kind: string, stretches: Stretch[]) =>
    stretches
      .flatMap((stretch) => around(stretch, stops, percent(narrow ? 12 : 21)))
      .map(
        (stretch) =>
          svg`<path class="way ${kind}" d=${linePath(stretch, level)}></path>`,
      );

  const renderStop = (pin: Option) => {
    const isReal = pin.id === real?.id;
    const place = places[pin.id];
    const here = !drag && (held ? pin.id === shown.id : isReal);
    // The name of the moment goes with the circle that covers it, until there
    // is room for it in its place. The icon never leaves it.
    const covered = here && Math.abs(x - place) < percent(NAME_AT);
    const left = covered ? x : place;
    return html`
      ${
        covered
          ? html`<span
              class="mark base"
              style=${styleMap({ left: `${place}%`, top: `${level(place)}%` })}
              aria-hidden="true"
              >${renderIcon(pin, room)}</span
            >`
          : nothing
      }
      <button
        type="button"
        class=${classMap({
          stop: true,
          colored: true,
          real: isReal && !here,
          end: pin.id === end,
          covered,
          same: covered && pin.id === shown.id,
        })}
        data-option=${pin.id}
        style=${styleMap({
          ...colorVars(pin.color),
          left: `${left}%`,
          top: `${level(left)}%`,
        })}
        aria-pressed=${String(pin.selected)}
        aria-label=${isReal ? `${pin.name}, ${text("card.now")}` : pin.name}
        title=${pin.name}
        ?disabled=${room.unavailable}
        @click=${() => view.setOverlay(pin.id)}
      >
        <span class="mark">${renderIcon(pin, room)}</span>
        ${
          shows("labels") && !narrow
            ? html`<span class="label">${pin.name}</span>`
            : nothing
        }
      </button>
    `;
  };

  return html`
    <div class="sky" role="group" aria-label=${text("card.pin")}>
      ${renderWeather(shown)}
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <path
          fill=${scene.far}
          d="M0 92C14 80 26 84 40 92S66 96 78 88S94 84 100 87V101H0Z"
        ></path>
        <path
          fill=${scene.near}
          d="M0 97C18 92 34 99 52 97S84 93 100 97V101H0Z"
        ></path>
        ${renderWay("all", [[0, 100]])}
        ${end && end in places ? renderWay("left", stretchesTo(x, places[end])) : nothing}
      </svg>
      ${room.pins.map(renderStop)}
      <div
        class=${classMap({ orb: true, colored: true, dragging: Boolean(drag) })}
        style=${styleMap({
          ...colorVars(shown.color),
          [ALONG]: String(x),
          top,
        })}
        aria-hidden="true"
        @pointerdown=${view.grab}
        @touchstart=${stopSheet}
      >
        ${renderIcon(shown, room)}
      </div>
    </div>
  `;
};

export const skyStyles = css`
  @layer room {
    .sky {
      position: relative;
      flex: 1 0 168px;
    }
    .fixed-height .sky {
      /* It gives up its height before the buttons do. */
      flex-shrink: 1000;
      min-height: 96px;
    }
    .sky > svg {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
    }
    .way {
      fill: none;
      stroke: var(--scene-ink);
      stroke-linecap: round;
      vector-effect: non-scaling-stroke;
    }
    .way.all {
      stroke-opacity: 0.4;
      stroke-width: 2;
      stroke-dasharray: 1 6;
    }
    .way.left {
      stroke-opacity: 0.9;
      stroke-width: 3;
    }
    .star,
    .cloud {
      position: absolute;
      border-radius: 50%;
      background: white;
      opacity: 0.75;
    }
    .cloud {
      left: 64%;
      top: -6%;
      width: 58px;
      height: 16px;
      border-radius: 10px;
      opacity: 0.55;
    }
    .cloud::before {
      content: "";
      position: absolute;
      left: 14px;
      bottom: 5px;
      width: 26px;
      height: 22px;
      border-radius: 50%;
      background: inherit;
    }
    .cloud.small {
      left: 82%;
      top: 22%;
      scale: 0.7;
    }

    .stop {
      position: absolute;
      width: 23%;
      max-width: 88px;
      height: 62px;
      margin-top: -22px;
      transform: translateX(-50%);
      display: flex;
      flex-direction: column;
      align-items: center;
      border-radius: 14px;
      color: var(--scene-ink);
      font-size: var(--ha-font-size-s, 12px);
      line-height: 14px;
      font-weight: var(--ha-font-weight-medium, 500);
    }
    .stop:focus-visible {
      box-shadow: inset 0 0 0 2px var(--scene-ink);
    }
    .stop:disabled {
      color: color-mix(in srgb, var(--scene-ink) 50%, transparent);
    }
    .mark {
      flex: none;
      box-sizing: border-box;
      width: 44px;
      height: 44px;
      display: grid;
      place-items: center;
      border-radius: 50%;
      transition: background-color 180ms ease-in-out;
      --mdc-icon-size: 22px;
    }
    @media (hover: hover) {
      .stop:enabled:hover .mark {
        background: color-mix(in srgb, var(--scene-ink) 14%, transparent);
      }
    }
    .stop:is(.real, .end) .mark {
      width: 36px;
      height: 36px;
      margin: 4px;
    }
    .stop.end .mark {
      border: 3px solid var(--scene-ink);
      background: var(--scene-low);
    }
    .stop.real .mark {
      background: var(--option-color);
      color: var(--option-text-color);
      box-shadow: 0 0 0 2px var(--scene-ink);
    }
    .mark.base {
      position: absolute;
      margin: -22px;
      pointer-events: none;
    }
    .stop.covered .mark {
      visibility: hidden;
    }
    .stop.covered .label {
      margin-top: 21px;
    }
    /* Under the circle, but a keyboard still has to get to it. */
    .stop.same {
      opacity: 0;
      pointer-events: none;
    }
    .stop.same:focus-visible ~ .orb {
      outline: 3px solid var(--scene-ink);
      outline-offset: 5px;
    }

    .orb {
      position: absolute;
      left: calc(1% * var(${unsafeCSS(ALONG)}));
      width: 60px;
      height: 60px;
      margin: -30px;
      border-radius: 50%;
      display: grid;
      place-items: center;
      background: var(--option-color);
      color: var(--option-text-color);
      box-shadow:
        0 0 0 3px white,
        0 0 0 11px color-mix(in srgb, var(--option-color) 38%, transparent),
        0 0 34px 10px color-mix(in srgb, var(--option-color) 60%, transparent);
      pointer-events: auto;
      /* A finger on it moves it, and anywhere else the page. */
      touch-action: none;
      user-select: none;
      cursor: grab;
      transition:
        ${unsafeCSS(ALONG)} 600ms ease-in-out,
        transform 150ms ease-out,
        background-color 180ms ease-in-out;
      --mdc-icon-size: 32px;
    }
    .orb.dragging {
      cursor: grabbing;
      transform: scale(1.12);
      transition:
        transform 150ms ease-out,
        background-color 180ms ease-in-out;
    }
    .unavailable .orb {
      cursor: default;
    }
    @container (max-width: 259px) {
      .sky {
        flex-basis: 124px;
      }
      .orb {
        width: 48px;
        height: 48px;
        margin: -24px;
        --mdc-icon-size: 26px;
      }
      .mark {
        --mdc-icon-size: 18px;
      }
    }
  }
`;
