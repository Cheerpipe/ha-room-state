# Room State para Home Assistant

*[Read in English](README.md)*

> **Estado: primera versión, en prueba.** El diseño está en [docs/design.es.md](docs/design.es.md).

Room State les dice a tus automatizaciones en qué estado está cada habitación: el momento del día, según el sol y tus sensores de luz, o un modo que pongas por encima, como Sueño o Ausente.

- **Un dispositivo por habitación**, más uno para todo el Hogar.
- **Al quitar un modo vuelve el momento real**, que se sigue calculando por debajo. Las lámparas encendidas no cuentan como luz natural.
- **Se recupera solo** de reinicios y sensores caídos.
- **Solo informa el estado.** Lo que ocurre en cada estado queda en tus automatizaciones.

## Instalación

**Requiere Home Assistant 2026.12.2 o superior.** Las versiones anteriores no son compatibles porque tienen [vulnerabilidades de seguridad críticas](https://www.home-assistant.io/blog/2026/12/11/critical-security-update-in-home-assistant-2026-12-2/).

### Marketplace (recomendado)

1. En Home Assistant, ve a **Ajustes → Marketplace** y elige **Añadir desde enlace**.
2. Escribe `https://github.com/Cheerpipe/ha-room-state` y confirma. Si aún no conectaste GitHub, el Marketplace te pedirá hacerlo.
3. Abre **Room State** en la lista y pulsa **Instalar**.
4. Reinicia Home Assistant si te lo pide.

### Manual (alternativa)

Copia `custom_components/room_state` a la carpeta `custom_components` de tu configuración y reinicia.

## Configuración

1. En **Ajustes → Dispositivos y servicios → Añadir integración**, elige **Room State** y configura el Hogar.
2. Elige **Agregar habitación** para cada habitación.

## Ajustes

| Ajuste | Qué hace |
|---|---|
| **Sensores de luz exteriores** | Opcional. Los usan el Hogar y las habitaciones sin sensor. En las demás ayudan a distinguir la luz natural de las lámparas |
| **Sensores de luz** | Opcional, uno o más por habitación |
| **Lámparas que iluminan los sensores** | Se descuenta su luz, que cada habitación mide por su cuenta |
| **Usar Amanecer / Usar Ocaso** | Desactiva los momentos que no necesites |
| **Niveles de luz** | Dónde empieza cada momento, en lux. Déjalos todos vacíos para usar solo el sol |
| **Sugerirlos con el historial** | Calcula los niveles con los últimos días de los sensores y te muestra a qué hora habría empezado cada momento. Necesita al menos 3 días de historial |
| **Seguir al Hogar** | En Avanzado. En qué está la habitación mientras no elijas: en Hogar o, si lo desactivas, en Auto |

## Entidades

| Entidad | Qué dice |
|---|---|
| **Estado** | En qué está la habitación: su modo, lo que tenga el Hogar o su propio momento. **Es la que deben usar tus automatizaciones** |
| **Modo** | Lo que se eligió para la habitación: Hogar, Auto, Sueño… |
| **Momento** | `dawn` (amanecer), `day` (día), `dusk` (ocaso) o `night` (noche) |
| **Corregir momento** | Arregla el momento cuando la luz se equivocó. Está en la página del dispositivo |
| **Nivel de Amanecer, Día, Ocaso y Noche** | Los niveles de luz, para ajustarlos sin abrir la configuración |
| **Luz natural** | La luz de la habitación sin sus lámparas. El atributo `not_responding` lista los sensores sin lectura |
| **Motivo** | La regla que decidió el momento |

## Si falla un sensor de luz

El momento se sigue calculando con los demás sensores, con el exterior o solo con el sol. Home Assistant te avisa en **Ajustes → Reparaciones** cuando un sensor:

- **Ya no existe**, porque se borró, se renombró o se deshabilitó. Avisa a los 5 minutos.
- **Lleva más de 24 horas sin una lectura válida.** No cuenta el tiempo con Home Assistant apagado.

El aviso se va solo cuando el sensor vuelve o deja de usarse. Un sensor pegado en un valor no se detecta.

## Modos

Un modo se pone por encima del momento, uno a la vez. Vienen creados Sueño, Ausente, Manual y Siempre activo. Puedes cambiarlos, borrarlos o crear otros con **Agregar modo**. También puedes fijar un momento a mano.

Debajo del modo, una habitación siempre está en uno de estos dos:

- **Hogar** (`home`): sigue al Hogar. Si el Hogar tiene un modo o un momento fijo, la habitación lo muestra. Si no, muestra su propio momento.
- **Auto** (`auto`): su propio momento, tenga lo que tenga el Hogar. Así puedes dejar toda la casa en Noche y una sola habitación en Auto.

Un modo no cambia esto. Cuando termina o lo quitas, la habitación queda en Hogar o en Auto, como estaba.

Cada modo tiene ícono y color. Los colores de Amanecer, Día, Ocaso y Noche están en los ajustes del Hogar y valen para todas las habitaciones. Las [tarjetas](docs/cards.es.md) los usan. Otras pueden leerlos en el atributo `appearance` de **Modo**.

En las acciones, un modo se llama `overlay`. También en el identificador de su entidad, si instalaste Room State antes de la 0.0.8.

| Acción | Qué hace |
|---|---|
| `room_state.set_overlay` | Pone un modo, con un término opcional: `duration` o `until_moment`. También acepta `home` y `auto` |
| `room_state.clear_overlay` | Lo quita, y la habitación vuelve a Hogar o a Auto, como estaba. Con `only`, solo si es ese |
| `room_state.correct_moment` | Arregla un momento equivocado |

```yaml
actions:
  - action: room_state.set_overlay
    target:
      area_id: dormitorio
    data:
      overlay: Sueño
      until_moment: dawn
```

`until_moment` acepta `dawn` (amanecer), `day` (día), `dusk` (ocaso), `night` (noche) o `next`, el próximo, cualquiera que sea. Es el momento de esa habitación, no una hora del reloj. Si la habitación se lo salta o no lo usa, el modo termina en el que sigue. Con `duration: 0` no tiene límite. Sin ninguno, dura lo configurado en el modo.

## Tarjetas

La integración trae dos tarjetas para tus tableros, con editor visual y compatibles con UIX. No hay nada más que instalar.

- **Room State: control** muestra el estado de una habitación como un paisaje. Arrastra el sol para fijar un momento, elige un modo y cuánto dura.
- **Room State: historial** muestra cuándo cambió de estado una habitación y con qué luz, como barra, sobre un fondo de colores o como registro.

Mira [todas sus opciones](docs/cards.es.md).

## Licencia

[MIT](LICENSE)
