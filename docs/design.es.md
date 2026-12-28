# Diseño de Room State

Estado: borrador para la primera versión.

## Qué resuelve

Saber en qué estado está cada habitación (día, noche, durmiendo, sin nadie) para que las automatizaciones decidan qué hacer.

La integración **solo informa el estado**. No enciende luces, no detecta personas y no decide cuándo alguien duerme.

## Modelo

Cada habitación, y también el Hogar, tiene tres capas:

| Capa | Qué es | Quién la cambia |
|---|---|---|
| **Momento** | El momento del día según la luz real | Solo la integración |
| **Modo** | Un estado puesto por encima, uno a la vez | Personas y automatizaciones |
| **Estado** | Lo que leen las automatizaciones | Nadie, se calcula |

El **Estado** es el primero que exista de esta lista:

1. El modo de la habitación.
2. El modo del Hogar, si la habitación está en **Hogar**.
3. El momento de la habitación.

### Momentos

- **Día** y **Noche** existen siempre.
- **Amanecer** y **Ocaso** son opcionales, por habitación y en el Hogar.
- Sin Amanecer, sigue siendo Noche hasta que se cumpla Día. Sin Ocaso, sigue siendo Día hasta que se cumpla Noche.

### Modos

En el código, en las acciones y en los identificadores de las instalaciones anteriores a la 0.0.8 se llaman `overlay`.

- La lista es una sola, para el Hogar y todas las habitaciones. Cada modo tiene nombre, ícono, color y un término opcional, y se crea con "Agregar modo".
- **Hogar** y **Auto** son fijos y dicen a quién sigue la habitación. Siempre está puesto uno de los dos, también debajo de un modo. En Hogar muestra lo que tenga el Hogar y, si no tiene nada, su propio momento. En Auto muestra su propio momento, tenga lo que tenga el Hogar. El Hogar solo tiene Auto.
- Así se puede dejar toda la casa en Noche y una sola habitación en Auto. También se puede poner Auto por un rato.
- Vienen creados **Sueño**, **Ausente**, **Manual** y **Siempre activo**. Se pueden renombrar o borrar.
- También se puede fijar a mano cualquier momento activado en esa habitación. El momento real no cambia.
- Si el Hogar queda fijo en un momento que la habitación no usa, la habitación muestra Noche en vez de Amanecer y Día en vez de Ocaso.
- Poner un modo reemplaza al anterior, pero no cambia si la habitación sigue al Hogar o a su propia luz. Al quitarlo o vencer, eso es lo que queda.
- Hogar y Auto también pueden ponerse por un rato, con término. Después vuelve el que estaba.
- Un modo puede terminar a una hora o al llegar un momento de esa habitación. Si la habitación se lo salta o no lo usa, termina en el que sigue. Pedir "hasta la noche" siendo de noche es hasta la próxima.
- El modo y su vencimiento sobreviven a un reinicio.

La integración no sabe qué significa cada modo. Por ejemplo, exigir que sea de noche para poner Sueño es una condición de la automatización que lo pone.

## Cómo se calcula el momento

Se recalcula completo cada minuto y cada vez que cambia un sensor. No depende de detectar el instante en que se cruza un umbral, así que se corrige solo después de un reinicio o de un dato perdido.

### 1. Límites del sol

Usan la altura del sol en la ubicación de Home Assistant, nunca una hora fija.

| Límite | Valor inicial | Efecto |
|---|---|---|
| Sol alto | 20° | Por encima, siempre es Día |
| Noche máxima | 15° | Por encima, no puede ser Noche |
| Sol bajo | −7° | Por debajo, siempre es Noche |

Son una red de seguridad. Entre ellos decide la luz de cada habitación, así que a la misma hora una puede estar en Noche y otra en Día. Se pueden cambiar por habitación.

En días de sol bajo se reducen solos: sol alto nunca supera ¾ de la altura del mediodía, y noche máxima nunca supera la mitad. Así una habitación oscura no pasa un día entero en Noche en el invierno de latitudes altas.

Antes del mediodía solar la secuencia es Noche, Amanecer, Día. Después es Día, Ocaso, Noche.

