# Tarjetas para tableros

*[Read in English](cards.md)*

La integración trae dos tarjetas, hechas con los mismos elementos que las de Home Assistant, así que siguen tu tema. No hay nada que instalar ni agregar como recurso. Si no las ves justo después de actualizar, recarga la página.

- **Room State: control** muestra en qué estado está una habitación, y lo cambia.
- **Room State: historial** muestra cuándo cambió de estado una habitación, y con qué luz.

Ambas sirven para una habitación o para el Hogar. Usan los nombres, íconos y colores de tus ajustes.

## Agregarlas

Edita un tablero, elige **Añadir tarjeta** y busca **Room State**. También puedes empezar por cualquier entidad de una habitación: las dos tarjetas aparecen entre las sugerencias. Todas las opciones de abajo están en el editor visual.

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

La tarjeta es un paisaje: el cielo del momento en que está la habitación, o del color de su modo. La línea es el recorrido de la luz en el día.

- **El círculo grande** es el estado de la habitación. Arrástralo a un momento, o toca el momento, para dejarla fija ahí. Nada cambia hasta que lo sueltas. Toca el círculo para ver los detalles.
- **El círculo chico** es el momento que indica la luz, cuando la habitación está en otra cosa.
- **Hogar y Auto** dicen a quién sigue la habitación: al Hogar o a su propia luz. El Hogar solo tiene Auto. Mientras hay un modo, el que queda debajo sigue iluminado: ahí vuelve la habitación.
- **Los modos** están al lado. Presiona uno para ponerlo, y otra vez para quitarlo. El botón relleno es lo que elegiste. El que tiene borde es lo que puso el Hogar.
- **Arriba a la derecha** está cuánto dura. Tócalo para cambiarlo: unos minutos u horas, hasta un momento o sin límite. El momento que lo termina lleva un anillo, y la línea llega hasta él.

Bajo el estado, la tarjeta dice quién decide cuando no es la propia habitación: heredado del Hogar, fijado por el Hogar, o Auto. Si corregiste el momento a mano, también lo dice.

Fijar un momento es un modo: la habitación se queda ahí, haga lo que haga la luz, hasta que termine o lo quites. Si la luz se equivocó de momento, usa **Corregir momento** en la página del dispositivo. Después sigue cambiando solo con la luz.

## Historial

- **Barra** (`bar`): una franja con los momentos, otra con los modos y la curva de la luz. **7 días** compara los últimos días y muestra a qué hora suele empezar cada momento. Elige un día para abrirlo.
- **Fondo** (`background`): la curva de la luz sobre los colores de los momentos.
- **Registro** (`log`): cada cambio con su hora y su motivo. Elige uno para ver la luz alrededor de esa hora.

La luz está en escala logarítmica, más parecida a como la ve el ojo. La línea punteada es lo que midió el sensor, con las lámparas. Pasa el puntero por la curva, o usa las flechas del teclado, para leer cualquier hora del día.

Los gráficos leen el historial de Home Assistant, que guarda 10 días si no lo cambiaste.

## En una popup

