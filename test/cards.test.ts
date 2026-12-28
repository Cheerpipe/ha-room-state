import { beforeEach, describe, expect, it, vi } from "vitest";
import "../src/room-state-cards";
import type { RoomStateCard } from "../src/control/card";
import { upgradeConfig, type ControlConfig } from "../src/control/config";
import { around, progress, stretchesTo, wayOf } from "../src/control/scene";
import type { RoomStateHistoryCard } from "../src/history/card";
import type { HistoryConfig } from "../src/history/config";
import type { HomeAssistant } from "../src/ha/types";
import { makeHass, ROOM, type Changes } from "./hass";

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

/** The circle, in a card that is 400 pixels wide. */
const grab = (card: Card): HTMLElement => {
  const orb = all(card, ".orb")[0];
  orb.setPointerCapture = vi.fn();
  orb.parentElement!.getBoundingClientRect = () => new DOMRect(0, 0, 400, 168);
  return orb;
};

/** A finger that takes the circle along the card. */
const drag = async (
  card: Card,
  to: number,
  end: "pointerup" | "pointercancel" = "pointerup",
  from = 340,
) => {
  const orb = grab(card);
  const send = (type: string, clientX: number) =>
    orb.dispatchEvent(new PointerEvent(type, { clientX, pointerId: 1 }));
  send("pointerdown", from);
  send("pointermove", (from + to) / 2);
  send("pointermove", to);
  await card.updateComplete;
  const during = text(card, ".state");
  send(end, to);
  await card.updateComplete;
  return during;
};

const calls = (hass: HomeAssistant) => vi.mocked(hass.callService).mock.calls;

