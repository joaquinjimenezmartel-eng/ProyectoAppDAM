// Generado desde contenido/tests/accesoDatos/*.json. Ejecutar npm run build:content.
const preguntasAccesoDatos = [
  {
    "id": 1,
    "pregunta": "¿Cómo podemos desactivar la confirmación automática de una transacción?",
    "opciones": [
      "A. setAutoCommit(false)",
      "B. setAutoCommit(true)",
      "C. Commit",
      "D. Rollback"
    ],
    "respuesta_correcta": "A. setAutoCommit(false)",
    "explicacion": "Una conexión JDBC suele empezar con confirmación automática. Con setAutoCommit(false) puedes agrupar varias operaciones en una transacción. Por ejemplo, al transferir saldo entre dos cuentas, confirmas ambos cambios con commit() si han funcionado o los deshaces con rollback() si uno falla."
  },
  {
    "id": 2,
    "pregunta": "¿Cómo podemos indicar desde java el schema de un xml para validar?",
    "opciones": [
      "A. setValidating()",
      "B. setSchema()",
      "C. setXML()",
      "D. Ninguna de las anteriores."
    ],
    "respuesta_correcta": "B. setSchema()",
    "explicacion": "Para validar XML con un esquema XSD en Java, se puede cargar el XSD con SchemaFactory y asociar el objeto Schema mediante setSchema() en DocumentBuilderFactory. Al analizar el XML, el esquema permite detectar errores como un precio con letras cuando se esperaba un número."
  },
  {
    "id": 3,
    "pregunta": "¿En qué capa del MVC actúan los servlets?",
    "opciones": [
      "A. Modelo",
      "B. Vista",
      "C. Controlador",
      "D. Base de datos"
    ],
    "respuesta_correcta": "C. Controlador",
    "explicacion": "En una aplicación web organizada según MVC, el servlet suele actuar como controlador. Por ejemplo, recibe la solicitud de consultar un pedido, pide los datos al modelo y envía el resultado a una vista que lo muestra. La lógica de negocio y la presentación se mantienen separadas."
  },
  {
    "id": 4,
    "pregunta": "¿En XQJ que objeto es necesario para crear expresiones?",
    "opciones": [
      "A. Object",
      "B. XMLStreamReader",
      "C. XQExpression",
      "D. XQConnection"
    ],
    "respuesta_correcta": "C. XQExpression",
    "explicacion": "En XQJ, XQExpression es el objeto con el que se ejecuta una expresión de XQuery. Se obtiene llamando a createExpression() sobre XQConnection y luego se usa executeQuery() sobre la expresión. Así se distingue la conexión, que crea el objeto, de la expresión, que ejecuta la consulta."
  },
  {
    "id": 5,
    "pregunta": "¿Qué características tienen que cumplir un JavaBeans?",
    "opciones": [
      "A. Implementar la interfaz serializable",
      "B. Tener un constructor vacío",
      "C. Las propiedades son de ámbito privado.",
      "D. Todas las opciones son correctas."
    ],
    "respuesta_correcta": "D. Todas las opciones son correctas.",
    "explicacion": "El patrón clásico JavaBeans usa un constructor sin parámetros, métodos de acceso como getNombre() y setNombre(), y suele guardar los datos en campos privados. Serializable permite guardar el estado del objeto. La propiedad que ve una herramienta se reconoce por sus métodos, aunque el campo interno sea privado."
  },
  {
    "id": 6,
    "pregunta": "¿Qué es el DOM?",
    "opciones": [
      "A. Es un dominio de XML.",
      "B. Es la representación de un documento XML en forma arbórea.",
      "C. Es un API para validar documentos XML",
      "D. Es una etiqueta de XML"
    ],
    "respuesta_correcta": "B. Es la representación de un documento XML en forma arbórea.",
    "explicacion": "El DOM, o Modelo de Objetos del Documento, permite tratar un XML como un árbol. Por ejemplo, en <pedido><total>30</total></pedido>, pedido contiene el nodo total. Desde Java se puede recorrer ese árbol para leer o modificar los nodos, mientras que validar es comprobar que cumplen unas reglas."
  },
  {
    "id": 7,
    "pregunta": "¿Qué es ODL?",
    "opciones": [
      "A. Lenguaje de consulta",
      "B. Lenguaje de definición de objetos",
      "C. Lenguaje de manipulación de datos",
      "D. Lenguaje de programación"
    ],
    "respuesta_correcta": "B. Lenguaje de definición de objetos",
    "explicacion": "ODL significa Object Definition Language. Describe el esquema de una base de datos de objetos, por ejemplo una clase Pedido con fecha y una relación con Cliente. Su función es definir cómo se organizan los objetos. Para consultarlos se pueden emplear lenguajes como OQL."
  },
  {
    "id": 8,
    "pregunta": "¿Qué es un componente?",
    "opciones": [
      "A. Es un elemento gráfico, como un botón.",
      "B. Es un módulo o parte de una aplicación que hace una función global.",
      "C. Es un módulo o parte que realiza una función concreta.",
      "D. Es un módulo o parte que realiza una función concreta y ofrece una interfaz para acceder."
    ],
    "respuesta_correcta": "D. Es un módulo o parte que realiza una función concreta y ofrece una interfaz para acceder.",
    "explicacion": "Un componente encapsula una función y ofrece una interfaz con la que otras partes pueden usarla. Por ejemplo, un componente de facturación puede exponer crearFactura() y ocultar cómo calcula el importe. La interfaz actúa como contrato y permite usarlo sin conocer su implementación."
  },
  {
    "id": 9,
    "pregunta": "¿Qué es un dato persistente?",
    "opciones": [
      "A. Son datos guardados en el almacenamiento secundario",
      "B. Son datos guardados en el almacenamiento principal",
      "C. Es un tipo de dato concreto",
      "D. Son los datos que utiliza el procesador."
    ],
    "respuesta_correcta": "A. Son datos guardados en el almacenamiento secundario",
    "explicacion": "Un dato es persistente si se conserva al cerrar la aplicación y puede recuperarse después. Por ejemplo, una preferencia almacenada en un archivo o en una base de datos reaparece al reiniciar. Un valor que solo existe en la memoria del proceso se pierde al terminarlo."
  },
  {
    "id": 10,
    "pregunta": "¿Qué es un ORM?:",
    "opciones": [
      "A. Técnicas y herramientas para destruir un objeto según una correspondencia entre un objeto y una tabla de una base de datos relacional.",
      "B. Técnicas y herramientas para persistir un objeto según una correspondencia entre un objeto y una tabla de una base de datos relacional.",
      "C. Técnicas y herramientas para persistir una tabla según una correspondencia entre un fichero y una tabla de una base de datos relacional.",
      "D. Es un organismo regional de mapeo."
    ],
    "respuesta_correcta": "B. Técnicas y herramientas para persistir un objeto según una correspondencia entre un objeto y una tabla de una base de datos relacional.",
    "explicacion": "Un ORM conecta el modelo de objetos del programa con una base de datos relacional. Por ejemplo, una clase Cliente puede corresponder a una tabla y cada instancia a una fila. El ORM usa ese mapeo para guardar y recuperar objetos sin que tengas que reconstruirlos manualmente a partir de cada consulta."
  },
  {
    "id": 11,
    "pregunta": "¿Qué hace falta para poder conectarse a un tipo de base de datos desde una aplicación?",
    "opciones": [
      "A. El usuario y contraseña",
      "B. Un driver",
      "C. Un cliente",
      "D. Ninguna de las anteriores es correcta."
    ],
    "respuesta_correcta": "B. Un driver",
    "explicacion": "En JDBC, el driver es la biblioteca que se comunica con el gestor concreto. Por ejemplo, el driver de PostgreSQL traduce las operaciones de JDBC al protocolo que entiende ese servidor. La dirección y las credenciales indican a dónde conectarse y con qué identidad, y cumplen una función distinta."
  },
  {
    "id": 12,
    "pregunta": "¿Qué hace la sentencia COMMIT en una transacción?",
    "opciones": [
      "A. Confirma todos los cambios realizados en el bloque de la transacción",
      "B. Descarta todos los cambios realizados en el bloque de la transacción",
      "C. Confirma la conexión con la base de datos",
      "D. Descarta la conexión con la base de datos"
    ],
    "respuesta_correcta": "A. Confirma todos los cambios realizados en el bloque de la transacción",
    "explicacion": "COMMIT confirma la transacción y conserva los cambios incluidos en ella. Por ejemplo, si has registrado un pedido y actualizado sus existencias dentro de la misma transacción, COMMIT confirma ambas operaciones. ROLLBACK descarta los cambios que siguen sin confirmar."
  },
  {
    "id": 13,
    "pregunta": "¿Qué objeto necesitamos para poder transformar un documento XLM con XSL?",
    "opciones": [
      "A. DocumentBuilder",
      "B. Validate",
      "C. Parser",
      "D. Transformer"
    ],
    "respuesta_correcta": "D. Transformer",
    "explicacion": "En Java, Transformer aplica una hoja de estilo XSLT a un documento XML. Por ejemplo, puede tomar un catálogo XML y generar una tabla HTML con sus productos. DocumentBuilder sirve para analizar XML y obtener un árbol DOM. La transformación es una operación aparte."
  },
  {
    "id": 14,
    "pregunta": "Como se puede dar persistencia de datos con XML:",
    "opciones": [
      "A. Mediante sistemas de ficheros.",
      "B. Base de datos con soporte XML.",
      "C. Base de datos nativas de XML.",
      "D. Todas las respuestas anteriores son correctas."
    ],
    "respuesta_correcta": "D. Todas las respuestas anteriores son correctas.",
    "explicacion": "Puedes guardar XML como un archivo, almacenarlo en un gestor que añade soporte XML o usar una base de datos que organice documentos XML de forma nativa. Por ejemplo, un catálogo pequeño puede vivir en catalogo.xml. Una colección que necesita búsquedas frecuentes puede beneficiarse de un motor de consultas e índices."
  },
  {
    "id": 15,
    "pregunta": "Cuando finalizamos de operar con un fichero, es fundamental que se haga:",
    "opciones": [
      "A. Un salto con el método skip()",
      "B. Una última lectura para llegar hasta el final.",
      "C. Cerrar el buffer y el acceso con el método close()",
      "D. Ninguna de las anteriores es correcta."
    ],
    "respuesta_correcta": "C. Cerrar el buffer y el acceso con el método close()",
    "explicacion": "close() libera el recurso de entrada o salida cuando terminas y, en un flujo de escritura con búfer, normalmente vacía los datos pendientes. Por ejemplo, un BufferedWriter debe cerrarse después de guardar un informe. En Java, try-with-resources permite que el cierre ocurra también si surge una excepción."
  },
  {
    "id": 16,
    "pregunta": "El siguiente código: <% Date fecha = new Date(); %> pertenece a:",
    "opciones": [
      "A. Código php",
      "B. Código java",
      "C. Código html",
      "D. Código xml"
    ],
    "respuesta_correcta": "B. Código java",
    "explicacion": "Los delimitadores <% y %> en una página JSP encierran un fragmento de código Java ejecutado en el servidor. Dentro del fragmento, new Date() crea un objeto. Aunque la página también contenga HTML, esa declaración pertenece a Java y la procesa el servidor JSP."
  },
  {
    "id": 17,
    "pregunta": "En una relación con cardinalidad N en una base de datos objeto se representará como:",
    "opciones": [
      "A. Un atributo único con operaciones de consulta y modificación dentro de la clase.",
      "B. Un atributo con una colección, con operaciones de añadir, modificar y eliminar.",
      "C. Un atributo enumerando, con operaciones de obtener elemento.",
      "D. Ninguna de las anteriores."
    ],
    "respuesta_correcta": "B. Un atributo con una colección, con operaciones de añadir, modificar y eliminar.",
    "explicacion": "Una cardinalidad N indica que un objeto puede relacionarse con varios. Por ejemplo, un Pedido puede tener una colección de líneas a la que se añaden o quitan elementos. Una sola referencia serviría para un único objeto y no permite representar por sí misma esa multiplicidad."
  },
  {
    "id": 18,
    "pregunta": "Es un estado de un objeto persistente",
    "opciones": [
      "A. Separado",
      "B. Confirmado",
      "C. Cargado",
      "D. Actualizado"
    ],
    "respuesta_correcta": "A. Separado",
    "explicacion": "Un objeto separado, o detached, conserva su identidad persistente, pero ya está fuera de un contexto que siga sus cambios. Por ejemplo, después de cerrar la sesión puedes seguir teniendo un objeto Cliente en memoria. Modificar ese objeto no actualiza la base de datos automáticamente."
  },
  {
    "id": 19,
    "pregunta": "Es una sentencia de XQuery:",
    "opciones": [
      "A. FOR.",
      "B. LET.",
      "C. WHERE",
      "D. Todas son correctas."
    ],
    "respuesta_correcta": "D. Todas son correctas.",
    "explicacion": "FOR, LET y WHERE son cláusulas de una expresión FLWOR en XQuery. FOR recorre elementos, LET asigna el resultado de una expresión a una variable y WHERE filtra. Por ejemplo, puedes recorrer los libros de un catálogo y conservar solo los que cumplan una condición de precio."
  },
  {
    "id": 20,
    "pregunta": "Es una ventaja de la correspondencia objeto-relacional",
    "opciones": [
      "A. Agiliza el desarrollo",
      "B. Separa la aplicación del tipo de base de datos",
      "C. Desarrollos más orientados a objetos.",
      "D. Todas las anteriores son correctas."
    ],
    "respuesta_correcta": "D. Todas las anteriores son correctas.",
    "explicacion": "El mapeo objeto-relacional permite trabajar con clases del dominio y evita escribir parte del SQL repetitivo. Por ejemplo, puedes guardar un Pedido mediante su entidad. También reduce el acoplamiento con el gestor, aunque al cambiar de base pueden hacer falta ajustes de dialecto, tipos o consultas nativas."
  },
  {
    "id": 21,
    "pregunta": "Hibernate es...",
    "opciones": [
      "A. Un estado de hibernación",
      "B. Un framework para aplicar ORM.",
      "C. Un framework para ampliar la funcionalidad de java.",
      "D. Ninguna de las respuestas anteriores es correcta"
    ],
    "respuesta_correcta": "B. Un framework para aplicar ORM.",
    "explicacion": "Hibernate ORM es un marco de persistencia que vincula entidades Java con tablas relacionales. Por ejemplo, recupera una fila de la tabla clientes como un objeto Cliente. También administra el estado de las entidades y genera las operaciones SQL necesarias para sincronizar cambios."
  },
  {
    "id": 22,
    "pregunta": "Indica la afirmación correcta respecto a las bases de datos objeto",
    "opciones": [
      "A. No existe ninguna comunidad que realice los estándares.",
      "B. Es una base de datos relacional que permite trabajar con objetos.",
      "C. Permite guardar objetos directamente en la base de datos.",
      "D. Usa el lenguaje SQL"
    ],
    "respuesta_correcta": "C. Permite guardar objetos directamente en la base de datos.",
    "explicacion": "Una base de datos de objetos conserva objetos como unidades persistentes, con identidad y relaciones. Por ejemplo, puede almacenar un Pedido con referencias a sus líneas. Un ORM, en cambio, traduce esos objetos a filas y relaciones de una base de datos relacional."
  },
  {
    "id": 23,
    "pregunta": "La clase File de Java permite:",
    "opciones": [
      "A. Obtener información sobre un fichero.",
      "B. Crear un fichero.",
      "C. Abrir un fichero.",
      "D. Esa clase no es de Java.."
    ],
    "respuesta_correcta": "A. Obtener información sobre un fichero.",
    "explicacion": "java.io.File representa la ruta de un archivo o directorio. Por ejemplo, exists() comprueba su existencia y length() consulta su tamaño. La clase también puede crear un archivo vacío con createNewFile(). Para abrir y leer el contenido se utiliza un flujo, un lector u otra API de entrada y salida."
  },
  {
    "id": 24,
    "pregunta": "La estructura de XML está formada por:",
    "opciones": [
      "A. Nodos representando un sistema jerárquico.",
      "B. Por instrucciones.",
      "C. Datos.",
      "D. Ninguna de las respuestas anteriores es correcta."
    ],
    "respuesta_correcta": "A. Nodos representando un sistema jerárquico.",
    "explicacion": "Un XML se organiza como una jerarquía. Por ejemplo, en <departamento><empleado>Ana</empleado></departamento>, departamento es el elemento raíz y empleado es su hijo. El texto y los atributos también pueden representarse mediante nodos, según el modelo que se use para navegar por el documento."
  },
  {
    "id": 25,
    "pregunta": "La recodificación permite:",
    "opciones": [
      "A. Cambiar la codificación entre flujos binarios y de texto",
      "B. Cambiar de buffer en un proceso de lectura y escritura",
      "C. Cambiar los datos de cadena a numérico",
      "D. Cambiar el orden de los bytes de un fichero."
    ],
    "respuesta_correcta": "A. Cambiar la codificación entre flujos binarios y de texto",
    "explicacion": "La recodificación traduce entre bytes y caracteres mediante una codificación. Por ejemplo, InputStreamReader puede interpretar con UTF-8 los bytes de un archivo como texto. OutputStreamWriter hace la operación en sentido contrario. Usar otra codificación puede hacer que una letra acentuada se interprete mal."
  },
  {
    "id": 26,
    "pregunta": "Las bases de datos de ficheros:",
    "opciones": [
      "A. Ya no se usan.",
      "B. Siguen usando se ampliamente.",
      "C. Su uso se ha reducido a ciertos sectores específicos.",
      "D. Ninguna de las anteriores es correcta."
    ],
    "respuesta_correcta": "C. Su uso se ha reducido a ciertos sectores específicos.",
    "explicacion": "Algunos formatos clásicos de archivos de datos han quedado ligados a herramientas o sectores concretos. Los motores que guardan la base en un solo archivo siguen siendo útiles. Por ejemplo, SQLite se usa en aplicaciones integradas y guarda tablas y transacciones en un archivo, así que el uso depende del sistema."
  },
  {
    "id": 27,
    "pregunta": "Los JavaBeans:",
    "opciones": [
      "A. Es un modelo de componente para la versión de Java SE",
      "B. Es un modelo de componente para la versión de Java EE",
      "C. Son clases que encapsulan un objecto concreto del modelo de datos.",
      "D. Las opciones A y C son correctas"
    ],
    "respuesta_correcta": "D. Las opciones A y C son correctas",
    "explicacion": "JavaBeans es un modelo de componentes reutilizables de Java SE. Un bean puede representar datos, por ejemplo una clase Producto con propiedades accesibles mediante getPrecio() y setPrecio(). También puede encapsular otros comportamientos. Enterprise JavaBeans es una tecnología distinta del servidor."
  },
  {
    "id": 28,
    "pregunta": "Los modos de acceso son aleatorio y:",
    "opciones": [
      "A. De cierre.",
      "B. buffering.",
      "C. Secuencial.",
      "D. Ninguna de las anteriores."
    ],
    "respuesta_correcta": "C. Secuencial.",
    "explicacion": "El acceso secuencial lee o escribe en orden, como al recorrer las líneas de un registro desde el principio. En el acceso aleatorio puedes desplazarte a una posición concreta antes de operar, por ejemplo al byte 200 de un archivo. El búfer puede usarse con ambos métodos."
  },
  {
    "id": 29,
    "pregunta": "Los POJOs",
    "opciones": [
      "A. Son ficheros de texto que representan una correspondencia entre un objeto y una tabla de la base de datos",
      "B. Son clases de java que representan una correspondencia entre un objeto y una tabla de la base de datos",
      "C. Son un atributo que representan una correspondencia entre un objeto y una tabla de la base de datos",
      "D. Son grupos de tablas que representan una correspondencia entre un objeto."
    ],
    "respuesta_correcta": "B. Son clases de java que representan una correspondencia entre un objeto y una tabla de la base de datos",
    "explicacion": "POJO significa Plain Old Java Object. Es un objeto Java ordinario que no tiene por qué depender de un marco. Por ejemplo, una clase Producto puede existir por sí sola. Si se configura como entidad de un ORM, entonces sus atributos se pueden asociar a columnas de una tabla."
  },
  {
    "id": 30,
    "pregunta": "No es un tipo de almacenamiento de datos:",
    "opciones": [
      "A. Ficheros",
      "B. Base de datos de objetos",
      "C. Base de datos relacionales",
      "D. La Nube"
    ],
    "respuesta_correcta": "D. La Nube",
    "explicacion": "La nube indica dónde o cómo se presta el servicio. Por ejemplo, en la nube puedes guardar un archivo, usar una base de datos relacional o contratar un gestor de documentos. Ficheros y modelos de base de datos describen formas de organizar los datos, independientemente de dónde se alojen."
  },
  {
    "id": 31,
    "pregunta": "Podemos afirmar sobre el almacenamiento secundario que:",
    "opciones": [
      "A. Su capacidad es muy baja",
      "B. Su velocidad es lenta",
      "C. Su velocidad es rápida",
      "D. La información se pierde al apagar el ordenador."
    ],
    "respuesta_correcta": "B. Su velocidad es lenta",
    "explicacion": "El almacenamiento secundario, como un SSD o un disco duro, conserva los datos sin electricidad y suele tener mayor latencia que la RAM. Por ejemplo, abrir un archivo exige recuperarlo de la unidad antes de que el procesador lo trabaje en memoria. «Lenta» es una comparación con la memoria principal."
  },
  {
    "id": 32,
    "pregunta": "Que hace el método getChildNodes()",
    "opciones": [
      "A. Obtiene una lista de nodos hijos.",
      "B. Obtiene una lista de nodos padre.",
      "C. Obtiene el valor de un nodo.",
      "D. Obtiene los atributos de los nodos hijos."
    ],
    "respuesta_correcta": "A. Obtiene una lista de nodos hijos.",
    "explicacion": "getChildNodes() devuelve una lista de los hijos directos del nodo en DOM. Por ejemplo, en <lista><item>A</item></lista>, al llamar al método sobre lista obtienes el nodo item. Si el XML está indentado, la lista también puede incluir nodos de texto con espacios o saltos de línea."
  },
  {
    "id": 33,
    "pregunta": "Si en un campo tenemos referencias de objetos y queremos obtener su valor, debemos usar:",
    "opciones": [
      "A. DEREF",
      "B. REF",
      "C. REFERENCIA",
      "D. DESREFERENCIA"
    ],
    "respuesta_correcta": "A. DEREF",
    "explicacion": "En Oracle, DEREF sigue una referencia y recupera el objeto al que apunta. Por ejemplo, si un pedido tiene un campo REF que identifica a un cliente, DEREF permite recuperar ese cliente. REF hace la operación complementaria: obtiene la referencia a un objeto almacenado."
  },
  {
    "id": 34,
    "pregunta": "Si queremos crear una array en una base de datos objeto-relacional, debemos usar:",
    "opciones": [
      "A. new tipo [tamaño]",
      "B. ARRAY (tamaño)",
      "C. AS VARRAY (tamaño) OF tipo",
      "D. No se pueden crear arrays en objeto-relacional"
    ],
    "respuesta_correcta": "C. AS VARRAY (tamaño) OF tipo",
    "explicacion": "En Oracle, VARRAY define una colección ordenada con un máximo declarado. Por ejemplo, CREATE TYPE Telefonos AS VARRAY(3) OF VARCHAR2(20) define un tipo que puede contener hasta tres números. El máximo limita la capacidad y cada valor concreto puede tener menos elementos."
  },
  {
    "id": 35,
    "pregunta": "Statement nos permite trabajar con:",
    "opciones": [
      "A. SQL.",
      "B. XML.",
      "C. CSV.",
      "D. HTML."
    ],
    "respuesta_correcta": "A. SQL.",
    "explicacion": "Statement permite ejecutar sentencias SQL desde una conexión JDBC. Por ejemplo, executeQuery() ejecuta un SELECT y devuelve un ResultSet, mientras que executeUpdate() puede indicar cuántas filas cambió un UPDATE. Para valores variables, PreparedStatement permite usar parámetros."
  },
  {
    "id": 36,
    "pregunta": "Tipo de base de datos que no emplea tablas en el almacenamiento ni tampoco transacciones y restricciones:",
    "opciones": [
      "A. XML-enabled.",
      "B. Bases de datos relacionales.",
      "C. Bases de datos NoSQL.",
      "D. Todas las anteriores son incorrectas."
    ],
    "respuesta_correcta": "C. Bases de datos NoSQL.",
    "explicacion": "NoSQL agrupa modelos como documentos, clave-valor o grafos, que no siguen necesariamente el modelo de tablas relacionales. Eso no impide que implementen transacciones o validación. Por ejemplo, MongoDB ofrece transacciones entre varios documentos y permite definir reglas de esquema."
  },
  {
    "id": 37,
    "pregunta": "Un búfer es:",
    "opciones": [
      "A. Un tipo de aplicación.",
      "B. Un tipo de invocación.",
      "C. Un tipo de memoria.",
      "D. Ninguna de las anteriores es correcta."
    ],
    "respuesta_correcta": "C. Un tipo de memoria.",
    "explicacion": "Un búfer es una zona de memoria que conserva datos temporalmente mientras se transfieren. Por ejemplo, un lector puede pedir al disco un bloque y servir después varios caracteres desde memoria. Así se reducen las solicitudes pequeñas al dispositivo y se compensan diferencias de velocidad."
  },
  {
    "id": 38,
    "pregunta": "Un ejemplo de base de datos nativas de XML es:",
    "opciones": [
      "A. eXist.",
      "B. SQL Server.",
      "C. MariaDB",
      "D. Oracle"
    ],
    "respuesta_correcta": "A. eXist.",
    "explicacion": "eXist-db es una base de datos nativa de XML. Organiza los documentos en colecciones y permite consultarlos mediante XQuery. Por ejemplo, puedes buscar títulos dentro de varios catálogos XML conservando su estructura. Un gestor relacional puede admitir XML sin convertirlo en su modelo principal."
  },
  {
    "id": 39,
    "pregunta": "Uno de los siguientes procesos es incorrecto para realizar una operación de base de datos desde una aplicación",
    "opciones": [
      "A. Abrir una conexión",
      "B. Realizar una consulta u operación",
      "C. Cerrar la conexión",
      "D. Seleccionar el sistema operativo de la base de datos"
    ],
    "respuesta_correcta": "D. Seleccionar el sistema operativo de la base de datos",
    "explicacion": "Para operar con una base de datos, la aplicación obtiene una conexión, ejecuta una sentencia o consulta y libera los recursos al terminar. Por ejemplo, en JDBC puede usar try-with-resources. La aplicación necesita conocer el gestor o su driver, no seleccionar el sistema operativo donde se ejecuta."
  },
  {
    "id": 40,
    "pregunta": "XML:",
    "opciones": [
      "A. Posee un orden jerárquico.",
      "B. Posee un orden arborescente.",
      "C. Puede poseer índices.",
      "D. Todas las anteriores son correctas."
    ],
    "respuesta_correcta": "D. Todas las anteriores son correctas.",
    "explicacion": "Un documento XML se organiza como un árbol de elementos, con un nodo raíz y relaciones jerárquicas. Un motor que almacena o consulta XML puede construir índices para acelerar búsquedas, por ejemplo por el atributo id. Esos índices los aporta el gestor y no forman parte obligatoria del archivo XML."
  },
  {
    "id": 41,
    "pregunta": "¿Cuál de las siguientes afirmaciones describe mejor una característica de las bases de datos XML nativas?",
    "opciones": [
      "A. Son las bases de datos más empleadas en la actualidad.",
      "B. Se caracterizan por la facilidad de usar las transacciones.",
      "C. Se caracterizan por permitir introducir objetos directamente.",
      "D. Permiten la consulta, modificación, transformación y validación de documentos XML."
    ],
    "respuesta_correcta": "D. Permiten la consulta, modificación, transformación y validación de documentos XML.",
    "explicacion": "Una base de datos XML nativa conserva los documentos siguiendo su estructura XML y ofrece operaciones adaptadas a ese modelo. Puede consultar nodos y valores, modificar el contenido, transformarlo a otras representaciones y comprobarlo mediante reglas o esquemas de validación. Su ventaja principal no es ser el tipo de base de datos más utilizado, sino trabajar directamente con información jerárquica sin tener que convertirla primero en filas y columnas."
  },
  {
    "id": 42,
    "pregunta": "Almacenamiento primario o memoria principal:",
    "opciones": [
      "A. Su capacidad es baja y la información se borra cuando dejamos de trabajar con ella o cuando apagamos el ordenador.",
      "B. Permite el almacenamiento masivo de la información durante un periodo extendido de tiempo.",
      "C. En estas memorias se almacenan los datos persistentes.",
      "D. La segunda y tercera son correctas."
    ],
    "respuesta_correcta": "A. Su capacidad es baja y la información se borra cuando dejamos de trabajar con ella o cuando apagamos el ordenador.",
    "explicacion": "La memoria principal, normalmente la RAM, mantiene los datos y programas que el procesador necesita mientras están en uso. Es rápida, pero suele ofrecer menos capacidad que el almacenamiento secundario y es volátil: al apagar el equipo pierde su contenido. Los datos que deben conservarse se guardan en medios persistentes, como una unidad SSD o una base de datos almacenada en disco."
  },
  {
    "id": 43,
    "pregunta": "Dependiendo de la memoria o almacenamiento donde se encuentren los datos, pueden ser persistentes o…:",
    "opciones": [
      "A. Temporales.",
      "B. Transitorios.",
      "C. Transportables.",
      "D. Transaccionales."
    ],
    "respuesta_correcta": "B. Transitorios.",
    "explicacion": "Los datos persistentes sobreviven al cierre de la aplicación o al apagado del equipo porque se guardan en un medio no volátil. Los datos transitorios existen solo durante un proceso, una sesión o una ejecución determinada y pueden perderse al finalizarla. Una variable mantenida únicamente en memoria es transitoria; un registro confirmado y almacenado en una base de datos está pensado para persistir."
  },
  {
    "id": 44,
    "pregunta": "En ACID, esta característica: completadas las transacciones, se deben guardar todos los datos modificados como datos persistentes.",
    "opciones": [
      "A. Atomic.",
      "B. Consistent.",
      "C. Isolated.",
      "D. Durable."
    ],
    "respuesta_correcta": "D. Durable.",
    "explicacion": "Durable representa la durabilidad: cuando una transacción se confirma, sus cambios deben permanecer aunque después se produzca un fallo o se reinicie el sistema. El gestor de la base de datos puede apoyarse en registros de transacciones, escritura estable y mecanismos de recuperación. No debe confundirse con Atomic, que exige aplicar todas las operaciones de una transacción o no aplicar ninguna."
  },
  {
    "id": 45,
    "pregunta": "En ACID, esta característica: no se deben producir errores en la transacción y, si los hubiera, deben corregirse automáticamente.",
    "opciones": [
      "A. Atomic.",
      "B. Consistent.",
      "C. Isolated.",
      "D. Durable."
    ],
    "respuesta_correcta": "A. Atomic.",
    "explicacion": "Atomic expresa el principio de todo o nada. Si una operación de la transacción falla, el sistema revierte el conjunto para evitar que queden cambios parciales; si todas tienen éxito, puede confirmarlo. Esta recuperación no corrige por sí sola el dato que causó el error: restaura un estado válido y permite que la aplicación trate el problema o vuelva a intentarlo."
  },
  {
    "id": 46,
    "pregunta": "Iteradores o cursores:",
    "opciones": [
      "A. Son lo mismo y permiten el almacenamiento persistente de información.",
      "B. No son lo mismo y permiten el almacenamiento persistente de información.",
      "C. Son lo mismo y permiten realizar consultas en una base de datos.",
      "D. No son lo mismo y permiten realizar consultas en una base de datos."
    ],
    "respuesta_correcta": "D. No son lo mismo y permiten realizar consultas en una base de datos.",
    "explicacion": "Un cursor representa una posición dentro del resultado de una consulta y permite avanzar por sus filas. Un iterador es una abstracción de programación para recorrer elementos de una colección o secuencia. Pueden colaborar al procesar resultados, pero no son conceptos idénticos ni sirven para hacer persistente la información. En ambos casos, su utilidad está relacionada con acceder ordenadamente a los datos recuperados."
  },
  {
    "id": 47,
    "pregunta": "La indexación permite:",
    "opciones": [
      "A. Mayor almacenamiento.",
      "B. Una búsqueda más eficiente.",
      "C. Un registro automático de la información.",
      "D. Ninguna de las anteriores."
    ],
    "respuesta_correcta": "B. Una búsqueda más eficiente.",
    "explicacion": "Un índice mantiene una estructura auxiliar con valores de una o varias columnas o propiedades y referencias a los datos correspondientes. Así, el gestor puede localizar muchos resultados sin revisar todos los registros. Los índices aceleran consultas adecuadas, pero ocupan espacio y añaden trabajo a inserciones y actualizaciones, por lo que deben elegirse según las búsquedas reales de la aplicación."
  },
  {
    "id": 48,
    "pregunta": "Las bases de datos relacionales:",
    "opciones": [
      "A. Poseen una gran escalabilidad.",
      "B. Manejan bien las transacciones.",
      "C. Emplean mecanismos de seguridad y recuperación de datos.",
      "D. Todas las anteriores son correctas."
    ],
    "respuesta_correcta": "D. Todas las anteriores son correctas.",
    "explicacion": "Las bases de datos relacionales organizan la información en tablas relacionadas y suelen ofrecer transacciones, restricciones de integridad, control de acceso, copias de seguridad y recuperación. También pueden escalar mediante mejores recursos, réplicas, particiones u otras arquitecturas. La escalabilidad no es ilimitada ni automática: depende del motor, del diseño del esquema, de las consultas y de la infraestructura utilizada."
  },
  {
    "id": 49,
    "pregunta": "Tipo de base de datos que no emplea tablas en el almacenamiento ni tampoco transacciones y restricciones:",
    "opciones": [
      "A. XML-enabled.",
      "B. Bases de datos relacionales.",
      "C. Bases de datos NoSQL.",
      "D. Todas las anteriores son incorrectas."
    ],
    "respuesta_correcta": "C. Bases de datos NoSQL.",
    "explicacion": "NoSQL agrupa modelos no relacionales, como documentos, clave-valor, columnas y grafos, que no necesitan organizar la información en tablas. El contraste clásico destaca esquemas más flexibles y menos restricciones predefinidas. Sin embargo, NoSQL no significa ausencia total de garantías: muchos sistemas actuales permiten validación, operaciones atómicas e incluso transacciones con varias operaciones. Sus capacidades concretas dependen del motor elegido."
  },
  {
    "id": 50,
    "pregunta": "XML:",
    "opciones": [
      "A. Posee un orden jerárquico.",
      "B. Posee un orden arborescente.",
      "C. Puede poseer índices.",
      "D. Todas las anteriores son correctas."
    ],
    "respuesta_correcta": "D. Todas las anteriores son correctas.",
    "explicacion": "Un documento XML organiza elementos anidados formando una jerarquía que puede representarse como un árbol con un único elemento raíz. Los motores que almacenan o consultan XML pueden crear índices sobre nombres, rutas, texto o valores para acelerar determinadas búsquedas. El índice no forma parte obligatoria del archivo XML: es una estructura adicional que administra la herramienta o la base de datos."
  },
  {
    "id": 51,
    "pregunta": "La clase File de Java permite:",
    "opciones": [
      "A. Obtener información sobre un fichero.",
      "B. Crear un fichero.",
      "C. Abrir un fichero.",
      "D. Esa clase no es de Java."
    ],
    "respuesta_correcta": "A. Obtener información sobre un fichero.",
    "explicacion": "java.io.File representa una ruta abstracta a un archivo o directorio. Permite consultar información como su existencia, tamaño, permisos, nombre o ubicación, pero no abre el contenido para leerlo o escribirlo; para eso se utilizan flujos, lectores o canales. File también incluye operaciones sobre el sistema de archivos, como createNewFile(), mkdir() y delete(). Por tanto, su función principal es describir y consultar una ruta, aunque su API no se limita exclusivamente a obtener información."
  },
  {
    "id": 52,
    "pregunta": "La función seek() permite:",
    "opciones": [
      "A. Buscar metainformación de un fichero.",
      "B. Situar el cursor en la posición deseada.",
      "C. Introducir información en ficheros.",
      "D. Todas las anteriores son incorrectas."
    ],
    "respuesta_correcta": "B. Situar el cursor en la posición deseada.",
    "explicacion": "En RandomAccessFile, seek(posición) desplaza el puntero del archivo al desplazamiento indicado en bytes desde el inicio. La siguiente lectura o escritura comienza en esa posición. Esto permite acceder directamente a una parte concreta sin recorrer todo lo anterior. seek() no busca metadatos ni escribe por sí mismo: únicamente cambia la posición desde la que actuará la operación posterior."
  },
  {
    "id": 53,
    "pregunta": "Las bases de datos de ficheros:",
    "opciones": [
      "A. Ya no se usan.",
      "B. Siguen usándose ampliamente.",
      "C. Su uso se ha reducido a ciertos sectores específicos.",
      "D. Ninguna de las anteriores es correcta."
    ],
    "respuesta_correcta": "C. Su uso se ha reducido a ciertos sectores específicos.",
    "explicacion": "Los sistemas basados directamente en ficheros almacenan la información en archivos cuya estructura y acceso controla la aplicación. Siguen siendo útiles en escenarios concretos, pero para datos relacionados y compartidos suelen sustituirse por gestores de bases de datos que ofrecen consultas, concurrencia, integridad, seguridad y recuperación. Un archivo puede ser suficiente para una configuración o un intercambio sencillo; no siempre resulta adecuado como base de un sistema multiusuario."
  },
  {
    "id": 54,
    "pregunta": "Las clases FileReader y FileWriter pertenecen a:",
    "opciones": [
      "A. El modo de acceso secuencial.",
      "B. El modo de acceso aleatorio.",
      "C. El modo de acceso buffering.",
      "D. Todas las anteriores son incorrectas."
    ],
    "respuesta_correcta": "A. El modo de acceso secuencial.",
    "explicacion": "FileReader y FileWriter trabajan con flujos de caracteres que se consumen o producen siguiendo una secuencia. No ofrecen una operación como seek() para saltar directamente a una posición arbitraria. El buffering tampoco es un modo de acceso independiente: BufferedReader y BufferedWriter envuelven otros flujos para reducir operaciones físicas y mejorar la eficiencia. Cuando importa la codificación, conviene indicarla explícitamente mediante los constructores adecuados."
  },
  {
    "id": 55,
    "pregunta": "Los ficheros de texto almacenan:",
    "opciones": [
      "A. bytes.",
      "B. bits.",
      "C. Cadenas de caracteres.",
      "D. Las dos primeras son correctas."
    ],
    "respuesta_correcta": "C. Cadenas de caracteres.",
    "explicacion": "Un fichero de texto representa una secuencia de caracteres organizada según una codificación, como UTF-8. Físicamente el almacenamiento siempre utiliza bytes y, en último término, bits; la diferencia está en cómo se interpretan esos bytes. En un archivo de texto se decodifican como caracteres, mientras que en uno binario se interpretan según el formato concreto de imágenes, audio, objetos u otros datos."
  },
  {
    "id": 56,
    "pregunta": "Los modos de acceso son aleatorio y:",
    "opciones": [
      "A. De cierre.",
      "B. buffering.",
      "C. Secuencial.",
      "D. Ninguna de las anteriores."
    ],
    "respuesta_correcta": "C. Secuencial.",
    "explicacion": "En el acceso secuencial, los datos se recorren en orden desde la posición actual; para llegar a un elemento posterior se procesan los anteriores. En el acceso aleatorio se puede colocar el puntero directamente en una posición concreta, como permite RandomAccessFile. El cierre libera recursos y el buffering agrupa operaciones para mejorar el rendimiento, pero ninguno de ellos constituye uno de estos dos modos de acceso."
  },
  {
    "id": 57,
    "pregunta": "Para resolver excepciones podemos:",
    "opciones": [
      "A. Dar una única solución para todo.",
      "B. Dar soluciones individuales para cada una de las excepciones.",
      "C. Las dos anteriores son válidas.",
      "D. Las excepciones no se pueden resolver."
    ],
    "respuesta_correcta": "C. Las dos anteriores son válidas.",
    "explicacion": "Java permite agrupar varios tipos de excepción que comparten el mismo tratamiento o utilizar bloques catch separados para aplicar respuestas diferentes. Un manejador general puede ser útil si todas las situaciones requieren la misma acción, mientras que los manejadores específicos permiten recuperar el programa o informar al usuario con mayor precisión. Debe evitarse capturar excepciones demasiado generales si eso oculta errores que necesitan un tratamiento distinto."
  },
  {
    "id": 58,
    "pregunta": "RandomAccessFile es una clase para:",
    "opciones": [
      "A. El acceso aleatorio.",
      "B. El cierre del buffer.",
      "C. La búsqueda dentro de un fichero.",
      "D. Ninguna de las anteriores."
    ],
    "respuesta_correcta": "A. El acceso aleatorio.",
    "explicacion": "RandomAccessFile permite leer y, según el modo de apertura, escribir en posiciones arbitrarias de un archivo. Mantiene un puntero que puede consultarse con getFilePointer() y desplazarse con seek(). Resulta útil cuando los registros tienen posiciones conocidas o se necesita actualizar una parte concreta sin procesar el archivo completo. No representa un buffer ni realiza por sí sola búsquedas por contenido."
  },
  {
    "id": 59,
    "pregunta": "Try, catch y finally se emplean para:",
    "opciones": [
      "A. La codificación.",
      "B. La descodificación.",
      "C. La lectura de ficheros.",
      "D. Ninguna de las anteriores es correcta."
    ],
    "respuesta_correcta": "D. Ninguna de las anteriores es correcta.",
    "explicacion": "try, catch y finally forman parte del mecanismo de tratamiento de excepciones. try delimita el código que puede fallar, catch recibe y trata una excepción compatible y finally contiene tareas que deben ejecutarse al finalizar el bloque, haya ocurrido o no una excepción. Pueden aparecer al leer archivos porque esas operaciones pueden fallar, pero no son instrucciones específicas de lectura, codificación o descodificación. Para cerrar recursos, suele preferirse try-with-resources."
  },
  {
    "id": 60,
    "pregunta": "UTF-8:",
    "opciones": [
      "A. Está desapareciendo.",
      "B. Es compatible con ASCII.",
      "C. Es un tipo de fichero no muy usado.",
      "D. Todas las anteriores son correctas."
    ],
    "respuesta_correcta": "B. Es compatible con ASCII.",
    "explicacion": "UTF-8 es una codificación de longitud variable para representar Unicode mediante unidades de 8 bits. Los caracteres del repertorio ASCII conservan en UTF-8 los mismos valores de byte, lo que facilita la compatibilidad con protocolos y archivos existentes. Los demás caracteres se representan con secuencias de varios bytes. UTF-8 no es un tipo de fichero: es la codificación utilizada para convertir caracteres en bytes y recuperarlos después."
  },
  {
    "id": 61,
    "pregunta": "El placeholder más empleado es:",
    "opciones": [
      "A. next.",
      "B. Replay.",
      "C. ?.",
      "D. Ninguna de las anteriores."
    ],
    "respuesta_correcta": "C. ?.",
    "explicacion": "En un PreparedStatement de JDBC, el signo de interrogación actúa como marcador de posición para cada parámetro de entrada. Antes de ejecutar la sentencia se asigna un valor a cada marcador mediante métodos como setString(), setInt() o setDate(), numerándolos desde 1. Así los datos se transmiten como valores y no se concatenan directamente dentro del código SQL."
  },
  {
    "id": 62,
    "pregunta": "JDBC puede ejecutar SELECT, UPDATE, DELETE, etc. aunque son parte de:",
    "opciones": [
      "A. executeQuery().",
      "B. SQL.",
      "C. CSV.",
      "D. ODBC."
    ],
    "respuesta_correcta": "B. SQL.",
    "explicacion": "SELECT, UPDATE y DELETE son sentencias del lenguaje SQL. JDBC es la API de Java que permite enviar esas sentencias a una base de datos mediante un driver. executeQuery() es uno de los métodos de ejecución —se utiliza normalmente con consultas que devuelven un ResultSet—, pero no es el lenguaje al que pertenecen las sentencias."
  },
  {
    "id": 63,
    "pregunta": "Las transacciones permiten:",
    "opciones": [
      "A. Ejecutar diversas acciones predefinidas simultáneamente.",
      "B. Eliminar los resultados de diversas acciones predefinidas simultáneamente.",
      "C. Las dos primeras son correctas.",
      "D. Todas las anteriores son incorrectas."
    ],
    "respuesta_correcta": "C. Las dos primeras son correctas.",
    "explicacion": "Una transacción agrupa varias operaciones para tratarlas como una unidad. Si todo termina correctamente, commit hace permanentes sus resultados; si aparece un error, rollback permite deshacer los cambios del grupo. De esta forma, varias acciones relacionadas se confirman juntas o se eliminan sus efectos para evitar que los datos queden en un estado parcial."
  },
  {
    "id": 64,
    "pregunta": "Los índices:",
    "opciones": [
      "A. Son un fichero.",
      "B. Son un apartado del fichero.",
      "C. Son un tipo especial de fichero.",
      "D. Todas las anteriores son incorrectas."
    ],
    "respuesta_correcta": "A. Son un fichero.",
    "explicacion": "Un índice mantiene una estructura auxiliar con claves y referencias a la ubicación de los registros para acelerar las búsquedas. En sistemas basados en ficheros puede almacenarse como un fichero de índice separado del fichero principal de datos. En un gestor de bases de datos moderno su almacenamiento físico lo administra el propio motor, pero su función continúa siendo localizar información sin recorrer todos los registros."
  },
  {
    "id": 65,
    "pregunta": "Los conectores:",
    "opciones": [
      "A. Permiten enlazar diversos drivers.",
      "B. Permiten realizar consultas.",
      "C. Permiten indexar ficheros.",
      "D. No existen en las bases de datos."
    ],
    "respuesta_correcta": "B. Permiten realizar consultas.",
    "explicacion": "Un conector proporciona a la aplicación el acceso necesario para comunicarse con una base de datos. A través de él se abre la conexión, se envían sentencias SQL y se reciben resultados. En Java, JDBC define la API común y el driver implementa la comunicación concreta con el gestor; el conector no crea índices por sí mismo ni enlaza varios drivers entre sí."
  },
  {
    "id": 66,
    "pregunta": "Los procedimientos pueden introducirse con:",
    "opciones": [
      "A. Las sentencias UPDATE, DELETE e INSERT.",
      "B. Las cláusulas WHERE con UPDATE y DELETE.",
      "C. Las dos primeras son correctas.",
      "D. Todas las anteriores son incorrectas."
    ],
    "respuesta_correcta": "D. Todas las anteriores son incorrectas.",
    "explicacion": "Un procedimiento almacenado se define en la base de datos y se invoca mediante la sintaxis prevista por el gestor, habitualmente CALL. En JDBC se utiliza CallableStatement para preparar la llamada y gestionar sus parámetros de entrada o salida. UPDATE, DELETE e INSERT modifican datos, mientras que WHERE filtra filas; ninguno de esos elementos es por sí mismo el mecanismo para introducir o invocar un procedimiento."
  },
  {
    "id": 67,
    "pregunta": "SQL:",
    "opciones": [
      "A. Solo se emplea con API.",
      "B. Solo se emplea con drivers.",
      "C. Se emplea con ambos, incluso de manera simultánea.",
      "D. Ninguna de las anteriores es correcta."
    ],
    "respuesta_correcta": "C. Se emplea con ambos, incluso de manera simultánea.",
    "explicacion": "La aplicación utiliza una API como JDBC para construir y ejecutar operaciones, y el driver traduce esas llamadas al protocolo que entiende la base de datos. Las sentencias SQL atraviesan ambos niveles durante la misma comunicación: la API ofrece la interfaz al programa y el driver realiza la conexión concreta con el gestor. No son mecanismos excluyentes, sino partes complementarias del acceso a datos."
  },
  {
    "id": 68,
    "pregunta": "Statement nos permite trabajar con:",
    "opciones": [
      "A. SQL.",
      "B. XML.",
      "C. CSV.",
      "D. HTML."
    ],
    "respuesta_correcta": "A. SQL.",
    "explicacion": "Statement representa una sentencia SQL que se envía a la base de datos a través de una conexión JDBC. Puede ejecutar una consulta con executeQuery(), una modificación con executeUpdate() o una sentencia cuyo resultado no se conoce de antemano con execute(). XML, CSV y HTML son formatos de datos o marcado, no los lenguajes de ejecución de un Statement."
  },
  {
    "id": 69,
    "pregunta": "Un búfer es:",
    "opciones": [
      "A. Un tipo de aplicación.",
      "B. Un tipo de invocación.",
      "C. Un tipo de memoria.",
      "D. Ninguna de las anteriores es correcta."
    ],
    "respuesta_correcta": "C. Un tipo de memoria.",
    "explicacion": "Un búfer es una zona de memoria temporal utilizada mientras los datos se transfieren entre componentes que trabajan a velocidades o con tamaños de bloque diferentes. Permite acumular información y procesarla en grupos, reduciendo el número de accesos físicos o llamadas. Por ejemplo, un flujo con búfer puede leer varios bytes de una vez y entregarlos a la aplicación cuando los necesita."
  },
  {
    "id": 70,
    "pregunta": "Una arquitectura que entrelaza API y drivers en un sistema de traducción doble:",
    "opciones": [
      "A. Es posible.",
      "B. Es imposible.",
      "C. Posible, pero solo si se emplea CSV.",
      "D. Posible, pero solo con dos API, no API y drivers."
    ],
    "respuesta_correcta": "A. Es posible.",
    "explicacion": "Es posible encadenar una API con un driver puente y otra capa de acceso, de modo que cada nivel traduzca las llamadas antes de llegar al sistema de datos. Un ejemplo histórico es un puente entre JDBC y ODBC. La doble traducción añade dependencias y sobrecarga, por lo que suele preferirse un driver que se comunique directamente con la base de datos cuando está disponible."
  },
  {
    "id": 71,
    "pregunta": "¿Qué es un ORM?",
    "opciones": [
      "A. Técnicas y herramientas para destruir un objeto según una correspondencia entre un objeto y una tabla de una base de datos relacional.",
      "B. Técnicas y herramientas para persistir un objeto según una correspondencia entre un objeto y una tabla de una base de datos relacional.",
      "C. Técnicas y herramientas para persistir una tabla según una correspondencia entre un fichero y una tabla de una base de datos relacional.",
      "D. Es un organismo regional de mapeo."
    ],
    "respuesta_correcta": "B. Técnicas y herramientas para persistir un objeto según una correspondencia entre un objeto y una tabla de una base de datos relacional.",
    "explicacion": "ORM significa mapeo objeto-relacional. Relaciona clases y objetos de la aplicación con tablas y filas de una base de datos, y convierte las operaciones realizadas sobre esos objetos en operaciones de persistencia. Así se trabaja con el modelo orientado a objetos sin escribir manualmente todo el código de transformación."
  },
  {
    "id": 72,
    "pregunta": "Hibernate es...",
    "opciones": [
      "A. Un estado de hibernación",
      "B. Un framework para aplicar ORM.",
      "C. Un framework para ampliar la funcionalidad de Java.",
      "D. Ninguna de las respuestas anteriores es correcta"
    ],
    "respuesta_correcta": "B. Un framework para aplicar ORM.",
    "explicacion": "Hibernate ORM es un framework de persistencia para aplicaciones Java. Se sitúa entre la capa de acceso a datos y la base de datos relacional, gestiona la correspondencia entre entidades y tablas y permite guardar, recuperar, modificar o eliminar objetos mediante una Session o las APIs de persistencia compatibles."
  },
  {
    "id": 73,
    "pregunta": "La diferencia entre el método get() y load() es:",
    "opciones": [
      "A. No hay diferencias, ambos hacen lo mismo.",
      "B. Si el objeto a obtener no existe, get() devuelve null y load() una excepción",
      "C. Si el objeto a obtener no existe, get() devuelve una excepción y load() devuelve null",
      "D. Si el objeto a obtener no existe, get() lo busca en la base de datos y load() lo busca en memoria."
    ],
    "respuesta_correcta": "B. Si el objeto a obtener no existe, get() devuelve null y load() una excepción",
    "explicacion": "En la API tradicional de Hibernate, get() intenta obtener la entidad y devuelve null si no existe. load() puede devolver primero una referencia o proxy y presupone que el identificador corresponde a una entidad válida; cuando se necesita inicializarla y no existe, se produce una excepción."
  },
  {
    "id": 74,
    "pregunta": "Los objetos según su uso pueden tener los siguientes estados:",
    "opciones": [
      "A. Transitorio, Persistente, Separado o Corrupto",
      "B. Transitorio, Guardo, Separado o Eliminado",
      "C. Transitorio, Persistente, Insertado o Eliminado",
      "D. Transitorio, Persistente, Separado o Eliminado"
    ],
    "respuesta_correcta": "D. Transitorio, Persistente, Separado o Eliminado",
    "explicacion": "Una entidad es transitoria cuando todavía no está asociada a un contexto de persistencia; persistente cuando la Session la gestiona; separada cuando conserva su identidad pero dejó de estar asociada a ese contexto; y eliminada cuando está programada para borrarse de la base de datos."
  },
  {
    "id": 75,
    "pregunta": "Los POJOs:",
    "opciones": [
      "A. Son ficheros de texto que representan una correspondencia entre un objeto y una tabla de la base de datos",
      "B. Son clases de Java que representan una correspondencia entre un objeto y una tabla de la base de datos",
      "C. Son un atributo que representan una correspondencia entre un objeto y una tabla de la base de datos",
      "D. Son grupos de tablas que representan una correspondencia entre un objeto."
    ],
    "respuesta_correcta": "B. Son clases de Java que representan una correspondencia entre un objeto y una tabla de la base de datos",
    "explicacion": "Un POJO es una clase Java sencilla que no necesita heredar de una clase especial del framework. En Hibernate, una clase de entidad puede actuar como POJO y sus atributos se corresponden con los datos persistentes de una tabla mediante anotaciones o archivos de mapeo."
  },
  {
    "id": 76,
    "pregunta": "Para buscar un objeto podemos usar:",
    "opciones": [
      "A. El método get o load de sesión",
      "B. Uso de sentencias HQL con el método .createQuery",
      "C. Uso de sentencias SQL con el método .createNativeQuery",
      "D. Todas las respuestas anteriores son correctas"
    ],
    "respuesta_correcta": "D. Todas las respuestas anteriores son correctas",
    "explicacion": "Hibernate permite recuperar una entidad por su identificador mediante operaciones de Session como get() o load(). También puede buscar datos con HQL y createQuery(), trabajando con entidades y atributos, o ejecutar SQL nativo mediante createNativeQuery() cuando se necesita utilizar directamente el lenguaje de la base de datos."
  },
  {
    "id": 77,
    "pregunta": "Podemos afirmar que:",
    "opciones": [
      "A. En Hibernate no hay herramientas para aplicar la correspondencia cuando existe herencia de objetos",
      "B. Las bases de datos relacionales tienen un modelo de datos para representar la herencia.",
      "C. La correspondencia de herencia solo se puede aplicar si se elimina la jerarquía.",
      "D. Ninguna de las respuestas anteriores es correcta"
    ],
    "respuesta_correcta": "D. Ninguna de las respuestas anteriores es correcta",
    "explicacion": "Hibernate sí permite mapear jerarquías mediante estrategias como una tabla por jerarquía, una tabla por subclase o una tabla por clase concreta. El modelo relacional no incorpora la herencia de objetos como concepto propio, pero el ORM puede representarla con distintas estructuras de tablas sin eliminar la jerarquía del modelo Java."
  },
  {
    "id": 78,
    "pregunta": "Si queremos configurar Hibernate, tenemos que modificar el fichero:",
    "opciones": [
      "A. Los ficheros .hbm.xml",
      "B. Hibernate.cfg.xml",
      "C. Hibernate.reveng.xml",
      "D. HibernateUtils"
    ],
    "respuesta_correcta": "B. Hibernate.cfg.xml",
    "explicacion": "El archivo hibernate.cfg.xml centraliza la configuración clásica de Hibernate, como la conexión, el dialecto SQL, propiedades de la SessionFactory y referencias a los mapeos. Los archivos .hbm.xml describen la correspondencia de entidades concretas, mientras que reveng.xml se utiliza en procesos de ingeniería inversa."
  },
  {
    "id": 79,
    "pregunta": "Si queremos consultar la correspondencia o mapeo que hay entre una clase y una tabla de la base de datos consultaremos:",
    "opciones": [
      "A. Los ficheros .hbm.xml",
      "B. Hibernate.cfg.xml",
      "C. Hibernate.reveng.xml",
      "D. HibernateUtils"
    ],
    "respuesta_correcta": "A. Los ficheros .hbm.xml",
    "explicacion": "En la configuración XML clásica, un archivo .hbm.xml declara cómo se relacionan una clase, sus propiedades y asociaciones con tablas y columnas de la base de datos. El archivo hibernate.cfg.xml reúne la configuración global y puede indicar qué documentos de mapeo deben cargarse."
  },
  {
    "id": 80,
    "pregunta": "Si queremos hacer una consulta con el lenguaje HQL usaremos:",
    "opciones": [
      "A. La interfaz Query con el método .createQuery",
      "B. La interfaz Query con el método .createNativeQuery",
      "C. La interfaz SubQuery con el método .createQuery",
      "D. La interfaz SubQuery con el método .createNativeQuery"
    ],
    "respuesta_correcta": "A. La interfaz Query con el método .createQuery",
    "explicacion": "HQL expresa consultas utilizando entidades y atributos del modelo, y se prepara mediante createQuery(). createNativeQuery() se reserva para SQL nativo. La consulta resultante se representa mediante Query y puede ejecutarse para obtener una lista, un único resultado o realizar una operación de modificación."
  },
  {
    "id": 81,
    "pregunta": "¿Qué tipo de base de datos permite trabajar con objetos?",
    "opciones": [
      "A. Base de datos de objetos",
      "B. Base de datos relacionales",
      "C. Base de datos objeto-relacional",
      "D. La opción A y C son correctas."
    ],
    "respuesta_correcta": "D. La opción A y C son correctas.",
    "explicacion": "Una base de datos de objetos almacena directamente objetos con identidad, estado y relaciones. Una base de datos objeto-relacional amplía el modelo relacional con tipos y estructuras de objetos. Ambos modelos permiten trabajar con objetos, aunque los representan de forma diferente."
  },
  {
    "id": 82,
    "pregunta": "Indica la afirmación correcta respecto a las bases de datos de objetos",
    "opciones": [
      "A. No existe ninguna comunidad que realice los estándares.",
      "B. Es una base de datos relacional que permite trabajar con objetos.",
      "C. Permite guardar objetos directamente en la base de datos.",
      "D. Usa el lenguaje SQL"
    ],
    "respuesta_correcta": "C. Permite guardar objetos directamente en la base de datos.",
    "explicacion": "Una base de datos orientada a objetos persiste los objetos del programa manteniendo propiedades como su identidad, clase, atributos y relaciones. Así reduce la transformación necesaria entre el modelo de objetos de la aplicación y el almacenamiento."
  },
  {
    "id": 83,
    "pregunta": "OQL:",
    "opciones": [
      "A. Es un lenguaje de consulta similar a SQL",
      "B. Su estructura básica es SELECT .... FROM .... WHERE",
      "C. No se puede hacer sentencias INSERT, UPDATE o DELETE.",
      "D. Todas las anteriores son ciertas."
    ],
    "respuesta_correcta": "D. Todas las anteriores son ciertas.",
    "explicacion": "OQL es un lenguaje declarativo de consulta para bases de datos de objetos y utiliza una forma SELECT-FROM-WHERE semejante a SQL. Su función principal es consultar objetos; la modificación se realiza mediante las operaciones del lenguaje de programación o de la API de objetos."
  },
  {
    "id": 84,
    "pregunta": "Para anidar una tabla en una columna:",
    "opciones": [
      "A. Indicaremos el nombre de la columna seguido del nombre de la tabla.",
      "B. Crearemos un tipo usando la sentencia AS TABLE OF REF y objeto de la tabla.",
      "C. Se tendrá que crear una vista (VIEW) como tabla de anidamiento",
      "D. Ninguna de las anteriores."
    ],
    "respuesta_correcta": "B. Crearemos un tipo usando la sentencia AS TABLE OF REF y objeto de la tabla.",
    "explicacion": "Una tabla anidada necesita un tipo de colección que describa los elementos que contendrá. Cuando los elementos son referencias a objetos, puede declararse una colección AS TABLE OF REF del tipo de objeto y utilizarla después como tipo de una columna."
  },
  {
    "id": 85,
    "pregunta": "Para obtener las referencias de los objetos, los OID, tendremos que usar:",
    "opciones": [
      "A. La función REF(tabla)",
      "B. La función REFERENCE(tabla)",
      "C. La función OID(tabla)",
      "D. La función DEREF(tabla)"
    ],
    "respuesta_correcta": "A. La función REF(tabla)",
    "explicacion": "En Oracle, REF obtiene una referencia a la fila de una tabla de objetos. Por ejemplo, REF(c) identifica el objeto de cliente señalado por el alias c. Puedes guardar esa referencia sin copiar los datos del cliente. DEREF sigue la referencia y devuelve el objeto."
  },
  {
    "id": 86,
    "pregunta": "Para obtener un conjunto set de objetos en una consulta se usará:",
    "opciones": [
      "A. SELECT DISTINCT",
      "B. SELECT",
      "C. SELECT * FROM punto de entrada ORDER BY campo",
      "D. Ninguna de las anteriores."
    ],
    "respuesta_correcta": "A. SELECT DISTINCT",
    "explicacion": "SELECT DISTINCT elimina filas repetidas del resultado según las columnas seleccionadas. Por ejemplo, SELECT DISTINCT ciudad FROM clientes muestra cada ciudad una sola vez. Si también seleccionas país, se mantienen las combinaciones distintas de ciudad y país."
  },
  {
    "id": 87,
    "pregunta": "¿Qué versión de SQL permite definir estructuras de objetos?",
    "opciones": [
      "A. SQL:99 o SQL3",
      "B. SQL:92 o SQL2",
      "C. SQL:66",
      "D. SQL1"
    ],
    "respuesta_correcta": "A. SQL:99 o SQL3",
    "explicacion": "SQL:1999, también conocido durante su desarrollo como SQL3, incorporó características objeto-relacionales como tipos definidos por el usuario, métodos, referencias y colecciones. Estas extensiones permiten representar estructuras más cercanas al modelo de objetos."
  },
  {
    "id": 88,
    "pregunta": "¿Qué base de datos es del tipo objeto-relacional?",
    "opciones": [
      "A. Microsoft Access",
      "B. MySQL",
      "C. SQLite",
      "D. Oracle"
    ],
    "respuesta_correcta": "D. Oracle",
    "explicacion": "Oracle Database combina el modelo relacional con características de objetos, como tipos de objeto, referencias, herencia y colecciones. Por eso se clasifica como un sistema objeto-relacional además de admitir el uso tradicional de tablas relacionales."
  },
  {
    "id": 89,
    "pregunta": "¿Qué es ODL?",
    "opciones": [
      "A. Lenguaje de consulta",
      "B. Lenguaje de definición de objetos",
      "C. Lenguaje de manipulación de datos",
      "D. Lenguaje de programación"
    ],
    "respuesta_correcta": "B. Lenguaje de definición de objetos",
    "explicacion": "ODL significa Object Definition Language. Define clases, atributos y relaciones en una base de datos de objetos. Por ejemplo, puede describir una clase Pedido con fecha y una relación con Cliente. OQL se utiliza después para consultar los objetos almacenados."
  },
  {
    "id": 90,
    "pregunta": "Una tabla del lenguaje de definición de datos relacional (DDL) equivale a:",
    "opciones": [
      "A. Un objeto en ODL.",
      "B. Una clase en ODL",
      "C. Una instancia de un objeto en ODL",
      "D. No tiene equivalencia en ODL"
    ],
    "respuesta_correcta": "B. Una clase en ODL",
    "explicacion": "La tabla de un modelo relacional y la clase de ODL describen estructuras de sus respectivos modelos. Por ejemplo, la definición de una tabla Cliente establece las columnas de cada fila. Una clase Cliente declara los atributos de sus objetos y también puede describir operaciones."
  },
  {
    "id": 91,
    "pregunta": "¿Qué es el DOM?",
    "opciones": [
      "A. Es un dominio de XML.",
      "B. Es la representación de un documento XML en forma arbórea.",
      "C. Es un API para validar documentos XML.",
      "D. Es una etiqueta de XML."
    ],
    "respuesta_correcta": "B. Es la representación de un documento XML en forma arbórea.",
    "explicacion": "DOM convierte un documento XML en un árbol navegable. En <libro><titulo>Álgebra</titulo></libro>, libro es el elemento padre de titulo. La aplicación puede localizar el nodo titulo, leer su contenido o modificarlo sin tener que buscar la etiqueta como texto."
  },
  {
    "id": 92,
    "pregunta": "¿Cómo se puede validar un documento XML?",
    "opciones": [
      "A. Usando una herramienta de corrección",
      "B. DTX",
      "C. Por esquemas XML",
      "D. No se puede validar un documento."
    ],
    "respuesta_correcta": "C. Por esquemas XML",
    "explicacion": "Un esquema XML define qué elementos se permiten y qué reglas deben cumplir. Por ejemplo, puede exigir un precio decimal dentro de producto. Un documento con las etiquetas bien cerradas pero con «gratis» en ese campo está bien formado y puede ser inválido respecto al esquema."
  },
  {
    "id": 93,
    "pregunta": "El XPath \"/Departamento/Empleados\":",
    "opciones": [
      "A. Selecciona los nodos padres “Empleados” del nodo padre “Departamento”.",
      "B. Selecciona los nodos hijos “Empleados” del nodo padre “Departamento”.",
      "C. Selecciona los departamentos.",
      "D. Selecciona el nodo raíz."
    ],
    "respuesta_correcta": "B. Selecciona los nodos hijos “Empleados” del nodo padre “Departamento”.",
    "explicacion": "La primera barra hace que XPath empiece en la raíz del documento. /Departamento/Empleados selecciona los elementos Empleados que sean hijos directos del elemento raíz Departamento. Si Empleados está dentro de un nivel intermedio, esa ruta no lo selecciona."
  },
  {
    "id": 94,
    "pregunta": "La estructura de XML está formada por:",
    "opciones": [
      "A. Nodos representando un sistema jerárquico.",
      "B. Por instrucciones.",
      "C. Datos.",
      "D. Ninguna de las respuestas anteriores es correcta."
    ],
    "respuesta_correcta": "A. Nodos representando un sistema jerárquico.",
    "explicacion": "Los elementos de un XML forman una jerarquía. En <pedido><cliente>Ana</cliente></pedido>, pedido es el elemento raíz y cliente es su hijo. «Ana» es el contenido de cliente. Los atributos aportan información al elemento al que están asociados."
  },
  {
    "id": 95,
    "pregunta": "¿Qué hace el método getChildNodes()?",
    "opciones": [
      "A. Obtiene una lista de nodos hijos.",
      "B. Obtiene una lista de nodos padre.",
      "C. Obtiene el valor de un nodo.",
      "D. Obtiene los atributos de los nodos hijos."
    ],
    "respuesta_correcta": "A. Obtiene una lista de nodos hijos.",
    "explicacion": "getChildNodes() devuelve una lista de los hijos directos de un nodo DOM. Por ejemplo, sobre <lista><item>A</item></lista> devuelve el elemento item. La lista también puede incluir nodos de texto si el documento conserva saltos o espacios entre las etiquetas."
  },
  {
    "id": 96,
    "pregunta": "Si queremos tener una parte de representación de un documento XML en forma arbórea usaremos:",
    "opciones": [
      "A. DOM",
      "B. SAX",
      "C. XPath",
      "D. JAXB"
    ],
    "respuesta_correcta": "A. DOM",
    "explicacion": "DOM construye un árbol en memoria para que puedas ir de un nodo a otro y modificarlo. SAX avisa mediante eventos al leer el documento de principio a fin. Si quieres recorrer y editar varios apartados de un XML pequeño, tener el árbol disponible facilita el trabajo."
  },
  {
    "id": 97,
    "pregunta": "¿Qué es XML?",
    "opciones": [
      "A. Un lenguaje de programación orientado a objetos.",
      "B. Es un proceso de lectura.",
      "C. Un lenguaje de marcas.",
      "D. Ninguna de las respuestas anteriores es correcta."
    ],
    "respuesta_correcta": "C. Un lenguaje de marcas.",
    "explicacion": "XML es un lenguaje de marcas extensible para estructurar información. Por ejemplo, <pedido id=\"7\"><total>12</total></pedido> describe un pedido y su total mediante etiquetas y atributos. Esos datos pueden intercambiarse entre sistemas que entiendan la estructura."
  },
  {
    "id": 98,
    "pregunta": "¿Qué es XPath?",
    "opciones": [
      "A. Un lenguaje de consulta y navegación para XML",
      "B. Es un parser para obtener la estructura de un documento XML",
      "C. Es una ruta relativa donde se encuentran los documentos XML",
      "D. Ninguna de las respuestas anteriores es correcta."
    ],
    "respuesta_correcta": "A. Un lenguaje de consulta y navegación para XML",
    "explicacion": "XPath selecciona partes de un documento estructurado como árbol. Por ejemplo, /catalogo/libro[@id='2'] busca el libro con id 2 que cuelga del catálogo. La ruta indica por dónde navegar y el filtro entre corchetes limita los nodos devueltos."
  },
  {
    "id": 99,
    "pregunta": "¿Qué hace un compilador de binding JAXB?",
    "opciones": [
      "A. Genera código ejecutable de un documento XML.",
      "B. Traduce un XML a HTML.",
      "C. Valida un documento XML.",
      "D. Generar clases a partir de un schema XML"
    ],
    "respuesta_correcta": "D. Generar clases a partir de un schema XML",
    "explicacion": "El compilador de JAXB puede partir de un esquema XSD y generar clases Java con la estructura correspondiente. Por ejemplo, un tipo Pedido del esquema puede convertirse en una clase Pedido. Después JAXB permite leer un XML como objetos y generar XML a partir de ellos."
  },
  {
    "id": 100,
    "pregunta": "¿Qué podemos hacer con XSL?",
    "opciones": [
      "A. Validar un documento XML",
      "B. Consultar y modificar un documento XML",
      "C. Es una plantilla para crear documento XML, HTML, CSV, ...",
      "D. Generar clases en java a partir de un documento XML."
    ],
    "respuesta_correcta": "C. Es una plantilla para crear documento XML, HTML, CSV, ...",
    "explicacion": "Una hoja XSLT define reglas para producir una salida a partir de XML. Por ejemplo, puede recorrer los elementos libro y crear una tabla HTML con sus títulos. También puede emitir otro documento XML o texto con los campos separados por comas para generar CSV."
  },
  {
    "id": 101,
    "pregunta": "¿Cómo se puede dar persistencia de datos con XML?",
    "opciones": [
      "A. Mediante sistemas de ficheros.",
      "B. Base de datos con soporte XML.",
      "C. Bases de datos nativas de XML.",
      "D. Todas las respuestas anteriores son correctas."
    ],
    "respuesta_correcta": "D. Todas las respuestas anteriores son correctas.",
    "explicacion": "Los datos XML pueden conservarse como documentos en un sistema de ficheros, dentro de una base de datos que incluya soporte para XML o en una base de datos nativa diseñada para almacenar y consultar directamente su estructura jerárquica. Por eso las tres alternativas describen formas válidas de persistencia."
  },
  {
    "id": 102,
    "pregunta": "El lenguaje XML solo se emplea como:",
    "opciones": [
      "A. Lenguaje de etiquetas para representar datos.",
      "B. Base de datos.",
      "C. Las respuestas A y B son correctas.",
      "D. Ninguna de las respuestas anteriores es correcta."
    ],
    "respuesta_correcta": "C. Las respuestas A y B son correctas.",
    "explicacion": "XML es un lenguaje de marcas para representar datos estructurados y sus documentos también pueden emplearse como soporte persistente de información. Existen bases de datos nativas XML y gestores con funciones para almacenar y consultar XML. Por tanto, las afirmaciones A y B describen usos compatibles y se seleccionan conjuntamente."
  },
  {
    "id": 103,
    "pregunta": "En una transacción, ¿cómo podemos revocar los cambios realizados?",
    "opciones": [
      "A. commit()",
      "B. rollback()",
      "C. delete()",
      "D. back()"
    ],
    "respuesta_correcta": "B. rollback()",
    "explicacion": "rollback() deshace los cambios no confirmados de la transacción actual. Por ejemplo, si una compra actualiza el stock pero falla al registrar el pedido, el programa puede deshacer ambos cambios mientras sigan en la misma transacción. commit() confirma el conjunto."
  },
  {
    "id": 104,
    "pregunta": "En XQuery, ¿qué palabra reservada se utiliza para definir una variable?",
    "opciones": [
      "A. Variable",
      "B. define",
      "C. let",
      "D. set"
    ],
    "respuesta_correcta": "C. let",
    "explicacion": "let vincula una variable al resultado completo de una expresión. Por ejemplo, let $libros := /catalogo/libro permite usar $libros para referirse al conjunto de libros seleccionado. for crea una vinculación por elemento, por lo que cumple una función distinta."
  },
  {
    "id": 105,
    "pregunta": "FOR en el lenguaje XQuery:",
    "opciones": [
      "A. Vincula variables de forma iterativa",
      "B. Ordena los resultados",
      "C. Indican una condición de filtrado",
      "D. Evalúa una expresión y devuelve los resultados"
    ],
    "respuesta_correcta": "A. Vincula variables de forma iterativa",
    "explicacion": "En XQuery, for vincula la variable una vez por cada elemento de la secuencia. Por ejemplo, for $l in /catalogo/libro return $l/titulo obtiene el título de cada libro. where puede filtrar esas vinculaciones y order by puede ordenarlas."
  },
  {
    "id": 106,
    "pregunta": "¿Qué API permite trabajar con bases de datos nativas de XML?",
    "opciones": [
      "A. XQJ",
      "B. XML:DB",
      "C. Las respuestas A y B son correctas.",
      "D. Ninguna de las respuestas anteriores es correcta."
    ],
    "respuesta_correcta": "C. Las respuestas A y B son correctas.",
    "explicacion": "XQJ permite a un programa Java ejecutar consultas XQuery y leer sus resultados. XML:DB ofrece operaciones sobre colecciones y documentos XML. Por ejemplo, una aplicación puede usar una API para consultar todos los títulos y la otra para organizar los documentos en colecciones."
  },
  {
    "id": 107,
    "pregunta": "¿Qué característica no tienen las bases de datos nativas de XML?",
    "opciones": [
      "A. Validación.",
      "B. Indexación.",
      "C. Soporte de APIs.",
      "D. Uso de SQL."
    ],
    "respuesta_correcta": "D. Uso de SQL.",
    "explicacion": "Una base de datos nativa de XML puede validar documentos, crear índices y ofrecer APIs de acceso. Su consulta se basa habitualmente en tecnologías propias del ecosistema XML, como XPath y XQuery, en lugar de utilizar SQL como lenguaje principal."
  },
  {
    "id": 108,
    "pregunta": "¿Qué hace Update insert?",
    "opciones": [
      "A. Sustituye el valor del elemento",
      "B. Consulta los datos",
      "C. Borra un elemento",
      "D. Inserta los datos de un nuevo elemento"
    ],
    "respuesta_correcta": "D. Inserta los datos de un nuevo elemento",
    "explicacion": "La operación insert de XQuery Update añade nodos en una posición especificada. Por ejemplo, puede añadir un contacto nuevo dentro de una agenda conservando los contactos existentes. Para sustituir un nodo por otro se utiliza una operación de reemplazo."
  },
  {
    "id": 109,
    "pregunta": "¿Qué lenguaje se emplea para consultas en XML?",
    "opciones": [
      "A. SQL",
      "B. HQL",
      "C. XQuery",
      "D. HTML"
    ],
    "respuesta_correcta": "C. XQuery",
    "explicacion": "XQuery consulta datos XML y permite construir un resultado nuevo. Por ejemplo, puede seleccionar libros de un autor y devolver sus títulos como una lista ordenada de elementos. XPath se usa dentro de XQuery para localizar los nodos que se necesitan."
  },
  {
    "id": 110,
    "pregunta": "Un ejemplo de base de datos nativa de XML es:",
    "opciones": [
      "A. eXist.",
      "B. SQL Server.",
      "C. MariaDB",
      "D. Oracle"
    ],
    "respuesta_correcta": "A. eXist.",
    "explicacion": "eXist-db guarda documentos XML directamente dentro de colecciones. Por ejemplo, una colección de catálogos se puede consultar con XQuery para encontrar productos por categoría. El documento XML mantiene su estructura y el motor puede indexarla para acelerar las búsquedas."
  },
  {
    "id": 111,
    "pregunta": "¿Qué característica no es correcta para los EJB?",
    "opciones": [
      "A. Control de concurrencia.",
      "B. Es igual que un JavaBean.",
      "C. Uso de la API JPA para la persistencia de objetos.",
      "D. Sistemas de mensajes con JMS."
    ],
    "respuesta_correcta": "B. Es igual que un JavaBean.",
    "explicacion": "Un EJB es un componente empresarial gestionado por un contenedor, que puede proporcionar servicios como transacciones, concurrencia, persistencia mediante JPA e integración con mensajería. Un JavaBean es una clase Java reutilizable basada en convenciones de propiedades, por lo que ambos conceptos no son equivalentes."
  },
  {
    "id": 112,
    "pregunta": "¿Qué características debe cumplir un JavaBean?",
    "opciones": [
      "A. Implementar la interfaz Serializable.",
      "B. Tener un constructor vacío.",
      "C. Las propiedades son de ámbito privado.",
      "D. Todas las opciones son correctas."
    ],
    "respuesta_correcta": "D. Todas las opciones son correctas.",
    "explicacion": "Un JavaBean convencional mantiene sus propiedades como estado privado, las expone mediante métodos de acceso y dispone de un constructor sin argumentos para que las herramientas puedan instanciarlo. Implementar Serializable permite guardar y recuperar su estado, de modo que las tres características forman el patrón esperado."
  },
  {
    "id": 113,
    "pregunta": "¿Qué es un componente?",
    "opciones": [
      "A. Es un elemento gráfico, como un botón.",
      "B. Es un módulo o parte de una aplicación que hace una función global.",
      "C. Es un módulo o parte que realiza una función concreta.",
      "D. Es un módulo o parte que realiza una función concreta y ofrece una interfaz para acceder."
    ],
    "respuesta_correcta": "D. Es un módulo o parte que realiza una función concreta y ofrece una interfaz para acceder.",
    "explicacion": "Un componente encapsula una responsabilidad concreta y define una interfaz mediante la que otros elementos pueden utilizar sus servicios. Esa separación permite sustituir, reutilizar o mantener el componente sin que sus consumidores necesiten conocer todos los detalles internos."
  },
  {
    "id": 114,
    "pregunta": "¿Qué tipos de EJB hay?",
    "opciones": [
      "A. Entidad, Sesión y Dirigidos por mensajes.",
      "B. Entidad, Sesión y Relación.",
      "C. Entidad, Relación y Dirigidos por mensajes.",
      "D. Sesión, Relación y Dirigidos por mensajes."
    ],
    "respuesta_correcta": "A. Entidad, Sesión y Dirigidos por mensajes.",
    "explicacion": "La clasificación tradicional de EJB distingue beans de sesión, beans dirigidos por mensajes y beans de entidad. En las versiones actuales, los beans de sesión y los dirigidos por mensajes forman el núcleo, mientras que los beans de entidad antiguos son opcionales y la persistencia se modela normalmente con entidades JPA."
  },
  {
    "id": 115,
    "pregunta": "¿En qué fichero se encuentra el descriptor de despliegue?",
    "opciones": [
      "A. MANIFEST.MF",
      "B. web.xml",
      "C. config.xml",
      "D. descriptor.xml"
    ],
    "respuesta_correcta": "B. web.xml",
    "explicacion": "web.xml es el descriptor de despliegue tradicional de una aplicación web Java. Se ubica dentro de WEB-INF y permite declarar y configurar elementos como servlets, filtros, listeners, parámetros y reglas de seguridad, aunque muchas configuraciones modernas también pueden expresarse mediante anotaciones."
  },
  {
    "id": 116,
    "pregunta": "Indica qué sintaxis de JSP no es correcta:",
    "opciones": [
      "A. <% String variable = null; %>",
      "B. <%@ page import=\"java.util.Date\" %>",
      "C. <%$ variable = 10 * 10; %>",
      "D. <%= request.getParameter(\"nombre\") %>"
    ],
    "respuesta_correcta": "C. <%$ variable = 10 * 10; %>",
    "explicacion": "En JSP, un scriptlet se delimita con <% y %>, una directiva comienza con <%@ y una expresión que escribe su resultado usa <%=. La construcción <%$ ... %> no corresponde a ninguno de esos elementos válidos, por lo que esa asignación tiene una sintaxis incorrecta."
  },
  {
    "id": 117,
    "pregunta": "Los JSP son ficheros de Java que pueden...",
    "opciones": [
      "A. Tener etiquetas",
      "B. Directivas",
      "C. Código del lenguaje Java",
      "D. Todas las opciones son correctas."
    ],
    "respuesta_correcta": "D. Todas las opciones son correctas.",
    "explicacion": "Una página JSP puede combinar datos de plantilla y etiquetas con directivas que orientan al contenedor y elementos de scripting basados en Java. Aunque hoy se prefieren etiquetas y lenguaje de expresiones para separar la presentación de la lógica, las tres formas están contempladas por la tecnología JSP."
  },
  {
    "id": 118,
    "pregunta": "Los JavaBeans:",
    "opciones": [
      "A. Son un modelo de componentes para la versión Java SE.",
      "B. Son un modelo de componentes para la versión Java EE.",
      "C. Son clases que encapsulan un objeto concreto del modelo de datos.",
      "D. Las opciones A y C son correctas."
    ],
    "respuesta_correcta": "D. Las opciones A y C son correctas.",
    "explicacion": "JavaBeans es un modelo de componentes de Java SE basado en clases reutilizables que exponen propiedades mediante convenciones. Un bean puede encapsular un objeto del modelo de datos; no debe confundirse con Enterprise Beans, que pertenece a la plataforma empresarial y se ejecuta bajo los servicios de un contenedor."
  },
  {
    "id": 119,
    "pregunta": "Podemos decir de los servlets que:",
    "opciones": [
      "A. Son programas contenidos en un módulo para ejecutarlos en el lado del servidor web.",
      "B. Son programas contenidos en un módulo para ejecutarlo en el lado del cliente.",
      "C. Son programas contenidos en un módulo que pueden ser invocados usando el protocolo FTP.",
      "D. Todas las opciones son correctas."
    ],
    "respuesta_correcta": "A. Son programas contenidos en un módulo para ejecutarlos en el lado del servidor web.",
    "explicacion": "Un servlet es un componente Java que se ejecuta dentro de un contenedor en el servidor. Recibe peticiones, aplica la lógica correspondiente y genera respuestas, normalmente a través de HTTP; no se ejecuta en el cliente ni se define como un programa invocado mediante FTP."
  },
  {
    "id": 120,
    "pregunta": "¿Qué especifica el modelo de diseño MVC?",
    "opciones": [
      "A. El Mapa, la Vista y el Controlador.",
      "B. El Mapa, la Vista y la Capa.",
      "C. El Modelo, la Vista y la Capa.",
      "D. El Modelo, la Vista y el Controlador."
    ],
    "respuesta_correcta": "D. El Modelo, la Vista y el Controlador.",
    "explicacion": "MVC separa la aplicación en tres responsabilidades: el modelo representa los datos y el estado, la vista presenta la información y el controlador recibe la entrada y coordina la actualización del modelo y la respuesta. Esta separación facilita el mantenimiento y las pruebas."
  }
];
