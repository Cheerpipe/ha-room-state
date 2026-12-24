import type { CSSResultGroup, PropertyValues } from "lit";
import { html } from "lit";
import { state } from "lit/decorators.js";
import { baseStyles, loadForm, RoomCard } from "../base-card";
import { assertOneOf } from "../elements";
import { findRoom, isHome, MOMENTS, roomEntities, stateOf } from "../entities";
import {
  formatTime,
  resolveTimeZone,
  startOfDay,
  wallClock,
  fromWallClock,
} from "../ha/format";
import type { HomeAssistant } from "../ha/types";
import { describer, type Room } from "../room";
import { backgroundStyles, renderBackgroundLayout } from "./background";
import { barStyles, renderBar } from "./bar";
import { chartStyles } from "./chart";
import {
  HISTORY_EDITOR,
  HISTORY_LAYOUTS,
  HISTORY_TYPE,
  RANGES,
  WEEK,
  type HistoryConfig,
  type Range,
} from "./config";
import { clip, toChanges, toPoints, toSegments, type Segment } from "./data";
import { headerStyles } from "./header";
import { logStyles, renderLog } from "./log";
import { HistoryStream } from "./stream";
import type { Day, HistoryView, Light } from "./view";

/** Midnight, some days before the one that starts then. */
export const daysBefore = (
  start: Date,
  days: number,
  timeZone: string,
): Date => {
  const { year, month, day } = wallClock(start, timeZone);
  return fromWallClock(
    { year, month, day: day - days, hour: 0, minute: 0, second: 0 },
    timeZone,
  );
};

export class RoomStateHistoryCard extends RoomCard<HistoryConfig> {
  static override styles: CSSResultGroup = [
    baseStyles,
    headerStyles,
    chartStyles,
    barStyles,
    backgroundStyles,
    logStyles,
  ];

  static async getConfigElement(): Promise<HTMLElement> {
    await loadForm();
    return document.createElement(HISTORY_EDITOR);
  }

  static getStubConfig(hass: HomeAssistant): Partial<HistoryConfig> {
    return { layout: "bar", device: findRoom(hass) };
  }

  protected readonly layouts = HISTORY_LAYOUTS;

  /** Goes up when something that isn't in `hass` has changed. */
  @state() private accessor _revision = 0;

  @state() private accessor _range: Range = "day";

  @state() private accessor _offset = 0;

  @state() private accessor _cursor: number | undefined;

  @state() private accessor _open: number | undefined;

  @state() private accessor _width = 400;

  private readonly _changed = () => {
    this._revision += 1;
  };

  /** What the room was at. */
  private readonly _states = new HistoryStream(this._changed);

  /** The light, and the rules that read it, of the day on show. */
  private readonly _light = new HistoryStream(this._changed);

  private readonly _resize = new ResizeObserver(([entry]) => {
    const width = Math.round(entry.contentRect.width);
    if (width) this._width = width;
  });

  private _clock?: ReturnType<typeof setInterval>;

  override setConfig(config: HistoryConfig): void {
    super.setConfig(config);
    assertOneOf(config, "range", RANGES);
    this._range = config.range ?? "day";
    this._offset = 0;
  }

  getCardSize(): number {
    return 6;
  }

  override connectedCallback(): void {
    super.connectedCallback();
    this._resize.observe(this);
    // Today grows by itself, even if no sensor changes.
    this._clock = setInterval(this._changed, 60_000);
    this._changed();
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this._resize.disconnect();
    clearInterval(this._clock);
    this._states.stop();
    this._light.stop();
  }

  private get _isBar(): boolean {
    return this.layoutName === "bar";
  }

  private _dayStart(offset: number): Date {
    const timeZone = resolveTimeZone(this.hass!);
    return daysBefore(startOfDay(new Date(), timeZone), offset, timeZone);
  }

