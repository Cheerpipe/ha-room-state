/** The curve of the light on the colors of the moments. */
import { css, html, nothing } from "lit";
import { styleMap } from "lit/directives/style-map.js";
import { colorVars } from "../colors";
import {
  plotEvents,
  renderCurves,
  renderDot,
  renderHours,
  renderLegend,
  renderStrip,
  renderTooltip,
  scaleOf,
  type Scale,
} from "./chart";
import type { Change } from "./data";
import { renderHeader } from "./header";
import { percent, position, span, type HistoryView } from "./view";

const ROW = 30;
const MAX_ROWS = 3;

interface Tag {
  change: Change;
  row: number;
  name: string;
  time: string;
  /** From the left, in pixels. */
  left: number;
}

/** Puts each tag by its change, in the first row where it fits. */
export const placeTags = (
  tags: { change: Change; name: string; time: string; at: number }[],
  width: number,
): Tag[] => {
  const ends: number[] = [];
  return tags.flatMap(({ change, name, time, at }) => {
    const size = (name.length + time.length) * 7 + 28;
    const left = Math.max(
      4,
      Math.min(width - size - 4, at * width - (at < 0.5 ? 14 : size - 14)),
    );
    let row = ends.findIndex((end) => end + 4 <= left);
    if (row < 0) row = ends.length;
    // On a day of many changes, the rest is in the tooltip.
    if (row >= MAX_ROWS) return [];
    ends[row] = left + size;
    return [{ change, row, name, time, left }];
  });
};

const renderLevel = (view: HistoryView, change: Change, scale: Scale) => {
  if (change.level === undefined) return nothing;
  const at = position(change.time, view.day);
  return html`
    <div
      class=${`level ${at < 0.5 ? "after" : "before"}`}
      data-option=${change.id}
      style=${styleMap({
        left: percent(at),
        top: percent(scale.y(change.light ?? change.level)),
      })}
    >
      ${view.lux(change.level)}
    </div>
  `;
};

export const renderBackgroundLayout = (view: HistoryView) => {
  const { day, light, shows, text } = view;
  const scale = scaleOf(view);
  const events = plotEvents(view);
  const width = Math.max(200, view.width - 32);
  const tags = shows("times")
    ? placeTags(
        light.changes.map((change) => ({
          change,
          name: view.describe(change.id).name,
          time: view.time(change.time),
          at: position(change.time, day),
        })),
        width,
      )
    : [];
  const rows = Math.max(0, ...tags.map(({ row }) => row + 1));
  const overlays = shows("overlays") && day.overlays.length > 0;
  return html`
    <div class="content">
      ${renderHeader(view, "days")}
      <div
        class="scene"
        style=${styleMap({ "--_top": `${rows * ROW + 12}px` })}
      >
        <div class="zones">
          ${day.moments.map(
            (segment) => html`
              <div
                class="zone colored"
                data-option=${segment.id}
                style=${styleMap({
                  ...colorVars(view.describe(segment.id).color),
                  ...span(segment, day),
                })}
              ></div>
            `,
          )}
        </div>
        ${tags.map(
          ({ change, row }) => html`
            <div
              class="stem"
              style=${styleMap({
                left: percent(position(change.time, day)),
                top: `${row * ROW + 20}px`,
              })}
            ></div>
          `,
        )}
        <div
          class="plot"
          tabindex="0"
          role="group"
          aria-label=${text("card.daylight")}
          @pointermove=${events.move}
          @pointerdown=${events.move}
          @pointerleave=${events.leave}
          @blur=${events.leave}
          @keydown=${events.key}
        >
          ${renderCurves(view, day, scale, {
            sensors: shows("sensors"),
            label: text("card.daylight"),
          })}
          ${light.changes.map((change) => renderDot(view, change, day, scale))}
          ${
            shows("levels")
              ? light.changes.map((change) => renderLevel(view, change, scale))
              : nothing
          }
          ${renderTooltip(view, scale)}
        </div>
        ${tags.map(
          ({ change, row, name, time, left }) => html`
            <div
              class="tag colored"
              data-option=${change.id}
              style=${styleMap({
                ...colorVars(view.describe(change.id).color),
                left: `${left}px`,
                top: `${row * ROW + 6}px`,
              })}
            >
              <b>${name}</b> ${time}
            </div>
          `,
        )}
        ${
          overlays
            ? renderStrip(view, day, day.overlays, {
                kind: "overlays",
                labels: true,
                width,
              })
            : nothing
        }
      </div>
      ${renderHours(view)} ${renderLegend(view)}
    </div>
  `;
};

export const backgroundStyles = css`
  @layer room {
    ha-card.background {
      --room-daylight-color: var(--primary-text-color);
      --room-area-opacity: 0;
    }
    .background .content {
      flex: 1;
      padding: var(--ha-space-4, 16px);
      gap: var(--ha-space-3, 12px);
    }
    .background.plain .content {
      padding-inline: 0;
    }
    .background .hours {
      margin-top: -6px;
    }
    .scene {
      position: relative;
      flex: none;
      display: flex;
      flex-direction: column;
      height: var(--room-chart-height, 280px);
      box-sizing: border-box;
      padding: var(--_top) 0 var(--ha-space-2, 8px);
      direction: ltr;
    }
    .fixed-height .scene {
      flex: 1;
      height: auto;
      min-height: 140px;
    }
    .zones {
      position: absolute;
      inset: 0;
      overflow: hidden;
      border-radius: var(--room-option-radius);
      background: var(--room-option-background);
    }
    .zone {
      position: absolute;
      inset-block: 0;
      background: var(--option-color);
      opacity: var(--room-zone-opacity, 0.32);
      box-shadow: inset -1.5px 0 var(--room-card-color);
    }
    .stem {
      position: absolute;
      bottom: var(--ha-space-2, 8px);
      border-left: 1px solid var(--primary-text-color);
      opacity: 0.32;
      pointer-events: none;
    }
    .scene .plot {
      flex: 1;
      min-height: 60px;
      margin-bottom: var(--ha-space-2, 8px);
    }
    .scene .strip.overlays {
      background: none;
      margin-inline: 0;
    }
    .tag {
      position: absolute;
      height: 24px;
      padding: 0 10px;
      border-radius: var(--ha-border-radius-pill, 9999px);
      background: var(--option-color);
      color: var(--option-text-color);
      font-size: var(--ha-font-size-s);
      line-height: 24px;
      white-space: nowrap;
      pointer-events: none;
    }
    .tag b {
      font-weight: var(--ha-font-weight-medium);
    }
    .level {
      position: absolute;
      font-size: var(--ha-font-size-s);
      line-height: 16px;
      white-space: nowrap;
      pointer-events: none;
    }
    .level.after {
      transform: translate(12px, -50%);
    }
    .level.before {
      transform: translate(calc(-100% - 12px), -50%);
    }
  }
`;
