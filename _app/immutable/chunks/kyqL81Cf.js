var e=`# FilMaNH Station – Manual

La FilMaNH Station está junto a tus impresoras: una pantalla táctil, si quieres con báscula, impresora de etiquetas y
lector NFC. Trabaja sola o junto con FilMaNH en el ordenador. La imagen, la carcasa y la lista de piezas están en
[FilMaNH-Station](https://github.com/NikolausH76/FilMaNH-Station).

1. [Modos de uso](#1-modos-de-uso)
2. [Inicio](#2-inicio)
3. [Pesar y bobinas](#3-pesar-y-bobinas)
4. [Impresoras](#4-impresoras)
5. [Historial, modelos y estadísticas](#5-historial-modelos-y-estadísticas)
6. [Proyectos y ventas](#6-proyectos-y-ventas)
7. [Ajustes](#7-ajustes)
8. [Memoria USB](#8-memoria-usb)
9. [Solo en el ordenador](#9-solo-en-el-ordenador)

---

## 1. Modos de uso

Durante la configuración decides quién lleva el inventario:

- **Esta estación:** se conecta ella misma a las impresoras y descuenta cada impresión. No necesitas un ordenador; el
  tuyo puede estar apagado.
- **Ordenador:** FilMaNH en el ordenador lleva el inventario, la estación lo muestra y lo edita. Para ello, activa en
  el ordenador **Permitir estación** en Ajustes › Estación, elige el ordenador en la estación y confirma el código.

Más tarde puedes cambiarlo en los **Ajustes**, en **Ordenadores y móviles** › **Dispositivo principal**. Si el
inventario lo lleva la estación, puedes seguir usando FilMaNH en el ordenador como siempre, ver [La estación como
dispositivo principal](README.md#la-estación-como-dispositivo-principal).

### Sin pantalla

La estación también funciona sin pantalla. Entonces lleva ella el inventario y la manejas con FilMaNH en el ordenador
(a partir de la versión 2.1.5).

1. Graba la imagen en la tarjeta SD, conecta el cable de red y la corriente y espera unos minutos.
2. En FilMaNH, en Ajustes › Estación, haz clic en **Buscar estación**. Allí aparece como **nueva, sin pantalla**. Si
   no aparece, introduce su **Dirección IP**, que está en el router.
3. Haz clic en **Configurar** y luego en **Transferir**.
4. Si quieres usar Wi-Fi, elígelo allí con **Elegir Wi-Fi …** y después desconecta el cable.

Una estación nueva solo acepta el primer ordenador, así que configúrala nada más conectarla.

**¿Has perdido el ordenador?** Crea en la tarjeta SD, en la unidad \`bootfs\`, un archivo vacío \`filmanh-neu-koppeln\` e
inicia la estación. Entonces acepta una vez un ordenador nuevo. Sus datos se conservan.

La báscula, la impresora de etiquetas y el lector NFC de la estación necesitan una pantalla. Si más tarde conectas
una, la interfaz se inicia sola.

## 2. Inicio

Desde aquí llegas a todas partes: **Impresoras**, **Plan de impresión**, **Bobinas**, **Pesar**, **Nueva bobina**,
**Etiqueta**, **Historial**, **Modelos**, **Proyectos**, **Estadísticas**, **Ventas** y **Ayuda**. **Ventas** aparece
en cuanto está configurado en el ordenador.

**… pendientes** reúne lo que te espera: impresiones sin bobina, diferencias en el AMS, mantenimiento pendiente o
filamento que conviene secar.

Arriba ves la báscula y la impresora de etiquetas, si están conectadas. El punto muestra el ordenador vinculado: verde
si está conectado, rojo si no. A la derecha del todo está el botón de apagado. **Apaga siempre la estación ahí
primero**, antes de desenchufarla.

**Personalizar la pantalla de inicio:** mantén pulsado un mosaico. Entonces puedes mover los mosaicos, ocultarlos con
el signo menos y recuperarlos abajo. En lugar del rótulo puede aparecer arriba tu propio logotipo, ver
[Ajustes](#7-ajustes).

**Pantalla de reposo:** tras tres minutos sin tocarla, la estación muestra el reloj, el tiempo y las impresiones en
curso. El modelo crece al ritmo de la impresión. El paisaje de detrás cambia con el tiempo que hace fuera, la hora del
día y la época del año. Por la noche se enciende la luz en la casa y a las 23:30 se apaga. Los días de fiesta pasa
algo fuera, según tu país: fuegos artificiales en Nochevieja, el conejo en Pascua, calabazas en Halloween y bastante
más. Debajo de la fecha ves cuántos metros de filamento te faltan para llegar al HQ 49504. Cuenta todo lo que has
impreso hasta ahora. Muchos días se alterna con lo que se celebra en algún lugar del mundo. Abajo a la derecha están
la carga y la temperatura de la Raspberry Pi y el espacio libre en la tarjeta y en la memoria USB.

Si no se imprime nada, la pantalla se apaga después de una hora. Un toque la despierta. La estación lo registra todo
mientras tanto.

## 3. Pesar y bobinas

- **Pesar:** coloca la bobina, escanéala o búscala con **Elegir bobina** y pulsa **Aplicar**. La estación resta por sí
  sola el peso de la bobina vacía. Sin báscula, toca el peso e introdúcelo.
- **Nueva bobina:** desde el catálogo, con código de barras o con un enlace de tienda. Con **Empezada**, el peso viene
  de la báscula o de lo que escribas. Si falta el color en el catálogo, toca **Otro color**.
- **Etiqueta:** imprime la etiqueta de una bobina; con **Restante**, también lo que queda en ese momento.
- **Bobinas:** todo tu inventario con búsqueda y filtros. En una bobina puedes editarla, marcarla como secada,
  archivarla o eliminarla. Con **Seleccionar** cambias varias a la vez: ubicación, etiquetas, secado, archivo, tienda y
  precio.

### Lector NFC

Con un lector NFC, la estación reconoce una bobina en cuanto la acercas. Necesitas el módulo PN532 (V3) y cuatro
cables:

1. En el módulo, pon el interruptor 1 en ON y el 2 en OFF (I²C).
2. Apaga la estación y desenchúfala.
3. Conecta los cables a los pines de la Raspberry Pi:

   | PN532 | Raspberry Pi |
   |---|---|
   | VCC | Pin 1 (3,3 V, no 5 V) |
   | SDA | Pin 3 |
   | SCL | Pin 5 |
   | GND | Pin 9 |

4. Enciéndela y, en los **Ajustes**, en **Sistema**, pon el **Lector NFC** en **Activado**. Debajo aparece entonces
   **conectada**.

La Raspberry Pi Touch Display 2 cabe al lado: su cable de alimentación va en la fila exterior, rojo en el pin 2 y
negro en el pin 6. Si alguna vez pone **El lector NFC se ha bloqueado**, apaga la estación y desenchúfala un momento.
Si no ayuda, revisa los cables.

**Así lo usas:**

- **Leer:** acerca la etiqueta y se abre la bobina. Al pesar y al imprimir una etiqueta, queda elegida al momento.
- **Escribir:** en la bobina, toca **NFC** y acerca la etiqueta hasta que aparezca **Etiqueta escrita**. Tiene que ser
  una NTAG215 o mayor. Después puedes escribir una segunda para el otro lado. **Crear y escribir NFC** hace las dos
  cosas de una vez.
- **Etiqueta desconocida:** en **¿Qué bobina es?**, toca la bobina correcta.
- **Las bobinas originales de Bambu Lab y Snapmaker** ya tienen un chip. Toca **Nueva bobina** y **NFC** y acércala,
  primero un lado y luego el otro. La marca, el material, el color y el peso neto vienen del chip.
- **Quitar una etiqueta:** en la bobina, toca el lápiz y después dos veces el identificador de la etiqueta.

Una Snapmaker U1 con firmware Extended también reconoce las bobinas Bambu: si la estación conoce los dos lados, llegan
solas al cabezal correcto. El AMS de Bambu Lab, en cambio, solo reconoce sus propios chips, no las etiquetas.

Prusament y otras bobinas con OpenPrintTag llevan otro tipo de chip que este módulo no puede leer. Para ellas, usa el
móvil.

Si el inventario lo lleva el ordenador, para NFC necesita FilMaNH 2.1.1 o posterior.

## 4. Impresoras

La impresora elegida aparece en grande a la izquierda, con la impresión en curso, el tiempo restante y las bobinas del
AMS. A la derecha cambias a las demás. **Mostrar todas las impresoras** muestra todas las imágenes en directo juntas.
También las de tus propias cámaras.

- **Imagen en directo:** lo que ve la cámara. En algunas marcas, la estación la enciende para eso y después la vuelve
  a apagar.
- **Temperatura:** durante la impresión ves boquilla, cama y cámara. Tócalas para ver las curvas.
- **¿Ha salido bien?** La estación lo pregunta después de una impresión terminada. **Desperdicio** la cuenta como
  fallida, sin respuesta cuenta como buena.
- **Detalles:** ranuras, luz interior, almacenamiento, mantenimiento y los ajustes de la impresora.
- **¿Sin conexión?** En **Detalles** ves la causa y qué hacer. Un código de acceso nuevo lo introduces ahí mismo.
- **Comprobar archivo de impresión:** ¿alcanza el filamento y cuánto cuesta la impresión? El archivo viene del
  ordenador o de la memoria USB.

**Con los dedos:** dos dedos amplían cualquier página, también la imagen en directo; después, un dedo la desplaza.
Tocar dos veces acerca y vuelve a alejar. En la vista 3D, un dedo gira el modelo y dos lo amplían y lo desplazan.

El consumo se descuenta solo después de cada impresión. Si la estación no encuentra ninguna bobina que encaje, la
impresión te espera en el historial, en **Pendientes**.

Qué impresoras funcionan y qué hay que ajustar en ellas está en el manual del ordenador, en [Snapmaker
U1](README.md#snapmaker-u1) y [Otras impresoras](README.md#otras-impresoras-experimental).

### Plan de impresión

**Plan de impresión** muestra qué toca a continuación en cada impresora y si el filamento ya está cargado. **Todas**
muestra el plan completo.

**Planificar impresión** empieza con el archivo de impresión; después eliges **Cantidad**, **Listo antes de** y
**Pedido**. **Anotar** guarda de momento una impresión solo con su nombre. Toca una impresión para pasarla a otra
impresora, marcarla como impresa o cambiarla. Cómo reparte FilMaNH está en [Plan de
impresión](README.md#8-plan-de-impresión).

## 5. Historial, modelos y estadísticas

- **Historial:** **Pendientes** muestra lo que aún no se ha descontado; **Todas**, el resto con búsqueda y filtros.
  **CSV** se guarda en la memoria USB.
- **Modelos:** tu [catálogo de modelos](README.md#11-modelos) con tiempo de impresión, peso y costos. Puedes marcar
  modelos y ponerlos en el plan de impresión con **Planificar**. Si un modelo tiene errores, lo indica, p. ej. **3
  agujeros**. Añadir, ordenar y reparar se hace en el ordenador.
- **Estadísticas:** costos por mes, en qué se va el dinero, colores, impresiones fallidas y más. Toca un mes para
  verlo día a día.

## 6. Proyectos y ventas

Los **Proyectos** puedes crearlos aquí, ponerles mano de obra, unidades y margen, y finalizarlos.

**Ventas** muestra lo que está en marcha:

- **Pedidos** por fecha de entrega, con la producción, el estado de la entrega y lo que hay en el almacén
- **Facturas** con importes pendientes y vencidos. **Registrar pago** funciona aquí, el PDF va a la memoria USB.
- **Presupuestos**, **Clientes** con sus **Seguimientos** y **Facturación**
- **Artículos** con existencias y ubicación

Si el pedido tiene **Acabado**, **Marcar** abre los pasos en grande: **Todas** marca todo, **+** y **−** cuentan
unidad por unidad. Los pasos se fijan en el ordenador.

### Artículos

Toca Ventas › **Artículos** o escanea la etiqueta de la estantería. Con **Añadir al almacén** y **Retirar** cambias
las existencias, con **Contar** las fijas en la cantidad contada. **Deshacer** en el **Historial** anula un
movimiento. **Ubicación en almacén** y **Stock mínimo** se cambian con un toque, **Etiqueta** imprime una.

Cuando queda poco, el artículo aparece en **Reimprimir**. **Planificar** pone la impresión en el plan de impresión.
Los artículos nuevos los creas en el ordenador, y allí los vinculas también con su archivo de impresión, ver
[Existencias y ubicación](README.md#existencias-y-ubicación).

## 7. Ajustes

A la izquierda están las secciones, a la derecha ajustas:

- **Impresoras:** añadirlas y configurarlas, además de tus cámaras de red.
- **Notificaciones:** para cada caso, si avisan el ordenador y el móvil, y **Aunque la app del móvil esté cerrada** por
  ntfy. Más en [Notificaciones](README.md#notificaciones).
- **Pantalla y tiempo:** pantalla de inicio, logotipo propio, claro u oscuro, **Colores** vivos o neutros, **Aspecto
  de la bobina** original o transparente, brillo (Touch Display 2) y **Girar la pantalla 180°**. Para la pantalla de
  reposo: tu lugar para el tiempo (datos de Open-Meteo.com), la animación y cuándo **Apagar pantalla**, si quieres
  **También al imprimir**.
- **Sonidos:** para «terminada» y «error», también propios desde la memoria USB.
- **Costos** y **Seguimiento:** valen en el dispositivo principal. En **Seguimiento** están también las **Horas de
  descanso** y el **Tiempo para el cambio** del plan de impresión.
- **Impresora de etiquetas:** una Brother QL por USB u otra, por ejemplo Dymo LabelWriter, Zebra o una impresora en
  red. Con hojas, **Empezar en la etiqueta** fija dónde se empieza.
- **Ordenadores y móviles:** **Dispositivo principal**, dispositivos vinculados y **Vincular móvil**. En **Archivos de
  impresión del ordenador** vinculas un ordenador que envía a la estación los archivos de Bambu Studio y OrcaSlicer. Si
  FilMaNH ya está conectado allí con ella, lo hace por sí solo.
- **Datos:** **Copias de seguridad**, **Exportar e importar**, **Spoolman** y el **Catálogo** de filamentos.
- **Sistema:** Wi-Fi, país y hora, idioma, **Lector NFC**, actualizaciones, **Reiniciar** y **Apagar**.

El logotipo propio (PNG, JPG, WebP o SVG) llega **Desde memoria USB** o desde FilMaNH en el ordenador, en Ajustes ›
Estación. Desde el ordenador solo funciona si la estación es el dispositivo principal.

## 8. Memoria USB

Todo lo que la estación escribe en una memoria va a la carpeta \`FilMaNH-Station\`: copias de seguridad, exportación,
bobinas e historial (CSV), documentos (PDF) y el diagnóstico para informar de un problema.

De la memoria puede leer archivos de impresión para comprobarlos, listas de bobinas (CSV), sonidos propios, tu logotipo
y, como dispositivo principal, una exportación. Una lista de bobinas se importa en Ajustes › Datos › **Exportar e
importar**, con la misma vista previa y asignación de columnas que en FilMaNH en el ordenador.

## 9. Solo en el ordenador

Algunas cosas necesitan teclado y espacio, y por eso solo se hacen con FilMaNH en el ordenador:

- escribir presupuestos y facturas, reclamar pagos, anular
- crear y editar clientes, artículos y pedidos
- gastos, facturas recurrentes, impuestos, archivo y DATEV
- configurar la empresa y el papel de carta
- añadir modelos, repararlos y abrirlos en el slicer

Si tocas uno de esos botones en la estación, te dice dónde seguir. Si todavía no tienes FilMaNH en el ordenador,
muestra un código QR para la descarga gratuita para Mac y Windows.
`;export{e as default};