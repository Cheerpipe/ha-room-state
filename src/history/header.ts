/** The name of the room, the day on show and how to get to another. */
import { mdiChevronLeft, mdiChevronRight } from "@mdi/js";
import { css, html, nothing } from "lit";
import { resolveTimeZone } from "../ha/format";
import { WEEK, type Range } from "./config";
import type { HistoryView } from "./view";

export const dayName = (view: HistoryView): string => {
  const { day, range, hass, text } = view;
  if (range === "week") return text("card.last_days", { days: String(WEEK) });
  if (day.offset === 0) return text("card.today");
  if (day.offset === 1) return text("card.yesterday");
  return new Intl.DateTimeFormat(hass.locale.language, {
    weekday: "long",
    day: "numeric",
    month: "long",
    timeZone: resolveTimeZone(hass),
  }).format(day.start);
};

const renderRanges = (view: HistoryView) => {
  // A day picked from the week is neither today nor the week.
  const value =
    view.range === "week" ? "week" : view.day.offset === 0 ? "day" : undefined;
  return html`
    <ha-control-select
      class="ranges"
      .label=${view.text("card.range")}
      .value=${value}
      .options=${[
        { value: "day", label: view.text("card.today") },
        {
          value: "week",
          label: view.text("card.days", { days: String(WEEK) }),
        },
      ]}
      @value-changed=${(ev: CustomEvent<{ value?: Range }>) => {
        ev.stopPropagation();
        if (ev.detail.value) view.setRange(ev.detail.value);
      }}
    ></ha-control-select>
  `;
};

const renderDays = (view: HistoryView) => {
  const { offset } = view.day;
  const button = (label: string, path: string, to: number) => html`
    <ha-icon-button
      .label=${label}
      .path=${path}
      .disabled=${to < 0 || to >= WEEK}
      @click=${() => view.setDay(to)}
    ></ha-icon-button>
  `;
  return html`
    <div class="days-nav">
      ${button(view.text("card.previous_day"), mdiChevronLeft, offset + 1)}
      ${button(view.text("card.next_day"), mdiChevronRight, offset - 1)}
    </div>
  `;
};

export const renderHeader = (view: HistoryView, kind: "ranges" | "days") => {
  const name = view.shows("name");
  const navigation = view.shows("navigation");
  if (!name && !navigation) return nothing;
  return html`
    <div class="header">
      <div class="heading">
        ${name ? html`<div class="name">${view.room.name}</div>` : nothing}
        <div class="day">${dayName(view)}</div>
      </div>
      ${
        navigation
          ? kind === "ranges"
            ? renderRanges(view)
            : renderDays(view)
          : nothing
      }
    </div>
  `;
};

export const headerStyles = css`
  @layer room {
    .header {
      display: flex;
      align-items: center;
      gap: var(--ha-space-3, 12px);
      min-height: 40px;
    }
    .heading {
      flex: 1;
      min-width: 0;
    }
    .name,
    .day {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .name {
      font-size: var(--ha-font-size-m);
      line-height: 20px;
      font-weight: var(--ha-font-weight-medium);
    }
    .day {
      font-size: var(--ha-font-size-s);
      line-height: 16px;
      color: var(--secondary-text-color);
    }
    .day::first-letter {
      text-transform: uppercase;
    }
    .ranges {
      flex: none;
      width: auto;
      min-width: 136px;
      --control-select-thickness: 36px;
      --control-select-border-radius: var(--room-option-radius);
      --control-select-color: var(--room-accent-color);
      font-size: var(--ha-font-size-s);
    }
    @container (max-width: 280px) {
      .header:has(.ranges) {
        flex-direction: column;
        align-items: stretch;
      }
    }
    .days-nav {
      flex: none;
      display: flex;
      margin-inline-end: calc(-1 * var(--ha-space-2, 8px));
      color: var(--secondary-text-color);
      --ha-icon-button-size: 40px;
      --mdc-icon-button-size: 40px;
    }
  }
`;
