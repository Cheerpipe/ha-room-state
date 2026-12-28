/** What both cards do the same: their options, their room and their frame. */
import { css, html, LitElement, nothing, type PropertyValues } from "lit";
import { property, state } from "lit/decorators.js";
import { classMap } from "lit/directives/class-map.js";
import { styleMap } from "lit/directives/style-map.js";
import {
  assertRoomConfig,
  isShown,
  layoutOf,
  type Layouts,
  type RoomConfig,
} from "./elements";
import { roomEntities } from "./entities";
import {
  actionHandler,
  hasAction,
  runAction,
  type Gesture,
} from "./ha/actions";
import { computeCssColor } from "./ha/format";
import type {
  HomeAssistant,
  LovelaceCard,
  LovelaceGridOptions,
} from "./ha/types";
import { localize, type TranslationKey } from "./localize/localize";
import { readRoom, type Room } from "./room";

const HASS_KEYS = [
  "entities",
  "devices",
  "locale",
  "localize",
  "formatEntityState",
  "formatEntityName",
] as const;

/** The editor is an `ha-form`, which Home Assistant loads with its editors. */
export const loadForm = async (): Promise<void> => {
  if (customElements.get("ha-form")) return;
  await window.loadCardHelpers?.();
  const tile = customElements.get("hui-tile-card") as
    { getConfigElement?: () => Promise<unknown> } | undefined;
  await tile?.getConfigElement?.();
};

export abstract class RoomCard<Config extends RoomConfig>
  extends LitElement
  implements LovelaceCard
{
  protected abstract readonly layouts: Layouts;

  @property({ attribute: false }) accessor hass: HomeAssistant | undefined;

  /** Set by `hui-card`: `grid` in a sections view. */
  @property({ attribute: false }) accessor layout: string | undefined;

  // UIX reads the card's `uix` options from here.
  @state() accessor _config: Config | undefined;

  setConfig(config: Config): void {
    assertRoomConfig(config, this.layouts);
    this._config = config;
  }

  abstract getCardSize(): number;

  /** Without `rows`, a sections view gives the card the height it needs. */
  getGridOptions(): LovelaceGridOptions {
    return { columns: 12, min_columns: 6 };
  }

  protected override shouldUpdate(changed: PropertyValues): boolean {
    if (changed.size > 1 || !changed.has("hass")) return true;
    const previous = changed.get("hass") as HomeAssistant | undefined;
    const { hass, _config: config } = this;
    if (!previous || !hass || !config) return true;
    return (
      HASS_KEYS.some((key) => previous[key] !== hass[key]) ||
      Object.values(roomEntities(hass, config.device)).some(
        (id) => previous.states[id] !== hass.states[id],
      )
    );
  }

  /** In a sections view the rows decide the height, unless `auto`. */
  private get _fixedHeight(): boolean {
    return typeof this._config?.grid_options?.rows === "number";
  }

  protected override willUpdate(_changed: PropertyValues): void {
    this.toggleAttribute(
      "auto-height",
      this.layout === "grid" && !this._fixedHeight,
    );
  }

  protected abstract renderContent(room: Room): unknown;

  protected get layoutName(): string {
    return layoutOf(this.layouts, this._config!);
  }

  protected shows(element: string): boolean {
    return isShown(this.layouts, this._config!, element);
  }

  protected text(
    key: TranslationKey,
    values?: Record<string, string | number>,
  ): string {
    return localize(this.hass, key, values);
  }

  protected override render() {
    const { hass, _config: config } = this;
    if (!hass || !config) return nothing;
    const room = readRoom(hass, config);
    if (!room) return html`<hui-warning>${this._missing(hass)}</hui-warning>`;
    return html`
      <ha-card
        role="group"
        aria-label=${room.name}
        class=${classMap({
          [this.layoutName]: true,
          plain: config.appearance === "plain",
          "fixed-height": this.layout === "grid" && this._fixedHeight,
          unavailable: room.unavailable,
        })}
        data-state=${room.stateObj.state}
        data-source=${room.stateObj.attributes.source ?? nothing}
        style=${styleMap({
          "--_accent": config.color ? computeCssColor(config.color) : undefined,
        })}
      >
        ${this.renderContent(room)}
      </ha-card>
    `;
  }

  protected get interactive(): boolean {
    const { tap_action, hold_action, double_tap_action } = this._config!;
    return (
      !tap_action ||
      [tap_action, hold_action, double_tap_action].some(hasAction)
    );
  }

  protected get gestures() {
    return {
      hasHold: hasAction(this._config!.hold_action),
      hasDoubleClick: hasAction(this._config!.double_tap_action),
    };
  }

  /** The actions of the card, on the state of the room. */
  protected handleAction = (ev: CustomEvent<{ action: Gesture }>): void => {
    const { tap_action, hold_action, double_tap_action } = this._config!;
    runAction(
      this,
      {
        entity: roomEntities(this.hass!, this._config!.device).state,
        tap_action: tap_action ?? { action: "more-info" },
        hold_action,
        double_tap_action,
      },
      ev.detail.action,
    );
  };

  /** Takes the taps outside the controls, like the one of the native tile. */
  protected renderTapArea(room: Room) {
    if (!this.interactive) return nothing;
    return html`
      <div
        class="tap-area"
        role="button"
        tabindex="0"
        aria-label=${`${room.name}: ${room.current.name}`}
        @action=${this.handleAction}
        ${actionHandler(this.gestures)}
      >
        <ha-ripple></ha-ripple>
      </div>
    `;
  }

  private _missing(hass: HomeAssistant): string {
    const device = this._config?.device;
    if (hass.config.state === "NOT_RUNNING") {
      return hass.localize("ui.panel.lovelace.warning.starting");
    }
    if (!device) return this.text("card.no_room");
    return hass.devices[device]
      ? hass.localize("ui.card.common.entity_not_found")
      : this.text("card.device_not_found");
  }
}