Las dos funcionan dentro de [More-Info Popup Card](https://github.com/Cheerpipe/ha-more-info-popup-card), solas o con otras tarjetas. Con `layout: panel`, la tarjeta va de borde a borde y ocupa todo el alto, así que en el teléfono el cielo llena la popup. La cabecera de la popup ya tiene un nombre, así que puedes ocultar el de la tarjeta:

```yaml
type: custom:more-info-popup-card
popup_id: dormitorio
name: Dormitorio
layout: panel
cards:
  - type: custom:room-state-card
    device: 0123456789abcdef0123456789abcdef
    show_name: false
```

## Opciones

Ambas tarjetas:

| Opción | Valores | Por defecto |
|---|---|---|
| `device` | ID de una habitación o del Hogar | |
| `name` | Un texto, o las partes que acepta la tarjeta de mosaico | El nombre del dispositivo |
| `color` | Un color del tema (`teal`) o de CSS: el de los modos sin color propio en el control, el de la curva en el historial | `primary` |
| `appearance` | `card`, o `plain` para dejarla sin marco ni fondo | `card` |
| `show_…` | `true` o `false`, ver abajo | |
| `tap_action`, `hold_action`, `double_tap_action` | [Acciones](https://www.home-assistant.io/dashboards/actions/) sobre el estado de la habitación | Más información al tocar |

Control:

| Opción | Valores | Por defecto |
|---|---|---|
| `overlays` | Lista de los modos que se muestran, en orden | Todos |

Historial:

| Opción | Valores | Por defecto |
|---|---|---|
| `layout` | `bar` (barra), `background` (fondo) o `log` (registro) | `bar` |
| `range` | Con qué empieza el diseño de barra: `day` (hoy) o `week` (7 días) | `day` |

### Mostrar y ocultar elementos

En el editor, márcalos o desmárcalos en **Contenido → Elementos que se muestran**. En YAML, cada uno es una opción:

| Control | |
|---|:-:|
| `show_name`, `show_state` | sí |
| `show_info`: de dónde viene el estado | sí |
| `show_until`: cuánto dura | sí |
| `show_labels`: nombres en los botones y los momentos | sí |

| Historial | bar | background | log |
|---|:-:|:-:|:-:|
| `show_name`, `show_navigation`, `show_overlays`, `show_axis` | sí | sí | sí |
| `show_moments`: la franja | sí | – | sí |
| `show_light`: la curva | sí | – | sí |
| `show_sensors`: lo que midió el sensor, con lámparas | sí | sí | – |
| `show_times`: cuándo empezó cada momento | sí | sí | – |
| `show_levels`: el nivel de luz junto a cada cambio | – | sí | – |
| `show_legend` | sí | sí | – |

## Darles estilo con UIX

Las tarjetas funcionan con [UIX](https://github.com/Lint-Free-Technology/uix). Sus estilos están en una capa de cascada de CSS, así que **tus reglas ganan sin `!important`** y con el selector más simple. El editor visual conserva las opciones de `uix` tal como están.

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

**Variables** (ponlas en `ha-card`)

| Variable | Qué cambia |
|---|---|
| `--room-accent-color` | Los modos sin color propio |
| `--room-option-radius` | Las esquinas de los botones y las franjas |
| `--ground-option` | Los botones del control |
| `--room-option-background` | La parte vacía de las franjas |
| `--scene-high`, `--scene-low`, `--scene-near`, `--scene-ink` | El cielo de arriba a abajo, el suelo, y lo escrito sobre el cielo. Ponlas en `.backdrop, .content` |
| `--room-daylight-color`, `--room-sensor-color` | Las líneas de los gráficos |
| `--room-area-opacity` | El relleno bajo la curva |
| `--room-zone-opacity` | Los colores detrás de la curva, en `background` |
| `--room-chart-height`, `--room-crossing-height` | El gráfico, y el detalle de un cambio en el registro |
| `--room-strip-height`, `--room-overlay-height` | Las franjas de momentos y de modos |

Pon `--option-color` y `--option-text-color` en cualquier elemento `.colored` para cambiar ahí el color de un modo o de un momento.

**Selectores**

| Selector | Qué es |
|---|---|
| `ha-card.horizon`, `.bar`, `.background`, `.log` | El control, y los diseños del historial |
| `ha-card.plain`, `.unavailable`, `[data-state="…"]`, `[data-source="…"]` | El estado, y de dónde viene: `moment`, `room` o `home` |
| `[data-option="…"]` | Todo lo que representa un modo o un momento. Los modos van por su nombre; los momentos son `dawn`, `day`, `dusk` y `night` |
| `.head`, `.name`, `.state`, `.origin`, `.until` | La parte de arriba del control |
| `.sky`, `.orb`, `.stop`, `.stop.real`, `.stop.end`, `.way`, `.star`, `.cloud` | El cielo: el círculo grande, los momentos y la línea |
| `.ground`, `.follow`, `.overlays`, `.option`, `.option.selected`, `.option.inherited`, `.option.under` | Los botones |
| `.header`, `.name`, `.day`, `.ranges`, `.days-nav` | Encabezado del historial |
| `.strip.moments`, `.strip.overlays`, `.segment` | Las franjas |
| `.plot`, `.line.daylight`, `.line.sensor`, `.area`, `.dot`, `.grid`, `.hours`, `.legend`, `.tooltip` | La curva |
| `.times`, `.time`, `.week`, `.week-day` | Las horas y los últimos días, en `bar` |
| `.scene`, `.zone`, `.tag`, `.level`, `.stem` | `background` |
| `.entries`, `.entry`, `.entry.overlay`, `.row`, `.bubble`, `.crossing`, `.threshold` | `log` |
