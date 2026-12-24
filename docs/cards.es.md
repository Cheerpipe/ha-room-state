# Tarjetas para tableros

*[Read in English](cards.md)*

La integración trae dos tarjetas, hechas con los mismos elementos que las de Home Assistant, así que siguen tu tema. No hay nada que instalar ni agregar como recurso. Si no las ves justo después de actualizar, recarga la página.

- **Room State: control** cambia el overlay y el momento del día de una habitación.
- **Room State: historial** muestra cuándo cambió de estado una habitación, y con qué luz.

Ambas sirven para una habitación o para el Hogar. Usan los nombres, íconos y colores de tus ajustes.

## Agregarlas

Edita un tablero, elige **Añadir tarjeta** y busca **Room State**. También puedes empezar por cualquier entidad de una habitación: todos los diseños aparecen entre las sugerencias. Todas las opciones de abajo están en el editor visual.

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

## Diseños

**Control**

- **Botones** (`buttons`): una tarjeta de mosaico con un botón por overlay.
- **Disco** (`disc`): el estado en un disco de su color. Con `moment`, los momentos del día forman un anillo a su alrededor.

Los overlays que no tienen botón propio quedan en **Más**, junto con los momentos que puedes dejar fijos.

**Historial**

- **Barra** (`bar`): una franja con los momentos, otra con los overlays y la curva de la luz. **7 días** compara los últimos días y muestra a qué hora suele empezar cada momento. Elige un día para abrirlo.
- **Fondo** (`background`): la curva de la luz sobre los colores de los momentos.
- **Registro** (`log`): cada cambio con su hora y su motivo. Elige uno para ver la luz alrededor de esa hora.

La luz está en escala logarítmica, más parecida a como la ve el ojo. La línea punteada es lo que midió el sensor, con las lámparas. Pasa el puntero por la curva, o usa las flechas del teclado, para leer cualquier hora del día.

Los gráficos leen el historial de Home Assistant, que guarda 10 días si no lo cambiaste.

### Fijar un momento o corregirlo

Se parecen, pero no son lo mismo:

- **Momento del día** corrige el momento cuando la luz se equivocó. Después sigue cambiando solo con la luz.
- **Fijar un momento** es un overlay: la habitación se queda ahí, haga lo que haga la luz, hasta que lo quites.

## Opciones

Ambas tarjetas:

| Opción | Valores | Por defecto |
|---|---|---|
| `layout` | Ver arriba | `buttons`, `bar` |
| `device` | ID de una habitación o del Hogar | |
| `name` | Un texto, o las partes que acepta la tarjeta de mosaico | El nombre del dispositivo |
| `color` | Un color del tema (`teal`) o de CSS: el de Auto en el control, el de la curva en el historial | `primary` |
| `appearance` | `card`, o `plain` para dejarla sin marco ni fondo | `card` |
| `show_…` | `true` o `false`, ver abajo | |
| `tap_action`, `hold_action`, `double_tap_action` | [Acciones](https://www.home-assistant.io/dashboards/actions/) sobre el estado de la habitación | Más información al tocar |

Control:

| Opción | Valores | Por defecto |
|---|---|---|
| `moment` | Control del momento del día: `hidden` (oculto), `collapsed` (plegado) o `visible` | `hidden` |
| `overlays` | Lista de los overlays con botón, en orden. `auto` es uno de ellos | Los tres primeros en los botones, todos en el disco |

Historial:

| Opción | Valores | Por defecto |
|---|---|---|
| `range` | Con qué empieza el diseño de barra: `day` (hoy) o `week` (7 días) | `day` |

### Mostrar y ocultar elementos

En el editor, márcalos o desmárcalos en **Contenido → Elementos que se muestran**. En YAML, cada uno es una opción:

| Control | buttons | disc |
|---|:-:|:-:|
| `show_icon`, `show_name`, `show_state` | sí | sí |
| `show_info`: de dónde viene el estado y hasta cuándo | sí | sí |
| `show_labels`: nombres en los botones | sí | no |
| `show_more`: botón con los demás overlays | sí | sí |
| `show_pins`: fijar un momento | sí | sí |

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
      background: hotpink;
    }
    [data-option="Sueño"] {
      --option-color: navy;
    }
```

**Variables** (ponlas en `ha-card`)

| Variable | Qué cambia |
|---|---|
| `--room-accent-color` | Lo que no tiene color propio, como Auto |
| `--room-option-background`, `--room-option-radius` | Los botones y la parte vacía de las franjas |
| `--room-disc-size`, `--room-ring-size` | Tamaño del disco, solo y con el anillo |
| `--room-daylight-color`, `--room-sensor-color` | Las líneas de los gráficos |
| `--room-area-opacity` | El relleno bajo la curva |
| `--room-zone-opacity` | Los colores detrás de la curva, en `background` |
| `--room-chart-height`, `--room-crossing-height` | El gráfico, y el detalle de un cambio en el registro |
| `--room-strip-height`, `--room-overlay-height` | Las franjas de momentos y de overlays |

Pon `--option-color` y `--option-text-color` en cualquier elemento `.colored` para cambiar ahí el color de un overlay o de un momento.

**Selectores**

| Selector | Qué es |
|---|---|
| `ha-card.buttons`, `.disc`, `.bar`, `.background`, `.log` | El diseño |
| `ha-card.plain`, `.unavailable`, `[data-state="…"]`, `[data-source="…"]` | El estado, y de dónde viene: `moment`, `room` o `home` |
| `[data-option="…"]` | Todo lo que representa un overlay o un momento. Los overlays van por su nombre; los momentos son `dawn`, `day`, `dusk` y `night` |
| `ha-tile-container`, `ha-tile-icon`, `ha-tile-info` | Encabezado de los botones |
| `.options`, `.option`, `.option.selected`, `.more`, `.panel`, `.rest`, `.pins`, `.caption` | Los botones de los overlays |
| `.moment`, `.moment-toggle`, `.moment-select` | El momento del día |
| `.name`, `.dial`, `.face`, `.ring`, `.arc`, `.arc-button`, `.info` | El disco |
| `.header`, `.name`, `.day`, `.ranges`, `.days-nav` | Encabezado del historial |
| `.strip.moments`, `.strip.overlays`, `.segment` | Las franjas |
| `.plot`, `.line.daylight`, `.line.sensor`, `.area`, `.dot`, `.grid`, `.hours`, `.legend`, `.tooltip` | La curva |
| `.times`, `.time`, `.week`, `.week-day` | Las horas y los últimos días, en `bar` |
| `.scene`, `.zone`, `.tag`, `.level`, `.stem` | `background` |
| `.entries`, `.entry`, `.entry.overlay`, `.row`, `.bubble`, `.crossing`, `.threshold` | `log` |
