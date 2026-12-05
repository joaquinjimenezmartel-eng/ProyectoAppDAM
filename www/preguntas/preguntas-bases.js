const preguntasBases = [
       {  id: 1,
  pregunta: "¿Cómo podemos representar y definir los datos sin tener en cuenta las necesidades tecnológicas?",
  opciones: [
    "Con un diagrama entidad/relación",
    "Con un diccionario de datos",
    "Con pseudocódigo",
    "Con un diagrama de cardinalidad"
  ],
  correcta: 0,
  explicacion: "El diagrama entidad-relación modela los datos de un problema antes de elegir tecnología. Por ejemplo, identifica las entidades Cliente y Pedido y expresa que un cliente puede realizar varios pedidos. El motor y el diseño de tablas se deciden después."},

{ id: 2,
  pregunta: "¿En qué bloque se incluyen las sentencias y estructuras de la lógica del procedimiento?",
  opciones: [
    "En el bloque DECLARE",
    "En el bloque BEGIN",
    "En el bloque EXCEPTION",
    "Después de END"
  ],
  correcta: 1,
  explicacion: "En la estructura de un bloque anónimo o subprograma en PL/SQL, la sección ejecutable, que contiene la lógica de negocio, sentencias DML y estructuras de control, se delimita obligatoriamente a partir de la palabra clave BEGIN y finaliza con END o EXCEPTION."},

{ id: 3,
  pregunta: "¿Para qué sirven los índices?",
  opciones: [
    "Para saber el número de entidades que hay",
    "Permiten agilizar el acceso a un campo organizando su información",
    "Representa un índice de objetos de los metadatos",
    "Define la clave primaria de una entidad"
  ],
  correcta: 1,
  explicacion: "Un índice es una estructura auxiliar que organiza los valores de una o varias columnas para localizar filas con menos lecturas. Se parece al índice de un libro: permite ir al dato sin recorrer toda la tabla. Acelera muchas consultas, aunque ocupa espacio y añade trabajo a las inserciones y actualizaciones."},

{ id: 4,
  pregunta: "¿PL/SQL es compatible con todos los SGBD?",
  opciones: [
    "Sí, hay un estándar de aplicación",
    "Sí, contiene estructuras que entienden todos los SGBD",
    "Sí",
    "No, PL/SQL sirve para Oracle y PL/pgSQL para PostgreSQL"
  ],
  correcta: 3,
  explicacion: "PL/SQL es el lenguaje procedimental de Oracle y PL/pgSQL es uno de los que ofrece PostgreSQL. Ambos permiten combinar SQL con variables, condiciones y bucles. Un bloque escrito para Oracle puede necesitar cambios antes de funcionar en PostgreSQL."},

{ id: 5,
  pregunta: "¿Qué condición tiene que cumplir la Segunda Forma Normal (2FN)?",
  opciones: [
    "Debe estar en la primera forma normal",
    "Puede tener valores atómicos",
    "Sus campos no dependen de la clave primaria",
    "Debe estar en la tercera forma normal"
  ],
  correcta: 0,
  explicacion: "El proceso de normalización relacional es secuencial e iterativo. Por definición matemática, para que una relación se encuentre en Segunda Forma Normal (2FN), el prerrequisito estricto es satisfacer las reglas de la Primera Forma Normal (1FN) y no poseer dependencias parciales de la clave."},

{ id: 6,
  pregunta: "¿Qué es un sistema gestor de base de datos (SGBD)?",
  opciones: [
    "Un tipo de base de datos",
    "Un software con herramientas de administración y gestión de base de datos",
    "Un software para programar una base de datos",
    "Un software de diseño de base de datos"
  ],
  correcta: 1,
  explicacion: "Un SGBD es el software que permite crear, consultar, modificar, proteger y recuperar bases de datos. Actúa entre las aplicaciones y los datos almacenados y aporta herramientas para usuarios, permisos, integridad, concurrencia y copias de seguridad. MySQL y PostgreSQL son ejemplos de SGBD."},

{ id: 7,
  pregunta: "¿Qué instrucción necesitamos para ver la estructura de una tabla?",
  opciones: [
    "DESC",
    "ESTRUCT",
    "SHOW TABLES",
    "SHOW DATABASES"
  ],
  correcta: 0,
  explicacion: "DESC o DESCRIBE permite inspeccionar la definición de una tabla en herramientas como SQL*Plus o en MySQL. Muestra datos como nombres de columnas, tipos y si aceptan nulos. Para ver las filas almacenadas se usa SELECT. El comando de inspección depende del gestor o cliente."},

{ id: 8,
  pregunta: "¿Qué instrucción nos permite modificar una tabla?",
  opciones: [
    "INSERT",
    "UPDATE",
    "DROP TABLE",
    "ALTER TABLE"
  ],
  correcta: 3,
  explicacion: "ALTER TABLE modifica la estructura de una tabla existente. Por ejemplo, ALTER TABLE clientes ADD COLUMN telefono VARCHAR(20) añade una columna. Algunas operaciones sí repercuten en los datos: al eliminar una columna, se pierden los valores almacenados en ella."},

{id: 9,
  pregunta: "Bucle preparado con un número de repeticiones predeterminadas.",
  opciones: [
    "Bucle LOOP",
    "Bucle WHILE",
    "Bucle FOR",
    "Bucle ELSE"
  ],
  correcta: 2,
  explicacion: "Un FOR suele elegirse cuando el recorrido está delimitado de antemano. Por ejemplo, FOR i IN 1..5 recorre los números del 1 al 5 en PL/SQL. Un bucle sobre un cursor también usa FOR, aunque la cantidad de filas puede conocerse solo al ejecutar la consulta."},

{ id: 10,
  pregunta: "CREATE DATABASE nombre_bd; permite crear una base de datos empleando el lenguaje:",
  opciones: [
    "DDL",
    "DML",
    "DCL",
    "Todas las anteriores son incorrectas"
  ],
  correcta: 0,
  explicacion: "DDL es el lenguaje de definición de datos dentro de SQL. CREATE DATABASE crea el contenedor que alojará objetos como tablas y vistas. INSERT y UPDATE pertenecen a DML, porque trabajan con los datos que ya están dentro de esas estructuras."},

{ id: 11,
  pregunta: "Cuando hablamos de integridad referencial…",
  opciones: [
    "No podemos borrar un registro que está relacionado con otro mediante su clave foránea",
    "Cualquier cambio en un registro relacionado se transmite en cascada",
    "Establecer valores nulos en claves foráneas",
    "Todas son correctas"
  ],
  correcta: 3,
  explicacion: "La integridad referencial garantiza la coherencia semántica entre tuplas usando Foreign Keys. Dependiendo de la política (RESTRICT, CASCADE o SET NULL), el SGBD impedirá el borrado, lo propagará o anulará la referencia, siendo todas acciones válidas."},

{ id: 12,
  pregunta: "Cuando se almacena una dirección o puntero en vez del valor de la información, estamos hablando de:",
  opciones: [
    "Datos físicos",
    "Referencias",
    "Herencia",
    "Datos extrapolados"
  ],
  correcta: 1,
  explicacion: "Una referencia identifica un objeto almacenado sin copiar todos sus datos. Por ejemplo, un objeto Pedido puede guardar una referencia al objeto Cliente. En una base de datos se usa un identificador lógico administrado por el gestor, no una dirección de memoria que el programa pueda reutilizar como puntero."},

{ id: 13,
  pregunta: "Cuando tenemos una transferencia de datos entre distintos SGBD…",
  opciones: [
    "No hay que preocuparse, todos los SGBD tienen las mismas características",
    "Un tipo de datos se usa igual independientemente del SGBD",
    "Solo se puede hacer entre el mismo tipo de base de datos",
    "Es una tarea importante, cada SGBD tiene diferentes características y hay que adaptarlas según el cambio"
  ],
  correcta: 3,
  explicacion: "Al migrar entre gestores hay que adaptar tipos, consultas y otras funciones que difieran. Por ejemplo, un campo NUMBER de Oracle puede requerir un NUMERIC de PostgreSQL con precisión y escala equivalentes. Comparar valores y restricciones después de la carga ayuda a detectar pérdidas."},

{ id: 14,
  pregunta: "El lenguaje más empleado en bases de datos es:",
  opciones: [
    "SUL",
    "SDL",
    "SFL",
    "SQL"
  ],
  correcta: 3,
  explicacion: "SQL es el lenguaje más utilizado para trabajar con bases de datos relacionales. Permite definir estructuras, consultar y modificar datos y administrar permisos. Es declarativo: se expresa qué resultado se necesita, por ejemplo con `SELECT`, y el gestor decide cómo ejecutar la consulta."},

{ id: 15,
  pregunta: "Es el lenguaje que usaremos para administrar la seguridad de los datos mediante permisos y usuarios.",
  opciones: [
    "DDL",
    "DML",
    "DCL",
    "Todas las anteriores son incorrectas"
  ],
  correcta: 2,
  explicacion: "DCL es la parte de SQL dedicada a controlar el acceso. GRANT concede permisos y REVOKE los retira. Por ejemplo, se puede permitir a un rol consultar una tabla sin darle permiso para modificar sus filas."},

{ id: 16,
  pregunta: "Es un tipo de copia de seguridad.",
  opciones: [
    "Incompletas",
    "Incrementales",
    "Decrementales",
    "Existenciales"
  ],
  correcta: 1,
  explicacion: "Una copia incremental guarda únicamente los datos modificados desde la última copia, ya sea completa o incremental. Reduce el tiempo y el espacio de cada copia, pero para restaurar suele necesitarse la copia completa inicial y la cadena de incrementales posteriores en el orden correcto."},

{ id: 17,
  pregunta: "Es un tipo de modelo de base de datos",
  opciones: [
    "Modelo relacional",
    "Modelo en red",
    "Modelo orientado a objetos",
    "Todas son correctas"
  ],
  correcta: 3,
  explicacion: "A lo largo de la historia de los SGBD, han existido diversos paradigmas arquitectónicos para la persistencia. El modelo en red (arquitectura CODASYL), el relacional de Codd y el OODBMS (orientado a objetos) son implementaciones lógicas reconocidas y operativas."},

{ id: 18,
  pregunta: "Es un tipo de organización de los soportes de almacenamiento",
  opciones: [
    "Secuencial",
    "Aleatorio",
    "Multiplexado",
    "Concatenado"
  ],
  correcta: 0,
  explicacion: "La organización física secuencial dispone los registros de datos en posiciones contiguas de memoria o soporte físico. Presenta alta latencia en accesos directos frente a estructuras indexadas, aunque sigue siendo útil en procesos por lotes o almacenamiento en cinta."},

{ id: 19,
  pregunta: "Es un tipo de relación",
  opciones: [
    "Comunicativas",
    "Reflexivas",
    "Concatenarías",
    "Expresivas"
  ],
  correcta: 1,
  explicacion: "En el modelado conceptual DER, una relación reflexiva o recursiva ocurre cuando una entidad asocia instancias de sí misma. A nivel relacional, se resuelve con una Clave Foránea (FK) que apunta a la Clave Primaria (PK) de su propia tabla (ej. un empleado y su supervisor)."},

{ id: 20,
  pregunta: "Es una consecuencia de las bases de datos objeto-relacionales",
  opciones: [
    "Que no tengamos campos atómicos",
    "Que las tablas no sean elementos bidimensionales",
    "Ninguna de las anteriores",
    "Todas son incorrectas"
  ],
  correcta: 0,
  explicacion: "Las BDOR (Objeto-Relacionales) relajan estrictamente la Primera Forma Normal (1FN). Al soportar Tipos Abstractos de Datos (TADs), nested tables y Varrays, permiten que una columna contenga colecciones complejas, perdiendo su propiedad de escalaridad o atomicidad."},

{ id: 21,
  pregunta: "Es una función de agregación o resumen",
  opciones: [
    "RESTA()",
    "MOD()",
    "TOTAL()",
    "COUNT()"
  ],
  correcta: 3,
  explicacion: "COUNT es una función de agregación porque resume varias filas en un número. COUNT(*) cuenta todas las filas resultantes, mientras que COUNT(columna) solo cuenta aquellas con un valor no nulo en esa columna. Si hay cinco filas y dos valores nulos, los resultados son cinco y tres."},

{ id: 22,
  pregunta: "Estructura de control que emplea las sentencias IF y CASE",
  opciones: [
    "Secuencia",
    "Iteración",
    "Segmentación",
    "Selección"
  ],
  correcta: 3,
  explicacion: "IF y CASE son estructuras de selección porque permiten escoger una rama según condiciones o valores. Por ejemplo, un CASE puede clasificar un pedido como «pagado» o «pendiente». Un bucle como FOR repite instrucciones, que es una función distinta."},

{ id: 23,
  pregunta: "Existen dos tipos de clave, la primaria y:",
  opciones: [
    "La secundaria",
    "La exclusiva",
    "La jerarquizada",
    "La candidata"
  ],
  correcta: 3,
  explicacion: "Una clave candidata identifica de forma única cada fila y es mínima: si quitas uno de sus componentes, deja de hacerlo. Por ejemplo, si DNI y correo identifican cada uno por sí solo a un usuario, ambos pueden ser candidatos. Se elige uno como clave primaria y el otro queda como alternativo."},

{ id: 24,
  pregunta: "La clave primaria:",
  opciones: [
    "Puede ser única",
    "Puede estar formada por un único campo o ser compuesta",
    "Se deriva de la clave secundaria",
    "Ninguna de las anteriores"
  ],
  correcta: 1,
  explicacion: "Una clave primaria identifica cada fila. Puede ser un único campo, como id_cliente, o una combinación. En una tabla de matrículas, estudiante_id y curso_id pueden formar una clave compuesta para impedir que el mismo estudiante se matricule dos veces en el mismo curso."},

{ id: 25,
  pregunta: "La POO sirve para:",
  opciones: [
    "Que otros paradigmas se basen en esta",
    "Desarrollar solo software privativo",
    "Fallos de software",
    "Todas son incorrectas"
  ],
  correcta: 0,
  explicacion: "La Programación Orientada a Objetos ha cimentado la arquitectura de software moderna. Su abstracción semántica (herencia, polimorfismo) ha servido como paradigma fundacional subyacente para las BDOR, el modelado UML y los mapeos ORM en la persistencia de datos."},

{ id: 26,
  pregunta: "La sentencia UPDATE nos permite:",
  opciones: [
    "La consulta de registros sobre varias tablas",
    "La eliminación de registros",
    "La modificación de registros",
    "Ninguna de las anteriores es correcta"
  ],
  correcta: 2,
  explicacion: "`UPDATE` modifica valores de filas existentes. La cláusula `SET` indica las columnas y los nuevos valores, mientras que `WHERE` limita las filas afectadas: `UPDATE clientes SET activo = false WHERE id = 7;`. Si se omite `WHERE`, se actualizan todas las filas de la tabla."},

{ id: 27,
  pregunta: "Lenguaje que se centra en la consulta de información:",
  opciones: [
    "DDL",
    "DML",
    "DCL",
    "Ninguna de las anteriores"
  ],
  correcta: 1,
  explicacion: "DML agrupa sentencias que consultan o manipulan los datos de las tablas, como `SELECT`, `INSERT`, `UPDATE` y `DELETE`. Algunas clasificaciones separan `SELECT` en DQL, pero en la división empleada aquí se incluye en DML porque se centra en recuperar información almacenada."},

{ id: 28,
  pregunta: "Lo que en un modelo entidad/relación es una entidad, en un modelo físico es llamado:",
  opciones: [
    "Registro",
    "Entidad",
    "Tipo",
    "Tabla"
  ],
  correcta: 3,
  explicacion: "Durante la ingeniería directa desde el nivel conceptual (DER) al nivel lógico/físico relacional, las Entidades se mapean directamente como Tablas (Relations), materializando sus atributos como columnas (Fields) y definiendo dominios físicos sobre ellas."},

{ id: 29,
  pregunta: "Los fallos lógicos:",
  opciones: [
    "Son los que se producen por fallos de software",
    "Un virus es un fallo lógico",
    "Son los que se producen por fallos de hardware",
    "Todas son correctas"
  ],
  correcta: 0,
  explicacion: "Un fallo lógico altera los datos sin que exista una avería física del soporte. Puede deberse a un error de software, una sentencia incorrecta o un borrado accidental. Según el caso se corrige deshaciendo la transacción o restaurando una copia y aplicando registros hasta un punto anterior al error."},

{ id: 30,
  pregunta: "Los ficheros:",
  opciones: [
    "Tienen su propio sistema de escritura",
    "Contienen texto plano",
    "Contienen código binario",
    "Pueden contener tanto texto plano como binario"
  ],
  correcta: 3,
  explicacion: "Un fichero a nivel de Sistema Operativo es una abstracción de una secuencia de bytes. Su codificación de almacenamiento puede ser interpretada mediante mapas de caracteres estándar (UTF-8 en ficheros planos) o estructurada estáticamente para máquinas (ejecutables, LOBs, binarios)."},

{ id: 31,
  pregunta: "M:N es un concepto de:",
  opciones: [
    "Las claves",
    "La cardinalidad",
    "La modalidad",
    "Multidimensional"
  ],
  correcta: 1,
  explicacion: "M:N expresa una relación de muchos a muchos: una fila de la primera entidad puede relacionarse con varias de la segunda y viceversa. Al llevarla al modelo relacional se crea normalmente una tabla intermedia que contiene las claves foráneas de ambas entidades."},

{ id: 32,
  pregunta: "MySQL es:",
  opciones: [
    "Un sublenguaje de SQL",
    "Un tipo de base de datos",
    "Un SGBD",
    "Ninguna de las anteriores"
  ],
  correcta: 2,
  explicacion: "MySQL es un sistema gestor de bases de datos relacionales. El servidor acepta conexiones, ejecuta sentencias SQL, controla usuarios y coordina el almacenamiento mediante motores como InnoDB. Una base de datos es el conjunto organizado de datos; MySQL es el software que lo administra."},

{ id: 33,
  pregunta: "Para buscar un patrón de una cadena de caracteres usaremos…",
  opciones: [
    "AND",
    "BETWEEN",
    "LIKE",
    "No se puede buscar patrones"
  ],
  correcta: 2,
  explicacion: "LIKE es un operador relacional de evaluación condicional utilizado dentro de predicados WHERE. Permite el pattern matching (coincidencia de patrones) parcial en tipos de datos string, valiéndose de caracteres comodín o wildcards de metadatos (como % y _)."},

{ id: 34,
  pregunta: "Para solucionar un fallo físico:",
  opciones: [
    "Podemos tirar todo y comprar nuevos equipos",
    "La gestión de los backups es una buena opción",
    "No es necesario recuperar un fallo físico",
    "Todas las anteriores son correctas"
  ],
  correcta: 1,
  explicacion: "Ante una contingencia física o hardware (ej. caída de arreglos RAID, pérdida de Datafiles), la continuidad del servicio depende de un Plan de Recuperación ante Desastres (DRP) robusto que combine el reemplazo del componente averiado con la aplicación estricta de políticas de Backup and Recovery."},

{ id: 35,
  pregunta: "PL/SQL no puede soportar:",
  opciones: [
    "DDL",
    "DML",
    "Los dos anteriores",
    "Todas las anteriores son incorrectas"
  ],
  correcta: 0,
  explicacion: "Un bloque PL/SQL admite SQL estático para operaciones sobre datos, como SELECT o INSERT. Una sentencia de definición, como CREATE TABLE, no se escribe allí como SQL estático. Cuando el procedimiento necesita ejecutarla, Oracle permite enviar esa sentencia como texto mediante EXECUTE IMMEDIATE."},

{ id: 36,
  pregunta: "¿Qué debemos tener en cuenta en la gestión de fallos lógicos en una base de datos?",
  opciones: [
    "Controlar accesos a servicios y recursos",
    "Autenticación en el SGBD",
    "Gestión de perfiles y usuarios",
    "Todas son correctas"
  ],
  correcta: 3,
  explicacion: "La profilaxis frente a contingencias lógicas operativas se fundamenta en un hardening del esquema de seguridad del SGBD. Esto implica una gobernanza rigurosa mediante DCL, aplicando el Principio de Mínimo Privilegio mediante perfiles, roles (RBAC) y auditorías concurrentes de accesos."},

{ id: 37,
  pregunta: "Se pueden usar para los subtipos y supertipos las cláusulas:",
  opciones: [
    "NOT FINAL",
    "FINAL",
    "UNDER",
    "Todas las anteriores son correctas"
  ],
  correcta: 3,
  explicacion: "En la definición de Tipos de Objetos (Object Types) para la herencia en BDOR, FINAL prohíbe derivaciones de clase, NOT FINAL expone el tipo para permitir polimorfismo, y UNDER se utiliza para definir e instanciar un subtipo directamente derivado de un supertipo existente."},

{ id: 38,
  pregunta: "Si queremos seleccionar unos datos y que no estén repetidos…",
  opciones: [
    "Preocuparnos de no insertar duplicados",
    "Hay que incluir DISTINCT",
    "En bases de datos relacionales no puede suceder",
    "Usar el operador <> "
  ],
  correcta: 1,
  explicacion: "La palabra reservada DISTINCT es una restricción en la cláusula SELECT que instruye al motor SQL a proyectar una agrupación puramente matemática, filtrando y descartando del Set de Resultados o Recordset las tuplas que presenten redundancia idéntica en los atributos proyectados."},

{ id: 39,
  pregunta: "Un tipo que puede almacenar una colección es considerado como:",
  opciones: [
    "Array",
    "Tablas",
    "Columnas",
    "Filas"
  ],
  correcta: 0,
  explicacion: "En programación y persistencia objeto-relacional, un Array (como VARRAY) es un Tipo Complejo (Complex Type) que permite modelar colecciones anidadas de elementos escalares bajo un solo identificador unidimensional, contraviniendo el precepto de atomicidad pura del modelo relacional plano."},

{ id: 40,
  pregunta: "UNIQUE es:",
  opciones: [
    "Una restricción en SQL se utiliza para garantizar que no se inserten valores duplicados en una columna",
    "Garantizar valores tipo NULL",
    "Garantizar formato correcto",
    "Ninguna de las anteriores"
  ],
  correcta: 0,
  explicacion: "UNIQUE es una restricción (Constraint) de clave alternativa a nivel físico. Obliga al SGBD a mantener la integridad de dominio validando que ninguna tupla comparta un valor ya existente en dicho atributo, implementando implícitamente un índice único de respaldo en el motor."},

  {
  id: 41,
  pregunta: "El lenguaje más empleado en bases de datos es:",
  opciones: [
    "SUL.",
    "SDL.",
    "SFL.",
    "SQL."
  ],
  correcta: 3,
  explicacion: "SQL permite definir estructuras, consultar y cambiar datos y gestionar permisos en bases de datos relacionales. Por ejemplo, CREATE TABLE crea una tabla, SELECT muestra sus filas y GRANT autoriza a consultarlas. Los gestores comparten un núcleo de SQL y añaden extensiones propias."
},

{
  id: 42,
  pregunta: "El mayor problema de la indexación es:",
  opciones: [
    "Que requiere de más espacio.",
    "Que al actualizarse automáticamente puede cometer fallos.",
    "Que no se actualiza automáticamente, por lo que resulta laboroso mantenerlo actualizado.",
    "Ninguna de la anteriores."
  ],
  correcta: 2,
  explicacion: "El principal coste de un índice es mantenerlo coherente cuando cambian los datos. En los SGBD modernos la actualización suele ser automática, pero cada `INSERT`, `UPDATE` o `DELETE` puede exigir modificar y reorganizar el índice, lo que consume tiempo y espacio. En estructuras manuales, además, mantenerlo al día puede requerir trabajo explícito."
},

{
  id: 43,
  pregunta: "El modelo de red:",
  opciones: [
    "Mejora la flexibilidad del jerárquico.",
    "Introdujo una multitud de novedades a su predecesor.",
    "Poseía una complejidad considerable.",
    "Todas las anteriores son ciertas."
  ],
  correcta: 3,
  explicacion: "El modelo arquitectónico en red (especificación CODASYL) solventó la rigidez del modelo jerárquico al permitir interrelaciones M:N mediadas por punteros lógicos, pero su navegación física explícita elevó críticamente su complejidad de mantenimiento."
},

{
  id: 44,
  pregunta: "El modelo relacional se ha fusionado con este para crear el que es hoy en día el más usado:",
  opciones: [
    "jerárquico.",
    "indexado.",
    "Orientado a objetos.",
    "Multidimensional."
  ],
  correcta: 2,
  explicacion: "La evolución del paradigma relacional hacia las Bases de Datos Objeto-Relacionales (BDOR) incorpora principios subyacentes de la Programación Orientada a Objetos, tales como Tipos Abstractos de Datos (TADs), herencia y polimorfismo sobre arquitecturas tabulares."
},

{
  id: 45,
  pregunta: "El soporte de datos direccionable permite:",
  opciones: [
    "La lectura, pero solo secuencialmente.",
    "La lectura, desde el dato deseado.",
    "El almacenamiento de datos jerárquicos indexados.",
    "No existe este tipo de soporte."
  ],
  correcta: 1,
  explicacion: "El soporte de acceso directo o direccionable implementa rutinas físicas que localizan el bloque o clúster en memoria/disco duro accediendo de forma cuasi-inmediata mediante funciones Hash o índices, optimizando la complejidad temporal frente a los clásicos barridos secuenciales en cinta."
},

{
  id: 46,
  pregunta: "La codificación más común en el texto plano de los ficheros es:",
  opciones: [
    "UTF-8 o UTF-16.",
    "UTF-12 o UTF-24.",
    "UTF-8 o UTF-24.",
    "UTF-12 o UTF-16."
  ],
  correcta: 0,
  explicacion: "UTF-8 y UTF-16 son formatos de codificación de longitud variable amparados bajo el consorcio Unicode. UTF-8 predomina en ficheros de texto plano debido a su compatibilidad regresiva con ASCII nativo, logrando una huella de memoria enormemente eficiente."
},

{
  id: 47,
  pregunta: "La indexación permite:",
  opciones: [
    "Mayor almacenamiento.",
    "Una búsqueda más eficiente.",
    "Un registro automático de la información.",
    "Ninguna de las anteriores."
  ],
  correcta: 1,
  explicacion: "La creación de estructuras indexadas (frecuentemente árboles B+) dota al motor de acceso de vías algorítmicas veloces para localizar punteros físicos, reduciendo drásticamente las operaciones I/O del disco y mitigando el Full Table Scan en las consultas SELECT."
},

{
  id: 48,
  pregunta: "Los ficheros:",
  opciones: [
    "Tienen su propio sistema de escritura.",
    "Contienen texto plano.",
    "Contienen código binario.",
    "Puede contener tanto texto plano como binario."
  ],
  correcta: 3,
  explicacion: "A nivel de abstracción del Kernel o Sistema Operativo, un fichero es sencillamente una secuencia contigua de bytes. Semánticamente pueden formatearse empleando juegos de caracteres estandarizados (archivos legibles o texto plano) o secuencias de máquina crudas (archivos binarios compilados o media)."
},

{
  id: 49,
  pregunta: "Podemos encontrar punteros en:",
  opciones: [
    "Los ficheros secuenciales.",
    "Las bases de datos jerárquicas.",
    "Los ficheros secuenciales encadenados.",
    "Las bases de datos objeto-relacional."
  ],
  correcta: 2,
  explicacion: "En la organización física de ficheros secuenciales encadenados, las estructuras lógicas de datos albergan internamente punteros de dirección en memoria para referenciar el bloque de almacenamiento de la siguiente tupla, burlando problemas de fragmentación física dispersa."
},

{
  id: 50,
  pregunta: "Un fichero secuencial encadenado:",
  opciones: [
    "Posee un índice.",
    "Posee una doble ordenación, secuencial y lógica.",
    "Permite la ordenación por objetos.",
    "Ninguna de las anteriores."
  ],
  correcta: 1,
  explicacion: "Esta arquitectura disocia la secuencia lógica de los registros dictada por listas enlazadas (mediante punteros incrustados) de su ordenación secuencial física o temporal de llegada, posibilitando iterar la información congruentemente sin requerir compactación de volúmenes."
},

{
  id: 51,
  pregunta: "Es la modalidad que implica una única ocurrencia siempre:",
  opciones: [
    "0,1.",
    "1,1.",
    "1,N.",
    "0,N."
  ],
  correcta: 1,
  explicacion: "En el modelado conceptual de participación y cardinalidad Min-Max, (1,1) indica una asociación restrictiva estricta: un ejemplar concreto de la entidad origen debe participar obligatoriamente con un único y exclusivo ejemplar de la entidad destino, lo que muchas veces se solventa integrando atributos o estableciendo dependencias fuertes de existencia."
},

{
  id: 52,
  pregunta: "Existen dos tipos de clave, la primaria y:",
  opciones: [
    "La secundaria.",
    "La exclusiva.",
    "La jerarquizada.",
    "La candidata."
  ],
  correcta: 3,
  explicacion: "Previo a la elección del administrador, un conjunto de atributos con la cualidad de unicidad se denominan genéricamente 'claves candidatas'. Una de ellas es ascendida semánticamente al rol de Clave Primaria (Primary Key), restando las sobrantes como subrogadas u opcionales (Unique Keys)."
},

{
  id: 53,
  pregunta: "La clave primaria se marca con:",
  opciones: [
    "Un círculo relleno.",
    "Un círculo en blanco",
    "Un rombo en blanco.",
    "Un rombo relleno."
  ],
  correcta: 0,
  explicacion: "Siguiendo las notaciones clásicas propuestas para el modelado en el paradigma ER (Diagramas de Chen originales), los atributos se renderizan en formato elipse, diferenciándose específicamente el que ejerce un rol de identificador principal dotando la forma de relleno sólido o supraconservando un subrayado tipográfico explícito."
},

{
  id: 54,
  pregunta: "La clave primaria:",
  opciones: [
    "Puede ser única.",
    "Puede estar formada por un único campo o ser compuesta.",
    "Se deriva de la clave secundaria.",
    "Ninguna de las anteriores."
  ],
  correcta: 1,
  explicacion: "Estructuralmente, una restricción de Primary Key tiene la potestad de recaer sobre un único atributo escalar y determinista, o sobre una matriz y concatenación de atributos (Clave Compuesta), siendo este último supuesto un imperativo absoluto en tablas pivotantes resultantes del desdoble de relaciones n-arias o M:N."
},

{
  id: 55,
  pregunta: "¿Cómo surge la modalidad?",
  opciones: [
    "A partir de toda la relación de las entidades.",
    "A partir de los mínimos y máximos de las ocurrencias de cada entidad.",
    "A partir del número de atributos que tenga cada entidad.",
    "Ninguna de las anteriores."
  ],
  correcta: 1,
  explicacion: "La modalidad o cardinalidad acotada define la participación cuantitativa teórica. Expresa semánticamente, mediante el esquema (Min, Max), el ratio restrictivo interior de ocurrencias o instancias individuales que lícitamente intervienen desde la Entidad en el conjunto de interrelaciones."
},

{
  id: 56,
  pregunta: "La relación N-arias indica una relación entre:",
  opciones: [
    "5 entidades o más.",
    "Cualquier número de entidades.",
    "4 entidades o más.",
    "Ninguna de las anteriores."
  ],
  correcta: 2,
  explicacion: "Aunque puramente de forma aritmética el sufijo n-ario significa 'grado N', en terminología docente de bases de datos las interrelaciones binarias (2) o ternarias (3) cuentan con su propio descriptor. Cuando convergen estructuralmente cuatro entidades o más en el rombo, englobando alta complejidad y generación de múltiples claves foráneas cruzadas, se estandariza el vocablo relación N-aria."
},

{
  id: 57,
  pregunta: "Las instancias se extraen de:",
  opciones: [
    "Las relaciones.",
    "Las entidades.",
    "La modalidad.",
    "De ninguna de las anteriores."
  ],
  correcta: 1,
  explicacion: "Una instancia, ocurrencia o ejemplar simboliza un fragmento real de información manifestado en la base temporal. A nivel subyacente derivan de la instanciación de un tipo o Entidad abstracta y conceptual, mutando físicamente a tuplas insertadas (filas) tras el materializado de la tabla en el SGBD."
},

{
  id: 58,
  pregunta: "Las ternarias son:",
  opciones: [
    "Elementos de cardinalidad.",
    "Elementos de Modalidad.",
    "Elementos de Entidades.",
    "Todas las anteriores son incorrectas."
  ],
  correcta: 3,
  explicacion: "Las interrelaciones de grado tres o 'ternarias' no son atributos modales, ni de entidad ni de cardinalidad per se. Son asociaciones semánticas puras en el modelado de datos que enlazan obligatoria y concurrentemente ejemplares de tres constructos independientes, requiriendo un análisis meticuloso de dependencias funcionales para no quebrar las directrices de normalización estricta."
},

{
  id: 59,
  pregunta: "M:N es un concepto de:",
  opciones: [
    "Las claves.",
    "La cardinalidad.",
    "La modalidad.",
    "Multidimensional."
  ],
  correcta: 1,
  explicacion: "M:N es la cardinalidad de una relación muchos a muchos. Por ejemplo, un estudiante puede cursar varias asignaturas y cada asignatura puede tener varios estudiantes. En el modelo relacional se resuelve normalmente con una tabla asociativa que almacena las claves de las dos tablas relacionadas."
},

{
  id: 60,
  pregunta: "Un profesor que imparte clase a diversos alumnos formaría una relación:",
  opciones: [
    "M:N.",
    "1:N.",
    "N:M.",
    "1:1."
  ],
  correcta: 1,
  explicacion: "Semánticamente, el caso de uso se encuadra en una cardinalidad jerárquica de asimetría 'Uno a Muchos' (1:N), siendo '1' la participación del conjunto Profesor y 'N' el volumen abarcado de Alumnos. Tras aplicar las reglas de paso al modelo lógico subyacente, implica incrustar el identificador primario del Profesor en calidad de Clave Foránea en la estructura de Alumno."
},

{
  id: 61,
  pregunta: "1FN busca introducir valores:",
  opciones: [
    "Duplicados.",
    "Numéricos.",
    "Atómicos.",
    "Ninguna de las anteriores es correcta."
  ],
  correcta: 2,
  explicacion: "La premisa matemática impuesta por la Primera Forma Normal de Edgar F. Codd es garantizar dominios con valores rigurosamente indivisibles o atómicos. Esta exigencia erradica la posibilidad de implementar arreglos dinámicos, matrices intrínsecas o campos compuestos dentro de un mismo punto de intersección fila-columna de la relación tabular."
},

{
  id: 62,
  pregunta: "DER son las siglas de:",
  opciones: [
    "Diagrama de Entidad/Relación.",
    "Diacronía entidad/relación.",
    "Diseño entidad/Relación.",
    "Ninguna de las anteriores."
  ],
  correcta: 0,
  explicacion: "El Diagrama Entidad-Relación (acrónimo DER) es el estándar de facto concebido originalmente en 1976 por Peter Chen. Constituye un lenguaje gráfico abstracto fundamental en la etapa de diseño de requerimientos y modelado conceptual para capturar entidades subyacentes e interacciones topológicas antes de ligarse a una topología de bases de datos persistente."
},

{
  id: 63,
  pregunta: "El valor NULL:",
  opciones: [
    "Indica el valor 0.",
    "Indica un valor indeterminado.",
    "Indica el valor nulo.",
    "Todas las anteriores son incorrectas."
  ],
  correcta: 2,
  explicacion: "`NULL` indica que no hay un valor conocido o aplicable. No equivale a cero ni a una cadena vacía. Por ejemplo, una fecha de baja puede ser `NULL` si la baja aún no se ha producido. Las comparaciones se realizan con `IS NULL` o `IS NOT NULL`, porque `= NULL` no produce un resultado verdadero."
},

{
  id: 64,
  pregunta: "En el modelo físico de datos los valores lógicos se marcan con el prefijo:",
  opciones: [
    "V.",
    "v.",
    "L.",
    "l."
  ],
  correcta: 3,
  explicacion: "Un equipo puede elegir un prefijo como l_ para reconocer columnas lógicas, por ejemplo l_activo. Se trata de una convención de nombres del modelo. El prefijo no determina el tipo de la columna: eso se decide en el esquema, con BOOLEAN u otra representación según el gestor."
},

{
  id: 65,
  pregunta: "La integridad referencial se puede mantener empleando:",
  opciones: [
    "Prohibiciones a ciertas operaciones.",
    "Transmisión en cascada.",
    "Valores por defecto.",
    "Todas las anteriores son correctas."
  ],
  correcta: 3,
  explicacion: "Las claves foráneas mantienen la integridad referencial y pueden definir qué ocurre al actualizar o borrar una fila referenciada. `RESTRICT` impide la operación si dejaría referencias huérfanas; `CASCADE` propaga el cambio; y `SET NULL` o `SET DEFAULT` asignan un valor permitido. Por eso todas las medidas indicadas son posibles."
},

{
  id: 66,
  pregunta: "La política de bloqueo que permite la consulta del valor del elemento bloqueado, pero prohibiendo su modificación.",
  opciones: [
    "Exclusivas.",
    "Compartidos.",
    "Prohibitivos.",
    "Relacional."
  ],
  correcta: 1,
  explicacion: "El mecanismo de concurrencia bajo Locks Compartidos (S-Locks / Shared Locks) permite a varias transacciones simultáneas aplicar operaciones de consulta (SELECT), evadiendo la lectura sucia de dirty data, al tiempo que impone un interbloqueo sobre sentencias DML (escrituras) garantizando una traza ACID de aislamiento óptimo temporal."
},

{
  id: 67,
  pregunta: "Lo que en un modelo entidad/ relación es una entidad, en un modelo físico es llamado:",
  opciones: [
    "Registro.",
    "Entidad.",
    "Tabla.",
    "Tipo"
  ],
  correcta: 2,
  explicacion: "En la Ingeniería Directa (Forward Engineering) del diseño de bases de datos, las primitivas Entidades fuertes identificadas en un nivel superior derivan ontológicamente hacia relaciones matemáticas formales, que en terminología de bases de datos físicas (ANSI SQL) operan materializándose en estructuras de persistencia estáticas denominadas Tablas (Tablespaces)."
},

{
  id: 68,
  pregunta: "Los identificadores siempre emplean:",
  opciones: [
    "El prefijo I.",
    "El prefijo ID.",
    "El sufijo I.",
    "El sufijo ID."
  ],
  correcta: 3,
  explicacion: "Representa una estandarización de Best Practices en la topología relacional. Terminar las columnas discriminatorias numéricas subrogadas utilizando explícitamente la sufijación '_ID' provee abstracción y uniformidad morfológica a las Claves Primarias y Foráneas a lo largo de arquitecturas masivas o Data Warehouses."
},

{
  id: 69,
  pregunta: "Podemos encontrar un total de:",
  opciones: [
    "2 Formas Normales.",
    "3 Formas Normales.",
    "5 Formas Normales.",
    "6 Formas Normales."
  ],
  correcta: 3,
  explicacion: "Teóricamente hablando, la normalización matemática de las relaciones abarca hasta 6 niveles formales para neutralizar anomalías y dependencias anómalas redundantes: 1FN, 2FN, 3FN, BCNF, 4FN, 5FN e inclusive una extrema y rara vez materializada 6FN / DKNF de restricciones en dominio y clave pura."
},

{
  id: 70,
  pregunta: "UNIQUE es:",
  opciones: [
    "Una restricción en SQL se utiliza para garantizar que no se inserten valores duplicados en una columna.",
    "Una restricción en SQL se utiliza para garantizar los valores tipo NULL.",
    "Una restricción en SQL se utiliza para garantizar que no se inserten valores con un formato diferente al destinado.",
    "Ninguna de las anteriores."
  ],
  correcta: 0,
  explicacion: "La restricción `UNIQUE` impide que se repita la misma combinación de valores en la columna o columnas afectadas. Por ejemplo, puede garantizar que no existan dos usuarios con el mismo correo. El tratamiento de varios valores `NULL` depende del SGBD, por lo que no debe confundirse siempre con una clave primaria."
},

{
  id: 71,
  pregunta: "Boolean es un tipo de dato de:",
  opciones: [
    "Números exactos.",
    "Números aproximados.",
    "Valor lógico.",
    "Ninguna de las anteriores."
  ],
  correcta: 2,
  explicacion: "El tipo `BOOLEAN` representa valores lógicos, normalmente `TRUE` y `FALSE`; una columna que admita nulos también puede contener `NULL`, que significa valor desconocido o ausente. Se utiliza para estados como `activo`, no para almacenar texto o cantidades numéricas generales."
},

{
  id: 72,
  pregunta: "CLOB es un tipo de dato de:",
  opciones: [
    "Números exactos.",
    "Números aproximados.",
    "Valor lógico.",
    "Ninguna de las anteriores."
  ],
  correcta: 3,
  explicacion: "CLOB (Character Large Object) pertenece a una derivación especial de tipos de datos complejos de LOB. Acomoda megabytes o gigabytes gigantescos de secuencias textuales (unibytes o multibytes de Unicode), logrando almacenar de forma integrada payloads JSON complejos, XML extensos o documentos textuales monolíticos carentes en tipos VARCHAR habituales."
},

{
  id: 73,
  pregunta: "CREATE DATABASE nombre_bd; permite crear una base de datos empleando el lenguaje:",
  opciones: [
    "DDL.",
    "DML.",
    "DCL.",
    "Todas las anteriores son incorrectas."
  ],
  correcta: 0,
  explicacion: "`CREATE DATABASE nombre_bd;` crea una base de datos y, por tanto, modifica la estructura administrada por el gestor. Pertenece a DDL, el sublenguaje de definición de datos, junto con órdenes como `CREATE TABLE`, `ALTER` y `DROP`. DML se utiliza para los datos contenidos en esas estructuras."
},

{
  id: 74,
  pregunta: "Es el lenguaje que usaremos para administrar la seguridad de los datos mediante permisos y usuarios.",
  opciones: [
    "DDL.",
    "DML.",
    "DCL.",
    "Todas las anteriores son incorrectas."
  ],
  correcta: 2,
  explicacion: "DCL es la parte de SQL dedicada al control de acceso. `GRANT` concede privilegios y `REVOKE` los retira a usuarios o roles, por ejemplo permiso de lectura sobre una tabla. DDL define estructuras y DML trabaja con datos; DCL administra quién puede realizar esas operaciones."
},

{
  id: 75,
  pregunta: "Es un sublenguaje de SQL:",
  opciones: [
    "DDL.",
    "DML.",
    "DCL.",
    "Todas las anteriores son correctas."
  ],
  correcta: 3,
  explicacion: "SQL suele dividirse por finalidad en varios sublenguajes: DDL define objetos como tablas; DML consulta y modifica datos; y DCL gestiona permisos. Algunos esquemas añaden TCL para controlar transacciones. Por ello DDL, DML y DCL son clasificaciones válidas dentro de SQL."
},

{
  id: 76,
  pregunta: "MySQL es:",
  opciones: [
    "Un sublenguaje de SQL.",
    "Un tipo de base de datos.",
    "Un SGBD.",
    "Ninguna de las anteriores."
  ],
  correcta: 2,
  explicacion: "MySQL es un sistema gestor de bases de datos relacionales: proporciona un servidor que almacena y consulta datos organizados en tablas mediante SQL. También administra conexiones, usuarios, transacciones e integridad. No es una base de datos concreta, sino el software que permite gestionarlas."
},

{
  id: 77,
  pregunta: "Tipo de dato que almacena imágenes, documentos, etc. en binario:",
  opciones: [
    "SMALLINT.",
    "BLOB.",
    "REAL.",
    "Ninguna de las anteriores."
  ],
  correcta: 1,
  explicacion: "BLOB (Binary Large Object) se categoriza como tipo subyacente LOB físico. Resuelve el problema arquitectónico de ingesta estructural evadiendo la traducción forzada o parsing de charset, persistiendo flujos masivos de bits puros (vectores de multimedia o estáticos) directamente encastrados en nodos en los espacios de tabla y buffers paralelos."
},

{
  id: 78,
  pregunta: "Tipo de dato que almacena la hora en formato hora-minuto-segundo.:",
  opciones: [
    "TIME.",
    "TIMESTAMP.",
    "INTERVAL.",
    "Ninguna de las anteriores."
  ],
  correcta: 0,
  explicacion: "El tipo temporal TIME estandarizado por el ANSI rige una segregación estricta de dominios, almacenando puramente lapsos y posiciones cronológicas en el paradigma horológico interno del servidor de Base de Datos, aislando y prescindiendo del contexto calendárico del DATE u offsets dinámicos de zonas que integraría un TIMESTAMP."
},

{
  id: 79,
  pregunta: "Tipo de dato que teniendo la longitud del dato que almacenado menor a la definida, rellenará con espacios esta alcanzar el límite:",
  opciones: [
    "CHAR.",
    "VARCHAR.",
    "CLOB.",
    "BLOB."
  ],
  correcta: 0,
  explicacion: "A diferencia de su derivado de longitud variable, el tipo CHAR subyuga un mapeo estático de fragmentos por bytes en discos lógicos duros, empleando algoritmos coercitivos de Right-Padding en RAM para suturar de blancos (0x20) los huecos y lograr la asimilación exacta y determinista del ancho de offset preasignado."
},

{
  id: 80,
  pregunta: "VARCHAR(60) es un tipo de dato para:",
  opciones: [
    "Caracteres.",
    "Números exactos.",
    "Números aproximados.",
    "Ninguna de las anteriores es correcta."
  ],
  correcta: 0,
  explicacion: "`VARCHAR(60)` almacena texto de longitud variable con un máximo de 60 caracteres, según las reglas del gestor utilizado. Es apropiado para datos como nombres o correos que no ocupan siempre lo mismo. Se diferencia de `CHAR(60)`, que maneja una longitud fija."
},

{
  id: 81,
  pregunta: "Emplea la sentencia SELECT para la selección de tablas:",
  opciones: [
    "DDL.",
    "DML.",
    "DCL.",
    "Ninguna de las anteriores."
  ],
  correcta: 1,
  explicacion: "SELECT recupera información almacenada. Por ejemplo, SELECT nombre FROM productos devuelve la columna nombre de las filas de productos. Muchas clasificaciones incluyen las consultas dentro de DML; otras las separan en DQL. La operación es la misma con cualquiera de esas denominaciones."
},

{
  id: 82,
  pregunta: "INSERT es:",
  opciones: [
    "Un privilegio que se nos puede otorgar.",
    "Un tipo de vista.",
    "Las dos anteriores son correctas.",
    "Todas las anteriores son incorrectas."
  ],
  correcta: 0,
  explicacion: "`INSERT` es la operación SQL que añade filas y también el nombre del privilegio necesario para ejecutarla sobre una tabla. Un administrador puede concederlo con una instrucción como `GRANT INSERT ON clientes TO usuario;`, sin otorgar necesariamente permisos para consultar, modificar o borrar datos."
},

{
  id: 83,
  pregunta: "IS NULL permite:",
  opciones: [
    "Asignar el valor NULL.",
    "No asignar ningún valor.",
    "Comprueba si el valor es NULL.",
    "BLOB."
  ],
  correcta: 2,
  explicacion: "`IS NULL` comprueba si un campo carece de un valor conocido. Debe usarse en lugar de `= NULL`, porque cualquier comparación ordinaria con `NULL` produce un resultado desconocido. Por ejemplo, `WHERE fecha_baja IS NULL` selecciona registros sin fecha de baja."
},

{
  id: 84,
  pregunta: "La función integrada ABS con parámetro número devuelve:",
  opciones: [
    "El valor absoluto del número.",
    "Valor con decimales.",
    "Resultado de la operación de la división de este número con el anterior.",
    "Todas las anteriores son incorrectas."
  ],
  correcta: 0,
  explicacion: "`ABS(numero)` devuelve el valor absoluto, es decir, la distancia respecto de cero sin conservar el signo. Así, `ABS(-7)` produce `7` y `ABS(7)` también produce `7`. Es una función numérica y no modifica permanentemente el dato almacenado salvo que se use en una actualización."
},

{
  id: 85,
  pregunta: "La inserción de registros se puede realizar con la sentencia:",
  opciones: [
    "SELECT.",
    "UPDATE.",
    "DELETE.",
    "Ninguna de las anteriores."
  ],
  correcta: 3,
  explicacion: "La transacción de materialización en disco de una entidad física se implementa ineludiblemente bajo la orden INSERT (INTO). Las instrucciones presentadas abarcan alteración y proyección, por lo que intrínsecamente ninguna opción provista resuelve la cardinalidad de la inserción."
},

{
  id: 86,
  pregunta: "La sentencia UPDATE nos permite:",
  opciones: [
    "La consulta de registros sobre varias tablas.",
    "La Eliminación de registros.",
    "La modificación de registros.",
    "Ninguna de las anteriores es correcta."
  ],
  correcta: 2,
  explicacion: "La instrucción UPDATE muta el estado de una o varias columnas de las tuplas persistidas dinámicamente. Al tratarse de una operación destructiva DML, requiere control por bloqueos (row-level locking) y debe delimitarse mediante cláusulas restrictivas WHERE para evitar anomalías masivas en la relación."
},

{
  id: 87,
  pregunta: "Lenguaje que se centra en la consulta de información :",
  opciones: [
    "DDL.",
    "DML.",
    "DCL.",
    "Ninguna de las anteriores."
  ],
  correcta: 1,
  explicacion: "DML reúne las operaciones que consultan o modifican la información almacenada. `SELECT` recupera filas y columnas mediante cláusulas como `FROM` y `WHERE`; `INSERT`, `UPDATE` y `DELETE` cambian los datos. Algunas clasificaciones llaman DQL específicamente a las consultas, pero aquí se integran en DML."
},

{
  id: 88,
  pregunta: "Para designar un alias debemos emplear el operador.",
  opciones: [
    "AND.",
    "OR.",
    "AS.",
    "Todas las anteriores son incorrectas."
  ],
  correcta: 2,
  explicacion: "`AS` asigna un alias temporal a una columna o tabla dentro de una consulta. Por ejemplo, `SELECT precio AS importe FROM productos` muestra la columna `precio` con el encabezado `importe`, sin cambiar su nombre real en la base de datos."
},

{
  id: 89,
  pregunta: "WITH GRANT OPTION se emplea en:",
  opciones: [
    "DDL.",
    "DML.",
    "DCL.",
    "Ninguna de las anteriores."
  ],
  correcta: 2,
  explicacion: "WITH GRANT OPTION se usa con GRANT, una instrucción de DCL. Si un usuario recibe permiso SELECT sobre una tabla con esa cláusula, puede conceder ese mismo permiso a otra persona. Su alcance sigue limitado al privilegio y al objeto concedidos."
},

{
  id: 90,
  pregunta: "WITH GRANT OPTION:",
  opciones: [
    "Otorga el privilegio SELECT.",
    "Revoca los privilegios que se nos otorguen.",
    "Otorga el derecho a otorgar derechos.",
    "Ninguna de las anteriores."
  ],
  correcta: 2,
  explicacion: "`WITH GRANT OPTION` permite que quien recibe un privilegio pueda conceder ese mismo privilegio a otros usuarios. Por ejemplo, si Ana recibe `SELECT` sobre una tabla con esta opción, podrá autorizar a otra persona a consultarla. No le concede automáticamente privilegios diferentes."
},

{
  id: 91,
  pregunta: "Bucle preparado con un numero de repeticiones predeterminadas:",
  opciones: [
    "Bucle básico LOOP.",
    "Bucle con WHILE.",
    "Bucle FOR.",
    "Bucle ELSE."
  ],
  correcta: 2,
  explicacion: "La iteración algorítmica FOR encapsula de forma implícita un contador escalar interno y lo evalúa sobre un límite inferior y superior preestablecidos (o rango de cursor implícito). Compila evadiendo el riesgo arquitectónico de los bucles infinitos no controlados propios de los ciclos indeterminados o abiertos."
},

{
  id: 92,
  pregunta: "El operador || determina la:",
  opciones: [
    "Potencia.",
    "Raíz.",
    "Concatenación.",
    "Todas las anteriores son incorrectas."
  ],
  correcta: 2,
  explicacion: "El símbolo de doble tubería (pipe) es el operador léxico predeterminado de Oracle SQL (y homologado por el ANSI SQL:1999) para consumar la concatenación explícita de expresiones tipo STRING, iterando en tiempo de compilación una nueva instancia alfanumérica contigua en memoria."
},

{
  id: 93,
  pregunta: "En una operación lógica con OR si A es TRUE y B es FALSE el resultado es:",
  opciones: [
    "TRUE.",
    "FALSE.",
    "NULL.",
    "No se puede realizar esa operación."
  ],
  correcta: 0,
  explicacion: "La fundamentación algorítmica se rige sobre la disyunción binaria inclusiva del Álgebra Booleana. El operador lógico OR aplica evaluación en cortocircuito (short-circuiting), derivando indefectiblemente un valor absoluto TRUE al interceptar cualquier subexpresión verdadera independientemente del estado del resto."
},

{
  id: 94,
  pregunta: "Es un carácter de longitud variable:",
  opciones: [
    "CHAR.",
    "CHARVAR.",
    "VARCHAR2.",
    "Ninguna de las anteriores."
  ],
  correcta: 2,
  explicacion: "VARCHAR2 es un tipo nativo de dominio alfanumérico propietario de Oracle DB de asignación dinámica restrictiva. Minimiza el overhead estructural en disco al consumir operativamente solo la sumatoria bruta de bytes iterados de la cadena sin aplicar right-padding con caracteres en blanco intrínsecos al estándar de bloque CHAR."
},

{
  id: 95,
  pregunta: "Estructura de control que emplea las sentencias IF y CASE:",
  opciones: [
    "Selección.",
    "Iteración.",
    "Segmentación.",
    "Todas las anteriores son incorrectas."
  ],
  correcta: 0,
  explicacion: "`IF` y `CASE` son estructuras de selección: evalúan una condición o un valor y ejecutan una rama entre varias alternativas. No repiten instrucciones por sí mismas, por lo que no son estructuras de iteración. En PL/SQL permiten adaptar el flujo del programa a los datos recibidos."
},

{
  id: 96,
  pregunta: "Estructura lógica que realiza una acción hasta que un valor, booleano, cambie:",
  opciones: [
    "Secuencia.",
    "Iteración.",
    "Segmentación.",
    "Ninguna de las anteriores es correcta."
  ],
  correcta: 1,
  explicacion: "Las construcciones de iteración indefinida (WHILE, LOOP con centinela EXIT WHEN) ejecutan ciclos cíclicos de sentencias procedimentales. Estas evalúan forzosamente la condicionalidad variable (control state flag booleanos) para bifurcar la ejecución en runtime subrogando el break out del bloque lógico de iteración."
},

{
  id: 97,
  pregunta: "Los bloques se ejecutan con el carácter:",
  opciones: [
    "/.",
    "$.",
    "#.",
    "Ninguna de las anteriores."
  ],
  correcta: 0,
  explicacion: "En interfaces de consola heredadas propietarias (SQL*Plus / SQLcl), la barra diagonal o 'slash' (/) actúa a nivel de parseo de línea de comandos como el EOF o terminador virtual estricto de búfer. Ordena al analizador léxico local traspasar inmediatamente el bloque anónimo procedimental encapsulado al entorno servidor para su compilación integral."
},

{
  id: 98,
  pregunta: "Operador de la negación lógica es:",
  opciones: [
    "--.",
    "=-.",
    "+--.",
    "Todas las anteriores son incorrectas."
  ],
  correcta: 3,
  explicacion: "El operador unario para implementar inversión booleana estandarizado es algorítmicamente el NOT, mientras que para evaluación comparativa de desigualdad numérica o léxica rigen != y <>. La sintaxis provista por las opciones se refiere o a anotaciones en comentario (--) o resultan constructos crudos de semántica inválida arrojando excepciones ORA."
},

{
  id: 99,
  pregunta: "PL/SQL no puede soportar:",
  opciones: [
    "DDL.",
    "DML.",
    "Los dos anteriores.",
    "Todas las anteriores son incorrectas."
  ],
  correcta: 0,
  explicacion: "Las sentencias DDL no se escriben como SQL estático directo dentro de un bloque PL/SQL. Si se necesita ejecutar `CREATE`, `ALTER` o `DROP`, se recurre a SQL dinámico, por ejemplo `EXECUTE IMMEDIATE 'CREATE TABLE ...'`. DML sí puede aparecer de forma directa dentro del bloque."
},

{
  id: 100,
  pregunta: "Un LOOP es:",
  opciones: [
    "Una excepción.",
    "Una invocación.",
    "Una función.",
    "Ninguna de las anteriores."
  ],
  correcta: 3,
  explicacion: "En los estándares de codificación formal de lenguajes embebidos base (PL/pgSQL, PL/SQL), LOOP es ontológicamente una palabra clave que instaura un control procedimental de iteración de ciclo incondicional ilimitado. No cumple el rol de ser un bloque declarativo de fallo (excepcionalidad) ni un subprograma ejecutable de rutina (función/procedimiento/invocación), anulando cualquier otra acepción expuesta."
},

{
  id: 101,
  pregunta: "Es un fallo físico:",
  opciones: [
    "Avería en un servidor.",
    "Problema con el suministro eléctrico.",
    "Robo.",
    "Todas son correctas."
  ],
  correcta: 3,
  explicacion: "Un fallo físico afecta al hardware o a la infraestructura: puede ser la avería de un disco, un corte eléctrico, un incendio o el robo del equipo. Todos los ejemplos propuestos pueden impedir el acceso a la base de datos, por eso son correctos y deben contemplarse en las copias y planes de recuperación."
},

{
  id: 102,
  pregunta: "La principal clasificación de fallos en las bases de datos se distingue en:",
  opciones: [
    "Fallos físicos y químicos.",
    "Fallos físicos y lógicos.",
    "Fallos de software y aplicaciones.",
    "Todas son incorrectas."
  ],
  correcta: 1,
  explicacion: "Al modelar planes de disaster recovery o DRP sobre un entorno RDBMS altamente tolerante a contingencias críticas, se orquestan soluciones a través de ramificar en dos las arquitecturas subyacentes: incidentes de estado Físico (infraestructural y media recovery) e incidentes de estado Lógico (integridad corrupta, inyección maliciosa o purgado errático por sentencias DML de usuarios directos mediante error humano)."
},

{
  id: 103,
  pregunta: "La restauración:",
  opciones: [
    "Es la remodelación de los dispositivos de la empresa.",
    "Es la recuperación de los datos de una copia de seguridad.",
    "Es el fin del ciclo de vida de una base de datos.",
    "Es una técnica de inserción de datos."
  ],
  correcta: 1,
  explicacion: "Restaurar consiste en volver a copiar los datos desde una copia de seguridad al sistema. En algunos gestores existe además una fase de recuperación que aplica registros posteriores para llevar la base a un instante coherente. Por ejemplo, primero se restaura el backup y después se aplican los registros disponibles hasta el punto deseado."
},

{
  id: 104,
  pregunta: "Las copias de seguridad",
  opciones: [
    "Son un respaldo de la información del sistema.",
    "Se pueden recuperar más tarde en caso de fallo del sistema.",
    "A y B son correctas.",
    "Todas las anteriores son incorrectas."
  ],
  correcta: 2,
  explicacion: "Constituyen el protocolo sine qua non de mitigación estática. Son replicaciones inmutables persistidas temporal o periódicamente in-situ o externamente. Dotan a la corporación del respaldo algorítmico obligatorio exigido por gobernanzas GDPR y normativas estándar ISO en orden de evadir fallas catastróficas que atenten contra la perpetuidad de un motor informacional RDBMS materializado."
},

{
  id: 105,
  pregunta: "Las copias de seguridad pueden ser:",
  opciones: [
    "Borradas cada dos días",
    "Hechas a mano.",
    "Invisibles o espejadas.",
    "Todas son incorrectas"
  ],
  correcta: 3,
  explicacion: "La estandarización de políticas de Backup and Recovery en la industria se cimienta bajo una clasificación ortogonal operativa clara: Full Data (Completas), Bloques Incrementales, Snapshot, Diferenciales o Continuas. Ninguno de los supuestos presentados refleja en terminología DAM un esquema procedimental de retención formal de archivado informático persistente."
},

{
  id: 106,
  pregunta: "Las copias de seguridad:",
  opciones: [
    "Se dividen en completas e incompletas.",
    "No se pueden realizar en una base de datos.",
    "Son una mala gestión de la seguridad,",
    "Todas son incorrectas"
  ],
  correcta: 3,
  explicacion: "A nivel de recuperación de bases de datos es común errar el concepto del nivel físico. Sí existen esquemas de RECOVERY 'Incompleto' (Point-In-Time o Flashback log), pero no un BACKUP 'incompleto'. La definición imperante de las réplicas del nivel físico son Totales (Completos/Full) e Incrementales, invalidando las acepciones de las conjeturas previas."
},

{
  id: 107,
  pregunta: "Los fallos lógicos:",
  opciones: [
    "Son los que se producen por fallos de software.",
    "Un virus es un fallo lógico.",
    "A Y B son correctas.",
    "Son los que se producen por fallos de hardware."
  ],
  correcta: 2,
  explicacion: "Los desastres clasificados en el espectro lógico asumen explícitamente que la salud volumétrica del sector material físico en las infraestructuras sigue íntegra y sin alteración estructural, residiendo el eje del problema estrictamente en la desincronización matemática o semántica subyacente. Ejemplos críticos son un borrado humano errático (DROP TABLE equivocado) y la manipulación por Ransomware."
},

{
  id: 108,
  pregunta: "Los tipos de datos de una base de datos:",
  opciones: [
    "Se pueden diferenciar dependiendo del tipo del sistema que usemos.",
    "Son iguales en todos los SGBD.",
    "No se deben tener en cuenta cuando se hagan traspaso de datos.",
    "Todas son correctas."
  ],
  correcta: 0,
  explicacion: "Los SGBD comparten tipos generales, pero sus nombres, límites y comportamientos pueden variar. Por ejemplo, fecha y hora no se representan exactamente igual en PostgreSQL, MySQL y SQL Server. Al migrar datos hay que mapear tipos, rangos, precisión, zonas horarias y tratamiento de valores nulos."
},

{
  id: 109,
  pregunta: "Para restaurar un backup:",
  opciones: [
    "Primero tenemos que restaurar todo lo que queramos no tener.",
    "En última instancia debemos eliminar todas las copias para ahorrar espacio.",
    "Lo primero que hay que hacer es restaurar la última copia de seguridad total.",
    "Ninguna es correcta."
  ],
  correcta: 2,
  explicacion: "La restauración comienza por la última copia completa válida, porque proporciona la base sobre la que se reconstruyen los datos. Después se aplican, en el orden requerido, las copias incrementales o registros posteriores. Sin la copia completa de referencia, los incrementos por sí solos no contienen todo el conjunto."
},

{
  id: 110,
  pregunta: "Para solucionar un fallo físico:",
  opciones: [
    "Podemos tirar todo y comprar nuevos equipos.",
    "La gestión de los backups es una buena opción.",
    "No es necesario recuperar un fallo físico.",
    "Todas las anteriores son correctas."
  ],
  correcta: 1,
  explicacion: "La resolución sistémica real para incidentes físicos que colapsen por completo la operabilidad temporal (ej: roturas del arreglo de RAID 5 masivas en discos calientes) obliga inminente al DRP a instanciar la restitución material pertinente y re-alojar obligatoriamente las estructuras operativas completas recuperando e inyectando persistencia puramente desde volcados externos archivados remotos fuera del entorno del hardware afectado."
},

{
  id: 111,
  pregunta: "¿Qué clausula se usa únicamente en la herencia de los subtipos?:",
  opciones: [
    "La cláusula UNDER",
    "La cláusula NOT FINAL.",
    "La cláusula SELF.",
    "La cláusula NOT LIKE."
  ],
  correcta: 0,
  explicacion: "Abarcando de pleno en el modelo lógico-conceptual tipificado en arquitecturas relacional extendidas Objeto-Relacional estáticas. La construcción algorítmica imperativa exige declarar CREATE TYPE implementando sintéticamente la palabra reservada clave UNDER para anclar jerárquicamente un subtipo con la potestad unívoca para heredar y heredar los arrays atómicos o polimorfismos procedentes del supertipo en tiempo de persistencia."
},

{
  id: 112,
  pregunta: "¿Qué es una referencia en bases de datos?:",
  opciones: [
    "Un puntero con un identificador (OID) que dirige a la información u otros objetos.",
    "Un elemento en el que la tabla guarda información de otras tablas.",
    "Un elemento donde se guardan únicamente datos de usuario.",
    "Ninguna es correcta."
  ],
  correcta: 0,
  explicacion: "En una base de datos orientada a objetos, una referencia apunta a otro objeto mediante su identificador de objeto u OID. Así, un objeto puede relacionarse con otro sin duplicar todo su contenido. El gestor utiliza el OID para localizar la información referenciada, de forma parecida a una referencia entre objetos en memoria."
},

{
  id: 113,
  pregunta: "El modelo relacional anidado:",
  opciones: [
    "No existe.",
    "Indica que los valores de un campo son únicos a esa tabla.",
    "Comprende que los valores de un campo puedan compartirse con únicamente otra tabla más.",
    "Comprende que los valores de un campo se puedan compartir con varias tablas."
  ],
  correcta: 3,
  explicacion: "El modelo relacional anidado permite que un atributo contenga una colección o relación interna, en lugar de limitar cada celda a un único valor atómico. Esto representa estructuras jerárquicas dentro de una fila. La idea de «compartir valores con varias tablas» debe entenderse como relaciones anidadas, no como copiar sin control el mismo campo."
},

{
  id: 114,
  pregunta: "El paradigma de la programación orientada a objetos:",
  opciones: [
    "Surge en los noventa.",
    "Simplifica las consultas SELECT",
    "Busca conseguir un código de mayor calidad.",
    "Todas son correctas."
  ],
  correcta: 3,
  explicacion: "La orientación a objetos se consolidó ampliamente en la industria durante las décadas de 1980 y 1990. Sus principios de encapsulación, abstracción y polimorfismo pueden mejorar la modularidad y el mantenimiento, y también influyeron en modelos objeto-relacionales. En ese contexto, las tres afirmaciones recogen aspectos asociados a su expansión y uso."
},

{
  id: 115,
  pregunta: "Es una consecuencia de las bases de datos objeto-relacionales:",
  opciones: [
    "Que no tengamos campos atómicos.",
    "Que las tablas no sean elementos bidimensionales.",
    "A y B son correctas.",
    "Todas son incorrectas"
  ],
  correcta: 2,
  explicacion: "La arquitectura abstracta y subyacente híbrida ORDBMS infringe per se el concepto del dogma de la estandarizada y primaria Primera Forma Normal (1FN). Al dar cabida legal a estructuras moleculares encadenadas nativas pre-fabricadas y colecciones Varray o Nested intrínsecas se elimina drásticamente la dimensión en tabla estática y rígida de planitud atómica con escalares en una intersección posicional fila columna."
},

{
  id: 116,
  pregunta: "Indica que afirmación sobre la herencia es falsa:",
  opciones: [
    "Se puede extrapolar a las bases de datos.",
    "Comprende a las clases base y extendida.",
    "No tiene sentido en las bases de datos.",
    "Puede ser múltiple."
  ],
  correcta: 2,
  explicacion: "El estigma purista negacionista relacional inicial frente a los SGBD fue rotundamente subsanado en la materialización del paradigma integrado híbrido del protocolo extendido SQL:1999 Objeto-relacional. Implica la completa traslación metodológica operativa algorítmica de los atributos o especializaciones de tipología en cascada dotando de una mitigación a la duplicidad severa, por tanto, postular falsedad en base de su utilidad relacional no tiene ningún sustento conceptual validable."
},

{
  id: 117,
  pregunta: "La POO sirve para:",
  opciones: [
    "Que otros paradigmas se basen en esta.",
    "Desarrollar solo software privativo",
    "Fallos de software.",
    "Todas son incorrectas."
  ],
  correcta: 0,
  explicacion: "La programación orientada a objetos organiza el software en objetos que reúnen estado y comportamiento. Ideas como encapsulación, abstracción, herencia y polimorfismo han influido en otros enfoques y diseños de software. Esa capacidad de servir como base conceptual para desarrollos posteriores es lo que recoge la respuesta indicada."
},

{
  id: 118,
  pregunta: "Los tipos complejos:",
  opciones: [
    "No se pueden crear.",
    "Son incompatibles con los arrays.",
    "Solo sirven para definir un campo en específico.",
    "Todas son incorrectas."
  ],
  correcta: 3,
  explicacion: "Los TAD o User-Defined Types Complejos dentro de la arquitectura de diccionario del modelo de base relacional ampliada estandarizan agrupaciones pre-empaquetadas complejas modulares multi-tipo de primitivas estáticas. Son altamente manipulables y operables con matrices VARRAY subyacentes e interaccionables a nivel de metadatos integrales de todo un clúster esquemático de tabla relacional superior desmintiendo frontalmente la restricción sintáctica absurda y las mermas o debilidades descritas en tales enunciados."
},

{
  id: 119,
  pregunta: "Se pueden usar para los subtipos y supertipos las cláusulas:",
  opciones: [
    "NOT FINAL.",
    "FINAL.",
    "UNDER.",
    "Todas las anteriores son correctas."
  ],
  correcta: 3,
  explicacion: "Para orquestar sentencias estructuralmente resolutivas polimórficas DDL en cascada sobre los metadatos relacionales Objeto-Híbridos integrados la semántica restringe y modeliza los nodos de árbol utilizando directivas rígidas de parseo y sintaxis ANSI: FINAL imposibilita la subclase, NOT FINAL instaura vertientes de ramificación subrogada y abierta a hijos subordinados algorítmicos, validando explícitamente y finalmente el uso de UNDER que enlaza o engarza dependencias heredadas sobre tipos nativos."
},

{
  id: 120,
  pregunta: "Un array es:",
  opciones: [
    "Una colección de datos.",
    "Un tipo de dato obsoleto.",
    "Un elemento único de las bases de datos.",
    "Todas son incorrectas."
  ],
  correcta: 0,
  explicacion: "Un arreglo indexado, iterado algorítmicamente en los ecosistemas de PL/SQL avanzado bajo denominaciones nativas específicas como colecciones Varrays (Variable-Size Arrays) instaura en memoria física vectores ordenados escalarmente puros o de registros idénticos subrogados bajo un tamaño o contorno máximo delimitado de cardinalidad, quebrantando estricta la primera 1FN y permitiendo el recorrido contiguo de índices iterativos mediante scripts programáticos en bloque persistente."
}
];


