/** The pieces that the layouts share: strips, curves, axes and the tooltip. */
import { css, html, nothing, svg } from "lit";
import { styleMap } from "lit/directives/style-map.js";
import { colorVars } from "../colors";
import { formatHour } from "../ha/format";
import {
  segmentAt,
  thinOut,
  valueAt,
  type Change,
  type Period,
  type Point,
  type Segment,
} from "./data";
import { percent, position, span, type Day, type HistoryView } from "./view";

/** The least light that gets a height of its own. */
const FLOOR = 1;

/** Light on a logarithmic scale, as eyes see it: 1 lx at 0, the top at 1. */
export interface Scale {
  top: number;
  ticks: number[];
  /** Distance from the top of the chart, from 0 to 1. */
  y(value: number): number;
}

export const lightScale = (values: (number | null)[]): Scale => {
  const most = Math.max(100, ...values.map((value) => value ?? 0));
  const decades = Math.ceil(Math.log10(most) - 1e-9);
  return {
    top: 10 ** decades,
    ticks: Array.from({ length: decades + 1 }, (_, i) => 10 ** i),
    y: (value) => 1 - Math.log10(Math.max(FLOOR, value)) / decades,
  };
};

export const scaleOf = ({ light, shows }: HistoryView): Scale =>
  lightScale([
    ...light.daylight.map(({ value }) => value),
    ...(shows("sensors") ? light.sensors.flat().map(({ value }) => value) : []),
    ...light.changes.map(({ level }) => level ?? null),
  ]);

const WIDTH = 1000;
const HEIGHT = 200;

/** An SVG path, broken where there is no reading. */
export const linePath = (
  points: Point[],
  period: Period,
  scale: Scale,
): string => {
  let path = "";
  let pen = "M";
  for (const { time, value } of points) {
    if (value === null) {
      pen = "M";
      continue;
    }
    const x = position(time, period) * WIDTH;
    path += `${pen}${x.toFixed(1)} ${(scale.y(value) * HEIGHT).toFixed(1)}`;
    pen = "L";
  }
  return path;
};

/** The same line closed down to the bottom, one shape for each stretch. */
export const areaPath = (line: string): string =>
  line
    .split("M")
    .filter(Boolean)
    .map((stretch) => {
      const points = stretch.split("L");
      const first = points[0].split(" ")[0];
      const last = points.at(-1)!.split(" ")[0];
      return `M${first} ${HEIGHT}L${points.join("L")}L${last} ${HEIGHT}Z`;
    })
    .join("");

export const renderCurves = (
  view: HistoryView,
  period: Period & { until: number },
  scale: Scale,
  options: { sensors?: boolean; label: string },
) => {
  const visible = { start: period.start, end: period.until };
  const line = linePath(thinOut(view.light.daylight, visible), period, scale);
  return html`
    <svg
      class="curves"
      role="img"
      aria-label=${options.label}
      viewBox=${`0 0 ${WIDTH} ${HEIGHT}`}
      preserveAspectRatio="none"
    >
      <path class="area" d=${areaPath(line)}></path>
      ${
        options.sensors
          ? view.light.sensors.map(
              (points) => svg`<path
                class="line sensor"
                vector-effect="non-scaling-stroke"
                d=${linePath(thinOut(points, visible), period, scale)}
              ></path>`,
            )
          : nothing
      }
      <path
        class="line daylight"
        vector-effect="non-scaling-stroke"
        d=${line}
      ></path>
    </svg>
  `;
};

export const renderGrid = (view: HistoryView, scale: Scale) => html`
  <div class="grid" aria-hidden="true">
    ${scale.ticks.map(
      (tick) => html`
        <div
          class="grid-line"
          style=${styleMap({ top: percent(scale.y(tick)) })}
        >
          <span>${tick.toLocaleString(view.hass.locale.language)}</span>
        </div>
      `,
    )}
  </div>
`;

export const renderHours = (view: HistoryView) =>
  view.shows("axis")
    ? html`
        <div class="hours" aria-hidden="true">
          ${[0, 6, 12, 18, 24].map(
            (hour) => html`
              <span style=${styleMap({ left: percent(hour / 24) })}>
                ${formatHour(view.hass, hour % 24)}
              </span>
            `,
          )}
        </div>
      `
    : nothing;

/** Roughly what a text of 12 px takes. */
const textWidth = (text: string): number => text.length * 6.5 + 12;

const segmentLabel = (view: HistoryView, segment: Segment): string =>
  `${view.describe(segment.id).name}, ${view.time(segment.start)} – ${view.time(segment.end)}`;