describe("control card", () => {
  it("shows the state, whom it comes from and all that it can be", async () => {
    const card = await mount({});
    expect(text(card, ".name")).toBe("Bedroom");
    expect(text(card, ".state")).toBe("Night");
    expect(text(card, ".follow .label")).toBe("Home | Auto");
    expect(text(card, ".overlays .label")).toBe(
      "Sleep | Away | Guests | Movie",
    );
    expect(text(card, ".stop .label")).toBe("Dawn | Day | Dusk | Night");
    expect(all(card, ".until")).toHaveLength(0);
  });

  it.each([
    [{}, "Auto inherited from the home"],
    [
      { "sensor.pieza_b": ["night", { corrected: true }] },
      "Inherited Auto, corrected by hand",
    ],
    [
      { "sensor.pieza_a": ["Sleep", { source: "home" }] },
      "Inherited from the home",
    ],
    [{ "sensor.pieza_a": ["day", { source: "home" }] }, "Pinned by the home"],
    [{ "select.pieza_e": ["auto"] }, "Auto"],
    [
      {
        "select.pieza_e": ["auto"],
        "sensor.pieza_b": ["night", { corrected: true }],
      },
      "Auto, corrected by hand",
    ],
    [
      {
        "select.pieza_e": ["Sleep"],
        "sensor.pieza_a": ["Sleep", { source: "room" }],
      },
      "",
    ],
  ] as [Changes, string][])("says who decides (%#)", async (changes, says) => {
    expect(text(await mount({}, makeHass(changes)), ".origin")).toBe(says);
  });

  it("puts an overlay or a moment on the room, once", async () => {
    const hass = makeHass({
      "select.pieza_e": ["Sleep"],
      "sensor.pieza_a": ["Sleep", { source: "room" }],
    });
    const card = await mount({}, hass);
    for (const option of ["Away", "day", "home", "auto"]) {
      await click(card, `[data-option="${option}"]`);
      expect(hass.callService).toHaveBeenLastCalledWith(
        "select",
        "select_option",
        { option },
        { entity_id: "select.pieza_e" },
      );
    }
  });

  it("takes a mode off when it is pressed again", async () => {
    const hass = makeHass({
      "select.pieza_e": ["Sleep", { returns_to: "auto" }],
      "sensor.pieza_a": ["Sleep", { source: "room" }],
    });
    const card = await mount({}, hass);
    expect(text(card, ".selected .label")).toBe("Sleep");
    expect(text(card, ".under .label")).toBe("Auto");
    await click(card, '[data-option="Sleep"]');
    expect(calls(hass)).toEqual([
      ["room_state", "clear_overlay", {}, { entity_id: "select.pieza_e" }],
    ]);
  });

  it("offers an end for the Auto that is not the usual", async () => {
    const auto = { returns_to: "auto", usually_follows: "home" };
    const card = await mount(
      {},
      makeHass({ "select.pieza_e": ["auto", auto] }),
    );
    expect(all(card, ".until-menu")).toHaveLength(1);
    expect(all(card, ".under")).toHaveLength(0);
    const usual = await mount(
      {},
      makeHass({
        "select.pieza_e": ["auto", { ...auto, usually_follows: "auto" }],
      }),
    );
    expect(all(usual, ".until-menu")).toHaveLength(0);
  });

  it("tells what was chosen from what the home has on", async () => {
    const card = await mount(
      {},
      makeHass({ "sensor.pieza_a": ["Sleep", { source: "home" }] }),
    );
    expect(text(card, ".selected .label")).toBe("Home");
    expect(text(card, ".inherited .label")).toBe("Sleep");
  });

  it("shows the overlays that were asked for, in order", async () => {
    const card = await mount({ overlays: ["Movie", "Gone", "Sleep"] });
    expect(text(card, ".overlays .label")).toBe("Movie | Sleep");
    const old = await mount({ overlays: ["auto"] });
    expect(all(old, ".overlays .option")).toHaveLength(4);
  });

  it("holds the moment where the circle is dropped", async () => {
    const hass = makeHass();
    const card = await mount({}, hass);
    expect(await drag(card, 160)).toBe("Day");
    expect(calls(hass)).toEqual([
      [
        "select",
        "select_option",
        { option: "day" },
        { entity_id: "select.pieza_e" },
      ],
    ]);
  });

  it("changes nothing if the drag is interrupted or goes nowhere", async () => {
    const hass = makeHass();
    const card = await mount({}, hass);
    expect(await drag(card, 160, "pointercancel")).toBe("Day");
    expect(text(card, ".state")).toBe("Night");
    await drag(card, 330);
    expect(calls(hass)).toEqual([]);
  });

  it("follows one finger, and ignores the others", async () => {
    const hass = makeHass();
    const card = await mount({}, hass);
    const opened = vi.fn();
    card.addEventListener("hass-action", opened);
    const orb = grab(card);
    const send = (type: string, clientX: number, pointerId: number) =>
      orb.dispatchEvent(new PointerEvent(type, { clientX, pointerId }));
    send("pointerdown", 340, 1);
    send("pointermove", 160, 1);
    send("pointerdown", 160, 2);
    send("pointermove", 60, 2);
    send("pointerup", 60, 2);
    send("pointerup", 160, 1);
    expect(calls(hass).map(([, , data]) => data)).toEqual([{ option: "day" }]);
    expect(opened).not.toHaveBeenCalled();
  });

  it("drops the circle on the room as it is by then", async () => {
    const at = (moment: string) =>
      makeHass({
        "select.pieza_e": [moment],
        "sensor.pieza_a": [moment, { source: "room" }],
      });
    const card = await mount({}, at("day"));
    const orb = grab(card);
    const send = (type: string, clientX: number) =>
      orb.dispatchEvent(new PointerEvent(type, { clientX, pointerId: 1 }));
    send("pointerdown", 160);
    send("pointermove", 240);
    // Somebody else takes it to the night, and the finger comes back.
    const later = at("night");
    card.hass = later;
    await card.updateComplete;
    send("pointermove", 160);
    send("pointerup", 160);
    expect(calls(later).map(([, , data]) => data)).toEqual([{ option: "day" }]);
  });

  it("lets the popup close if it is taken out during a drag", async () => {
    const card = await mount({});
    const popup = document.createElement("div");
    document.body.append(popup);
    popup.append(card);
    await card.updateComplete;
    const stopped = vi.fn();
    popup.addEventListener("slider-interaction-stop", stopped);
    const orb = grab(card);
    const send = (type: string, clientX: number) =>
      orb.dispatchEvent(
        new PointerEvent(type, {
          clientX,
          pointerId: 1,
          bubbles: true,
          composed: true,
        }),
      );
    send("pointerdown", 340);
    send("pointermove", 160);
    card.remove();
    expect(stopped).toHaveBeenCalledOnce();
    // Back in the page, the mouse only passes over it.
    popup.append(card);
    send("pointermove", 60);
    await card.updateComplete;
    expect(all(card, ".dragging")).toHaveLength(0);
  });

  it("opens the details when the circle is only touched", async () => {
    const card = await mount({});
    const opened = vi.fn();
    card.addEventListener("hass-action", opened);
    await drag(card, 342);
    expect(opened).toHaveBeenCalledOnce();
  });

  it("keeps the popup that contains it still", async () => {
    const card = await mount({});
    const seen: string[] = [];
    for (const type of [
      "slider-interaction-start",
      "slider-interaction-stop",
      "touchstart",
    ]) {
      document.body.addEventListener(type, () => seen.push(type), {
        once: true,
      });
    }
    all(card, ".orb")[0].dispatchEvent(
      new Event("touchstart", { bubbles: true, composed: true }),
    );
    await drag(card, 160);
    expect(seen).toEqual([
      "slider-interaction-start",
      "slider-interaction-stop",
    ]);
  });

  it("keeps the icon of a moment in its place when the circle leaves it", async () => {
    const at = (gone: number) => {
      const next = (hours: number) =>
        new Date(Date.now() + hours * 3600_000).toISOString();
      return makeHass({
        "sensor.pieza_a": ["day", { source: "moment" }],
        "sensor.pieza_b": ["day"],
        "sun.sun": [
          "above_horizon",
          {
            next_dawn: next(23 - gone),
            next_rising: next(24 - gone),
            next_setting: next(12 - gone),
            next_dusk: next(13 - gone),
          },
        ],
      });
    };
    const place = wayOf(360).places.day;
    // Just out of its place: the name would be under the circle.
    const card = await mount({}, at(1));
    expect(all(card, ".mark.base")).toHaveLength(1);
    expect(parseFloat(all(card, ".mark.base")[0].style.left)).toBeCloseTo(
      place,
    );
    // Far enough, in a wide card, it is a moment as any other.
    (card as unknown as { _width: number })._width = 580;
    card.hass = at(11);
    await card.updateComplete;
    expect(all(card, ".mark.base, .stop.covered, .stop.real")).toHaveLength(0);
    const [day] = all(card, '.stop[data-option="day"]');
    expect(parseFloat(day.style.left)).toBeCloseTo(place);
  });

  it("changes when an overlay ends", async () => {
    const hass = makeHass({
      "select.pieza_e": ["Sleep"],
      "sensor.pieza_a": ["Sleep", { source: "room", until_moment: "dawn" }],
    });
    const card = await mount({}, hass);
    expect(all(card, "button.until")[0].title).toBe("Until dawn");
    expect(all(card, ".stop.end")[0].dataset.option).toBe("dawn");
    expect(text(card, "ha-dropdown-item")).toBe(
      "No limit | 15 minutes | 30 minutes | 1 hour | 2 hours | 4 hours | Until dawn | Until day | Until dusk",
    );
    const choose = (value: string) =>
      all(card, "ha-dropdown")[0].dispatchEvent(
        new CustomEvent("wa-select", { detail: { item: { value } } }),
      );
    choose("dawn");
    expect(hass.callService).not.toHaveBeenCalled();
    ["none", "15", "120", "dusk"].forEach(choose);
    expect(calls(hass).map(([, , data]) => data)).toEqual([
      { overlay: "Sleep", duration: { minutes: 0 } },
      { overlay: "Sleep", duration: { minutes: 15 } },
      { overlay: "Sleep", duration: { minutes: 120 } },
      { overlay: "Sleep", until_moment: "dusk" },
    ]);
  });

  it("shows the end of what the home has on, without a menu", async () => {
    const card = await mount(
      {},
      makeHass({
        "sensor.pieza_a": ["Away", { source: "home", until_moment: "dawn" }],
      }),
    );
    expect(all(card, ".until.fixed")[0].title).toBe("Until dawn");
    expect(all(card, "ha-dropdown")).toHaveLength(0);
  });

  it("survives a room that is unavailable or gone", async () => {
    const hass = makeHass({
      "sensor.pieza_a": ["unavailable"],
      "sensor.pieza_b": ["unavailable"],
      "select.pieza_e": ["unavailable"],
    });
    const card = await mount({}, hass);
    expect(all(card, ".option:not([disabled]), .stop:not([disabled])")).toEqual(
      [],
    );
    await drag(card, 160);
    expect(calls(hass)).toEqual([]);
    const gone = await mount({ device: "other" });
    expect(all(gone, "hui-warning")).toHaveLength(1);
  });

  it("takes the options of version 0.0.4, and rejects unknown ones", async () => {
    const old = { layout: "disc", moment: "visible", show_labels: false };
    expect(upgradeConfig({ type: "x", ...old, device: ROOM })).toEqual({
      type: "x",
      device: ROOM,
    });
    const card = await mount(old as never);
    expect(text(card, ".state")).toBe("Night");
    await expect(mount({ layout: "pie" as never })).rejects.toThrow("layout");
    await expect(mount({ overlays: "Sleep" as never })).rejects.toThrow(
      "overlays",
    );
  });

  it("grows with a popup, unless it has a number of rows", async () => {
    const card = await mount({});
    const grows = async (layout?: string, rows?: number | string) => {
      card.setConfig({
        type: "custom:room-state-card",
        device: ROOM,
        grid_options: { rows },
      } as never);
      card.layout = layout;
      await card.updateComplete;
      return card.hasAttribute("auto-height");
    };
    expect(await grows()).toBe(false);
    expect(await grows("grid")).toBe(true);
    expect(await grows("grid", "auto")).toBe(true);
    expect(await grows("grid", 8)).toBe(false);
  });
});