### 2. Luz natural de la habitación

Cada sensor interior tiene un filtro que separa la luz natural del ruido. **Todo lo mide el propio filtro en cada casa.** No hay valores típicos de lámparas, sensores ni habitaciones.

**Con sensor exterior**, la luz natural es lo que cambia junto con el exterior:

- Con las lámparas apagadas se anota la relación entre adentro y afuera.
- Con una encendida, esa relación se mantiene y manda el exterior. Nunca se supera la lectura, porque una lámpara solo suma luz.
- Cada mañana y cada tarde se aprende la relación habitual, con la mediana de esa mitad del día. Sirve cuando la lámpara ya estaba encendida o cuando falla el sensor.
- Si el sensor lleva 15 minutos o más sin informar y el exterior perdió al menos la mitad de su luz, la lectura baja en la misma proporción. Hay sensores que callan hasta una hora justo al oscurecer. Nunca sube así, porque una habitación con la persiana cerrada sigue oscura.
- Tras 3 días de aprendizaje, una lectura que triplica lo que el exterior permite se toma como ruido, aunque no haya lámparas declaradas encendidas.

**Sin sensor exterior**, se mide cuánto salta la lectura al cambiar una lámpara y se resta. Si la lámpara está encendida desde la noche cerrada, toda la lectura es suya.

En los dos casos:

- Una lámpara que no mueve el sensor no cambia nada, y la lectura sigue valiendo.
- Mientras se mide un cambio de lámpara, se conserva el valor de un minuto antes. Así no importa si el sensor informa antes o después que la lámpara.
- Si no se puede separar la luz natural, decide el sol.

Si hay varios sensores, se combinan con la mediana, el máximo o el mínimo.

### 3. Umbrales

| Umbral | Existe si | Regla |
|---|---|---|
| **Día** | Siempre | En la mañana, es Día desde este valor |
| **Noche** | Siempre | En la tarde, es Noche bajo este valor |
| **Amanecer** | Amanecer está activado | En la mañana, empieza en este valor. Debe ser menor que Día |
| **Ocaso** | Ocaso está activado | En la tarde, empieza bajo este valor. Debe ser mayor que Noche |

Si el resultado es Noche pero el sol está sobre la "noche máxima", pasa a Amanecer u Ocaso. Si ese momento no está activado, pasa a Día.

#### Sugerencia con el historial

Al configurar el Hogar o una habitación, la integración puede calcular los umbrales con los últimos días de sus sensores. Los muestra antes de guardar, con la hora a la que habría empezado cada momento. Nunca los cambia sola.

1. Repite los últimos 14 días, o los que haya, minuto a minuto y con el mismo filtro de lámparas y ruido que usa en vivo.
2. Anota cuánta luz natural suele haber con el sol a dos alturas. Usa la mediana de los días, así que un par de días raros no influyen.
3. Une mañana y tarde en un solo valor. La luz más baja sirve para Amanecer y Noche, y la más alta para Día y Ocaso.

El tercer paso conserva las diferencias entre habitaciones. Una que mira al este oscurece antes que una que mira al oeste, porque ambas se comparan con su propio promedio del día y no solo con sus tardes.

| Cuánta luz se necesita | Habitación | Hogar |
|---|---|---|
| Poca | 0° y 3° | −6° y −2° |
| Normal | 2° y 6° | −4° y 0° |
| Mucha | 3,5° y 10° | −2° y 2° |

Las alturas de las habitaciones salen de valores publicados: unos 20 lux para distinguir una cara, 100 lux para que la luz natural sea útil, y una habitación que recibe cerca del 5 %, 2 % o 1 % de la luz exterior. Solo se usan las alturas. Los lux son siempre los que mide el sensor de cada habitación.

**Límites:**

- Hacen falta al menos 3 mañanas y 3 tardes con datos.
- Una lámpara sin declarar que se enciende todas las tardes se toma por luz natural y sube los umbrales.
- Una habitación oscura y otra luminosa con la misma orientación reciben horas parecidas, porque los lux de dos sensores no se pueden comparar. Para eso está la elección de poca o mucha luz.

### 4. Estabilidad

