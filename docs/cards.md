# Dashboard cards

*[Leer en español](cards.es.md)*

The integration brings two cards, made with the same elements as Home Assistant's own, so they follow your theme. There is nothing to install or add as a resource. If you don't see them right after updating, reload the page.

- **Room State: control** shows what a room is at, and changes it.
- **Room State: history** shows when a room changed state, and the light that led to it.

Both work with a room or with the home. They use the names, icons and colors of your settings.

## Add them

Edit a dashboard, choose **Add card** and search for **Room State**. You can also start by choosing any entity of a room: both cards appear among the suggestions. All the options below are in the visual editor.

```yaml
type: custom:room-state-card
device: 0123456789abcdef0123456789abcdef
```

```yaml
type: custom:room-state-history-card
layout: bar
device: 0123456789abcdef0123456789abcdef
range: week
```

## Control

The card is a landscape: the sky of the moment the room is at, or of the color of its mode. The line is the way of the light through the day.

- **The big circle** is what the room is at. Drag it to a moment, or touch the moment, to hold the room there. Nothing changes until you let go. Touch the circle to see the details.
- **The small circle** is the moment the light leads to, when the room is at something else.
- **Home and Auto** say whom the room follows: the home, or its own light. The home only has Auto. While a mode is on, the one under it stays lit: the room goes back to it.
- **The modes** are next to them. Press one to put it on, and again to take it off. The filled button is what you chose. The outlined one is what the home has on.
- **Up on the right** is how long it lasts. Touch it to change it: some minutes or hours, until a moment, or no limit. The moment that ends it has a ring, and the line goes up to it.

Under the state, the card says who decides when it is not the room itself: inherited from the home, pinned by the home, or Auto. If you corrected the moment by hand, it says that too.

Holding a moment is a mode: the room stays there, whatever the light does, until it ends or you take it off. If the light got the moment wrong, use **Correct moment** on the page of the device instead. It keeps changing with the light afterwards.

## History

- **Bar** (`bar`): a strip with the moments, another with the modes, and the curve of the light. **7 days** compares the last days and shows when each moment usually starts. Choose a day to open it.
- **Background** (`background`): the curve of the light on the colors of the moments.
- **Log** (`log`): each change with its time and its reason. Choose one to see the light around it.

The light is on a logarithmic scale, closer to how eyes see it. The dotted line is what the sensor measured, with the lamps. Move the pointer over the curve, or use the arrow keys, to read any time of the day.

The charts read the history of Home Assistant, which keeps 10 days unless you changed it.

## In a popup

Both cards work inside [More-Info Popup Card](https://github.com/Cheerpipe/ha-more-info-popup-card), alone or with others. With `layout: panel`, the card goes edge to edge and takes all the height, so the sky fills the popup on a phone. The header of the popup already has a name, so you can hide the one of the card:

```yaml
type: custom:more-info-popup-card
popup_id: bedroom
name: Bedroom
layout: panel
cards:
  - type: custom:room-state-card
    device: 0123456789abcdef0123456789abcdef
    show_name: false
```

## Options

Both cards:

| Option | Values | Default |
|---|---|---|
| `device` | ID of a room, or of the home | |
| `name` | A text, or the parts that the tile card accepts | The name of the device |
| `color` | A theme color (`teal`) or a CSS color: that of the modes without one in the control, that of the curve in the history | `primary` |
| `appearance` | `card`, or `plain` for no frame or background | `card` |
| `show_…` | `true` or `false`, see below | |
| `tap_action`, `hold_action`, `double_tap_action` | [Actions](https://www.home-assistant.io/dashboards/actions/) on the state of the room | More-info on tap |

Control:

| Option | Values | Default |
|---|---|---|
| `overlays` | List with the modes to show, in order | All of them |

History:

| Option | Values | Default |
|---|---|---|
| `layout` | `bar`, `background` or `log` | `bar` |
| `range` | What the bar layout starts with: `day` or `week` | `day` |

### Show and hide elements

In the editor, check or uncheck them in **Content → Displayed elements**. In YAML, each one is an option:

| Control | |
|---|:-:|
| `show_name`, `show_state` | on |
| `show_info`: where the state comes from | on |
| `show_until`: how long it lasts | on |
| `show_labels`: names on the buttons and the moments | on |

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
      background: gold;
    }
    .stop[data-option="night"] {
      --option-color: navy;
    }
```

**Variables** (set them in `ha-card`)

| Variable | What it changes |
|---|---|
| `--room-accent-color` | Modes without a color of their own |
| `--room-option-radius` | Corners of the buttons and the strips |
| `--ground-option` | Buttons of the control |
| `--room-option-background` | The empty part of the strips |
| `--scene-high`, `--scene-low`, `--scene-near`, `--scene-ink` | The sky from top to bottom, the ground, and what is written on the sky. Set them in `.backdrop, .content` |
| `--room-daylight-color`, `--room-sensor-color` | The lines of the charts |
| `--room-area-opacity` | The fill under the curve |
| `--room-zone-opacity` | The colors behind the curve, in `background` |
| `--room-chart-height`, `--room-crossing-height` | The chart, and the detail of a change in the log |
| `--room-strip-height`, `--room-overlay-height` | The strips of moments and modes |

Set `--option-color` and `--option-text-color` on any `.colored` element to change the color of a mode or a moment there.

**Selectors**

| Selector | What it is |
|---|---|
| `ha-card.horizon`, `.bar`, `.background`, `.log` | The control, and the layouts of the history |
| `ha-card.plain`, `.unavailable`, `[data-state="…"]`, `[data-source="…"]` | The state, and where it comes from: `moment`, `room` or `home` |
| `[data-option="…"]` | Anything that stands for a mode or a moment. Modes go by their name; moments are `dawn`, `day`, `dusk` and `night` |
| `.head`, `.name`, `.state`, `.origin`, `.until` | Top of the control |
| `.sky`, `.orb`, `.stop`, `.stop.real`, `.stop.end`, `.way`, `.star`, `.cloud` | The sky: the big circle, the moments and the line |
| `.ground`, `.follow`, `.overlays`, `.option`, `.option.selected`, `.option.inherited`, `.option.under` | The buttons |
| `.header`, `.name`, `.day`, `.ranges`, `.days-nav` | Header of the history |
| `.strip.moments`, `.strip.overlays`, `.segment` | The strips |
| `.plot`, `.line.daylight`, `.line.sensor`, `.area`, `.dot`, `.grid`, `.hours`, `.legend`, `.tooltip` | The curve |
| `.times`, `.time`, `.week`, `.week-day` | The times and the last days, in `bar` |
| `.scene`, `.zone`, `.tag`, `.level`, `.stem` | `background` |
| `.entries`, `.entry`, `.entry.overlay`, `.row`, `.bubble`, `.crossing`, `.threshold` | `log` |
