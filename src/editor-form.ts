/**
 * The editors as data: what the native `ha-form` asks for, and how the options
 * become its values and back. The form has two fields the cards don't:
 *
 * - `displayed_elements`: the `show_*` options as one list, as badges do.
 * - `entity`: the state of the room, the context that native selectors need.
 */
import { mdiGestureTap, mdiPalette, mdiTextShort } from "@mdi/js";
import { CONTROL_LAYOUTS, CONTROL_TYPE } from "./control/config";
import {
  APPEARANCES,
  DOMAIN,
  elementsOf,
  isShown,
  layoutOf,
  shownByDefault,
  type Layouts,
  type RoomConfig,
} from "./elements";
import { roomEntities } from "./entities";
import type { FormSchema } from "./ha/form";
import type { HomeAssistant } from "./ha/types";
import { HISTORY_LAYOUTS, RANGES } from "./history/config";
import { localize, type TranslationKey } from "./localize/localize";
import { layoutImage } from "./previews";
import { readRoom } from "./room";

export type Kind = "control" | "history";

export const LAYOUTS_OF: Record<Kind, Layouts> = {
  control: CONTROL_LAYOUTS,
  history: HISTORY_LAYOUTS,
};

/** Nobody has to choose, nor write, the only one. */
const hasLayouts = (kind: Kind): boolean =>
  Object.keys(LAYOUTS_OF[kind]).length > 1;

export const kindOf = (type: string): Kind =>
  type === `custom:${CONTROL_TYPE}` ? "control" : "history";

export interface FormData extends RoomConfig {
  displayed_elements: string[];
  entity?: string;
}

/** What each option is when nobody chose it. */
const DEFAULTS: Record<Kind, Record<string, string>> = {
  control: { appearance: "card" },
  history: { appearance: "card", range: "day" },
};

const displayedElements = (layouts: Layouts, config: RoomConfig): string[] =>
  elementsOf(layouts, config).filter((item) => isShown(layouts, config, item));

export const toForm = (
  hass: HomeAssistant,
  kind: Kind,
  config: RoomConfig,
): FormData => {
  const layouts = LAYOUTS_OF[kind];
  return {
    ...DEFAULTS[kind],
    ...config,
    ...(hasLayouts(kind) ? { layout: layoutOf(layouts, config) } : {}),
    displayed_elements: displayedElements(layouts, config),
    entity: roomEntities(hass, config.device).state,
  };
};

/** Undefined, empty texts and empty lists: what clearing a field leaves. */
const isEmpty = (value: unknown): boolean =>
  value === undefined ||
  value === null ||
  value === "" ||
  (Array.isArray(value) && !value.length);

const FIELD_ORDER = ["type", "layout", "device", "name"];

/**
 * The options after an edit. Defaults are left out, so the YAML stays as short
 * as if written by hand, and options that aren't in the form are kept.
 */
export const fromForm = (
  kind: Kind,
  previous: RoomConfig,
  form: FormData,
): RoomConfig => {
  const layouts = LAYOUTS_OF[kind];
  const { displayed_elements, ...config } = form;
  delete config.entity;
  for (const [option, value] of Object.entries(DEFAULTS[kind])) {
    if (config[option] === value) delete config[option];
  }
  // With another layout, the list still has the elements of the old one.
  if (layoutOf(layouts, config) === layoutOf(layouts, previous)) {
    for (const element of elementsOf(layouts, config)) {
      const shown = displayed_elements.includes(element);
      if (shown === shownByDefault(layouts, config, element)) {
        delete config[`show_${element}`];
      } else {
        config[`show_${element}`] = shown;
      }
    }
  }
  const keys = Object.keys(config).filter((key) => !isEmpty(config[key]));
  return Object.fromEntries(
    [
      ...FIELD_ORDER.filter((key) => keys.includes(key)),
      ...keys.filter((key) => !FIELD_ORDER.includes(key)),
    ].map((key) => [key, config[key]]),
  ) as RoomConfig;
};

const nativeImage = (name: string) => ({
  src: `/static/images/form/${name}.svg`,
  src_dark: `/static/images/form/${name}_dark.svg`,
});