- Un cambio debe sostenerse 3 minutos.
- Dentro de la misma mitad del día no se retrocede.
- La primera vez se adopta el resultado de inmediato, sin esperar.
- Se guarda hasta dónde avanzó la mitad del día. Tras un reinicio sigue desde ahí. Si pasó más de medio día sin funcionar, parte de cero.
- Si la luz cruza un umbral con Home Assistant apagado, el cambio se adopta a los 3 minutos de volver.
- Al cambiar la configuración de una habitación, su momento se calcula de cero.
- Un momento decidido sin los sensores que debían responder es **provisorio**: cuando vuelven, sí se puede retroceder.

### 5. Si faltan datos

1. Sensores de la habitación.
2. Si no responden, el exterior con la relación habitual. La lectura exterior directa no sirve aquí, porque los umbrales están en la escala del sensor interior.
3. Solo el sol: Día sobre 0°, Noche bajo −4° y, entre medio, Amanecer u Ocaso si están activados.

Una habitación **sin sensores** usa directamente el exterior, y sus umbrales están en esa escala. Una habitación sin umbrales configurados usa solo el sol. Un sensor sin datos nunca decide.

Hay una **reparación** por sensor, que nombra dónde se usa:

- **No existe** durante 5 minutos con Home Assistant ya iniciado. La espera evita avisos mientras otra integración se recarga.
- **Sin lectura válida** durante 24 horas. Se guarda cuánto lleva, así que los reinicios no lo ponen en cero y el tiempo apagado no cuenta.

Los cortes más cortos solo se ven en `not_responding`. La reparación se quita sola cuando el sensor responde o deja de usarse.

Si un sensor se queda **congelado** en un valor alto, no hay forma de notarlo, pero el límite de sol bajo obliga a pasar a Noche. El atraso es de 30 a 45 minutos tras la puesta de sol en latitudes medias, y de hasta 70 cerca de los 53°.

## Configuración

Una entrada para el Hogar y una subentrada por habitación y por modo.

| Dónde | Básico | Avanzado |
|---|---|---|
| **Hogar** | Sensores exteriores (opcional), momentos opcionales, umbrales, colores de los momentos | Límites del sol, minutos de confirmación |
| **Habitación** | Área, sensores de luz (0 o más), luces que los afectan, momentos opcionales, umbrales | Si parte en Hogar o en Auto, forma de combinar sensores, valores propios en vez de los del Hogar |
| **Modo** | Nombre, ícono, color (opcional), minutos que dura o momento en que termina (opcional) | |

- Un sensor puede usarse en varias habitaciones. Los umbrales son de la habitación, no del sensor.
- Al elegir el área, el formulario ya trae sus luces y sensores de luz.
- En una habitación, las alturas del sol y los minutos vacíos toman los valores del Hogar.
- Los colores son para las tarjetas. Los de los momentos son uno solo para toda la casa, para poder comparar habitaciones. Cambiarlos no recalcula nada.
- Los umbrales valen cuando están todos puestos. Mientras falte uno, decide solo el sol.
- El formulario y las entidades rechazan umbrales en orden incorrecto.
- "Sugerirlos con el historial" está en la sección de umbrales de los formularios del Hogar y de las habitaciones.

## Entidades

Cada habitación es un dispositivo asociado a su área. El Hogar es otro dispositivo con las mismas entidades.

| Entidad | Tipo | Notas |
|---|---|---|
| Estado | `sensor` | Atributos: `source` (`room`, `home` o `moment`), `until` y `until_moment` |
| Momento | `sensor` | Solo lectura |
| Modo | `select` | Incluye Hogar (en las habitaciones) y Auto. Atributos para las tarjetas: `appearance`, con el ícono y color de cada opción, `returns_to`, lo que queda debajo del modo, y `usually_follows`, lo que dicen los ajustes |
| Corregir momento | `select` | Categoría configuración, en la página del dispositivo. Hace lo mismo que `correct_moment` |
| Umbrales | `number` | "Nivel de…", uno por momento activado, categoría configuración. Se aplican al instante, sin recargar |
| Luz natural | `sensor` | Diagnóstico, en lux. Atributos: `sensors` y `not_responding`, los que no tienen lectura |
| Motivo | `sensor` | Diagnóstico: qué regla decidió |

