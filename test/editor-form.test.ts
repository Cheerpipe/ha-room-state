import { describe, expect, it } from "vitest";
import {
  fieldHelper,
  fieldLabel,
  formSchema,
  fromForm,
  LAYOUTS_OF,
  toForm,
  type FormData,
  type Kind,
} from "../src/editor-form";
import type { RoomConfig } from "../src/elements";
import type { FormSchema } from "../src/ha/form";
import { en, type TranslationKey } from "../src/localize/en";
import { LANGUAGES, localize } from "../src/localize/localize";
import { makeHass, ROOM } from "./hass";

const hass = makeHass();
const type = "custom:room-state-card";

const edit = (
  config: RoomConfig,
  changes: Partial<FormData> = {},
  kind: Kind = "control",
) => fromForm(kind, config, { ...toForm(hass, kind, config), ...changes });

describe("editor", () => {
  it("leaves alone what nobody changes", () => {
    const configs: RoomConfig[] = [
      { type, layout: "buttons", device: ROOM },
      {
        type,
        layout: "disc",
        device: ROOM,
        name: "Mine",
        moment: "visible",
        overlays: ["Sleep"],
        show_labels: true,
        uix: { style: "ha-card { color: red; }" },
        grid_options: { columns: 6 },
      },
    ];
    for (const config of configs) expect(edit(config)).toEqual(config);
  });

  it("writes only what differs from the default", () => {
    const config: RoomConfig = { type, layout: "buttons", device: ROOM };
    const shown = toForm(hass, "control", config).displayed_elements;
    const hidden = edit(config, {
      displayed_elements: shown.filter((element) => element !== "info"),
      moment: "collapsed",
    });
    expect(hidden).toEqual({
      ...config,
      show_info: false,
      moment: "collapsed",
    });
    expect(
      edit(hidden, { displayed_elements: shown, moment: "hidden" }),
    ).toEqual(config);
    expect(edit(config, { overlays: [], name: "" })).toEqual(config);
  });

  it("does not turn the defaults of a layout into options", () => {
    const config: RoomConfig = { type, layout: "buttons", device: ROOM };
    expect(edit(config, { layout: "disc" })).toEqual({
      ...config,
      layout: "disc",
    });
  });

  it("offers the overlays of the room", () => {
    const schema = formSchema(hass, "control", { type, device: ROOM });
    const { selector } = schema.find(({ name }) => name === "overlays")!;
    const { options } = (selector as { select: { options: object[] } }).select;
    expect(options.map((item) => (item as { value: string }).value)).toEqual([
      "auto",
      "Sleep",
      "Away",
      "Guests",
      "Movie",
    ]);
  });

  it("has a text for every field and option", () => {
    const check = (kind: Kind, schema: readonly FormSchema[]) => {
      for (const { name, schema: inner, selector } of schema) {
        if (name) expect(fieldLabel(hass, kind, name), name).toBeTruthy();
        fieldHelper(hass, name);
        const { select, button_toggle } = (selector ?? {}) as Record<
          string,
          { options?: { label: string }[] } | undefined
        >;
        for (const { label } of (select ?? button_toggle)?.options ?? []) {
          expect(label, name).toBeTruthy();
        }
        check(kind, inner ?? []);
      }
    };
    for (const kind of ["control", "history"] as const) {
      for (const layout of Object.keys(LAYOUTS_OF[kind])) {
        check(kind, formSchema(hass, kind, { type, layout, device: ROOM }));
      }
    }
  });
});

describe("translations", () => {
  const placeholders = (text: string) => (text.match(/\{\w+\}/g) ?? []).sort();

  it.each(Object.keys(LANGUAGES))("has every text in %s", (language) => {
    const texts = LANGUAGES[language];
    expect(Object.keys(texts)).toEqual(Object.keys(en));
    for (const key of Object.keys(en) as TranslationKey[]) {
      expect(texts[key], key).toBeTruthy();
      expect(placeholders(texts[key]), key).toEqual(placeholders(en[key]));
    }
  });

  it("falls back to the language without region, and to English", () => {
    expect(localize({ language: "es-419" }, "card.more")).toBe("Más");
    expect(localize({ language: "ja" }, "card.more")).toBe("More");
  });
});
