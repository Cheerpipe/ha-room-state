import type { CSSResultGroup } from "lit";
import { html } from "lit";
import { state } from "lit/decorators.js";
import { baseStyles, loadForm, RoomCard } from "../base-card";
import { assertOneOf, DOMAIN } from "../elements";
import { findRoom } from "../entities";
import { fireEvent } from "../ha/fire-event";
import type { HomeAssistant } from "../ha/types";
import type { Room } from "../room";
import { buttonsStyles, renderButtons } from "./buttons";
import {
  CONTROL_EDITOR,
  CONTROL_LAYOUTS,
  CONTROL_TYPE,
  MOMENT_MODES,
  type ControlConfig,
} from "./config";
import { discStyles, renderDiscLayout } from "./disc";
import { momentStyles } from "./moment";
import { optionsStyles } from "./options";
import type { ControlView } from "./view";

export class RoomStateCard extends RoomCard<ControlConfig> {
  static override styles: CSSResultGroup = [
    baseStyles,
    optionsStyles,
    momentStyles,
    buttonsStyles,
    discStyles,
  ];

  static async getConfigElement(): Promise<HTMLElement> {
    await loadForm();
    return document.createElement(CONTROL_EDITOR);
  }

  static getStubConfig(hass: HomeAssistant): Partial<ControlConfig> {
    return { layout: "buttons", device: findRoom(hass) };
  }

  protected readonly layouts = CONTROL_LAYOUTS;

  @state() private accessor _moreOpen = false;

  @state() private accessor _momentOpen = false;

  override setConfig(config: ControlConfig): void {
    super.setConfig(config);
    assertOneOf(config, "moment", MOMENT_MODES);
    if (config.overlays !== undefined && !Array.isArray(config.overlays)) {
      throw new Error('"overlays" must be a list of names');
    }
  }

  getCardSize(): number {
    return this._config?.layout === "disc" ? 6 : 3;
  }

  protected override renderContent(room: Room) {
    const view: ControlView = {
      config: this._config!,
      room,
      moreOpen: this._moreOpen,
      momentOpen: this._momentOpen,
      shows: (element) => this.shows(element),
      text: (key, values) => this.text(key, values),
      setOverlay: (option) => {
        this._call("select", "select_option", { option }, room);
        // It did its job: the button that opened it now shows the choice.
        this._moreOpen = false;
      },
      setMoment: (moment) =>
        this._call(DOMAIN, "correct_moment", { moment }, room),
      toggleMore: () => {
        this._moreOpen = !this._moreOpen;
      },
      toggleMoment: () => {
        this._momentOpen = !this._momentOpen;
      },
    };
    if (this.layoutName === "disc") {
      return html`${this.renderTapArea(room)} ${renderDiscLayout(view)}`;
    }
    return renderButtons(view, {
      interactive: this.interactive,
      gestures: this.gestures,
      fixedHeight: false,
      onAction: this.handleAction,
    });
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
