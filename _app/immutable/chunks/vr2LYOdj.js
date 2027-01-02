var e=`# FilMaNH – Manual

FilMaNH sabe cuánto filamento queda en tus bobinas. Después de cada impresión descuenta el consumo por sí solo. El
programa funciona en tu ordenador, sin cuenta y sin nube.

¿Empiezas ahora? Con el [Inicio rápido](#inicio-rápido) tienes suficiente. Lo demás lo consultas cuando lo necesites.

- [Inicio rápido](#inicio-rápido)

1. [Instalación](#1-instalación)
2. [Primera configuración](#2-primera-configuración)
3. [Cómo funciona FilMaNH](#3-cómo-funciona-filmanh)
4. [Resumen](#4-resumen)
5. [Bobinas](#5-bobinas)
6. [Impresoras](#6-impresoras)
7. [Comprobar archivo de impresión](#7-comprobar-archivo-de-impresión)
8. [Plan de impresión](#8-plan-de-impresión)
9. [Historial](#9-historial)
10. [Proyectos](#10-proyectos)
11. [Modelos](#11-modelos)
12. [Estadísticas](#12-estadísticas)
13. [Compras](#13-compras)
14. [Ventas](#14-ventas)
15. [Ajustes](#15-ajustes)
16. [Ejecución en segundo plano](#16-ejecución-en-segundo-plano)
17. [Teclado y escáner](#17-teclado-y-escáner)
18. [Datos y privacidad](#18-datos-y-privacidad)
19. [Preguntas frecuentes](#19-preguntas-frecuentes)

---

## Inicio rápido

En cinco pasos llegas a la primera impresión que se descuenta sola:

1. **Instala y abre FilMaNH.** Las impresoras y el ordenador tienen que estar en la misma red. Más información en
   [Instalación](#1-instalación).
2. **Añade tus impresoras.** FilMaNH las busca por sí solo la primera vez que lo abres. Tú confirmas cada una.
3. **Registra tus bobinas.** FilMaNH reconoce las bobinas Bambu con RFID al cargarlas. Para todas las demás, haz clic
   en **Nueva bobina** y escribe, por ejemplo, «sunlu petg blanco». El catálogo rellena el resto.
4. **Asigna la bobina.** En la impresora, haz clic en la ranura y elige qué bobina hay dentro.
5. **Imprime como siempre.** Cuando termina la impresión, el consumo ya está descontado.

No tienes que configurar nada más. Lo mejor es dejar FilMaNH abierto en segundo plano, así no se pierde ninguna
impresión. Si prefieres que te lo enseñen todo, inicia el **recorrido**: la primera vez que abres FilMaNH o más tarde
en Ajustes › **Ayuda**.

**¿Y después?**

| Quiero … | Está aquí |
|---|---|
| saber si el filamento alcanza para una impresión | [Comprobar archivo de impresión](#7-comprobar-archivo-de-impresión) |
| ver cuánto ha costado una impresión | [Historial](#9-historial) y [Costos](#costos) |
| planificar varias impresiones | [Plan de impresión](#8-plan-de-impresión) |
| tener las existencias exactas | [Pesar](#pesar) |
| pegar etiquetas o etiquetas NFC en las bobinas | [Etiquetas](#etiquetas) |
| ordenar mis modelos 3D | [Modelos](#11-modelos) |
| usar el móvil | [iPhone](iphone.md) y [Android](android.md) |
| hacer facturas | [Ventas](#14-ventas) |
| saber qué falla | [Preguntas frecuentes](#19-preguntas-frecuentes) |

## 1. Instalación

La versión actual está en GitHub, en [Releases](https://github.com/NikolausH76/FilMaNH/releases/latest).

**Mac** (Apple Silicon e Intel): abre \`FilMaNH….dmg\` y arrastra FilMaNH a la carpeta «Aplicaciones». La
primera vez, macOS pregunta si quieres abrir la app descargada de internet. Apple la ha comprobado, puedes aceptar.

No abras FilMaNH directamente desde el DMG, ahí no funcionan las actualizaciones. Si ya ha pasado, usa el botón
**Mover a Aplicaciones** del resumen.

**Windows 10 y 11** (64 bits): ejecuta \`FilMaNH….exe\`. Si Windows avisa con «Windows protegió su PC», haz
clic en **Más información** y luego en **Ejecutar de todas formas**. No necesitas derechos de administrador.

**En la impresora** no hay que cambiar nada con Bambu Lab ni con la Snapmaker U1. Anycubic, la Elegoo Centauri Carbon
2 y casi siempre Flashforge necesitan el modo LAN, ver [Otras impresoras](#otras-impresoras-experimental).

**Firewall:** si hay uno entre el ordenador y la impresora Bambu, estos puertos tienen que estar abiertos: 8883
(estado), 990 (archivos de impresión) y, para la cámara, 322 (vídeo) o 6000 (imágenes fijas).

## 2. Primera configuración

La primera vez que lo abres, FilMaNH te ofrece un **recorrido**. Lo configura todo contigo y después te enseña cada
sección. La parte que se muestra aparece enmarcada y una voz la explica en alemán o en inglés. El altavoz la silencia,
las flechas del teclado pasan de paso y Esc termina el recorrido.

Después, FilMaNH busca las impresoras de tu red y te pregunta por cada una si es tuya.

![Impresora encontrada](images/02-setup-suche.png)

- **Código de acceso:** FilMaNH lo toma de Bambu Studio u OrcaSlicer si uno de los dos está configurado en el
  ordenador. Si no, lo encuentras en la impresora, en **Ajustes › WLAN**.
- **Contraseña** (solo Prusa): está en la impresora, en **Ajustes › Red › PrusaLink**.
- **Precio de compra:** opcional. Con él, FilMaNH incluye en los costos el desgaste de la impresora.
- **¿No se encontró ninguna impresora?** Quizá esté en otra red, por ejemplo la de los dispositivos domóticos.
  Introduce entonces esa red, p. ej. \`192.168.2\`, o directamente la dirección IP de la impresora.

Si ya hay impresiones en la tarjeta de memoria, tú decides qué pasa con ellas:

![Impresiones en la tarjeta de memoria](images/03-setup-karte.png)

- **Empezar desde ahora:** las impresiones antiguas se quedan fuera.
- **Añadir impresiones anteriores al historial:** las ves en Historial y en Modelos. No se descuenta nada de las
  bobinas y no cuentan en Estadísticas.

Por último, FilMaNH pregunta el **precio de la electricidad** y te ofrece **Abrir al iniciar sesión**. Lo mejor es
decir que sí, así no se le escapa ninguna impresión.

¿No tienes tiempo? **Configurar más tarde** lo omite todo. Puedes hacerlo cuando quieras en Ajustes › Impresoras.

## 3. Cómo funciona FilMaNH

**Cada bobina tiene un número**, #001, #002 y así sucesivamente, y una cantidad restante. Si está en el AMS o en el
soporte externo, queda asignada a esa ranura. FilMaNH asigna por sí solo las bobinas Bambu con RFID. Con todas las
demás pregunta una vez de qué bobina se trata.

**Después de cada impresión se descuenta el consumo.** FilMaNH lee en el archivo de impresión cuánto se ha gastado de
cada ranura y lo descuenta de la bobina, incluida la purga en los cambios de color. Si cancelas una impresión, solo
cuenta lo gastado hasta esa capa. Si la impresora no indica la capa, FilMaNH la estima por el tiempo de impresión.

**Si el ordenador estaba apagado**, FilMaNH recupera las impresiones la próxima vez que se abre, también después del
reposo. Lo que no puede resolver con seguridad te lo pregunta, y respondes con un clic.

**¿Sin descontar?** Si a una impresión le faltaba la bobina o no está claro cómo terminó, arriba en cada página
aparece un banner rojo **Sin descontar** hasta que lo resuelvas. También recibes una notificación.

**Pesar lo deja exacto.** De tus pesajes, FilMaNH aprende cuánto se desvía el consumo real del calculado. A partir del
segundo pesaje lo tiene en cuenta para cada filamento. Si delante de un peso pone **aprox.**, es una estimación.

Dos casos especiales, por si te interesan:

- **No se puede acceder a la impresora después de reiniciar:** FilMaNH calcula entonces con el inicio y la duración
  prevista. Si el final ya ha pasado con claridad, descuenta la impresión. Si la impresora indica después otra cosa,
  FilMaNH lo corrige.
- **Dos filamentos del archivo en la misma ranura:** la impresora omite el cambio y la purga, así que FilMaNH tampoco
  los descuenta. Una torre de purga se imprime de todos modos y sí cuenta.

## 4. Resumen

![Resumen](images/01-uebersicht.png)

Aquí ves de un vistazo qué está en marcha y qué te espera.

**Impresoras:** lo que se está imprimiendo aparece arriba en grande, con el progreso, el tiempo restante, la hora de
fin y el costo estimado. Si algo no cuadra, lo ves justo debajo: material incorrecto, otro color o una bobina que no
alcanza. Los anillos son tus bobinas en el AMS, cada una en su color. Un anillo discontinuo significa que hay
filamento, pero FilMaNH no sabe de qué bobina. Haz clic en la impresora para abrirla. La bombilla enciende y apaga la
luz, la cámara muestra la [imagen en directo](#imagen-en-directo).

**¿Ha salido bien?** FilMaNH lo pregunta después de cada impresión terminada. Más en [Detalles de la
impresión](#detalles-de-la-impresión).

**Cifras de un vistazo** e **Impresiones recientes** te llevan con un clic a Bobinas, Estadísticas e Historial.

**Pendiente** reúne todo lo que te necesita, lo más urgente primero. Cada entrada tiene su botón:

- impresiones sin descontar o con [fin desconocido](#fin-desconocido)
- ranuras en las que hay algo distinto de lo registrado ([Comparación](#comparación-con-la-impresora))
- bobinas que conviene secar, que están casi vacías o que no tienen precio
- bobinas Bambu cuya lectura RFID se desvía 15 puntos porcentuales o más del restante calculado
- [mantenimiento](#mantenimiento) pendiente
- en Ventas: declaraciones de impuestos, facturas recibidas por pagar, avisos de pago, entregas de los próximos 7
  días, facturas recurrentes y seguimientos

### Personalizar el resumen

![Personalizar el resumen](images/01b-anpassen.png)

El resumen es tuyo. Haz clic derecho en la página y elige **Personalizar el resumen**, o usa el botón del final.

- **Mover:** arrastra una tarjeta a su nuevo sitio, también a la otra columna. Con el teclado: selecciona la tarjeta y
  usa las flechas.
- **Ocultar:** haz clic en el signo menos o arrastra la tarjeta hacia abajo, a la barra.
- **Añadir:** haz clic en la tarjeta en la barra. Ahí también esperan **Plan de impresión**, **Quiero imprimir**,
  **Casi vacía**, **Costos por mes** y **Facturas pendientes**. Las tarjetas que ahora no tienen nada que mostrar
  aparecen cuando lo tengan.
- **Ordenar la barra lateral:** el signo menos junto a una página la oculta. Sus datos se conservan. **Resumen** y
  **Ajustes** están siempre ahí.

**Listo** termina la personalización, **Restablecer** recupera la disposición original. Solo vale para este ordenador.

### Juego

![Juego](images/90-spiel.png)

¿A la impresión le quedan cuatro horas? En la barra lateral, en **Pasatiempo**, te espera un juego: Lola, Mandy y Rico
llevan filamento a la impresora y protegen la impresión de ratones de pelusa, polillas y espaguetis. Tiene 18 niveles
en tres talleres y todavía es una versión alfa.

| Tecla | Qué pasa |
|---|---|
| **Flechas** o **WASD** | andar, empujar bobinas |
| **Espacio** | saltar, otra vez en el aire para una voltereta |
| **X** | agarrar, construir, disparar |
| **1**, **2**, **3** | cambiar de personaje |
| **Esc**, **M** | pausa, sin sonido |

También funciona un mando. Cada nivel tiene tres estrellas: por llegar a la meta, por cuatro de cada cinco restos de
filamento y por el regalo. En el **Banco de trabajo** de la sala de niveles cambias restos de filamento por mejoras.

En los marcos cuelgan tus últimas impresiones. El juego no cambia nada en las bobinas, el historial ni las impresoras.
Si no lo necesitas, ocúltalo en [Personalizar el resumen](#personalizar-el-resumen).

## 5. Bobinas

![Bobinas](images/05-spulen.png)

Tu estantería de filamento en la pantalla. Las bobinas se parecen a las de su marca, y el bobinado muestra cuánto
queda. Haz clic en una y a la derecha aparece todo sobre ella.

Arriba buscas y filtras. **Llena** significa que aún no se ha impreso nada de la bobina. A la derecha cambias entre
**Cuadrícula** y **Lista**, y entre dos aspectos: **Original** muestra las bobinas como las del fabricante,
**Transparente** las muestra todas transparentes. Así ves cuánto queda también en las bobinas de cartón.

El icono de impresora de arriba imprime etiquetas para todas las bobinas que ves en ese momento. Si hay bobinas nuevas
sin etiqueta, aparece **Etiquetas pendientes** e imprime justo esas.

**Cambiar varias a la vez:** Haz clic en la marca de arriba y después en las bobinas; con la tecla Mayús, filas enteras.
En la barra de abajo cambias la ubicación, imprimes etiquetas, las marcas como secas o las archivas. La tienda, la fecha
de compra y el precio están en **Más …**.

**Desde una lista:** **Importar …** en el menú **…** de arriba lee un archivo CSV: tu propia lista de Excel o Numbers
(guárdala allí como CSV) o la exportación de Spoolman o Bambuddy. FilMaNH reconoce las columnas por su título, y en
**Columnas** puedes asignarlas tú. Solo hace falta el filamento o el material. Si el catálogo lo conoce, añade el código
de color, la densidad y el peso de la bobina vacía. La vista previa muestra el resultado. Lo que ya tienes se omite,
salvo que lo marques. Las bobinas existentes no cambian. **Exportar como CSV …** guarda las bobinas que ves en ese
momento.

### Nueva bobina

![Nueva bobina](images/04-neue-spule.png)

Escribe en el campo de búsqueda lo que pone en la bobina, p. ej. «sunlu petg blanco». Arriba aparecen los filamentos
que ya has tenido y debajo el **Catálogo** con más de 7000 tipos. Al elegir uno se rellenan el color, el peso neto y
el peso de la bobina vacía. También están tus propios perfiles de filamento de Bambu Studio y OrcaSlicer. Si el tuyo
no aparece, usa **Sin catálogo** e introdúcelo tú.

Todo lo demás es opcional:

- **Precio:** con él, FilMaNH conoce el costo de tus impresiones.
- **Cantidad:** con 3 se crean tres bobinas, cada una con su propio número.
- **Restante ahora:** para bobinas empezadas. Si lo dejas vacío, la bobina está llena.
- **Bobina vacía:** el peso de la bobina vacía según el catálogo. Si no es correcto, introduce el bueno. FilMaNH lo
  recuerda para cada bobina nueva de este filamento, también en otros colores. Las bobinas que ya tienes no cambian.
- **Número:** si lo dejas vacío, la bobina recibe el siguiente número que nunca se ha usado. Si tienes tu propio
  sistema, escríbelo tú. Puedes reutilizar los números de bobinas vacías y archivadas. Con varias bobinas, el número
  vale para la primera y las demás reciben los siguientes libres.

Si hay una báscula conectada al ordenador, el botón junto al campo toma su peso. En **Restante ahora**, FilMaNH resta
directamente el peso de la bobina vacía.

![Elegir color](images/04c-farbe.png)

Sin catálogo, eliges el **Color** entre más de 80 colores de filamento, de **Mate** a **Seda** y **Galaxy**, o lo
mezclas tú mismo. **+** añade hasta ocho colores para filamento degradado.

**Aún más rápido: código de barras o enlace de tienda.** Los dos van en el campo de búsqueda.

- **EAN:** escanea o escribe el código de barras de la bobina o de la caja. La primera vez eliges el filamento que le
  corresponde. A partir de ahí FilMaNH lo conoce y rellena también el precio y la tienda de la última vez.
- **Enlace de tienda:** FilMaNH lee el nombre, el precio y la tienda en la página del producto y propone filamentos
  que encajan. No funciona con todas las tiendas, algunas no facilitan estos datos.

![Enlace de tienda](images/04b-shop-link.png)

Cuando la bobina está creada, puedes imprimir su etiqueta enseguida. Las bobinas Bambu con RFID no hace falta
crearlas, basta con cargarlas.

### Detalles de la bobina

![Bobina](images/06-spule.png)

A la derecha están el restante, la ubicación, el precio y el historial con cada movimiento. Un clic en la ubicación la
cambia, **Más** muestra el resto de los datos.

**¿Un descuento equivocado?** Haz clic en la entrada del historial. Los pesajes y las correcciones los reviertes ahí
con **Deshacer**; las impresiones, en la propia impresión con **Revertir consumo**.

**Aprovechar restos** aparece cuando la bobina está casi vacía o baja del 30 %. Muestra modelos de un solo color en el
mismo material que ya has impreso y para los que todavía alcanza.

![Menú de la bobina](images/07-spule-mehr.png)

En el menú **…** están las demás acciones. Algunas llegan más lejos de lo que parece:

- **Editar:** la marca, el producto, el material y el color valen para todas las bobinas de este filamento, igual que
  la **Valoración** con estrellas. El precio, la ubicación y el número solo valen para esta. Si cambias el número, la
  bobina necesita una etiqueta nueva y vuelve a aparecer en **Etiquetas pendientes**.
- **Añadir foto:** muestra el color real, también en todas las bobinas de este filamento.
- **Archivar:** para bobinas vacías. El historial y los costos se conservan. **Desarchivar** la recupera. Si
  entretanto otra bobina lleva su número, recibe uno nuevo.
- **Eliminar** quita una bobina definitivamente, por ejemplo una creada por error. Solo funciona mientras no haya
  ninguna impresión del historial descontada de ella.

**¿Has introducido el precio más tarde?** Entonces FilMaNH recalcula los costos de las impresiones ya descontadas. Si
cambias un precio que ya existía, los costos se quedan como están, salvo que marques **Recalcular los costos de
impresiones anteriores con el nuevo precio**.

### Pesar

![Pesar](images/08-wiegen.png)

Pesa el filamento con su bobina e introduce el peso. FilMaNH resta el peso de la bobina vacía y se queda con el
restante. Si se desvía claramente de lo calculado, te avisa. Quizá falte una impresión o el peso de la bobina vacía no
sea correcto.

Si no se conoce el peso de la bobina vacía, introdúcelo antes en **Editar**, en **Bobina vacía**. Si lo corriges más
tarde, FilMaNH recalcula desde el último pesaje.

**Con báscula USB** (p. ej. Dymo M5), el peso aparece solo en el campo. **Aplicar** funciona en cuanto la báscula se
estabiliza. También puedes escribirlo a mano. No hay que configurar nada, y da igual si la báscula muestra gramos u
onzas. Las básculas Dymo se apagan a los 3 minutos; pulsa entonces su botón. En Windows aún no se ha probado con una
báscula real.

**Sin báscula**, **Corregir restante** en el menú **…** fija el restante directamente.

### Etiquetas

![Etiquetas](images/09-etiketten.png)

En la etiqueta están el número, el color, la marca y el producto, además de un código QR. Si lo escaneas, se abre la
bobina. **Abierta** queda en blanco en las bobinas nuevas para que lo rellenes a mano. En **En la etiqueta** añades
más datos, como la temperatura de impresión, la ubicación o el **Restante** actual.

En **Imprimir con** eliges la impresora:

- **Brother QL por USB** (en el Mac, p. ej. QL-570): FilMaNH imprime sin controlador y reconoce el rollo cargado. Si
  el formato no coincide, te lo dice en vez de imprimir mal.
- **Cualquier otra impresora** que conozca tu ordenador: impresoras de etiquetas de Brother, Dymo, Niimbot, Phomemo,
  Zebra o Rollo, y también la impresora de oficina con hojas de etiquetas.
- **Diálogo de impresión del sistema …** lo necesitas, por ejemplo, para guardar un PDF. Deja ahí la escala al 100 %.

![Hojas de etiquetas](images/09b-etiketten-bogen.png)

En **Plantilla** encuentras rollos de etiquetas y hojas de Avery Zweckform, Herma y Avery (US Letter) con sus
referencias. Si ninguna encaja, crea la tuya con **Tamaño personalizado …**. Si una hoja ya está empezada, **Empezar
en la etiqueta** la aprovecha. Antes de la primera hoja conviene una prueba en papel normal con **Imprimir
contornos**. La vista previa muestra exactamente lo que sale de la impresora.

**Etiquetas NFC:** con ellas basta con acercar el móvil a la bobina. Las escribes con las apps para móvil y con la
estación si tiene lector NFC. Para otras apps NFC, **Etiqueta NFC** en el menú **…** muestra el contenido como código
QR, en el formato abierto OpenSpool. **Mostrar justo después de añadir** abre la ventana después de cada bobina nueva.

Las bobinas con chip de fábrica en el formato abierto OpenPrintTag, p. ej. Prusament, se añaden con el móvil: acércalo
al chip y toca **Crear bobina nueva**.

### Humedad

El filamento abierto absorbe humedad. FilMaNH te recuerda que lo seques:

| Material | Aviso tras |
|---|---|
| PETG, PCTG, PET | 30 días |
| TPU, TPE | 14 días |
| PA, PPA, PC, PVA, BVOH | 7 días |

El tiempo cuenta desde la apertura o el último secado. Si la bobina está en un AMS con menos del 20 % de humedad, no
hay aviso. **Secada** pone el tiempo a cero.

## 6. Impresoras

![Impresora](images/10-drucker.png)

Cada impresora tiene su propia página, que abres en la barra lateral. Si está imprimiendo, ves crecer la pieza en 3D
con los colores de tus bobinas. La capa que se está creando brilla. Lo que falta aparece encima como un holograma
azul. Si la impresión termina mientras miras, la pieza se construye otra vez a cámara rápida.

La cámara gira sola y de vez en cuando vuela hasta la boquilla. Arrastra para girar el modelo, usa la rueda del ratón
para ampliar y haz doble clic para restablecer la vista. Si tu ordenador es demasiado lento para esto, FilMaNH muestra
una vista más sencilla.

Debajo están los filamentos de la impresión con sus bobinas. Si hay otra puesta, haz clic y elige la correcta.

![Temperatura](images/10e-temperatur.png)

**Temperatura** muestra la boquilla, la cama y la cámara desde el inicio de la impresión, en la H2D y la H2C las dos
boquillas. Pasa el ratón por una curva para ver el valor y la hora. Lo que la impresora no comunica no aparece. Después
de la impresión se queda hasta que todo se ha enfriado.

**El tiempo restante suele ser más exacto que en la impresora.** FilMaNH aprende de tus impresiones cuánto dura la
preparación y, a partir del 10 %, nota si va más rápido o más lento de lo previsto. Entonces pone **ajustado**. Pasa
el ratón por encima y ves lo que indica la impresora. Empieza en cada impresora después de tres impresiones y solo si
allí se demuestra que es más exacto.

**Al empezar, FilMaNH comprueba la impresión** y te avisa si hay:

- **Material incorrecto u otro color** que en el archivo de impresión. **Asignar bobina** corrige la ranura,
  **Ignorar** oculta el aviso para esta impresión.
- **Una bobina que no alcanza.** Ves a qué hora se vaciará y si hay una bobina de reserva en el AMS.
- **Filamento abrasivo en una boquilla blanda.** La fibra de carbono, la fibra de vidrio y el glow desgastan el acero
  inoxidable y el latón. Es mejor una boquilla endurecida.

![AMS](images/11-drucker-ams.png)

Más abajo ves la impresora y el AMS con tus bobinas dentro, además de la humedad, la temperatura y el secado en curso.
Haz clic en una ranura para [asignar una bobina](#asignar-bobina) o arrástrala hasta allí desde **Bobinas en la
estantería**. Siguen la humedad de los últimos 7 días, la bobina externa, el [mantenimiento](#mantenimiento) y las
últimas impresiones.

**¿Sin conexión?** FilMaNH comprueba por sí solo la causa y te dice arriba en la página qué hacer: impresora apagada,
red equivocada, código de acceso incorrecto o archivos de impresión bloqueados. Un código nuevo lo introduces ahí mismo.

Algunas impresoras tienen particularidades:

- **H2D y H2C** tienen dos soportes externos, izquierdo y derecho. Si uno está vacío, no se muestra.
- **H3C:** el AMS 3H muestra nueve ranuras, las entradas externas se llaman **externa 1** a **externa 9**.
- **P3C** con AMS 3P (siete ranuras) está integrada, pero aún no se ha comprobado en un equipo real.
- **Boquillas de distinto tamaño:** el tamaño aparece en la ranura, p. ej. «7 · ⌀ 0,6». En la H3C aún no se ha
  comprobado con boquillas mezcladas.

### Imagen en directo

![En directo](images/10c-live.png)

**En directo**, arriba a la derecha, muestra lo que ve la cámara. X1, H2D, H2S, H2C y P2S envían vídeo; A1, A1 mini,
P1P y P1S, imágenes sueltas. Para el vídeo, **LAN Mode Liveview** tiene que estar activado en la impresora. De fábrica
suele estar desactivado; en ese caso FilMaNH te avisa.

Un clic en la imagen la separa: sigue en su propia ventana pequeña mientras haces otra cosa. Arrástrala a donde
quieras. Un clic en ella abre su menú con **Siempre visible** y **Cerrar**. Abajo en la ventana están el tiempo
restante, la capa y el tiempo hasta el próximo cambio de color; puedes desactivar cada dato por separado. **Volver al
programa** devuelve la imagen a su sitio.

### Cámaras

![Cámaras](images/10f-kameras.png)

**Cámaras**, en la barra lateral, muestra todas las impresoras a la vez. Un clic en una imagen abre la impresora,
**Pantalla completa** ocupa toda la pantalla. La entrada aparece a partir de dos cámaras; antes abres la página en
Ajustes › **Impresoras**. Las cámaras solo funcionan mientras las miras.

Con **+** añades una cámara de red propia. Su dirección está en el manual o en la app de la cámara: \`rtsp://\` para vídeo
(H.264), \`http://\` para imágenes (MJPEG o JPEG). Todavía no se ha probado con una cámara real.

### Luz y almacenamiento

**Luz** enciende y apaga la luz interior, si la impresora tiene una.

**Almacenamiento** muestra lo que hay en la tarjeta de memoria o en la impresora: grabaciones de la cámara, timelapses
y archivos de impresión. Con **Eliminar …** haces sitio, para una categoría entera o para archivos sueltos. FilMaNH
pregunta antes y solo elimina si la impresora está conectada y no está imprimiendo. Nunca toca los archivos de sistema
ni los registros. Antes guarda en el ordenador los timelapses de tus impresiones, y también los archivos de impresión
si **Conservar archivos de impresión** está activado. Si se ha alcanzado el límite de almacenamiento, elimina sin
guardar antes. **guardado en FilMaNH** significa que ya tienes el archivo.

Por lo demás, FilMaNH no controla nada en la impresora. Solo en algunas marcas enciende la cámara para la imagen en
directo. No inicia impresiones ni cambia temperaturas.

### Snapmaker U1

![Snapmaker U1](images/10d-u1.png)

La U1 funciona con el firmware original y con el firmware Extended. FilMaNH la encuentra en la red; si no, introduce
su dirección IP. No necesita código de acceso. Solo si en el firmware Extended está activado «Require Login», FilMaNH
pide la **Clave API**. La conexión va por el puerto 80 o 7125.

- **Cabezales:** los cuatro cabezales se llaman **T1** a **T4**, cada uno con su bobina. FilMaNH crea por sí solo las
  bobinas Snapmaker con chip al cargarlas.
- **Descontar:** cada filamento se descuenta de la bobina del cabezal que lo imprimió. Si la U1 sigue con otro cabezal
  porque una bobina se ha vaciado (Auto-Refill), FilMaNH reparte el consumo entre las dos.
- **Las impresiones hechas mientras FilMaNH estaba cerrado** las recupera del historial de la U1. Las terminadas se
  descuentan, las canceladas aparecen en [Fin desconocido](#fin-desconocido).
- **En directo:** con el firmware Extended, fluido con 25 imágenes por segundo; con el firmware original, más o menos
  una imagen por segundo.
- **Timelapse:** FilMaNH no los descarga de la U1.

**Con Spoolman:** si tu U1 comunica sus bobinas a Spoolman (firmware Extended), FilMaNH las toma para cada cabezal.
Las que aún no conoce, las crea. Si FilMaNH está conectado al mismo Spoolman, el consumo cuenta igualmente una sola
vez. Las etiquetas NFC que asignas en FilMaNH aparecen entonces también en Spoolman, donde las busca el firmware
Extended. Cómo configurar la conexión está en [Spoolman](#spoolman).

### Otras impresoras (experimental)

FilMaNH también lee impresoras Klipper, Creality, Prusa, Anycubic, Elegoo y Flashforge. Estas conexiones se han hecho
a partir del código de proyectos abiertos y se han comprobado en el simulador, pero todavía en ningún equipo real.
¿Tienes una de estas impresoras? Entonces nos ayuda un breve
[comentario](https://github.com/NikolausH76/FilMaNH/issues).

**Esto es lo que necesitas:**

| Marca | Modelos | Activar en la impresora | FilMaNH pide |
|---|---|---|---|
| Klipper | todas con Moonraker, p. ej. Qidi, Sovol, Voron, Elegoo Neptune 4 | nada | clave API, si hay que iniciar sesión |
| Creality | familias K1 y K2, Hi, Ender-3 V3, K3 | nada | nada |
| Prusa | MK3.5, MK3.9, MK4/MK4S, MINI, XL, CORE One | nada | contraseña en **Ajustes › Red › PrusaLink** |
| Anycubic | Kobra 3, Kobra 4, Kobra S1, Kobra X | **modo LAN** | nada |
| Elegoo | Centauri Carbon | nada | nada |
| Elegoo | Centauri Carbon 2 | **modo LAN** | código de acceso, si hay uno |
| Flashforge | Adventurer 5M y 5M Pro, AD5X, Creator 5 y 5 Pro, Guider 4 | casi siempre **modo LAN** | código de acceso («Check Code», 8 caracteres) |

**Cuidado con el modo LAN:** mientras está activado, no funcionan la app del fabricante ni la impresión a través de su
nube. Con firmware más reciente, Anycubic quita además la impresora de tu cuenta, y sigue quitada cuando desactivas el
modo. Lo encuentras en la impresora, en **Ajustes › Red › Modo LAN**; en Flashforge, en los ajustes de red. Ahí está
también el Check Code.

**Esto es lo que obtienes** (sin sistema de cambio, la posición se llama **externa**):

| Marca | Posiciones | Consumo | Luz | En directo |
|---|---|---|---|---|
| Klipper | **Cabezales**, **MMU** (Happy Hare), **AFC**, **QIDI Box** | del archivo de impresión | si una salida tiene nombre de luz, p. ej. \`caselight\` | primera cámara en Moonraker |
| Creality | CFS con **A** a **D** | de la lista de archivos de la impresora | si la impresora indica una | solo firmware antiguo, imágenes fijas |
| Prusa | **MMU**, en la XL **Cabezales** | del archivo de impresión | no | no |
| Anycubic | **ACE** con **Slot 1** a **4** | de la impresora, a menudo solo al terminar | solo Kobra S1 | sí, tras unos segundos |
| Elegoo | **Canvas** con **Slot 1** a **4** | poco después de terminar | sí | sí |
| Flashforge | AD5X: **IFS** con **Slot 1** a **4**, Creator 5: **Cabezales** | de la impresora | 5M Pro y Creator 5 | si hay cámara |

Conviene saber:

- **Impresiones canceladas:** FilMaNH las estima si la impresora no indica la capa. En Creality y Flashforge según el
  progreso, en Prusa según el tiempo de impresión.
- **Introducir a mano** el consumo es necesario en Elegoo con archivos de una memoria USB, y en la Creator 5 cuando
  puede ser más de una bobina. Esa impresora solo indica el total.
- **Si FilMaNH estaba cerrado,** recupera las impresiones del historial de la impresora en Klipper, Creality y Elegoo.
  Prusa, Anycubic y Flashforge no tienen historial. Una impresión cancelada en la Centauri Carbon 2 aparece después en
  [Fin desconocido](#fin-desconocido).
- **Cámara:** si está apagada en Anycubic, Elegoo o Flashforge, FilMaNH la enciende para la imagen en directo y luego
  la vuelve a apagar. La Anycubic enciende entonces su luz. Si en Elegoo no aparece la imagen, cierra otros programas
  que la muestren. La impresora solo admite unos pocos espectadores.
- **Almacenamiento** muestra y elimina archivos de impresión en todas menos Flashforge, nunca durante una impresión.
- **Spoolman** en una impresora Klipper funciona como en la [U1](#snapmaker-u1).
- La Kobra 2 y las impresoras Anycubic anteriores no funcionan.

### Asignar bobina

![Asignar bobina](images/12-zuordnen.png)

Haz clic en una ranura y FilMaNH pregunta: **¿Qué bobina hay en esta ranura?** Las bobinas que encajan están arriba,
luego las libres y al final las de otras ranuras. Si eliges una de otra ranura, se cambia a esta. **La ranura está
vacía** quita la asignación.

Si FilMaNH aún no conoce la bobina, **Nueva bobina …** la crea y la asigna enseguida. También funciona cuando la
impresión ya está en marcha.

### Comparación con la impresora

![Comparación](images/11b-abgleich.png)

Las impresoras Bambu indican lo que está ajustado en sus ranuras. Si no coincide con tus bobinas, FilMaNH te pregunta.
Los botones ya son las respuestas:

- **¿Qué bobina hay dentro?** El material, el color o el chip RFID son distintos de los de la bobina asignada, o
  todavía no hay ninguna asignada. Haz clic en **Está #…** o busca la correcta con **Otra bobina …**.
- **… está vacío. ¿Has sacado …?** La impresora ya no detecta filamento. **Sí, la he sacado** quita la asignación,
  **Sigue dentro** la mantiene, p. ej. si solo se ha retirado el filamento.

En las bobinas sin chip Bambu, la impresora no puede ver el color. Solo indica lo que se ajustó en la impresora o en
el slicer. Tu respuesta vale hasta que indique algo nuevo.

### Mantenimiento

![Mantenimiento](images/10b-wartung.png)

En la página de la impresora está su plan de mantenimiento. FilMaNH cuenta las horas de impresión y te recuerda lo que
toca. Para empezar, propone según el modelo:

| Tarea | Intervalo |
|---|---|
| Revisar la boquilla, limpiar el hotend | cada 200 horas de impresión |
| Limpiar y lubricar las guías, lubricar los husillos del eje Z | cada 3 meses |
| Revisar la tensión de las correas | cada 6 meses |
| Limpiar las varillas de fibra de carbono (X1 y P1) | cada 30 días |
| Revisar el filtro de aire (impresoras cerradas) | cada 6 meses |

**Hecho** vuelve a contar desde cero. **Cambiar** ajusta una tarea o la elimina, **Añadir tarea** crea una propia.

## 7. Comprobar archivo de impresión

![Comprobar archivo de impresión](images/13-druckdatei.png)

¿Alcanza el filamento? Lo aclaras antes de imprimir: en Bambu Studio u OrcaSlicer, exporta la placa laminada como
\`.gcode.3mf\` y arrastra el archivo a la ventana de FilMaNH. O haz clic en **Comprobar archivo de impresión**.

FilMaNH te muestra qué bobinas alcanzan, cuánto costará más o menos la impresión y cuánto durará. Si por experiencia
las impresiones en esta impresora duran más o menos de lo que dice el slicer, la duración esperada aparece antes que
la suya.

Si pone **alcanzan juntas**, ninguna bobina alcanza por sí sola, pero sí dos iguales, una después de la otra. Si el
archivo tiene varias placas, la eliges arriba. **Precio de venta** calcula cuánto podrías pedir por la pieza, ver
[Proyectos](#10-proyectos). **Planificar …** pasa la impresión al plan de impresión.

## 8. Plan de impresión

![Plan de impresión](images/57-druckplan.png)

El plan de impresión reparte tus impresiones entre las impresoras y te dice qué toca después. FilMaNH solo planifica.
Las impresiones se inician como siempre, en el slicer o en la impresora.

**Planificar una impresión:** arrastra el archivo laminado (\`.gcode.3mf\`) a la página o haz clic en **Planificar
impresión …**.

![Planificar impresión](images/58-einplanen.png)

Dile a FilMaNH cuántas veces, para cuándo, para qué pedido y si la impresión **puede imprimirse de noche**. Al momento
ves en qué impresora y cuándo le tocaría, si estará lista a tiempo y si alcanza el filamento. Si todavía no tienes
archivo, **Solo anotar** la guarda con un nombre.

**En la página** encuentras:

- **A continuación:** la próxima impresión de cada impresora y si su filamento ya está cargado. **Abrir** la abre en
  el slicer.
- **Cronología:** una fila por impresora. Arrastra una impresión a otro lugar o a otra impresora adecuada. Se queda
  ahí hasta que hagas clic derecho en ella y elijas **Planificar automáticamente**. **Lista** muestra lo mismo por
  días.
- **Filamento para el plan:** lo que necesitan todas las impresiones juntas y si alcanza.
- **Aún sin planificar:** todo lo anotado. **Elegir archivo …** añade el archivo de impresión, **Planificar** le da
  una hora.

Un clic derecho en una impresión ofrece todo lo demás, p. ej. **Editar …**, **Marcar como impreso** y **Quitar del
plan**.

**Así se reparte:** un archivo solo va a impresoras del modelo para el que se laminó. Las impresiones con fecha van
primero. En las horas de descanso no empieza ninguna, pero una larga puede prolongarse en ellas. Después cuenta cuál
tiene ya cargado su filamento y dónde está parada menos tiempo la impresora. Si algo se retrasa, FilMaNH vuelve a
calcular. Las horas de descanso y el tiempo para el cambio los ajustas en [Ajustes › Impresoras](#impresoras).

**Se marcan solas:** cuando inicias una impresión planificada, FilMaNH la reconoce y la quita del plan en cuanto
termina. Si se cancela, la vuelve a planificar. La notificación al final de una impresión ya te dice cuál es la
siguiente.

## 9. Historial

![Historial](images/14-verlauf.png)

Todas las impresiones, día a día, con consumo y costos. Haz clic en la imagen para ver la impresión en 3D, o en la
fila para ver todos los detalles. Arriba filtras por período, resultado, impresora y material. **CSV** exporta la
lista para Excel y programas parecidos.

**Eliminar:** marca las impresiones y luego haz clic en **Eliminar** y **Sí, eliminar**. El archivo de impresión, las
fotos y el timelapse también se borran. El consumo sigue descontado de las bobinas.

### Detalles de la impresión

![Impresión](images/15-druck.png)

**Imágenes.** La foto grande es la última imagen del timelapse. Para eso, **Timelapse** tiene que haber estado
activado al enviar la impresión. Impresoras como la P2S también graban sin timelapse; entonces FilMaNH toma la última
imagen de esa grabación. Tus propias fotos las arrastras a la ventana o las añades con **+**. **3D** muestra el modelo
en los colores de tus bobinas.

**Timelapse.** Puedes reproducirlo y guardarlo con **Guardar …**, en el Mac directamente en un formato que QuickTime
reproduce. Si todavía falta, **Buscar timelapse** lo trae de la impresora.

**Filamento y costos.** Por cada bobina ves la cantidad, el desperdicio de purga y los costos, repartidos en material,
electricidad y máquina. Si pone **Falta el precio**, una bobina no tiene precio. El enlace de al lado te lleva a ella.

**¿Ha salido bien?** FilMaNH lo pregunta después de cada impresión terminada: en el resumen, en la impresora y en el
móvil. **Desperdicio** la cuenta en las estadísticas como impresión fallida; sin respuesta cuenta como buena. La
pregunta desaparece con la siguiente impresión, como muy tarde al cabo de un día. Puedes desactivarla en
[Seguimiento](#seguimiento).

**Qué más puedes hacer:**

- **Abrir en el slicer** abre el archivo de impresión guardado. Si el modelo es de MakerWorld, **MakerWorld** te lleva
  allí.
- **Proyecto** asigna la impresión a un [proyecto](#10-proyectos), **Precio de venta** calcula un precio para ella.
- **Marcar como desperdicio** (menú **…**): la pieza no sirve y cuenta en las estadísticas como impresión fallida.
- **Revertir consumo** (menú **…**) devuelve el consumo a las bobinas. Después, FilMaNH no vuelve a descontar hasta
  que hagas clic en **Descontar**.

#### Si algo no cuadra

**Sin descontar – elige una bobina.** FilMaNH no sabe de qué bobina debe descontar. O no había ninguna registrada en
la ranura, o se puso después de la impresión. Elige la correcta y haz clic en **Descontar**.

**Descontado de la bobina equivocada.** En el menú **…**, **Revertir consumo**, elige la bobina correcta y luego
**Descontar**. Puede pasar con impresoras más antiguas, como la P1S y la A1 mini. Solo indican al empezar de qué
ranura imprimen. Si FilMaNH aún no estaba abierto, toma la bobina registrada con el mismo material y el mismo color.

**Archivo de impresión no disponible.** Con **Introducir consumo …** pones tú la bobina y los gramos. No hace falta
esperar: el botón ya está ahí mientras FilMaNH sigue buscando hasta 15 minutos después de la impresión. En las bobinas
Bambu, FilMaNH propone una cantidad a partir de la lectura RFID, pero es aproximada. **Volver a buscar el archivo** en
el menú **…** lo intenta otra vez. Si ya hiciste antes la misma impresión, FilMaNH toma los datos de entonces y
descuenta por sí solo. Para ello deben coincidir el nombre, el número de capas y la duración.

**El archivo de impresión falta siempre.** Puede que la impresora no guarde los archivos enviados en la memoria USB o
la tarjeta. En la X1, la P2S y la serie H2 es un interruptor de Bambu Studio: **Dispositivo › Opciones de impresión ›
Almacene los archivos enviados en un almacenamiento externo**. Si está desactivado, lo indica la página de la
impresora.

**La bobina se agotó.** Si la impresora la da por agotada, FilMaNH la pone a 0 g y la quita de la ranura. El resto de
la impresión lo descuenta de la siguiente: la bobina de reserva del AMS o la que cargues y asignes. Si la bobina vacía
aún muestra restante, usa **Poner restante a 0**.

**Bobina cambiada durante la impresión.** El filamento aparece entonces por tramos, cada bobina con sus capas. Cada
tramo se descuenta por separado.

**Objetos omitidos.** Aun así se descuenta la cantidad completa del archivo de impresión. Pesa la bobina una vez y las
existencias vuelven a cuadrar.

**La impresión se canceló.** El motivo está arriba, y todos los errores de la impresora en **Mensajes de la
impresora**.

### Fin desconocido

![Fin desconocido](images/16-druck-offen.png)

A veces FilMaNH no sabe cómo terminó una impresión, por ejemplo porque el ordenador estaba apagado. Entonces te
pregunta: **Impresión terminada** o **Cancelada …** con la capa. Después se descuenta. Si solo encontró la impresión
como archivo en la tarjeta de memoria, también está **No se imprimió**.

Para que ocurra pocas veces, deja FilMaNH abierto en segundo plano. En las impresoras Bambu, las impresiones hechas
por completo sin FilMaNH solo se encuentran a través de la tarjeta de memoria o la memoria USB de la impresora. Si no
hay ninguna de las dos, lo indica la página de la impresora.

## 10. Proyectos

![Proyectos](images/17a-projekte.png)

Un proyecto reúne impresiones que van juntas, por ejemplo todas las piezas de una lámpara. Ves de un vistazo el
filamento, el tiempo y los costos, y además obtienes un precio de venta.

**Nuevo proyecto** crea uno. Añades impresiones con **Añadir impresiones** o eliges el proyecto en la propia
impresión.

![Proyecto](images/17b-projekt.png)

**Piezas compradas** es todo lo que no sale de la impresora: tira LED, tornillos, envío. Con **Añadir pieza comprada**
introduces el nombre, la cantidad y el precio por unidad. Las fotos de la pieza o del recibo las arrastras a la fila.
**Costos totales** suma las impresiones y las piezas compradas.

**El precio de venta** se calcula así:

1. costos de impresión: material, electricidad y máquina
2. más tu **Mano de obra** por la tarifa por hora
3. más el **Recargo por impresiones fallidas**. Si en el proyecto ya hay impresiones fallidas, sus costos ya están
   incluidos y el recargo se reduce en esa medida.
4. más el **Margen**, tu ganancia

Las piezas compradas se suman sin el recargo por impresiones fallidas. Solo llevan margen si marcas la casilla; en el
envío, por ejemplo, la dejas sin marcar. La tarifa por hora y los valores predeterminados están en [Ajustes ›
Costos](#costos). El margen lo puedes cambiar en cada proyecto.

**Qué hacer con él:** **Presupuesto** y **Factura** crean un borrador con este precio, **Guardar como artículo …** lo
convierte en un [artículo](#artículos). **Imprimir …** saca un resumen en A4, **CSV** exporta las impresiones.

**¿Terminado?** **Finalizar** aparta el proyecto, **Reabrir** lo recupera. **Eliminar proyecto** quita solo el
proyecto y sus fotos. Las impresiones se quedan.

## 11. Modelos

![Modelos](images/17-modelle.png)

Tu catálogo: todos los modelos de tu disco duro en un solo lugar, con imagen. En los archivos laminados ves enseguida
cuánto dura la impresión y si alcanza el filamento. También está lo que ya has impreso.

**Añadir modelos:** arrastra carpetas o archivos a la ventana o haz clic en **Añadir …**. FilMaNH lee 3MF, STL, STEP y
OBJ. **Los archivos se quedan donde están.** FilMaNH no mueve ni borra nada allí por su cuenta.

- **Usar las subcarpetas como colecciones** convierte cada subcarpeta en una colección.
- **Añadir automáticamente los archivos nuevos de la carpeta** lo comprueba al abrir FilMaNH y cada diez minutos. Para
  hacerlo enseguida, ve abajo a **Carpetas** y usa **Buscar ahora** en el menú **…**. **Quitar del catálogo** quita
  ahí solo la entrada, la carpeta se queda.
- Los archivos que solo están en iCloud u OneDrive aparecen en el catálogo, pero no se descargan. Su imagen aparece en
  cuanto están en el ordenador.

**Encontrar:** arriba hay filtros como **Favoritos**, **Quiero imprimir**, **Nunca impreso** y **Hay filamento
suficiente**, y encima están tus **Colecciones**. Con un clic derecho en un modelo lo marcas, lo pones en una
colección, lo planificas o lo ocultas. **Seleccionar varios** lo hace con muchos a la vez.

![Modelo](images/18-modell.png)

**Abrir un modelo:** a la izquierda están la imagen, las etiquetas, la nota y la procedencia, por ejemplo el enlace a
la página de la que viene. A la derecha están tus impresiones de ese modelo con costos y duración.

- **Imprimir** muestra cada archivo laminado. **Planificar …** lo pone en el [plan de
  impresión](#8-plan-de-impresión), **Abrir en el slicer** lo abre. Los archivos sin laminar todavía no tienen tiempo
  de impresión ni costos.
- **Archivos** admite más archivos, p. ej. el proyecto del slicer. FilMaNH guarda una copia de los que adjuntas. Lo
  que has tenido abierto hace poco en el slicer te lo propone para **Adjuntar**.
- En el menú **…**, **Combinar con otro modelo** junta dos versiones. **Separar** quita una impresión que no
  corresponde.

En la estación y en las apps para móvil ves el catálogo, marcas modelos y los planificas. Añadir y ordenar se hace en
el ordenador.

### Reparar modelos defectuosos

![Reparar un modelo](images/18b-reparieren.png)

Algunos modelos de internet tienen agujeros u otros errores. FilMaNH comprueba los archivos STL y 3MF y muestra en el
catálogo lo que molestaría al laminar, p. ej. **3 agujeros**. El filtro **Defectuosos** los lista todos. **Pequeños
errores, imprimible** lo puedes ignorar.

1. Abre el modelo y haz clic en **Reparar …** junto al archivo.
2. Compara antes y después. Al arrastrar giran las dos vistas, la rueda del ratón amplía.
3. **Guardar** deja un archivo nuevo junto al original, p. ej. «Rubber duck reparado.stl». El original se queda como
   está.

Si falta mucho, p. ej. la parte trasera de un escaneo 3D, FilMaNH estima la superficie y la muestra en naranja. En ese
caso, mira bien el resultado.

Los proyectos 3MF conservan las placas, la pintura y los ajustes. Solo los proyectos de PrusaSlicer se convierten en
un STL. La reparación se hace en tu ordenador, no se sube nada.

### Modelos duplicados

![Modelos duplicados](images/18c-doppelte.png)

Si el mismo modelo está varias veces en el disco, en el catálogo aparece el filtro **Duplicados**. Un clic muestra lo
que está repetido:

- **Mismo archivo**: el contenido es exactamente igual. **Mover a la papelera …** retira el archivo sobrante después
  de preguntarte. Antes, FilMaNH vuelve a comparar los dos, y siempre queda un archivo.
- **Misma forma**: el mismo modelo está dos veces en el catálogo, p. ej. como STL y como 3MF. **Fusionar …** los
  convierte en una sola entrada, los dos archivos se quedan. **Dejar separados** oculta el aviso.

## 12. Estadísticas

![Estadísticas](images/19-auswertung.png)

¿Adónde va el filamento y cuánto cuesta? Arriba eliges la impresora y el período. Si en **Costos por mes** haces clic
en un mes, toda la página muestra solo ese mes. **Atrás** te saca de ahí.

- **Indicadores** comparan con el período anterior. **Desperdicio** son las impresiones canceladas después de la
  primera capa o que tú has marcado como desperdicio. **Desperdicio de purga** es el filamento que se pierde en los
  cambios de color, incluida la torre de purga.
- **En qué se va el dinero** reparte los costos: material, desperdicio de purga, electricidad y máquina.
- **Por material**, **Por impresora**, los **Modelos** más caros y **Desperdicio de purga por modelo** muestran dónde
  merece la pena ahorrar.

![Colores y horarios de impresión](images/19b-auswertung-zeiten.png)

- **Colores:** lo que más imprimes. Cuantos más gramos, más ancho.
- **Cuándo se imprime:** horas de impresión por día de la semana y hora, además de la **Utilización** de cada
  impresora.
- **Motivos de cancelación:** los mensajes más frecuentes de las impresiones canceladas.

![Humedad y estimación](images/19c-auswertung-feuchte.png)

- **Humedad e impresiones fallidas:** ¿fallan más impresiones con el filamento húmedo? La respuesta aparece a partir
  de 20 impresiones con medición del AMS. Puedes desactivarlo en Ajustes › Seguimiento.
- **Estimación y realidad:** cuánto se equivoca el slicer en el tiempo y en el peso.
- **Inventario:** cuánto valen tus existencias, qué bobinas no ha tocado nadie desde hace más de 6 meses y cuáles
  llevan más de 60 días abiertas y sin secar. Siempre vale para hoy, sea cual sea el período elegido.

Las impresiones anteriores que has tomado de la tarjeta de memoria no cuentan aquí.

## 13. Compras

![Compras](images/20-einkauf.png)

Para que no te quedes sin filamento a mitad de un proyecto: fija para un filamento un **Stock mínimo** en bobinas,
aquí o en Bobina › Editar.

- **Reponer:** filamentos por debajo de su stock mínimo, con la tienda y el último precio. Las bobinas casi vacías no
  cuentan como existencias. **Comprada** crea enseguida la bobina nueva, **Copiar lista** copia la lista para
  llevarla.
- **Se acaban pronto** muestra filamentos que, con tu consumo de los últimos 90 días, no llegan a 4 semanas, aunque no
  tengan stock mínimo.
- **Casi vacías, sin stock mínimo:** aquí lo introduces directamente.

## 14. Ventas

Si vendes impresiones, aquí haces presupuestos y facturas, controlas los pagos y preparas los impuestos. Está pensado
para empresas de Alemania y Austria. Cada factura es a la vez una factura electrónica (ZUGFeRD, perfil EN 16931): un
PDF para leer, con datos incrustados para los programas de contabilidad.

FilMaNH crea los documentos y prepara las cifras. La contabilidad y la declaración de impuestos siguen siendo cosa
tuya o de tu asesor fiscal.

### La primera factura

1. **Introduce tu empresa:** Ajustes › **Empresa**. Con el nombre aparece **Ventas** en la barra lateral.
2. **Comprueba el número:** si hasta ahora facturabas con otro programa, introduce en **Números** el siguiente número
   libre.
3. **Crea la factura:** en **Facturas**, haz clic en **+**. Escribe el nombre del cliente y después lo que vendes, la
   cantidad y el precio. A la derecha ves el PDF terminado.
4. **Emítela:** a partir de ahora la factura tiene su número y ya no se puede cambiar.
5. **Envíala:** con **Correo electrónico** o como **PDF**. Cuando llegue el dinero, haz clic en **Pagada …**.

Para encargos más grandes merece la pena un [pedido](#pedidos). Lo mantiene todo junto, desde el presupuesto, las
impresiones y el albarán hasta el pago. Si vendes siempre lo mismo, crea [artículos](#artículos) para ello.

También puedes ver facturas, registrar pagos y marcar seguimientos como hechos en el [iPhone](iphone.md), en
[Android](android.md) y en la [estación](station.md).

### Empresa

![Empresa](images/32-einst-firma.png)

Ajustes › **Empresa** contiene todo lo que aparece en tus documentos. A la derecha ves una factura de ejemplo con esos
datos.

- **Dirección y contacto:** nombre, titular o administrador, dirección, Registro Mercantil.
- **Impuestos:** **Régimen de pequeñas empresas** o **Con IVA**, además del número fiscal y el NIF-IVA. Lo demás que
  se ajusta con IVA está en [Impuestos](#impuestos).
- **Banco y PayPal:** el IBAN aparece en cada factura, junto a un GiroCode que escanean las apps bancarias. En **Otras
  cuentas** introduces, p. ej., una cuenta de ahorro.
- **Membrete:** logotipo (PNG, JPG o SVG) y color. El [papel de carta](#papel-de-carta) ofrece más opciones de diseño.
- **Números:** el próximo número de cada tipo de documento. **Cambiar …** fija el formato, p. ej. RE-2026-0001, y si
  la numeración empieza de nuevo cada año, cada mes o nunca. FilMaNH anota cada cambio; es tu prueba de un salto en la
  numeración.
- **Predeterminados:** idioma, plazo de pago, descuento por pronto pago, validez de los presupuestos, plazo de
  reclamación y gastos de reclamación para documentos nuevos.
- **Precios con IVA para particulares:** los documentos nuevos para particulares empiezan con precios con IVA
  incluido.
- **Aviso de mora para particulares** (solo Alemania): con esta frase en la factura, también los particulares incurren
  en mora 30 días después del vencimiento, sin aviso de pago (§ 286 apdo. 3 BGB).

### Correo electrónico

FilMaNH puede enviar directamente documentos y avisos de pago. Para ello introduces tu buzón en **Ajustes › Correo
electrónico**. Sin buzón se abre tu programa de correo.

Casi siempre bastan la dirección de correo y la contraseña; el **Servidor de correo** lo encuentra FilMaNH por sí
solo. Mándate después una prueba con **Enviar correo de prueba**.

- Algunos proveedores exigen una contraseña propia para programas de correo (contraseña de aplicación), por ejemplo
  Gmail, iCloud y Yahoo.
- Las direcciones de Outlook.com y Hotmail no funcionan. Microsoft ya no acepta contraseñas para ellas.
- **Remitente según el uso:** las facturas, los avisos de pago, los presupuestos y el contacto pueden tener su propio
  remitente. Si está vacío, se usa el buzón de arriba.
- **Guardar una copia en «Enviados»** guarda cada mensaje también en tu buzón. FilMaNH nunca descarga correos.

Antes de enviar ves siempre el mensaje terminado y puedes cambiarlo todo. Solo **Enviar** lo manda. La contraseña se
guarda en el llavero del ordenador. Si una estación es el dispositivo principal, envía ella los mensajes y guarda la
contraseña cifrada.

### Clientes

![Clientes](images/34-kunden.png)

**+** crea un cliente, un doble clic lo edita. Empresas, particulares, archivo y etiquetas los filtras arriba. El
campo de búsqueda encuentra cualquier dato, también personas de contacto y NIF-IVA.

![Editar cliente](images/41-kunde-bearbeiten.png)

- **Cliente:** empresa o particular, dirección y contacto. Los organismos públicos de Alemania necesitan la
  **Leitweg-ID**. Si no introduces un número de cliente, lo asigna FilMaNH.
- **Persona de contacto** (en empresas): el **Contacto principal** aparece en los documentos nuevos y en el saludo.
- **Direcciones de entrega:** la marcada con **Predeterminada para nuevos documentos** entra sola en el documento.
- **Condiciones:** lo que has acordado con este cliente, como plazo de pago, descuento por pronto pago, descuento,
  neto o bruto. Los documentos nuevos lo adoptan.
- **Nota:** solo para ti.

Algunas condiciones tienen su miga:

- **Forma de pago Domiciliación** incluye el mandato SEPA del cliente en las facturas nuevas, sin descuento por pronto
  pago, ver [Domiciliaciones](#domiciliaciones).
- **Envío** recuerda si el cliente quiere correo postal, correo electrónico o **Correo con XRechnung**, y resalta en
  el documento el botón correspondiente.
- **Correo para facturas** y **Copia a** valen para facturas, facturas rectificativas, avisos de pago y extractos de
  cuenta. Todo lo demás va a la persona de contacto.
- **Saludo de la carta:** FilMaNH lo forma solo, p. ej. «Estimada Sra. García:». Solo escribes algo si quieres que sea
  distinto.
- **Bloqueo de reclamaciones** excluye al cliente de las reclamaciones, si quieres hasta una fecha.

**Comprobar el NIF-IVA:** **Comprobar** pregunta al servicio VIES de la UE si el número es válido. Solo cuando haces
clic; entonces se envían a la UE ese número y el tuyo. Con NIF-IVA propio recibes un **Número de confirmación** como
prueba.

**Traer clientes:** en el menú **…** de arriba, **Importar …** lee un archivo CSV (p. ej. de Lexware Office, sevdesk o
Excel) o una vCard. En la **Vista previa** ves lo que llega. Los clientes que ya existen se omiten, salvo que los
marques. Exportar funciona ahí mismo.

**¿Creado dos veces?** **Fusionar …** en el menú **…** del cliente pasa los documentos, los pedidos y todo lo demás al
correcto y elimina el duplicado. Por lo demás, los clientes con documentos solo se pueden archivar.

### Ficha del cliente

![Ficha del cliente](images/39-kundenakte.png)

Haz clic en un cliente y a la derecha aparece su historia: facturación, importes pendientes, lo rápido que paga,
además de personas de contacto, pedidos, documentos y pagos. Un clic abre cada entrada. El **Registro de cambios**
anota cuándo se cambió cada dato.

**Actividades:** anota llamadas, correos y reuniones con **+**. Un **Seguimiento** te avisa un día concreto. Cuando
vence, también aparece en el resumen, en **Pendiente**.

**Cuentas conocidas:** FilMaNH recuerda desde qué IBAN paga un cliente y lo reconoce por ella en el siguiente
extracto. **Olvidar** quita una.

**Extracto de cuenta …** (menú **…**) reúne las facturas del cliente en tu papel de carta. **Partidas abiertas**
muestra lo que queda por pagar; **Período**, todos los movimientos con saldo. Lo guardas como PDF o lo envías por
correo. Los documentos en otra moneda no se incluyen.

**Protección de datos:** también está en el menú **…**.

- **Exportar datos personales …** (Art. 15 DSGVO): todos los datos y documentos del cliente en un ZIP, junto con un
  texto con la información obligatoria.
- **Bloquear (protección de datos) …:** si un cliente quiere que lo borres pero aún debes conservar sus documentos,
  esto borra al instante todo lo que no está en ellos. El resto queda bloqueado en el archivo hasta que venza el
  plazo. **Levantar bloqueo** lo libera, pero lo borrado no vuelve.
- **Anonimizar …:** solo cuando han vencido todos los plazos de conservación. Entonces desaparecen para siempre los
  documentos, los pagos y el registro; solo queda el número de cliente. Los plazos están en [Archivo](#archivo).
- **Eliminar …:** solo para clientes sin documentos emitidos.

### Artículos

![Artículos](images/42-artikel.png)

Lo que vendes a menudo lo creas con **+** como artículo: nombre, precio, unidad y listo. Si más tarde escribes en un
documento su nombre, su número o su EAN, FilMaNH lo adopta todo.

- **Precios escalonados:** a partir de cierta cantidad vale otro precio. En el documento se adapta a la cantidad
  mientras no lo cambies tú.
- **Coste por unidad:** con él FilMaNH calcula el **Margen**. Si el precio está por debajo del costo, pone **por
  debajo del coste**. **Revisión de precio** significa que no se alcanza el margen de Ajustes › Costos.
- **EAN, código arancelario, país de origen:** para la factura electrónica y la aduana.

**A partir de un proyecto:** **Guardar como artículo …** en el proyecto adopta el precio de venta y el costo propio
por unidad. Después, los costos siguen al proyecto por sí solos, por ejemplo si se añaden impresiones. Espera a que
todas las impresiones estén descontadas y todas las bobinas tengan precio. Si no, faltan costos y el precio sale
demasiado bajo.

**A partir de una lista:** **Importar …** en el menú **…** de arriba lee un archivo CSV. Solo la columna **Nombre** es
obligatoria. Los precios escalonados van como «cantidad: precio», varios separados por «|», p. ej. «10: 11,50 | 50:
10». La **Vista previa** muestra lo que no se puede leer. Los artículos que ya existen se omiten, salvo que los
marques.

Los artículos que figuran en un documento no se pueden eliminar, solo archivar. FilMaNH ya no los propone.

#### Existencias y ubicación

![Artículo con existencias](images/63-artikel-bestand.png)

¿Imprimes para tener en stock? Abre el artículo y haz clic en **Llevar existencias …**. Así FilMaNH sabe cuántos hay
terminados y dónde están. Para servicios, simplemente no lo actives.

- **Retirar …** y **Añadir al almacén …** cambian las existencias, **Contar …** las fija en la cantidad contada. ¿Te
  has equivocado? En el **Historial**, **Deshacer** anula un movimiento.
- **Ubicación en almacén** y **Stock mínimo** se cambian con un clic.

**FilMaNH anota muchas cosas por sí solo:**

- Una impresión terminada entra en el almacén si su archivo de impresión está vinculado al artículo. Las impresiones
  canceladas y el descarte no cuentan. Puedes desactivarlo con **Añadir al almacén las impresiones terminadas**.
- Un albarán emitido retira los artículos; una factura, solo lo que ningún albarán ha recogido todavía. Una anulación
  los devuelve.
- Si no hay existencias suficientes, puedes emitir igualmente. Entonces quedan en negativo.

**Reimprimir:** con **Vincular archivo de impresión …** le dices a FilMaNH qué archivo corresponde al artículo y
cuántas unidades salen de una impresión. Si las existencias bajan del mínimo, el artículo aparece en **Reimprimir**.
**Planificar …** pone en el [plan de impresión](#8-plan-de-impresión) tantas impresiones como hagan falta para que
vuelva a alcanzar.

**Etiqueta …** imprime el nombre y el número y, si quieres, el precio, la ubicación, un código QR y un código de
barras. Quien escanea el código en el ordenador, en la estación o con el móvil llega al artículo. Las impresoras y las
plantillas son las mismas que en las [bobinas](#etiquetas).

![Etiqueta para un artículo](images/64-artikel-etikett.png)

### Pedidos

![Pedidos](images/43-auftraege.png)

Un pedido reúne todo lo que pertenece a un encargo: presupuesto, impresiones, albarán, factura, tiempo de trabajo y
archivos. En todo momento ves qué está listo, qué falta por entregar y qué falta por facturar.

**+** crea un pedido; bastan el título, el cliente y la fecha de entrega. Una **Prioridad** destaca los urgentes. Si
ya has emitido un presupuesto, **Crear pedido** en su menú **…** lo convierte en un pedido. Las partidas opcionales y
alternativas no pasan.

La lista está ordenada por fecha de entrega, las fechas superadas aparecen en rojo. Arriba hay cuatro cifras:

- **Cartera de pedidos:** lo que aún puedes facturar por pedidos encargados
- **En perspectiva:** el valor de tus consultas y presupuestos
- **Cobros pendientes:** lo que los clientes todavía te deben
- **Plazo vencido:** lo que urge

Un pedido solo se puede eliminar mientras no haya ningún documento emitido. Si no, lo marcas con un clic derecho como
cancelado o perdido.

#### En el pedido

![Pedido](images/44-auftrag.png)

Cada cambio se guarda al momento. En **Líneas** está lo que ha encargado el cliente. Dos barras muestran en cada línea
cuánto se ha entregado y cuánto se ha facturado. Si llevas [existencias](#existencias-y-ubicación) de un artículo, ves
también lo que hay en el almacén y lo que falta. **Planificar …** imprime el resto.

**El estado avanza solo.** No tienes que actualizarlo, sigue a los documentos, las impresiones y los tiempos:

| Estado | Qué ha pasado |
|---|---|
| **Consulta** | todavía no se ha emitido ningún documento |
| **Presupuestado** | se ha emitido un presupuesto |
| **Encargado** | presupuesto aceptado, confirmación de pedido o primera factura emitida |
| **En curso** | se ha impreso, se ha registrado tiempo o se ha entregado o facturado una parte |
| **Terminado** | todos los proyectos del pedido están finalizados |
| **Entregado** | todas las líneas están entregadas |
| **Facturado** | todas las líneas están facturadas |
| **Pagada** | todo está facturado y no queda ninguna factura pendiente |
| **Perdido** | todos los presupuestos están rechazados |

Un clic en el estado lo fija a mano, también en **Anulada**. Un punto detrás lo indica. **Estado según los
documentos** hace que vuelva a avanzar solo.

Sin líneas, el **Valor del pedido** toma la confirmación de pedido o el presupuesto más reciente que no esté
rechazado.

#### Documentos a partir del pedido

**Documento** crea el siguiente borrador y lo rellena con lo que aún está pendiente:

- **Presupuesto** y **Confirmación de pedido:** todas las líneas
- **Albarán:** lo que aún no se ha entregado
- **Factura por lo pendiente** y **Factura proforma:** lo que aún no se ha facturado
- **Factura de anticipo …:** una proporción (se propone el 30 %) o un importe fijo
- **Factura parcial …:** las líneas que marques
- **Factura final:** el resto, con los anticipos ya descontados. Tras un anticipo, **Factura por lo pendiente** también
  la crea.

El cliente, el número de pedido del cliente, la dirección de entrega y el proyecto pasan también. Si ya has hecho
documentos sin pedido, los añades con **Asignar documentos …** en el menú **…**. Cuentan en los totales, pero no
cambian el avance de las líneas. **Registrar factura recibida** asigna un gasto al pedido.

#### Producción y tiempos

**Producción** muestra los [proyectos](#10-proyectos) del pedido y lo avanzadas que van sus impresiones. **Crear
proyecto** empieza uno nuevo, **Asignar proyecto …** toma uno que ya existe. Cuando las primeras piezas están listas,
pone **Entrega parcial posible**.

**Tiempos:** escribe la actividad y haz clic en **Iniciar**. El cronómetro sigue aunque cierres FilMaNH. **Detener**
redondea a minutos completos hacia arriba. ¿Se te ha olvidado? **Registrar tiempo** lo añade después.

**Facturar** convierte todos los tiempos facturables pendientes en una factura en borrador, con una línea por
actividad. Si eliminas el borrador, los tiempos vuelven a quedar pendientes.

#### Acabado

![Acabado](images/44b-nacharbeit.png)

Después de imprimir suele quedar trabajo: quitar soportes, lijar, revisar, embalar. **Acabado …**, debajo de las
líneas, fija qué hay que hacer en cada línea. **Recordar en el artículo para futuros pedidos** añade los pasos solos
en el próximo pedido.

Un clic en un paso lo marca para todas las unidades, otro clic lo deshace. Con el botón derecho introduces solo una
parte, p. ej. 12 de 25. El pedido no pasa a **Terminado** hasta que todos los pasos están hechos. También puedes
marcarlos en la Station y con el móvil.

#### Fechas en el calendario

**Añadir al calendario** pasa una fecha al calendario de tu ordenador. El icono del calendario está junto a la fecha
de entrega de un pedido y en cada seguimiento abierto de la ficha del cliente. En las facturas pendientes, **Añadir al
calendario** está en el menú **…** y anota el día del vencimiento.

Tu calendario muestra la entrada y tú la confirmas. Si la fecha cambia más tarde, vuelve a hacer clic y borra la
entrada antigua si sigue ahí. Cuando la fecha ha pasado, el botón desaparece. Con el móvil funciona igual.

#### Poscálculo

![Poscálculo](images/45-nachkalkulation.png)

¿Ha merecido la pena el pedido? **Poscálculo** compara **Plan** y **Real**:

- **Margen de contribución I:** ingresos menos material, electricidad, máquina, piezas compradas y facturas recibidas
- **Margen de contribución II:** a eso se le resta además tu trabajo, con la **Tarifa por hora de tu trabajo** de los
  ajustes
- **Margen:** lo que queda de los ingresos

**Costes por encima del plan** aparece al superar el plan en más de un 10 %. Si pone **Incompleto**, no todas las
impresiones están descontadas o una bobina no tiene precio. Solo hay costos planeados si cada línea es un artículo con
costos.

#### Archivos e historial

**Archivos** admite planos, modelos 3D, fotos o el pedido del cliente, hasta 25 MB por archivo. Están en cada copia de
seguridad. El **Historial** anota qué pasó y cuándo, y no se puede cambiar.

#### Factura recapitulativa

Varios albaranes, una factura: en **Presupuestos**, haz clic derecho en un albarán emitido y elige **Factura
recapitulativa …**. Marca los albaranes que deben ir juntos, también de otros pedidos del mismo cliente. **Crear
factura** hace con ellos un borrador, ordenado por albaranes. Después llevan la marca **facturado**. Si eliminas o
anulas la factura, vuelven a quedar pendientes.

#### Trazabilidad del material

¿Tu cliente necesita una prueba de con qué se imprimió? Para albaranes de un pedido o proyecto, FilMaNH lista por cada
impresión la pieza, la fecha, la impresora, el material, el color, la bobina y el **Lote**. En el borrador,
**Adjuntar** la añade al albarán y **Guardar …** la guarda como PDF. En el albarán emitido la encuentras en el menú
**…**. El lote viene de los datos de tu bobina.

### Presupuestos y facturas

![Facturas](images/35-rechnungen.png)

**Presupuestos** contiene todo lo anterior a la factura: presupuestos, confirmaciones de pedido, albaranes y facturas
proforma. **Facturas** contiene facturas, rectificativas y series. **+** crea un documento, un clic derecho muestra lo
que se puede hacer con él. **Por reclamar** muestra las facturas vencidas cuyo último plazo de reclamación también ha
pasado.

#### Borrador

![Nueva factura](images/36-rechnung.png)

Un documento nuevo es un **Borrador**. Se guarda mientras escribes, a la derecha ves el PDF. Puedes cambiarlo o
eliminarlo en cualquier momento.

- **Cliente:** escribe el nombre, el número o la localidad. Si es nuevo, lo creas ahí mismo. **Sin ficha de cliente**
  escribe la dirección solo en este documento. Con el cliente vienen sus condiciones.
- **Fecha:** las facturas llevan siempre el día en que las emites. **Fecha de prestación** es un día o un período.
- **Pago:** **Pendiente** con plazo de pago y, si quieres, descuento por pronto pago. Si el cliente ya ha pagado,
  elige cómo; la factura confirma entonces el cobro.
- **Impuestos:** FilMaNH elige el caso fiscal según el país y el NIF-IVA y escribe la mención adecuada en el
  documento, p. ej. en entregas a la UE, inversión del sujeto pasivo o exportación. La mercancía a países de fuera de
  la UE, también a Suiza, es una exportación. Para servicios puros a esos países, p. ej. un diseño, elige **Servicio
  fuera de la UE, no sujeto a IVA**.
- **Precios:** **Neto** o **Bruto**. Al cambiar, FilMaNH convierte los precios.

**¿Pagada en efectivo?** FilMaNH no es una caja registradora ni lleva libro de caja. Los cobros en efectivo los
registras en tu caja. La factura solo deja constancia de que el dinero ha llegado allí.

#### Líneas

![Presupuesto con título y partida opcional](images/46-angebot-positionen.png)

Al escribir, FilMaNH propone artículos y líneas anteriores; ↓ e Intro los adoptan. Intro en el precio de la última
línea empieza la siguiente.

El menú **…** junto a cada línea ofrece más:

- **Descuento, número de artículo …:** descuento solo para esta línea, además de datos para la factura electrónica y
  la aduana. Un **Descuento** bajo los totales vale para todo el documento.
- **Título, texto, subtotal, salto de página:** ordenan los documentos largos.
- **Partida opcional** (adicional, si se desea) y **Partida alternativa** (en lugar de otra): solo en el presupuesto.
  El cliente ve el precio, pero no cuentan en el total. Si conviertes el presupuesto en factura, FilMaNH pregunta
  cuáles se incluyen.
- **Guardar como artículo …:** recuerda la línea para la próxima vez.

**Textos:** la introducción y el cierre vienen de las [plantillas de texto](#plantillas-de-texto) y se pueden cambiar
en el documento.

#### Más datos

**Añadir datos**, bajo los textos, incorpora lo que no necesita cada documento:

- **Dirección de entrega**, si es distinta
- **Referencias:** número de pedido, proyecto, contrato o albarán
- **Moneda extranjera:** moneda y tipo de cambio con su origen. El IVA aparece entonces también en euros en el
  documento (§ 16 apdo. 6 UStG). El GiroCode, la domiciliación y la factura de importe reducido solo existen en euros.
- **Adeudo directo SEPA**, ver [Domiciliaciones](#domiciliaciones)
- **Envío y aduana:** forma de envío, número de seguimiento, peso, Incoterms, número EORI
- **Anexos:** PDF, imágenes, CSV, XLSX u ODS. Como máximo 20 archivos, de 10 MB cada uno y 20 MB en total. Después van
  dentro del PDF y de la factura electrónica.

#### Anticipo y factura final

En los pedidos grandes facturas por etapas. En el borrador eliges el **Tipo**; a partir de un
[pedido](#documentos-a-partir-del-pedido), estas facturas se crean directamente.

- **Factura de anticipo:** dinero antes de la prestación.
- **Factura parcial:** por una parte que ya está lista. En la factura final no se descuenta.
- **Factura final:** **Descontar anticipo …** resta los anticipos con número, fecha e impuesto. **Importe pendiente**
  indica lo que queda.

#### Factura proforma y albarán

**Factura proforma:** para la aduana, no para pagar. Tiene su propio número y no lleva factura electrónica. Rellena
**Envío y aduana** y, en cada línea, el código arancelario y el origen.

**Albarán:** líneas y cantidades sin precios. Si has puesto precios en el borrador, los adopta más tarde la factura.

#### Emitir

**Antes de emitir** lista lo que aún falta, p. ej. el NIF-IVA en una entrega a la UE.

**Emitir** muestra el número, el destinatario, la fecha y el importe para que los compruebes. Después el documento
queda fijo: no se puede cambiar ni eliminar, y el PDF se queda como está. Si te has equivocado, usa [Anular](#anular).

Las **facturas de importe reducido** de hasta 250 € brutos (Austria: 400 €) no necesitan destinatario. Sin él no
contienen factura electrónica. Esto solo vale en euros y solo con IVA o en régimen de pequeñas empresas, no para
entregas exentas al extranjero, facturas finales, domiciliaciones ni ventas a distancia.

#### Documentos emitidos

- **PDF** guarda el documento.
- **Correo electrónico** abre el mensaje terminado con el PDF adjunto. Los organismos públicos y los clientes con
  **Correo con XRechnung** reciben además la XRechnung.
- **Pagada …** registra el [pago](#pagos-en-la-factura), también por partes.
- **Reclamar pago …** aparece en cuanto una factura está vencida, ver [Avisos de pago](#avisos-de-pago).

En el menú **…** conviertes un documento en el siguiente: el presupuesto en una confirmación de pedido o una factura,
la factura en un albarán. Ahí encuentras también **Copia como borrador**, **Guardar XRechnung …** y, en presupuestos,
**Aceptado** y **Rechazado**. Si emites una confirmación de pedido o una factura a partir de un presupuesto, este
queda aceptado por sí solo.

El **Historial** muestra cuándo se emitió, envió, pagó o reclamó el documento. **Conservar hasta** indica el fin del
plazo legal, ver [Archivo](#archivo).

### Anular

Los documentos emitidos nunca se eliminan y sus números siguen sin huecos. En su lugar está **Anular** en el menú
**…**.

- **Factura:** FilMaNH emite al instante una factura rectificativa por el importe total. Si el cliente ya ha pagado,
  eso figura en ella como reembolso. **Reembolsada …** registra que has devuelto el dinero.
- **¿Solo está mal una parte?** **Crear factura rectificativa** en el menú **…** corrige líneas sueltas.
- **Factura de anticipo:** si una factura final ya la ha descontado, anula primero la final.
- **Presupuesto, confirmación de pedido, albarán y factura proforma** quedan después como **Anulada**. **Reabrir** lo
  deshace.

### Facturas recurrentes

![Serie](images/47-serien.png)

Para todo lo que llega con regularidad, como un contrato de mantenimiento. Lo más rápido es partir de una factura que
ya existe: en el menú **…**, **Crear como recurrente …**. Para empezar en blanco, en **Facturas** haz clic en **+** ›
**Nueva serie …**.

Fija cada cuánto, desde cuándo y hasta cuándo. A la derecha ves las próximas fechas. Lo importante es esta elección:

- **Revisar como borrador:** ves cada factura antes de que salga.
- **Emitir de inmediato:** FilMaNH la emite por sí solo.

Escribe \`{month}\`, \`{quarter}\`, \`{year}\` o \`{service_period}\` en el asunto o en las líneas y FilMaNH pone el período.
«Mantenimiento {month}» pasa a ser «Mantenimiento diciembre 2026».

**Si FilMaNH estaba cerrado,** recupera las fechas perdidas. La dirección y el mandato de domiciliación se toman cada
vez de los datos actuales del cliente. Si algo falla, la factura se queda como borrador o la serie se detiene. El
resumen te avisa de las dos cosas.

En la página de la serie cambias la plantilla y los ajustes. **Crear ahora** adelanta la próxima fecha, **Pausar** se
salta fechas hasta **Reanudar**. Si eliminas la serie, sus facturas se conservan.

### Pagos

![Pagos](images/48-zahlungen.png)

¿Quién ha pagado? La respuesta más rápida la tiene tu extracto bancario. El número junto a **Pagos** en la barra
lateral indica las facturas vencidas que podrías reclamar.

#### Extracto de cuenta

1. Descarga el extracto de tu banca en línea o de PayPal. FilMaNH lee **camt.052, camt.053, camt.054** (XML o ZIP),
   **MT940** y **CSV** de cualquier banco.
2. Haz clic en **Importar extracto …**. Con CSV, FilMaNH te muestra cómo entiende las columnas. Puedes cambiarlo.
3. Para cada movimiento, FilMaNH propone la factura que encaja. **Aceptar … propuestas seguras** asigna de una vez
   todas las que tienen un punto verde.

Aunque dos extractos se solapen, nada entra dos veces. FilMaNH omite los movimientos retenidos.

Así reconoce FilMaNH un pago: por el número de factura, por el importe (también con descuento) y por la cuenta del
cliente. También reconoce pagos agrupados, pagos parciales, pagos en exceso y devoluciones de recibos.

**¿No hay ninguna propuesta que encaje?** **Otra …** o **Asignar …** abre el movimiento. Ahí buscas tú la factura y
dices qué pasa con la diferencia: **El resto queda pendiente**, **Resto como descuento** o **Resto como comisión**.
Los movimientos privados y las comisiones de la cuenta desaparecen con **Ocultar**. **Deshacer asignación**, con clic
derecho, corrige un error.

Si llega una **Devolución de recibo**, FilMaNH anula el pago y la factura vuelve a quedar pendiente.

#### Pagos en la factura

**Pagada …** en la factura registra un pago a mano. Si el cliente paga dentro del plazo de descuento el importe ya
reducido, la factura queda pagada.

No todo es un pago. **Saldar sin pago …** en el menú **…** cierra una factura sin que llegue dinero:

- **Descuento por pronto pago** y **Comisión bancaria** para diferencias pequeñas
- **Descuento**, si le haces una rebaja al cliente
- **Incobrable**, si ya no vas a recibir el dinero

El descuento y el incobrable necesitan un motivo. Con el criterio de devengo, el descuento por pronto pago, el
descuento y el incobrable reducen el IVA del mes en que los registras (§ 17 UStG).

**¿Ha pagado de más?** Aparece como **Saldo a favor del cliente** en la factura. En el menú **…** registras que lo has
devuelto (**Reembolsar saldo …**) o lo usas para otra factura (**Compensar con otra factura …**).

**¿Te has equivocado?** **×** junto al pago lo vuelve a quitar.

#### Partidas abiertas

![Partidas abiertas](images/49-offene-posten.png)

¿Quién te debe qué y desde cuándo? **Partidas abiertas** lo muestra por clientes. Un clic en un tramo de arriba, p.
ej. **31–60 días**, filtra la lista. Con **Fecha de corte** ves la situación de un día anterior, por ejemplo para el
cierre del ejercicio. **PDF** y **CSV** guardan la lista.

#### Domiciliaciones

Con el adeudo directo SEPA cobras tú mismo las facturas. Se configura una vez:

1. Introduce tu **Identificador de acreedor** en Ajustes › **Empresa**. Te lo da el Bundesbank; en Austria, el banco
   nacional. **Antelación del adeudo** fija cuántos días después de la factura se cobra, de fábrica 14.
2. En las **Condiciones** del cliente, pon la forma de pago en domiciliación. En su ficha, en **Mandatos SEPA**, añade
   con **+** el mandato que te ha firmado. Para empresas existe el **Adeudo B2B**. Tras 36 meses sin adeudo, un
   mandato caduca.

A partir de ahí, las facturas nuevas a este cliente llevan la domiciliación solas, sin descuento por pronto pago. La
factura anuncia también el cargo; no necesitas ninguna notificación previa aparte.

Para cobrar, ve a Pagos › **Domiciliaciones**. **Crear fichero de domiciliaciones …** guarda un archivo (pain.008) que
subes a la banca en línea. Si a una factura le falta algo, el motivo está al lado. Si la fecha es demasiado temprana,
FilMaNH toma el siguiente día hábil bancario.

Con **Registrar pagos en la fecha de cobro**, las facturas se dan por pagadas ese día. Sin marcar, FilMaNH espera al
extracto. Si el banco no ha aceptado el archivo, usa **Descartar …**. Los pagos ya registrados se quedan: quítalos en
la factura con **×** y vuelve a cobrar.

### Avisos de pago

![Reclamar pago](images/37-mahnen.png)

Cuando una factura está vencida, **Reclamar pago …** abre una carta ya preparada. FilMaNH propone el nivel, el nuevo
plazo y el texto, desde el amable **Recordatorio de pago** hasta el **Último aviso de pago**. **Crear** archiva el
aviso de forma definitiva; después vas a **PDF** o **Correo electrónico**.

Si el cliente tiene más facturas vencidas, las marcas y todo va en una sola carta.

**Lo que puedes exigir** lo calcula FilMaNH según la ley. Tú decides si lo cobras:

| | Alemania | Austria |
|---|---|---|
| **Intereses de demora** entre empresas | tipo de interés base + 9 puntos (§ 288 BGB) | tipo de interés base + 9,2 puntos (§ 456 UGB) |
| **Intereses de demora** con particulares | tipo de interés base + 5 puntos | 4 % |
| La mora empieza | 30 días después del vencimiento o tras el primer aviso | al día siguiente del vencimiento |
| **Indemnización fija de 40,00 €** | solo entre empresas (§ 288 apdo. 5 BGB) | solo entre empresas (§ 458 UGB) |

- En Alemania, los particulares solo incurren en mora después de un aviso, salvo que la factura lleve el **Aviso de
  mora para particulares** (ver [Empresa](#empresa)).
- **Gastos de reclamación:** a partir del segundo aviso, FilMaNH propone tu valor predeterminado. El primer aviso, con
  el que empieza la mora, no puede costar nada. Los gastos se descuentan de la indemnización fija.
- FilMaNH incluye el tipo de interés base. Si falta uno nuevo, el diálogo te lo dice y la próxima actualización lo
  trae.

**No reclamar a un cliente:** pon un **Bloqueo de reclamaciones** en sus **Condiciones**, si quieres con fecha final.

#### Ciclo de recordatorios

![Ciclo de recordatorios](images/50-mahnlauf.png)

Reclamar todo de una vez: Pagos › **Ciclo de recordatorios** lista las facturas vencidas por clientes. Vienen marcadas
aquellas cuyo último plazo ha pasado.

1. Revisa las marcas. **Una carta por cliente** junta varias facturas.
2. **Crear … recordatorios**.
3. **Guardar todo como PDF …** para imprimir o **Correo electrónico** para cada carta.

Después de un **Último aviso de pago** ya no viene nada marcado. Entonces te ayuda el siguiente paso.

#### Detalle de la deuda

Si alguien no paga a pesar de los avisos, la agencia de cobro, el abogado o el tribunal necesitan un detalle. En
**Clientes**, haz clic derecho en el cliente y elige **Detalle de la deuda …**. FilMaNH suma el importe principal, los
intereses, los gastos de reclamación y la indemnización fija.

**Copiar texto para la reclamación judicial** pone las cifras en el portapapeles, listas para el procedimiento
monitorio en línea.

### Gastos

![Gastos](images/51-ausgaben.png)

Aquí están las facturas que recibes tú: filamento, recambios, electricidad, software. FilMaNH te avisa antes de que
una venza o de que caduque un descuento por pronto pago.

#### Registrar factura recibida

![Factura recibida](images/52-ausgabe.png)

Arrastra la factura a la ventana, como PDF, factura electrónica o foto.

- Las **facturas electrónicas** (XRechnung, ZUGFeRD, Factur-X) las rellena FilMaNH por completo y comprueba los datos
  obligatorios, los totales y el impuesto.
- **Con otros PDF y con fotos** escribes tú los datos. El archivo ya queda adjunto.

Si FilMaNH conoce al proveedor, usa sus valores predeterminados. Los nuevos los crea al **Registrar**. Si algo no
encaja, aparece arriba, por ejemplo si el impuesto no cuadra con el tipo o si ya tienes la factura.

- **Categoría:** por ella se ordena el resultado, p. ej. **Materiales y mercancías** o **Software y suscripciones**.
  Los **Bienes de escaso valor** llegan hasta 800 € netos (Austria: 1.000 €); por encima son **Bienes de inversión**.
- **Caso fiscal:** con **Según el país: …** elige FilMaNH. Las facturas de la UE son una adquisición y necesitan el
  NIF-IVA del proveedor; para todos los demás países toma el § 13b. Si llega mercancía de fuera de la UE, p. ej.
  filamento de China, elige tú mismo **Importación (IVA de importación)**.
- **Importes:** basta un importe, FilMaNH calcula los demás. **Otro tipo o categoría** reparte una factura.
- **Pedido:** con él, la factura cuenta en su [poscálculo](#poscálculo).

El archivo original se guarda sin cambios. A la derecha, FilMaNH muestra la factura electrónica de forma que puedas
leerla. Si el proveedor te ha hecho un abono, marca **Abono del proveedor**. ¿Registrada por error? **Anular …** con
clic derecho, mientras no se haya pagado nada.

#### Proveedores

**Proveedores** muestra a quién le compras cuánto. En **Predeterminados** guardas lo que es igual en cada factura, p.
ej. la categoría, el medio de pago o el descuento por pronto pago. Solo se pueden eliminar sin facturas; si no, usa
**Archivar**.

#### Pagar

Transferir todas las facturas pendientes de una vez: **Pagar** marca las que vencen en los próximos 7 días o cuyo
descuento caduca en ese plazo. **Crear archivo de transferencia …** guarda una transferencia agrupada (pain.001) para
la banca en línea. Antes solo necesitas tu IBAN en los datos de la empresa.

La domiciliación, la tarjeta y PayPal se pagan solos; esas facturas aparecen aparte. **Registrar los pagos en la fecha
de ejecución** funciona como en las [domiciliaciones](#domiciliaciones). **Descartar …** quita aquí también los pagos
que se registraron con el archivo y todavía no están en el extracto.

#### Resultado (criterio de caja)

**Resultado (criterio de caja)** compara ingresos y gastos por mes, según el día del pago. **PDF** lo guarda como
provisional: faltan las amortizaciones, las retiradas privadas, los pagos a Hacienda y los gastos sin factura. No
sustituye a una declaración de impuestos.

### Facturación

![Facturación](images/38-umsatz.png)

**Facturación** muestra cómo va tu año: facturación neta, dinero cobrado, importes pendientes y facturación por
cliente. En régimen de pequeñas empresas ves lo cerca que estás del límite. Solo cuenta tu propia moneda; un aviso
arriba indica los documentos en otra. **CSV** guarda cada tabla.

#### Margen de contribución

![Margen de contribución](images/53-deckungsbeitrag.png)

Facturación no es ganancia. **Margen de contribución** muestra lo que queda después de los costos, por cliente,
artículo o pedido. En los pedidos cuentan los costos reales del [poscálculo](#poscálculo); en lo demás, los costos del
artículo.

Un **!** significa incompleto. Entonces falta, por ejemplo, el precio de una bobina, o una impresión está sin
descontar. Pasa el ratón por encima y verás qué falta.

#### Indicadores

- **Situación actual:** lo que está pendiente, vencido o a punto de vencer. Un clic te lleva allí.
- **Tasa de aceptación:** cuántos de tus presupuestos se aceptan, por número y por valor.
- **Plazo de cobro:** cuánto tardan tus clientes y quién se toma más tiempo.
- **Principales clientes y artículos:** los diez con más facturación.

### Impuestos

![Impuestos](images/54-steuer.png)

FilMaNH calcula tus declaraciones a Hacienda y te recuerda los plazos. **Enviarlas te toca a ti:** pasas los valores a
Mein ELSTER o FinanzOnline o subes allí el archivo.

Antes ajustas en Ajustes › **Empresa** › **Impuestos** lo que vale para ti. Lo sabe tu liquidación de impuestos o tu
asesor fiscal:

- **Criterio de tributación:** **Criterio de devengo** cuenta una factura con la prestación, **Criterio de caja** solo
  con el dinero. Los anticipos cuentan siempre con el pago.
- **Declaración de IVA:** mensual, trimestral o solo anual.
- **Prórroga permanente del plazo** (solo Alemania): cada declaración de IVA, un mes más tarde. Quien declara cada mes
  introduce además el **Pago anticipado especial**; FilMaNH lo descuenta en diciembre.
- **Declaración recapitulativa:** mensual o trimestral, en cuanto tengas un NIF-IVA. En Austria sigue a la UVA.
- **Ventas a distancia en la UE:** para ventas a particulares de otros países de la UE a través de la ventanilla única
  (OSS). FilMaNH calcula entonces con el IVA del país de destino.

#### Plazos

**Plazos** lista todas las declaraciones del año con su estado. Después de enviar una, haces clic en ella en **Marcar
como presentada …**. Si las cifras cambian después, FilMaNH te avisa: **Modificada desde la presentación**. Entonces
envías una declaración rectificada.

| Declaración | Alemania | Austria |
|---|---|---|
| Declaración de IVA (UVA) | día 10 del mes siguiente, con prórroga permanente un mes más tarde | día 15 del segundo mes siguiente |
| solo anual | 31 de julio del año siguiente | |
| Declaración recapitulativa | día 25 del mes siguiente | final del mes siguiente |
| OSS | final del mes siguiente al trimestre | igual |

Si un plazo cae en fin de semana o en un festivo nacional (Austria: también Viernes Santo y 24/12), vale el siguiente
día laborable, menos en OSS. Los festivos regionales no cuentan.

**FilMaNH te avisa de los límites:**

| Límite | Alemania | Austria |
|---|---|---|
| Régimen de pequeñas empresas | 25.000 € el año anterior, 100.000 € en el año en curso | 55.000 €, en el año en curso 60.500 € |
| Criterio de caja | 800.000 € de facturación el año anterior | 110.000 € |
| Declaración de IVA mensual | más de 9.000 € de IVA el año anterior | más de 100.000 € de facturación |
| Declaración de IVA trimestral | más de 2.000 € de IVA el año anterior | |
| Declaración recapitulativa mensual | entregas a la UE de más de 50.000 € en el trimestre | sigue a la UVA |
| Ventas a distancia | 10.000 € | 10.000 € |

En régimen de pequeñas empresas, en lugar de las declaraciones ves tu facturación y el límite.

#### Declaración de IVA

![Declaración de IVA](images/55-voranmeldung.png)

La tabla sigue el formulario, con las mismas casillas. Haz clic en una y ves todos los documentos que hay detrás. El
IVA soportado viene de tus [gastos](#gastos).

- **PDF** y **Lista de documentos** (CSV) sirven para trasladar los datos y archivarlos.
- **Archivo para FinanzOnline** (Austria) guarda la UVA (U30) como XML. Para ello hace falta el número fiscal de 9
  cifras en los datos de la empresa.

#### Declaración recapitulativa

**Recapitulativa** lista las entregas y los servicios a empresas de otros países de la UE, por NIF-IVA y en euros
enteros. Si falta un número o no está comprobado, lo indica al lado, ver [Clientes](#clientes). **Archivo para
ELSTER** (CSV) o **Archivo para FinanzOnline** (XML) lo subes allí.

#### OSS

Aquí ves lo cerca que estás del **Umbral** de 10.000 € y, debajo, la declaración del trimestre por país. **CSV** la
guarda para trasladarla al portal: en Alemania al BZSt, en Austria a FinanzOnline.

### Archivo

![Archivo](images/56-archiv.png)

Impuestos › **Archivo** es para el día en que alguien pregunte.

- **Exportación para inspección fiscal:** en una inspección, Hacienda quiere tus datos en formato electrónico (§ 147
  apdo. 6 AO). **Exportar …** los empaqueta en un ZIP que leen programas de auditoría como IDEA.
- **Documentación de procedimientos:** FilMaNH te escribe un borrador de cómo se crean y se guardan tus facturas. Los
  pasajes entre corchetes los completas tú.
- **Todos los datos de ventas:** un ZIP con todo, por si te cambias de programa o quieres tu propia copia.
- **Clientes con plazos vencidos:** sus datos deben borrarse si no hay nada en contra (Art. 17 DSGVO). **Anonimizar
  …** te lleva al cliente.

**Este es el tiempo que debes conservar los documentos,** contado desde el final del año:

| Documento | Alemania | Austria |
|---|---|---|
| Facturas, rectificativas, facturas recibidas, extractos bancarios | 8 años | 7 años |
| Presupuestos, confirmaciones de pedido, facturas proforma, avisos de pago | 6 años | 7 años |
| Documentación de procedimientos | 10 años | 7 años |
| Albaranes | hasta la factura | 7 años |

El plazo empieza al final del año natural. No termina mientras Hacienda aún pueda modificar el impuesto (plazo de
liquidación). En caso de duda, pregunta a tu asesor fiscal. FilMaNH no borra nada por sí solo.

### Para el asesor fiscal

**Para el asesor fiscal …**, arriba en **Facturas**, reúne todo lo de un período en un ZIP: tus documentos y avisos de
pago en PDF, las facturas recibidas en su original y listas en CSV. Eliges el período, **Guardar …**, lo envías y
listo.

**¿Tu asesor fiscal trabaja con DATEV?** Marca **Lote de asientos DATEV** (solo Alemania). Te dirá qué tienes que
introducir, y FilMaNH lo recuerda:

- **Número de asesor**, **Número de mandante** y **Plan de cuentas** (SKR 03 o SKR 04)
- **Deudores** y acreedores: todos en una cuenta colectiva o cada uno con su propia cuenta; K-1001 pasa a ser
  entonces, p. ej., 11001
- **Cuentas** distintas, si se quiere. Si se dejan vacías, valen las del plan de cuentas. Solo para los ingresos con 0
  % de IVA tienes que introducir tú la cuenta.

Los pagos, el descuento por pronto pago y las comisiones bancarias solo se incluyen si marcas **Contabilizar también
cobros, descuentos y comisiones**. Si no, los contabiliza el asesor fiscal a partir de los extractos. El lote no queda
bloqueado; eso lo hace el asesor después de revisarlo. Si a un documento en moneda extranjera le falta el tipo de
cambio, el guardado se interrumpe con un aviso.

### Papel de carta

![Papel de carta](images/33-briefbogen.png)

¿El logotipo y el color no te bastan? **Diseñar papel de carta …** en Ajustes › **Empresa** muestra la página tal como
se imprime. Cada cambio vale para los documentos nuevos. Los ya emitidos conservan su aspecto.

- **Plantilla:** **Clásico**, **Moderno**, **Compacto** o **Vacía** para empezar.
- **Insertar:** texto, imagen, línea, forma, pie de página o logotipo. Arrástralos a su sitio; los tiradores cambian
  el tamaño y un doble clic edita el texto.
- **Insertar campo** pone un dato de la empresa, p. ej. el IBAN. Si lo cambias allí, cambia también aquí.
- **Capas** a la izquierda: lo que está arriba queda delante. El ojo oculta, el candado bloquea.
- **Fuente:** incluye seis. **En este ordenador** usa una instalada, **Cargar fuente …** un archivo TTF u OTF.
- **Fondo impreso:** elige el PDF de tu imprenta o una imagen en A4. La página 2 vale para las páginas siguientes.

El campo de dirección, el bloque de datos y las líneas tienen un sitio fijo según DIN 5008, para que encaje el sobre
con ventana. Si un elemento está en el campo de dirección o tapa el bloque de datos o el texto, aparece con borde
rojo.

**Teclas:** los elementos se ajustan al arrastrarlos; con la tecla ⌘ pulsada (Windows: Ctrl), no. Las flechas mueven
0,5 mm, con ⇧ 5 mm. ⌘Z deshace, ⌘D duplica, ⌘+ y ⌘− hacen zoom.

### Plantillas de texto

![Plantillas de texto](images/40-textvorlagen.png)

FilMaNH trae textos para documentos, avisos de pago y correos. Si quieres los tuyos, abre Ajustes › **Empresa** ›
**Plantillas de texto** › **Editar …**.

1. Elige a la izquierda el uso, p. ej. **Factura** o **Primer aviso de pago**, y arriba el idioma.
2. **Crear plantilla propia** empieza con el texto integrado.
3. Escribe. A la derecha ves la vista previa con valores reales.
4. Marca **Predeterminada para nuevos documentos** para que valga a partir de ahora.

Si tienes varias, eliges cuál quieres junto a **Textos**, en el documento y al reclamar un pago.

**Marcadores:** al emitir, FilMaNH los sustituye por los valores reales. Los insertas con **{ }**; el menú solo
muestra los que encajan. Los más importantes:

| Ámbito | Marcadores |
|---|---|
| Cliente | \`{salutation}\`, \`{customer}\`, \`{customer_number}\`, \`{contact}\` |
| Documento | \`{number}\`, \`{date}\`, \`{due}\`, \`{valid_until}\`, \`{subject}\`, \`{order_ref}\`, \`{order_no}\`, \`{project}\`, \`{delivery_date}\` |
| Período | \`{service_period}\`, \`{month}\`, \`{quarter}\`, \`{year}\` |
| Importes | \`{amount}\`, \`{net}\`, \`{open}\`, \`{discount}\`, \`{discount_amount}\`, \`{discount_date}\` |
| Impresión | \`{material}\`, \`{weight}\`, \`{print_time}\` del proyecto del documento |
| Aviso de pago | \`{dunning_level}\`, \`{invoices}\`, \`{fee}\`, \`{interest}\`, \`{deadline}\`, \`{several}\` |
| Empresa | \`{company}\`, \`{sender}\` |

En el documento, el saludo ya está encima del texto; \`{salutation}\` está pensado para los correos.

**Mostrar texto solo a veces:** \`{if discount}…{else}…{/if}\` muestra la primera parte si hay un valor y, si no, la
segunda. Ejemplo: \`{if discount}Si paga hasta el {discount_date}, descuente un {discount}.{else}Pagadero hasta el
{due} sin descuento.{/if}\`. \`{if not discount}\` lo invierte. En los avisos de pago, \`{if several}\` vale para cartas
con varias facturas.

## 15. Ajustes

**Ajustes** está en la barra lateral; en el Mac, también en el menú FilMaNH (⌘,).

### General

- **Apariencia:** clara, oscura o como el sistema.
- **Colores:** **Vivos** o **Neutros**. Neutros quita a los iconos y las tarjetas su propio color.
- **Idioma:** siete para elegir. Si no eliges ninguno, vale el idioma del sistema.
- **Seguir en ejecución al cerrar** y **Abrir al iniciar sesión:** lo mejor es dejar las dos activadas, así FilMaNH no
  se pierde ninguna impresión.

### Notificaciones

![Notificaciones](images/21b-einst-mitteilungen.png)

Para cada caso eliges si te avisan el **Ordenador** y el **Móvil**. De fábrica están activados:

- **Terminado**, en ambos
- **Incidencia**, en ambos: la impresora se ha detenido, ha cancelado o se ha quedado sin conexión en plena impresión.
  Si la has pausado o cancelado tú, no aparece nada. Solo las impresoras que no dicen quién ha pulsado pausa (la
  mayoría, salvo Bambu Lab) avisan igualmente al cabo de un minuto.
- **Pausa en breve**, en ambos: 5 minutos antes de que la impresión se detenga para insertar piezas o cambiar de color.
- **La bobina no alcanza** y **Nueva bobina detectada**, solo en el ordenador

El resto lo activas cuando lo necesites: **Primera capa terminada**, **Mitad de la impresión**, **Cama fría** (la pieza
ya se puede quitar), **Bobina casi vacía**, **AMS demasiado húmedo** (desde el 50 %), **Secado terminado** y
**Mantenimiento pendiente**.

Debajo ajustas:

- **Notificaciones en este ordenador:** Si está desactivado, aquí no aparece ninguna. El móvil sigue avisando.
- **Aunque la app del móvil esté cerrada:** Desactivado de fábrica. Al activarlo, las notificaciones llegan al instante
  al móvil con la app libre ntfy. Instálala, toca **+** e introduce el tópico que te muestra FilMaNH. Solo se envían el
  nombre de la impresora y el motivo, en las bobinas también el número y el filamento, nunca el nombre de la impresión,
  a través de ntfy.sh. Quien conozca el tópico puede leerlos; **Nuevo tópico** lo deja fuera. Con **Servidor propio**
  usas el tuyo. Para los iPhone necesita \`upstream-base-url: "https://ntfy.sh"\`; si no, el mensaje llega tarde.
- **Sonidos:** para **Terminado** y **Error**. Con **Elegir archivo …** pones uno propio, de hasta 15 segundos.

### Impresoras

![Ajustes de impresoras](images/22-einst-drucker.png)

**Añadir:** **Buscar en la red** encuentra impresoras nuevas. Si una está en otra red, introdúcela al lado o escribe
directamente su dirección IP. Lo mismo sirve si cambia la dirección o el código de acceso: el botón se llama entonces
**Actualizar**, y las asignaciones y el historial se conservan.

**Horas de impresión hasta ahora:** introduce lo que pone en la pantalla de la impresora. FilMaNH sigue contando desde
ahí.

**Luz interior:** **Encender al iniciar** y **Apagar tras la impresión**, al instante o tras un máximo de 30 minutos.
Después de una cancelación la luz sigue encendida para que veas qué pasa. Las dos cosas solo funcionan mientras
FilMaNH está abierto.

**Plan de impresión:** en las **Horas de descanso** no empieza ninguna impresión planificada, de fábrica de 22:00 a
7:00. **Tiempo para el cambio** es la pausa entre dos impresiones, de fábrica 15 minutos.

### Costos

![Costos](images/23-einst-kosten.png)

Con estos datos calcula FilMaNH cuánto cuesta una impresión:

- **Moneda e IVA:** vienen ajustados según tu país. **Bruto** o **Neto** fija cómo se muestran y se introducen los
  precios.
- **Electricidad:** **Precio de la electricidad** por kWh y la potencia de la impresora. Si no indicas ninguna,
  FilMaNH usa la media medida por Bambu, p. ej. 80 W para la A1 mini con PLA. En impresoras sin valor medido, como la
  Snapmaker U1, pone **Falta la potencia** hasta que la introduzcas.
- **Compra de las impresoras:** precio de compra dividido entre la **Vida útil**. 799 € en 5000 horas de impresión son
  0,16 € por hora. El importe cuenta siempre con el precio de compra actual, también en impresiones anteriores. Sin
  **Incluir en los costos**, se deja fuera.
- **Precio de venta:** tarifa por hora, **Margen** y **Recargo por impresiones fallidas** para la calculadora de
  precios. La tarifa por hora solo vale para tu tiempo de trabajo, nunca para el tiempo de impresión.

### Empresa y correo electrónico

Estos dos pertenecen a las ventas y están explicados allí: [Empresa](#empresa) y [Correo
electrónico](#correo-electrónico).

### Seguimiento

![Seguimiento](images/24-einst-erfassung.png)

- a partir de cuándo una bobina cuenta como **casi vacía**
- si FilMaNH aprende de los pesajes y crea por sí solo las bobinas Bambu con RFID
- **Conservar archivos de impresión:** archivo e imagen o solo la imagen, y cuánto espacio pueden ocupar como máximo
- **Descargar timelapses:** una vez después de la impresión. A partir de ahí ya no necesitas la impresora para eso.
- **Tomar archivos de impresión del slicer:** si imprimes desde Bambu Studio u OrcaSlicer en este ordenador, FilMaNH
  toma el archivo directamente de ahí. Así se descuenta también cuando la impresora no lo entrega.
- **Humedad en las estadísticas:** muestra allí **Humedad e impresiones fallidas**. También se mide con el interruptor
  apagado.
- **Preguntar tras la impresión: ¿ha salido bien?** Activado de fábrica.

### Móvil

![Móvil](images/28-einst-iphone.png)

**Mostrar código QR** vincula un móvil: en la app, toca **Vincular con el equipo** y escanea. Puedes vincular tantos
como quieras. En **Dispositivos vinculados** los vuelves a quitar.

![Vincular móvil](images/29-iphone-koppeln.png)

La primera vez, el sistema pregunta si FilMaNH puede aceptar conexiones. Elige **Permitir**, en Windows para redes
privadas. Si aun así no funciona en Windows, **Permitir** junto a **Firewall de Windows** lo configura.

La conexión se queda en tu red y está cifrada. Lo que pueden hacer las apps está en los manuales para
[iPhone](iphone.md) y [Android](android.md).

### Estación

![Estación](images/30-einst-station.png)

La [FilMaNH Station](https://github.com/NikolausH76/FilMaNH-Station) es una pantalla táctil
junto a las impresoras, si quieres con báscula e impresora de etiquetas. Así la vinculas:

1. Activa **Permitir estación**.
2. Elige este ordenador en la estación.
3. Los dos muestran el mismo código de seis cifras. Si coincide, haz clic en **Permitir**.

![Vincular estación](images/31-station-koppeln.png)

Si la estación no encuentra el ordenador en Windows, también aquí ayuda **Permitir** junto a **Firewall de Windows**.
Lo que puede hacer está en el [manual de la estación](station.md).

### La estación como dispositivo principal

La estación también puede tomar el mando. Entonces sigue las impresiones a todas horas y tu ordenador puede estar
apagado. FilMaNH en el ordenador lo usas como antes; todo lo que cambies llega a la estación.

**Así se hace:**

1. **Buscar estación**, luego **Vincular** y permite el código en la estación. Si FilMaNH no la encuentra, introduce
   su dirección IP. Está en el router.
2. **Transferir …** envía todos los datos a la estación, solo los vídeos de timelapse se quedan aquí.
3. Cuando la estación confirma la transferencia, FilMaNH se reinicia. Listo.

Una estación nueva sin pantalla aparece en la lista como **nueva, sin pantalla**. **Configurar** la vincula sin
código, ver [Estación sin pantalla](station.md#sin-pantalla).

Después ajustas aquí también su Wi-Fi, su idioma y su zona horaria, la actualizas o la reinicias.

**Conviene saber:**

- **Vuelve a vincular los móviles una vez,** porque ahora hablan con la estación. FilMaNH muestra el código QR en
  Ajustes › **Móvil**, como hasta ahora. Lo mismo vale después de traer los datos de vuelta.
- **Si la estación está apagada,** este ordenador se conecta por sí solo a las impresoras al cabo de unos 15 segundos.
  Ves la impresión en curso y la imagen en directo. No se vuelve a descontar nada hasta que vuelve la estación.
- **Versiones distintas:** FilMaNH lo indica arriba en la ventana. Si la estación es más nueva, **Actualizar** te
  lleva a la actualización de FilMaNH. Si es más antigua, la actualizas en Ajustes › **Estación**.
- **Recuperar …** convierte de nuevo este ordenador en el dispositivo principal, con todos los datos de la estación.
  La estación sigue trabajando entonces con él. **Recuperar y desvincular …** la separa del todo.
- **¿Estación averiada?** **Seguir sin la estación** usa el último estado, que este ordenador guarda cada 30 segundos.
  Las fotos y los timelapses de las impresiones desde la transferencia se quedan en la estación.

### Datos

![Datos](images/25-einst-daten.png)

**Copia de seguridad:** FilMaNH hace una cada día y conserva las últimas 14. **Hacer copia ahora** crea una al
instante, **Restaurar …** recupera una copia.

Las copias también están en la carpeta de datos, es decir, en el mismo disco. Si se estropea, se pierden con él. Por
eso, elige en **Segunda carpeta** otro disco, una memoria USB o una carpeta en la nube. Si no está disponible en ese
momento, FilMaNH hace las copias más tarde.

**Qué contiene:** bobinas, movimientos, impresiones y ajustes. Las fotos, los archivos de impresión y los timelapses
son demasiado grandes para eso. Están en la **Carpeta de datos**. Si cambias de ordenador, cópiala también.

**Si algo se estropea:** cuando la base de datos está dañada, FilMaNH la repara al iniciarse o toma la última copia
legible. Te dice qué ha pasado. Si el espacio en el disco escasea, avisa a tiempo.

**Exportar** e **Importar:** todos los datos como archivo JSON. Una importación sustituye los actuales, que se
conservan como copia de seguridad. **Historial de impresión** guarda todas las impresiones con sus costos como CSV.

**Facturas en copias antiguas:** si a una copia antigua le faltan documentos que has emitido desde entonces, FilMaNH
te avisa antes de restaurarla. Sus números no se vuelven a asignar.

**Con una estación como dispositivo principal,** las copias están en su tarjeta SD y en una memoria USB, si hay una
conectada. Este ordenador guarda además una copia diaria. **Restaurar …** e **Importar** sustituyen entonces los datos
de la estación.

### Spoolman

¿Usas Spoolman? Entonces los dos se mantienen al día. En Ajustes › **Datos** introduces la dirección, **Comprobar**
muestra qué va en cada dirección y **Conectar** empieza. Se sincroniza cada minuto.

- Las **bobinas nuevas** aparecen en el otro lado, con filamento y fabricante.
- El **consumo** va en las dos direcciones. Lo que otras impresoras descuentan en Spoolman aparece en FilMaNH como
  **Desde Spoolman**.
- **Ubicación, lote, nota y etiquetas NFC** se sincronizan. Si cambian los dos lados a la vez, vale FilMaNH.
- **Eliminar:** las bobinas que eliminas en FilMaNH solo desaparecen de Spoolman si FilMaNH las creó allí y allí no se
  ha gastado nada de ellas. Al revés, Spoolman no elimina nada en FilMaNH.
- **Desconectar** termina la sincronización. Si vuelves a conectar, se recupera todo.

**¿Solo quieres mudarte una vez?** **Importar desde Spoolman** lee las bobinas del servidor o de un archivo de
exportación, sin conexión permanente.

Las bobinas con un diámetro distinto de 1,75 mm se quedan siempre en Spoolman.

### Actualizaciones y Acerca de FilMaNH

![Acerca de FilMaNH](images/26-einst-ueber.png)

FilMaNH busca actualizaciones cada hora y las descarga en segundo plano. Se instalan la próxima vez que lo abres o al
momento con **Instalar la versión …**. Lo que cambia está en **Novedades de …**. Puedes desactivar las dos cosas.
Antes de instalar una actualización se comprueba siempre que sea auténtica.

El **catálogo de filamentos** se mantiene al día solo. **Actualizar** trae el más reciente al momento.

**Diagnóstico** › **Copiar** nos ayuda cuando algo no funciona, ver [Preguntas frecuentes](#19-preguntas-frecuentes).

**Recomendar** copia el enlace a FilMaNH. **Apoyar FilMaNH** lleva a Ko-fi. FilMaNH sigue siendo gratis. Quien quiera
puede invitar a un café.

### Ayuda

Este manual, con búsqueda y en tu idioma. **F1** lo abre desde cualquier lugar. En **Recorrido** vuelves a iniciar la
introducción, entera o a partir de un capítulo concreto.

## 16. Ejecución en segundo plano

Si cierras la ventana, FilMaNH sigue abierto y registra tus impresiones. Lo reconoces por su icono: en el Mac, arriba
a la derecha en la barra de menús; en Windows, abajo a la derecha junto al reloj.

Durante una impresión, el icono se convierte en una bobina del color del filamento. En el Mac, el progreso aparece al
lado; en Windows lo ves al pasar el ratón por encima. Si imprimen varias impresoras, ves varias bobinas.

**¿No ves el icono?** Windows 11 esconde los iconos nuevos detrás de la flecha **^**. Arrástralo desde ahí a la barra
de tareas.

**Cerrar del todo:** **Salir** en el menú del icono, en el Mac también ⌘Q.

## 17. Teclado y escáner

![Comandos](images/27-befehle.png)

La única combinación que merece la pena recordar: **⌘K** (Mac) o **Ctrl+K** (Windows). Escribe lo que buscas, una
bobina, un cliente, una impresión, o lo que quieres hacer, p. ej. **Nuevo pedido**.

| Mac | Windows | Qué pasa |
|---|---|---|
| ⌘K | Ctrl+K | búsqueda y comandos |
| F1 | F1 | ayuda |
| ⌘[ o ⌘← | Alt+← | atrás, también con el botón Atrás del ratón |
| ⌘] | Alt+→ | otra vez adelante |
| ⌘F | Ctrl+F | buscar, en las listas de Ventas |
| ⌘N | Ctrl+N | crear, en las listas de Ventas |

**Arrastrar en vez de hacer clic:** un archivo de impresión sobre la ventana se comprueba. Las imágenes sobre una
impresión o un proyecto se convierten en fotos. Los archivos sobre un modelo se adjuntan.

**Lector de códigos de barras:** si escaneas la etiqueta de una bobina o de un [artículo](#existencias-y-ubicación),
se abre. El EAN de una bobina nueva abre **Nueva bobina**.

## 18. Datos y privacidad

En pocas palabras: todo se queda contigo. Sin cuenta, sin nube.

- **Todos los datos están en tu ordenador,** también los archivos de impresión, las fotos y los timelapses. La carpeta
  la abres en Ajustes › **Datos** › **Carpeta de datos**.
- **Los códigos de acceso y las contraseñas** del correo y de las cámaras están en el llavero del sistema.
- **La imagen de la cámara** viene directamente de la impresora o de tu propia cámara, solo mientras la miras, y no se
  guarda.
- **En la impresora,** FilMaNH solo lee. Enciende y apaga la luz interior, en algunas impresoras la cámara para **En
  directo**, y solo elimina los archivos que eliges en **Almacenamiento**.
- **Del slicer,** FilMaNH solo lee los archivos de impresión que Bambu Studio y OrcaSlicer guardan al imprimir. Puedes
  desactivarlo en [Seguimiento](#seguimiento).

**En la red,** FilMaNH solo responde si has vinculado un móvil o activado **Permitir estación**. La conexión está
cifrada y solo reciben datos los dispositivos vinculados (puerto 47474 o uno de los nueve siguientes).

**Si una estación es el dispositivo principal,** los datos están en ella, incluidos los códigos de acceso. Este
ordenador recoge una copia del inventario cada 30 segundos.

**A internet** FilMaNH solo se conecta para esto:

- buscar y descargar actualizaciones, actualizar el catálogo de filamentos
- enviar correos a través de tu proveedor, si configuras un buzón
- enviar notificaciones por ntfy, si lo activas: solo el nombre de la impresora y el motivo, en las bobinas también el
  número y el filamento
- leer la página de un enlace de tienda, si pegas uno
- comprobar un NIF-IVA en el servicio VIES de la UE, si haces clic en **Comprobar**
- la dirección de Spoolman que introduces tú

La declaración de privacidad completa: [DATENSCHUTZ.md](../DATENSCHUTZ.md) (en alemán e inglés).

## 19. Preguntas frecuentes

### Impresoras y conexión

**No se encuentra la impresora.** ¿Está encendida y en la misma red? Si está en otra, introduce esa red o su dirección
IP en Ajustes › Impresoras.

**Junto a la impresora pone «conectando …» aunque está encendida.** Las impresoras solo admiten unas pocas conexiones
a la vez. Bambu Studio, OrcaSlicer y Home Assistant también ocupan una; la app de Bambu para móvil, en cambio, no.
Cierra uno de ellos. FilMaNH sigue intentándolo por sí solo y recupera la impresión.

**«macOS deniega a FilMaNH el acceso a la red local».** Activa FilMaNH en los Ajustes del Sistema, en Privacidad y
seguridad › **Red local**, y reinícialo. El botón **Abrir Ajustes del Sistema** del resumen te lleva allí. Si ya está
activado, desactívalo y vuelve a activarlo.

**La impresora tiene una dirección IP nueva.** FilMaNH la vuelve a encontrar por sí solo a los pocos minutos. Si no,
haz clic en Ajustes › Impresoras en **Buscar en la red** y luego en **Usar nueva dirección**.

**«Código de acceso incorrecto».** El código de la impresora ha cambiado, p. ej. tras restablecerla. Abre la impresora
en la barra lateral e introduce ahí el nuevo.

**¿Tengo que activar el modo LAN o el modo desarrollador?** Con Bambu Lab y Snapmaker, no. Anycubic, la Elegoo
Centauri Carbon 2 y casi siempre Flashforge necesitan el modo LAN, ver [Otras
impresoras](#otras-impresoras-experimental).

**En directo no muestra imagen.** Si pone «El vídeo por LAN está desactivado en la impresora», activa **LAN Mode
Liveview** en la impresora. Si pone «Cámara ocupada», cierra otras vistas en directo, por ejemplo en Bambu Studio.

### Existencias y costos

**Las existencias no cuadran.** [Pesa](#pesar) la bobina una vez. FilMaNH aprende de cada pesaje y después calcula con
más precisión.

**«Falta el precio» en los costos.** Una bobina de la impresión no tiene precio. Introdúcelo en Bobina › **Editar** y
FilMaNH recalcula los costos.

**El ordenador estaba apagado durante una impresión.** No pasa nada. La próxima vez que lo abras, FilMaNH recupera la
impresión y la descuenta, aunque la impresora ya esté apagada.

**¿Cómo consigo una foto de la pieza terminada?** Activa el timelapse al enviar la impresión en Bambu Studio; se
ajusta en cada impresión. O añade una foto propia en la impresión.

### Obtener ayuda

**Algo no funciona.** Escríbenos en GitHub, lo mejor es justo después de que ocurra:

1. En FilMaNH, Ajustes › Acerca de FilMaNH › **Diagnóstico** › **Copiar**.
2. En GitHub, abre el formulario [Fehler melden / Report a
   bug](https://github.com/NikolausH76/FilMaNH/issues/new/choose) y pega ahí el diagnóstico.

El diagnóstico muestra lo último que han comunicado las impresoras y lo que ha hecho FilMaNH con ello. No contiene
números de serie, direcciones, códigos de acceso ni los nombres de tus impresiones.

---

© 2026 N. Hass. FilMaNH es un proyecto independiente y no está vinculado a ningún fabricante de impresoras.
`;export{e as default};