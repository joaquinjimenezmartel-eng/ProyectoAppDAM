// Generado desde contenido/tests/sistemasGestionEmpresarial/*.json. Ejecutar npm run build:content.
const preguntasSistemasGestionEmpresarial = [
  {
    "id": 1,
    "pregunta": "¿Como se denomina la capa intermedia de Odoo y cuál es su función?",
    "opciones": [
      "A. Capa de datos, se encarga de gestionar el almacenamiento",
      "B. Capa lógica u ORM, se encarga de las interacciones con los datos,",
      "C. Capa de presentación, expone los datos y permite al usuario interactuar con ellos",
      "D. Todas son falsas."
    ],
    "respuesta_correcta": "B. Capa lógica u ORM, se encarga de las interacciones con los datos,",
    "explicacion": "La capa lógica de Odoo se apoya en el ORM, que conecta los modelos Python con PostgreSQL. Por ejemplo, al crear un contacto desde un formulario, el modelo aplica las reglas correspondientes y el ORM guarda el registro. La vista presenta los datos y la base de datos los almacena."
  },
  {
    "id": 2,
    "pregunta": "¿Cómo se llaman las líneas que se añaden en los ficheros XML para los permisos de grupo?",
    "opciones": [
      "A. model",
      "B. access",
      "C. record",
      "D. Ninguna es correcta"
    ],
    "respuesta_correcta": "C. record",
    "explicacion": "En los ficheros de datos de Odoo, la etiqueta <record> declara un registro. Por ejemplo, puede crear un grupo indicando el modelo res.groups y su nombre. El atributo model identifica el tipo de registro. Los permisos sobre modelos también suelen definirse en ir.model.access.csv."
  },
  {
    "id": 3,
    "pregunta": "¿Cuál de las siguientes afirmaciones es verdadera acerca de la personalización de un sistema de ERP?",
    "opciones": [
      "A. No es posible personalizarlo según las necesidades de la empresa",
      "B. Se puede personalizar de acuerdo con los requerimientos de la organización",
      "C. Solo se pueden modificar algunos aspectos mínimos del sistema",
      "D. Solo se pueden modificar los aspectos relacionados con los permisos de usuario"
    ],
    "respuesta_correcta": "B. Se puede personalizar de acuerdo con los requerimientos de la organización",
    "explicacion": "Un ERP se puede adaptar a los procesos de la organización. Por ejemplo, una empresa puede añadir un paso de aprobación para compras de importe alto. Primero se comprueba qué cubre la configuración estándar y después se valora si hace falta un módulo adicional para lo que quede fuera."
  },
  {
    "id": 4,
    "pregunta": "¿Cuál de las siguientes afirmaciones no es correcta?",
    "opciones": [
      "A. Una secuencia en Odoo es un contador secuencial automático",
      "B. Los campos de secuencia permiten numerar cualquier entidad",
      "C. No se pueden generar secuencias en Odoo",
      "D. Las secuencias en Odoo generan automáticamente un número consecutivo"
    ],
    "respuesta_correcta": "C. No se pueden generar secuencias en Odoo",
    "explicacion": "Odoo puede generar secuencias mediante ir.sequence. Por ejemplo, un módulo puede pedir el siguiente identificador para registrar un pedido como PED-0042. El contador avanza según su configuración. Por eso es falsa la afirmación que niega la posibilidad de generar secuencias."
  },
  {
    "id": 5,
    "pregunta": "¿Cuál de las siguientes afirmaciones sobre los módulos de Odoo es correcta?",
    "opciones": [
      "A. Los módulos de Odoo se pueden instalar de forma individual según las necesidades de la empresa",
      "B. Todos los módulos de Odoo deben estar instalados obligatoriamente para su funcionamiento",
      "C. Solo se pueden instalar los módulos de Odoo que están incluidos en la versión Enterprise",
      "D. Ninguna de las anteriores respuestas es correcta"
    ],
    "respuesta_correcta": "A. Los módulos de Odoo se pueden instalar de forma individual según las necesidades de la empresa",
    "explicacion": "Odoo permite instalar las aplicaciones o módulos que necesita cada empresa. Por ejemplo, una tienda puede empezar con Ventas e Inventario y añadir Proyectos más adelante. Al instalar un módulo, Odoo también comprueba qué dependencias necesita para funcionar."
  },
  {
    "id": 6,
    "pregunta": "¿Cuál de las siguientes aplicaciones no es parte de la suite de aplicaciones de Odoo?",
    "opciones": [
      "A. Gestión de inventario",
      "B. Gestión de proyectos",
      "C. Gestión de compraventa",
      "D. Gestión de redes sociales"
    ],
    "respuesta_correcta": "D. Gestión de redes sociales",
    "explicacion": "Inventario, Proyectos y Compras o Ventas son aplicaciones que cubren operaciones de la empresa. Odoo también dispone de Marketing Social en versiones que ofrecen esa aplicación. Por ejemplo, su documentación de Odoo 18 muestra cómo programar publicaciones en redes. La lista disponible depende de la versión y la edición."
  },
  {
    "id": 7,
    "pregunta": "En Odoo, las secuencias se componen de:",
    "opciones": [
      "A. Un prefijo, un elemento de relleno, un contador y un sufijo",
      "B. Un prefijo, un contador y un sufijo",
      "C. Un prefijo, un elemento de relleno y un sufijo",
      "D. Un prefijo, un elemento de relleno y un número consecutivo"
    ],
    "respuesta_correcta": "A. Un prefijo, un elemento de relleno, un contador y un sufijo",
    "explicacion": "Una secuencia combina un contador con el formato de su salida. Por ejemplo, con prefijo PED-, relleno de cuatro dígitos, contador 23 y sufijo -A se obtiene PED-0023-A. El contador aporta el valor y el relleno añade ceros hasta alcanzar la longitud configurada."
  },
  {
    "id": 8,
    "pregunta": "¿Cuál es el primer paso para la implantación exitosa de un sistema de ERP?",
    "opciones": [
      "A. Realizar una auditoría económica de la organización",
      "B. Definir los objetivos y requerimientos del sistema",
      "C. Instalar el software sin realizar ningún análisis previo",
      "D. Definir los costes asociados a la instalación"
    ],
    "respuesta_correcta": "B. Definir los objetivos y requerimientos del sistema",
    "explicacion": "Primero se definen los objetivos y requisitos para saber qué problema debe resolver el ERP. Si el objetivo es reducir errores de inventario, un requisito puede ser registrar cada movimiento con su almacén y fecha. Estos criterios guían la elección del sistema y las pruebas de implantación."
  },
  {
    "id": 9,
    "pregunta": "¿Cuál es la función del archivo init.py en un módulo de Odoo?",
    "opciones": [
      "A. Inicializar el módulo y cargar los archivos necesarios",
      "B. Definir las vistas y los modelos del módulo",
      "C. Ejecutar funciones adicionales al cargar el módulo",
      "D. Ninguna de las anteriores es correcta"
    ],
    "respuesta_correcta": "A. Inicializar el módulo y cargar los archivos necesarios",
    "explicacion": "El archivo se llama __init__.py en un módulo Python de Odoo. Importa los paquetes o archivos que deben cargarse, por ejemplo models y controllers. Los modelos y vistas se definen en sus propios archivos. El manifiesto declara los XML que debe cargar el módulo."
  },
  {
    "id": 10,
    "pregunta": "¿Cuál es la función principal de un usuario administrador en Odoo?",
    "opciones": [
      "A. Realizar tareas de contabilidad",
      "B. Crear y gestionar usuarios y permisos",
      "C. Desarrollar módulos personalizados",
      "D. Realizar tareas de marketing y ventas"
    ],
    "respuesta_correcta": "B. Crear y gestionar usuarios y permisos",
    "explicacion": "Un administrador gestiona las cuentas, los grupos y los permisos. Por ejemplo, puede asignar a una persona el grupo de Ventas para que gestione pedidos y dejar la contabilidad a otro equipo. La idea es conceder a cada usuario el acceso necesario para su función."
  },
  {
    "id": 11,
    "pregunta": "¿Cuáles son los dos ficheros principales para el funcionamiento de un módulo?",
    "opciones": [
      "A. init.py y manifest.py",
      "B. _init.py y _manifest.py",
      "C. _init_.py y _manifest_.py",
      "D. init_.py y manifest_.py"
    ],
    "respuesta_correcta": "C. _init_.py y _manifest_.py",
    "explicacion": "En un módulo Python de Odoo, los nombres reales llevan dos guiones bajos a cada lado: __init__.py y __manifest__.py. El primero carga los componentes Python del módulo. El segundo describe el módulo y declara sus dependencias y archivos de datos."
  },
  {
    "id": 12,
    "pregunta": "¿Para qué sirve el comando Scaffold en Odoo?",
    "opciones": [
      "A. Este comando no existe",
      "B. Para crear la estructura básica de un módulo en Odoo",
      "C. Para dar permisos de super usuario",
      "D. Para crear un nuevo modelo"
    ],
    "respuesta_correcta": "B. Para crear la estructura básica de un módulo en Odoo",
    "explicacion": "El comando scaffold genera un punto de partida para un módulo. Por ejemplo, crea un manifiesto, archivos de inicialización y carpetas que puedes completar con modelos y vistas. El código de negocio y los permisos específicos se configuran después."
  },
  {
    "id": 13,
    "pregunta": "¿Para qué sirve el md5, Message-Digest Algorithm?",
    "opciones": [
      "A. Es un paso necesario para configurar los mensajes como IMAP en los correos de Odoo",
      "B. El algoritmo de resumen del mensaje 5, es un algoritmo de encriptación de 128 bits",
      "C. Es un paso necesario para configurar los mensajes como POP en los correos de Odoo",
      "D. No tiene utilidad ya que es una tecnología obsoleta"
    ],
    "respuesta_correcta": "B. El algoritmo de resumen del mensaje 5, es un algoritmo de encriptación de 128 bits",
    "explicacion": "MD5 calcula un resumen de 128 bits a partir de datos de entrada. Es una función hash, no un algoritmo de cifrado. Por ejemplo, puede producir una huella de un archivo para una comprobación no criptográfica, pero sus colisiones conocidas impiden usarlo para proteger la integridad frente a manipulaciones."
  },
  {
    "id": 14,
    "pregunta": "¿Qué afirmación respecto a ORM son correctas?",
    "opciones": [
      "A. Son las siglas Object Relational Mapping",
      "B. Odoo es un sistema ORM",
      "C. Vincula la base de datos a la entidad para asociarlos automáticamente",
      "D. Todas son correctas"
    ],
    "respuesta_correcta": "D. Todas son correctas",
    "explicacion": "ORM significa Object Relational Mapping, o mapeo objeto-relacional. Odoo incluye un ORM que asocia modelos Python con registros de base de datos. Por ejemplo, puedes modificar el nombre de un contacto mediante su modelo y dejar que el ORM traduzca la operación a la base de datos."
  },
  {
    "id": 15,
    "pregunta": "¿Qué afirmaciones de las siguientes son verdaderas respecto a Nginx?",
    "opciones": [
      "A. Es un proxy inverso",
      "B. Es de software libre",
      "C. Es el más recomendado para Odoo",
      "D. Todas las anteriores son correctas"
    ],
    "respuesta_correcta": "D. Todas las anteriores son correctas",
    "explicacion": "Nginx es software libre que puede actuar como proxy inverso delante de Odoo. Por ejemplo, recibe las solicitudes HTTPS y las reenvía al servidor de la aplicación. La documentación de Odoo muestra Nginx en ejemplos de despliegue. La herramienta adecuada depende de la infraestructura."
  },
  {
    "id": 16,
    "pregunta": "¿Qué afirmaciones son ciertas acerca de los informes en Odoo?",
    "opciones": [
      "A. Se encuentras normalmente alojados en la carpeta reports",
      "B. Se usa el lenguaje Qweb",
      "C. Han de estar declarados en el fichero _manifest_.py",
      "D. Todas son correctas"
    ],
    "respuesta_correcta": "D. Todas son correctas",
    "explicacion": "Odoo usa plantillas QWeb para generar informes, como una factura en PDF. Los ficheros pueden organizarse en una carpeta dedicada a informes y se incluyen en el apartado data de __manifest__.py para que Odoo los cargue si forman parte del módulo."
  },
  {
    "id": 17,
    "pregunta": "¿Qué afirmaciones son ciertos respecto a la gestión de accesos a las vistas?",
    "opciones": [
      "A. Se debe añadir una línea en el fichero security.xml para cada grupo de usuario al que se permite el acceso",
      "B. Se debe añadir una línea en el fichero _init.pyp ara cada grupo de usuario al que se permite el acceso",
      "C. Los permisos de cada grupo se definen en un fichero xml",
      "D. Se debe añadir una línea en el fichero _init.py así como en el security.xml para cada grupo de usuario al que se permite el acceso"
    ],
    "respuesta_correcta": "A. Se debe añadir una línea en el fichero security.xml para cada grupo de usuario al que se permite el acceso",
    "explicacion": "Los grupos se pueden declarar como registros en un XML de seguridad y referenciar desde las vistas o elementos que deban mostrarse a ese grupo. Por ejemplo, puedes reservar un botón para responsables de compras. Para proteger los datos también hacen falta los permisos de modelo y las reglas de registro que correspondan."
  },
  {
    "id": 18,
    "pregunta": "¿Qué beneficios puede aportar un sistema de ERP a una empresa?",
    "opciones": [
      "A. Mayor eficiencia operativa y reducción de costos",
      "B. Incremento de los conflictos internos y disminución de la productividad",
      "C. Aumento de la burocracia y pérdida de información importante",
      "D. Menor impacto en las redes sociales"
    ],
    "respuesta_correcta": "A. Mayor eficiencia operativa y reducción de costos",
    "explicacion": "Un ERP puede reducir trabajo duplicado porque varios departamentos usan datos conectados. Por ejemplo, un pedido confirmado puede reservar existencias y alimentar la facturación sin volver a escribir los datos. El ahorro depende de cómo se configuren los procesos y de la calidad de la implantación."
  },
  {
    "id": 19,
    "pregunta": "¿Qué comando podemos usar para realizar copias de seguridad de un ERP?",
    "opciones": [
      "A. pgAdmin4",
      "B. pg_dump",
      "C. cron",
      "D. dump_pg"
    ],
    "respuesta_correcta": "B. pg_dump",
    "explicacion": "pg_dump exporta una base de datos PostgreSQL para poder restaurarla más tarde. En una instalación de Odoo, eso protege los datos de la base. Si existen adjuntos guardados en el filestore, una copia completa también debe incluir ese almacén de archivos."
  },
  {
    "id": 20,
    "pregunta": "¿Qué directorio básico de Odoo contiene archivos xml y csv que definen permisos de los grupos y reglas de seguridad?",
    "opciones": [
      "A. Security/",
      "B. Report/",
      "C. Controllers/",
      "D. Views/"
    ],
    "respuesta_correcta": "A. Security/",
    "explicacion": "La carpeta security suele reunir la configuración de acceso de un módulo. Por ejemplo, el XML puede declarar grupos y reglas de registro y el CSV puede indicar qué grupos pueden leer, crear, editar o eliminar registros de un modelo."
  },
  {
    "id": 21,
    "pregunta": "¿Qué es BPR?",
    "opciones": [
      "A. Ingeniería de procesos de negocios en donde se evalúan los procesos de negocios implantados en una empresa",
      "B. Es un concepto de inteligencia de negocio para definir los KPI",
      "C. Es un proceso de auditoria informática para definir los accesos a los diferentes módulos y vistas de Odoo",
      "D. Es la mejora de procesos sólo aplicable a el departamento de facturación"
    ],
    "respuesta_correcta": "A. Ingeniería de procesos de negocios en donde se evalúan los procesos de negocios implantados en una empresa",
    "explicacion": "BPR significa Business Process Reengineering, o reingeniería de procesos de negocio. Analiza cómo se trabaja y rediseña procesos para lograr mejoras de fondo. Por ejemplo, puede sustituir varias aprobaciones manuales de compras por un flujo único definido según importe y responsabilidad."
  },
  {
    "id": 22,
    "pregunta": "¿Qué es un proxy inverso?",
    "opciones": [
      "A. Una biblioteca para Python",
      "B. Un servicio intermediario entre solicitudes cliente y servidores",
      "C. Un modelo de programación",
      "D. Es un algoritmo de encriptación"
    ],
    "respuesta_correcta": "B. Un servicio intermediario entre solicitudes cliente y servidores",
    "explicacion": "Un proxy inverso recibe solicitudes dirigidas a un servicio y las envía al servidor que las procesa. Por ejemplo, Nginx puede recibir una conexión HTTPS y reenviar la petición a Odoo. Desde el navegador se ve el punto de entrada público, mientras los servidores internos quedan detrás."
  },
  {
    "id": 23,
    "pregunta": "¿Qué es Werkzeug?",
    "opciones": [
      "A. Biblioteca para Python de utilidades WSGI que por lo general intermedia entre servidores web y scripts de Python",
      "B. Biblioteca de Pyton para la personalización de informes",
      "C. Herramienta para la creación de páginas web con tecnología Odoo",
      "D. Es un modulo especifico de la parte de contabilidad"
    ],
    "respuesta_correcta": "A. Biblioteca para Python de utilidades WSGI que por lo general intermedia entre servidores web y scripts de Python",
    "explicacion": "Werkzeug es una biblioteca de utilidades para aplicaciones web Python que usan WSGI, la interfaz entre el servidor y la aplicación. Por ejemplo, ofrece objetos para leer una solicitud HTTP y construir su respuesta. Odoo aprovecha utilidades de esa biblioteca en su capa web."
  },
  {
    "id": 24,
    "pregunta": "¿Qué fichero de Odoo contiene metadatos y declaración de ficheros xml que deben ser cargador?",
    "opciones": [
      "A. __init__.py",
      "B. __manifest__.py",
      "C. Models.py",
      "D. Cualquiera de las anteriores"
    ],
    "respuesta_correcta": "B. __manifest__.py",
    "explicacion": "__manifest__.py contiene metadatos de un módulo, como su nombre, versión y dependencias. También indica en data los archivos que debe cargar Odoo, por ejemplo views/pedido.xml. __init__.py se utiliza para importar código Python del módulo."
  },
  {
    "id": 25,
    "pregunta": "Algunos de los departamentos que utilizan ERP son:",
    "opciones": [
      "A. Contabilidad, finanzas y marketing.",
      "B. Recursos humanos y CRM.",
      "C. Gestión de almacén, de la producción y de proyectos.",
      "D. Todas son correctas."
    ],
    "respuesta_correcta": "D. Todas son correctas.",
    "explicacion": "Un ERP conecta operaciones de distintos departamentos. Por ejemplo, una venta puede afectar al almacén, generar una factura para Contabilidad y actualizar el historial del cliente. Compras, Proyectos, Recursos Humanos y Producción también pueden tener módulos que compartan información."
  },
  {
    "id": 26,
    "pregunta": "El almacén masivo de datos altamente estructurado es:",
    "opciones": [
      "A. OLAP.",
      "B. DataWareHouse.",
      "C. DataMining.",
      "D. KPI."
    ],
    "respuesta_correcta": "B. DataWareHouse.",
    "explicacion": "Un almacén de datos, o data warehouse, integra información organizada para analizarla. Por ejemplo, puede reunir años de ventas de varias tiendas y permitir compararlas por mes. OLAP es una forma de analizar los datos, y un KPI es un indicador usado para medir resultados."
  },
  {
    "id": 27,
    "pregunta": "El archivo XML corresponde, dentro del Modelo Vista Controlador, al:",
    "opciones": [
      "A. Modelo.",
      "B. Vista.",
      "C. Controlador.",
      "D. Todas las anteriores son incorrectas."
    ],
    "respuesta_correcta": "B. Vista.",
    "explicacion": "En Odoo, una vista puede definirse en XML para indicar cómo se muestran los campos. Por ejemplo, una vista de formulario ordena nombre, teléfono y correo de un contacto. XML también sirve para declarar otros registros, así que un archivo XML no siempre es una vista."
  },
  {
    "id": 28,
    "pregunta": "El CRM está orientado a:",
    "opciones": [
      "A. La empresa.",
      "B. Las ventas.",
      "C. El cliente.",
      "D. Todas son correctas."
    ],
    "respuesta_correcta": "C. El cliente.",
    "explicacion": "Un CRM organiza la relación con el cliente antes, durante y después de una venta. Por ejemplo, registra el contacto, el seguimiento de una oportunidad y las conversaciones con el equipo comercial. Las ventas forman parte de esa relación, que tiene al cliente como eje."
  },
  {
    "id": 29,
    "pregunta": "El lenguaje utilizado en el producto Odoo es:",
    "opciones": [
      "A. Python.",
      "B. PHP.",
      "C. Java.",
      "D. C++."
    ],
    "respuesta_correcta": "A. Python.",
    "explicacion": "Python es el lenguaje principal del servidor de Odoo. Por ejemplo, sus modelos de negocio y controladores HTTP se programan en Python. También intervienen XML en muchas vistas, JavaScript en el cliente web y PostgreSQL para almacenar los datos."
  },
  {
    "id": 30,
    "pregunta": "En cuanto a los modelos de Odoo, ¿Qué tipo de campo relacional tienen una relación bidireccional de muchos a muchos?",
    "opciones": [
      "A. Many2one",
      "B. Many2two",
      "C. One2many",
      "D. Many2many"
    ],
    "respuesta_correcta": "D. Many2many",
    "explicacion": "Many2many representa una relación de muchos a muchos. Por ejemplo, una tarea admite varias etiquetas y una etiqueta puede pertenecer a varias tareas. Odoo guarda los enlaces en una tabla de relación. Para navegar en ambos sentidos desde los modelos se pueden definir campos correspondientes."
  },
  {
    "id": 31,
    "pregunta": "Indica cuál de las siguientes afirmaciones acerca de los campos calculados es verdadera:",
    "opciones": [
      "A. Deben ser refrescados en las vistas",
      "B. Se deben de construir mediante métodos",
      "C. Se deben de construir mediante funciones",
      "D. Todas las anteriores son incorrectas."
    ],
    "respuesta_correcta": "B. Se deben de construir mediante métodos",
    "explicacion": "Un campo calculado usa compute para señalar el método que lo obtiene. Por ejemplo, un método puede asignar el total multiplicando cantidad por precio. Con @api.depends puedes indicar que los cambios en esos campos hacen necesario recalcular el resultado."
  },
  {
    "id": 32,
    "pregunta": "La aplicación de contabilidad permite controlar:",
    "opciones": [
      "A. Liquidación de impuestos.",
      "B. Planificación anticipada de inversiones y pagos.",
      "C. Conocer la situación económica y financiera en tiempo real.",
      "D. Todas son correctas."
    ],
    "respuesta_correcta": "D. Todas son correctas.",
    "explicacion": "La contabilidad de un ERP reúne ingresos, gastos, pagos e impuestos. Por ejemplo, los registros de ventas alimentan el informe fiscal y el saldo pendiente de cobro ayuda a planificar pagos. Los informes reflejan la información registrada y dependen de que esté al día."
  },
  {
    "id": 33,
    "pregunta": "¿Qué directorio básico de Odoo contiene archivos xml y csv que definen permisos de los grupos y reglas de seguridad?",
    "opciones": [
      "A. Report/",
      "B. Security/",
      "C. Controllers/",
      "D. Views/"
    ],
    "respuesta_correcta": "B. Security/",
    "explicacion": "En un módulo de Odoo se suele usar security/ para reunir los archivos de acceso. Por ejemplo, un XML puede crear un grupo y un CSV asignarle permisos sobre pedidos. Los controladores web y las definiciones de vistas se organizan por separado."
  },
  {
    "id": 34,
    "pregunta": "La aplicación de análisis de planificación y parte de horas permite:",
    "opciones": [
      "A. Automatizar el proceso de compra y confirmar los documentos recibidos",
      "B. Gestionar en tiempo real el personal de una empresa",
      "C. Registrar el tiempo y una descripción de las acciones realizadas",
      "D. Todas son correctas"
    ],
    "respuesta_correcta": "C. Registrar el tiempo y una descripción de las acciones realizadas",
    "explicacion": "Un parte de horas registra cuánto tiempo se dedicó a una tarea y qué trabajo se hizo. Por ejemplo, una persona puede anotar dos horas de revisión de un pedido, vinculadas a un proyecto. Esa información permite hacer seguimiento y, si procede, preparar la facturación."
  },
  {
    "id": 35,
    "pregunta": "La prueba de rendimiento en paralelo consiste en:",
    "opciones": [
      "A. Probar el nuevo ERP junto con una simulación en paralelo",
      "B. Comprobar si existen disconformidades entre el ERP viejo y el nuevo",
      "C. Bloquear el viejo ERP y empezar a funcionar con el nuevo sistema",
      "D. Las opciones anteriores son falsas"
    ],
    "respuesta_correcta": "B. Comprobar si existen disconformidades entre el ERP viejo y el nuevo",
    "explicacion": "En una prueba en paralelo, el ERP anterior y el nuevo procesan operaciones comparables durante un periodo. Por ejemplo, ambos calculan los totales de un conjunto de facturas. Comparar los resultados permite localizar diferencias antes de pasar al nuevo sistema."
  },
  {
    "id": 36,
    "pregunta": "Los objetos Python corresponden, dentro del Modelo Vista Controlador, al:",
    "opciones": [
      "A. Modelo.",
      "B. Vista.",
      "C. Controlador.",
      "D. Todas son correctas."
    ],
    "respuesta_correcta": "C. Controlador.",
    "explicacion": "Un controlador de Odoo puede ser una clase Python que recibe una solicitud web y decide cómo responder. Por ejemplo, sus rutas piden datos al modelo y devuelven una página. Los modelos de Odoo también se definen con clases Python. La responsabilidad de la clase es lo que determina su papel en MVC."
  },
  {
    "id": 37,
    "pregunta": "Los enfoques para definir los requisitos son:",
    "opciones": [
      "A. Dirigido al producto y dirigido al usuario",
      "B. Dirigido al desarrollo y dirigido a una solución existente",
      "C. Funcionales y no funcionales",
      "D. Dirigido a objetivos y dirigido al desempeño"
    ],
    "respuesta_correcta": "A. Dirigido al producto y dirigido al usuario",
    "explicacion": "Un enfoque dirigido al producto parte de las capacidades que debe ofrecer el sistema. Uno dirigido al usuario parte de las tareas y necesidades de quien lo usa. Por ejemplo, «exportar un CSV» describe una capacidad y «conciliar ventas cada viernes» expresa una necesidad de trabajo."
  },
  {
    "id": 38,
    "pregunta": "Señala la opción correcta:",
    "opciones": [
      "A. En Odoo, cualquier dato es accesible a través de modelos",
      "B. Cada modelo es un objeto que contiene información descriptiva en campos",
      "C. Existen tres tipos de modelos: Model, Transitorio y Abstracto",
      "D. Todas son correctas"
    ],
    "respuesta_correcta": "D. Todas son correctas",
    "explicacion": "En Odoo, los modelos describen datos y operaciones mediante campos y métodos. Model se usa para registros persistentes, TransientModel para datos temporales de asistentes y AbstractModel para compartir lógica entre otros modelos. Por ejemplo, un asistente puede usar TransientModel para guardar opciones durante su ejecución."
  },
  {
    "id": 39,
    "pregunta": "Marca la opción falsa sobre las secuencias en Odoo:",
    "opciones": [
      "A. Una secuencia en Odoo es un contador secuencial automático",
      "B. Los campos de secuencia permiten numerar cualquier entidad",
      "C. Las secuencias en Odoo generan automáticamente un número consecutivo",
      "D. Las secuencias se componen únicamente de un prefijo y un elemento de relleno"
    ],
    "respuesta_correcta": "D. Las secuencias se componen únicamente de un prefijo y un elemento de relleno",
    "explicacion": "El prefijo y el relleno solo determinan la forma del identificador. El contador da el valor que cambia y puede añadirse un sufijo. Por ejemplo, en FAC-0007 el 7 procede del contador y los ceros completan el ancho configurado. Por eso la afirmación que limita la secuencia a prefijo y relleno es falsa."
  },
  {
    "id": 40,
    "pregunta": "Las vistas son, en Odoo, objetos de:",
    "opciones": [
      "A. ir.ui.menu",
      "B. ir.ui.view",
      "C. ui.ir.view",
      "D. ir_ui_view"
    ],
    "respuesta_correcta": "B. ir.ui.view",
    "explicacion": "ir.ui.view es el modelo que registra las definiciones de vista. Por ejemplo, contiene el XML que describe qué campos se ven en el formulario de un contacto. ir.ui.menu define entradas de navegación. ir_ui_view corresponde a la forma habitual del nombre de tabla, no al identificador del modelo."
  },
  {
    "id": 41,
    "pregunta": "Algunos de los beneficios de las mejoras de las operaciones comerciales son:",
    "opciones": [
      "A. Aumentar las ventas y reducir los costes.",
      "B. Suprimir las actividades innecesarias.",
      "C. Facilitar las tareas cotidianas y mecanizar las actividades.",
      "D. Todas son correctas."
    ],
    "respuesta_correcta": "D. Todas son correctas.",
    "explicacion": "Mejorar una operación comercial significa revisar cómo se realiza el trabajo para aportar más valor con menos esfuerzo y menos errores. Eliminar pasos que no son necesarios reduce costes y tiempos; automatizar tareas repetitivas facilita el trabajo cotidiano; y una atención más rápida y consistente puede favorecer las ventas. Estas mejoras deben medirse con indicadores para comprobar que realmente benefician al negocio y a sus clientes."
  },
  {
    "id": 42,
    "pregunta": "El acrónimo OAS corresponde con el término:",
    "opciones": [
      "A. Sistema de gestión documental.",
      "B. Sistema de automatización de oficinas.",
      "C. Sistema de gestión de contenidos.",
      "D. Sistema de información geográfica."
    ],
    "respuesta_correcta": "B. Sistema de automatización de oficinas.",
    "explicacion": "OAS procede de Office Automation Systems. Estos sistemas apoyan el trabajo administrativo mediante herramientas como correo, calendarios, edición de documentos, hojas de cálculo, comunicaciones y flujos de aprobación. Pueden incluir funciones documentales, pero su alcance es más amplio que almacenar y organizar archivos: buscan automatizar y coordinar las tareas habituales de una oficina."
  },
  {
    "id": 43,
    "pregunta": "El acrónimo TPS corresponde con el término:",
    "opciones": [
      "A. Sistemas de procesamiento de transacciones.",
      "B. Sistemas de información ejecutiva.",
      "C. Sistemas de información de gestión.",
      "D. Sistemas de gestión por procesos comerciales."
    ],
    "respuesta_correcta": "A. Sistemas de procesamiento de transacciones.",
    "explicacion": "TPS significa Transaction Processing Systems. Registra y procesa operaciones rutinarias del nivel operativo, como ventas, cobros, pedidos, reservas o movimientos de inventario. Debe manejar los datos con rapidez, precisión y fiabilidad porque sus resultados alimentan otros sistemas de la empresa. Una transacción representa una unidad de actividad empresarial, no únicamente una operación bancaria."
  },
  {
    "id": 44,
    "pregunta": "El CRM está orientado a:",
    "opciones": [
      "A. La empresa.",
      "B. Las ventas.",
      "C. El cliente.",
      "D. Todas son correctas."
    ],
    "respuesta_correcta": "C. El cliente.",
    "explicacion": "CRM significa Customer Relationship Management y sitúa al cliente en el centro de la relación comercial. Reúne información sobre contactos, comunicaciones, oportunidades, compras y servicio para ofrecer una atención coherente y comprender mejor cada relación. Aunque ayuda directamente a ventas, marketing y soporte, su finalidad no es solo vender: también busca captar, atender y fidelizar clientes."
  },
  {
    "id": 45,
    "pregunta": "El nivel de operaciones que recopila diversos datos proporcionados por los propios procesos operativos de una empresa, elaborando estadísticas, informes, gráficos, etc., reflejando las actividades generales de una empresa es:",
    "opciones": [
      "A. MIS.",
      "B. ERP.",
      "C. EIS.",
      "D. BSC."
    ],
    "respuesta_correcta": "A. MIS.",
    "explicacion": "MIS significa Management Information System o sistema de información de gestión. Recoge datos generados por las operaciones y los convierte en informes, estadísticas y gráficos periódicos que ayudan a supervisar la actividad y tomar decisiones de gestión. Mientras un TPS registra cada operación, el MIS resume y organiza esos registros para ofrecer una visión útil del funcionamiento de la empresa."
  },
  {
    "id": 46,
    "pregunta": "El nivel de operaciones que se utiliza como herramienta de control para rastrear qué tan bien se están logrando los objetivos por parte de las diferentes áreas de negocio de una empresa es:",
    "opciones": [
      "A. Sistemas de información ejecutiva.",
      "B. Sistemas de información de gestión.",
      "C. Cuadro de mando integral.",
      "D. Sistemas de gestión por procesos de negocio."
    ],
    "respuesta_correcta": "C. Cuadro de mando integral.",
    "explicacion": "El cuadro de mando integral traduce la estrategia en objetivos e indicadores que permiten comprobar el avance de la organización. Combina distintas perspectivas, como resultados financieros, clientes, procesos internos y aprendizaje o crecimiento. De este modo, cada área puede relacionar sus medidas con los objetivos generales y detectar desviaciones antes de que se conviertan en problemas mayores."
  },
  {
    "id": 47,
    "pregunta": "Las funciones principales de un CRM son:",
    "opciones": [
      "A. Recopilar y estructurar toda la información acerca de los clientes.",
      "B. Clasificar a los clientes según diferentes características y gestionar las oportunidades de venta.",
      "C. Realizar el seguimiento de las operaciones y del personal de ventas.",
      "D. Todas son correctas."
    ],
    "respuesta_correcta": "D. Todas son correctas.",
    "explicacion": "Un CRM centraliza la información de los clientes para que las áreas autorizadas trabajen con una visión común. Permite segmentar contactos, registrar oportunidades, planificar seguimientos y analizar la actividad comercial. También ayuda a coordinar al equipo de ventas y a mantener el historial de cada relación. La información debe mantenerse actualizada y protegerse mediante permisos adecuados."
  },
  {
    "id": 48,
    "pregunta": "Las siglas ERP corresponden con:",
    "opciones": [
      "A. Sistemas de información ejecutiva.",
      "B. Sistemas de colaboración empresarial.",
      "C. Sistemas de gestión por procesos de negocio.",
      "D. Ninguna es correcta."
    ],
    "respuesta_correcta": "B. Sistemas de colaboración empresarial.",
    "explicacion": "Los sistemas de colaboración empresarial facilitan que equipos y áreas compartan información, coordinen tareas y trabajen sobre objetivos comunes mediante mensajería, espacios compartidos, videoconferencia o gestión colaborativa. En la terminología técnica habitual, esta categoría suele aparecer como ECS, mientras que ERP significa Enterprise Resource Planning o planificación de recursos empresariales. Conviene distinguir ambos acrónimos al consultar documentación profesional."
  },
  {
    "id": 49,
    "pregunta": "Las soluciones verticales son soluciones desarrolladas de forma:",
    "opciones": [
      "A. General.",
      "B. Concreta.",
      "C. Abstracta.",
      "D. Superficial."
    ],
    "respuesta_correcta": "B. Concreta.",
    "explicacion": "Una solución vertical se diseña para un sector o actividad concreta, por ejemplo sanidad, hostelería, logística o educación. Incluye procesos, vocabulario y requisitos propios de ese ámbito, por lo que suele necesitar menos adaptación inicial. En cambio, una solución horizontal ofrece funciones generales que pueden utilizar organizaciones de sectores muy diferentes."
  },
  {
    "id": 50,
    "pregunta": "Los pilares de la gestión empresarial eficaz se basan en:",
    "opciones": [
      "A. Los procesos de negocio.",
      "B. Los flujos de datos.",
      "C. La información.",
      "D. Todas son correctas."
    ],
    "respuesta_correcta": "D. Todas son correctas.",
    "explicacion": "Los procesos describen cómo se realiza el trabajo, los flujos de datos muestran cómo circulan los registros entre actividades y sistemas, y la información aporta significado para controlar y decidir. Los tres elementos están relacionados: un proceso bien definido necesita datos fiables, y esos datos deben transformarse en información útil. Mejorar solo uno sin considerar los demás puede trasladar el problema a otra parte de la organización."
  },
  {
    "id": 51,
    "pregunta": "Algunas de las funciones del sistema informático integrado ERP son:",
    "opciones": [
      "A. Autorizar procesos y proporcionar información a los gerentes para la toma de decisiones.",
      "B. Compartir información entre departamentos y administrar flujos de trabajo.",
      "C. Suprimir las actividades innecesarias y mejorar los procesos.",
      "D. Todas son correctas."
    ],
    "respuesta_correcta": "D. Todas son correctas.",
    "explicacion": "Un ERP integra procesos y datos de distintas áreas para que la organización trabaje con información coherente. Puede aplicar permisos y circuitos de aprobación, proporcionar informes para decidir, compartir datos entre departamentos y automatizar flujos de trabajo. Al evitar registros duplicados y pasos manuales innecesarios, también ayuda a simplificar y mejorar los procesos. Su valor depende de una configuración alineada con el funcionamiento real de la empresa."
  },
  {
    "id": 52,
    "pregunta": "Algunos de los departamentos que utilizan ERP son:",
    "opciones": [
      "A. Contabilidad, finanzas y marketing.",
      "B. Recursos humanos y CRM.",
      "C. Gestión de almacén, de la producción y de proyectos.",
      "D. Todas son correctas."
    ],
    "respuesta_correcta": "D. Todas son correctas.",
    "explicacion": "Un ERP puede dar soporte a contabilidad, finanzas, recursos humanos, compras, ventas, marketing, almacén, producción y proyectos. CRM no es un departamento, sino una función o sistema para gestionar relaciones con clientes, pero puede estar integrado con las áreas comerciales del ERP. La integración permite que una operación, como una venta, actualice de forma coordinada existencias, facturación y contabilidad."
  },
  {
    "id": 53,
    "pregunta": "El almacén masivo de datos altamente estructurado es:",
    "opciones": [
      "A. OLAP.",
      "B. Data Warehouse.",
      "C. Data Mining.",
      "D. KPI."
    ],
    "respuesta_correcta": "B. Data Warehouse.",
    "explicacion": "Un data warehouse reúne grandes volúmenes de datos procedentes de distintos sistemas, los integra y los organiza para análisis e informes. Suele conservar información histórica y estructurada que facilita comparar periodos y detectar tendencias. OLAP es una tecnología de análisis multidimensional que puede trabajar sobre esos datos; data mining busca patrones y relaciones; y un KPI es un indicador utilizado para medir rendimiento."
  },
  {
    "id": 54,
    "pregunta": "El ERP surgió en:",
    "opciones": [
      "A. 1980.",
      "B. 1990.",
      "C. 2000.",
      "D. 2010."
    ],
    "respuesta_correcta": "B. 1990.",
    "explicacion": "El término ERP comenzó a utilizarse alrededor de 1990 para describir sistemas que ampliaban la planificación de materiales y producción hacia una gestión integrada de toda la empresa. Sus antecedentes se encuentran en MRP y MRP II, desarrollados en décadas anteriores. Durante los años noventa se extendieron los ERP con módulos de finanzas, recursos humanos, distribución, fabricación y otras áreas conectadas mediante datos comunes."
  },
  {
    "id": 55,
    "pregunta": "El lenguaje utilizado en el producto Odoo es:",
    "opciones": [
      "A. Python.",
      "B. PHP.",
      "C. Java.",
      "D. C++."
    ],
    "respuesta_correcta": "A. Python.",
    "explicacion": "Odoo utiliza Python en su framework de servidor para definir modelos, reglas de negocio, controladores y módulos. Su arquitectura también emplea otras tecnologías: PostgreSQL para la base de datos, XML para numerosos archivos de datos y vistas, y JavaScript para el cliente web. Por eso, Python es el lenguaje principal del backend, aunque una solución completa de Odoo no está formada exclusivamente por código Python."
  },
  {
    "id": 56,
    "pregunta": "El módulo en el que uno o más módulos contienen la inteligencia del ERP para entregar la información solicitada por el usuario a través del módulo de cliente y que incluye el lenguaje de programación utilizado para desarrollar soluciones, bases de datos y DMBA es:",
    "opciones": [
      "A. Módulo cliente.",
      "B. Infraestructura distribuida de comunicaciones.",
      "C. Módulo servidor.",
      "D. Ninguna es correcta."
    ],
    "respuesta_correcta": "C. Módulo servidor.",
    "explicacion": "El módulo servidor ejecuta la lógica de negocio, procesa las solicitudes recibidas desde el cliente y coordina el acceso a la base de datos. Allí se aplican reglas, cálculos, permisos y operaciones que producen la información solicitada. El módulo cliente presenta la interfaz y recoge las acciones del usuario, mientras que la infraestructura de comunicaciones transporta los mensajes entre las distintas partes del sistema."
  },
  {
    "id": 57,
    "pregunta": "El tipo de licencia que consiste en el pago de una cuota recurrente que se emplea en el modelo SaaS es:",
    "opciones": [
      "A. Licencia perpetua.",
      "B. Open source.",
      "C. Suscripción.",
      "D. Ninguna es correcta."
    ],
    "respuesta_correcta": "C. Suscripción.",
    "explicacion": "En una suscripción se paga una cuota periódica para mantener el derecho de uso y acceder al servicio durante el periodo contratado. Es habitual en SaaS porque el proveedor aloja y mantiene la aplicación, aplica actualizaciones y presta el servicio de forma continua. Una licencia perpetua suele implicar un pago inicial por el derecho de uso de una versión, aunque el mantenimiento y las actualizaciones pueden contratarse aparte."
  },
  {
    "id": 58,
    "pregunta": "La característica que ocurre cuando los datos se registran una sola vez en una base de datos central accesible desde diferentes módulos, la información fluye entre ellos y las transacciones de un módulo se pueden reutilizar en otro módulo es:",
    "opciones": [
      "A. Integración.",
      "B. Modularidad.",
      "C. Propietario.",
      "D. Licencia gratuita."
    ],
    "respuesta_correcta": "A. Integración.",
    "explicacion": "La integración permite que los módulos compartan datos y procesos en lugar de mantener copias aisladas. Una venta puede generar información que después utilizan almacén, facturación, contabilidad y atención al cliente sin volver a introducirla. Esto reduce duplicidades y facilita una visión común de la empresa. La modularidad significa que el sistema se divide en áreas funcionales, pero es la integración la que conecta su información."
  },
  {
    "id": 59,
    "pregunta": "Las características principales de un ERP son:",
    "opciones": [
      "A. Modularidad.",
      "B. Integración.",
      "C. Exclusividad.",
      "D. A y B son correctas."
    ],
    "respuesta_correcta": "D. A y B son correctas.",
    "explicacion": "Un ERP es modular porque organiza sus capacidades en áreas como finanzas, ventas, compras, recursos humanos o producción. Al mismo tiempo es integrado, ya que esos módulos comparten datos y coordinan procesos. La empresa puede implantar los módulos que necesita sin perder la conexión entre ellos. La exclusividad no es una característica esencial: existen soluciones propietarias, abiertas, generales y especializadas por sector."
  },
  {
    "id": 60,
    "pregunta": "Los desarrollos realizados por una comunidad sin ánimo de lucro que surge de empresas que venden servicios especializados o módulos corresponden con la licencia de software:",
    "opciones": [
      "A. ERP open source.",
      "B. ERP gratuito.",
      "C. ERP propietario.",
      "D. A y B son correctas."
    ],
    "respuesta_correcta": "D. A y B son correctas.",
    "explicacion": "Una comunidad puede desarrollar un ERP cuyo código esté disponible con una licencia open source y ofrecer una edición sin coste de licencia, mientras empresas del ecosistema venden implantación, soporte, alojamiento o módulos adicionales. Open source y gratuito no significan exactamente lo mismo: una licencia abierta concede derechos para usar, estudiar, modificar y redistribuir el código, y el software abierto también puede comercializarse. El precio y las libertades de la licencia deben evaluarse por separado."
  },
  {
    "id": 61,
    "pregunta": "El archivo XML corresponde, dentro del Modelo Vista Controlador, al:",
    "opciones": [
      "A. Modelo.",
      "B. Vista.",
      "C. Controlador.",
      "D. Todas son correctas."
    ],
    "respuesta_correcta": "B. Vista.",
    "explicacion": "En Odoo, los archivos XML se utilizan para declarar la estructura visual de vistas como formularios, listas, búsquedas o menús. Esa definición indica qué campos se muestran y cómo se organizan en la interfaz. El modelo representa los datos y sus reglas, mientras que el controlador coordina las peticiones y la lógica de interacción."
  },
  {
    "id": 62,
    "pregunta": "El lenguaje de programación de Odoo es:",
    "opciones": [
      "A. Visual Basic.",
      "B. Python.",
      "C. Java.",
      "D. C++."
    ],
    "respuesta_correcta": "B. Python.",
    "explicacion": "Python es el lenguaje principal del servidor de Odoo y se utiliza para desarrollar modelos, lógica empresarial, controladores y extensiones. La plataforma también combina otras tecnologías: XML para datos y vistas, JavaScript para el cliente web y PostgreSQL para la persistencia. Por tanto, Python es la respuesta adecuada aunque el sistema completo utilice varios lenguajes y herramientas."
  },
  {
    "id": 63,
    "pregunta": "El módulo esencial para cualquier empresa es:",
    "opciones": [
      "A. Módulo de gestión de recursos humanos.",
      "B. Módulo de gestión de compra y venta.",
      "C. Módulo de gestión de marketing y publicidad.",
      "D. Todas son correctas."
    ],
    "respuesta_correcta": "B. Módulo de gestión de compra y venta.",
    "explicacion": "La compra y la venta conectan la entrada de productos o servicios con su comercialización y generan información que utilizan inventario, facturación y contabilidad. Por eso constituyen un flujo básico en la gestión empresarial. Recursos humanos y marketing pueden ser muy importantes, pero su necesidad y alcance dependen más del tamaño y la actividad de cada organización."
  },
  {
    "id": 64,
    "pregunta": "El proceso de instalación monopuesto es:",
    "opciones": [
      "A. Simple.",
      "B. Obsoleto.",
      "C. Multiusuario.",
      "D. Todas son correctas."
    ],
    "respuesta_correcta": "D. Todas son correctas.",
    "explicacion": "Una instalación monopuesto concentra los componentes en un único equipo, por lo que su puesta en marcha suele ser sencilla. Frente a despliegues cliente-servidor o cloud, se considera un modelo cada vez menos adecuado para organizaciones modernas. Aunque la instalación esté centralizada en una sola máquina, la aplicación de gestión puede admitir el acceso de varios usuarios según su configuración. Por ello se reúnen las tres características indicadas."
  },
  {
    "id": 65,
    "pregunta": "El tipo de módulo que controla la legalidad tributaria es:",
    "opciones": [
      "A. Módulo de gestión de procesos de fabricación.",
      "B. Módulo para la gestión de procesos de ventas y marketing.",
      "C. Módulo de gestión de procesos de recursos humanos.",
      "D. Módulo para la gestión de procesos financieros y contables."
    ],
    "respuesta_correcta": "D. Módulo para la gestión de procesos financieros y contables.",
    "explicacion": "El módulo financiero y contable registra facturas, cobros, pagos, asientos e impuestos, y aplica las reglas fiscales configuradas para la empresa. También genera informes y declaraciones a partir de esas operaciones. Los módulos de fabricación, marketing o recursos humanos gestionan otros procesos y pueden aportar datos, pero el control tributario se concentra en contabilidad y finanzas."
  },
  {
    "id": 66,
    "pregunta": "El tipo de módulo que controla la planificación de la producción es:",
    "opciones": [
      "A. Módulo de gestión de procesos de fabricación.",
      "B. Módulo para la gestión de procesos de ventas y marketing.",
      "C. Módulo de gestión de procesos de recursos humanos.",
      "D. Módulo para la gestión de procesos financieros y contables."
    ],
    "respuesta_correcta": "A. Módulo de gestión de procesos de fabricación.",
    "explicacion": "El módulo de fabricación organiza órdenes de producción, listas de materiales, recursos, centros de trabajo y fechas previstas. Con esa información puede planificar qué se fabrica, en qué cantidad y cuándo debe realizarse cada operación. Ventas puede originar la demanda e inventario aporta existencias, pero la planificación productiva corresponde al área de fabricación."
  },
  {
    "id": 67,
    "pregunta": "En el apartado de aplicaciones:",
    "opciones": [
      "A. Todos los módulos están descargados inicialmente.",
      "B. Todos los módulos se descargan poco a poco por decisión del usuario.",
      "C. Algunos módulos están descargados inicialmente, pero no todos.",
      "D. El usuario no puede acceder al control de descarga de módulos."
    ],
    "respuesta_correcta": "C. Algunos módulos están descargados inicialmente, pero no todos.",
    "explicacion": "Odoo incorpora una base de módulos disponibles desde la instalación, mientras que otras aplicaciones pueden instalarse después según las necesidades de la organización. El apartado Apps permite localizar, instalar, actualizar o desinstalar módulos cuando el usuario dispone de permisos suficientes. Además, una aplicación puede instalar dependencias necesarias para funcionar."
  },
  {
    "id": 68,
    "pregunta": "En la instalación de una solución cloud, si activamos el modo desarrollador en el menú de configuración:",
    "opciones": [
      "A. Activamos las herramientas de desarrollo indicadas para administradores.",
      "B. Activamos las herramientas de desarrollo indicadas para desarrolladores.",
      "C. Activamos las herramientas de desarrollo indicadas para administradores y desarrolladores.",
      "D. Ninguna es correcta."
    ],
    "respuesta_correcta": "C. Activamos las herramientas de desarrollo indicadas para administradores y desarrolladores.",
    "explicacion": "El modo desarrollador desbloquea herramientas técnicas para inspeccionar vistas, acciones, campos, filtros y otros elementos internos. Los desarrolladores las utilizan para crear o depurar personalizaciones, y los administradores para acceder a configuraciones avanzadas de la base de datos. Deben emplearse con cuidado porque permiten modificar aspectos que afectan al funcionamiento del sistema."
  },
  {
    "id": 69,
    "pregunta": "La base de datos que utiliza Odoo es:",
    "opciones": [
      "A. PostgreSQL.",
      "B. MongoDB.",
      "C. SQLite.",
      "D. Redis."
    ],
    "respuesta_correcta": "A. PostgreSQL.",
    "explicacion": "Odoo utiliza PostgreSQL como sistema de gestión de bases de datos relacional. Allí almacena registros empresariales, configuración, usuarios y metadatos de los módulos. El framework de Odoo incorpora un ORM que permite trabajar con modelos Python y transforma sus operaciones en consultas sobre PostgreSQL, manteniendo la lógica del programa separada del acceso SQL directo."
  },
  {
    "id": 70,
    "pregunta": "Los objetos Python corresponden, dentro del Modelo Vista Controlador, al:",
    "opciones": [
      "A. Modelo.",
      "B. Vista.",
      "C. Controlador.",
      "D. Todas son correctas."
    ],
    "respuesta_correcta": "C. Controlador.",
    "explicacion": "El controlador coordina la interacción: recibe una petición o acción, ejecuta la lógica necesaria y prepara la respuesta que se mostrará mediante una vista. En Odoo esta parte se implementa con objetos y métodos Python, mientras que las vistas se declaran principalmente en XML. Así se separa la presentación visual de la lógica que dirige el flujo de la aplicación."
  },
  {
    "id": 71,
    "pregunta": "Dentro de los servicios profesionales de las empresas, indica la respuesta correcta:",
    "opciones": [
      "A. La heterogeneidad nunca está estandarizada, ya que el cliente nunca la valora",
      "B. La inseparabilidad sí se puede separar",
      "C. La fiabilidad no se puede tocar ni manipular",
      "D. Los perecederos sí se pueden almacenar y aprovisionar"
    ],
    "respuesta_correcta": "C. La fiabilidad no se puede tocar ni manipular",
    "explicacion": "Un servicio profesional no es un objeto físico que pueda tocarse, examinarse o almacenarse antes de contratarlo. El cliente evalúa elementos como la experiencia, la reputación y los resultados obtenidos. Las demás afirmaciones contradicen características habituales de los servicios: varían según quién los presta, producción y consumo están relacionados y la capacidad no utilizada no se almacena."
  },
  {
    "id": 72,
    "pregunta": "En la aplicación de contactos, se pueden crear los grupos:",
    "opciones": [
      "A. Rango de cliente y rango de proveedor",
      "B. Es un cliente y es un proveedor",
      "C. Rango de empleado y rango de cliente",
      "D. Es un empleado y es un cliente"
    ],
    "respuesta_correcta": "A. Rango de cliente y rango de proveedor",
    "explicacion": "La ficha de contacto puede reflejar la relación comercial de una empresa o persona con la organización. Los rangos de cliente y proveedor permiten clasificar esa relación según las operaciones realizadas y facilitan localizar contactos, completar documentos y aplicar los flujos comerciales adecuados."
  },
  {
    "id": 73,
    "pregunta": "La aplicación de análisis de planificación y parte de horas permite:",
    "opciones": [
      "A. Automatizar el proceso de compra y confirmar los documentos recibidos",
      "B. Gestionar en tiempo real el personal de una empresa",
      "C. Registrar el tiempo y una descripción de las acciones realizadas",
      "D. Todas son correctas"
    ],
    "respuesta_correcta": "C. Registrar el tiempo y una descripción de las acciones realizadas",
    "explicacion": "Los partes de horas registran cuánto tiempo se dedica a una tarea, proyecto o cliente y permiten añadir una descripción del trabajo realizado. Esa información sirve para comparar planificación y ejecución, analizar costes, justificar el trabajo y facturar servicios basados en tiempo."
  },
  {
    "id": 74,
    "pregunta": "La aplicación de contabilidad permite controlar:",
    "opciones": [
      "A. Liquidación de impuestos",
      "B. Planificación anticipada de inversiones y pagos",
      "C. Conocer la situación económica y financiera en tiempo real",
      "D. Todas son correctas"
    ],
    "respuesta_correcta": "D. Todas son correctas",
    "explicacion": "La contabilidad reúne facturas, cobros, pagos, impuestos y movimientos bancarios. Con esos datos permite preparar obligaciones fiscales, prever necesidades de tesorería y consultar informes actualizados sobre resultados, saldos y situación financiera. Por tanto, las tres funciones forman parte del control contable."
  },
  {
    "id": 75,
    "pregunta": "La configuración de los iconos de las aplicaciones es:",
    "opciones": [
      "A. Automática",
      "B. Individualizada",
      "C. General",
      "D. Externa"
    ],
    "respuesta_correcta": "B. Individualizada",
    "explicacion": "Cada aplicación o módulo dispone de su propia identidad visual y configuración, incluido el icono con el que se presenta en el menú. La configuración individualizada permite reconocer cada área funcional y distinguir rápidamente contactos, ventas, contabilidad, proyectos u otras aplicaciones."
  },
  {
    "id": 76,
    "pregunta": "La herramienta que factura las horas trabajadas, los contratos y permite realizar seguimientos y pagos online es:",
    "opciones": [
      "A. Aplicación de ventas",
      "B. Aplicación de facturación",
      "C. Aplicación de contabilidad",
      "D. Aplicación de empleados"
    ],
    "respuesta_correcta": "B. Aplicación de facturación",
    "explicacion": "La aplicación de facturación permite convertir horas, servicios o contratos en facturas. Por ejemplo, un consultor puede facturar las horas registradas en un proyecto y controlar qué facturas siguen pendientes. Si se configura un proveedor de pago, el cliente puede abonarlas en línea."
  },
  {
    "id": 77,
    "pregunta": "La herramienta que ofrece todas las funciones que una empresa frente al público necesita es:",
    "opciones": [
      "A. Aplicación de punto de venta",
      "B. Aplicación de proyectos",
      "C. Aplicación de contactos",
      "D. Aplicación de ventas"
    ],
    "respuesta_correcta": "A. Aplicación de punto de venta",
    "explicacion": "El punto de venta está diseñado para la atención directa al público. Permite registrar productos o servicios, calcular el importe, aplicar impuestos y descuentos, aceptar distintos medios de pago y emitir el comprobante, manteniendo la operación integrada con inventario y contabilidad."
  },
  {
    "id": 78,
    "pregunta": "Las características de los servicios profesionales que ofrecen las empresas son:",
    "opciones": [
      "A. Fiabilidad",
      "B. Inseparabilidad y heterogeneidad",
      "C. Perecederos",
      "D. Todas son correctas"
    ],
    "respuesta_correcta": "D. Todas son correctas",
    "explicacion": "Los servicios profesionales se valoran por la confianza o fiabilidad, suelen producirse en estrecha relación con quien los presta, pueden variar según las personas y las circunstancias y no permiten almacenar para más adelante la capacidad que no se utilizó. Estas características condicionan su calidad, planificación y comercialización."
  },
  {
    "id": 79,
    "pregunta": "Las empresas de desarrolladores de software son descritas como:",
    "opciones": [
      "A. Sostenibles",
      "B. Basadas en proyectos",
      "C. Homogéneas",
      "D. Heterogéneas"
    ],
    "respuesta_correcta": "B. Basadas en proyectos",
    "explicacion": "El desarrollo de software suele organizarse mediante proyectos con objetivos, alcance, presupuesto, equipo y calendario propios. La gestión por proyectos permite planificar tareas, registrar horas, controlar entregas y costes y coordinar a las personas que intervienen hasta completar el producto o servicio contratado."
  },
  {
    "id": 80,
    "pregunta": "Las siglas CMR hacen referencia a la aplicación de:",
    "opciones": [
      "A. Contactos",
      "B. Planificación de actividades",
      "C. Conversaciones",
      "D. Proyectos"
    ],
    "respuesta_correcta": "B. Planificación de actividades",
    "explicacion": "La planificación de actividades organiza tareas de seguimiento vinculadas a registros empresariales. Permite programar llamadas, correos, reuniones y acciones pendientes, asignar responsables y fechas y encadenar próximos pasos para que ninguna gestión importante quede olvidada."
  },
  {
    "id": 81,
    "pregunta": "¿A qué nos referimos con el performance dip?",
    "opciones": [
      "A. Caída de la satisfacción general",
      "B. Aumento de la productividad",
      "C. Caída de la eficacia general.",
      "D. Caída de la calidad."
    ],
    "respuesta_correcta": "C. Caída de la eficacia general.",
    "explicacion": "El performance dip es la caída temporal del rendimiento y de la eficacia que puede producirse durante la transición a un nuevo sistema. Las personas están aprendiendo nuevos procesos y herramientas, por lo que la productividad suele recuperarse progresivamente con formación, práctica y soporte."
  },
  {
    "id": 82,
    "pregunta": "¿Cuál de las siguientes tareas no forma parte del proceso de instalación e implantación de un sistema ERP/CRM?",
    "opciones": [
      "A. Formación de usuarios",
      "B. Migración de datos",
      "C. Corrección del software.",
      "D. Configuración del sistema"
    ],
    "respuesta_correcta": "C. Corrección del software.",
    "explicacion": "Implantar un ERP suele incluir configurarlo, migrar datos y formar a los usuarios. Por ejemplo, cargar el inventario inicial y preparar los permisos del almacén son tareas de implantación. Corregir un fallo del producto base corresponde a su mantenimiento, aunque se detecte durante el despliegue."
  },
  {
    "id": 83,
    "pregunta": "Durante los trabajos de adaptación de un ERP a una empresa se aborda:",
    "opciones": [
      "A. La modificación y creación de informes",
      "B. La programación de módulos específicos",
      "C. El estudio de viabilidad del sistema.",
      "D. La eliminación de la redundancia de datos."
    ],
    "respuesta_correcta": "C. El estudio de viabilidad del sistema.",
    "explicacion": "El estudio de viabilidad determina si la solución puede satisfacer las necesidades de la empresa dentro de sus restricciones técnicas, económicas y organizativas. Antes de personalizar informes o módulos conviene comprobar que la implantación es posible y aporta beneficios suficientes."
  },
  {
    "id": 84,
    "pregunta": "En la fase del diseño de la solución, ¿qué elementos determinan la elección de una u otra aplicación?",
    "opciones": [
      "A. Definición de los procesos de negocio, materiales clave y flujo de trabajo",
      "B. Definición de los procesos de negocio clave y las estructuras de datos y flujo de trabajo.",
      "C. Definición de los trabajos clave, infraestructura y recursos de empresa",
      "D. Todas son correctas"
    ],
    "respuesta_correcta": "B. Definición de los procesos de negocio clave y las estructuras de datos y flujo de trabajo.",
    "explicacion": "El diseño debe reflejar cómo funciona el negocio, qué información necesita y cómo circulan las tareas entre personas y áreas. Comparar los procesos clave, las estructuras de datos y los flujos de trabajo permite elegir la aplicación que mejor encaja con la organización."
  },
  {
    "id": 85,
    "pregunta": "La prueba de rendimiento en paralelo consiste en:",
    "opciones": [
      "A. Probar el nuevo ERP junto con una simulación en paralelo.",
      "B. Comprobar si existen disconformidades entre el ERP viejo y el nuevo",
      "C. Bloquear el viejo ERP y empezar a funcionar con el nuevo sistema.",
      "D. Las opciones anteriores son falsas"
    ],
    "respuesta_correcta": "B. Comprobar si existen disconformidades entre el ERP viejo y el nuevo",
    "explicacion": "En una ejecución en paralelo, el ERP anterior y el nuevo procesan datos comparables durante un periodo. Por ejemplo, se pueden calcular las facturas del mismo día en ambos y comparar los totales. Si hay diferencias, se investigan antes de retirar el sistema anterior."
  },
  {
    "id": 86,
    "pregunta": "La usabilidad de un ERP mide (señala la opción correcta):",
    "opciones": [
      "A. La facilidad y satisfacción subjetiva",
      "B. La complejidad",
      "C. La multifuncionalidad.",
      "D. La organización del mismo"
    ],
    "respuesta_correcta": "A. La facilidad y satisfacción subjetiva",
    "explicacion": "La usabilidad mide si las personas completan una tarea con eficacia, esfuerzo razonable y satisfacción. Por ejemplo, se puede observar cuánto tarda un empleado en registrar una factura, cuántos errores comete y cómo valora el proceso. Así se evalúa la facilidad de uso en tareas concretas."
  },
  {
    "id": 87,
    "pregunta": "Los costes ocultos y errores de implantación de un ERP suelen venir por parte de una:",
    "opciones": [
      "A. Incorrecta selección de software.",
      "B. Objetivos poco realistas",
      "C. Poca participación de los usuarios",
      "D. Todas son correctas"
    ],
    "respuesta_correcta": "D. Todas son correctas",
    "explicacion": "Los costes pueden crecer cuando el ERP no se ajusta al negocio, se fijan plazos poco realistas o no se escucha a los usuarios. Por ejemplo, si se descubre al final que el almacén necesita registrar lotes, es posible que haya que rehacer procesos y repetir formación y pruebas."
  },
  {
    "id": 88,
    "pregunta": "Los enfoques para definir los requisitos son:",
    "opciones": [
      "A. Dirigido al producto y dirigido al usuario.",
      "B. Dirigido al desarrollo y dirigido a una solución existente",
      "C. Funcionales y no funcionales.",
      "D. Dirigido a objetivos y dirigido al desempeño"
    ],
    "respuesta_correcta": "A. Dirigido al producto y dirigido al usuario.",
    "explicacion": "El enfoque dirigido al producto describe las capacidades y características que debe ofrecer la solución. El enfoque dirigido al usuario parte de las necesidades, tareas y contexto de quienes utilizarán el sistema. Combinar ambas perspectivas ayuda a definir requisitos útiles y verificables."
  },
  {
    "id": 89,
    "pregunta": "¿Qué punto es el resultado del trabajo inicial realizado por el equipo consultor?",
    "opciones": [
      "A. Análisis Inicial.",
      "B. Alcance de la Función.",
      "C. Selección del Sistema.",
      "D. Todas son correctas"
    ],
    "respuesta_correcta": "D. Todas son correctas",
    "explicacion": "La consultoría inicial describe cómo trabaja la empresa, delimita qué procesos necesita cubrir y reúne criterios para seleccionar un ERP. Por ejemplo, entrevistar a compras y almacén puede revelar un problema de inventario y convertirlo en un requisito para la implantación."
  },
  {
    "id": 90,
    "pregunta": "Respecto a los factores que se deben tener en cuenta a la hora de elegir un ERP, señala la respuesta correcta:",
    "opciones": [
      "A. Periodo de migración y adaptación sencillo.",
      "B. Informes y análisis proporcionados",
      "C. Características de uso.",
      "D. Se deben tener en cuenta todos los mencionados"
    ],
    "respuesta_correcta": "D. Se deben tener en cuenta todos los mencionados",
    "explicacion": "Al elegir un ERP hay que valorar la migración, la información de sus informes y el uso diario. Por ejemplo, un sistema con buenos informes puede suponer más trabajo si exige convertir mucho inventario histórico. Comparar estos factores ayuda a estimar el coste y la utilidad reales."
  },
  {
    "id": 91,
    "pregunta": "¿Cómo se denomina la capa intermedia de Odoo y cuál es su función?",
    "opciones": [
      "A. Capa de datos, se encarga de gestionar el almacenamiento",
      "B. Capa lógica o ORM, se encarga de las interacciones con los datos.",
      "C. Capa de presentación, expone los datos y permite al usuario interactuar con ellos",
      "D. Todas son falsas."
    ],
    "respuesta_correcta": "B. Capa lógica o ORM, se encarga de las interacciones con los datos.",
    "explicacion": "La capa lógica aplica las reglas de negocio y utiliza el ORM para trabajar con modelos y registros sin escribir directamente cada operación SQL. El ORM traduce las acciones del código Python a consultas sobre PostgreSQL y devuelve los resultados como objetos de Odoo."
  },
  {
    "id": 92,
    "pregunta": "La tabla PostgreSQL de usuarios, contactos, clientes y proveedores es:",
    "opciones": [
      "A. Res.partner",
      "B. Res_partner",
      "C. Res.users",
      "D. Res_users"
    ],
    "respuesta_correcta": "B. Res_partner",
    "explicacion": "En Odoo, res.partner representa personas y organizaciones, como contactos, clientes y proveedores. Su tabla es res_partner. Las credenciales y los datos de inicio de sesión pertenecen a res.users, que se vincula con el contacto correspondiente. Cuenta de usuario y contacto cumplen funciones distintas."
  },
  {
    "id": 93,
    "pregunta": "Los objetos sobre los que se articula Odoo son:",
    "opciones": [
      "A. Modelos, Vistas, Menús y Elementos de menú",
      "B. Vista árbol, Vista Formulario, Vista Kanban.",
      "C. Modelo, Vistas, Menús y Acciones.",
      "D. Modelos, Vistas, Herencia, QWeb."
    ],
    "respuesta_correcta": "C. Modelo, Vistas, Menús y Acciones.",
    "explicacion": "El modelo organiza los datos y su comportamiento; las vistas determinan cómo se muestran; los menús permiten navegar; y las acciones conectan la interacción del usuario con una vista, un modelo o una operación. Juntos forman la estructura funcional habitual de una aplicación de Odoo."
  },
  {
    "id": 94,
    "pregunta": "Marca la opción falsa sobre las secuencias en Odoo:",
    "opciones": [
      "A. Una secuencia en Odoo es un contador secuencial",
      "B. Los campos de secuencia permiten numerar cualquier entidad",
      "C. Las secuencias en Odoo son automáticas",
      "D. Las secuencias se componen únicamente de un prefijo y un elemento de relleno"
    ],
    "respuesta_correcta": "D. Las secuencias se componen únicamente de un prefijo y un elemento de relleno",
    "explicacion": "Una secuencia genera identificadores consecutivos de forma automática, pero su configuración no se limita a un prefijo y al relleno. También puede incluir sufijo, número siguiente, incremento y, según la configuración, intervalos o componentes relacionados con la fecha."
  },
  {
    "id": 95,
    "pregunta": "Para crear vistas heredadas, en Odoo se utiliza:",
    "opciones": [
      "A. HTML",
      "B. JavaScript",
      "C. Python",
      "D. XPath."
    ],
    "respuesta_correcta": "D. XPath.",
    "explicacion": "Una vista heredada localiza elementos de la vista original mediante expresiones XPath y aplica cambios en posiciones como dentro, antes, después o en sustitución del nodo encontrado. Así se personaliza la interfaz sin copiar ni modificar directamente toda la vista base."
  },
  {
    "id": 96,
    "pregunta": "Para describir las vistas en Odoo se utiliza:",
    "opciones": [
      "A. Un lenguaje de consulta de datos como SQL.",
      "B. Un lenguaje de consulta de datos como XML.",
      "C. Un lenguaje de descripción de datos como XML.",
      "D. Ninguna"
    ],
    "respuesta_correcta": "C. Un lenguaje de descripción de datos como XML.",
    "explicacion": "Las vistas de Odoo se describen en XML. Por ejemplo, una vista de formulario puede incluir el campo name y agruparlo con otros bajo una sección. Esa definición organiza la presentación; el modelo y su ORM se encargan de recuperar o guardar los datos."
  },
  {
    "id": 97,
    "pregunta": "Señala cuál no es un objeto en Odoo:",
    "opciones": [
      "A. res.partner",
      "B. res.grupos",
      "C. res.partner.address",
      "D. account.invoice"
    ],
    "respuesta_correcta": "B. res.grupos",
    "explicacion": "Los nombres técnicos de Odoo son identificadores que deben usarse tal cual. Por ejemplo, los grupos de acceso se representan con res.groups. Si escribes res.grupos en una referencia, el sistema no encuentra el modelo, aunque la interfaz muestre nombres en español."
  },
  {
    "id": 98,
    "pregunta": "Señala la opción correcta sobre Odoo:",
    "opciones": [
      "A. Los registros tienen un identificador asignado secuencialmente cuando se crean",
      "B. La etiqueta se compone del nombre del módulo y el del id separado por guiones",
      "C. Los objetos no pueden ser serializables.",
      "D. Todas son correctas"
    ],
    "respuesta_correcta": "A. Los registros tienen un identificador asignado secuencialmente cuando se crean",
    "explicacion": "Cuando se crea un registro persistente, Odoo le asigna un identificador interno en la base de datos. Los identificadores externos siguen otra finalidad: permiten referenciar registros desde módulos y suelen escribirse con el formato módulo.identificador, separados por un punto."
  },
  {
    "id": 99,
    "pregunta": "Señala la opción correcta:",
    "opciones": [
      "A. En Odoo, cualquier dato es accesible a través de modelos.",
      "B. Cada modelo es un objeto que contiene información descriptiva en campos.",
      "C. Existen tres tipos de modelos: Model, Transitorio y Abstracto.",
      "D. Todas son correctas"
    ],
    "respuesta_correcta": "D. Todas son correctas",
    "explicacion": "Odoo organiza los datos mediante modelos cuyos campos describen la información de cada registro. Su ORM distingue modelos persistentes, modelos transitorios para datos temporales y modelos abstractos que sirven como base reutilizable; por ello las tres afirmaciones se complementan."
  },
  {
    "id": 100,
    "pregunta": "Señala la respuesta correcta sobre Odoo:",
    "opciones": [
      "A. Odoo es un ERP desarrollado en Python y utiliza la base de datos PostgreSQL.",
      "B. Odoo utiliza XML y QWeb, motor de plantillas basado en XML que permite generar páginas HTML",
      "C. Odoo tiene la capacidad de añadir objetos sin modificar los objetos de base",
      "D. Todas son correctas"
    ],
    "respuesta_correcta": "D. Todas son correctas",
    "explicacion": "Odoo combina Python para la lógica del servidor con PostgreSQL para la persistencia. XML define numerosos datos y vistas, mientras que QWeb genera contenido HTML mediante plantillas XML. Su sistema modular y la herencia permiten ampliar modelos y vistas sin modificar directamente los componentes originales."
  },
  {
    "id": 101,
    "pregunta": "¿Cómo se llaman las líneas que se añaden en los ficheros XML para los permisos de grupo?",
    "opciones": [
      "A. model",
      "B. access",
      "C. record",
      "D. Ninguna es correcta"
    ],
    "respuesta_correcta": "C. record",
    "explicacion": "En los archivos XML de Odoo, cada regla o elemento de configuración se declara como un registro mediante la etiqueta record. Dentro de ella se indica el modelo correspondiente y se asignan los valores de sus campos, incluidos los relacionados con grupos y permisos."
  },
  {
    "id": 102,
    "pregunta": "¿Cuál de los siguientes es un tipo de vista en Odoo?",
    "opciones": [
      "A. list",
      "B. extensión",
      "C. QWeb",
      "D. Todos son tipos de vista en Odoo"
    ],
    "respuesta_correcta": "C. QWeb",
    "explicacion": "QWeb es el motor de plantillas basado en XML de Odoo. Permite combinar una estructura declarativa con directivas para insertar datos, repetir elementos o aplicar condiciones, y se utiliza especialmente para contenido web e informes. Por eso se considera un tipo de vista dentro de este contexto de Odoo."
  },
  {
    "id": 103,
    "pregunta": "¿Cuáles son los dos ficheros principales para el funcionamiento de un módulo?",
    "opciones": [
      "A. init.py y manifest.py",
      "B. _init.py y _manifest.py",
      "C. __init__.py y __manifest__.py",
      "D. init_.py y manifest_.py"
    ],
    "respuesta_correcta": "C. __init__.py y __manifest__.py",
    "explicacion": "__init__.py importa módulos Python del complemento, como su paquete models. __manifest__.py describe el complemento ante Odoo: declara su nombre, dependencias y archivos que se cargan. Por ejemplo, puedes importar un modelo en el primero y declarar sus vistas XML en el segundo."
  },
  {
    "id": 104,
    "pregunta": "¿Cuáles son los modos de herencia de vista?",
    "opciones": [
      "A. Formulario, árbol y Kanban",
      "B. Formulario y Kanban",
      "C. Base y de extensión",
      "D. Directa y jerárquica"
    ],
    "respuesta_correcta": "C. Base y de extensión",
    "explicacion": "Una vista primaria define la arquitectura que sirve como base. Una vista de extensión aplica cambios sobre una vista heredada, por ejemplo añadir un campo después de otro mediante XPath. Formulario, lista y Kanban son tipos de visualización, no modos de herencia."
  },
  {
    "id": 105,
    "pregunta": "¿De qué modo podemos crear una estructura de un módulo en Odoo?",
    "opciones": [
      "A. Usando XML",
      "B. Usando Python",
      "C. Usando la interfaz gráfica",
      "D. Todas son correctas"
    ],
    "respuesta_correcta": "D. Todas son correctas",
    "explicacion": "Un módulo puede combinar lógica y modelos en Python con vistas y datos declarados en XML. Las herramientas visuales también permiten configurar elementos de la interfaz. Por ejemplo, un campo puede definirse en Python, mostrarse en una vista XML y reordenarse con una herramienta gráfica compatible."
  },
  {
    "id": 106,
    "pregunta": "¿De qué tipo es, por lo general, el fichero que almacena los permisos de cada uno de los grupos?",
    "opciones": [
      "A. XML",
      "B. .py",
      "C. CSV",
      "D. CVS"
    ],
    "respuesta_correcta": "C. CSV",
    "explicacion": "ir.model.access.csv define permisos sobre modelos. Por ejemplo, una fila puede permitir a un grupo leer y crear pedidos sin autorizarle a borrarlos. Estos permisos se aplican al modelo completo; las reglas de registro pueden limitar además qué filas puede ver cada persona."
  },
  {
    "id": 107,
    "pregunta": "¿En qué directorio se alojan normalmente los ficheros de informes?",
    "opciones": [
      "A. En el directorio security",
      "B. En el directorio reports",
      "C. En el directorio views",
      "D. En el directorio raíz"
    ],
    "respuesta_correcta": "B. En el directorio reports",
    "explicacion": "Un módulo puede agrupar definiciones y plantillas de informes en un directorio dedicado, como reports. Por ejemplo, allí puede guardar el XML de una plantilla de factura. Odoo carga los ficheros declarados en el manifiesto, por lo que el nombre de la carpeta es una convención de organización."
  },
  {
    "id": 108,
    "pregunta": "¿Para qué se usa el comando scaffold?",
    "opciones": [
      "A. Para crear un IDE de Python",
      "B. Para crear código característico de los sistemas UNIX",
      "C. Para crear código característico de los sistemas Windows",
      "D. Para crear módulos en Odoo"
    ],
    "respuesta_correcta": "D. Para crear módulos en Odoo",
    "explicacion": "En Odoo, scaffold prepara la estructura inicial de un módulo. Por ejemplo, crea un manifiesto, archivos de inicialización y carpetas que puedes completar con tus propios modelos y vistas. El comando prepara el proyecto; todavía hay que implementar e instalar el módulo."
  },
  {
    "id": 109,
    "pregunta": "Indica cuál de las siguientes afirmaciones acerca de los campos calculados es verdadera:",
    "opciones": [
      "A. Deben ser refrescados en las vistas",
      "B. Se deben construir mediante métodos",
      "C. Se deben construir mediante funciones",
      "D. Todas las anteriores son incorrectas."
    ],
    "respuesta_correcta": "B. Se deben construir mediante métodos",
    "explicacion": "Un campo calculado usa compute para señalar el método que lo calcula. Por ejemplo, el importe de una línea puede obtenerse multiplicando cantidad por precio. El método asigna el resultado y @api.depends puede indicar que se vuelva a calcular cuando cambien esos datos."
  },
  {
    "id": 110,
    "pregunta": "Las vistas son, en Odoo, objetos de:",
    "opciones": [
      "A. ir.ui.menu",
      "B. ir.ui.view",
      "C. ui.ir.view",
      "D. ir_ui_view"
    ],
    "respuesta_correcta": "B. ir.ui.view",
    "explicacion": "ir.ui.view es el modelo donde Odoo registra las definiciones de vista. Por ejemplo, una vista puede definir qué campos muestra el formulario de res.partner y cómo se agrupan. Los datos del contacto pertenecen a su modelo; la vista describe cómo se presentan."
  },
  {
    "id": 111,
    "pregunta": "¿En qué modelo se puede encontrar el control de acceso de usuarios?",
    "opciones": [
      "A. res.partner.access",
      "B. ir.model.access",
      "C. ir.model.security",
      "D. models.py"
    ],
    "respuesta_correcta": "B. ir.model.access",
    "explicacion": "En Odoo, cada permiso de acceso a un modelo es un registro de ir.model.access. Estos registros relacionan un modelo y, normalmente, un grupo con las operaciones permitidas de lectura, escritura, creación y eliminación; en los módulos suelen declararse mediante el archivo ir.model.access.csv."
  },
  {
    "id": 112,
    "pregunta": "¿Qué acción puede realizar un usuario interno respecto a los demás usuarios de Odoo?",
    "opciones": [
      "A. Administrar al resto si entra en \"Modo desarrollador\"",
      "B. Nada",
      "C. Crearlos con permisos básicos, pero no modificarlos",
      "D. Modificar usuarios, pero no crearlos"
    ],
    "respuesta_correcta": "B. Nada",
    "explicacion": "Ser usuario interno permite acceder al entorno de trabajo, pero no concede por sí solo permisos para crear, modificar o administrar otras cuentas. La gestión de usuarios requiere derechos específicos de administración; activar el modo desarrollador tampoco amplía los permisos de seguridad."
  },
  {
    "id": 113,
    "pregunta": "¿Qué comando podemos usar para realizar copias de seguridad de un ERP?",
    "opciones": [
      "A. pgAdmin 4",
      "B. pg_dump",
      "C. cron",
      "D. dump_pg"
    ],
    "respuesta_correcta": "B. pg_dump",
    "explicacion": "Odoo almacena su información estructurada en PostgreSQL. La utilidad pg_dump extrae una base de datos a un archivo de texto o de tipo archivo para poder restaurarla posteriormente; una copia completa de Odoo también debe proteger el filestore y la configuración necesarios."
  },
  {
    "id": 114,
    "pregunta": "¿Qué consigue el uso de los workers?",
    "opciones": [
      "A. Obtener el mismo resultado que si lanzásemos varias instancias de la aplicación",
      "B. Reducir el número de peticiones que va a recibir el servidor",
      "C. Correr cierto peligro de que los tiempos de espera aumenten",
      "D. Que la instancia de Odoo solo use un único core del procesador"
    ],
    "respuesta_correcta": "A. Obtener el mismo resultado que si lanzásemos varias instancias de la aplicación",
    "explicacion": "El modo multiproceso inicia un conjunto de workers que atienden peticiones de forma concurrente. Se comporta como disponer de varios procesos de la aplicación coordinados y permite aprovechar mejor varios núcleos, siempre que el número de workers y los límites de memoria se ajusten al servidor."
  },
  {
    "id": 115,
    "pregunta": "¿Qué es un proxy inverso?",
    "opciones": [
      "A. Una biblioteca para Python",
      "B. Un servicio intermediario entre solicitudes de clientes y servidores",
      "C. Un modelo de programación",
      "D. Es un algoritmo de encriptación"
    ],
    "respuesta_correcta": "B. Un servicio intermediario entre solicitudes de clientes y servidores",
    "explicacion": "Un proxy inverso recibe las conexiones de los clientes y las reenvía al servidor de Odoo adecuado. Puede terminar HTTPS, aplicar límites y cabeceras, repartir tráfico y dirigir conexiones especiales al worker correspondiente sin exponer directamente los procesos internos."
  },
  {
    "id": 116,
    "pregunta": "¿Qué se busca con la modificación del fichero de configuración de Odoo?",
    "opciones": [
      "A. Optimizar el servidor al máximo",
      "B. Cambiar el nombre de las variables",
      "C. Crear nuevos módulos",
      "D. Incluir parámetros de configuración de los módulos"
    ],
    "respuesta_correcta": "A. Optimizar el servidor al máximo",
    "explicacion": "El fichero de configuración permite adaptar el funcionamiento del servidor mediante parámetros como workers, memoria, tiempos máximos, procesos cron, base de datos y modo proxy. Ajustarlos a la carga y al hardware mejora el aprovechamiento de recursos y la estabilidad del despliegue."
  },
  {
    "id": 117,
    "pregunta": "¿Qué usuario no tiene ninguna restricción en Odoo?",
    "opciones": [
      "A. El usuario administrador",
      "B. El usuario del jefe",
      "C. El superusuario",
      "D. Todas son incorrectas."
    ],
    "respuesta_correcta": "C. El superusuario",
    "explicacion": "El modo superusuario omite los derechos de acceso y las reglas de registro, por lo que puede consultar o modificar información sin las restricciones ordinarias. Debe utilizarse con especial cuidado porque una operación incorrecta puede afectar a cualquier parte de la base de datos."
  },
  {
    "id": 118,
    "pregunta": "Indica cuál de los siguientes podría ser un usuario en Odoo:",
    "opciones": [
      "A. Un empleado",
      "B. Un proveedor de la empresa",
      "C. Un cliente de la empresa",
      "D. Todos pueden ser usuarios"
    ],
    "respuesta_correcta": "D. Todos pueden ser usuarios",
    "explicacion": "Un empleado puede disponer de una cuenta interna y un cliente o proveedor puede recibir acceso externo o de portal cuando la organización lo necesite. El tipo de cuenta y los grupos asignados determinan qué aplicaciones, registros y operaciones quedan disponibles."
  },
  {
    "id": 119,
    "pregunta": "Indica qué afirmación es cierta acerca del usuario System (OdooBot) a partir de la versión 13:",
    "opciones": [
      "A. Es el usuario Master",
      "B. Es el usuario del modo desarrollador",
      "C. Es el superusuario",
      "D. Es el usuario administrador"
    ],
    "respuesta_correcta": "C. Es el superusuario",
    "explicacion": "System, mostrado como OdooBot, representa la cuenta raíz interna identificada como base.user_root. Esta cuenta se asocia al identificador de superusuario y se diferencia tanto del administrador normal como del modo desarrollador, que solo habilita herramientas técnicas de la interfaz."
  },
  {
    "id": 120,
    "pregunta": "Si se quiere usar el correo corporativo con Odoo, ¿qué es necesario hacer?",
    "opciones": [
      "A. Usar servidores de correo compatibles con Odoo",
      "B. Configurar los servidores de correo de Odoo",
      "C. Instalar Odoo en un ISP",
      "D. Todas son incorrectas"
    ],
    "respuesta_correcta": "B. Configurar los servidores de correo de Odoo",
    "explicacion": "Para utilizar un servidor corporativo se configuran en Odoo los datos del servidor saliente y, cuando procede, del servidor entrante: dirección, puerto, cifrado y credenciales. Después se comprueba la conexión y se ajustan el dominio y los alias necesarios para enviar y recibir mensajes correctamente."
  }
];
