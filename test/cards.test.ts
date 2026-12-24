import { beforeEach, describe, expect, it, vi } from "vitest";
import "../src/room-state-cards";
import type { RoomStateCard } from "../src/control/card";
import type { ControlConfig } from "../src/control/config";
import { ringAngles } from "../src/control/disc";
import type { RoomStateHistoryCard } from "../src/history/card";
import type { HistoryConfig } from "../src/history/config";
import type { HomeAssistant } from "../src/ha/types";
import { HOME, makeHass, ROOM } from "./hass";

type Card = RoomStateCard | RoomStateHistoryCard;

const mount = async (
  config: Partial<ControlConfig> | Partial<HistoryConfig>,
  hass: HomeAssistant = makeHass(),
  type = "room-state-card",
): Promise<Card> => {
  const card = document.createElement(type) as Card;
  card.setConfig({ type: `custom:${type}`, device: ROOM, ...config } as never);
  card.hass = hass;
  document.body.append(card);
  await card.updateComplete;
  return card;
};

const all = (card: Card, selector: string) => [
  ...card.shadowRoot!.querySelectorAll<HTMLElement>(selector),
];
const text = (card: Card, selector = "ha-card") =>
  all(card, selector)
    .map((item) => item.textContent!.replace(/\s+/g, " ").trim())
    .join(" | ");
const click = async (card: Card, selector: string) => {
  all(card, selector)[0].click();
  await card.updateComplete;
};

beforeEach(() => document.body.replaceChildren());

describe("control card", () => {
  it.each(["buttons", "disc"] as const)(
    "draws the %s layout",
    async (layout) => {
      const card = await mount({ layout, show_labels: true });
      expect(text(card)).toContain("Bedroom");
      expect(text(card)).toContain("Night");
      expect(text(card)).toMatch(/Automatic, since \d/);
      expect(text(card)).not.toContain("Time of day");
    },
  );

  it("puts an overlay on the room", async () => {
    const hass = makeHass();
    const card = await mount({}, hass);
    expect(text(card, ".options .label")).toBe("Auto | Sleep | Away | More");
    await click(card, '[data-option="Sleep"]');
    expect(hass.callService).toHaveBeenCalledWith(
      "select",
      "select_option",
      { option: "Sleep" },
      { entity_id: "select.pieza_e" },
    );
  });

  it("keeps the rest behind a button, and closes it after choosing", async () => {
    const hass = makeHass();
    const card = await mount({ overlays: ["Movie", "Gone", "auto"] }, hass);
    expect(text(card, ".options .label")).toBe("Movie | Auto | More");
    await click(card, ".more");
    expect(text(card, ".rest .label")).toBe("Sleep | Away | Guests");
    expect(text(card, ".pins .label")).toBe("Dawn | Day | Dusk | Night");
    await click(card, '.pins [data-option="day"]');
    expect(hass.callService).toHaveBeenCalledOnce();
    expect(all(card, ".panel")).toHaveLength(0);
  });

  it("shows on the last button the option it hides", async () => {
    const hass = makeHass({ "select.pieza_e": ["Movie"] });
    const card = await mount({}, hass);
    expect(text(card, ".more.selected .label")).toBe("Movie");
  });

  it("only shows the time of day if asked to", async () => {
    const hass = makeHass();
    const collapsed = await mount({ moment: "collapsed" }, hass);
    expect(all(collapsed, "ha-control-select")).toHaveLength(0);
    await click(collapsed, ".moment-toggle");
    const select = all(collapsed, "ha-control-select")[0];
    select.dispatchEvent(
      new CustomEvent("value-changed", { detail: { value: "day" } }),
    );
    expect(hass.callService).toHaveBeenCalledWith(
      "room_state",
      "correct_moment",
      { moment: "day" },
      { entity_id: "select.pieza_e" },
    );
    const disc = await mount({ moment: "visible", layout: "disc" }, hass);
    expect(all(disc, ".arc-button")).toHaveLength(4);
  });

  it("tells an overlay of the home from one of the room", async () => {
    const state: [string, object] = ["Sleep", { source: "home" }];
    const hass = makeHass({
      "sensor.pieza_a": state as never,
      "sensor.casa_a": state as never,
      "select.casa_e": ["Sleep"],
    });
    expect(text(await mount({}, hass))).toContain(
      "From the home. Until you take it off",
    );
    expect(text(await mount({ device: HOME }, hass))).not.toContain(
      "From the home",
    );
  });

  it("survives a room that is unavailable or gone", async () => {
    const hass = makeHass({
      "sensor.pieza_a": ["unavailable"],
      "sensor.pieza_b": ["unavailable"],
      "select.pieza_e": ["unavailable"],
    });
    const card = await mount({}, hass);
    expect(all(card, ".option:not([disabled])")).toHaveLength(0);
    const gone = await mount({ device: "other" });
    expect(all(gone, "hui-warning")).toHaveLength(1);
  });

  it("rejects options that don't exist", async () => {
    await expect(mount({ layout: "pie" as never })).rejects.toThrow("layout");
    await expect(mount({ moment: "yes" as never })).rejects.toThrow("moment");
  });

  it("puts the day at the top of the ring", () => {
    expect(ringAngles(["dawn", "day", "dusk", "night"])).toEqual([
      -180, -90, 0, 90,
    ]);
    expect(ringAngles(["day", "night"])).toEqual([-90, 90]);
  });
});

