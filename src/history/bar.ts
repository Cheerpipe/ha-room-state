/** A strip with the moments on top of the curve that led to them. */
import { css, html, nothing } from "lit";
import { styleMap } from "lit/directives/style-map.js";
import { colorVars } from "../colors";
import { resolveTimeZone } from "../ha/format";
import {
  causeOf,
  plotEvents,
  renderCurves,
  renderDot,
  renderGrid,
  renderHours,
  renderLegend,
  renderStrip,
  renderTooltip,
  scaleOf,
} from "./chart";
import { startOf, usualOf } from "./data";
import { renderHeader } from "./header";
import { percent, position, type HistoryView } from "./view";

const DASH = "–";

interface Time {
  id: string;
  time: string;
  note: string;
}

/** When each moment started that day, and what led to it. */
const timesOfDay = (view: HistoryView): Time[] =>
  view.room.moments.map(({ id }) => {
    const start = startOf(view.day.moments, id);
    const change = view.light.changes.find(({ time }) => time === start);
    return {
      id,
      time: start === undefined ? DASH : view.time(start),
      note: change ? causeOf(view, change) : "",
    };
  });

/** When each moment usually starts, and how much that varies. */
const usualTimes = (view: HistoryView): Time[] =>
  view.room.moments.map(({ id }) => {
    const usual = usualOf(
      view.week.flatMap((day) => {
        const start = startOf(day.moments, id);
        return start === undefined ? [] : [start - day.start];
      }),
    );
    const today = view.week.at(-1)!.start;
    const time = (offset: number) => view.time(today + offset);
    return {
      id,
      time: usual ? time(usual.median) : DASH,
      note: usual ? `${time(usual.earliest)} – ${time(usual.latest)}` : "",
    };
  });

const renderTimes = (view: HistoryView, times: Time[]) => html`
  <div class="times">
    ${times.map(({ id, time, note }) => {
      const { name, color } = view.describe(id);
      return html`
        <div
          class="time colored"
          data-option=${id}
          style=${styleMap(colorVars(color))}
        >
          <span class="label"><span class="bullet"></span>${name}</span>
          <span class="value">${time}</span>
          <span class="note">${note}</span>
        </div>
      `;
    })}
  </div>
`;

const renderDay = (view: HistoryView) => {
  const { day, light, shows, text } = view;
  const scale = scaleOf(view);
  const events = plotEvents(view);
  const width = view.width - 64;
  return html`
    <div class="tracks">
      ${
        shows("moments")
          ? renderStrip(view, day, day.moments, {
              kind: "moments",
              labels: true,
              width,
            })
          : nothing
      }
      ${
        shows("overlays") && day.overlays.length
          ? renderStrip(view, day, day.overlays, {
              kind: "overlays",
              labels: true,
              width,
            })
          : nothing
      }
      ${
        shows("light")
          ? html`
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
                ${shows("axis") ? renderGrid(view, scale) : nothing}
                ${light.changes.map((change) => {
                  const value = change.light ?? change.level;
                  return html`
                    <div
                      class="drop colored"
                      data-option=${change.id}
                      style=${styleMap({
                        ...colorVars(view.describe(change.id).color),
                        left: percent(position(change.time, day)),
                        top: percent(value === undefined ? 0 : scale.y(value)),
                      })}
                    ></div>
                  `;
                })}
                ${renderCurves(view, day, scale, {
                  sensors: shows("sensors"),
                  label: text("card.daylight"),
                })}
                ${light.changes.map((change) =>
                  renderDot(view, change, day, scale),
                )}
                ${renderTooltip(view, scale)}
              </div>
            `
          : nothing
      }
      ${renderHours(view)}
    </div>
    ${shows("light") ? renderLegend(view) : nothing}
    ${shows("times") ? renderTimes(view, timesOfDay(view)) : nothing}
  `;
};

