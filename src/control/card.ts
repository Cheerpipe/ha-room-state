/** The state of a room as a landscape, with all that can be changed in it. */
import type { CSSResultGroup } from "lit";
import { css, html, nothing } from "lit";
import { state } from "lit/decorators.js";
import { styleMap } from "lit/directives/style-map.js";
import { baseStyles, loadForm, RoomCard } from "../base-card";
import { DOMAIN } from "../elements";
import { findRoom } from "../entities";
import { fireEvent } from "../ha/fire-event";
import type { HomeAssistant, LovelaceGridOptions } from "../ha/types";
import { readRoom, type Room } from "../room";
import {
  CONTROL_EDITOR,
  CONTROL_LAYOUTS,
  CONTROL_TYPE,
  upgradeConfig,
  type ControlConfig,
} from "./config";
import { groundStyles, renderGround } from "./ground";
import { nearest, sceneOf, wayOf } from "./scene";
import { renderSky, skyStyles } from "./sky";
import { renderUntil, untilStyles } from "./until";
import type { ControlView, Drag } from "./view";

/** In pixels: a finger is never still, and that is not taking it anywhere. */
const STARTS_AT = 6;
/** Less than this and on the same moment, nobody meant to hold it there. */
const MEANT_AT = 24;

/** Whom the state comes from, when it was not put on the room itself. */
const renderHead = (view: ControlView) => {
  const { room, shows, preview } = view;
  const origin = !preview && shows("info") ? room.origin : undefined;
  return html`
    <div class="head">
      <div class="says">
        ${shows("name") ? html`<div class="name">${room.name}</div>` : nothing}
        ${
          shows("state")
            ? html`<div class="state">${(preview ?? room.current).name}</div>`
            : nothing
        }
        ${
          origin
            ? html`<div class="origin">
                <ha-icon .icon=${origin.icon}></ha-icon>
                <span>${origin.text}</span>
              </div>`
            : nothing
        }
      </div>
      ${preview ? nothing : renderUntil(view)}
    </div>
  `;
};

export class RoomStateCard extends RoomCard<ControlConfig> {
  static override styles: CSSResultGroup = [
    baseStyles,
    css`
      @layer room {
        ha-card {
          overflow: hidden;
          --ground-option: rgb(255 255 255 / 12%);
        }
        /* As a default, for the rules of the user to win. */
        :is(.backdrop, .content) {
          --scene-high: var(--_high);
          --scene-low: var(--_low);
          --scene-near: var(--_near);
          --scene-ink: var(--_ink);
        }
        .backdrop {
          position: absolute;
          inset: 0;
          background: linear-gradient(var(--scene-high), var(--scene-low) 74%);
        }
        .content {
          flex: 1;
          color: var(--scene-ink);
        }
        .fixed-height .content {
          min-height: 0;
        }
        .head {
          position: relative;
          z-index: 1;
          min-height: 92px;
          box-sizing: border-box;
          padding: 14px 12px 0 16px;
          display: flex;
          align-items: flex-start;
          gap: var(--ha-space-2, 8px);
        }
        .says {
          flex: 1;
          min-width: 0;
        }
        .name {
          font-size: 13px;
          line-height: 16px;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .state {
          font-size: 26px;
          line-height: 30px;
          font-weight: var(--ha-font-weight-medium, 500);
          overflow-wrap: anywhere;
        }
        .origin {
          display: flex;
          align-items: center;
          gap: var(--ha-space-1, 4px);
          font-size: var(--ha-font-size-s, 12px);
          line-height: 16px;
          --mdc-icon-size: 14px;
        }
        .origin span {
          min-width: 0;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        @container (max-width: 259px) {
          .origin span {
            white-space: normal;
          }
          .head {
            flex-wrap: wrap;
            padding: 12px 10px 16px;
          }
          .says {
            flex-basis: 100%;
          }
          .state {
            font-size: 20px;
            line-height: 24px;
          }
        }
      }
    `,
    untilStyles,
    skyStyles,
    groundStyles,
  ];

  static async getConfigElement(): Promise<HTMLElement> {
    await loadForm();
    return document.createElement(CONTROL_EDITOR);
  }

  static getStubConfig(hass: HomeAssistant): Partial<ControlConfig> {
    return { device: findRoom(hass) };
  }

  protected readonly layouts = CONTROL_LAYOUTS;

  @state() private accessor _drag: Drag | undefined;
  @state() private accessor _width = 360;

  private _resize = new ResizeObserver(([entry]) => {
    const { width } = entry.contentRect;
    if (width && Math.abs(width - this._width) > 1) this._width = width;
  });
  // The sun moves even if nothing changes in the room.
  private _clock?: number;
  /** Lets go of the circle, while a finger holds it. */
  private _release?: () => void;

  override connectedCallback(): void {
    super.connectedCallback();
    this._resize.observe(this);
    this._clock = window.setInterval(() => this.requestUpdate(), 5 * 60_000);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this._resize.disconnect();
    window.clearInterval(this._clock);
    this._release?.();
  }

