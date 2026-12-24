/** What changed, when and why. Each change opens on the light around it. */
import { css, html, nothing } from "lit";
import { styleMap } from "lit/directives/style-map.js";
import { colorVars } from "../colors";
import { renderIcon } from "../icon";
import type { TranslationKey } from "../localize/localize";
import {
  causeOf,
  lightScale,
  linePath,
  areaPath,
  renderGrid,
  renderHours,
  renderStrip,
} from "./chart";
import { thinOut, type Change, type Period, type Segment } from "./data";
import { renderHeader } from "./header";
import { percent, type HistoryView } from "./view";

const HOUR = 3600_000;

const whyOf = (view: HistoryView, change: Change): string => {
  if (change.corrected || change.level === undefined) {
    return causeOf(view, change);
  }
  const key = `card.${change.reason}_${change.rising ? "up" : "down"}`;
  return view.text(key as TranslationKey, { level: view.lux(change.level) });
};

/** The light from an hour before to an hour after a change. */
const renderCrossing = (view: HistoryView, change: Change, detail: boolean) => {
  const period: Period & { until: number } = {
    start: change.time - HOUR,
    end: change.time + HOUR,
    until: Math.min(change.time + HOUR, view.day.until),
  };
  const points = thinOut(
    view.light.daylight,
    { start: period.start, end: period.until },
    120,
  );
  if (!points.some(({ value }) => value !== null)) return nothing;
  const scale = lightScale([
    ...points.map(({ value }) => value),
    change.level ?? null,
  ]);
  const line = linePath(points, period, scale);
  const value = change.light ?? change.level ?? null;
  return html`
    <div
      class=${detail ? "crossing" : "crossing small"}
      aria-hidden=${detail ? nothing : "true"}
    >
      ${detail && view.shows("axis") ? renderGrid(view, scale) : nothing}
      <svg
        class="curves"
        role="img"
        aria-label=${view.text("card.daylight")}
        viewBox="0 0 1000 200"
        preserveAspectRatio="none"
      >
        <path class="area" d=${areaPath(line)}></path>
        <path
          class="line daylight"
          vector-effect="non-scaling-stroke"
          d=${line}
        ></path>
      </svg>
      ${
        change.level === undefined
          ? nothing
          : html`<div
              class="threshold"
              style=${styleMap({ top: percent(scale.y(change.level)) })}
            >
              ${
                detail
                  ? html`<span class=${change.rising ? "at-start" : "at-end"}>
                      ${view.text("card.level", { level: view.lux(change.level) })}
                    </span>`
                  : nothing
              }
            </div>`
      }
      ${
        value === null
          ? nothing
          : html`<div
              class="dot"
              style=${styleMap({ left: "50%", top: percent(scale.y(value)) })}
            ></div>`
      }
    </div>
    ${
      detail && view.shows("axis")
        ? html`<div class="crossing-axis" aria-hidden="true">
            <span>${view.time(period.start)}</span>
            <span>${view.time(change.time)}</span>
            <span>${view.time(period.end)}</span>
          </div>`
        : nothing
    }
  `;
};

const renderChange = (view: HistoryView, change: Change) => {
  const option = view.describe(change.id);
  const hasLight = view.shows("light") && change.light !== null;
  const open = hasLight && view.open === change.time;
  const row = html`
    ${renderRowIcon(view, option)}
    <span class="texts">
      <span class="primary">${option.name}</span>
      <span class="secondary">${whyOf(view, change)}</span>
    </span>
    ${hasLight && !open ? renderCrossing(view, change, false) : nothing}
    <span class="at">${view.time(change.time)}</span>
  `;
  return html`
    <li
      class="entry colored"
      data-option=${change.id}
      style=${styleMap(colorVars(option.color))}
    >
      ${
        hasLight
          ? html`
              <button
                type="button"
                class="row"
                aria-expanded=${String(open)}
                @click=${() => view.setOpen(open ? undefined : change.time)}
              >
                <ha-ripple></ha-ripple>
                ${row}
              </button>
              ${
                open
                  ? html`<div class="detail">
                      ${renderCrossing(view, change, true)}
                    </div>`
                  : nothing
              }
            `
          : html`<div class="row">${row}</div>`
      }
    </li>
  `;
};

const renderRowIcon = (
  view: HistoryView,
  option: ReturnType<HistoryView["describe"]>,
) => html`<span class="bubble">${renderIcon(option, view.room)}</span>`;

const renderOverlay = (view: HistoryView, overlay: Segment) => {
  const { day, text, time } = view;
  const option = view.describe(overlay.id);
  const ongoing = overlay.end >= day.until;
  const fromHome = overlay.attributes.source === "home" && !view.isHome;
  return html`
    <li
      class="entry overlay colored"
      data-option=${overlay.id}
      style=${styleMap(colorVars(option.color))}
    >
      <div class="row">
        ${renderRowIcon(view, option)}
        <span class="texts">
          <span class="primary">${option.name}</span>
          <span class="secondary">
            ${text(
              `log.${fromHome ? "home_overlay" : "overlay"}${ongoing ? "" : "_until"}`,
              { time: time(overlay.end) },
            )}
          </span>
        </span>
        <span class="at">
          ${overlay.open ? text("card.earlier") : time(overlay.start)}
        </span>
      </div>
    </li>
  `;
};

