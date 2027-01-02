var e=`# FilMaNH para Android – Manual

Con la app llevas FilMaNH a la estantería y a la impresora: escanear, pesar y cargar bobinas, ver cómo avanza la
impresión, descontar impresiones. El móvil trabaja junto con FilMaNH en tu ordenador o en tu estación, de forma
cifrada y solo en tu red doméstica. Allí se quedan también tus datos.

1. [Instalación](#1-instalación)
2. [Vinculación](#2-vinculación)
3. [Impresoras](#3-impresoras)
4. [Historial](#4-historial)
5. [Bobinas](#5-bobinas)
6. [Nueva bobina](#6-nueva-bobina)
7. [Escanear](#7-escanear)
8. [Ventas](#8-ventas)
9. [Ajustes](#9-ajustes)
10. [Widget](#10-widget)
11. [Preguntas frecuentes](#11-preguntas-frecuentes)

---

## 1. Instalación

Necesitas Android 9 o posterior.

1. En el móvil, descarga
   **[FilMaNH-Android.apk](https://github.com/NikolausH76/FilMaNH/releases/latest/download/FilMaNH-Android.apk)** o
   escanea el código QR de la [página principal](../README.md#download).
2. Abre el archivo. La primera vez, Android pregunta si el navegador puede instalar apps. Permítelo.
3. Toca **Instalar**.

Actualizaciones: instala la nueva APK de la misma forma. La vinculación y los ajustes se conservan. Si hay una versión
nueva, arriba en la app aparece **Nueva versión de la app … – toca para descargar**.

## 2. Vinculación

<img src="images/android-start.png" width="240" alt="Inicio">

FilMaNH tiene que estar abierto en el ordenador o en la estación, y el móvil tiene que estar en la misma red Wi-Fi.

1. En el ordenador: **Ajustes › Móvil › Mostrar código QR**. Si el inventario lo lleva la estación, entonces allí:
   **Ajustes › Ordenadores y móviles › Vincular móvil**.
2. En el móvil, toca **Vincular con el equipo**, escanea el código y confirma con **Vincular**. La primera vez,
   Android pregunta por la cámara; permítela. También funciona la app de cámara.

¿Primero quieres echar un vistazo? **Probar con datos de ejemplo** muestra la app con bobinas inventadas, sin
ordenador. Lo que cambies ahí no se guarda.

## 3. Impresoras

<p>
  <img src="images/android-drucker.png" width="240" alt="Impresoras">
  <img src="images/android-slot.png" width="240" alt="Ranura">
  <img src="images/android-live.png" width="240" alt="Imagen en directo">
  <img src="images/android-temperatur.png" width="240" alt="Temperatura">
  <img src="images/android-kameras.png" width="240" alt="Cámaras">
</p>

Aquí ves todas las impresoras, qué imprimen y cuánto falta. Debajo están las bobinas del AMS, cada una en su color. La
ranura cargada está marcada. Un trazo discontinuo significa que hay filamento, pero FilMaNH no sabe de qué bobina. En
la Snapmaker U1 aparecen ahí los cuatro cabezales, **T1** a **T4**.

- **Cámara:** abre la **Imagen en directo**.
- **Cámaras:** muestra todas las imágenes a la vez, en cuanto hay dos cámaras.
- **Temperaturas:** están debajo de la impresión en curso. Tócalas para ver las curvas.
- **Bombilla:** enciende y apaga la luz interior.
- **Tocar una ranura:** cargar una bobina o quitarla con **La ranura está vacía**. Las bobinas que encajan están
  arriba. Con **Escanear etiqueta** es aún más rápido.
- **¿Ha salido bien?** aparece después de una impresión terminada. **Desperdicio** la cuenta como fallida, sin respuesta
  cuenta como buena.

Si la impresora indica algo distinto de lo registrado, la app pregunta **¿Qué bobina hay dentro?** Solo tienes que
tocar la respuesta correcta, p. ej. **Está #…** o **Sí, la he sacado**. Más información en [Comparación con la
impresora](README.md#comparación-con-la-impresora).

**¿Sin conexión?** Toca **Comprobar conexión**. La app te dice cuál es la causa y qué hacer.

Si una impresión está sin descontar, aparece arriba del todo. Un toque lleva al [Historial](#4-historial).

### Plan de impresión

<p>
  <img src="images/android-druckplan.png" width="240" alt="Plan de impresión">
  <img src="images/android-druckplan-druck.png" width="240" alt="Impresión planificada">
</p>

**Plan de impresión**, en la página de las impresoras, muestra qué toca a continuación, cuándo estaría listo y si el
filamento está cargado. La notificación al final de una impresión también te dice cuál es la siguiente.

En una impresión puedes:

- pasarla a otra impresora con **Imprimir en**
- cambiar **Cantidad**, **Listo antes de** y **Puede imprimirse de noche**
- **Marcar como impreso** o quitarla

**+** anota una impresión con su nombre. Los archivos de impresión los añades en el ordenador o en la estación.

### Modelos

<p>
  <img src="images/android-modelle.png" width="240" alt="Modelos">
  <img src="images/android-modell.png" width="240" alt="Modelo">
</p>

**Modelos**, en la página de las impresoras, es tu catálogo del ordenador, con tiempo de impresión, peso y costos.
**Favorito** y **Quiero imprimir** marcan un modelo, **Planificar** lo pone en el plan de impresión. Añadir y ordenar
se hace en el [ordenador](README.md#11-modelos).

## 4. Historial

<p>
  <img src="images/android-verlauf.png" width="240" alt="Historial">
  <img src="images/android-druck.png" width="240" alt="Impresión">
</p>

Todas tus impresiones, la más reciente arriba. **Sin descontar** muestra aquellas cuyo consumo aún no se ha restado de
las bobinas.

**Descontar:** abre la impresión, toca **Elegir bobina** en cada filamento y luego **Descontar**. Si falta el archivo
de impresión, con **Introducir consumo …** pones tú la bobina y los gramos. Si no está claro cómo terminó la
impresión, elige **Impresión terminada** o **Cancelada …** con la capa.

**Tomar foto** y **Elegir foto** añaden una imagen a la impresión. Tócala para verla en grande o eliminarla.

### Proyectos

<p>
  <img src="images/android-projekte.png" width="240" alt="Proyectos">
  <img src="images/android-projekt.png" width="240" alt="Proyecto">
</p>

**Proyectos**, arriba en el historial, reúne las impresiones que van juntas, con costos, precio de venta y fotos.
**+** crea uno.

- **Añadir impresiones:** toca las impresiones y luego **Añadir** arriba. La × vuelve a quitar una.
- **Añadir pieza comprada:** tornillos, LED y todo lo demás que lleve, con cantidad, precio y foto.
- **Editar:** nombre, cliente y nota, además de **Mano de obra**, **Unidades** y **Margen** para el precio de venta.
- **Finalizar** y **Eliminar proyecto** están en **Más** (…). Las impresiones se conservan.

Cómo se calcula el precio está en [Proyectos](README.md#10-proyectos), en el manual del ordenador.

## 5. Bobinas

<p>
  <img src="images/android-spulen.png" width="240" alt="Bobinas">
  <img src="images/android-spule.png" width="240" alt="Bobina">
  <img src="images/android-spule-aktionen.png" width="240" alt="Bobina: acciones">
</p>

Todo tu inventario. Arriba buscas por número, marca, color o material y debajo filtras, p. ej. **Casi vacías** o **Sin
etiqueta**. El icono junto a **Bobinas** ordena por número, restante o marca.

**Varias a la vez:** Mantén pulsada una bobina y después toca las demás. En **Cambiar** están la ubicación, las
etiquetas, el secado, los datos de compra y archivar.

Una bobina muestra el restante, la ubicación, el precio y cada movimiento. Esto es lo que puedes hacer ahí:

- **Poner en ranura:** elegir la impresora y la ranura.
- **Tomar foto:** vale para todas las bobinas de este filamento.
- **Secada hoy:** pone a cero el aviso para secar.
- **Otra bobina como esta:** para la próxima bobina del mismo tipo.
- **Imprimir etiqueta:** en la impresora configurada en el ordenador o en la estación. En **Sin etiqueta** imprimes de
  una vez todas las que faltan.
- **Escanear EAN:** recuerda el código de barras para que la app reconozca la próxima bobina.
- **Archivar:** para bobinas vacías. **Desarchivar** lo deshace.
- **Eliminar …:** para bobinas creadas por error, mientras no haya ninguna impresión descontada de ellas.

Con las estrellas valoras el filamento. Tocar otra vez la misma estrella borra la valoración.

### Pesar

<img src="images/android-wiegen.png" width="240" alt="Pesar">

Pon el filamento con su bobina en la báscula, escribe el peso y listo. FilMaNH resta el peso de la bobina vacía. Si no
lo conoce, introdúcelo antes en **Editar**, en **Bobina vacía**.

### Editar

<img src="images/android-bearbeiten.png" width="240" alt="Editar">

**Editar**, arriba a la derecha, abre todos los datos. La marca, el producto, el material, el color y el stock mínimo
valen para todas las bobinas de este tipo; el resto, solo para esta. El color lo eliges en la biblioteca de colores o
lo escribes como valor de color (#RRGGBB); **+** añade más colores para filamento degradado.

Si cambias el precio de una bobina con la que ya has impreso, **Recalcular los costos de impresiones anteriores con el
nuevo precio** vuelve a calcular las impresiones antiguas.

### Compras

<img src="images/android-einkauf.png" width="240" alt="Compras">

El carrito sobre la lista muestra lo que deberías reponer: lo que está por debajo del stock mínimo, lo que se acaba en
las próximas cuatro semanas y lo que está casi vacío. **Compartir** pasa la lista. También funciona sin conexión, muy
práctico en la tienda.

### Etiquetas NFC

<img src="images/android-aufkleber.png" width="240" alt="Escribir etiqueta">

Con una etiqueta NFC en la bobina basta con acercar el móvil. La antena suele estar en el centro de la parte trasera.
Si el NFC está desactivado, la app ofrece **Activar**.

- **Escribir:** en la bobina, toca **Escribir etiqueta** y acerca la etiqueta al móvil hasta que aparezca **Etiqueta
  escrita**.
- **Leer:** en **Escanear**, acerca el móvil a la etiqueta. También funciona con la app cerrada; el móvil solo tiene
  que estar desbloqueado.
- **Etiqueta desconocida:** la app muestra lo que contiene y pregunta **¿Qué bobina es?** Un toque la asigna.
- **Bobinas con chip de fábrica:** algunos fabricantes, p. ej. Prusament, ponen un chip en el formato abierto
  OpenPrintTag. Si la bobina aún no está en tus existencias, **Crear bobina nueva** la añade con el color, el peso
  neto, el peso en vacío y el EAN del chip.
- **Quitar:** en la bobina, toca el identificador de la etiqueta y luego **Quitar**.

Necesitas etiquetas del tipo NTAG215 o mayores. FilMaNH escribe en el formato abierto OpenSpool, que también leen
otros programas. Una bobina puede tener varias etiquetas, p. ej. una en cada lado.

## 6. Nueva bobina

<p>
  <img src="images/android-neue-spule.png" width="240" alt="Nueva bobina">
  <img src="images/android-farbe.png" width="240" alt="Color">
</p>

Toca **+** abajo a la derecha en la lista de bobinas y busca tu filamento. Arriba están los que ya has tenido y debajo
el catálogo. Si no aparece, usa **Filamento personalizado**. El precio, la ubicación y todo lo demás son opcionales.
Después, **Crear**.

**Número:** si lo dejas vacío, FilMaNH toma el siguiente. Si tienes tu propio sistema, lo escribes tú, también el de
una bobina vacía y archivada. Con varias bobinas, vale para la primera.

Justo después puedes **Escribir etiqueta** o **Imprimir etiqueta**; con varias bobinas, una etiqueta NFC tras otra.

## 7. Escanear

Apunta con la cámara, la app hace el resto. **Escanear** reconoce:

- **Etiqueta de una bobina:** la abre.
- **Código de barras (EAN)** de la bobina o de la caja: muestra las que tienes de ese tipo o crea una nueva. Si
  prefieres escribir en la pantalla grande, usa **Continuar en el equipo**.
- **Etiqueta de un artículo:** abre el [artículo](#artículos) con existencias y ubicación.
- **Enlace a una tienda:** **Enviar al equipo** abre allí **Nueva bobina**, y FilMaNH lee el nombre y el precio de la
  página.
- **Etiqueta NFC:** ver [Etiquetas NFC](#etiquetas-nfc).
- **Código de vinculación:** vincula con el ordenador.

## 8. Ventas

<p>
  <img src="images/android-verkauf.png" width="240" alt="Ventas">
  <img src="images/android-rechnung.png" width="240" alt="Factura">
</p>

**Ventas** aparece en cuanto está configurado en el ordenador o tienes artículos con existencias. Arriba está lo
pendiente, lo vencido y lo que hay que reclamar.

Una factura muestra su PDF y lo que falta por pagar. **Compartir …** la envía, la factura electrónica ya va dentro.
**Registrar pago** propone el importe pendiente y, dentro del plazo de descuento, también el importe reducido. Emitir,
reclamar y anular solo se puede en el ordenador.

### Pedidos

<p>
  <img src="images/android-auftraege.png" width="240" alt="Pedidos">
  <img src="images/android-auftrag.png" width="240" alt="Pedido">
</p>

Pedidos en curso por fecha de entrega, los que la han superado en rojo. La barra muestra cuánto se ha entregado; el
icono de impresora, que se está imprimiendo.

En el pedido ves la producción, las líneas, las existencias y los documentos, y llamas directamente a la **Persona de
contacto**. La bandera de arriba fija el **Estado** a mano. **Estado según los documentos** hace que vuelva a avanzar
solo. Crear pedidos y escribir documentos se hace en el ordenador.

En **Acabado** marcas los pasos: el círculo vale para todas las unidades, un toque en el número introduce solo una
parte. Los pasos se fijan en el ordenador.

### Artículos

<p>
  <img src="images/android-artikel-liste.png" width="240" alt="Artículos">
  <img src="images/android-artikel.png" width="240" alt="Un artículo con existencias">
</p>

¿Cuántos quedan en la estantería? Escanea la etiqueta o busca el artículo en la lista.

- **Añadir al almacén** y **Retirar:** elige la cantidad con **−** y **+** y luego toca. **Deshacer** lo revierte.
- **Contar:** fija las existencias en la cantidad contada.
- **Ubicación en almacén:** tócala y cámbiala.
- **Reimprimir:** muestra si alcanza el filamento. **Planificar** pone la impresión en el [plan de
  impresión](#plan-de-impresión).

Los artículos nuevos los creas en el ordenador.

### Clientes y seguimientos

<p>
  <img src="images/android-kunde.png" width="240" alt="Cliente">
  <img src="images/android-wiedervorlagen.png" width="240" alt="Seguimientos">
</p>

**Clientes** trae la dirección, la persona de contacto, la facturación y los importes pendientes. **Llamar**, **Correo
electrónico** y **Mapa** te llevan directamente. Después de una llamada desde la ficha, la app te propone anotarla.

**Registrar actividad** anota una llamada, un correo, una reunión o un **Seguimiento** que te avisa un día concreto.

**Seguimientos** reúne los de todos los clientes, **Pendientes** y **Más adelante**. El círculo marca uno como hecho.
¿Ha sido sin querer? En la ficha lo recuperas con la marca de al lado (**Reabrir**).

**Añadir al calendario** pasa seguimientos, fechas de entrega y vencimientos de facturas al calendario de tu móvil.
Allí confirmas la entrada; FilMaNH no lee tu calendario. Si una fecha cambia, vuelve a tocarlo y borra la entrada
antigua.

## 9. Ajustes

<img src="images/android-einstellungen.png" width="240" alt="Ajustes">

El engranaje arriba a la derecha.

- **Apariencia:** Sistema, Claro u Oscuro, **Imagen de fondo** activada o desactivada.
- **Idioma:** siete para elegir. Un toque abre los ajustes de Android.
- **Equipo:** conexión y versión. **Volver a vincular** cambia de ordenador, **Desvincular** anula la vinculación.
- **Notificaciones:** durante una impresión ves el progreso y la hora de fin. Cuando termina, respondes en la misma
  notificación con **Bien** o **Desperdicio**. También llegan las incidencias con el motivo, **Pausa en breve** y lo que
  actives para el móvil en el ordenador, en Ajustes › **Notificaciones**.
- **Notificaciones aunque la app esté cerrada:** Desactivado de fábrica. Al activarlo llegan al instante con la app
  libre ntfy: instálala, copia el tópico, toca **+** en ntfy y pégalo. Solo se envían el nombre de la impresora y el
  motivo, en las bobinas también el número y el filamento, nunca el nombre de la impresión, a través de ntfy.sh. Allí
  no hay **Bien** ni **Desperdicio**. El interruptor vale para todos los móviles de este ordenador.
- **Manual**, **Informar de un problema** y **Apoyar FilMaNH** (Ko-fi).

## 10. Widget

El widget **Impresiones** muestra hasta tres impresiones en curso con progreso y hora de fin en la pantalla de inicio.
Mantén pulsado un espacio libre y luego **Widgets** › **FilMaNH** › **Impresiones**.

Android lo actualiza más o menos cada 30 minutos. Si abres la app, está al día al momento. Sin conexión muestra el
último estado con su hora.

## 11. Preguntas frecuentes

**¿«Equipo no accesible»?** ¿Está abierto FilMaNH y está el móvil en la misma red Wi-Fi? Hasta que haya conexión, la
app muestra el último estado.

**¿PC con Windows?** A menudo bloquea el firewall. En el ordenador, en **Ajustes › Móvil**, haz clic en **Permitir**
junto a **Firewall de Windows**.

**¿«La app y FilMaNH en el equipo no son compatibles»?** Actualiza los dos a la versión más reciente.

**¿Funciona también fuera de casa?** No. La app solo habla con el ordenador en tu red doméstica, a internet no va nada.
Solo las notificaciones por ntfy te llegan también fuera, si lo activas.

**¿Por qué no está en Google Play?** La app llega primero como archivo para instalar. Google Play está previsto.

**¿No llega la notificación «Impresión terminada»?** Android detiene el aviso tras un máximo de seis horas al día y
cuando cierra la app. Ábrela y sigue funcionando.

**¿Varios móviles?** Sí, cada uno se vincula por separado.
`;export{e as default};