  protected override willUpdate(changed: PropertyValues): void {
    super.willUpdate(changed);
    const { hass, _config: config } = this;
    if (!hass || !config || !this.isConnected) return;
    const entities = roomEntities(hass, config.device);
    const present = (ids: (string | undefined)[]) =>
      ids.filter((id): id is string => id !== undefined && id in hass.states);

    const single = !this._isBar;
    this._states.update(hass, {
      entityIds: present([entities.state, entities.moment]),
      start: this._dayStart(single ? this._offset : WEEK - 1),
      end:
        single && this._offset ? this._dayStart(this._offset - 1) : undefined,
      attributes: true,
    });
    this._light.update(hass, {
      entityIds: present([
        entities.daylight,
        entities.reason,
        ...MOMENTS.map((moment) => entities[moment]),
        ...this._sensors(hass, entities.daylight),
      ]),
      start: this._dayStart(this._offset),
      end: this._offset ? this._dayStart(this._offset - 1) : undefined,
      attributes: false,
    });
  }

  /** The sensors of the room, which also see its lamps. */
  private _sensors(hass: HomeAssistant, daylight?: string): string[] {
    const sensors = stateOf(hass, daylight)?.attributes.sensors;
    return this.shows("sensors") && Array.isArray(sensors) ? sensors : [];
  }

  private _day(
    offset: number,
    now: number,
    moments: Segment[],
    overlays: Segment[],
  ): Day {
    const start = this._dayStart(offset).getTime();
    const end = this._dayStart(offset - 1).getTime();
    const period = { start, end };
    return {
      ...period,
      offset,
      until: Math.min(end, now),
      moments: clip(moments, period),
      overlays: clip(overlays, period),
    };
  }

  private _readLight(room: Room, day: Day): Light {
    const { histories } = this._light;
    const pointsOf = (id: string | undefined) => toPoints(histories[id ?? ""]);
    const daylight = pointsOf(room.entities.daylight);
    return {
      daylight,
      sensors: this._sensors(this.hass!, room.entities.daylight).map(pointsOf),
      changes: toChanges(day.moments, {
        reason: histories[room.entities.reason ?? ""] ?? [],
        light: daylight,
        levels: Object.fromEntries(
          MOMENTS.map((moment) => [moment, pointsOf(room.entities[moment])]),
        ),
      }),
    };
  }

  private _view(room: Room): HistoryView {
    const hass = this.hass!;
    const { histories } = this._states;
    const now = Date.now();
    const moments = toSegments(histories[room.entities.moment ?? ""], now);
    const overlays = toSegments(
      histories[room.entities.state ?? ""],
      now,
      ({ a }) => a?.source !== undefined && a.source !== "moment",
    );
    const day = this._day(this._offset, now, moments, overlays);
    const number = new Intl.NumberFormat(hass.locale.language, {
      maximumFractionDigits: 1,
    });
    return {
      hass,
      config: this._config!,
      room,
      describe: describer(hass, room.entities),
      isHome: isHome(hass, this._config!.device),
      day,
      light: this._readLight(room, day),
      week: this._isBar
        ? Array.from({ length: WEEK }, (_, i) =>
            this._day(WEEK - 1 - i, now, moments, overlays),
          )
        : [],
      range: this._isBar ? this._range : "day",
      width: this._width,
      cursor: this._cursor,
      open: this._open,
      loading: this._states.loading,
      failed: this._states.failed,
      shows: (element) => this.shows(element),
      text: (key, values) => this.text(key, values),
      time: (ms) => formatTime(hass, new Date(ms)),
      lux: (value) =>
        `${number.format(value >= 100 ? Math.round(value) : value)} lx`,
      setCursor: (time) => {
        this._cursor = time;
      },
      setOpen: (time) => {
        this._open = time;
      },
      setRange: (range) => {
        this._range = range;
        this._offset = 0;
        this._cursor = undefined;
      },
      setDay: (offset) => {
        this._range = "day";
        this._offset = offset;
        this._cursor = undefined;
        this._open = undefined;
      },
    };
  }

  protected override renderContent(room: Room) {
    const view = this._view(room);
    const layouts = {
      bar: renderBar,
      background: renderBackgroundLayout,
      log: renderLog,
    };
    return html`
      ${this.renderTapArea(room)}
      ${
        view.failed
          ? html`<ha-alert alert-type="warning">
              ${this.text("card.no_history")}
            </ha-alert>`
          : layouts[this.layoutName as keyof typeof layouts](view)
      }
    `;
  }
}

if (!customElements.get(HISTORY_TYPE)) {
  customElements.define(HISTORY_TYPE, RoomStateHistoryCard);
}