Los valores del Momento son claves fijas en inglés (`dawn`, `day`, `dusk`, `night`) con nombre traducido. Los modos usan el nombre que se les dio, también los que vienen creados. Al renombrar uno, hay que cambiarlo en las automatizaciones.

## Acciones

| Acción | Datos | Efecto |
|---|---|---|
| `room_state.set_overlay` | `overlay`, `duration` o `until_moment` | Pone un modo, fija un momento o deja la habitación en `home` o `auto`. Sin término, dura lo configurado en el modo |
| `room_state.clear_overlay` | `only` (opcional) | Lo quita. Con `only`, solo si es ese modo. Queda Hogar o Auto, lo que hubiera debajo |
| `room_state.correct_moment` | `moment` | Corrige un error hasta que la luz o el sol lleven a otro momento |

Se pueden dirigir a un área, un dispositivo o la entidad Modo.

```yaml
# Nadie en casa: Ausente en el Hogar, sin dejar Sueño en los dormitorios
- action: room_state.set_overlay
  target:
    entity_id: select.hogar_modo
  data:
    overlay: Ausente
- action: room_state.clear_overlay
  target:
    area_id: [dormitorio_1, dormitorio_2]
  data:
    only: Sueño
```

## Pruebas hechas

Con el prototipo inicial:

- **Una casa real, 645 días con datos por hora.** Todos los días llegaron a Día y a Noche. Los horarios tienen un margen de unos 20 minutos.
- **La misma casa, 10 días con datos por minuto.** Con luces encendidas, el error típico bajó de 20 a 3 lux, de 7 a 0,6 y de 8 a 0,5, según el sensor.
- **Seis ciudades con luz simulada**, desde el ecuador hasta el círculo polar, en junio y diciembre, con cielo despejado y muy nublado. De ahí salió el límite de "noche máxima".

Con el código de la etapa 1, en `custom_components/room_state/engine`:

- **Pruebas automáticas** de los criterios 1, 2, 4, 5 y 6 con días simulados, incluidos reinicios repartidos por todo el día y pérdida de sensores.
- **La misma casa, 10 días por minuto**, en cuatro habitaciones, con el filtro anterior. Cada día completó su ciclo una sola vez y sin retroceder.

Los límites del sol empezaron en 10° y 3°. Al repetir los 10 días reales sin ellos se vio que ocultaban diferencias entre habitaciones: atrasaban la Noche hasta una hora en las más oscuras. Con 20° y 15° la Noche empieza a la misma hora que sin límites. Está probado solo con datos de diciembre.

Con la etapa 2, además de las pruebas automáticas de la configuración y las entidades, se recorrieron los formularios en un Home Assistant 2026.12 de prueba, con sensores simulados y un ocaso en tiempo real.

Falta comprobar con datos reales la pérdida de sensores, varios sensores en una habitación y otra época del año.

### Elección del filtro

Se compararon 12 métodos con errores inyectados en días simulados de casas al azar: distinta latitud, fecha, nubosidad, orientación, sensor, umbrales y lámparas. Se contó cuántas veces el momento quedó equivocado más de 30 minutos en el día.

| Método | Con exterior | Sin exterior |
|---|---|---|
| Usar la lectura tal cual | 32,9 % | 32,9 % |
| Proporción aprendida (versión anterior) | 15,8 % | 33,8 % |
| Seguir el cambio de afuera, sin memoria | 21,5 % | 32,0 % |
| **Elegido: cambio de afuera, memoria y tope, o resta del salto** | **7,7 %** | **26,9 %** |

La tabla es del prototipo. El código final, en otras 400 casas, dio 8,9 % y 28,1 %. El tope rinde casi igual entre 2 y 6 veces, así que no depende de un ajuste fino.

Se descartaron por no mejorar o complicar demasiado:

