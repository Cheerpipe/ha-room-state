# Dashboard cards

*[Leer en español](cards.es.md)*

The integration brings two cards, made with the same elements as Home Assistant's own, so they follow your theme. There is nothing to install or add as a resource. If you don't see them right after updating, reload the page.

- **Room State: control** changes the overlay and the time of day of a room.
- **Room State: history** shows when a room changed state, and the light that led to it.

Both work with a room or with the home. They use the names, icons and colors of your settings.

## Add them

Edit a dashboard, choose **Add card** and search for **Room State**. You can also start by choosing any entity of a room: every layout appears among the suggestions. All the options below are in the visual editor.

```yaml
type: custom:room-state-card
layout: disc
device: 0123456789abcdef0123456789abcdef
moment: collapsed
```

```yaml
type: custom:room-state-history-card
layout: bar
device: 0123456789abcdef0123456789abcdef
range: week
```

## Layouts

**Control**

- **Buttons** (`buttons`): a tile with a button for each overlay.
- **Disc** (`disc`): the state on a disc of its color. With `moment`, the times of day are a ring around it.

The overlays that don't have a button of their own are behind **More**, together with the moments you can hold.

**History**

- **Bar** (`bar`): a strip with the moments, another with the overlays, and the curve of the light. **7 days** compares the last days and shows when each moment usually starts. Choose a day to open it.
- **Background** (`background`): the curve of the light on the colors of the moments.
- **Log** (`log`): each change with its time and its reason. Choose one to see the light around it.

The light is on a logarithmic scale, closer to how eyes see it. The dotted line is what the sensor measured, with the lamps. Move the pointer over the curve, or use the arrow keys, to read any time of the day.

The charts read the history of Home Assistant, which keeps 10 days unless you changed it.

### Hold a moment or correct it

They look alike, but they are not:

- **Time of day** corrects the moment when the light got it wrong. It keeps changing with the light afterwards.
- **Hold a moment** is an overlay: the room stays there, whatever the light does, until you take it off.

## Options

Both cards:

| Option | Values | Default |
|---|---|---|
| `layout` | See above | `buttons`, `bar` |
| `device` | ID of a room, or of the home | |
| `name` | A text, or the parts that the tile card accepts | The name of the device |
| `color` | A theme color (`teal`) or a CSS color: that of Auto in the control, that of the curve in the history | `primary` |
| `appearance` | `card`, or `plain` for no frame or background | `card` |
| `show_…` | `true` or `false`, see below | |
| `tap_action`, `hold_action`, `double_tap_action` | [Actions](https://www.home-assistant.io/dashboards/actions/) on the state of the room | More-info on tap |

Control:

| Option | Values | Default |
|---|---|---|
| `moment` | Control of the time of day: `hidden`, `collapsed` or `visible` | `hidden` |
| `overlays` | List with the overlays that have a button, in order. `auto` is one of them | The first three in the buttons, all of them in the disc |

History:

| Option | Values | Default |
|---|---|---|
| `range` | What the bar layout starts with: `day` or `week` | `day` |

### Show and hide elements

In the editor, check or uncheck them in **Content → Displayed elements**. In YAML, each one is an option:

| Control | buttons | disc |
|---|:-:|:-:|
| `show_icon`, `show_name`, `show_state` | on | on |
| `show_info`: where the state comes from and until when | on | on |
| `show_labels`: names on the buttons | on | off |
| `show_more`: button with the other overlays | on | on |
| `show_pins`: hold a moment | on | on |

| History | bar | background | log |
|---|:-:|:-:|:-:|
| `show_name`, `show_navigation`, `show_overlays`, `show_axis` | on | on | on |
| `show_moments`: the strip | on | – | on |
| `show_light`: the curve | on | – | on |
| `show_sensors`: what the sensor measured, with lamps | on | on | – |
| `show_times`: when each moment started | on | on | – |
| `show_levels`: the light level by each change | – | on | – |
| `show_legend` | on | on | – |

## Style them with UIX

The cards support [UIX](https://github.com/Lint-Free-Technology/uix). Their own styles are in a CSS cascade layer, so **your rules win without `!important`** and with the simplest selector. The visual editor keeps the `uix` options as they are.

```yaml
type: custom:room-state-card
device: 0123456789abcdef0123456789abcdef
uix:
  style: |
    ha-card {
      --room-option-radius: 24px;
    }
    .option.selected {
      background: hotpink;
    }
    [data-option="Sleep"] {
      --option-color: navy;
    }
```

**Variables** (set them in `ha-card`)

| Variable | What it changes |
|---|---|
| `--room-accent-color` | What has no color of its own, such as Auto |
| `--room-option-background`, `--room-option-radius` | Buttons, and the empty part of the strips |
| `--room-disc-size`, `--room-ring-size` | Size of the disc, alone and with the ring |
| `--room-daylight-color`, `--room-sensor-color` | The lines of the charts |
| `--room-area-opacity` | The fill under the curve |
| `--room-zone-opacity` | The colors behind the curve, in `background` |
| `--room-chart-height`, `--room-crossing-height` | The chart, and the detail of a change in the log |
| `--room-strip-height`, `--room-overlay-height` | The strips of moments and overlays |

Set `--option-color` and `--option-text-color` on any `.colored` element to change the color of an overlay or a moment there.

**Selectors**

| Selector | What it is |
|---|---|
| `ha-card.buttons`, `.disc`, `.bar`, `.background`, `.log` | The layout |
| `ha-card.plain`, `.unavailable`, `[data-state="…"]`, `[data-source="…"]` | The state, and where it comes from: `moment`, `room` or `home` |
| `[data-option="…"]` | Anything that stands for an overlay or a moment. Overlays go by their name; moments are `dawn`, `day`, `dusk` and `night` |
| `ha-tile-container`, `ha-tile-icon`, `ha-tile-info` | Header of the buttons |
| `.options`, `.option`, `.option.selected`, `.more`, `.panel`, `.rest`, `.pins`, `.caption` | The buttons of the overlays |
| `.moment`, `.moment-toggle`, `.moment-select` | The time of day |
| `.name`, `.dial`, `.face`, `.ring`, `.arc`, `.arc-button`, `.info` | The disc |
| `.header`, `.name`, `.day`, `.ranges`, `.days-nav` | Header of the history |
| `.strip.moments`, `.strip.overlays`, `.segment` | The strips |
| `.plot`, `.line.daylight`, `.line.sensor`, `.area`, `.dot`, `.grid`, `.hours`, `.legend`, `.tooltip` | The curve |
| `.times`, `.time`, `.week`, `.week-day` | The times and the last days, in `bar` |
| `.scene`, `.zone`, `.tag`, `.level`, `.stem` | `background` |
| `.entries`, `.entry`, `.entry.overlay`, `.row`, `.bubble`, `.crossing`, `.threshold` | `log` |
