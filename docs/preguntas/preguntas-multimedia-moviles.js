// Generado desde contenido/tests/multimediaMoviles/*.json. Ejecutar npm run build:content.
const preguntasMultimediaMoviles = [
  {
    "id": 1,
    "pregunta": "¿Cuál de estas frases sobre el archivo Manifest es verdadera?",
    "opciones": [
      "A. El archivo Manifest es necesario para que se pueda ejecutar el código de la aplicación.",
      "B. El archivo Manifest contiene las variables estáticas en las que se identifica el tipo de recurso.",
      "C. El archivo Manifest es un archivo de tipo .html",
      "D. Ninguna de las anteriores es correcta."
    ],
    "respuesta_correcta": "A. El archivo Manifest es necesario para que se pueda ejecutar el código de la aplicación.",
    "explicacion": "`AndroidManifest.xml` describe la aplicación al sistema Android. Por ejemplo, declara la actividad de inicio, los servicios y los permisos solicitados. El sistema usa esta información para instalar la aplicación e iniciar sus componentes. Los identificadores de los recursos se generan en la clase `R`."
  },
  {
    "id": 2,
    "pregunta": "¿Cuál de los componentes funcionan de fondo con el objetivo de realizar operaciones de larga duración o trabajo en procesos remotos?",
    "opciones": [
      "A. Activity",
      "B. Service.",
      "C. Content Provider.",
      "D. Broadcast Receiver.."
    ],
    "respuesta_correcta": "B. Service.",
    "explicacion": "Un `Service` realiza trabajo sin una pantalla propia. Por ejemplo, un servicio en primer plano puede mantener la reproducción de audio mientras el usuario usa otra app, con una notificación visible. Un servicio no crea por sí solo un hilo aparte y Android limita el trabajo que puede iniciarse en segundo plano."
  },
  {
    "id": 3,
    "pregunta": "¿Cuál de los siguientes no es un uso habitual de un Intent?",
    "opciones": [
      "A. Comenzar una actividad",
      "B. Comenzar un servicio",
      "C. Almacenar un dato",
      "D. Entregar un mensaje"
    ],
    "respuesta_correcta": "C. Almacenar un dato",
    "explicacion": "Un `Intent` comunica una acción a otro componente. Puede abrir una actividad, iniciar un servicio cuando el sistema lo permite o enviar un mensaje difundido. Sus datos extra viajan con la petición. Para conservarlos después, guárdalos en un archivo, una base de datos u otro medio persistente."
  },
  {
    "id": 4,
    "pregunta": "¿Cuál de los siguientes sensores mide la orientación del dispositivo?",
    "opciones": [
      "A. Acelerómetro",
      "B. Giroscopio",
      "C. Orientación.",
      "D. Iluminación"
    ],
    "respuesta_correcta": "C. Orientación.",
    "explicacion": "La orientación describe hacia dónde apunta el dispositivo y cómo está inclinado. El giroscopio mide la velocidad de giro y el acelerómetro mide aceleración. El sensor de orientación clásico de Android está obsoleto. Para obtener orientación en código nuevo se suele partir del vector de rotación."
  },
  {
    "id": 5,
    "pregunta": "¿En cuál de las siguientes fases de un juego se debe elaborar el UX o User Experience?",
    "opciones": [
      "A. Post mortem",
      "B. Postproducción",
      "C. Producción",
      "D. Preproducción"
    ],
    "respuesta_correcta": "C. Producción",
    "explicacion": "Durante la producción se implementa y ajusta la experiencia de usuario: controles, menús y señales que indican qué ha ocurrido. Por ejemplo, se prueba si el jugador entiende cuándo recibe daño. La UX también puede plantearse en preproducción mediante prototipos y seguir mejorándose después del lanzamiento."
  },
  {
    "id": 6,
    "pregunta": "¿La versión de Android que añadió un nuevo administrador de permisos es?",
    "opciones": [
      "A. Jelly Bean.",
      "B. Lollipop",
      "C. Marshmellow",
      "D. Oreo."
    ],
    "respuesta_correcta": "C. Marshmellow",
    "explicacion": "Android 6.0 Marshmallow (API 23) introdujo el nuevo modelo de permisos en tiempo de ejecución. Por ejemplo, una app que necesita la cámara puede solicitar ese permiso cuando el usuario intenta tomar una foto. Declararlo en el manifiesto por sí solo no concede un permiso sujeto a aprobación."
  },
  {
    "id": 7,
    "pregunta": "¿Qué herramienta permite en Android animar drawables basados en mapas de bits?",
    "opciones": [
      "A. AnimatedVectorDrawable",
      "B. AnimationDrawable",
      "C. AnimatedDrawable",
      "D. Todas son incorrectas."
    ],
    "respuesta_correcta": "B. AnimationDrawable",
    "explicacion": "`AnimationDrawable` presenta varios recursos gráficos como fotogramas, cada uno durante el tiempo indicado. Por ejemplo, puede mostrar cuatro imágenes PNG sucesivas para simular una llama. `AnimatedVectorDrawable` anima propiedades de un recurso vectorial, como sus grupos o trazados."
  },
  {
    "id": 8,
    "pregunta": "¿Qué método no se incluye en el ciclo de vida visible?",
    "opciones": [
      "A. onCreate()",
      "B. onStart()",
      "C. onResume()",
      "D. onPause()"
    ],
    "respuesta_correcta": "A. onCreate()",
    "explicacion": "`onCreate()` prepara la actividad antes de que se haga visible. El intervalo visible comienza con `onStart()` y termina con `onStop()`. `onResume()` señala que puede interactuar con el usuario y `onPause()` puede producirse mientras parte de la pantalla todavía se ve."
  },
  {
    "id": 9,
    "pregunta": "android:fontFamily en Textview permite:",
    "opciones": [
      "A. Establecer el fondo",
      "B. Definir el estilo de texto.",
      "C. Establecer el tipo de letra.",
      "D. Ninguna de las anteriores es correcta."
    ],
    "respuesta_correcta": "C. Establecer el tipo de letra.",
    "explicacion": "En un `TextView`, `android:fontFamily` selecciona la familia tipográfica, por ejemplo `sans-serif` o una fuente empaquetada como `@font/inter`. `android:textStyle` indica variantes como negrita o cursiva y `android:background` configura el fondo de la vista."
  },
  {
    "id": 10,
    "pregunta": "android:gravity de GridView permite:",
    "opciones": [
      "A. La introducción de múltiples líneas en una fila.",
      "B. Definir el modo en que se extenderán las columnas.",
      "C. Definir la separación vertical entre las filas del GridView.",
      "D. Definir el posicionamiento del contenido en cada celda."
    ],
    "respuesta_correcta": "D. Definir el posicionamiento del contenido en cada celda.",
    "explicacion": "`android:gravity` establece cómo se alinea el elemento dentro del espacio que ocupa su celda. Por ejemplo, `center` lo centra si queda espacio libre. La ampliación de columnas se decide con `stretchMode` y la distancia entre filas, con `verticalSpacing`."
  },
  {
    "id": 11,
    "pregunta": "android:layout_columnSpan pertenece a:",
    "opciones": [
      "A. RelativeLayout.",
      "B. ConstrainLayout.",
      "C. GridLayout.",
      "D. Ninguna de las anteriores es correcta."
    ],
    "respuesta_correcta": "C. GridLayout.",
    "explicacion": "En `GridLayout`, el parámetro `android:layout_columnSpan` indica cuántas columnas abarca una vista hija. Un valor de `2` permite que una vista ocupe dos columnas consecutivas. `android:layout_column` establece desde qué columna empieza."
  },
  {
    "id": 12,
    "pregunta": "android:orientation nos permite:",
    "opciones": [
      "A. Redimensionar la pantalla cuando esta gira.",
      "B. Girar un elemento sobre sí mismo los grados deseados para modificar orientación.",
      "C. Apilar elementos, tanto en vertical como horizontal.",
      "D. Ninguna de las anteriores."
    ],
    "respuesta_correcta": "D. Ninguna de las anteriores.",
    "explicacion": "La pregunta no especifica el contenedor. En un `LinearLayout`, `android:orientation=\"vertical\"` coloca las vistas hijas una debajo de otra y `horizontal` las dispone en fila. Así, la opción C sí describe un uso real en ese contexto. El atributo no gira ni redimensiona la pantalla."
  },
  {
    "id": 13,
    "pregunta": "Androis:layout_alignLeft determina la posición relativa con respecto a:",
    "opciones": [
      "A. Posición relativa al control.",
      "B. Alineación con respecto al control.",
      "C. Posición relativa al layout padre.",
      "D. Todas las anteriores son correctas."
    ],
    "respuesta_correcta": "B. Alineación con respecto al control.",
    "explicacion": "En un `RelativeLayout`, `android:layout_alignLeft` alinea el borde izquierdo de una vista con el de otra vista del mismo contenedor, identificada por su ID. Para alinearla con el borde izquierdo del contenedor se usa `android:layout_alignParentLeft`."
  },
  {
    "id": 14,
    "pregunta": "cardCornerRadius determina:",
    "opciones": [
      "A. El color de fondo de la tarjeta.",
      "B. El radio de la esquina de la card.",
      "C. La elevación de la tarjeta.",
      "D. Ninguna de las anteriores."
    ],
    "respuesta_correcta": "B. El radio de la esquina de la card.",
    "explicacion": "`cardCornerRadius` determina cuánto se redondean las esquinas de una `CardView`. Por ejemplo, un radio de `16dp` produce una curva más pronunciada que uno de `4dp`. La elevación y el color de fondo son propiedades independientes."
  },
  {
    "id": 15,
    "pregunta": "Como definimos al menú que se encuentra dentro de otro menú:",
    "opciones": [
      "A. OptionsMenu",
      "B. SubMenú.",
      "C. Menú contextual.",
      "D. Todas las anteriores son correctas."
    ],
    "respuesta_correcta": "B. SubMenú.",
    "explicacion": "Un submenú agrupa acciones dentro de una opción de otro menú. Por ejemplo, al seleccionar «Ordenar por» se puede desplegar un submenú con «Nombre» y «Fecha». Un menú contextual aparece asociado a un elemento o selección concreta, como al mantener pulsado un archivo."
  },
  {
    "id": 16,
    "pregunta": "Cuál de estas características es fundamentales en un dispositivo móvil.",
    "opciones": [
      "A. Capacidad de procesado",
      "B. Tamaño y movilidad",
      "C. Conectividad.",
      "D. Todas son correctas."
    ],
    "respuesta_correcta": "D. Todas son correctas.",
    "explicacion": "Un dispositivo móvil combina capacidad de procesamiento para ejecutar aplicaciones, un formato que permite transportarlo y conectividad para intercambiar datos. Por ejemplo, un teléfono procesa fotos, cabe en un bolsillo y puede enviar imágenes mediante Wi-Fi o datos móviles."
  },
  {
    "id": 17,
    "pregunta": "Cual de estos métodos de geolocalización es más efectivo en lugares al aire libre",
    "opciones": [
      "A. GPS",
      "B. NETWORK",
      "C. PASSIVE",
      "D. TRACKING"
    ],
    "respuesta_correcta": "A. GPS",
    "explicacion": "El GPS calcula la posición a partir de señales de satélites y suele ofrecer buena precisión al aire libre con cielo despejado. El proveedor de red se apoya en señales como Wi-Fi y telefonía. El proveedor pasivo recibe ubicaciones calculadas para otras solicitudes, sin generar una medición propia."
  },
  {
    "id": 18,
    "pregunta": "Cuál de los siguientes métodos de HttpUrlConnection permite informar al servidor del cliente utilizado:",
    "opciones": [
      "A. setRequestProperty()",
      "B. setDoOutput()",
      "C. getResponseCode()",
      "D. setRequestMethod()"
    ],
    "respuesta_correcta": "A. setRequestProperty()",
    "explicacion": "`setRequestProperty()` establece una cabecera de la petición HTTP antes de conectar, como `User-Agent` para identificar el software cliente. `setRequestMethod()` elige el verbo HTTP, `getResponseCode()` obtiene el código devuelto por el servidor y `setDoOutput()` habilita el envío de contenido."
  },
  {
    "id": 19,
    "pregunta": "Cuál es el dispositivo denominado como teléfono inteligente",
    "opciones": [
      "A. PDA.",
      "B. Tablet",
      "C. Smartphone.",
      "D. Netbook"
    ],
    "respuesta_correcta": "C. Smartphone.",
    "explicacion": "Un smartphone es un teléfono móvil con un sistema operativo capaz de ejecutar aplicaciones, conectarse a Internet y usar funciones como cámara o ubicación. Una tablet comparte muchas de esas funciones, pero se distingue por su formato. Un netbook es un portátil pequeño."
  },
  {
    "id": 20,
    "pregunta": "Cuáles son los tres métodos que necesita AsyncTask para crearse y su orden,",
    "opciones": [
      "A. Params, Data, Result",
      "B. Progress, Result, Data",
      "C. Data, Progress. Result.",
      "D. Params, Progress, Result,"
    ],
    "respuesta_correcta": "D. Params, Progress, Result,",
    "explicacion": "`AsyncTask<Params, Progress, Result>` declara tres tipos genéricos en ese orden: datos de entrada, actualizaciones de progreso y resultado. Por ejemplo, `AsyncTask<String, Integer, Boolean>` puede recibir una ruta, comunicar un porcentaje y devolver si la operación terminó bien. La clase está obsoleta desde la API 30."
  },
  {
    "id": 21,
    "pregunta": "El método onSaveInstanceState se utiliza....",
    "opciones": [
      "A. Cuando queremos hacer visible una actividad",
      "B. Cuando queremos crear una actividad",
      "C. Cuando queremos guardar el estado de una actividad antes de cerrarla",
      "D. Cuando queremos destruir una aplicación."
    ],
    "respuesta_correcta": "C. Cuando queremos guardar el estado de una actividad antes de cerrarla",
    "explicacion": "`onSaveInstanceState()` permite guardar estado transitorio en un `Bundle` para restaurarlo si Android recrea la actividad, por ejemplo tras girar el dispositivo. Sirve para recuperar detalles como la pestaña seleccionada. No se garantiza al cerrar voluntariamente una actividad y no sustituye al almacenamiento persistente."
  },
  {
    "id": 22,
    "pregunta": "Es un tipo de menú:",
    "opciones": [
      "A. POJO.",
      "B. Action Bar.",
      "C. Dirty View.",
      "D. ScrapViews."
    ],
    "respuesta_correcta": "B. Action Bar.",
    "explicacion": "La `Action Bar` es la barra superior que da acceso a acciones del menú de la actividad. Por ejemplo, puede mostrar «Buscar» como icono y dejar otras opciones en el menú de desbordamiento. La barra aloja el menú y también puede incluir el título y la navegación."
  },
  {
    "id": 23,
    "pregunta": "Este formato de color #134C8F pertenece al código:",
    "opciones": [
      "A. Hexadecimal",
      "B. ARGB",
      "C. RGB",
      "D. Ninguna de las anteriores es correcta."
    ],
    "respuesta_correcta": "A. Hexadecimal",
    "explicacion": "`#134C8F` se escribe en hexadecimal y codifica tres canales RGB, con dos dígitos por canal: `13` para rojo, `4C` para verde y `8F` para azul. «Hexadecimal» describe la notación y «RGB» describe los canales. Un color ARGB de ocho dígitos añade el canal alfa delante."
  },
  {
    "id": 24,
    "pregunta": "Este tipo de opción solo tiene dos estados posibles, activado o desactivado:",
    "opciones": [
      "A. CheckBoxPreference.",
      "B. EditTextPreference.",
      "C. ListPreference.",
      "D. Ninguna de las anteriores."
    ],
    "respuesta_correcta": "A. CheckBoxPreference.",
    "explicacion": "`CheckBoxPreference` guarda un valor booleano y permite activarlo o desactivarlo mediante una casilla. Por ejemplo, puede controlar si se reproduce un sonido al responder. `EditTextPreference` recoge un texto y `ListPreference` elige un valor entre varias opciones."
  },
  {
    "id": 25,
    "pregunta": "FrameLayout:",
    "opciones": [
      "A. Permite apilar elementos hijos uno detrás de otro de manera vertical o horizontal.",
      "B. Permite asignar coordenadas absolutas en la pantalla (x e y).",
      "C. Permite controlar a todos los demás hijos de forma alineada con la esquina superior izquierda,",
      "D. Permite distribuir los elementos hijos en forma de tabla."
    ],
    "respuesta_correcta": "C. Permite controlar a todos los demás hijos de forma alineada con la esquina superior izquierda,",
    "explicacion": "`FrameLayout` permite superponer vistas hijas y, en un diseño de izquierda a derecha, su posición inicial suele ser la esquina superior izquierda. Puedes cambiar la alineación de cada vista con `android:layout_gravity`, por ejemplo para centrar un indicador encima de una imagen."
  },
  {
    "id": 26,
    "pregunta": "Image Asset Studio nos permite:",
    "opciones": [
      "A. Crear notificaciones.",
      "B. Crear toast.",
      "C. Crear preferencias.",
      "D. Ninguna de las anteriores."
    ],
    "respuesta_correcta": "D. Ninguna de las anteriores.",
    "explicacion": "Image Asset Studio genera los recursos gráficos de iconos para distintas densidades, como el icono de inicio o el icono que acompaña a una notificación. Crear ese icono solo proporciona una imagen. El código de la aplicación sigue siendo el que construye y publica la notificación."
  },
  {
    "id": 27,
    "pregunta": "Indica cuál de los siguientes es un modo de trazado de OpenGL:",
    "opciones": [
      "A. GL_LINE_LOOP",
      "B. GL_LINE_FAN",
      "C. GL_TRIANGLES_LOOP",
      "D. GL_PRINT_STRIP"
    ],
    "respuesta_correcta": "A. GL_LINE_LOOP",
    "explicacion": "`GL_LINE_LOOP` une cada vértice con el siguiente y añade un segmento entre el último y el primero. Por ejemplo, cuatro vértices ordenados alrededor de un rectángulo dibujan su contorno cerrado. `GL_LINE_STRIP` dibujaría la misma cadena sin añadir ese cierre."
  },
  {
    "id": 28,
    "pregunta": "Indica de lo mostrado, qué debemos de tener en cuenta para que el juego en Android sea de la mayor calidad posible",
    "opciones": [
      "A. El uso de texturas",
      "B. Las colisiones",
      "C. El control de luces y sombras",
      "D. Todas se deben de tener en cuenta"
    ],
    "respuesta_correcta": "D. Todas se deben de tener en cuenta",
    "explicacion": "Las texturas dan detalle a las superficies, las colisiones determinan cómo interactúan los objetos y las luces y sombras ayudan a percibir el volumen. En un móvil, la calidad también depende de su coste: por ejemplo, se pueden comprimir las texturas y simplificar la iluminación para mantener una animación fluida."
  },
  {
    "id": 29,
    "pregunta": "La persistencia mixta:",
    "opciones": [
      "A. Es la combinación de memoria interna y en base de datos",
      "B. Es en la combinación de memoria interna y externa.",
      "C. Es la combinación de memoria o base de datos con almacenamiento en red",
      "D. Puede no utilizar almacenamiento en red."
    ],
    "respuesta_correcta": "C. Es la combinación de memoria o base de datos con almacenamiento en red",
    "explicacion": "Un esquema de persistencia mixta combina almacenamiento local y almacenamiento remoto. Por ejemplo, una app guarda notas en SQLite para poder leerlas sin conexión y sincroniza los cambios con un servidor cuando vuelve la red. Usar dos almacenes locales por sí solo no aporta esa sincronización."
  },
  {
    "id": 30,
    "pregunta": "Layout_height es un tipo de atributo:",
    "opciones": [
      "A. De posición.",
      "B. Para los márgenes.",
      "C. Para el espaciado.",
      "D. Ninguna de las anteriores"
    ],
    "respuesta_correcta": "A. De posición.",
    "explicacion": "`android:layout_height` es un parámetro de disposición que controla la altura que solicita una vista dentro de su contenedor. Por ejemplo, `wrap_content` pide ajustarse al contenido. En la API es un atributo de tamaño: no establece coordenadas, márgenes ni relleno."
  },
  {
    "id": 31,
    "pregunta": "Permite seleccionar varias opciones de una lista:",
    "opciones": [
      "A. CheckBox.",
      "B. Spinner.",
      "C. RadioButton.",
      "D. Ninguna de las anteriores."
    ],
    "respuesta_correcta": "A. CheckBox.",
    "explicacion": "Cada `CheckBox` tiene un estado independiente. Si una lista incluye casillas para correo y SMS, el usuario puede marcar ambas. Un `Spinner` suele elegir un único elemento, y un `RadioGroup` organiza botones de radio de modo que quede una sola opción activa."
  },
  {
    "id": 32,
    "pregunta": "Que es una tarea asíncrona",
    "opciones": [
      "A. La que realiza varios procesos de forma simultanea",
      "B. Aquellos procesos que son independientes del resto de procesos",
      "C. Es aquel proceso que necesita esperar resultados y/o pausa el proceso que lo invocó",
      "D. Proceso que puede sincronizar todas la demás tareas o procesos."
    ],
    "respuesta_correcta": "B. Aquellos procesos que son independientes del resto de procesos",
    "explicacion": "Una tarea asíncrona permite que quien la inicia continúe sin bloquearse hasta recibir el resultado. Una app puede iniciar una descarga y seguir respondiendo a los toques. La asincronía no exige que las tareas se ejecuten en paralelo ni que sean independientes en todos los sentidos."
  },
  {
    "id": 33,
    "pregunta": "Qué modo de acceso utilizamos si queremos almacenar en la memoria interna del dispositivo",
    "opciones": [
      "A. MODE_PUBLIC",
      "B. MODE_PRIVATE.",
      "C. MODE_READABLE.",
      "D. MODE_WRITEABLE."
    ],
    "respuesta_correcta": "B. MODE_PRIVATE.",
    "explicacion": "Cuando se guarda un archivo en el almacenamiento interno de la aplicación mediante `openFileOutput()`, `MODE_PRIVATE` limita su acceso a la app propietaria en condiciones normales. Por ejemplo, sirve para un fichero local de configuración que otras aplicaciones no necesitan leer."
  },
  {
    "id": 34,
    "pregunta": "Qué unidades de medida en Android se basa en los pixeles de la pantalla.",
    "opciones": [
      "A. px",
      "B. pt",
      "C. dp",
      "D. sp"
    ],
    "respuesta_correcta": "A. px",
    "explicacion": "`px` representa píxeles físicos de la pantalla. `dp` ajusta las dimensiones a la densidad para mantener tamaños visuales similares entre dispositivos. `sp` aplica además la escala de texto del usuario, por lo que suele usarse para fuentes y `dp` para elementos de la interfaz."
  },
  {
    "id": 35,
    "pregunta": "Si queremos que nuestra aplicación saque el máximo rendimiento con una gran flexibilidad optaremos por el desarrollo en:",
    "opciones": [
      "A. Lenguaje nativo",
      "B. Lenguaje multiplataforma",
      "C. Lenguaje multiplataforma basado en HTML5",
      "D. Todas las anteriores son incorrectas."
    ],
    "respuesta_correcta": "A. Lenguaje nativo",
    "explicacion": "El desarrollo nativo permite trabajar directamente con las API y las herramientas de optimización de la plataforma, por ejemplo para controlar la cámara o ajustar el renderizado. Esto da margen de optimización. El rendimiento real depende también del diseño, las bibliotecas y las mediciones de la aplicación."
  },
  {
    "id": 36,
    "pregunta": "Si un elemento posee sombra indica:",
    "opciones": [
      "A. Que está por encima y puede ser más importante en ese momento..",
      "B. Que emplea una gama de colores.",
      "C. Que emplea animaciones adecuadas.",
      "D. Todas las anteriores son correctas."
    ],
    "respuesta_correcta": "A. Que está por encima y puede ser más importante en ese momento..",
    "explicacion": "La sombra comunica elevación visual: hace que un elemento parezca situado por encima de otra superficie. Por ejemplo, un botón flotante proyecta sombra sobre una lista y se distingue de ella. La elevación puede apoyar la jerarquía, pero el contexto de la interfaz determina su importancia."
  },
  {
    "id": 37,
    "pregunta": "Son mensajes que se muestran en la parte superior de la pantalla:",
    "opciones": [
      "A. Notificaciones.",
      "B. Toast",
      "C. Diálogos.",
      "D. Ninguna de las anteriores."
    ],
    "respuesta_correcta": "A. Notificaciones.",
    "explicacion": "Android puede anunciar una notificación con un icono en la barra superior o con un aviso emergente en la parte alta de la pantalla. La presentación depende de su importancia y de los ajustes del sistema. Un `Toast` muestra un aviso breve y un diálogo aparece dentro de la interacción de la app."
  },
  {
    "id": 38,
    "pregunta": "Tipo de mensaje que siempre contiene una marca temporal:",
    "opciones": [
      "A. Diálogos.",
      "B. Toast.",
      "C. Preferencias.",
      "D. Notificación."
    ],
    "respuesta_correcta": "D. Notificación.",
    "explicacion": "Una notificación de Android puede asociar una hora al hecho que comunica, por ejemplo, al momento en que llegó un mensaje. `setWhen()` permite indicar esa hora y `setShowWhen()` controla si aparece en pantalla. El dato y su visibilidad son cuestiones distintas."
  },
  {
    "id": 39,
    "pregunta": "Utilizamos los threads o hilos secundarios para...",
    "opciones": [
      "A. Aliviar la carga del hilo principal para evitar ralentizaciones o bloqueos en este.",
      "B. Realizar solamente tareas síncronas.",
      "C. Ejecutar una copia del hilo principal para que este no se quede bloqueado.",
      "D. Ninguna de las anteriores es correcta."
    ],
    "respuesta_correcta": "A. Aliviar la carga del hilo principal para evitar ralentizaciones o bloqueos en este.",
    "explicacion": "El hilo principal atiende la interfaz y las interacciones. Un hilo secundario puede encargarse de leer un archivo grande o procesar una imagen para que la pantalla siga respondiendo. Cuando el trabajo acaba, el resultado se entrega al hilo principal si hay que actualizar una vista."
  },
  {
    "id": 40,
    "pregunta": "Visualizaciones fuera de la pantalla a la espera de su eliminación o restauración:",
    "opciones": [
      "A. CardView.",
      "B. Palette.",
      "C. Pattern.",
      "D. Scrapped."
    ],
    "respuesta_correcta": "D. Scrapped.",
    "explicacion": "En listas clásicas como `ListView`, las vistas de una fila que sale de pantalla pueden pasar a una reserva de vistas reutilizables, llamada `scrap`. Cuando aparece otra fila, el adaptador puede actualizar una de esas vistas con los datos nuevos en vez de construirla de cero."
  },
  {
    "id": 41,
    "pregunta": "¿Cómo se llama la capa para el desarrollo de aplicaciones iOS?",
    "opciones": [
      "A. Runtime.",
      "B. Core OS",
      "C. Cocoa Touch.",
      "D. ED iOS."
    ],
    "respuesta_correcta": "C. Cocoa Touch.",
    "explicacion": "Cocoa Touch es la capa de frameworks de la arquitectura clásica de iOS destinada a construir aplicaciones. Incluye UIKit, que proporciona elementos para crear pantallas y gestionar la interacción táctil. Piensa en ella como una caja de herramientas para montar la parte de la app con la que interactúas. Core OS se ocupa de servicios de nivel más bajo; runtime significa entorno de ejecución y no es el nombre de esta capa."
  },
  {
    "id": 42,
    "pregunta": "Cuál de estas características es fundamentales en un dispositivo móvil.",
    "opciones": [
      "A. Capacidad de procesado",
      "B. Tamaño y movilidad",
      "C. Conectividad.",
      "D. Todas son correctas."
    ],
    "respuesta_correcta": "D. Todas son correctas.",
    "explicacion": "Las tres características influyen en lo que puede hacer un dispositivo móvil. La capacidad de procesado permite ejecutar aplicaciones; el tamaño y la movilidad facilitan transportarlo y usarlo en diferentes lugares; la conectividad permite intercambiar datos mediante redes o enlaces como Wi-Fi y Bluetooth. Por ejemplo, una app de mapas necesita procesar la ruta, mostrarla en una pantalla pequeña y puede usar internet para actualizar el tráfico. Ninguna de esas características sustituye a las demás."
  },
  {
    "id": 43,
    "pregunta": "Cuál de las siguiente limitaciones debes tener en cuenta a la hora de elegir un lenguaje para el desarrollo de una aplicación:",
    "opciones": [
      "A. Velocidad de procesado.",
      "B. Sistema operativo.",
      "C. Tamaño de pantalla.",
      "D. Conectividad a la red."
    ],
    "respuesta_correcta": "B. Sistema operativo.",
    "explicacion": "El sistema operativo condiciona qué lenguajes, herramientas y bibliotecas puedes utilizar para crear y ejecutar una aplicación. Por ejemplo, Android ofrece soporte para Kotlin y Java, mientras que el desarrollo de iOS utiliza habitualmente Swift. La pantalla, la conexión y la potencia también importan para diseñar la app, pero no determinan por sí solas que un lenguaje sea compatible con la plataforma. Primero comprueba dónde debe funcionar la aplicación y qué herramientas admite ese entorno."
  },
  {
    "id": 44,
    "pregunta": "Cuál es el dispositivo que se caracteriza por tener un tamaño medio y está de camino entre el móvil y el portátil tiene pantalla táctil gran autonomía y poco peso:",
    "opciones": [
      "A. PDA.",
      "B. Tablet.",
      "C. Smartphone.",
      "D. Netbook"
    ],
    "respuesta_correcta": "B. Tablet.",
    "explicacion": "Una tablet combina una pantalla táctil amplia con un formato portátil y ligero. Se sitúa habitualmente entre un teléfono y un ordenador portátil: resulta cómoda para leer, ver vídeos o tomar notas sin necesitar un teclado físico integrado. Un smartphone suele ser más pequeño; un netbook es un portátil pequeño con teclado; una PDA es un tipo de asistente digital personal. La autonomía y el peso concretos dependen del modelo, no son valores iguales en todas las tablets."
  },
  {
    "id": 45,
    "pregunta": "Dentro de los sistemas operativos móviles qué elemento facilita la relación entre el software y el usuario mediante la presentación visual de la información a través de elementos gráficos:",
    "opciones": [
      "A. Entorno de ejecución de aplicaciones",
      "B. Middleware.",
      "C. Interfaces de usuario (UI).",
      "D. Aplicaciones nativas."
    ],
    "respuesta_correcta": "C. Interfaces de usuario (UI).",
    "explicacion": "La interfaz de usuario, o UI, es la parte que permite a una persona interactuar con el programa. En una interfaz gráfica incluye botones, iconos, menús, textos y otros elementos visibles. Por ejemplo, al pulsar el botón de reproducción de un vídeo estás utilizando su UI. El entorno de ejecución hace funcionar el código; el middleware conecta componentes o servicios; y una aplicación nativa es un tipo de aplicación, no el nombre de su interfaz."
  },
  {
    "id": 46,
    "pregunta": "Indica cuál de las siguientes afirmaciones es verdadera:",
    "opciones": [
      "A. Con el 3G se alcanzan velocidades de transmisión de 1Gbps .",
      "B. Podemos clasificar los disp.móviles en Limited Data Mobile Device y Enhanced Data Mobile Device",
      "C. Las distintas generaciones han ido mejorando la comunicación móvil.",
      "D. Los dispositivos móviles cada vez han ido aumentando su tamaño."
    ],
    "respuesta_correcta": "C. Las distintas generaciones han ido mejorando la comunicación móvil.",
    "explicacion": "Las generaciones de redes móviles han ampliado las posibilidades de comunicación: además de llamadas, han permitido transmitir más datos y ofrecer mejores servicios. Una mejora puede consistir en mayor velocidad, más capacidad para atender dispositivos o menor tiempo de respuesta. Esto no significa que cualquier conexión de una generación más reciente sea siempre más rápida: también influyen la cobertura y la congestión. El tamaño físico de los dispositivos no sigue una regla de crecimiento continuo, y 1 Gbps no es una velocidad propia del 3G."
  },
  {
    "id": 47,
    "pregunta": "La principal desventaja de programar en lenguaje nativo es:",
    "opciones": [
      "A. Utilización de lenguajes y paradigmas de programación distintos.",
      "B. No se encuentran disponibles todas la librerías ni herramientas de desarrollo",
      "C. Bajo rendimiento debido a la poca flexibilidad.",
      "D. Necesidad de conocer varios lenguajes para la compatibilidad."
    ],
    "respuesta_correcta": "D. Necesidad de conocer varios lenguajes para la compatibilidad.",
    "explicacion": "Al crear versiones nativas para plataformas diferentes, normalmente necesitas conocer sus respectivos lenguajes y herramientas. Por ejemplo, puedes desarrollar una versión para Android con Kotlin y otra para iOS con Swift. El esfuerzo no termina al escribirlas: también debes mantener y probar ambas versiones. Esa es la dificultad de dar soporte a varias plataformas; no significa que toda app nativa necesite varios lenguajes si solo se dirige a un sistema operativo. El desarrollo nativo no se caracteriza por un bajo rendimiento."
  },
  {
    "id": 48,
    "pregunta": "Qué elemento relaciona el hardware con el software:",
    "opciones": [
      "A. Kernel.",
      "B. UI.",
      "C. API.",
      "D. HTML5."
    ],
    "respuesta_correcta": "A. Kernel.",
    "explicacion": "El kernel es el núcleo del sistema operativo. Gestiona recursos como el procesador y la memoria y coordina el acceso al hardware mediante controladores. Cuando una app necesita leer un archivo, el sistema tramita esa petición para que no tenga que controlar directamente el dispositivo de almacenamiento. La UI conecta al usuario con la aplicación; una API define cómo solicitar funciones a un componente; HTML5 es una tecnología web. No deben confundirse esas funciones con la del núcleo del sistema."
  },
  {
    "id": 49,
    "pregunta": "Qué generación de comunicación móvil está basado en el UMTS (Universal Mobile Telecommunications System):",
    "opciones": [
      "A. Primera generación.",
      "B. Segunda generación.",
      "C. Tercera generación",
      "D. Cuarta generación."
    ],
    "respuesta_correcta": "C. Tercera generación",
    "explicacion": "UMTS significa Universal Mobile Telecommunications System y es una tecnología de tercera generación, o 3G. Permitió ampliar los servicios de datos móviles respecto a las redes anteriores, facilitando actividades como navegar por internet desde el teléfono. Una asociación útil para recordar es UMTS → 3G. No hay que confundirlo con LTE, asociado a la evolución hacia 4G, ni interpretar que todas las redes 3G del mundo utilizan exclusivamente UMTS."
  },
  {
    "id": 50,
    "pregunta": "Si queremos que nuestra aplicación saque el máximo rendimiento con una gran flexibilidad optaremos por el desarrollo en:",
    "opciones": [
      "A. Lenguaje nativo",
      "B. Lenguaje multiplataforma",
      "C. Lenguaje multiplataforma basado en HTML5",
      "D. Todas las anteriores son incorrectas."
    ],
    "respuesta_correcta": "A. Lenguaje nativo",
    "explicacion": "El desarrollo nativo permite aprovechar las herramientas y las API específicas del sistema operativo para ajustar el comportamiento y el rendimiento de la app. Por ejemplo, puedes integrar funciones de cámara o gráficos usando directamente las capacidades que ofrece la plataforma. Aquí la flexibilidad se refiere al control dentro de ese sistema, no a reutilizar el mismo código en todos los dispositivos. Una app nativa no es automáticamente más rápida: el resultado también depende de su diseño y optimización."
  },
  {
    "id": 51,
    "pregunta": "¿Con qué versión de Android se produce un importante cambio en la gestión de permisos?",
    "opciones": [
      "A. Jelly Bean.",
      "B. Lollipop.",
      "C. Marshmallow.",
      "D. Oreo."
    ],
    "respuesta_correcta": "C. Marshmallow.",
    "explicacion": "Android 6.0 Marshmallow, correspondiente al nivel de API 23, introdujo el modelo de permisos en tiempo de ejecución. Desde esta versión, las aplicaciones que solicitan permisos peligrosos deben comprobarlos y pedirlos cuando necesitan acceder a la función protegida, y el usuario puede aceptarlos o rechazarlos. Antes, esos permisos se concedían principalmente durante la instalación de la aplicación."
  },
  {
    "id": 52,
    "pregunta": "¿Cuál de estas carpetas no está incluida en los recursos de un proyecto?",
    "opciones": [
      "A. Carpeta res/layout.",
      "B. Carpeta res/mipmap.",
      "C. Carpeta res/Gradle.",
      "D. Carpeta res/values."
    ],
    "respuesta_correcta": "C. Carpeta res/Gradle.",
    "explicacion": "La carpeta res contiene recursos que la aplicación utiliza sin incluirlos directamente en el código. En res/layout se guardan diseños XML, res/mipmap se utiliza habitualmente para iconos de lanzamiento y res/values contiene valores como cadenas, colores o estilos. Gradle es el sistema de construcción del proyecto y utiliza archivos y directorios propios, pero no existe una carpeta de recursos res/Gradle."
  },
  {
    "id": 53,
    "pregunta": "¿Cuál de estas frases sobre el archivo Manifest es verdadera?",
    "opciones": [
      "A. El archivo Manifest es necesario para que se pueda ejecutar el código de la aplicación.",
      "B. El archivo Manifest contiene las variables estáticas en las que se identifica el tipo de recurso.",
      "C. El archivo Manifest es un archivo de tipo .html.",
      "D. Ninguna de las anteriores es correcta."
    ],
    "respuesta_correcta": "A. El archivo Manifest es necesario para que se pueda ejecutar el código de la aplicación.",
    "explicacion": "AndroidManifest.xml describe información esencial que el sistema necesita antes de iniciar componentes de la aplicación. Declara actividades, servicios, receptores, proveedores, permisos y características necesarias del dispositivo. No es un archivo HTML ni contiene los identificadores generados de los recursos. Si un componente que debe ser conocido por Android no está declarado correctamente, el sistema no podrá utilizarlo como se espera."
  },
  {
    "id": 54,
    "pregunta": "¿Cuál de estos puede ser considerado como el componente principal de una aplicación?",
    "opciones": [
      "A. Activity.",
      "B. Service.",
      "C. Content Provider.",
      "D. Broadcast Receiver."
    ],
    "respuesta_correcta": "A. Activity.",
    "explicacion": "Una Activity representa normalmente una pantalla con la que el usuario puede interactuar, por lo que suele actuar como punto de entrada principal de muchas aplicaciones. Android también define Services, Broadcast Receivers y Content Providers, cada uno con una finalidad y un ciclo de vida distintos. Una aplicación puede funcionar sin una interfaz visible, pero en una app interactiva la Activity es el componente central de la experiencia en pantalla."
  },
  {
    "id": 55,
    "pregunta": "¿Cuál es la función principal de la Clase R en Android en relación con los recursos?",
    "opciones": [
      "A. Almacena directamente valores de recursos como \"Hola mundo\".",
      "B. Mantiene referencias de recursos en memoria con direcciones específicas.",
      "C. Se encarga solo de la lectura de archivos XML.",
      "D. No tiene ninguna función en la gestión de recursos."
    ],
    "respuesta_correcta": "B. Mantiene referencias de recursos en memoria con direcciones específicas.",
    "explicacion": "Las herramientas de compilación generan la clase R con identificadores enteros para los recursos incluidos en res. El código puede referirse a ellos mediante expresiones como R.string.titulo o R.drawable.icono. La clase R no almacena directamente el texto ni la imagen y tampoco se limita a leer XML: proporciona referencias que permiten al sistema localizar el recurso correspondiente. Técnicamente son identificadores, no direcciones de memoria que el programador deba administrar."
  },
  {
    "id": 56,
    "pregunta": "¿Mediante qué herramienta se comunica Android Studio con el dispositivo móvil?",
    "opciones": [
      "A. AVD.",
      "B. ADB.",
      "C. APK.",
      "D. APP."
    ],
    "respuesta_correcta": "B. ADB.",
    "explicacion": "ADB significa Android Debug Bridge. Es una herramienta cliente-servidor que permite comunicarse con un dispositivo o emulador para instalar aplicaciones, ejecutar comandos, consultar registros y realizar tareas de depuración. AVD define la configuración de un dispositivo virtual y APK es un formato de paquete instalable; ninguno de ellos sustituye el canal de comunicación que proporciona ADB."
  },
  {
    "id": 57,
    "pregunta": "Android es un sistema que está basado en:",
    "opciones": [
      "A. Windows.",
      "B. Linux.",
      "C. Macintosh.",
      "D. MIUI."
    ],
    "respuesta_correcta": "B. Linux.",
    "explicacion": "Android utiliza el kernel de Linux como base para gestionar procesos, memoria, seguridad, red y controladores de hardware. Sobre ese núcleo incorpora sus propias bibliotecas, entorno de ejecución, framework y aplicaciones. MIUI es una capa y distribución de Android utilizada en determinados dispositivos; Windows y macOS son familias de sistemas diferentes."
  },
  {
    "id": 58,
    "pregunta": "Cuando pongas un nombre a una aplicación:",
    "opciones": [
      "A. Es conveniente que todo sea en mayúsculas.",
      "B. Es conveniente que todo sea en minúsculas.",
      "C. Por motivos de seguridad, debe tener letras, números y signos de puntuación.",
      "D. Es conveniente que tan solo sea mayúscula la primera letra."
    ],
    "respuesta_correcta": "D. Es conveniente que tan solo sea mayúscula la primera letra.",
    "explicacion": "El nombre visible de una aplicación debe ser breve, legible y mantener una capitalización coherente, como ocurre normalmente al escribir un nombre propio o un título. No necesita incorporar números ni signos por seguridad y escribirlo completamente en mayúsculas puede dificultar la lectura. Esta recomendación se refiere a la etiqueta que ve el usuario; el identificador técnico del paquete sigue reglas distintas."
  },
  {
    "id": 59,
    "pregunta": "Di cuál de las siguientes afirmaciones es verdadera:",
    "opciones": [
      "A. Android es un sistema operativo obsoleto.",
      "B. Los componentes de una aplicación tienen el mismo ciclo de vida.",
      "C. Los componentes de Android son Activity, Content, Intent y Broadcast Receiver.",
      "D. En Android a cada aplicación se le asigna de forma automática un identificador."
    ],
    "respuesta_correcta": "D. En Android a cada aplicación se le asigna de forma automática un identificador.",
    "explicacion": "Android ejecuta cada aplicación dentro de un entorno aislado y le asigna por defecto un identificador de usuario de Linux único. Los permisos de sus archivos se apoyan en ese identificador para limitar el acceso desde otras aplicaciones. Los cuatro tipos principales de componentes son Activity, Service, Broadcast Receiver y Content Provider; no comparten un único ciclo de vida, e Intent es un mecanismo de comunicación, no uno de esos cuatro componentes."
  },
  {
    "id": 60,
    "pregunta": "Di cuál de las siguientes afirmaciones es verdadera:",
    "opciones": [
      "A. Entre los recursos de una aplicación encontramos código que se ejecuta.",
      "B. La estructura de un proyecto viene dada por la clase R.",
      "C. Los recursos se gestionan a través de ficheros XML y tienen un identificador (ID).",
      "D. Los recursos se encuentran en la carpeta Manifest."
    ],
    "respuesta_correcta": "C. Los recursos se gestionan a través de ficheros XML y tienen un identificador (ID).",
    "explicacion": "Los recursos separan del código elementos como textos, colores, estilos, diseños, imágenes o animaciones. Muchos se definen mediante XML y las herramientas generan identificadores accesibles desde la clase R. El código ejecutable no es un recurso de res, el Manifest es un archivo de configuración y la clase R refleja los identificadores generados, pero no determina por sí sola toda la estructura del proyecto."
  },
  {
    "id": 61,
    "pregunta": "¿Cuál de los siguientes elementos no pertenece a un Intent?",
    "opciones": [
      "A. Dirección.",
      "B. Flags.",
      "C. Acción.",
      "D. Datos."
    ],
    "respuesta_correcta": "A. Dirección.",
    "explicacion": "Un Intent puede incluir el componente de destino, una acción, datos, categorías, información adicional y flags que indican al sistema cómo debe ejecutarlo. «Dirección» no es uno de sus elementos definidos. No debe confundirse con la URI que puede aparecer en el campo de datos de un Intent."
  },
  {
    "id": 62,
    "pregunta": "¿Cuál de los siguientes no es un uso habitual de un Intent?",
    "opciones": [
      "A. Comenzar una actividad.",
      "B. Comenzar un servicio.",
      "C. Almacenar un dato.",
      "D. Entregar un mensaje."
    ],
    "respuesta_correcta": "C. Almacenar un dato.",
    "explicacion": "Los Intents sirven para solicitar acciones a componentes de Android: pueden iniciar una Activity, poner en marcha un Service o enviar un mensaje mediante un broadcast. También pueden transportar pequeños datos como extras, pero ese transporte no equivale a almacenarlos de forma persistente. Para guardar información se utilizan mecanismos como preferencias, archivos o bases de datos."
  },
  {
    "id": 63,
    "pregunta": "¿De qué forma podemos nombrar un método?",
    "opciones": [
      "A. Con setComponent().",
      "B. Con setClass().",
      "C. Con setClassName().",
      "D. Todas son correctas."
    ],
    "respuesta_correcta": "D. Todas son correctas.",
    "explicacion": "Al construir un Intent explícito se puede indicar su componente de destino con setComponent(), setClass() o setClassName(). Cada método recibe la información de una forma distinta: un ComponentName, una clase o el nombre del paquete y de la clase. Los tres permiten concretar qué componente debe recibir el Intent."
  },
  {
    "id": 64,
    "pregunta": "¿En qué estado del proceso de una actividad el usuario puede interactuar con él?",
    "opciones": [
      "A. Foreground Process.",
      "B. Visible Process.",
      "C. Service Process.",
      "D. Background Process."
    ],
    "respuesta_correcta": "A. Foreground Process.",
    "explicacion": "Un proceso está en primer plano cuando contiene la Activity situada en la parte superior de la pantalla y el usuario está interactuando con ella. Android considera estos procesos prioritarios porque son necesarios para la tarea actual. Un proceso visible puede mostrar contenido, pero no tiene por qué ser el que recibe la interacción directa."
  },
  {
    "id": 65,
    "pregunta": "¿En qué tipo de recurso se almacenan las instancias del método onSaveInstanceState?",
    "opciones": [
      "A. En un recurso XML.",
      "B. En un Bundle de memoria.",
      "C. En un fichero SQLite.",
      "D. Ninguna de las anteriores es correcta."
    ],
    "respuesta_correcta": "B. En un Bundle de memoria.",
    "explicacion": "onSaveInstanceState() recibe un Bundle en el que se guardan pares clave-valor con el estado temporal de la Activity. Ese Bundle permite restaurar datos de interfaz si la Activity se recrea, por ejemplo, después de girar el dispositivo. No sustituye a una base de datos ni debe utilizarse para guardar grandes cantidades de información."
  },
  {
    "id": 66,
    "pregunta": "¿Qué método no se incluye en el ciclo de vida visible?",
    "opciones": [
      "A. onCreate().",
      "B. onStart().",
      "C. onResume().",
      "D. onPause()."
    ],
    "respuesta_correcta": "A. onCreate().",
    "explicacion": "La vida visible de una Activity se sitúa entre onStart() y onStop(): durante ese intervalo la interfaz puede verse total o parcialmente. onResume() y onPause() marcan la etapa en primer plano dentro de ese periodo. onCreate() pertenece a la creación inicial de la Activity y prepara su estado y su interfaz antes de que pase a ser visible."
  },
  {
    "id": 67,
    "pregunta": "¿Cómo denominamos a los Intents en los que declaramos la acción que queremos realizar?",
    "opciones": [
      "A. ActionIntent.",
      "B. PendingIntent.",
      "C. Explícito.",
      "D. Implícito."
    ],
    "respuesta_correcta": "D. Implícito.",
    "explicacion": "Un Intent implícito expresa la acción que se desea realizar y, cuando corresponde, los datos sobre los que debe actuar, pero no identifica directamente el componente receptor. Android compara esa información con los filtros disponibles y elige una aplicación compatible o permite que el usuario la seleccione. En un Intent explícito sí se especifica el componente de destino."
  },
  {
    "id": 68,
    "pregunta": "El método onSaveInstanceState se utiliza...",
    "opciones": [
      "A. Cuando queremos hacer visible una actividad.",
      "B. Cuando queremos crear una actividad.",
      "C. Cuando queremos guardar el estado de una actividad antes de cerrarla.",
      "D. Cuando queremos destruir una aplicación."
    ],
    "respuesta_correcta": "C. Cuando queremos guardar el estado de una actividad antes de cerrarla.",
    "explicacion": "onSaveInstanceState() permite conservar información temporal necesaria para reconstruir una Activity si el sistema la destruye y después debe crearla de nuevo. Por ejemplo, puede guardar una selección o la posición actual de una pantalla. La creación y la visibilidad se gestionan mediante otros callbacks del ciclo de vida, y los datos permanentes requieren almacenamiento persistente."
  },
  {
    "id": 69,
    "pregunta": "En un sistema de pila de tipo LIFO:",
    "opciones": [
      "A. Los elementos que entran salen en el mismo orden que entraron.",
      "B. Los últimos elementos en entrar son los primeros en salir.",
      "C. Los primeros elementos en entrar son los primeros en salir.",
      "D. Los últimos elementos en salir son los últimos que han entrado."
    ],
    "respuesta_correcta": "B. Los últimos elementos en entrar son los primeros en salir.",
    "explicacion": "LIFO significa Last In, First Out: el último elemento añadido es el primero que se retira. La pila de actividades de Android sigue esta idea; una nueva Activity se coloca encima y, al volver atrás, se elimina primero la Activity superior para mostrar la anterior."
  },
  {
    "id": 70,
    "pregunta": "¿Qué no podemos hacer con un PendingIntent?",
    "opciones": [
      "A. Podemos realizar acciones diferidas.",
      "B. Podemos construir notificaciones.",
      "C. Podemos iniciar aplicaciones que esperen resultados.",
      "D. Podemos realizar acciones sin necesidad de que la actividad creadora esté activa."
    ],
    "respuesta_correcta": "C. Podemos iniciar aplicaciones que esperen resultados.",
    "explicacion": "Un PendingIntent es un permiso encapsulado para que otro componente ejecute más tarde una acción definida por la aplicación creadora, incluso si esta ya no está activa. Se usa habitualmente en notificaciones y puede iniciar una Activity, enviar un broadcast o iniciar un Service. No representa el flujo de iniciar una Activity esperando que devuelva un resultado a la Activity creadora."
  },
  {
    "id": 71,
    "pregunta": "android:layout_rowSpan pertenece a:",
    "opciones": [
      "A. RelativeLayout.",
      "B. ConstraintLayout.",
      "C. GridLayout.",
      "D. Ninguna de las anteriores."
    ],
    "respuesta_correcta": "C. GridLayout.",
    "explicacion": "En un GridLayout, android:layout_rowSpan indica cuántas filas consecutivas abarca una vista. Por ejemplo, una imagen con rowSpan de 2 puede ocupar el espacio de dos filas de la misma columna. layout_columnSpan hace lo equivalente a lo ancho."
  },
  {
    "id": 72,
    "pregunta": "android:orientation nos permite:",
    "opciones": [
      "A. Redimensionar la pantalla cuando esta gira.",
      "B. Girar un elemento cuando la pantalla ha rotado.",
      "C. Apilar elementos, tanto en vertical como horizontal.",
      "D. Ninguna de las anteriores."
    ],
    "respuesta_correcta": "D. Ninguna de las anteriores.",
    "explicacion": "El atributo android:orientation no redimensiona la pantalla ni gira por sí mismo un elemento. En los contenedores que lo admiten, como LinearLayout, establece una única dirección de colocación para sus hijos: vertical u horizontal. Ninguna de las descripciones propuestas expresa con precisión ese comportamiento."
  },
  {
    "id": 73,
    "pregunta": "android:layout_alignTop determina la posición relativa con respecto a:",
    "opciones": [
      "A. Posición relativa al control.",
      "B. Alineación con respecto al control.",
      "C. Posición relativa al layout padre.",
      "D. Todas las anteriores son correctas."
    ],
    "respuesta_correcta": "B. Alineación con respecto al control.",
    "explicacion": "En RelativeLayout, layout_alignTop coloca el borde superior de una vista a la misma altura que el de otra. Por ejemplo, puede alinear el inicio de dos botones de diferente altura. Para alinearlo con la parte superior del contenedor existe layout_alignParentTop."
  },
  {
    "id": 74,
    "pregunta": "El parámetro android:layout_span pertenece a:",
    "opciones": [
      "A. RelativeLayout.",
      "B. ConstraintLayout.",
      "C. TableLayout.",
      "D. Ninguna de las anteriores."
    ],
    "respuesta_correcta": "C. TableLayout.",
    "explicacion": "En una tabla Android, layout_span se aplica a una vista hija de TableRow. Por ejemplo, ponerlo a 2 hace que una celda se extienda sobre dos columnas consecutivas. TableLayout organiza el conjunto de filas y TableRow determina la posición de cada celda."
  },
  {
    "id": 75,
    "pregunta": "Es una fusión de LinearLayout y TableRow:",
    "opciones": [
      "A. RelativeLayout.",
      "B. TableLayout.",
      "C. GridLayout.",
      "D. Ninguna de las anteriores."
    ],
    "respuesta_correcta": "B. TableLayout.",
    "explicacion": "TableLayout organiza la interfaz en filas y columnas. Sus filas suelen representarse mediante TableRow: el contenedor dispone las filas verticalmente y cada fila distribuye sus celdas horizontalmente, combinando así ambos patrones de organización."
  },
  {
    "id": 76,
    "pregunta": "FrameLayout:",
    "opciones": [
      "A. Permite apilar elementos hijos uno detrás de otro de manera vertical o horizontal.",
      "B. Permite asignar coordenadas absolutas a los elementos que contiene.",
      "C. Permite controlar a todos los demás hijos de forma alineada con la esquina superior izquierda.",
      "D. Permite distribuir los elementos en forma de tabla."
    ],
    "respuesta_correcta": "C. Permite controlar a todos los demás hijos de forma alineada con la esquina superior izquierda.",
    "explicacion": "FrameLayout coloca sus vistas hijas dentro de una misma superficie y, si no se indica otra gravedad, toma como referencia la esquina superior izquierda. Cuando contiene varias vistas, estas pueden quedar superpuestas, por lo que suele reservarse para mostrar un elemento principal o capas controladas."
  },
  {
    "id": 77,
    "pregunta": "layout_height es un tipo de atributo:",
    "opciones": [
      "A. De posición.",
      "B. Para los márgenes.",
      "C. Para el espaciado.",
      "D. Ninguna de las anteriores."
    ],
    "respuesta_correcta": "A. De posición.",
    "explicacion": "layout_height forma parte de los parámetros de disposición de una vista y define la altura que debe ocupar dentro de su contenedor. Puede expresarse con una medida concreta o mediante valores como match_parent y wrap_content."
  },
  {
    "id": 78,
    "pregunta": "Permite asignar coordenadas absolutas a los elementos que contiene:",
    "opciones": [
      "A. RelativeLayout.",
      "B. TableLayout.",
      "C. GridLayout.",
      "D. Ninguna de las anteriores es correcta."
    ],
    "respuesta_correcta": "D. Ninguna de las anteriores es correcta.",
    "explicacion": "RelativeLayout, TableLayout y GridLayout colocan sus hijos mediante reglas, filas o cuadrículas, no mediante coordenadas absolutas. El antiguo AbsoluteLayout sí permitía indicar posiciones x e y, pero quedó obsoleto porque no se adapta bien a distintos tamaños de pantalla."
  },
  {
    "id": 79,
    "pregunta": "Permite colocar los diferentes layouts en referencia a otros contenedores, especificando la posición de un objeto en referencia al elemento padre:",
    "opciones": [
      "A. RelativeLayout.",
      "B. TableLayout.",
      "C. GridLayout.",
      "D. Ninguna de las anteriores es correcta."
    ],
    "respuesta_correcta": "A. RelativeLayout.",
    "explicacion": "RelativeLayout permite situar una vista en relación con otras vistas o con el propio contenedor padre. Por ejemplo, puede alinearla con un borde del padre, centrarla o colocarla encima, debajo o al lado de otro control."
  },
  {
    "id": 80,
    "pregunta": "RelativeLayout puede estructurarse con la:",
    "opciones": [
      "A. Posición relativa al control.",
      "B. Alineación con respecto al control.",
      "C. Posición relativa al layout padre.",
      "D. Todas las anteriores son correctas."
    ],
    "respuesta_correcta": "D. Todas las anteriores son correctas.",
    "explicacion": "Las reglas de RelativeLayout permiten colocar una vista respecto a otro control, alinear bordes entre controles y posicionarla respecto al contenedor padre. Estas posibilidades pueden combinarse para construir la distribución de la pantalla."
  },
  {
    "id": 81,
    "pregunta": "android:background en TextView permite:",
    "opciones": [
      "A. Establecer el fondo.",
      "B. Definir el estilo de texto.",
      "C. Establecer el tipo de letra.",
      "D. Ninguna de las anteriores es correcta."
    ],
    "respuesta_correcta": "A. Establecer el fondo.",
    "explicacion": "El atributo android:background establece el recurso que se dibuja detrás del contenido de una vista. En un TextView puede utilizar un color, una imagen o un drawable sin modificar el estilo ni el tipo de letra del texto."
  },
  {
    "id": 82,
    "pregunta": "En SeekBar, android:thumb permite:",
    "opciones": [
      "A. Personalizar el aspecto de la barra de desplazamiento.",
      "B. Definir la orientación del deslizable (vertical u horizontal).",
      "C. Personalizar la imagen del elemento deslizable.",
      "D. Todas las anteriores son correctas."
    ],
    "respuesta_correcta": "C. Personalizar la imagen del elemento deslizable.",
    "explicacion": "En un SeekBar, el thumb es el indicador que la persona arrastra para elegir un valor. El atributo android:thumb permite asignarle un drawable y personalizar su apariencia, mientras que el aspecto de la pista se configura mediante otros atributos."
  },
  {
    "id": 83,
    "pregunta": "Equivale a ComboBox en otros lenguajes de programación:",
    "opciones": [
      "A. CheckBox.",
      "B. Spinner.",
      "C. RadioButton.",
      "D. Ninguna de las anteriores."
    ],
    "respuesta_correcta": "B. Spinner.",
    "explicacion": "Spinner muestra una selección y despliega una lista de alternativas. Por ejemplo, una app puede usarlo para escoger un país y mostrar luego el país elegido. Se parece a un ComboBox de selección, aunque un ComboBox editable puede permitir escribir una opción nueva."
  },
  {
    "id": 84,
    "pregunta": "Es una animación de texto de TextView:",
    "opciones": [
      "A. Traslación.",
      "B. Rotación.",
      "C. Aparición.",
      "D. Todas las anteriores son correctas."
    ],
    "respuesta_correcta": "D. Todas las anteriores son correctas.",
    "explicacion": "Un TextView puede animarse porque hereda de View. Por ejemplo, después de mostrar un título se puede deslizarlo con una traslación, girarlo con una rotación o hacer que aparezca variando su opacidad. Estas operaciones afectan a cómo se dibuja la vista."
  },
  {
    "id": 85,
    "pregunta": "Este formato de color \"255, 120, 0, 250\" pertenece al código:",
    "opciones": [
      "A. Hexadecimal.",
      "B. ARGB.",
      "C. RGB.",
      "D. Ninguna de las anteriores es correcta."
    ],
    "respuesta_correcta": "B. ARGB.",
    "explicacion": "ARGB ordena los canales alfa, rojo, verde y azul. En el ejemplo, el alfa 255 significa que el color es opaco, y 120, 0 y 250 son sus componentes de color. Si se reduce el alfa, el mismo color deja ver más del fondo."
  },
  {
    "id": 86,
    "pregunta": "Objeto que permite la selección de un único valor numérico entre unos valores predefinidos en la aplicación:",
    "opciones": [
      "A. CheckBox.",
      "B. Spinner.",
      "C. RadioButton.",
      "D. Ninguna de las anteriores."
    ],
    "respuesta_correcta": "D. Ninguna de las anteriores.",
    "explicacion": "El control descrito es SeekBar: permite seleccionar un valor numérico dentro de un intervalo moviendo un indicador. CheckBox representa una elección booleana, Spinner selecciona un elemento de una lista y RadioButton se utiliza para escoger una opción de un grupo; por eso ninguna de las tres primeras respuestas identifica el control descrito."
  },
  {
    "id": 87,
    "pregunta": "Permite seleccionar varias opciones de una lista:",
    "opciones": [
      "A. CheckBox.",
      "B. Spinner.",
      "C. RadioButton.",
      "D. Ninguna de las anteriores."
    ],
    "respuesta_correcta": "A. CheckBox.",
    "explicacion": "Cada CheckBox mantiene un estado marcado o desmarcado independiente. Al utilizar varios, la persona puede activar simultáneamente todas las opciones que necesite, a diferencia de un grupo de RadioButton, que normalmente limita la selección a una sola."
  },
  {
    "id": 88,
    "pregunta": "ProgressBar posee dos tipos diferentes de barras:",
    "opciones": [
      "A. Vertical y horizontal.",
      "B. Vertical y lineal.",
      "C. Lineal y circular.",
      "D. Ninguna de las anteriores es correcta."
    ],
    "respuesta_correcta": "C. Lineal y circular.",
    "explicacion": "ProgressBar puede representarse con una barra lineal o con un indicador circular. Además, puede mostrar un progreso determinado cuando se conoce el avance o funcionar de forma indeterminada mientras la duración de la tarea es desconocida."
  },
  {
    "id": 89,
    "pregunta": "SeekBar permite:",
    "opciones": [
      "A. La selección de un único valor numérico entre unos valores predefinidos en la aplicación.",
      "B. Poseer dos estados con una barra deslizante.",
      "C. Añadir imágenes a un botón.",
      "D. Ninguna de las anteriores."
    ],
    "respuesta_correcta": "A. La selección de un único valor numérico entre unos valores predefinidos en la aplicación.",
    "explicacion": "SeekBar representa un intervalo numérico y permite elegir una posición concreta desplazando su indicador. Es apropiado para ajustes como el volumen o el brillo, donde el valor debe variar dentro de unos límites definidos."
  },
  {
    "id": 90,
    "pregunta": "textCapSentences de EditText permite:",
    "opciones": [
      "A. La introducción de múltiples líneas.",
      "B. Desactivar la escritura predictiva.",
      "C. Poner en mayúscula la primera letra de cada frase.",
      "D. Introducir una contraseña, pero de modo visible."
    ],
    "respuesta_correcta": "C. Poner en mayúscula la primera letra de cada frase.",
    "explicacion": "textCapSentences es una opción del tipo de entrada de texto que solicita al teclado poner en mayúscula el primer carácter de cada oración. No activa por sí misma el modo multilínea ni configura el campo como contraseña."
  },
  {
    "id": 91,
    "pregunta": "android:gravity de GridView permite:",
    "opciones": [
      "A. La introducción de múltiples líneas en una fila.",
      "B. Definir el modo en que se extenderán las columnas.",
      "C. Definir la separación vertical entre las filas del GridView.",
      "D. Definir el posicionamiento del contenido en cada celda."
    ],
    "respuesta_correcta": "D. Definir el posicionamiento del contenido en cada celda.",
    "explicacion": "android:gravity indica cómo se coloca el elemento en el espacio de su celda. Por ejemplo, center centra un elemento más estrecho que su celda. stretchMode decide cómo repartir el ancho sobrante y verticalSpacing controla la separación entre filas."
  },
  {
    "id": 92,
    "pregunta": "android:stretchMode de GridView permite:",
    "opciones": [
      "A. La introducción de múltiples líneas en una fila.",
      "B. Definir el modo en que se extenderán las columnas.",
      "C. Definir la separación vertical entre las filas del GridView.",
      "D. Definir el posicionamiento del contenido en cada celda."
    ],
    "respuesta_correcta": "B. Definir el modo en que se extenderán las columnas.",
    "explicacion": "android:stretchMode decide qué hacer con el espacio horizontal que sobra en GridView. Por ejemplo, columnWidth puede ensanchar las columnas para aprovechar el ancho disponible. Otros modos reparten ese espacio entre columnas o conservan el tamaño y la separación."
  },
  {
    "id": 93,
    "pregunta": "El menú de opciones es el típico menú que nos podemos encontrar en cualquier aplicación:",
    "opciones": [
      "A. OptionsMenu.",
      "B. SubMenu.",
      "C. Menú contextual.",
      "D. Todas las anteriores son correctas."
    ],
    "respuesta_correcta": "A. OptionsMenu.",
    "explicacion": "OptionsMenu reúne las acciones principales que afectan a la pantalla o a la aplicación, como buscar, crear contenido o abrir los ajustes. Sus elementos pueden mostrarse en la barra de la aplicación o dentro del menú de desbordamiento."
  },
  {
    "id": 94,
    "pregunta": "En ListView lo usaremos para cambiar el color de la línea divisoria:",
    "opciones": [
      "A. android:divider.",
      "B. android:footerDividersEnabled.",
      "C. android:headerDividerEnabled.",
      "D. Ninguna de las anteriores."
    ],
    "respuesta_correcta": "A. android:divider.",
    "explicacion": "android:divider asigna el drawable o el color que ListView dibuja entre sus elementos. Los atributos relacionados con header y footer controlan si se dibujan divisores junto a las cabeceras o los pies, pero no definen su color."
  },
  {
    "id": 95,
    "pregunta": "En ListView lo usaremos para cambiar el grosor de la línea divisoria:",
    "opciones": [
      "A. android:divider.",
      "B. android:dividerHeight.",
      "C. android:footerDividersEnabled.",
      "D. android:headerDividerEnabled."
    ],
    "respuesta_correcta": "B. android:dividerHeight.",
    "explicacion": "android:dividerHeight fija el grosor vertical del separador entre filas de ListView. Por ejemplo, puede fijarse a 2dp para distinguir cada elemento. El atributo divider elige el recurso gráfico de la línea; si no se fija la altura, se puede usar la que aporta ese recurso."
  },
  {
    "id": 96,
    "pregunta": "Es un tipo de menú:",
    "opciones": [
      "A. POJO.",
      "B. Action Bar.",
      "C. Dirty View.",
      "D. ScrapViews."
    ],
    "respuesta_correcta": "B. Action Bar.",
    "explicacion": "La Action Bar es la barra superior donde una pantalla puede mostrar el título, la navegación y acciones como «Buscar». Las acciones que no caben pueden agruparse en un menú de desbordamiento. La barra organiza el acceso al menú y también cumple otras funciones."
  },
  {
    "id": 97,
    "pregunta": "Menú dentro de un menú:",
    "opciones": [
      "A. Menú contextual.",
      "B. SubMenú.",
      "C. IntraMenú.",
      "D. Ninguno de los anteriores."
    ],
    "respuesta_correcta": "B. SubMenú.",
    "explicacion": "Un submenú agrupa acciones dentro de una opción del menú principal. Por ejemplo, «Ordenar por» puede abrir un grupo con «Nombre» y «Fecha». Así se pueden añadir alternativas relacionadas sin ponerlas todas en el primer nivel."
  },
  {
    "id": 98,
    "pregunta": "Un adaptador sirve de enlace entre:",
    "opciones": [
      "A. El menú y la vista adaptada.",
      "B. El menú y los elementos que lo componen.",
      "C. La fuente de datos y la vista adaptada.",
      "D. Todas las anteriores son incorrectas."
    ],
    "respuesta_correcta": "C. La fuente de datos y la vista adaptada.",
    "explicacion": "Un Adapter recibe datos y los presenta en un componente como ListView. Por ejemplo, para una lista de contactos toma cada nombre y lo coloca en la vista correspondiente. Puede rellenar de nuevo una vista de fila ya existente para evitar crear otra al desplazar la lista."
  },
  {
    "id": 99,
    "pregunta": "Un scroll es:",
    "opciones": [
      "A. Un adaptador.",
      "B. Un tipo de ArrayAdapter.",
      "C. Un tipo de BaseAdapter.",
      "D. Ninguna de las anteriores."
    ],
    "respuesta_correcta": "D. Ninguna de las anteriores.",
    "explicacion": "El desplazamiento o scroll permite recorrer contenido que no cabe completo en el área visible. No es un adaptador ni una clase derivada de ArrayAdapter o BaseAdapter; controles como ScrollView proporcionan ese comportamiento."
  },
  {
    "id": 100,
    "pregunta": "Visión fuera de la pantalla que se prepara de antemano por el adaptador para ser mostrada:",
    "opciones": [
      "A. POJO.",
      "B. Action Bar.",
      "C. Dirty View.",
      "D. ScrapViews."
    ],
    "respuesta_correcta": "C. Dirty View.",
    "explicacion": "Una Dirty View es una vista que debe prepararse o actualizarse con los datos de la posición que va a mostrarse. Las ScrapViews, en cambio, son vistas retiradas de la pantalla que se conservan para poder reutilizarlas y evitar crear objetos nuevos innecesariamente."
  },
  {
    "id": 101,
    "pregunta": "DatePickerDialog es un tipo de:",
    "opciones": [
      "A. Mensaje Toast.",
      "B. Notificación.",
      "C. Preferencia.",
      "D. Todas las anteriores son incorrectas."
    ],
    "respuesta_correcta": "D. Todas las anteriores son incorrectas.",
    "explicacion": "DatePickerDialog es un diálogo especializado que presenta controles para seleccionar una fecha. No pertenece a los mensajes Toast, las notificaciones ni las preferencias: forma parte de los componentes de diálogo de Android."
  },
  {
    "id": 102,
    "pregunta": "Este tipo de opción solo tiene dos estados posibles, activado o desactivado:",
    "opciones": [
      "A. CheckBoxPreference.",
      "B. EditTextPreference.",
      "C. ListPreference.",
      "D. Ninguna de las anteriores."
    ],
    "respuesta_correcta": "A. CheckBoxPreference.",
    "explicacion": "CheckBoxPreference guarda un valor booleano. Por ejemplo, una casilla «Reproducir sonido» deja la opción activada o desactivada. EditTextPreference almacena texto y ListPreference guarda una de varias opciones, como el idioma elegido."
  },
  {
    "id": 103,
    "pregunta": "Image Asset Studio nos permite:",
    "opciones": [
      "A. Crear notificaciones.",
      "B. Crear Toast.",
      "C. Crear preferencias.",
      "D. Ninguna de las anteriores."
    ],
    "respuesta_correcta": "D. Ninguna de las anteriores.",
    "explicacion": "Image Asset Studio genera recursos gráficos para la aplicación, como iconos de inicio y de notificación adaptados a distintas densidades de pantalla. No crea el comportamiento de una notificación, un Toast ni una pantalla de preferencias."
  },
  {
    "id": 104,
    "pregunta": "Incluye los apartados de title, summary y key:",
    "opciones": [
      "A. CheckBoxPreference.",
      "B. EditTextPreference.",
      "C. ListPreference.",
      "D. Ninguna de las anteriores."
    ],
    "respuesta_correcta": "A. CheckBoxPreference.",
    "explicacion": "CheckBoxPreference puede definirse con title para el título visible, summary para una descripción y key para identificar y persistir su valor. Además, guarda un estado booleano que refleja si la casilla está activada o desactivada."
  },
  {
    "id": 105,
    "pregunta": "La subclase AlertDialog posee:",
    "opciones": [
      "A. Un área de título.",
      "B. Un área de contenido.",
      "C. Un área de botones.",
      "D. Todas las anteriores son correctas."
    ],
    "respuesta_correcta": "D. Todas las anteriores son correctas.",
    "explicacion": "AlertDialog organiza su interfaz en un título opcional, un área de contenido para el mensaje, la lista o una vista personalizada y un área de acciones. Esta última puede incluir hasta tres botones para responder al diálogo."
  },
  {
    "id": 106,
    "pregunta": "No requiere que el usuario interactúe con ella:",
    "opciones": [
      "A. Diálogos.",
      "B. Toast.",
      "C. Preferencias.",
      "D. Notificación."
    ],
    "respuesta_correcta": "B. Toast.",
    "explicacion": "Un Toast sirve para mostrar información rápida que desaparece sola. Por ejemplo, una app puede mostrar «Copia guardada» tras concluir una operación. Si la persona tiene que elegir o confirmar algo, se necesita un control interactivo, como un diálogo o una Snackbar con acción."
  },
  {
    "id": 107,
    "pregunta": "Objeto que permite la programación de acciones en el futuro para su realización automática:",
    "opciones": [
      "A. PendingIntent.",
      "B. Setting.",
      "C. Item.",
      "D. Ninguno de los anteriores."
    ],
    "respuesta_correcta": "A. PendingIntent.",
    "explicacion": "PendingIntent entrega a otro componente permiso para ejecutar posteriormente una acción definida por la aplicación. Se utiliza, por ejemplo, para abrir una pantalla o iniciar una operación cuando el usuario interactúa con una notificación."
  },
  {
    "id": 108,
    "pregunta": "Puede superponerse a aplicaciones activas:",
    "opciones": [
      "A. Diálogos.",
      "B. Toast.",
      "C. Preferencias.",
      "D. Notificación."
    ],
    "respuesta_correcta": "D. Notificación.",
    "explicacion": "Una notificación puede presentarse fuera de la interfaz normal de la aplicación. Según su prioridad y la configuración del sistema, una notificación emergente puede mostrarse temporalmente sobre la aplicación que esté activa."
  },
  {
    "id": 109,
    "pregunta": "Son mensajes que se muestran en pantalla durante unos segundos y luego desaparecen de forma automática:",
    "opciones": [
      "A. Notificaciones.",
      "B. Toast.",
      "C. Diálogos.",
      "D. Ninguna de las anteriores."
    ],
    "respuesta_correcta": "B. Toast.",
    "explicacion": "Un Toast muestra un aviso breve que se oculta automáticamente. Por ejemplo, puede confirmar «Archivo guardado» al finalizar una operación. Un diálogo permite pedir confirmación y normalmente espera una respuesta; un Toast informa y deja seguir usando la pantalla."
  },
  {
    "id": 110,
    "pregunta": "Tipo de mensaje que siempre contiene una marca temporal:",
    "opciones": [
      "A. Diálogos.",
      "B. Toast.",
      "C. Preferencias.",
      "D. Notificación."
    ],
    "respuesta_correcta": "D. Notificación.",
    "explicacion": "Las notificaciones registran el momento asociado a su publicación para que el sistema pueda ordenar y presentar la información temporal. Un diálogo, un Toast o una preferencia no cumplen esa función de mensaje persistente gestionado por el sistema."
  },
  {
    "id": 111,
    "pregunta": "cardCornerRadius determina:",
    "opciones": [
      "A. El color de fondo de la tarjeta.",
      "B. El radio de la esquina de la card.",
      "C. La elevación de la tarjeta.",
      "D. Ninguna de las anteriores."
    ],
    "respuesta_correcta": "B. El radio de la esquina de la card.",
    "explicacion": "cardCornerRadius define el radio de las esquinas de una CardView. Por ejemplo, un radio de 16dp redondea más la tarjeta que uno de 4dp. Si quieres cambiar la sombra que proyecta la tarjeta, la propiedad que interviene es la elevación."
  },
  {
    "id": 112,
    "pregunta": "Con él podemos cambiar el orden establecido de apertura de pantallas de nuestra aplicación:",
    "opciones": [
      "A. Snackbar.",
      "B. CardView.",
      "C. RecyclerView.",
      "D. Ninguna de las anteriores."
    ],
    "respuesta_correcta": "D. Ninguna de las anteriores.",
    "explicacion": "Snackbar muestra avisos breves, CardView presenta contenido dentro de una tarjeta y RecyclerView organiza colecciones de elementos. Ninguno de estos componentes controla el orden en que se abren las pantallas; esa navegación se gestiona con mecanismos como intents, la pila de actividades o un grafo de navegación."
  },
  {
    "id": 113,
    "pregunta": "Es también llamada ActionBar:",
    "opciones": [
      "A. TabLayout.",
      "B. TextInputLayout.",
      "C. FloatingActionButton.",
      "D. Ninguna de las anteriores."
    ],
    "respuesta_correcta": "D. Ninguna de las anteriores.",
    "explicacion": "La ActionBar es la barra de acciones situada normalmente en la parte superior de una pantalla y puede implementarse mediante una Toolbar. TabLayout, TextInputLayout y FloatingActionButton cumplen funciones distintas, por lo que ninguna opción propuesta corresponde a la ActionBar."
  },
  {
    "id": 114,
    "pregunta": "Floating Action Button tiene un total de tipos distintos de:",
    "opciones": [
      "A. 2.",
      "B. 3.",
      "C. 4.",
      "D. 5."
    ],
    "respuesta_correcta": "B. 3.",
    "explicacion": "FloatingActionButton ofrece los tamaños normal, mini y automático. Por ejemplo, mini permite que una acción destacada ocupe menos espacio. Auto selecciona uno de los tamaños según las dimensiones de pantalla. Estos valores configuran el tamaño, no el icono ni la acción."
  },
  {
    "id": 115,
    "pregunta": "Librería que nos permite, a partir de una imagen, extraer colores:",
    "opciones": [
      "A. CardView.",
      "B. Palette.",
      "C. Pattern.",
      "D. Scrapped."
    ],
    "respuesta_correcta": "B. Palette.",
    "explicacion": "Palette analiza un mapa de bits y devuelve muestras de color representativas. Por ejemplo, una galería puede elegir un color tomado de una foto para resaltar el título. Antes de usarlo con texto, conviene comprobar que se lea con suficiente contraste."
  },
  {
    "id": 116,
    "pregunta": "Lo importante con los colores es:",
    "opciones": [
      "A. Que destaquen.",
      "B. Que sean numerosos.",
      "C. Que se use una gama preseleccionada.",
      "D. Ninguna de las anteriores."
    ],
    "respuesta_correcta": "C. Que se use una gama preseleccionada.",
    "explicacion": "Una gama definida de antemano mantiene la coherencia visual y ayuda a asignar funciones reconocibles a cada color. También facilita comprobar el contraste y evita que una cantidad excesiva de tonos distraiga o dificulte la lectura."
  },
  {
    "id": 117,
    "pregunta": "Muestra información de forma parecida a un Toast:",
    "opciones": [
      "A. Snackbar.",
      "B. CardView.",
      "C. RecyclerView.",
      "D. Ninguna de las anteriores."
    ],
    "respuesta_correcta": "A. Snackbar.",
    "explicacion": "Snackbar presenta un aviso breve, normalmente en el borde inferior de la interfaz. Por ejemplo, después de eliminar un archivo puede mostrar «Archivo eliminado» y ofrecer «Deshacer». Un Toast se limita a comunicar el aviso y desaparece sin un botón asociado."
  },
  {
    "id": 118,
    "pregunta": "Si un elemento posee sombra indica:",
    "opciones": [
      "A. Que está por encima y puede ser más importante en ese momento.",
      "B. Que emplea una gama de colores.",
      "C. Que emplea animaciones adecuadas.",
      "D. Todas las anteriores son correctas."
    ],
    "respuesta_correcta": "A. Que está por encima y puede ser más importante en ese momento.",
    "explicacion": "En una interfaz basada en Material Design, la sombra comunica elevación: el elemento parece situado por encima de otros dentro del eje visual. Esta separación puede reforzar su jerarquía o destacar su relevancia en ese momento."
  },
  {
    "id": 119,
    "pregunta": "Su finalidad es estilizar los campos de texto con animaciones:",
    "opciones": [
      "A. TabLayout.",
      "B. TextInputLayout.",
      "C. Floating ActionButton.",
      "D. Ninguna de las anteriores."
    ],
    "respuesta_correcta": "B. TextInputLayout.",
    "explicacion": "TextInputLayout envuelve un campo de entrada y añade funciones visuales como una etiqueta flotante animada, mensajes de ayuda, errores, contador de caracteres e iconos. Así mejora la presentación y la información asociada al texto introducido."
  },
  {
    "id": 120,
    "pregunta": "Visualizaciones fuera de la pantalla a la espera de su eliminación o restauración:",
    "opciones": [
      "A. CardView.",
      "B. Palette.",
      "C. Pattern.",
      "D. Scrapped."
    ],
    "respuesta_correcta": "D. Scrapped.",
    "explicacion": "En RecyclerView, una vista scrapped está apartada temporalmente mientras el sistema decide si puede reutilizarla o debe retirarla. Conservar estas vistas durante el proceso permite reducir creaciones innecesarias y mejorar el rendimiento de la lista."
  },
  {
    "id": 121,
    "pregunta": "¿Qué método pasa la información al hilo principal en un AsyncTask?",
    "opciones": [
      "A. publishProgress",
      "B. onPostExecute",
      "C. onPreExecute",
      "D. onProgressUpdate"
    ],
    "respuesta_correcta": "A. publishProgress",
    "explicacion": "Dentro de doInBackground(), publishProgress() envía valores de progreso para que AsyncTask invoque onProgressUpdate() en el hilo principal. Así puede actualizarse la interfaz sin ejecutar el trabajo pesado en ese hilo. AsyncTask está obsoleto desde Android 11, pero esta relación entre ambos métodos sigue siendo la que describe la API."
  },
  {
    "id": 122,
    "pregunta": "¿Cuál de las siguientes afirmaciones sobre los fragmentos es falsa?",
    "opciones": [
      "A. Los fragmentos nos permiten una gran flexibilidad de diseño de las interfaces.",
      "B. Los fragmentos se declaran en el Manifest.",
      "C. Los fragmentos tienen carácter modular.",
      "D. Existen fragmentos especiales como ListFragment, PreferenceFragment y DialogFragment."
    ],
    "respuesta_correcta": "B. Los fragmentos se declaran en el Manifest.",
    "explicacion": "Un Fragment es una parte modular y reutilizable de la interfaz que debe alojarse en una Activity u otro fragmento. Puede añadirse mediante el código o la disposición de la interfaz, pero no se registra como componente de la aplicación en AndroidManifest.xml; por eso la afirmación B es la falsa."
  },
  {
    "id": 123,
    "pregunta": "¿Cuál de las siguientes es una forma de comunicación con un Bound Service?",
    "opciones": [
      "A. IBinder.",
      "B. Messenger.",
      "C. AIDL.",
      "D. Todas son correctas."
    ],
    "respuesta_correcta": "D. Todas son correctas.",
    "explicacion": "Un servicio enlazado entrega un IBinder a sus clientes. La comunicación puede realizarse mediante una implementación local de Binder, mediante Messenger para intercambiar mensajes entre procesos o mediante AIDL cuando se necesita una interfaz IPC más directa y capaz de atender solicitudes simultáneas."
  },
  {
    "id": 124,
    "pregunta": "¿Cuál de los siguientes es un sistema de comunicación de los hilos secundarios?",
    "opciones": [
      "A. post()",
      "B. runOnUiThread()",
      "C. Handler.",
      "D. Todos los anteriores."
    ],
    "respuesta_correcta": "D. Todos los anteriores.",
    "explicacion": "Un hilo secundario no debe modificar directamente las vistas. Puede publicar una tarea con post(), solicitar su ejecución mediante runOnUiThread() o enviar trabajo a un Handler asociado al hilo principal. Los tres mecanismos permiten coordinar el trabajo en segundo plano con la interfaz."
  },
  {
    "id": 125,
    "pregunta": "¿Cuál de los siguientes métodos no corresponde a los de un fragmento?",
    "opciones": [
      "A. onAttach",
      "B. onActivityCreated",
      "C. onDispatch",
      "D. onDestroyView"
    ],
    "respuesta_correcta": "C. onDispatch",
    "explicacion": "onAttach() y onDestroyView() forman parte del ciclo de vida de un Fragment. onActivityCreated() también existió como callback, aunque actualmente está obsoleto. onDispatch() no es un método del ciclo de vida de Fragment, por lo que es la opción que no corresponde."
  },
  {
    "id": 126,
    "pregunta": "¿Cuáles son los tres métodos que necesita AsyncTask para crearse y cuál es su orden?",
    "opciones": [
      "A. Params, Data, Result.",
      "B. Progress, Result, Data.",
      "C. Data, Progress, Result.",
      "D. Params, Progress, Result."
    ],
    "respuesta_correcta": "D. Params, Progress, Result.",
    "explicacion": "La declaración AsyncTask<Params, Progress, Result> utiliza ese orden: Params representa los datos de entrada, Progress los valores de avance y Result el resultado final. Aunque el enunciado los denomina métodos, técnicamente son los tres tipos genéricos con los que se configura la tarea."
  },
  {
    "id": 127,
    "pregunta": "Marca la opción correcta sobre un DialogFragment:",
    "opciones": [
      "A. Dentro del método newInstance() del fragmento, el título se pasa como argumento en un Bundle.",
      "B. Está formado por título, descripción y puede tener hasta tres opciones.",
      "C. El lanzamiento de DialogFragment se realiza a través de FragmentManager.",
      "D. Todas las opciones son correctas."
    ],
    "respuesta_correcta": "D. Todas las opciones son correctas.",
    "explicacion": "Un patrón habitual consiste en crear el DialogFragment mediante newInstance(), guardar sus argumentos en un Bundle y mostrarlo con FragmentManager. Cuando contiene un AlertDialog puede presentar título, contenido y hasta tres botones de acción. Por ello, dentro del planteamiento descrito, todas las opciones son correctas."
  },
  {
    "id": 128,
    "pregunta": "¿Qué es una tarea síncrona?",
    "opciones": [
      "A. La que realiza varios procesos de forma simultánea.",
      "B. Aquellos procesos que son independientes del resto de procesos.",
      "C. Es aquel proceso que necesita esperar resultados y/o pausa el proceso que lo invocó.",
      "D. Proceso que puede sincronizar todas las demás tareas o procesos."
    ],
    "respuesta_correcta": "C. Es aquel proceso que necesita esperar resultados y/o pausa el proceso que lo invocó.",
    "explicacion": "En una ejecución síncrona, quien inicia una operación espera a que termine antes de continuar. Si una tarea lenta se ejecuta de esta forma en el hilo principal, la interfaz puede quedar bloqueada; por eso el trabajo costoso suele trasladarse a mecanismos asíncronos o a hilos secundarios."
  },
  {
    "id": 129,
    "pregunta": "¿Qué método se utiliza en un Broadcast para que el Intent permanezca?",
    "opciones": [
      "A. sendBroadcast",
      "B. sendOrderedBroadcast",
      "C. sendStickyBroadcast",
      "D. Ninguna es correcta."
    ],
    "respuesta_correcta": "C. sendStickyBroadcast",
    "explicacion": "sendStickyBroadcast() hacía que el Intent permaneciera disponible después de finalizar la difusión para que un receptor registrado más tarde pudiera recuperar el último valor. Es la respuesta histórica correcta, aunque este método está obsoleto y no debe utilizarse en aplicaciones nuevas por sus problemas de seguridad."
  },
  {
    "id": 130,
    "pregunta": "Utilizamos los threads o hilos secundarios para...",
    "opciones": [
      "A. Aliviar la carga del hilo principal para evitar ralentizaciones o bloqueos en este.",
      "B. Realizar solamente tareas síncronas.",
      "C. Ejecutar una copia del hilo principal para que este no se quede bloqueado.",
      "D. Ninguna de las anteriores es correcta."
    ],
    "respuesta_correcta": "A. Aliviar la carga del hilo principal para evitar ralentizaciones o bloqueos en este.",
    "explicacion": "El hilo principal gestiona la interfaz y debe permanecer disponible para responder a las acciones del usuario. Los cálculos, accesos a red u operaciones largas se trasladan a hilos secundarios para evitar pausas visibles y errores ANR; no son una copia del hilo principal."
  },
  {
    "id": 131,
    "pregunta": "¿Cuál de las siguientes clases es la que gestiona la base de datos de SQLite?",
    "opciones": [
      "A. CursorFactory",
      "B. SQLiteCursor.",
      "C. SQLiteDatabase",
      "D. SQLiteOpenHelper."
    ],
    "respuesta_correcta": "D. SQLiteOpenHelper.",
    "explicacion": "SQLiteOpenHelper facilita la creación y apertura de una base de datos SQLite y administra sus cambios de versión mediante onCreate() y onUpgrade(). SQLiteDatabase representa la base de datos abierta y permite ejecutar operaciones, pero la clase auxiliar que gestiona su ciclo de vida es SQLiteOpenHelper."
  },
  {
    "id": 132,
    "pregunta": "¿Qué componente utilizaremos cuando queramos acceder a datos de otra aplicación?",
    "opciones": [
      "A. Cursor.",
      "B. ContentProvider.",
      "C. ContentResolver.",
      "D. ContentDrawer."
    ],
    "respuesta_correcta": "C. ContentResolver.",
    "explicacion": "Una aplicación utiliza ContentResolver para enviar consultas y otras operaciones a un ContentProvider. El proveedor publica los datos de forma controlada y el resolver actúa como punto de acceso para la aplicación cliente; un Cursor puede contener el resultado de una consulta, pero no inicia ese acceso."
  },
  {
    "id": 133,
    "pregunta": "¿Qué método deja a un servidor Socket en espera de la conexión de un cliente?",
    "opciones": [
      "A. elServer.Socket.wait()",
      "B. elServer.Socket.standby()",
      "C. elServer.Socket.accept()",
      "D. elServer.Socket.client()"
    ],
    "respuesta_correcta": "C. elServer.Socket.accept()",
    "explicacion": "El método accept() de un ServerSocket espera hasta que un cliente solicita una conexión. Cuando la conexión se establece, devuelve un Socket específico para comunicarse con ese cliente; el ServerSocket puede seguir aceptando otras conexiones."
  },
  {
    "id": 134,
    "pregunta": "¿Cuál de las siguientes afirmaciones es correcta?",
    "opciones": [
      "A. Si el volumen de datos es muy grande utilizaremos una memoria externa.",
      "B. Si el volumen de datos es muy grande utilizamos bases de datos con SQLite.",
      "C. La persistencia mixta consiste en la combinación de memoria interna y externa.",
      "D. Ninguna de las anteriores es correcta."
    ],
    "respuesta_correcta": "B. Si el volumen de datos es muy grande utilizamos bases de datos con SQLite.",
    "explicacion": "SQLite organiza información estructurada en tablas y permite consultarla, filtrarla y relacionarla con eficiencia. Por eso resulta más adecuado que un archivo de preferencias cuando la aplicación necesita manejar un conjunto amplio o complejo de datos locales."
  },
  {
    "id": 135,
    "pregunta": "¿Cuál de las siguientes afirmaciones sobre la conexión en red es correcta?",
    "opciones": [
      "A. El servidor de una conexión mediante Sockets trabaja solo con un objeto Socket.",
      "B. En una conexión por Sockets el cliente espera la conexión del servidor.",
      "C. La conexión HTTP sigue unas reglas complicadas de transferencia de información entre dispositivos de una red.",
      "D. La variante HTTPS encripta la información para que esta no sea interceptada."
    ],
    "respuesta_correcta": "D. La variante HTTPS encripta la información para que esta no sea interceptada.",
    "explicacion": "HTTPS protege los datos de HTTP durante el tránsito mediante TLS. Por ejemplo, un intermediario de red no debería poder leer el contenido enviado en una conexión correctamente establecida. Además del cifrado, TLS comprueba la integridad y normalmente autentica al servidor."
  },
  {
    "id": 136,
    "pregunta": "¿Cuál de los siguientes métodos de HttpURLConnection permite informar al servidor del cliente utilizado?",
    "opciones": [
      "A. setRequestProperty()",
      "B. setDoOutput()",
      "C. getResponseCode()",
      "D. setRequestMethod()"
    ],
    "respuesta_correcta": "A. setRequestProperty()",
    "explicacion": "setRequestProperty() añade o modifica una cabecera de la petición antes de establecer la conexión. Por ejemplo, la cabecera User-Agent puede identificar el cliente que realiza la solicitud; setRequestMethod() solo elige el método HTTP, como GET o POST."
  },
  {
    "id": 137,
    "pregunta": "La clase SharedPreferences:",
    "opciones": [
      "A. Con el método getSharedPreferences() lo utilizamos cuando se necesita un archivo de preferencias.",
      "B. Con el método getPreferences() lo utilizamos cuando se necesitan muchos archivos de preferencias.",
      "C. Permite guardar y recuperar en formato de pares clave-valor.",
      "D. Todas son correctas."
    ],
    "respuesta_correcta": "C. Permite guardar y recuperar en formato de pares clave-valor.",
    "explicacion": "SharedPreferences conserva pequeñas cantidades de información como pares clave-valor, por ejemplo una opción activada o el nombre elegido por el usuario. getSharedPreferences() permite trabajar con archivos identificados por un nombre, mientras que getPreferences() accede al archivo privado asociado a una Activity."
  },
  {
    "id": 138,
    "pregunta": "La persistencia mixta:",
    "opciones": [
      "A. Es la combinación de memoria interna y base de datos.",
      "B. Es la combinación de memoria interna y externa.",
      "C. Es la combinación de memoria o base de datos con almacenamiento en red.",
      "D. Puede no utilizar almacenamiento en red."
    ],
    "respuesta_correcta": "C. Es la combinación de memoria o base de datos con almacenamiento en red.",
    "explicacion": "La persistencia mixta combina almacenamiento local —como archivos internos o una base de datos— con almacenamiento remoto a través de la red. De esta forma la aplicación puede conservar información en el dispositivo y sincronizarla con un servidor."
  },
  {
    "id": 139,
    "pregunta": "¿Qué método nos puede informar de la situación de la tarjeta externa de almacenamiento?",
    "opciones": [
      "A. Environment.getStorageState()",
      "B. Environment.getExternalState()",
      "C. Environment.getSDStorageState()",
      "D. Environment.getExternalStorageState()"
    ],
    "respuesta_correcta": "D. Environment.getExternalStorageState()",
    "explicacion": "Environment.getExternalStorageState() devuelve el estado del volumen principal de almacenamiento externo. El resultado permite saber, por ejemplo, si está montado y disponible para lectura y escritura antes de intentar utilizarlo."
  },
  {
    "id": 140,
    "pregunta": "¿Qué modo de acceso utilizamos para almacenar en la memoria interna del dispositivo?",
    "opciones": [
      "A. MODE_PUBLIC",
      "B. MODE_PRIVATE.",
      "C. MODE_READABLE.",
      "D. MODE_WRITEABLE."
    ],
    "respuesta_correcta": "B. MODE_PRIVATE.",
    "explicacion": "MODE_PRIVATE crea o abre un archivo para que solo pueda acceder a él la propia aplicación. Es el modo habitual para guardar información en el almacenamiento interno privado; los demás nombres mostrados no representan el modo de acceso correcto en este caso."
  },
  {
    "id": 141,
    "pregunta": "¿Cómo se llama el método que libera el sistema de la instancia de MediaRecorder?",
    "opciones": [
      "A. resume()",
      "B. destroy()",
      "C. release()",
      "D. reset()"
    ],
    "respuesta_correcta": "C. release()",
    "explicacion": "release() libera la memoria, los códecs y los demás recursos asociados a la instancia de MediaRecorder cuando deja de ser necesaria. reset() solo devuelve el objeto a su estado inicial para poder configurarlo de nuevo, mientras que resume() continúa una grabación pausada."
  },
  {
    "id": 142,
    "pregunta": "¿Cuál de estos métodos no pertenece a MotionEvent?",
    "opciones": [
      "A. getDownTime()",
      "B. getUpTime()",
      "C. getEventTime()",
      "D. getPressure()"
    ],
    "respuesta_correcta": "B. getUpTime()",
    "explicacion": "MotionEvent ofrece getDownTime() para conocer cuándo comenzó la secuencia de contacto, getEventTime() para saber cuándo ocurrió el evento actual y getPressure() para consultar la presión registrada. La clase no define un método llamado getUpTime()."
  },
  {
    "id": 143,
    "pregunta": "¿Cuál de los siguientes sensores utiliza un solo canal de salida?",
    "opciones": [
      "A. Acelerómetro",
      "B. Giroscopio.",
      "C. Orientación.",
      "D. Iluminación."
    ],
    "respuesta_correcta": "D. Iluminación.",
    "explicacion": "El sensor de iluminación devuelve un único valor de iluminancia expresado en lux. El acelerómetro, el giroscopio y el sensor de orientación trabajan normalmente con varios valores relacionados con los ejes X, Y y Z."
  },
  {
    "id": 144,
    "pregunta": "¿Qué afirmación es correcta con respecto a ImageView?",
    "opciones": [
      "A. El objeto se suele incluir en el fichero de la vista XML y se puede manipular desde Java.",
      "B. El atributo android:scaleType hace referencia al archivo fuente de la imagen.",
      "C. Los formatos gráficos soportados por Android son PNG, JPG y IMG",
      "D. Todas son verdaderas."
    ],
    "respuesta_correcta": "A. El objeto se suele incluir en el fichero de la vista XML y se puede manipular desde Java.",
    "explicacion": "ImageView puede declararse en el diseño XML y obtenerse desde el código para cambiar su imagen u otras propiedades. android:scaleType controla cómo se ajusta la imagen dentro de la vista, no cuál es el archivo de origen; además, IMG no es uno de los formatos gráficos indicados por Android."
  },
  {
    "id": 145,
    "pregunta": "Con el objeto Matrix podemos...",
    "opciones": [
      "A. Trasladar una imagen o dibujos",
      "B. Escalar una imagen o dibujos",
      "C. Rotar una imagen o dibujos",
      "D. Todas son verdaderas"
    ],
    "respuesta_correcta": "D. Todas son verdaderas",
    "explicacion": "Matrix representa transformaciones geométricas que pueden aplicarse a imágenes y dibujos. Permite combinar traslaciones para cambiar la posición, escalados para modificar el tamaño y rotaciones para cambiar la orientación; por eso todas las opciones son verdaderas."
  },
  {
    "id": 146,
    "pregunta": "¿Cuál de estos métodos de geolocalización nos permite actualizar nuestra posición mediante las llamadas de otras aplicaciones o proveedores?",
    "opciones": [
      "A. GPS",
      "B. NETWORK",
      "C. PASSIVE",
      "D. TRACKING"
    ],
    "respuesta_correcta": "C. PASSIVE",
    "explicacion": "PASSIVE_PROVIDER recibe ubicaciones generadas cuando otras aplicaciones o servicios solicitan actualizaciones a proveedores activos. De este modo puede observar cambios de posición sin iniciar por sí mismo una nueva búsqueda mediante GPS o redes."
  },
  {
    "id": 147,
    "pregunta": "La clase Canvas define las propiedades de un pincel que nos permiten dibujar:",
    "opciones": [
      "A. La clase Canvas define las propiedades de un pincel que nos permiten dibujar.",
      "B. La clase Paint define la superficie para pintar",
      "C. Canvas nos da la superficie para pintar y con Paint podemos definir un pincel para hacerlo",
      "D. Todas son falsas"
    ],
    "respuesta_correcta": "C. Canvas nos da la superficie para pintar y con Paint podemos definir un pincel para hacerlo",
    "explicacion": "Canvas proporciona la superficie y las operaciones con las que se dibujan formas, texto o imágenes. Paint reúne las propiedades del trazo, como el color, el grosor, el estilo y la tipografía. Por tanto, Canvas es el soporte de dibujo y Paint actúa como el pincel."
  },
  {
    "id": 148,
    "pregunta": "¿Qué unidad de medida en Android se basa en la densidad física de píxeles de la pantalla?",
    "opciones": [
      "A. px",
      "B. pt",
      "C. dp",
      "D. sp"
    ],
    "respuesta_correcta": "C. dp",
    "explicacion": "El píxel independiente de densidad o dp ajusta sus dimensiones según la densidad física de la pantalla. La referencia es una pantalla de 160 dpi, donde 1 dp equivale aproximadamente a 1 píxel; así los elementos mantienen un tamaño visual parecido en dispositivos distintos."
  },
  {
    "id": 149,
    "pregunta": "Señala la opción correcta.",
    "opciones": [
      "A. Con Bitmap podemos cargar imágenes desde un recurso, fichero, buffer, URL o Array",
      "B. Con Bitmap podemos cargar imágenes desde URL o Array solamente",
      "C. La clase Bitmap no puede insertar imágenes desde un buffer",
      "D. La clase Bitmap representa mapas de bits por lo que no puede cargar imágenes desde URL"
    ],
    "respuesta_correcta": "A. Con Bitmap podemos cargar imágenes desde un recurso, fichero, buffer, URL o Array",
    "explicacion": "Las imágenes de mapa de bits pueden obtenerse desde recursos, archivos, matrices de bytes o flujos de datos. Una URL puede proporcionar un flujo que después se decodifica como Bitmap. Las demás opciones limitan incorrectamente los posibles orígenes de la imagen."
  },
  {
    "id": 150,
    "pregunta": "Selecciona la opción correcta:",
    "opciones": [
      "A. SoundPool admite formatos de música grandes.",
      "B. MediaPlayer permite reproducir varios sonidos simultáneamente y en bucle",
      "C. Utilizaremos SoundPool para archivos de audio cortos y MediaPlayer para largos.",
      "D. Con SoundPool no podemos reproducir archivos mediante Streaming."
    ],
    "respuesta_correcta": "C. Utilizaremos SoundPool para archivos de audio cortos y MediaPlayer para largos.",
    "explicacion": "SoundPool está pensado para efectos breves que deben reproducirse con poca latencia y permite mantener varios sonidos cargados. MediaPlayer resulta más adecuado para contenidos largos, como música o vídeo, y puede reproducir medios desde archivos o transmisiones compatibles."
  },
  {
    "id": 151,
    "pregunta": "¿Dónde se pueden alojar los motores de juego?",
    "opciones": [
      "A. En frameworks",
      "B. En los entornos de desarrollo",
      "C. A y B son correctas",
      "D. Todas son incorrectas"
    ],
    "respuesta_correcta": "C. A y B son correctas",
    "explicacion": "Un motor de juego reúne bibliotecas y herramientas que funcionan como un framework para construir el juego. Además, muchos motores incorporan un entorno de desarrollo visual con editores de escenas, código, animaciones y depuración. Por eso puede presentarse en ambas formas."
  },
  {
    "id": 152,
    "pregunta": "¿En cuál de las siguientes fases de un juego se debe elaborar el UX o User Experience?",
    "opciones": [
      "A. Post mortem",
      "B. Postproducción",
      "C. Producción",
      "D. Preproducción"
    ],
    "respuesta_correcta": "C. Producción",
    "explicacion": "Durante la producción se construyen y prueban los sistemas con los que interactúa el jugador. En esta fase se desarrolla la experiencia de usuario mediante controles, menús, información visual, retroalimentación y pruebas iterativas que permiten ajustar el juego."
  },
  {
    "id": 153,
    "pregunta": "¿En qué eje pueden moverse las animaciones 3D y las animaciones en 2D no pueden?",
    "opciones": [
      "A. Ambas se mueven en los mismos ejes",
      "B. El eje X",
      "C. El eje Y",
      "D. El eje Z"
    ],
    "respuesta_correcta": "D. El eje Z",
    "explicacion": "En dos dimensiones, X e Y permiten mover un objeto horizontal o verticalmente. En tres dimensiones, Z añade una dirección de profundidad. Por ejemplo, un objeto puede acercarse a la cámara sin desplazarse hacia un borde de la pantalla."
  },
  {
    "id": 154,
    "pregunta": "¿Qué es un Bounding Box?",
    "opciones": [
      "A. Un efecto usado en animación para la simulación de dispersiones",
      "B. El formato de los gráficos vectoriales",
      "C. Una técnica de desarrollo basada en el uso de imágenes reales",
      "D. Un esquema temporal para el resalto de ciertos objetos"
    ],
    "respuesta_correcta": "D. Un esquema temporal para el resalto de ciertos objetos",
    "explicacion": "Un bounding box es un contorno o caja que delimita temporalmente un objeto. Se utiliza para visualizar sus límites y facilitar tareas como la selección, el posicionamiento, la detección aproximada de colisiones o el resaltado dentro de una escena."
  },
  {
    "id": 155,
    "pregunta": "¿Qué herramienta permite en Android animar drawables basados en mapas de bits?",
    "opciones": [
      "A. AnimatedVectorDrawable",
      "B. AnimationDrawable",
      "C. AnimatedDrawable",
      "D. Todas son incorrectas."
    ],
    "respuesta_correcta": "B. AnimationDrawable",
    "explicacion": "AnimationDrawable crea una animación fotograma a fotograma mediante una secuencia de recursos drawable, como varias imágenes de mapa de bits. AnimatedVectorDrawable está diseñado para animar propiedades de gráficos vectoriales, no una lista de bitmaps."
  },
  {
    "id": 156,
    "pregunta": "Indica cuál de las siguientes técnicas de sombreado que aquí se muestran es la usada para aumentar el nivel de realismo:",
    "opciones": [
      "A. Sombreado de Phong",
      "B. Sombreado de Gouraud",
      "C. Sombreado de proyección",
      "D. Sombreado plano"
    ],
    "respuesta_correcta": "A. Sombreado de Phong",
    "explicacion": "El sombreado de Phong interpola las normales a lo largo de la superficie y calcula la iluminación en cada fragmento. Esto produce transiciones y reflejos más suaves que el sombreado plano o el cálculo de iluminación únicamente en los vértices."
  },
  {
    "id": 157,
    "pregunta": "Indica cuál de los siguientes es un modo de trazado de OpenGL:",
    "opciones": [
      "A. GL_LINE_LOOP",
      "B. GL_LINE_FAN",
      "C. GL_TRIANGLES_LOOP",
      "D. GL_PRINT_STRIP"
    ],
    "respuesta_correcta": "A. GL_LINE_LOOP",
    "explicacion": "GL_LINE_LOOP dibuja segmentos entre vértices consecutivos y cierra la figura uniendo el último con el primero. Con cuatro vértices colocados en los vértices de un rectángulo, dibuja el contorno completo. GL_LINE_STRIP dejaría sin añadir el segmento de cierre."
  },
  {
    "id": 158,
    "pregunta": "Indica, de lo mostrado, qué debemos tener en cuenta para que el juego en Android sea de la mayor calidad posible:",
    "opciones": [
      "A. El uso de texturas",
      "B. Las colisiones. El control de luces y sombras",
      "C. Todas se deben tener en cuenta"
    ],
    "respuesta_correcta": "C. Todas se deben tener en cuenta",
    "explicacion": "Las texturas determinan buena parte del aspecto de los objetos; las colisiones permiten que el mundo responda de forma coherente; y las luces y sombras aportan profundidad y legibilidad. Todos estos elementos influyen en la calidad visual y jugable, aunque deben ajustarse al rendimiento del dispositivo."
  },
  {
    "id": 159,
    "pregunta": "Indica en cuál de las siguientes clases se encuentra incluido el método createCircularReveal:",
    "opciones": [
      "A. AnimationDrawable",
      "B. TransitionManager",
      "C. ViewAnimationUtils",
      "D. AnimatedVectorDrawable"
    ],
    "respuesta_correcta": "C. ViewAnimationUtils",
    "explicacion": "ViewAnimationUtils.createCircularReveal() crea un Animator que revela u oculta una vista mediante un círculo cuyo radio cambia. Se indican la vista, el centro del círculo y los radios inicial y final de la animación."
  },
  {
    "id": 160,
    "pregunta": "Solo uno de los siguientes métodos no está asociado al Callback de un SurfaceView, ¿cuál?",
    "opciones": [
      "A. surfaceResize()",
      "B. surfaceDestroyed()",
      "C. surfaceChanged()",
      "D. surfaceCreated()"
    ],
    "respuesta_correcta": "A. surfaceResize()",
    "explicacion": "SurfaceHolder.Callback define surfaceCreated(), surfaceChanged() y surfaceDestroyed() para avisar de los cambios importantes de la superficie. No existe un callback llamado surfaceResize(); los cambios de tamaño se reciben mediante surfaceChanged()."
  }
];