describe("history card", () => {
  const TYPE = "room-state-history-card";
  const now = Date.now() / 1000;

  /** Answers the subscriptions as Home Assistant does. */
  const withHistory = () => {
    const hass = makeHass();
    const histories: Record<string, object[]> = {
      "sensor.pieza_a": [
        { s: "night", lu: now - 7200, a: { source: "moment" } },
        { s: "Sleep", lu: now - 60, a: { source: "room" } },
      ],
      "sensor.pieza_b": [
        { s: "day", lu: now - 7200, a: {} },
        { s: "night", lu: now - 90, a: {} },
      ],
      "sensor.pieza_c": [{ s: "room_light", lu: now - 90 }],
      "sensor.pieza_d": [
        { s: "300", lu: now - 7200 },
        { s: "4", lu: now - 90 },
      ],
      "number.pieza_i": [{ s: "5", lu: now - 7200 }],
      "sensor.lux": [{ s: "40", lu: now - 7200 }],
    };
    const stop = vi.fn();
    hass.connection.subscribeMessage = vi.fn(
      (callback: (message: unknown) => void, { entity_ids }) => {
        callback({
          states: Object.fromEntries(
            (entity_ids as string[])
              .filter((id) => histories[id])
              .map((id) => [id, histories[id]]),
          ),
        });
        return Promise.resolve(stop);
      },
    ) as never;
    return { hass, stop };
  };

  it("draws the three layouts", async () => {
    const { hass } = withHistory();
    const bar = await mount({ layout: "bar" }, hass, TYPE);
    await bar.updateComplete;
    expect(all(bar, ".line.daylight")[0].getAttribute("d")).toContain("M");
    expect(all(bar, ".line.sensor")).toHaveLength(1);
    expect(text(bar, ".times")).toContain("5 lx");
    const background = await mount({ layout: "background" }, hass, TYPE);
    await background.updateComplete;
    expect(text(background, ".tag")).toMatch(/^Night \d/);
    const log = await mount({ layout: "log" }, hass, TYPE);
    await log.updateComplete;
    expect(text(log, ".entry")).toMatch(
      /Sleep Overlay .* \| Night The light fell below 5 lx/,
    );
    await click(log, "button.row");
    expect(text(log, ".detail")).toContain("Level: 5 lx");
  });

  it("shows the week and opens one of its days", async () => {
    const { hass } = withHistory();
    const card = await mount({ range: "week" }, hass, TYPE);
    await card.updateComplete;
    expect(all(card, ".week-day")).toHaveLength(7);
    await click(card, ".week-day:nth-child(6)");
    expect(all(card, ".week-day")).toHaveLength(0);
    expect(text(card, ".day")).toBe("Yesterday");
  });

  it("stops listening when it leaves the page", async () => {
    const { hass, stop } = withHistory();
    const card = await mount({}, hass, TYPE);
    await Promise.resolve();
    expect(hass.connection.subscribeMessage).toHaveBeenCalledTimes(2);
    card.remove();
    await new Promise((resolve) => setTimeout(resolve));
    expect(stop).toHaveBeenCalledTimes(2);
  });

  it("says so when there is no history", async () => {
    const hass = makeHass();
    hass.connection.subscribeMessage = vi
      .fn()
      .mockRejectedValue(new Error()) as never;
    const card = await mount({}, hass, TYPE);
    await new Promise((resolve) => setTimeout(resolve));
    await card.updateComplete;
    expect(all(card, "ha-alert")).toHaveLength(1);
  });
});

describe("catalog", () => {
  it("offers both cards for the entities of a room, and only those", () => {
    const hass = makeHass();
    const cards = window.customCards!.filter(({ type }) =>
      type.startsWith("room-state"),
    );
    expect(cards.map(({ name }) => name)).toEqual([
      "Room State: control",
      "Room State: history",
    ]);
    const suggested = cards.map((card) =>
      card.getEntitySuggestion!(hass, "sensor.pieza_a"),
    );
    expect(suggested.map((list) => (list as object[]).length)).toEqual([2, 3]);
    expect(cards[0].getEntitySuggestion!(hass, "sensor.lux")).toBeNull();
  });
});
