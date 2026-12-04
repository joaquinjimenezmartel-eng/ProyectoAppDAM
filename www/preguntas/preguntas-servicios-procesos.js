// Generado desde contenido/tests/serviciosProcesos/*.json. Ejecutar npm run build:content.
const preguntasServiciosProcesos = [
  {
    "id": 1,
    "pregunta": "¿Con qué método podemos interrumpir un hilo?",
    "opciones": [
      "A. Cuando otro hilo lo interrumpe.",
      "B. Con sleep y wait.",
      "C. Con el método pause.",
      "D. Ninguna es verdadera"
    ],
    "respuesta_correcta": "B. Con sleep y wait.",
    "explicacion": "`Thread.sleep()` pausa durante un tiempo el hilo que lo llama. `Object.wait()` lo deja a la espera y libera el monitor de ese objeto. Ambas operaciones son interrumpibles. En Java, si otro hilo quiere solicitar la interrupción, invoca `interrupt()` sobre el hilo de destino."
  },
  {
    "id": 2,
    "pregunta": "¿Cuál es el algoritmo simétrico de cifrado más usado actualmente?",
    "opciones": [
      "A. AES",
      "B. Blowfish",
      "C. DES",
      "D. TDES"
    ],
    "respuesta_correcta": "A. AES",
    "explicacion": "AES es un estándar de cifrado simétrico. Las partes usan una misma clave secreta para cifrar y descifrar. Por ejemplo, puede proteger el contenido de una copia de seguridad. AES trabaja con bloques de 128 bits y admite claves de 128, 192 o 256 bits."
  },
  {
    "id": 3,
    "pregunta": "¿Cuál es la fase dos de un ataque informático?",
    "opciones": [
      "A. Escaneo",
      "B. Reconocimiento",
      "C. Obtención de acceso",
      "D. Borrado de huellas"
    ],
    "respuesta_correcta": "A. Escaneo",
    "explicacion": "En la clasificación clásica de fases, el escaneo se sitúa después del reconocimiento general y antes de un intento de acceso. La distinción ayuda a interpretar alertas defensivas: el reconocimiento reúne contexto y el escaneo indica que se está comprobando la exposición de sistemas."
  },
  {
    "id": 4,
    "pregunta": "¿Cuál puede ser el tamaño máximo de un datagrama UDP?",
    "opciones": [
      "A. 28",
      "B. 232",
      "C. 216",
      "D. Todas las anteriores son incorrectas."
    ],
    "respuesta_correcta": "D. Todas las anteriores son incorrectas.",
    "explicacion": "El campo de longitud de UDP tiene 16 bits, por lo que su mayor valor ordinario es 65.535 bytes, incluidos los 8 de cabecera UDP. Con IPv4 y una cabecera IP de 20 bytes, la carga útil máxima es de 65.507 bytes: 65.535 − 20 − 8. Ninguna de las cifras ofrecidas coincide."
  },
  {
    "id": 5,
    "pregunta": "¿Cuáles son los dos protocolos principales a nivel de transporte?",
    "opciones": [
      "A. UDP y TCP",
      "B. UDP e IP",
      "C. IP y TCP",
      "D. Son tres: IP, UDP y TCP"
    ],
    "respuesta_correcta": "A. UDP y TCP",
    "explicacion": "TCP y UDP son protocolos de transporte y usan puertos para distinguir aplicaciones. TCP ofrece un flujo de bytes fiable y ordenado. UDP envía datagramas sin garantizar su entrega ni su orden. IP pertenece a la capa de red y se encarga de direccionar y transportar paquetes entre equipos."
  },
  {
    "id": 6,
    "pregunta": "¿Cuándo podemos afirmar que existe un interbloqueo?",
    "opciones": [
      "A. No se pueden producir.",
      "B. Cuando todos los hilos del proceso se bloquean.",
      "C. Son de carácter transitorio siempre.",
      "D. Ninguna de las opciones es correcta."
    ],
    "respuesta_correcta": "D. Ninguna de las opciones es correcta.",
    "explicacion": "Hay interbloqueo cuando dos o más hilos esperan recursos retenidos entre sí y ninguno puede avanzar. Por ejemplo, un hilo posee el bloqueo A y espera B mientras otro posee B y espera A. El resto de los hilos del proceso puede seguir trabajando, de modo que no hace falta que se bloquee todo el proceso."
  },
  {
    "id": 7,
    "pregunta": "¿Cuándo utilizaremos notifyAll() y cuando notify()?",
    "opciones": [
      "A. Si se quiere que continúen todos los hilos: notifyAll().",
      "B. Si se quiere que continue solo un hilo: notify().",
      "C. Si se quiere que continue solo un hilo: notifyAll().",
      "D. A y B son correctas."
    ],
    "respuesta_correcta": "D. A y B son correctas.",
    "explicacion": "`notify()` despierta a un hilo que espera en el monitor de un objeto, sin garantizar cuál. `notifyAll()` despierta a todos los que esperan en ese mismo monitor. Cada hilo debe volver a adquirir el bloqueo y comprobar su condición antes de seguir, por ejemplo si ya hay datos en una cola."
  },
  {
    "id": 8,
    "pregunta": "¿Qué comunicación es posible gracias a los sockets de comunicación?",
    "opciones": [
      "A. La comunicación Dúplex",
      "B. La comunicación semidúplex",
      "C. La comunicación full dúplex",
      "D. A y B son correctas"
    ],
    "respuesta_correcta": "C. La comunicación full dúplex",
    "explicacion": "Una conexión TCP puede funcionar en dúplex completo: ambos extremos pueden enviar y recibir datos simultáneamente. Por ejemplo, un cliente puede enviar información mientras el servidor sigue transmitiendo una respuesta. En semidúplex existen ambos sentidos, pero se usan por turnos."
  },
  {
    "id": 9,
    "pregunta": "¿Qué es lo mejor para ejecutar sesiones remotas de Shell?",
    "opciones": [
      "A. TELNET",
      "B. SSH",
      "C. TCP",
      "D. FTP"
    ],
    "respuesta_correcta": "B. SSH",
    "explicacion": "SSH permite iniciar una sesión de consola en un equipo remoto mediante un canal cifrado y autenticado. Así se protege el intercambio de datos frente a la lectura o manipulación en tránsito. Telnet carece de ese cifrado por defecto y FTP está pensado para transferir archivos."
  },
  {
    "id": 10,
    "pregunta": "¿Qué es TLS/SSL?",
    "opciones": [
      "A. Un protocolo que puede funcionar con UDP y TCP",
      "B. Un protocolo que requiere que se hagan cambios sobre los protocolos de aplicación para poder trabajar sobre estos",
      "C. Un protocolo del nivel de aplicación para la encriptación de los datos",
      "D. Un protocolo de transporte seguro"
    ],
    "respuesta_correcta": "C. Un protocolo del nivel de aplicación para la encriptación de los datos",
    "explicacion": "TLS establece un canal con confidencialidad, integridad y autenticación para protocolos como HTTP. Normalmente se apoya en un transporte fiable como TCP y se sitúa entre ese transporte y la aplicación. HTTPS, por ejemplo, envía mensajes HTTP a través de TLS. SSL fue su predecesor."
  },
  {
    "id": 11,
    "pregunta": "¿Qué es un MUA?",
    "opciones": [
      "A. La consulta de un cliente a sus mensajes alojados en un servidor de correo",
      "B. El agente de usuario de correo",
      "C. Simple Mail Transfer Protocol",
      "D. Una norma de ámbito informático"
    ],
    "respuesta_correcta": "B. El agente de usuario de correo",
    "explicacion": "Un MUA, o agente de usuario de correo, es el cliente con el que una persona redacta, lee y organiza sus mensajes. Un programa como Thunderbird cumple ese papel. SMTP es un protocolo de envío que el cliente puede usar, mientras que IMAP le permite consultar el buzón."
  },
  {
    "id": 12,
    "pregunta": "¿Qué método se usa para interrumpir la ejecución del hilo actual?",
    "opciones": [
      "A. break()",
      "B. wait()",
      "C. block()",
      "D. stop()"
    ],
    "respuesta_correcta": "B. wait()",
    "explicacion": "`Object.wait()` suspende temporalmente al hilo que posee el monitor de ese objeto y libera ese monitor mientras espera. Por ejemplo, un consumidor puede esperar así a que se añada un elemento a una cola. La solicitud de interrupción de Java es una operación distinta y se hace con `Thread.interrupt()`."
  },
  {
    "id": 13,
    "pregunta": "¿Qué método se utiliza para obtener los recursos de un sitio web?",
    "opciones": [
      "A. URL",
      "B. URL_class",
      "C. GET",
      "D. POST"
    ],
    "respuesta_correcta": "C. GET",
    "explicacion": "`GET` solicita una representación de un recurso, como una página o los datos de un catálogo. La URL identifica el recurso, mientras que `GET` expresa la acción HTTP. `POST` se utiliza cuando se quiere enviar contenido para que el servidor lo procese, como los datos de un formulario."
  },
  {
    "id": 14,
    "pregunta": "¿Qué sucede si el hilo principal no ejecuta el método join sobre el resto de los hilos?",
    "opciones": [
      "A. El hilo principal podría finalizar antes que algún otro hilo.",
      "B. Se pueden interrumpir todos a la vez.",
      "C. El proceso finalizara con un error.",
      "D. Los hilos secundarios no finalizaran nunca."
    ],
    "respuesta_correcta": "A. El hilo principal podría finalizar antes que algún otro hilo.",
    "explicacion": "`join()` hace que el hilo que lo llama espere a que termine el hilo sobre el que se invoca. Sin esa espera, `main` puede terminar antes que uno de los trabajadores. Eso no implica que la JVM se cierre inmediatamente: un hilo no demonio que sigue vivo puede mantenerla en ejecución."
  },
  {
    "id": 15,
    "pregunta": "A la hora de recibir un datagrama de UDP, ¿cómo puede un programa saber la dirección IP y el puerto del emisor?",
    "opciones": [
      "A. Antes de recibir el datagrama ya sabe la dirección IP y el puerto",
      "B. Usando el método connect",
      "C. El datagrama contiene dicha información",
      "D. Usando el objeto DatagramSocket"
    ],
    "respuesta_correcta": "C. El datagrama contiene dicha información",
    "explicacion": "Cuando Java recibe un paquete UDP en un `DatagramPacket`, el objeto recoge los datos y la dirección y el puerto de origen. Se consultan con `getAddress()` y `getPort()`. La dirección procede de la cabecera IP y el puerto, de la cabecera UDP. No es necesario establecer una conexión previa."
  },
  {
    "id": 16,
    "pregunta": "El Dumster diving es:",
    "opciones": [
      "A. Basura de la víctima de un ataque informático que puede contener información valiosa.",
      "B. Información contenida en el paquete UDP",
      "C. Una técnica de optimización aplicada sobre el protocolo SMTP",
      "D. Ninguna de las anteriores es correcta"
    ],
    "respuesta_correcta": "A. Basura de la víctima de un ataque informático que puede contener información valiosa.",
    "explicacion": "El término se escribe `dumpster diving` y designa la obtención de información a partir de material desechado. Desde el punto de vista defensivo, un documento con datos personales o un soporte sin borrar siguen siendo sensibles, aunque se hayan retirado del uso. La eliminación segura reduce esa exposición."
  },
  {
    "id": 17,
    "pregunta": "El protocolo POP3 se caracteriza por...",
    "opciones": [
      "A. Llevar filtros antispam incrustados",
      "B. Servir para transferencias de mensajes entre servidores de correo",
      "C. Permitir la creación de carpetas en el servidor",
      "D. Ninguna es correcta"
    ],
    "respuesta_correcta": "D. Ninguna es correcta",
    "explicacion": "POP3 permite a un cliente recuperar mensajes de un buzón en el servidor. SMTP se usa para enviar o transferir correo entre servidores. IMAP permite gestionar carpetas y sincronizar el buzón en el servidor. Un filtro antispam puede formar parte del servicio de correo, pero no es una función de POP3."
  },
  {
    "id": 18,
    "pregunta": "El protocolo UDP...",
    "opciones": [
      "A. Pertenece a la capa de transporte",
      "B. No se encuentra orientado a la conexión",
      "C. No permite garantizar la entrega de los paquetes",
      "D. Todas son correctas"
    ],
    "respuesta_correcta": "D. Todas son correctas",
    "explicacion": "UDP pertenece a la capa de transporte y puede enviar datagramas sin establecer previamente una conexión. El protocolo no confirma entregas ni retransmite por sí mismo los mensajes perdidos. Por ejemplo, si una aplicación necesita repetir una consulta que no obtuvo respuesta, debe preverlo ella misma."
  },
  {
    "id": 19,
    "pregunta": "En el siguiente ejemplo, ¿qué se está generando?",
    "opciones": [
      "A. Una clave pública",
      "B. Un algoritmo de encriptación",
      "C. Un certificado digital",
      "D. Una clave privada"
    ],
    "respuesta_correcta": "D. Una clave privada",
    "explicacion": "`generateKey()` devuelve un objeto `SecretKey`, una clave secreta para cifrado simétrico. Entre las opciones corresponde a la clave que se mantiene reservada. En sentido técnico, «clave privada» suele referirse al componente reservado de un par asimétrico. `getFormat()` muestra el formato de la clave.",
    "imagen": "images/servicios-procesos/pregunta19.png"
  },
  {
    "id": 20,
    "pregunta": "Indica cuál de las siguientes afirmaciones es verdadera con respecto a las peticiones de conexión TCP:",
    "opciones": [
      "A. Se suelen enviar al servidor procedentes de un puerto del sistema del cliente",
      "B. Se reciben normalmente en un puerto del sistema o registrado en el servidor",
      "C. A y B son correctas",
      "D. Todas son incorrectas"
    ],
    "respuesta_correcta": "B. Se reciben normalmente en un puerto del sistema o registrado en el servidor",
    "explicacion": "Un servidor TCP suele escuchar en un puerto conocido o registrado para que el cliente sepa dónde conectar. Por ejemplo, HTTPS suele usar el puerto 443 en el servidor. El sistema del cliente normalmente asigna un puerto de origen temporal, llamado efímero, a cada conexión."
  },
  {
    "id": 21,
    "pregunta": "Indica cuál de las siguientes no es una característica de las funciones hash:",
    "opciones": [
      "A. Gran coste computacional",
      "B. Discontinuidad",
      "C. Uniformidad",
      "D. Bajo coste computacional"
    ],
    "respuesta_correcta": "A. Gran coste computacional",
    "explicacion": "Un hash de propósito general está diseñado para calcularse con rapidez. Se espera que cambios pequeños en la entrada alteren mucho el resultado y que las salidas se distribuyan bien. Las funciones específicas para proteger contraseñas son una excepción: se diseñan con un coste deliberado."
  },
  {
    "id": 22,
    "pregunta": "Indica cuál es un tipo de archivo que se puede transmitir en una conexión FTP:",
    "opciones": [
      "A. Booleano",
      "B. Binario",
      "C. Estado",
      "D. Basado en IP"
    ],
    "respuesta_correcta": "B. Binario",
    "explicacion": "FTP permite transferir archivos binarios, como imágenes o archivos comprimidos, en modo binario. Ese modo conserva la secuencia de bytes del fichero. El modo de texto puede aplicar conversiones de fin de línea, lo que resultaría inapropiado para una imagen o un ZIP."
  },
  {
    "id": 23,
    "pregunta": "La \" ________________\" consiste en ejecutar de forma concurrente varios procesos en un sistema monoprocesador",
    "opciones": [
      "A. Programación concurrente.",
      "B. Poliprogramación",
      "C. Multiprogramación",
      "D. Programación recurrente"
    ],
    "respuesta_correcta": "C. Multiprogramación",
    "explicacion": "En un monoprocesador, la multiprogramación mantiene varios procesos disponibles y alterna cuál usa la CPU. Cuando uno espera una operación de entrada o salida, otro puede avanzar. Las tareas son concurrentes porque progresan durante el mismo intervalo, aunque no ejecuten instrucciones a la vez en la misma CPU."
  },
  {
    "id": 24,
    "pregunta": "La API de Java JCA, para qué se usa",
    "opciones": [
      "A. Para autenticación de usuarios",
      "B. Para aplicar TLS/SSL",
      "C. Para funciones hash, encriptación, firma y certificados digitales",
      "D. Todas son correctas"
    ],
    "respuesta_correcta": "C. Para funciones hash, encriptación, firma y certificados digitales",
    "explicacion": "La arquitectura criptográfica de Java, JCA, proporciona interfaces comunes para operaciones como calcular un resumen con `MessageDigest`, firmar con `Signature` o procesar certificados con `CertificateFactory`. Los proveedores de seguridad implementan los algoritmos que usa cada una de esas interfaces."
  },
  {
    "id": 25,
    "pregunta": "La firma digital es igual de válida que...",
    "opciones": [
      "A. Un certificado digital",
      "B. DNIe",
      "C. La firma manuscrita",
      "D. Todas son correctas"
    ],
    "respuesta_correcta": "D. Todas son correctas",
    "explicacion": "Una firma digital permite comprobar la autenticidad e integridad de un documento. Un certificado vincula una clave pública con una identidad y el DNIe puede aportar un certificado para firmar. Jurídicamente, el artículo 25 de eIDAS equipara a la manuscrita la firma electrónica cualificada."
  },
  {
    "id": 26,
    "pregunta": "La multitarea...",
    "opciones": [
      "A. Aprovecha las operaciones de E/S para ejecutar otros procesos.",
      "B. Solo se consigue en sistemas monoprocesador.",
      "C. Solo se consigue en sistemas multiprocesadores.",
      "D. Ninguna de las opciones es correcta."
    ],
    "respuesta_correcta": "A. Aprovecha las operaciones de E/S para ejecutar otros procesos.",
    "explicacion": "Con multitarea, el sistema operativo puede dedicar la CPU a otro proceso mientras uno espera una operación de entrada o salida. Por ejemplo, un editor sigue respondiendo mientras otro programa espera la lectura de un archivo. Esto puede suceder tanto en equipos con un núcleo como con varios."
  },
  {
    "id": 27,
    "pregunta": "La programación concurrente se basa en...",
    "opciones": [
      "A. Técnicas de comunicación y sincronización entre sistemas operativos.",
      "B. Técnicas de comunicación y sincronización entre clases.",
      "C. Técnicas de comunicación y sincronización entre procesos.",
      "D. A y C son correctas."
    ],
    "respuesta_correcta": "C. Técnicas de comunicación y sincronización entre procesos.",
    "explicacion": "La concurrencia requiere coordinar actividades que avanzan en el mismo periodo. Pueden ser procesos que intercambian mensajes o hilos que comparten recursos. Por ejemplo, un productor y un consumidor usan una cola para transferir datos y deben coordinar qué ocurre cuando la cola está vacía."
  },
  {
    "id": 28,
    "pregunta": "Las peticiones de HTTP tipo POST se caracterizan por...",
    "opciones": [
      "A. Que los parámetros de la petición son enviados a través de cabeceras de un tipo en especifico",
      "B. Que devuelve siempre en primera instancia un código de error con 1 como primer dígito",
      "C. Que los parámetros de la petición se encuentran en el cuerpo de la petición",
      "D. Que se redirigen a otra URL que esté asociada"
    ],
    "respuesta_correcta": "C. Que los parámetros de la petición se encuentran en el cuerpo de la petición",
    "explicacion": "En una petición `POST`, los datos que la aplicación quiere procesar suelen viajar en el cuerpo. Por ejemplo, un formulario envía allí sus campos y `Content-Type` indica el formato. Una URL de un `POST` también puede llevar parámetros de consulta. El método no impone un código de error ni una redirección."
  },
  {
    "id": 29,
    "pregunta": "Las siglas CA hacen referencia a...",
    "opciones": [
      "A. La autorización de certificados",
      "B. La autoridad certificadora",
      "C. La certificadora de autoridad",
      "D. Ninguna es correcta"
    ],
    "respuesta_correcta": "B. La autoridad certificadora",
    "explicacion": "CA significa autoridad certificadora. Emite y firma certificados digitales que vinculan una identidad con una clave pública. Por ejemplo, en HTTPS el navegador comprueba si el certificado del servidor encadena con una autoridad de confianza y si corresponde al dominio que se está visitando."
  },
  {
    "id": 30,
    "pregunta": "Las siglas DSA, ¿a qué hacen referencia?",
    "opciones": [
      "A. Digital signature algotihm",
      "B. Relatively slow algorithm",
      "C. Digital slow algorithm",
      "D. Todas las anteriores son incorrectas."
    ],
    "respuesta_correcta": "A. Digital signature algotihm",
    "explicacion": "DSA se escribe `Digital Signature Algorithm`. Es un algoritmo de firma asimétrica: el titular firma con su clave privada y quien recibe el mensaje puede comprobar la firma con la clave pública. Sirve para verificar el origen y detectar cambios en el mensaje."
  },
  {
    "id": 31,
    "pregunta": "Las siglas IP, ¿a qué hacen referencia?",
    "opciones": [
      "A. Internet Protocol",
      "B. Internet Premise",
      "C. Impresive Protocol",
      "D. Inoperative Protocol"
    ],
    "respuesta_correcta": "A. Internet Protocol",
    "explicacion": "IP significa `Internet Protocol`. Define cómo se identifican origen y destino y cómo se envían paquetes a través de redes interconectadas. TCP y UDP funcionan sobre IP para llevar datos hasta aplicaciones concretas mediante puertos, que cumplen una función distinta de las direcciones."
  },
  {
    "id": 32,
    "pregunta": "Los cambios de contexto...",
    "opciones": [
      "A. Los gestiona el usuario mediante una interfaz.",
      "B. Los gestiona el módulo de E/S.",
      "C. No se permiten cambios de contexto en un sistema iniciado.",
      "D. Los gestiona el núcleo del sistema operativo."
    ],
    "respuesta_correcta": "D. Los gestiona el núcleo del sistema operativo.",
    "explicacion": "El núcleo del sistema operativo realiza el cambio de contexto cuando la CPU pasa de ejecutar un hilo o proceso a otro. Guarda el estado del que se detiene, como los registros, y restaura el estado del siguiente. Así, cada tarea puede reanudarse donde fue suspendida."
  },
  {
    "id": 33,
    "pregunta": "Los hilos de un mismo proceso...",
    "opciones": [
      "A. Tienen la misma prioridad.",
      "B. Comparten código y datos.",
      "C. Comparten registros del procesador.",
      "D. Se crean y se lanzan al mismo tiempo."
    ],
    "respuesta_correcta": "B. Comparten código y datos.",
    "explicacion": "Los hilos de un proceso comparten el espacio de memoria, incluido el código y los datos compartidos. Cada hilo tiene su propia pila y su propio estado de ejecución, como el contador de programa. Por ejemplo, dos hilos pueden acceder al mismo objeto y conservar variables locales distintas."
  },
  {
    "id": 34,
    "pregunta": "Los hilos...",
    "opciones": [
      "A. Comparten la memoria principal del sistema con todos los hilos de todos los procesos.",
      "B. Comparten la memoria con hilos del mismo proceso.",
      "C. Comparten la memoria secundaria del sistema con todos los hilos de todos los procesos.",
      "D. Ninguna de las opciones es correcta."
    ],
    "respuesta_correcta": "B. Comparten la memoria con hilos del mismo proceso.",
    "explicacion": "Cada proceso dispone de su propio espacio de direcciones virtuales. Sus hilos pueden acceder a objetos compartidos dentro de ese espacio, pero conservan sus pilas de ejecución. Para compartir memoria con otro proceso hace falta un mecanismo explícito y permitido por el sistema operativo."
  },
  {
    "id": 35,
    "pregunta": "Para crear un hilo en Java se parte de una clase que implementa la interfaz...",
    "opciones": [
      "A. Runnable.",
      "B. Start.",
      "C. Main.",
      "D. Run."
    ],
    "respuesta_correcta": "A. Runnable.",
    "explicacion": "`Runnable` define el método `run()`, donde se describe la tarea. Por ejemplo, una instancia se puede pasar a `new Thread(tarea)` y arrancar mediante `start()`. Invocar `run()` directamente es una llamada normal y la tarea se ejecuta en el hilo que la llamó."
  },
  {
    "id": 36,
    "pregunta": "Process...",
    "opciones": [
      "A. Es una clase abstracta por lo que puedes crear instancias suyas, pero no de sus subclases.",
      "B. Es una clase abstracta por lo que no puedes crear instancias suyas, pero sí de sus subclases.",
      "C. No es una clase abstracta.",
      "D. A es correcta, pero no es una clase abstracta."
    ],
    "respuesta_correcta": "B. Es una clase abstracta por lo que no puedes crear instancias suyas, pero sí de sus subclases.",
    "explicacion": "`Process` es una clase abstracta de Java que representa un proceso externo en ejecución. `ProcessBuilder.start()` devuelve un objeto concreto que cumple ese tipo. Con él puedes leer la salida del proceso, esperar a que termine o consultar su estado sin instanciar directamente la clase abstracta."
  },
  {
    "id": 37,
    "pregunta": "Todos los protocolos de correo electrónico son:",
    "opciones": [
      "A. Protocolos funcionales sobre TCP",
      "B. De texto",
      "C. Con estado",
      "D. Todas son correctas"
    ],
    "respuesta_correcta": "D. Todas son correctas",
    "explicacion": "SMTP, POP3 e IMAP, los protocolos clásicos a los que se refiere la pregunta, usan normalmente TCP, intercambian comandos y respuestas textuales y conservan un estado de sesión. Por ejemplo, un cliente POP3 pasa por estados de autorización y transacción antes de cerrar la sesión."
  },
  {
    "id": 38,
    "pregunta": "Un servicio...",
    "opciones": [
      "A. Es transparente para el usuario.",
      "B. Se ejecuta en segundo plano.",
      "C. Se puede configurar para que arranque de forma automática en el momento de iniciar el sistema operativo.",
      "D. Todas las opciones anteriores son correctas."
    ],
    "respuesta_correcta": "D. Todas las opciones anteriores son correctas.",
    "explicacion": "Un servicio del sistema operativo ejecuta tareas en segundo plano, normalmente sin requerir una ventana. Por ejemplo, un servicio de impresión gestiona la cola aunque ninguna aplicación de impresión siga abierta. Su configuración puede indicar si se inicia automáticamente al arrancar el sistema."
  },
  {
    "id": 39,
    "pregunta": "Un sistema fuertemente acoplado...",
    "opciones": [
      "A. Existe una memoria compartida para todos los procesadores.",
      "B. Existe una memoria para cada procesador, pero están conectadas entre ellas.",
      "C. Existe una memoria para cada procesador, pero son independientes entre ellas.",
      "D. B y C son correctas."
    ],
    "respuesta_correcta": "A. Existe una memoria compartida para todos los procesadores.",
    "explicacion": "En un sistema multiprocesador fuertemente acoplado, los procesadores acceden a una memoria común. Por ejemplo, pueden coordinarse mediante estructuras de datos compartidas. En un sistema débilmente acoplado, los nodos suelen tener memorias separadas y se comunican mediante mensajes."
  },
  {
    "id": 40,
    "pregunta": "Una clase se considera de tipo thread-safe cuando...",
    "opciones": [
      "A. Siempre.",
      "B. Nunca.",
      "C. No existen mecanismos de sincronización para el uso concurrente de objetos.",
      "D. Existen mecanismos de sincronización para el uso concurrente de objetos implementados en los métodos de la clase."
    ],
    "respuesta_correcta": "D. Existen mecanismos de sincronización para el uso concurrente de objetos implementados en los métodos de la clase.",
    "explicacion": "Una clase es segura para hilos si sus objetos conservan su comportamiento correcto con accesos concurrentes. Por ejemplo, sincronizar una actualización evita que dos hilos pierdan uno de los incrementos de un contador. La sincronización es una forma de conseguirlo. Los objetos inmutables ofrecen otra vía."
  },
  {
    "id": 41,
    "pregunta": "Cuál de las siguientes afirmaciones es correcta...",
    "opciones": [
      "A. El planificador a medio plazo gestiona el paso de procesos de la memoria principal a la secundaria y viceversa.",
      "B. El planificador a corto plazo gestiona el paso de procesos de la memoria principal a la secundaria y viceversa.",
      "C. El planificador a largo plazo gestiona el paso de procesos de la memoria principal a la secundaria y viceversa.",
      "D. B y C son correctas."
    ],
    "respuesta_correcta": "A. El planificador a medio plazo gestiona el paso de procesos de la memoria principal a la secundaria y viceversa.",
    "explicacion": "El planificador a medio plazo decide qué procesos se suspenden para liberar memoria y cuáles pueden volver a ella. En el modelo clásico, este intercambio entre RAM y almacenamiento secundario se llama swapping. Imagina una mesa de trabajo llena: guardas temporalmente una tarea para dejar espacio y la recuperas después. No lo confundas con el planificador a corto plazo, que elige quién usa la CPU, ni con el de largo plazo, que decide qué trabajos se admiten."
  },
  {
    "id": 42,
    "pregunta": "La multiprogramación consiste en ejecutar de forma concurrente...",
    "opciones": [
      "A. Varios procesos en un sistema monoprocesador.",
      "B. Varios procesos en un sistema multiprocesador.",
      "C. Un proceso en varios sistemas monoprocesador.",
      "D. Un proceso en varios sistemas multiprocesador."
    ],
    "respuesta_correcta": "A. Varios procesos en un sistema monoprocesador.",
    "explicacion": "Un único procesador puede hacer avanzar varios procesos alternando entre ellos. Si uno espera una operación de entrada o salida, otro puede aprovechar la CPU. Eso es concurrencia: las tareas progresan durante el mismo intervalo, aunque no ejecuten instrucciones al mismo instante en ese procesador. Es como una persona que cocina varios platos y prepara uno mientras otro está en el horno. La multiprogramación no necesita varios procesadores; tampoco deja de ser útil cuando hay varios."
  },
  {
    "id": 43,
    "pregunta": "La multitarea...",
    "opciones": [
      "A. Aprovecha las operaciones de E/S para ejecutar otros procesos.",
      "B. Solo se consigue en sistemas monoprocesador.",
      "C. Solo se consigue en sistemas multiprocesadores.",
      "D. Ninguna de las opciones es correcta."
    ],
    "respuesta_correcta": "A. Aprovecha las operaciones de E/S para ejecutar otros procesos.",
    "explicacion": "E/S significa entrada y salida, por ejemplo leer un archivo o recibir datos de la red. Cuando un proceso queda esperando esa operación, el sistema puede ejecutar otro que esté preparado, evitando dejar la CPU sin trabajo. La multitarea funciona tanto con uno como con varios procesadores. Además, no depende únicamente de las esperas de E/S: en la multitarea apropiativa, el sistema también puede interrumpir una tarea al agotarse su turno para dar paso a otra."
  },
  {
    "id": 44,
    "pregunta": "La programación concurrente se basa en...",
    "opciones": [
      "A. Técnicas de comunicación y sincronización entre sistemas operativos.",
      "B. Técnicas de comunicación y sincronización entre clases.",
      "C. Técnicas de comunicación y sincronización entre procesos.",
      "D. A y C son correctas."
    ],
    "respuesta_correcta": "C. Técnicas de comunicación y sincronización entre procesos.",
    "explicacion": "La comunicación permite intercambiar información entre tareas; la sincronización coordina cuándo pueden actuar o acceder a un recurso compartido. Por ejemplo, un proceso puede producir datos y otro consumirlos: el consumidor debe esperar si todavía no hay datos. Estas técnicas también se aplican a hilos. Una clase describe datos y comportamiento, pero por sí sola no es una tarea en ejecución. Coordinar procesos no exige que cada uno utilice un sistema operativo distinto."
  },
  {
    "id": 45,
    "pregunta": "Los cambios de contexto...",
    "opciones": [
      "A. Los gestiona el usuario mediante una interfaz.",
      "B. Los gestiona el módulo de E/S.",
      "C. No se permiten cambios de contexto en un sistema iniciado.",
      "D. Los gestiona el núcleo del sistema operativo."
    ],
    "respuesta_correcta": "D. Los gestiona el núcleo del sistema operativo.",
    "explicacion": "Un cambio de contexto permite dejar de ejecutar una tarea y continuar con otra. El núcleo guarda el estado necesario de la tarea que sale, como los registros y la posición de ejecución, y restaura el de la que entra. Se parece a colocar un marcapáginas antes de cambiar de libro: después puedes retomar el punto exacto. Una operación de E/S puede provocar que una tarea se bloquee, pero la gestión del cambio corresponde al núcleo, no al usuario."
  },
  {
    "id": 46,
    "pregunta": "Los hilos...",
    "opciones": [
      "A. Comparten la memoria principal del sistema con todos los hilos de todos los procesos.",
      "B. Comparten la memoria con hilos del mismo proceso.",
      "C. Comparten la memoria secundaria del sistema con todos los hilos de todos los procesos.",
      "D. Ninguna de las opciones es correcta."
    ],
    "respuesta_correcta": "B. Comparten la memoria con hilos del mismo proceso.",
    "explicacion": "Los hilos de un mismo proceso comparten su espacio de direcciones, incluido el código y datos como los objetos del heap. Por eso pueden trabajar sobre un mismo objeto sin enviarlo a otro proceso. Cada hilo mantiene su propio estado de ejecución y su pila. Compartir memoria no implica que puedan acceder libremente a la de otros procesos. Si dos hilos modifican un dato compartido, hay que coordinar el acceso para evitar resultados inconsistentes."
  },
  {
    "id": 47,
    "pregunta": "Process...",
    "opciones": [
      "A. Es una clase abstracta por lo que puedes crear instancias suyas, pero no de sus subclases.",
      "B. Es una clase abstracta por lo que no puedes crear instancias suyas, pero sí de sus subclases.",
      "C. No es una clase abstracta.",
      "D. A es correcta, pero no es una clase abstracta."
    ],
    "respuesta_correcta": "B. Es una clase abstracta por lo que no puedes crear instancias suyas, pero sí de sus subclases.",
    "explicacion": "En Java, java.lang.Process es abstracta: no puedes construirla directamente con new Process(). Sí puedes obtener objetos de subclases concretas, que implementan las operaciones necesarias. Lo habitual es iniciar un proceso mediante ProcessBuilder.start(), que devuelve una referencia de tipo Process para controlarlo, consultar sus flujos o esperar a que termine. Que la variable sea de tipo Process no significa que se haya instanciado directamente la clase abstracta: el objeto pertenece a una implementación concreta."
  },
  {
    "id": 48,
    "pregunta": "Un programa...",
    "opciones": [
      "A. Se va creando a medida que se va ejecutando.",
      "B. Se almacena en medios de almacenamiento secundario.",
      "C. Se ejecuta en varios procesadores a la vez para aumentar su rendimiento.",
      "D. Carga todos los datos que utiliza en la memoria principal para que vaya más rápido."
    ],
    "respuesta_correcta": "B. Se almacena en medios de almacenamiento secundario.",
    "explicacion": "Un programa es un conjunto de instrucciones que puede guardarse como archivo en un SSD, disco u otro medio de almacenamiento secundario. Cuando se ejecuta, el sistema crea un proceso con su estado y sus recursos. Una comparación útil es receta y preparación: el programa es la receta guardada; el proceso es la actividad de cocinarla. Ejecutar un programa no obliga a usar varios procesadores ni a cargar de antemano todos los datos que utilizará."
  },
  {
    "id": 49,
    "pregunta": "Un servicio...",
    "opciones": [
      "A. Es transparente para el usuario.",
      "B. Se ejecuta en segundo plano.",
      "C. Se puede configurar para que arranque de forma automática en el momento de iniciar el sistema operativo.",
      "D. Todas las opciones anteriores son correctas."
    ],
    "respuesta_correcta": "D. Todas las opciones anteriores son correctas.",
    "explicacion": "Un servicio del sistema realiza una función en segundo plano sin necesitar una ventana con la que el usuario interactúe continuamente. Por ejemplo, un servicio de impresión puede gestionar trabajos mientras utilizas otras aplicaciones. Puede configurarse para arrancar con el sistema, aunque también existen servicios de inicio manual o bajo demanda. Ser transparente significa que el usuario no tiene que dirigir cada paso de su funcionamiento; no significa que sea imposible verlo o administrarlo."
  },
  {
    "id": 50,
    "pregunta": "Un sistema fuertemente acoplado...",
    "opciones": [
      "A. Existe una memoria compartida para todos los procesadores.",
      "B. Existe una memoria para cada procesador, pero están conectadas entre ellas.",
      "C. Existe una memoria para cada procesador, pero son independientes entre ellas.",
      "D. B y C son correctas."
    ],
    "respuesta_correcta": "A. Existe una memoria compartida para todos los procesadores.",
    "explicacion": "En un sistema multiprocesador fuertemente acoplado, los procesadores pueden acceder a una memoria principal compartida. Imagina varias personas trabajando sobre una misma pizarra: pueden intercambiar información allí, pero deben coordinarse para no sobrescribir el trabajo de otra. Esto contrasta con sistemas de memoria distribuida, donde cada nodo tiene su propia memoria y se comunica con los demás. La memoria compartida no excluye que cada procesador disponga de registros o cachés propios."
  },
  {
    "id": 51,
    "pregunta": "¿Cuándo finaliza la ejecución de la Java Virtual Machine?",
    "opciones": [
      "A. Cuando finaliza la ejecución de todos los hilos.",
      "B. Cuando finaliza la ejecución de todos los hilos que no sean de tipo Daemon.",
      "C. Cuando finaliza el método main.",
      "D. Ninguna de las opciones anteriores es correcta."
    ],
    "respuesta_correcta": "B. Cuando finaliza la ejecución de todos los hilos que no sean de tipo Daemon.",
    "explicacion": "La máquina virtual puede iniciar su cierre cuando ya no queda ningún hilo no daemon en ejecución. Los hilos daemon prestan servicios auxiliares y no mantienen por sí solos activa la aplicación. Por eso, terminar main no siempre finaliza el programa: si otro hilo no daemon continúa trabajando, la máquina virtual permanece activa. En cambio, los hilos daemon pendientes pueden detenerse cuando desaparece el último hilo no daemon."
  },
  {
    "id": 52,
    "pregunta": "¿Cuándo podemos afirmar que existe un interbloqueo?",
    "opciones": [
      "A. No se pueden producir.",
      "B. Cuando todos los hilos del proceso se bloquean.",
      "C. Son de carácter transitorio siempre.",
      "D. Ninguna de las opciones es correcta."
    ],
    "respuesta_correcta": "D. Ninguna de las opciones es correcta.",
    "explicacion": "Existe un interbloqueo cuando dos o más hilos quedan esperando de forma circular recursos que están retenidos entre ellos y ninguno puede avanzar. No es necesario que se bloqueen todos los hilos del proceso, y la situación no se resuelve necesariamente por sí sola. Un ejemplo típico aparece cuando un hilo conserva el bloqueo A y espera B, mientras otro conserva B y espera A. Mantener un orden común al adquirir bloqueos ayuda a evitarlo."
  },
  {
    "id": 53,
    "pregunta": "¿Cuándo podemos interrumpir un hilo?",
    "opciones": [
      "A. Cuando otro hilo lo interrumpe.",
      "B. Con sleep y wait.",
      "C. Con el método interrupt.",
      "D. Todas las opciones anteriores son correctas."
    ],
    "respuesta_correcta": "D. Todas las opciones anteriores son correctas.",
    "explicacion": "La interrupción es una solicitud de cooperación que normalmente realiza otro hilo mediante interrupt(). Si el hilo destinatario está bloqueado en sleep(), wait() o join(), suele salir de esa espera lanzando InterruptedException; si está ejecutando código, puede consultar su estado de interrupción y reaccionar. sleep() y wait() no generan por sí mismos la interrupción: son operaciones sensibles a una solicitud de interrupción. Conviene restaurar el indicador o finalizar de forma ordenada cuando no se pueda completar el trabajo."
  },
  {
    "id": 54,
    "pregunta": "¿Cuándo utilizaremos notifyAll() y cuándo notify()?",
    "opciones": [
      "A. Si se quiere que continúen todos los hilos: notifyAll().",
      "B. Si se quiere que continúe solo un hilo: notify().",
      "C. Si se quiere que continúe solo un hilo: notifyAll().",
      "D. A y B son correctas."
    ],
    "respuesta_correcta": "D. A y B son correctas.",
    "explicacion": "notify() despierta a uno de los hilos que esperan sobre el monitor del objeto, mientras que notifyAll() los despierta a todos. Los hilos despertados no continúan simultáneamente: deben volver a competir por el monitor y comprobar de nuevo la condición de espera. Ambos métodos deben invocarse mientras el hilo posee ese monitor, normalmente dentro de un bloque synchronized. notifyAll() suele ser más seguro cuando distintos hilos esperan condiciones diferentes."
  },
  {
    "id": 55,
    "pregunta": "¿Qué método se usa para interrumpir la ejecución del hilo actual?",
    "opciones": [
      "A. break()",
      "B. wait()",
      "C. block()",
      "D. stop()"
    ],
    "respuesta_correcta": "B. wait()",
    "explicacion": "wait() hace que el hilo actual deje temporalmente de ejecutar y espere sobre el monitor de un objeto. Al hacerlo libera ese monitor, de modo que otro hilo puede entrar en la sección sincronizada y cambiar la condición esperada. Debe llamarse poseyendo el monitor y suele utilizarse dentro de un bucle que vuelve a comprobar la condición. break sale de un bucle o switch, block() no es un método estándar de Thread y stop() está obsoleto porque puede dejar datos compartidos en un estado inconsistente."
  },
  {
    "id": 56,
    "pregunta": "¿Qué sucede si el hilo principal no ejecuta el método join sobre el resto de los hilos?",
    "opciones": [
      "A. El hilo principal podría finalizar antes que algún otro hilo.",
      "B. Se pueden interrumpir todos a la vez.",
      "C. El proceso finalizará con un error.",
      "D. Los hilos secundarios no finalizarán nunca."
    ],
    "respuesta_correcta": "A. El hilo principal podría finalizar antes que algún otro hilo.",
    "explicacion": "join() permite que el hilo actual espere a que termine otro hilo. Si main no realiza esa espera, puede llegar al final antes que los hilos que ha iniciado. Esto no provoca por sí solo un error ni impide que los hilos secundarios terminen. La máquina virtual seguirá activa mientras quede algún hilo no daemon en ejecución, aunque el hilo principal ya haya finalizado."
  },
  {
    "id": 57,
    "pregunta": "Los hilos de un mismo proceso...",
    "opciones": [
      "A. Tienen la misma prioridad.",
      "B. Comparten código y datos.",
      "C. Comparten registros del procesador.",
      "D. Se crean y se lanzan al mismo tiempo."
    ],
    "respuesta_correcta": "B. Comparten código y datos.",
    "explicacion": "Los hilos de un proceso comparten su código y recursos como los objetos del heap, por lo que pueden trabajar sobre la misma información. Cada hilo conserva, sin embargo, su propia pila, contador de programa y estado de registros para poder ejecutar de forma independiente. Tampoco tienen que poseer la misma prioridad ni comenzar al mismo tiempo. El acceso concurrente a datos mutables compartidos debe coordinarse para evitar carreras."
  },
  {
    "id": 58,
    "pregunta": "Para crear un hilo en Java se parte de una clase que implementa la interfaz...",
    "opciones": [
      "A. Runnable.",
      "B. Start.",
      "C. Main.",
      "D. Run."
    ],
    "respuesta_correcta": "A. Runnable.",
    "explicacion": "Runnable representa una tarea mediante su método run(). Una forma habitual de ejecutarla en otro hilo es crear un objeto Thread con ese Runnable y llamar a start(); start() prepara el nuevo hilo y hace que invoque run(). Llamar directamente a run() no crea un hilo nuevo. Java también permite extender Thread, aunque separar la tarea mediante Runnable suele favorecer una mejor organización y reutilización del código."
  },
  {
    "id": 59,
    "pregunta": "Si un objeto se pasa a varios hilos...",
    "opciones": [
      "A. Los cambios que un hilo produzca sobre el objeto no son visibles por el resto de los hilos.",
      "B. Los cambios que un hilo produzca sobre el objeto serán visibles por el resto de los hilos siempre que estén dentro del método synchronized.",
      "C. Los cambios que un hilo produzca sobre el objeto serán visibles por el resto de los hilos.",
      "D. No se permite pasar un objeto a varios hilos."
    ],
    "respuesta_correcta": "C. Los cambios que un hilo produzca sobre el objeto serán visibles por el resto de los hilos.",
    "explicacion": "Varios hilos pueden compartir una referencia al mismo objeto y, por tanto, trabajar sobre su mismo estado. Para que la visibilidad y el orden de las modificaciones estén garantizados entre hilos, hay que establecer una relación de sincronización mediante synchronized, volatile, bloqueos u otras utilidades de concurrencia. Sin esa coordinación, un hilo puede observar un valor desactualizado o una combinación inconsistente de cambios. Compartir el objeto es posible; compartirlo de forma segura requiere diseñar el acceso concurrente."
  },
  {
    "id": 60,
    "pregunta": "Una clase se considera de tipo thread-safe cuando...",
    "opciones": [
      "A. Siempre.",
      "B. Nunca.",
      "C. No existen mecanismos de sincronización para el uso concurrente de objetos.",
      "D. Existen mecanismos de sincronización para el uso concurrente de objetos implementados en los métodos de la clase."
    ],
    "respuesta_correcta": "D. Existen mecanismos de sincronización para el uso concurrente de objetos implementados en los métodos de la clase.",
    "explicacion": "Una clase es thread-safe si mantiene sus reglas y produce resultados correctos cuando varios hilos la utilizan a la vez. Proteger sus métodos o secciones críticas con sincronización es una forma de conseguirlo. También pueden emplearse inmutabilidad, variables atómicas, bloqueos explícitos o confinamiento de datos. La clave es que quien usa la clase pueda hacerlo concurrentemente sin tener que corregir estados intermedios incoherentes."
  },
  {
    "id": 61,
    "pregunta": "¿Cuál puede ser el tamaño máximo de un datagrama UDP?",
    "opciones": [
      "A. 2^8",
      "B. 2^32",
      "C. 2^16",
      "D. Todas las anteriores son incorrectas."
    ],
    "respuesta_correcta": "C. 2^16",
    "explicacion": "La cabecera UDP reserva 16 bits para indicar la longitud total del datagrama, incluida su propia cabecera. Por eso el test expresa el límite con 2^16; el mayor valor que puede codificarse en esos 16 bits es 65.535 bytes. En la práctica, el tamaño útil de los datos es menor porque hay que descontar las cabeceras y pueden existir límites adicionales en la red."
  },
  {
    "id": 62,
    "pregunta": "¿Cuáles son los dos protocolos principales a nivel de transporte?",
    "opciones": [
      "A. UDP y TCP",
      "B. UDP e IP",
      "C. IP y TCP",
      "D. Son tres: IP, UDP y TCP"
    ],
    "respuesta_correcta": "A. UDP y TCP",
    "explicacion": "TCP y UDP son los dos protocolos de transporte más utilizados en la arquitectura de Internet. TCP ofrece una comunicación orientada a conexión, fiable y ordenada; UDP envía datagramas sin establecer una conexión y con menos control. IP pertenece a la capa de red: se ocupa de identificar los equipos y encaminar los paquetes entre redes."
  },
  {
    "id": 63,
    "pregunta": "¿Qué comunicación es posible gracias a los sockets de comunicación?",
    "opciones": [
      "A. La comunicación dúplex",
      "B. La comunicación semidúplex",
      "C. La comunicación full dúplex",
      "D. A y B son correctas"
    ],
    "respuesta_correcta": "C. La comunicación full dúplex",
    "explicacion": "Una conexión mediante sockets puede permitir que los dos extremos envíen y reciban información al mismo tiempo, lo que se denomina comunicación full dúplex. En TCP, cada sentido del flujo funciona de manera independiente dentro de la misma conexión. No debe confundirse con el semidúplex, donde ambos extremos pueden transmitir, pero no simultáneamente."
  },
  {
    "id": 64,
    "pregunta": "A la hora de recibir un datagrama de UDP, ¿cómo puede un programa saber la dirección IP y el puerto del emisor?",
    "opciones": [
      "A. Antes de recibir el datagrama ya sabe la dirección IP y el puerto",
      "B. Usando el método connect",
      "C. El datagrama contiene dicha información",
      "D. Usando el objeto DatagramSocket"
    ],
    "respuesta_correcta": "C. El datagrama contiene dicha información",
    "explicacion": "Al recibir un datagrama, el sistema entrega también los datos del origen. En Java, el DatagramPacket recibido permite consultar la dirección mediante getAddress() y el puerto mediante getPort(). No es necesario conocerlos previamente ni conectar el DatagramSocket: cada paquete aporta la información necesaria para identificar a su emisor y responderle."
  },
  {
    "id": 65,
    "pregunta": "Con respecto al protocolo TCP, indica qué afirmación es verdadera:",
    "opciones": [
      "A. Permite garantizar que los segmentos de datos se han entregado en el orden correcto",
      "B. Es orientado a la conexión",
      "C. Permite garantizar que todos los segmentos de datos han llegado correctamente",
      "D. Todas son correctas"
    ],
    "respuesta_correcta": "D. Todas son correctas",
    "explicacion": "TCP establece una conexión antes de intercambiar el flujo de datos y utiliza números de secuencia, confirmaciones y retransmisiones para detectar pérdidas y reconstruir la información en orden. Estas funciones proporcionan a la aplicación una entrega fiable y ordenada mientras la conexión pueda mantenerse. Por tanto, las tres afirmaciones describen propiedades esenciales de TCP."
  },
  {
    "id": 66,
    "pregunta": "El protocolo UDP...",
    "opciones": [
      "A. Pertenece a la capa de transporte",
      "B. No se encuentra orientado a la conexión",
      "C. No permite garantizar la entrega de los paquetes",
      "D. Todas son correctas"
    ],
    "respuesta_correcta": "D. Todas son correctas",
    "explicacion": "UDP es un protocolo de la capa de transporte y funciona sin establecer previamente una conexión. Envía datagramas con poco control, por lo que no confirma su recepción ni garantiza que lleguen, que lo hagan una sola vez o que mantengan el orden. Esa simplicidad reduce la sobrecarga y resulta útil cuando importa más la rapidez que la recuperación automática de pérdidas."
  },
  {
    "id": 67,
    "pregunta": "Indica cuál de las siguientes afirmaciones es verdadera con respecto a las peticiones de conexión TCP:",
    "opciones": [
      "A. Se suelen enviar al servidor procedentes de un puerto del sistema del cliente",
      "B. Se reciben normalmente en un puerto del sistema o registrado en el servidor",
      "C. A y B son correctas",
      "D. Todas son incorrectas"
    ],
    "respuesta_correcta": "B. Se reciben normalmente en un puerto del sistema o registrado en el servidor",
    "explicacion": "Un servidor suele escuchar en un puerto asociado a su servicio, dentro del rango de puertos del sistema o de puertos registrados. El cliente inicia la conexión desde un puerto efímero asignado temporalmente por su sistema operativo, no normalmente desde un puerto del sistema. La combinación de direcciones IP y puertos permite distinguir cada conexión TCP."
  },
  {
    "id": 68,
    "pregunta": "Indica cuál no es un tipo de protocolo de aplicación:",
    "opciones": [
      "A. Booleano",
      "B. Binario",
      "C. Sin estado",
      "D. Basado en texto"
    ],
    "respuesta_correcta": "A. Booleano",
    "explicacion": "Un protocolo de aplicación puede clasificarse por cómo representa sus mensajes —por ejemplo, basado en texto o binario— y por cómo gestiona la conversación, como ocurre con los protocolos sin estado. «Booleano» describe un tipo de dato con dos valores posibles, no una categoría habitual de protocolo de aplicación."
  },
  {
    "id": 69,
    "pregunta": "Las siglas IP, ¿a qué hacen referencia?",
    "opciones": [
      "A. Internet Protocol",
      "B. Internet Premise",
      "C. Impresive Protocol",
      "D. Inoperative Protocol"
    ],
    "respuesta_correcta": "A. Internet Protocol",
    "explicacion": "IP significa Internet Protocol. Es el protocolo de la capa de red que proporciona direccionamiento y permite encaminar datagramas desde un origen hasta un destino a través de una o varias redes. TCP y UDP utilizan IP por debajo para transportar sus segmentos o datagramas entre equipos."
  },
  {
    "id": 70,
    "pregunta": "Los datagramas UDP suelen ser enviados...",
    "opciones": [
      "A. Entre un puerto del sistema en el servidor y un puerto registrado en el cliente",
      "B. Entre puertos efímeros, tanto en el servidor como en el cliente",
      "C. Entre puertos registrados, tanto en el servidor como el cliente",
      "D. Entre un puerto del sistema o registrado en el servidor y en el cliente un puerto efímero"
    ],
    "respuesta_correcta": "D. Entre un puerto del sistema o registrado en el servidor y en el cliente un puerto efímero",
    "explicacion": "En el modelo cliente-servidor, el servidor suele permanecer asociado a un puerto conocido o registrado para que los clientes sepan dónde enviar sus datagramas. El cliente utiliza normalmente un puerto efímero asignado durante la comunicación. El servidor obtiene ese puerto de origen al recibir el datagrama y puede usarlo para dirigir la respuesta al cliente correcto."
  },
  {
    "id": 71,
    "pregunta": "¿Cómo se llama la biblioteca de clases que indica las clases clientes que los protocolos de aplicación pueden usar?",
    "opciones": [
      "A. Apache Comment Net",
      "B. Apache Commons Networking",
      "C. Apache2 Commons Net",
      "D. Todas son incorrectas."
    ],
    "respuesta_correcta": "D. Todas son incorrectas.",
    "explicacion": "La biblioteca se denomina Apache Commons Net. Proporciona implementaciones de cliente para protocolos como FTP, SMTP, POP3, IMAP y Telnet. Ninguna opción reproduce correctamente ese nombre: las tres primeras lo modifican o le añaden términos que no forman parte de la denominación oficial."
  },
  {
    "id": 72,
    "pregunta": "¿Dónde se decide el tipo de encriptado en las conexiones TCP?",
    "opciones": [
      "A. Al principio de la conexión",
      "B. En la fase de negociación",
      "C. En la fase de previsión",
      "D. No se pueden encriptar"
    ],
    "respuesta_correcta": "B. En la fase de negociación",
    "explicacion": "TCP transporta los datos, pero no los cifra por sí mismo. Cuando se utiliza TLS, cliente y servidor realizan un proceso de negociación o handshake en el que acuerdan la versión y los parámetros criptográficos, autentican al servidor y generan las claves que protegerán la comunicación."
  },
  {
    "id": 73,
    "pregunta": "¿Qué es lo mejor para ejecutar sesiones remotas de Shell?",
    "opciones": [
      "A. TELNET",
      "B. SSH",
      "C. TCP",
      "D. FTP"
    ],
    "respuesta_correcta": "B. SSH",
    "explicacion": "SSH está diseñado para iniciar sesiones remotas seguras sobre redes que no son de confianza. Protege la confidencialidad e integridad de la comunicación y autentica el servidor y, normalmente, al usuario. Telnet también permite acceso remoto, pero transmite la información sin la protección criptográfica de SSH."
  },
  {
    "id": 74,
    "pregunta": "¿Qué es TLS/SSL?",
    "opciones": [
      "A. Un protocolo que puede funcionar con UDP y TCP",
      "B. Un protocolo que requiere que se hagan cambios sobre los protocolos de aplicación para poder trabajar sobre estos",
      "C. Un protocolo del nivel de aplicación para la encriptación de los datos",
      "D. Un protocolo de transporte seguro"
    ],
    "respuesta_correcta": "C. Un protocolo del nivel de aplicación para la encriptación de los datos",
    "explicacion": "TLS protege los datos intercambiados por las aplicaciones mediante cifrado, autenticación e integridad. Habitualmente se sitúa sobre TCP y por debajo del protocolo de aplicación, permitiendo versiones seguras como HTTPS, SMTPS o IMAPS. SSL es su antecesor y ya no debe utilizarse en sistemas actuales."
  },
  {
    "id": 75,
    "pregunta": "¿Qué es un MUA?",
    "opciones": [
      "A. La consulta de un cliente a sus mensajes alojados en un servidor de correo",
      "B. El agente de usuario de correo",
      "C. Simple Mail Transfer Protocol",
      "D. Una norma de ámbito informático"
    ],
    "respuesta_correcta": "B. El agente de usuario de correo",
    "explicacion": "MUA significa Mail User Agent o agente de usuario de correo. Es el programa con el que una persona redacta, envía, recibe y organiza mensajes, como una aplicación de correo de escritorio, móvil o web. Para comunicarse con los servidores utiliza protocolos como SMTP, IMAP o POP3."
  },
  {
    "id": 76,
    "pregunta": "El protocolo POP3 se caracteriza por...",
    "opciones": [
      "A. Llevar filtros antispam incrustados",
      "B. Servir para transferencias de mensajes entre servidores de correo",
      "C. Permitir la creación de carpetas en el servidor",
      "D. Ninguna es correcta"
    ],
    "respuesta_correcta": "D. Ninguna es correcta",
    "explicacion": "POP3 permite que un cliente acceda a un buzón y descargue sus mensajes. No incorpora por definición filtros antispam, no se encarga de transferir correo entre servidores —función propia de SMTP— y tampoco ofrece la gestión de varias carpetas remotas característica de IMAP."
  },
  {
    "id": 77,
    "pregunta": "Indica qué afirmación es correcta con respecto al protocolo SMTP:",
    "opciones": [
      "A. No permite que el usuario se pueda autenticar",
      "B. Permite enviar un mensaje de correo como resultado de varios mensajes agrupados",
      "C. Permite encriptar los mensajes",
      "D. Es un protocolo binario"
    ],
    "respuesta_correcta": "B. Permite enviar un mensaje de correo como resultado de varios mensajes agrupados",
    "explicacion": "SMTP organiza el envío mediante sesiones y transacciones de correo. Una misma sesión puede contener varias transacciones, y una transacción puede agrupar varios destinatarios antes de transmitir una única copia del contenido. SMTP es un protocolo textual; la autenticación y el cifrado se incorporan mediante extensiones y TLS, no forman parte del envío básico por sí solos."
  },
  {
    "id": 78,
    "pregunta": "Las peticiones de HTTP tipo POST se caracterizan por...",
    "opciones": [
      "A. Que los parámetros de la petición son enviados a través de cabeceras de un tipo en específico",
      "B. Que devuelve siempre en primera instancia un código de error con 1 como primer dígito",
      "C. Que los parámetros de la petición se encuentran en el cuerpo de la petición",
      "D. Que se redirigen a otra URL que esté asociada"
    ],
    "respuesta_correcta": "C. Que los parámetros de la petición se encuentran en el cuerpo de la petición",
    "explicacion": "POST envía al recurso de destino una representación para que sea procesada. En los formularios y APIs, los datos se incluyen normalmente en el cuerpo de la petición y su formato se describe mediante cabeceras como Content-Type. POST no implica automáticamente un error ni una redirección."
  },
  {
    "id": 79,
    "pregunta": "Para conseguir los recursos de un sitio a partir de una URL, ¿qué clase usa Java?",
    "opciones": [
      "A. URL",
      "B. URL_class",
      "C. GET",
      "D. POST"
    ],
    "respuesta_correcta": "A. URL",
    "explicacion": "La clase java.net.URL representa una dirección de un recurso y permite abrir una conexión con él mediante openConnection() o acceder a su contenido. GET y POST son métodos de HTTP, no clases de Java, y URL_class no es una clase estándar."
  },
  {
    "id": 80,
    "pregunta": "Todos los protocolos de correo electrónico son:",
    "opciones": [
      "A. Protocolos funcionales sobre TCP",
      "B. De texto",
      "C. Con estado",
      "D. Todas son correctas"
    ],
    "respuesta_correcta": "D. Todas son correctas",
    "explicacion": "Los protocolos clásicos de correo estudiados —SMTP, POP3 e IMAP— funcionan sobre TCP, intercambian comandos y respuestas textuales y mantienen un estado durante cada sesión. El estado permite saber, por ejemplo, si el usuario ya se ha autenticado o en qué fase de la transacción se encuentra la comunicación."
  },
  {
    "id": 81,
    "pregunta": "En el siguiente ejemplo, ¿qué se está generando?",
    "opciones": [
      "A. Una clave pública",
      "B. Un algoritmo de encriptación",
      "C. Un certificado digital",
      "D. Una clave privada"
    ],
    "respuesta_correcta": "D. Una clave privada",
    "explicacion": "El código inicializa un generador de claves con una fuente SecureRandom y llama a generateKey(), que devuelve un objeto SecretKey. Se genera material criptográfico secreto que debe mantenerse reservado; entre las opciones propuestas corresponde a una clave privada, aunque en criptografía simétrica se denomina con mayor precisión clave secreta.",
    "imagen": "images/servicios-procesos/pregunta81.png"
  },
  {
    "id": 82,
    "pregunta": "¿Cuál es el algoritmo simétrico de cifrado más usado actualmente?",
    "opciones": [
      "A. AES",
      "B. Blowfish",
      "C. DES",
      "D. TDES"
    ],
    "respuesta_correcta": "A. AES",
    "explicacion": "AES es el estándar de cifrado simétrico de uso general más extendido. Trabaja con bloques de 128 bits y admite claves de 128, 192 o 256 bits. DES ya no ofrece seguridad suficiente y TDES ha quedado desplazado por alternativas más modernas y eficientes."
  },
  {
    "id": 83,
    "pregunta": "¿Cuál es la fase dos de un ataque informático?",
    "opciones": [
      "A. Escaneo",
      "B. Reconocimiento",
      "C. Obtención de acceso",
      "D. Borrado de huellas"
    ],
    "respuesta_correcta": "A. Escaneo",
    "explicacion": "Después del reconocimiento inicial, el escaneo busca sistemas activos, puertos abiertos, servicios y posibles vulnerabilidades. Esta información permite identificar puntos de entrada antes de intentar obtener acceso al objetivo."
  },
  {
    "id": 84,
    "pregunta": "¿Qué es X.509?",
    "opciones": [
      "A. Una clase de Java",
      "B. El DNI electrónico",
      "C. Un estándar encargado de la definición de la estructura de los certificados digitales",
      "D. La basura de la víctima de un ataque informático"
    ],
    "respuesta_correcta": "C. Un estándar encargado de la definición de la estructura de los certificados digitales",
    "explicacion": "X.509 define la estructura de los certificados de clave pública. Un certificado vincula una identidad con una clave pública e incluye datos como el emisor, el titular, el periodo de validez, el algoritmo empleado y la firma de la autoridad certificadora."
  },
  {
    "id": 85,
    "pregunta": "Indica cuál de las siguientes no es una característica de las funciones hash:",
    "opciones": [
      "A. Gran coste computacional",
      "B. Discontinuidad",
      "C. Uniformidad",
      "D. Bajo coste computacional"
    ],
    "respuesta_correcta": "A. Gran coste computacional",
    "explicacion": "Una función hash criptográfica de propósito general debe calcularse de forma eficiente, distribuir los resultados uniformemente y cambiar de manera drástica ante una pequeña modificación de la entrada. Por ello, un gran coste computacional no es una propiedad general de estas funciones, aunque los algoritmos específicos para contraseñas sí elevan deliberadamente ese coste."
  },
  {
    "id": 86,
    "pregunta": "Indica cuál de los siguientes sistemas hace uso de TLS/SSL:",
    "opciones": [
      "A. JCA",
      "B. SHS",
      "C. SSH",
      "D. Todas son incorrectas"
    ],
    "respuesta_correcta": "C. SSH",
    "explicacion": "SSH establece un canal cifrado para acceder y administrar sistemas remotos. Su finalidad de protección es comparable a la de TLS/SSL, aunque técnicamente SSH utiliza su propia arquitectura criptográfica y no se ejecuta normalmente sobre TLS; conviene distinguir la función de seguridad de la familia concreta de protocolos."
  },
  {
    "id": 87,
    "pregunta": "La API de Java JCA, ¿para qué se usa?",
    "opciones": [
      "A. Para autenticación de usuarios",
      "B. Para aplicar TLS/SSL",
      "C. Para funciones hash, encriptación, firma y certificados digitales",
      "D. Todas son correctas"
    ],
    "respuesta_correcta": "C. Para funciones hash, encriptación, firma y certificados digitales",
    "explicacion": "JCA reúne interfaces y proveedores criptográficos de Java. Permite trabajar con resúmenes hash, generación y gestión de claves, firmas digitales y certificados; junto con JCE también ofrece operaciones de cifrado y descifrado."
  },
  {
    "id": 88,
    "pregunta": "La firma digital es igual de válida que...",
    "opciones": [
      "A. Un certificado digital",
      "B. DNIe",
      "C. La firma manuscrita",
      "D. Todas son correctas"
    ],
    "respuesta_correcta": "D. Todas son correctas",
    "explicacion": "La firma digital utiliza certificados para identificar al firmante y proteger la integridad del documento. El DNIe puede generar firmas electrónicas y, cuando una firma cumple los requisitos legales aplicables, puede producir efectos equivalentes a una firma manuscrita. La validez concreta depende del tipo de firma, del certificado y del contexto jurídico."
  },
  {
    "id": 89,
    "pregunta": "Las siglas CA hacen referencia a...",
    "opciones": [
      "A. La autorización de certificados",
      "B. La autoridad certificadora",
      "C. La certificadora de autoridad",
      "D. Ninguna es correcta"
    ],
    "respuesta_correcta": "B. La autoridad certificadora",
    "explicacion": "CA significa Certification Authority o autoridad certificadora. Esta entidad emite y firma certificados digitales después de verificar la identidad correspondiente, permitiendo que otras partes comprueben la autenticidad del certificado."
  },
  {
    "id": 90,
    "pregunta": "Las siglas DSA, ¿a qué hacen referencia?",
    "opciones": [
      "A. Digital Signature Algorithm",
      "B. Relatively Slow Algorithm",
      "C. Digital Slow Algorithm",
      "D. Todas las anteriores son incorrectas."
    ],
    "respuesta_correcta": "A. Digital Signature Algorithm",
    "explicacion": "DSA significa Digital Signature Algorithm. Es un algoritmo de clave pública destinado a crear y verificar firmas digitales: la clave privada genera la firma y la clave pública permite comprobar su autenticidad."
  }
];
