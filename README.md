# Room State for Home Assistant

*[Leer en español](README.es.md)*

> **Status: first version, being tried out.** The design is in [docs/design.es.md](docs/design.es.md) (Spanish).

Room State tells your automations what state each room is in: the time of day, worked out from the sun and your light sensors, or a mode you put on top, such as Sleep or Away.

- **One device per room**, plus one for the whole home.
- **Taking a mode off brings back the real time of day**, which is still worked out underneath. Lamps that are on don't count as daylight.
- **It recovers on its own** from restarts and missing sensors.
- **It only reports state.** What happens in each state stays in your automations.

## Installation

**Requires Home Assistant 2026.12.2 or newer.** Earlier versions are not supported because they have [critical security vulnerabilities](https://www.home-assistant.io/blog/2026/12/11/critical-security-update-in-home-assistant-2026-12-2/).

### Marketplace (recommended)

1. In Home Assistant, go to **Settings → Marketplace** and select **Add from link**.
2. Enter `https://github.com/Cheerpipe/ha-room-state` and select **Add**. If you haven't connected GitHub yet, the Marketplace asks you to do it.
3. Open **Room State** in the list and select **Install**.
4. Restart Home Assistant if it asks you to.

### Manual (alternative)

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
| **Follow the home** | Under Advanced. Where the room is until you choose: Home or, if turned off, Auto |

## Entities

| Entity | What it says |
|---|---|
| **State** | What the room is at: its mode, what the home is at, or its own moment. **This is the one your automations should use** |
| **Mode** | What was chosen for the room: Home, Auto, Sleep… |
| **Moment** | `dawn`, `day`, `dusk` or `night` |
| **Correct moment** | Fixes the moment when the light got it wrong. It is on the page of the device |
| **Dawn, day, dusk and night level** | The light levels, to tune them without opening the settings |
| **Daylight** | The light in the room without its lamps. The `not_responding` attribute lists the sensors without a reading |
| **Reason** | The rule that settled the moment |

## If a light sensor fails

The time of day is still worked out from the other sensors, the outdoor ones or the sun alone. Home Assistant tells you in **Settings → Repairs** when a sensor:

- **No longer exists**, because it was deleted, renamed or disabled. It tells you after 5 minutes.
- **Has gone over 24 hours without a valid reading.** The time Home Assistant is off does not count.

The notice goes away on its own when the sensor is back or no longer in use. A sensor stuck at one value is not detected.

## Modes

A mode is put on top of the moment, one at a time. Sleep, Away, Manual and Always on are there from the start. You can change them, delete them or create others with **Add mode**. You can also pin a moment by hand.

Under the mode, a room is always at one of these:

- **Home** (`home`): it follows the home. If the home has a mode or a pinned moment, the room shows it. If not, the room shows its own moment.
- **Auto** (`auto`): its own moment, whatever the home has on. So you can have the whole home at Night and one room at Auto.

A mode doesn't change this. When it ends or is taken off, the room is again at Home or at Auto, as it was.

Each mode has an icon and a color. The colors of dawn, day, dusk and night are in the settings of the home and apply to every room. The [cards](docs/cards.md) use them. Others can read them from the `appearance` attribute of **Mode**.

In the actions, a mode is called `overlay`. So is it in the ID of its entity, if you installed Room State before 0.0.8.

| Action | What it does |
|---|---|
| `room_state.set_overlay` | Puts a mode, with an optional end: `duration` or `until_moment`. Also takes `home` and `auto` |
| `room_state.clear_overlay` | Takes it off, and the room goes back to Home or Auto, as it was. With `only`, just if it is that one |
| `room_state.correct_moment` | Fixes a wrong moment |

```yaml
actions:
  - action: room_state.set_overlay
    target:
      area_id: bedroom
    data:
      overlay: Sleep
      until_moment: dawn
```

`until_moment` takes `dawn`, `day`, `dusk`, `night` or `next`, the next one whichever it is. It is the moment of that room, not of the clock. If the room skips it, or does not use it, the mode ends at the one after it. With `duration: 0`, it has no limit. Without either, it lasts what is set in the mode.

## Cards

The integration brings two dashboard cards, with a visual editor and support for UIX. There is nothing else to install.

- **Room State: control** shows what a room is at as a landscape. Drag the sun to hold a moment, choose a mode and how long it lasts.
- **Room State: history** shows when a room changed state and the light that led to it, as a bar, on a colored background or as a log.

See [all their options](docs/cards.md).

## License

[MIT](LICENSE)
