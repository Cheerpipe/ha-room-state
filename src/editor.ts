/** The visual editor of both cards: a native form. */
import { css, html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { CONTROL_EDITOR, upgradeConfig } from "./control/config";
import {
  fieldHelper,
  fieldLabel,
  formSchema,
  fromForm,
  LAYOUTS_OF,
  toForm,
  type FormData,
  type Kind,
} from "./editor-form";
import { assertRoomConfig, type RoomConfig } from "./elements";
import { roomEntities, stateOf } from "./entities";
import { fireEvent } from "./ha/fire-event";
import type { FormSchema } from "./ha/form";
import type { HomeAssistant } from "./ha/types";
import { HISTORY_EDITOR } from "./history/config";

abstract class RoomEditor extends LitElement {
  static override styles = css`
    ha-form {
      display: block;
      margin-bottom: 24px;
    }
  `;

  protected abstract readonly kind: Kind;

  @property({ attribute: false }) accessor hass: HomeAssistant | undefined;

  @state() private accessor _config: RoomConfig | undefined;

  // A new schema redraws every selector, so it only changes with its inputs.
  private _schema?: { key: string; value: FormSchema[] };

  setConfig(config: RoomConfig): void {
    // An invalid option throws here, and HA offers the code editor.
    assertRoomConfig(config, LAYOUTS_OF[this.kind]);
    this._config = config;
  }

  protected override render() {
    if (!this.hass || !this._config) return nothing;
    return html`
      <ha-form
        .hass=${this.hass}
        .data=${toForm(this.hass, this.kind, this._config)}
        .schema=${this._getSchema(this.hass, this._config)}
        .computeLabel=${this._label}
        .computeHelper=${this._helper}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `;
  }

  private _getSchema(hass: HomeAssistant, config: RoomConfig) {
    const { overlay } = roomEntities(hass, config.device);
    const key = JSON.stringify([
      hass.language,
      config.device,
      config.layout,
      stateOf(hass, overlay)?.attributes.options,
    ]);
    if (this._schema?.key !== key) {
      this._schema = { key, value: formSchema(hass, this.kind, config) };
    }
    return this._schema.value;
  }

  private _label = ({ name }: FormSchema) =>
    fieldLabel(this.hass!, this.kind, name);

  private _helper = ({ name }: FormSchema) => fieldHelper(this.hass!, name);

  private _valueChanged(ev: CustomEvent<{ value: FormData }>): void {
    ev.stopPropagation();
    if (!this._config) return;
    fireEvent(this, "config-changed", {
      config: fromForm(this.kind, this._config, ev.detail.value),
    });
  }
}

class ControlEditor extends RoomEditor {
  protected readonly kind = "control";

  override setConfig(config: RoomConfig): void {
    super.setConfig(upgradeConfig(config));
  }
}

class HistoryEditor extends RoomEditor {
  protected readonly kind = "history";
}

if (!customElements.get(CONTROL_EDITOR)) {
  customElements.define(CONTROL_EDITOR, ControlEditor);
}
if (!customElements.get(HISTORY_EDITOR)) {
  customElements.define(HISTORY_EDITOR, HistoryEditor);
}