  override setConfig(config: ControlConfig): void {
    super.setConfig(upgradeConfig(config));
    if (config.overlays !== undefined && !Array.isArray(config.overlays)) {
      throw new Error('"overlays" must be a list of names');
    }
  }

  getCardSize(): number {
    return 7;
  }

  override getGridOptions(): LovelaceGridOptions {
    return { ...super.getGridOptions(), min_rows: 6 };
  }

  protected override renderContent(room: Room) {
    const drag = this._drag;
    const view: ControlView = {
      config: this._config!,
      room,
      hass: this.hass!,
      width: this._width,
      drag,
      preview: drag && room.pins.find(({ id }) => id === drag.moment),
      shows: (element) => this.shows(element),
      text: (key, values) => this.text(key, values),
      setEnd: ({ moment, minutes }) => {
        this._call(
          DOMAIN,
          "set_overlay",
          {
            overlay: room.chosen!.id,
            ...(moment
              ? { until_moment: moment }
              : { duration: { minutes: minutes ?? 0 } }),
          },
          room,
        );
      },
      setOverlay: (option) => this._setOverlay(option),
      clearOverlay: () => this._call(DOMAIN, "clear_overlay", {}, room),
      grab: (ev) => this._grab(ev, room),
    };
    const scene = sceneOf(view.preview ?? room.current);
    const colors = styleMap({
      "--_high": scene.high,
      "--_low": scene.low,
      "--_near": scene.near,
      "--_ink": scene.ink,
    });
    return html`
      <div class="backdrop" style=${colors}></div>
      ${this.renderTapArea(room)}
      <div class="content" style=${colors}>
        ${renderHead(view)} ${renderSky(view, scene)} ${renderGround(view)}
      </div>
    `;
  }

  /** The circle follows the finger, and only the drop changes the room. */
  private _grab(ev: PointerEvent, room: Room): void {
    if (this._release || room.unavailable || !room.pins.length || ev.button) {
      return;
    }
    const orb = ev.currentTarget as HTMLElement;
    const sky = orb.parentElement!.getBoundingClientRect();
    const { places } = wayOf(this._width);
    const ids = room.pins.map(({ id }) => id);
    const from = ev.clientX;
    let farthest = 0;
    orb.setPointerCapture(ev.pointerId);
    // As the native sliders do, so that a popup does not close meanwhile.
    fireEvent(this, "slider-interaction-start", undefined);

    const held = new AbortController();
    const path = ev.composedPath() as Node[];
    const around = path.slice(path.indexOf(this));
    this._release = () => {
      held.abort();
      this._release = undefined;
      this._drag = undefined;
      // Without this event the popup never closes again, so it has to get there
      // even if the card was taken out of it.
      const node = around.find(({ isConnected }) => isConnected);
      if (node) fireEvent(node, "slider-interaction-stop", undefined);
    };

    const move = ({ clientX, pointerId }: PointerEvent) => {
      if (pointerId !== ev.pointerId) return;
      farthest = Math.max(farthest, Math.abs(clientX - from));
      if (farthest < STARTS_AT) return;
      const at = ((clientX - sky.left) / sky.width) * 100;
      const x = Math.min(places.night, Math.max(places.dawn, at));
      const moment = nearest(ids, places, x);
      if (this._drag && this._drag.moment !== moment) {
        fireEvent(this, "haptic", "selection");
      }
      this._drag = { x, moment };
    };
    const stop = ({ type, pointerId }: PointerEvent) => {
      if (pointerId !== ev.pointerId) return;
      const moment = this._drag?.moment;
      this._release?.();
      if (type !== "pointerup") return;
      if (!moment) {
        if (this.interactive) {
          this.handleAction(
            new CustomEvent("action", { detail: { action: "tap" } }),
          );
        }
      } else if (moment !== room.current.id || farthest >= MEANT_AT) {
        this._setOverlay(moment);
      }
    };
    const { signal } = held;
    orb.addEventListener("pointermove", move, { signal });
    orb.addEventListener("pointerup", stop, { signal });
    orb.addEventListener("pointercancel", stop, { signal });
  }

  private _setOverlay(option: string): void {
    // Read again: it may have changed while the finger was down.
    const room = readRoom(this.hass!, this._config!);
    // Putting it again would lose the end that was chosen.
    if (!room || option === room.chosen?.id) return;
    this._call("select", "select_option", { option }, room);
  }

  private _call(
    domain: string,
    action: string,
    data: Record<string, unknown>,
    { entities }: Room,
  ): void {
    if (!entities.overlay) return;
    fireEvent(this, "haptic", "light");
    // Home Assistant tells the user when it fails.
    this.hass!.callService(domain, action, data, {
      entity_id: entities.overlay,
    }).catch(() => undefined);
  }
}

if (!customElements.get(CONTROL_TYPE)) {
  customElements.define(CONTROL_TYPE, RoomStateCard);
}