- **Ruido es todo lo que cambia adentro y no afuera.** Los sensores miden a saltos, y al amanecer la lectura sube sin que el exterior se mueva.
- **Volver atrás si la evidencia es clara.** No mejora fuera del caso de las cortinas.
- **Umbral exterior de "claramente oscuro".** El tope ya lo hace sin configurarlo. Agregarlo baja los errores solo de 7,7 % a 6,5 %, incluso con un umbral perfecto.
- **Umbral exterior de "claramente claro".** Afuera claro no dice si una habitación está oscura. De eso se ocupa la "noche máxima". No se midió.

### Sugerencia de umbrales

Se probó en 160 casas al azar, con 10 días cada una y 8 situaciones: sin ruido, lámparas declaradas y sin declarar, sensores caídos o congelados y cortinas. Se contó cuántos minutos de cada media jornada el momento difiere del que darían los umbrales calculados sin ruido.

| Método | Con exterior | Sin exterior |
|---|---|---|
| Sin umbrales, solo el sol | 69 | 69 |
| Lectura tal cual | 24 | 24 |
| **Elegido: con el filtro** | **14** | **16** |

El peor caso es la lámpara sin declarar encendida todas las tardes: 35 minutos, igual que con la lectura tal cual.

## Qué puede engañar a la integración

| Situación | Con exterior | Sin exterior |
|---|---|---|
| Lámpara declarada, con cualquier brillo | Resuelto | Bien si se encendió con poca luz. Con mucha, el salto se mide mal |
| Lámpara declarada que no llega al sensor | Resuelto | Resuelto |
| Lámpara encendida que nunca se apaga | Resuelto con la relación habitual | Hasta que el sol esté bajo |
| Lámpara que avisa tarde a Home Assistant | Resuelto si tarda menos de un minuto | Igual |
| Lámpara sin declarar, televisor, luz de otra habitación | Resuelto tras 3 días, si es fuerte | **Sin defensa** hasta que el sol esté bajo |
| Luz que cambia sola, como un ambilight | Resuelto | Parcial |
| Sensor que deja de responder | Usa el exterior | Decide el sol |
| Sensor congelado en un valor alto | Parcial, con el tope | **Sin defensa** hasta que el sol esté bajo |
| Nube oscura al final de la tarde | Puede adelantar Ocaso o Noche si dura más de 3 minutos | Igual |
| Cortinas cerradas | Con sol alto sigue siendo Día. Con sol bajo cuenta la luz real | Igual |
| Cortina abierta después de que oscureció la habitación | No retrocede | Igual |
| Exterior con otra orientación | La relación se aprende por habitación, mañana y tarde. Si cambia mucho durante la tarde, se equivoca más | No aplica |
| Lámpara junto al sensor exterior | Puede atrasar el Hogar y las habitaciones sin sensor. **Sin defensa** hasta que el sol esté bajo | No aplica |
| Sensor movido de lugar | Se vuelve a aprender en unos días | No aplica |
| Reinicio | Conserva lo aprendido y lo medido | Igual |

## Criterios para la primera versión

1. Con sensor exterior, encender una lámpara declarada no cambia el momento. Sin él, tampoco si se encendió con poca luz natural.
2. Un reinicio en cualquier instante termina en el mismo momento que sin reinicio.
3. Ningún modo ni acción de uso diario cambia el momento.
4. Si un sensor queda no disponible, la habitación sigue avanzando.
5. Con cortinas cerradas y sol alto, sigue siendo Día.
6. En latitudes polares puede no haber Día o Noche, sin errores.

## Etapas

1. ~~Cálculo del momento, como código puro y con pruebas.~~ Hecho.
2. ~~Hogar, habitaciones y las entidades Momento, Luz natural, Motivo y Umbrales.~~ Hecho.
3. ~~Modos, la entidad Estado y las acciones.~~ Hecho.
4. ~~Sugerencia de umbrales a partir del historial.~~ Hecho.
5. ~~Tarjetas para ver y controlar los estados.~~ Hecho.
6. Diagnóstico, que incluye las lecturas de las últimas correcciones.

## Por decidir

- **Valores del sol sin sensores** (0° y −4°): son iniciales y solo se han probado con días simulados.

## Fuera de alcance

- Detectar ocupación, camas o personas.
- Encender, apagar o ajustar luces.