describe("way of the sun", () => {
  const MOMENTS = ["dawn", "day", "dusk", "night"];
  const at = (time: string) => Date.parse(`2026-12-27T${time}Z`);
  const sun = {
    next_dawn: "2026-12-28T06:00:00Z",
    next_rising: "2026-12-28T07:00:00Z",
    next_setting: "2026-12-27T19:00:00Z",
    next_dusk: "2026-12-27T20:00:00Z",
  };

  it("is highest by day and lowest at night", () => {
    const { places, level } = wayOf(400);
    const levels = MOMENTS.map((id) => Math.round(level(places[id])));
    expect(levels).toEqual([38, 16, 38, 60]);
  });

  it("goes around the moments, and on to the next day", () => {
    expect(around([0, 100], [15, 50], 5)).toEqual([
      [0, 10],
      [20, 45],
      [55, 100],
    ]);
    expect(stretchesTo(62, 85)).toEqual([[62, 85]]);
    expect(stretchesTo(85, 15)).toEqual([
      [85, 100],
      [0, 15],
    ]);
  });

  it("tells how much of a moment has gone", () => {
    const gone = (moment: string, time: string, of = sun as object) =>
      progress(MOMENTS, moment, of as Record<string, unknown>, at(time));
    expect(gone("day", "13:00:00")).toBe(0.5);
    // The light of the room went down before the sun did.
    expect(gone("dusk", "18:00:00")).toBe(0);
    // Or it is still up after sunset.
    const later = { ...sun, next_setting: "2026-12-28T19:00:00Z" };
    expect(gone("day", "19:10:00", later)).toBe(1);
    expect(gone("day", "19:50:00", later)).toBe(1);
    expect(gone("day", "13:00:00", {})).toBe(0);
    // With two moments: the day came early, or is late to end.
    const two = (time: string, next_rising: string, next_dusk: string) =>
      progress(["day", "night"], "day", { next_rising, next_dusk }, at(time));
    expect(two("06:50:00", "2026-12-27T07:00Z", "2026-12-27T20:00Z")).toBe(0);
    expect(two("21:00:00", "2026-12-28T07:00Z", "2026-12-28T20:00Z")).toBe(1);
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
      /Sleep Mode .* \| Night The light fell below 5 lx/,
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
    expect(suggested[0]).toEqual({
      label: "Room State: control",
      config: { type: "custom:room-state-card", device: ROOM },
    });
    expect(suggested[1]).toHaveLength(3);
    expect(cards[0].getEntitySuggestion!(hass, "sensor.lux")).toBeNull();
  });
});