/** A strip of the day, with the name of each segment where it fits. */
export const renderStrip = (
  view: HistoryView,
  day: Day,
  segments: Segment[],
  options: { kind: string; labels?: boolean; width?: number },
) => {
  const width = options.width ?? view.width;
  return html`
    <div class=${`strip ${options.kind}`}>
      ${segments.map((segment) => {
        const { name, color } = view.describe(segment.id);
        const room = position(segment.end, day) - position(segment.start, day);
        return html`
          <div
            class="segment colored"
            data-option=${segment.id}
            title=${segmentLabel(view, segment)}
            style=${styleMap({ ...colorVars(color), ...span(segment, day) })}
          >
            ${
              options.labels && room * width > textWidth(name)
                ? html`<span>${name}</span>`
                : nothing
            }
          </div>
        `;
      })}
    </div>
  `;
};

/** The point of the curve where the moment changed. */
export const renderDot = (
  view: HistoryView,
  change: Change,
  period: Period,
  scale: Scale,
) => {
  const value = change.light ?? change.level;
  if (value === undefined) return nothing;
  return html`
    <div
      class="dot colored"
      data-option=${change.id}
      style=${styleMap({
        ...colorVars(view.describe(change.id).color),
        left: percent(position(change.time, period)),
        top: percent(scale.y(value)),
      })}
    ></div>
  `;
};

/** "30 lx" if the light settled it; otherwise, the rule that did. */
export const causeOf = (view: HistoryView, change: Change): string => {
  if (change.corrected) return view.text("card.corrected");
  if (change.level !== undefined) return view.lux(change.level);
  const reasonObj = view.hass.states[view.room.entities.reason ?? ""];
  return reasonObj && change.reason
    ? view.hass.formatEntityState(reasonObj, change.reason)
    : "";
};

export const renderTooltip = (view: HistoryView, scale: Scale) => {
  const { cursor, day, light } = view;
  if (cursor === undefined || cursor < day.start || cursor > day.until) {
    return nothing;
  }
  const value = valueAt(light.daylight, cursor);
  const moment = segmentAt(day.moments, cursor);
  const overlay = segmentAt(day.overlays, cursor);
  const at = position(cursor, day);
  const row = (segment: Segment) => {
    const { name, color } = view.describe(segment.id);
    return html`
      <div class="tooltip-row colored" style=${styleMap(colorVars(color))}>
        <span class="bullet"></span>${name}
      </div>
    `;
  };
  return html`
    <div class="crosshair" style=${styleMap({ left: percent(at) })}></div>
    ${
      value === null
        ? nothing
        : html`<div
            class="cursor-dot"
            style=${styleMap({ left: percent(at), top: percent(scale.y(value)) })}
          ></div>`
    }
    <div
      class=${`tooltip ${at > 0.5 ? "before" : "after"}`}
      style=${styleMap({ left: percent(at) })}
      role="status"
    >
      <div class="tooltip-time">${view.time(cursor)}</div>
      ${value === null ? nothing : html`<div class="tooltip-value">${view.lux(value)}</div>`}
      ${moment ? row(moment) : nothing}
      ${overlay && view.shows("overlays") ? row(overlay) : nothing}
    </div>
  `;
};

const STEP = 15 * 60_000;

/** Follows the pointer and, with the keyboard, the arrows. */
export const plotEvents = (view: HistoryView) => {
  const { day } = view;
  const clamp = (time: number) =>
    Math.max(day.start, Math.min(day.until, time));
  return {
    move: (ev: PointerEvent) => {
      const box = (ev.currentTarget as HTMLElement).getBoundingClientRect();
      const at = (ev.clientX - box.left) / box.width;
      view.setCursor(clamp(day.start + at * (day.end - day.start)));
    },
    leave: () => view.setCursor(undefined),
    key: (ev: KeyboardEvent) => {
      const step = { ArrowLeft: -STEP, ArrowRight: STEP }[ev.key];
      if (ev.key === "Escape") view.setCursor(undefined);
      if (!step) return;
      ev.preventDefault();
      view.setCursor(clamp((view.cursor ?? day.until) + step));
    },
  };
};

export const renderLegend = (view: HistoryView) => {
  if (!view.shows("legend")) return nothing;
  const sensors = view.shows("sensors") && view.light.sensors.length > 0;
  return html`
    <div class="legend">
      <span><i class="key daylight"></i>${view.text("card.daylight")}</span>
      ${
        sensors
          ? html`<span
              ><i class="key sensor"></i>${view.text("card.sensors")}</span
            >`
          : nothing
      }
    </div>
  `;
};