const APPEARANCE_IMAGES = {
  card: "markdown_card",
  plain: "markdown_text_only",
};

const action = (name: string, default_action: string): FormSchema => ({
  name,
  selector: { ui_action: { default_action } },
  context: { entity_id: "entity" },
});

export const formSchema = (
  hass: HomeAssistant,
  kind: Kind,
  config: RoomConfig,
): FormSchema[] => {
  const text = (key: string) => localize(hass, key as TranslationKey);
  const layouts = LAYOUTS_OF[kind];
  const toggle = (name: string, values: readonly string[]): FormSchema => ({
    name,
    required: true,
    selector: {
      button_toggle: {
        options: values.map((value) => ({
          value,
          label: text(`editor.${name}.${value}`),
        })),
      },
    },
  });

  const controls: FormSchema[] =
    kind === "control"
      ? [
          {
            name: "overlays",
            selector: {
              select: {
                multiple: true,
                reorder: true,
                mode: "dropdown",
                options: (readRoom(hass, config)?.overlays ?? []).map(
                  ({ id, name }) => ({ value: id, label: name }),
                ),
              },
            },
          },
        ]
      : layoutOf(layouts, config) === "bar"
        ? [toggle("range", RANGES)]
        : [];

  return [
    {
      name: "device",
      required: true,
      selector: { device: { filter: { integration: DOMAIN } } },
    },
    ...(hasLayouts(kind)
      ? [
          {
            name: "layout",
            required: true,
            selector: {
              select: {
                mode: "box",
                box_max_columns: 3,
                options: Object.keys(layouts).map((value) => ({
                  value,
                  label: text(`editor.layout.${value}`),
                  image: layoutImage(value),
                })),
              },
            },
          },
        ]
      : []),
    ...controls,
    {
      name: "content",
      type: "expandable",
      flatten: true,
      iconPath: mdiTextShort,
      schema: [
        {
          name: "name",
          selector: { entity_name: { default_name: { type: "device" } } },
          context: { entity: "entity" },
        },
        {
          name: "displayed_elements",
          selector: {
            select: {
              mode: "list",
              multiple: true,
              options: elementsOf(layouts, config).map((value) => ({
                value,
                label: text(`editor.element.${value}`),
              })),
            },
          },
        },
      ],
    },
    {
      name: "style",
      type: "expandable",
      flatten: true,
      iconPath: mdiPalette,
      schema: [
        { name: "color", selector: { ui_color: { default_color: "primary" } } },
        {
          name: "appearance",
          required: true,
          selector: {
            select: {
              mode: "box",
              options: APPEARANCES.map((value) => ({
                value,
                label: text(`editor.appearance.${value}`),
                image: nativeImage(APPEARANCE_IMAGES[value]),
              })),
            },
          },
        },
      ],
    },
    {
      name: "interactions",
      type: "expandable",
      flatten: true,
      iconPath: mdiGestureTap,
      schema: [
        action("tap_action", "more-info"),
        {
          name: "",
          type: "optional_actions",
          flatten: true,
          schema: [
            action("hold_action", "none"),
            action("double_tap_action", "none"),
          ],
        },
      ],
    },
  ];
};

/** Texts of the native editors, so both read the same in every language. */
const NATIVE_LABELS: Record<string, string> = {
  name: "generic.name",
  content: "generic.content",
  interactions: "generic.interactions",
  tap_action: "generic.tap_action",
  hold_action: "generic.hold_action",
  double_tap_action: "generic.double_tap_action",
};

export const fieldLabel = (
  hass: HomeAssistant,
  kind: Kind,
  name: string,
): string => {
  if (!name) return "";
  if (name in NATIVE_LABELS) {
    return hass.localize(
      `ui.panel.lovelace.editor.card.${NATIVE_LABELS[name]}`,
    );
  }
  const key = name === "color" ? `${kind}_color` : name;
  return localize(hass, `editor.${key}` as TranslationKey);
};

const HELPERS = ["overlays"];

export const fieldHelper = (
  hass: HomeAssistant,
  name: string,
): string | undefined =>
  HELPERS.includes(name)
    ? localize(hass, `editor.${name}_helper` as TranslationKey)
    : undefined;