/**
 * Everything is in a cascade layer: styles outside of one always win, so a
 * rule added with UIX needs no `!important` nor a longer selector.
 */
export const baseStyles = css`
  @layer room {
    :host {
      display: block;
      height: 100%;
    }
    /* A percentage of nothing would not let a popup make it taller. */
    :host([auto-height]) {
      height: auto;
    }
    ha-card {
      --room-accent-color: var(--_accent, var(--primary-color));
      --room-card-color: var(
        --ha-card-background,
        var(--card-background-color)
      );
      --room-option-background: color-mix(
        in srgb,
        var(--disabled-color) 20%,
        transparent
      );
      --room-option-radius: var(
        --ha-card-features-border-radius,
        var(--ha-border-radius-lg, 12px)
      );
      position: relative;
      height: 100%;
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      transition:
        box-shadow 180ms ease-in-out,
        border-color 180ms ease-in-out;
    }
    ha-card.plain {
      --room-card-color: var(--card-background-color);
      --ha-card-background: transparent;
      --ha-card-border-width: 0px;
      background: none;
      border: none;
      box-shadow: none;
      border-radius: 0;
    }
    ha-card:has(> .tap-area:focus-visible) {
      border-color: var(--room-accent-color);
      box-shadow:
        var(--ha-card-box-shadow, 0 0 0 0 transparent),
        0 0 0 1px var(--room-accent-color);
    }

    /* Anything painted with the color of an overlay or a moment. */
    .colored {
      --option-color: var(--_color, var(--room-accent-color));
      --option-text-color: var(--_text, var(--text-primary-color, white));
      /* Towards the text: yellow stays visible on white, and navy on black. */
      --option-icon-color: color-mix(
        in oklab,
        var(--option-color) 82%,
        var(--primary-text-color)
      );
    }

    .tap-area {
      position: absolute;
      inset: 0;
      overflow: hidden;
      outline: none;
      cursor: pointer;
      border-radius: var(--ha-card-border-radius, var(--ha-border-radius-lg));
      -webkit-tap-highlight-color: transparent;
      --ha-ripple-color: var(--room-accent-color);
      --ha-ripple-hover-opacity: 0.04;
      --ha-ripple-pressed-opacity: 0.12;
    }
    /* Only the controls stay above it. */
    .content {
      container-type: inline-size;
      position: relative;
      display: flex;
      flex-direction: column;
      box-sizing: border-box;
      pointer-events: none;
    }
    :where(.content) :is(button, ha-control-select, ha-icon-button) {
      pointer-events: auto;
    }
    :where(button) {
      border: none;
      background: none;
      margin: 0;
      padding: 0;
      font: inherit;
      color: inherit;
      cursor: pointer;
      outline: none;
      -webkit-tap-highlight-color: transparent;
    }
    button:focus-visible {
      box-shadow: 0 0 0 2px var(--room-accent-color);
    }
    button:disabled {
      cursor: not-allowed;
      color: var(--disabled-text-color);
    }
    @media (prefers-reduced-motion: reduce) {
      ha-card,
      ha-card * {
        /* Or the rules with a class would win. */
        transition: none !important;
      }
    }
  }
`;
