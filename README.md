# Room State for Home Assistant

*[Leer en español](README.es.md)*

> **Status: first version, being tried out.** The design is in [docs/design.es.md](docs/design.es.md) (Spanish).

Room State tells your automations what state each room is in: the time of day, worked out from the sun and your light sensors, or a mode you put on top, such as Sleep or Away.

- **One device per room**, plus one for the whole home.
- **Taking a mode off brings back the real time of day**, which is still worked out underneath. Lamps that are on don't count as daylight.
- **It recovers on its own** from restarts and missing sensors.
- **It only reports state.** What happens in each state stays in your automations.

## Installation

You need Home Assistant 2026.12 or later.

### HACS (recommended)

1. In HACS, open **⋮ → Custom repositories**.
2. Add `https://github.com/Cheerpipe/ha-room-state` with the type **Integration**.
3. Install **Room State** and restart Home Assistant.

### Manual

Copy `custom_components/room_state` to the `custom_components` folder of your configuration and restart.

## Setup

1. In **Settings → Devices & services → Add integration**, choose **Room State** and set up the home.
2. Choose **Add room** for each room.

## Settings

| Setting | What it does |
|---|---|
| **Outdoor light sensors** | Optional. Used by the home and by the rooms that have no sensor. They also help to tell daylight from lamps in the others |
| **Light sensors** | Optional, one or more per room |
| **Lamps that light up the sensors** | Their light is left out, measured on its own in each room |
| **Use dawn / Use dusk** | Turn off the moments you don't need |
| **Light levels** | Where each moment starts, in lux. Leave them all empty to go by the sun alone |
| **Suggest them from the history** | Works out the levels from the last days of the sensors, and shows when each moment would have started. It takes at least 3 days of history |
| **Follow the overlay of the home** | Under Advanced. Shows the overlay of the home while the room has none |

## Entities

| Entity | What it says |
|---|---|
| **State** | The overlay of the room. If it has none, the one of the home. If there is none either, the moment. **This is the one your automations should use** |
| **Overlay** | The mode put on top, or Auto if there is none |
| **Moment** | `dawn`, `day`, `dusk` or `night` |
| **Dawn, day, dusk and night level** | The light levels, to tune them without opening the settings |
| **Daylight** | The light in the room without its lamps. The `not_responding` attribute lists the sensors without a reading |
| **Reason** | The rule that settled the moment |

## If a light sensor fails

The time of day is still worked out from the other sensors, the outdoor ones or the sun alone. Home Assistant tells you in **Settings → Repairs** when a sensor:

- **No longer exists**, because it was deleted, renamed or disabled. It tells you after 5 minutes.
- **Has gone over 24 hours without a valid reading.** The time Home Assistant is off does not count.

The notice goes away on its own when the sensor is back or no longer in use. A sensor stuck at one value is not detected.

## Overlays

An overlay is a mode that is put on top of the moment, one at a time. Sleep, Away, Manual and Always on are there from the start. You can change them, delete them or create others with **Add overlay**. You can also pin a moment by hand.

Each overlay has an icon and a color. The colors of dawn, day, dusk and night are in the settings of the home and apply to every room. The [cards](docs/cards.md) use them. Others can read them from the `appearance` attribute of **Overlay**.

| Action | What it does |
|---|---|
| `room_state.set_overlay` | Puts an overlay, with an optional end: `duration` or `until_next_moment` |
| `room_state.clear_overlay` | Takes it off. With `only`, just if it is that one |
| `room_state.correct_moment` | Fixes a wrong moment |

```yaml
actions:
  - action: room_state.set_overlay
    target:
      area_id: bedroom
    data:
      overlay: Sleep
      duration: "08:00:00"
```

## Cards

The integration brings two dashboard cards, with a visual editor and support for UIX. There is nothing else to install.

- **Room State: control** changes the overlay and the time of day, with buttons or as a disc.
- **Room State: history** shows when a room changed state and the light that led to it, as a bar, on a colored background or as a log.

See [all their options](docs/cards.md).

## License

[MIT](LICENSE)