export const chartStyles = css`
  @layer room {
    .strip {
      position: relative;
      overflow: hidden;
      height: var(--room-strip-height, 28px);
      border-radius: var(--ha-border-radius-md, 8px);
      background: var(--room-option-background);
    }
    .strip.overlays {
      height: var(--room-overlay-height, 20px);
      border-radius: var(--ha-border-radius-sm, 4px);
    }
    .segment {
      position: absolute;
      inset-block: 0;
      box-sizing: border-box;
      display: flex;
      align-items: center;
      overflow: hidden;
      pointer-events: auto;
      background: var(--option-color);
      color: var(--option-text-color);
      font-size: var(--ha-font-size-s);
      line-height: 16px;
      font-weight: var(--ha-font-weight-medium);
      white-space: nowrap;
      /* A gap in the color of the card tells neighbours apart. */
      box-shadow: inset -1.5px 0 var(--room-card-color);
    }
    .segment span {
      padding-inline: var(--ha-space-2, 8px);
    }
    .strip.overlays .segment {
      border-radius: var(--ha-border-radius-sm, 4px);
      box-shadow: none;
    }

    .plot {
      position: relative;
      outline: none;
      touch-action: pan-y;
      pointer-events: auto;
      cursor: crosshair;
      border-radius: var(--ha-border-radius-sm, 4px);
    }
    .plot:focus-visible {
      box-shadow: 0 0 0 2px var(--room-accent-color);
    }
    .curves {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      overflow: visible;
    }
    .line {
      fill: none;
      stroke-width: 2;
      stroke-linejoin: round;
      stroke-linecap: round;
    }
    .line.daylight {
      stroke: var(--room-daylight-color, var(--room-accent-color));
    }
    .line.sensor {
      stroke: var(--room-sensor-color, var(--secondary-text-color));
      stroke-width: 1.5;
      stroke-dasharray: 1 4;
    }
    .area {
      fill: var(--room-daylight-color, var(--room-accent-color));
      opacity: var(--room-area-opacity, 0.12);
    }
    .grid-line {
      position: absolute;
      inset-inline: 0;
      border-top: 1px solid var(--divider-color);
    }
    .grid-line span {
      position: absolute;
      right: 100%;
      margin-right: var(--ha-space-2, 8px);
      transform: translateY(-50%);
    }
    .grid,
    .hours,
    .legend {
      font-size: var(--ha-font-size-s);
      line-height: 16px;
      color: var(--secondary-text-color);
    }
    .hours {
      position: relative;
      height: 16px;
      margin-top: 6px;
    }
    .hours span {
      position: absolute;
      transform: translateX(-50%);
      white-space: nowrap;
    }
    .hours span:first-child {
      transform: none;
    }
    .hours span:last-child {
      transform: translateX(-100%);
    }
    /* Time goes from left to right in every language. */
    .plot,
    .hours,
    .strip {
      direction: ltr;
    }
    @container (max-width: 260px) {
      .hours span:nth-child(even) {
        display: none;
      }
    }

    .dot,
    .cursor-dot {
      position: absolute;
      width: 12px;
      height: 12px;
      margin: -6px;
      box-sizing: border-box;
      border-radius: 50%;
      border: 2px solid var(--room-card-color);
      background: var(--option-color);
      pointer-events: none;
    }
    .cursor-dot {
      background: var(--primary-text-color);
    }
    .crosshair {
      position: absolute;
      inset-block: 0;
      border-left: 1px solid var(--secondary-text-color);
      pointer-events: none;
    }
    .tooltip {
      position: absolute;
      z-index: 1;
      top: var(--ha-space-2, 8px);
      padding: var(--ha-space-2, 8px) var(--ha-space-3, 12px);
      border-radius: var(--ha-border-radius-md, 8px);
      background: var(--card-background-color);
      box-shadow: var(--ha-box-shadow-m, 0 3px 8px rgba(0, 0, 0, 0.25));
      color: var(--primary-text-color);
      font-size: var(--ha-font-size-s);
      line-height: 16px;
      white-space: nowrap;
      pointer-events: none;
    }
    .tooltip.after {
      transform: translateX(10px);
    }
    .tooltip.before {
      transform: translateX(calc(-100% - 10px));
    }
    .tooltip-time {
      color: var(--secondary-text-color);
    }
    .tooltip-value {
      font-size: var(--ha-font-size-l);
      line-height: 22px;
      font-weight: var(--ha-font-weight-medium);
    }
    .tooltip-row {
      display: flex;
      align-items: center;
      gap: 6px;
      line-height: 18px;
    }
    .bullet {
      flex: none;
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: var(--option-color);
    }

    .legend {
      display: flex;
      flex-wrap: wrap;
      gap: var(--ha-space-1, 4px) var(--ha-space-4, 16px);
    }
    .legend span {
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .key {
      width: 16px;
      border-top: 3px solid var(--room-daylight-color, var(--room-accent-color));
      border-radius: 2px;
    }
    .key.sensor {
      border-top: 2px dotted
        var(--room-sensor-color, var(--secondary-text-color));
      border-radius: 0;
    }
  }
`;