export const renderLog = (view: HistoryView) => {
  const { day, light, shows, text } = view;
  const entries = [
    ...light.changes.map((change) => ({
      time: change.time,
      row: () => renderChange(view, change),
    })),
    ...(shows("overlays")
      ? day.overlays.map((overlay) => ({
          time: overlay.start,
          row: () => renderOverlay(view, overlay),
        }))
      : []),
  ].sort((a, b) => b.time - a.time);
  return html`
    <div class="content">
      <div class="top">
        ${renderHeader(view, "days")}
        ${
          shows("moments")
            ? html`<div>
                ${renderStrip(view, day, day.moments, { kind: "moments" })}
                ${renderHours(view)}
              </div>`
            : nothing
        }
      </div>
      ${
        entries.length
          ? html`<ul class="entries">
              ${entries.map(({ row }) => row())}
            </ul>`
          : view.loading
            ? nothing
            : html`<div class="empty">${text("card.no_changes")}</div>`
      }
    </div>
  `;
};

export const logStyles = css`
  @layer room {
    .log .content {
      flex: 1;
      min-height: 0;
      padding-block: var(--ha-space-4, 16px) var(--ha-space-2, 8px);
      gap: var(--ha-space-2, 8px);
    }
    .log .top {
      display: flex;
      flex-direction: column;
      gap: var(--ha-space-3, 12px);
      padding-inline: var(--ha-space-4, 16px);
    }
    .log .strip.moments {
      height: var(--room-strip-height, 12px);
      border-radius: var(--ha-border-radius-sm, 4px);
    }
    .entries {
      list-style: none;
      margin: 0;
      padding: 0 var(--ha-space-2, 8px);
      pointer-events: auto;
    }
    .fixed-height .entries {
      flex: 1;
      min-height: 0;
      overflow-y: auto;
    }
    .entry .row {
      position: relative;
      overflow: hidden;
      width: 100%;
      min-height: 52px;
      box-sizing: border-box;
      padding: var(--ha-space-2, 8px);
      display: flex;
      align-items: center;
      gap: var(--ha-space-3, 12px);
      border-radius: var(--room-option-radius);
      text-align: start;
      --ha-ripple-color: var(--option-color);
    }
    .bubble {
      flex: none;
      width: 36px;
      height: 36px;
      display: grid;
      place-items: center;
      border-radius: var(--ha-tile-icon-border-radius, 50%);
      background: color-mix(in srgb, var(--option-icon-color) 20%, transparent);
      color: var(--option-icon-color);
      --mdc-icon-size: 22px;
    }
    .texts {
      flex: 1;
      min-width: 0;
      display: flex;
      flex-direction: column;
    }
    .primary {
      font-size: var(--ha-font-size-m);
      line-height: 20px;
      font-weight: var(--ha-font-weight-medium);
    }
    .secondary {
      font-size: var(--ha-font-size-s);
      line-height: 16px;
      color: var(--secondary-text-color);
    }
    .at {
      flex: none;
      min-width: 38px;
      text-align: end;
      font-size: var(--ha-font-size-m);
      font-variant-numeric: tabular-nums;
    }
    .crossing {
      position: relative;
      height: var(--room-crossing-height, 140px);
    }
    .crossing.small {
      flex: none;
      width: 72px;
      height: 32px;
    }
    .small .line {
      stroke-width: 1.5;
    }
    .small .dot {
      width: 9px;
      height: 9px;
      margin: -4.5px;
      border-width: 1.5px;
    }
    .threshold {
      position: absolute;
      inset-inline: 0;
      border-top: 2px dashed var(--option-color);
    }
    .small .threshold {
      border-top: 1px dashed var(--secondary-text-color);
      opacity: 0.6;
    }
    .threshold span {
      position: absolute;
      bottom: 4px;
      font-size: var(--ha-font-size-s);
      line-height: 16px;
      white-space: nowrap;
    }
    .threshold .at-start {
      left: 4px;
    }
    .threshold .at-end {
      right: 4px;
    }
    .detail {
      padding: var(--ha-space-4, 16px) var(--ha-space-2, 8px)
        var(--ha-space-3, 12px) 44px;
      direction: ltr;
    }
    .detail:not(:has(.grid)) {
      padding-inline-start: var(--ha-space-2, 8px);
    }
    .crossing-axis {
      display: flex;
      justify-content: space-between;
      margin-top: 6px;
      font-size: var(--ha-font-size-s);
      line-height: 16px;
      color: var(--secondary-text-color);
    }
    .empty {
      padding: var(--ha-space-4, 16px);
      text-align: center;
      color: var(--secondary-text-color);
    }
    @container (max-width: 300px) {
      .crossing.small {
        display: none;
      }
    }
  }
`;
