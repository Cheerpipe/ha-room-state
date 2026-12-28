import "./control/card";
import "./editor";
import "./history/card";
import { CONTROL_TYPE } from "./control/config";
import { LAYOUTS_OF, type Kind } from "./editor-form";
import { roomOf } from "./entities";
import { HISTORY_TYPE } from "./history/config";
import { localize, type TranslationKey } from "./localize/localize";

const CARDS: [string, Kind][] = [
  [CONTROL_TYPE, "control"],
  [HISTORY_TYPE, "history"],
];

window.customCards = window.customCards ?? [];
for (const [type, kind] of CARDS) {
  if (window.customCards.some((card) => card.type === type)) continue;
  window.customCards.push({
    type,
    // Read when shown: at load time the user's language isn't known yet.
    get name() {
      return localize(undefined, `${kind}.name`);
    },
    get description() {
      return localize(undefined, `${kind}.description`);
    },
    preview: true,
    documentationURL:
      "https://github.com/Cheerpipe/ha-room-state/blob/main/docs/cards.md",
    // Offered when an entity of a room is added to a dashboard.
    getEntitySuggestion: (hass, entityId) => {
      const device = roomOf(hass, entityId);
      if (!device) return null;
      const layouts = Object.keys(LAYOUTS_OF[kind]);
      if (layouts.length < 2) {
        return {
          label: localize(hass, `${kind}.name`),
          config: { type: `custom:${type}`, device },
        };
      }
      return layouts.map((layout) => ({
        label: localize(hass, `editor.layout.${layout}` as TranslationKey),
        config: { type: `custom:${type}`, layout, device },
      }));
    },
  });
}

// The cards are made of Home Assistant's own elements, which the dashboard
// loads with its first cards. Asking for them covers dashboards without any.
void window.loadCardHelpers?.();

console.info(
  `%c room-state-cards %c ${__VERSION__} `,
  "color: white; background: #03a9f4; font-weight: 700;",
  "color: #03a9f4; background: white; font-weight: 700;",
);