const renderWeek = (view: HistoryView) => {
  const { hass, week, shows, text } = view;
  const weekday = new Intl.DateTimeFormat(hass.locale.language, {
    weekday: "short",
    timeZone: resolveTimeZone(hass),
  });
  return html`
    <div class="week">
      ${week.map(
        (day) => html`
          <button
            type="button"
            class=${`week-day${day.offset === 0 ? " today" : ""}`}
            aria-label=${text("card.show_day", { day: weekday.format(day.start) })}
            @click=${() => view.setDay(day.offset)}
          >
            <span class="weekday">
              ${day.offset === 0 ? text("card.today") : weekday.format(day.start)}
            </span>
            <span class="week-strips">
              ${renderStrip(view, day, day.moments, { kind: "moments" })}
              ${
                shows("overlays") && day.overlays.length
                  ? renderStrip(view, day, day.overlays, { kind: "overlays" })
                  : nothing
              }
            </span>
          </button>
        `,
      )}
      <div class="week-axis">${renderHours(view)}</div>
    </div>
    ${
      shows("times")
        ? html`<div class="usual">
            <div class="caption">${text("card.usual")}</div>
            ${renderTimes(view, usualTimes(view))}
          </div>`
        : nothing
    }
  `;
};

export const renderBar = (view: HistoryView) => html`
  <div class="content">
    ${renderHeader(view, "ranges")}
    ${view.range === "week" ? renderWeek(view) : renderDay(view)}
  </div>
`;

export const barStyles = css`
  @layer room {
    .bar .content {
      flex: 1;
      padding: var(--ha-space-4, 16px);
      gap: var(--ha-space-3, 12px);
    }
    .bar.plain .content {
      padding-inline: 0;
    }
    /* Room for the numbers of the axis, which every track lines up with. */
    .tracks {
      flex: 1;
      display: flex;
      flex-direction: column;
      padding-inline-start: 36px;
    }
    .tracks:not(:has(.grid)) {
      padding-inline-start: 0;
    }
    .tracks .strip + .strip {
      margin-top: var(--ha-space-1, 4px);
    }
    .tracks .plot {
      flex: none;
      height: var(--room-chart-height, 180px);
      margin-top: var(--ha-space-4, 16px);
    }
    .fixed-height .tracks .plot {
      flex: 1 1 auto;
      height: auto;
      min-height: 80px;
    }
    .drop {
      position: absolute;
      bottom: 0;
      width: 2px;
      margin-left: -1px;
      background: var(--option-color);
      pointer-events: none;
    }

    .times {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(64px, 1fr));
      gap: var(--ha-space-2, 8px);
    }
    .time {
      min-width: 0;
      display: flex;
      flex-direction: column;
    }
    .time .label,
    .time .note,
    .usual .caption {
      font-size: var(--ha-font-size-s);
      line-height: 16px;
      color: var(--secondary-text-color);
    }
    .time .label {
      display: flex;
      align-items: center;
      gap: 6px;
      white-space: nowrap;
    }
    .time .value {
      font-size: var(--ha-font-size-l);
      line-height: 24px;
      font-weight: var(--ha-font-weight-medium);
    }
    .usual {
      display: flex;
      flex-direction: column;
      gap: var(--ha-space-2, 8px);
    }

    .week {
      display: flex;
      flex-direction: column;
      gap: var(--ha-space-1, 4px);
    }
    .week-day {
      display: flex;
      align-items: center;
      gap: var(--ha-space-2, 8px);
      min-height: 28px;
      padding: 0;
      border-radius: var(--ha-border-radius-md, 8px);
      text-align: start;
    }
    .week-day .weekday {
      flex: none;
      width: 32px;
      font-size: var(--ha-font-size-s);
      color: var(--secondary-text-color);
      overflow: hidden;
    }
    .week-day.today .weekday {
      color: var(--primary-text-color);
      font-weight: var(--ha-font-weight-medium);
    }
    .week-strips {
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 2px;
    }
    .week .strip {
      height: 20px;
    }
    .week .strip.overlays {
      height: 6px;
    }
    .week-axis {
      padding-inline-start: 40px;
    }
  }
`;
