const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { cargarContenido, calcularHuellaContenidoEvaluable } = require("./validate-content.js");
const root = path.resolve(__dirname, "..");
const { catalogo, bancoDePreguntas } = cargarContenido();
const catalogoAntesExamenGestion = catalogo.map((asignatura) => asignatura.id === "sistemasGestionEmpresarial"
  ? { ...asignatura, preguntas: asignatura.preguntas.filter(pregunta => pregunta.id > 40) }
  : asignatura);
const catalogoAntesExamenAccesoDatos = catalogoAntesExamenGestion.map((asignatura) => asignatura.id === "accesoDatos"
  ? { ...asignatura, preguntas: asignatura.preguntas.filter(pregunta => pregunta.id > 40) }
  : asignatura);
const catalogoAntesExamenInterfaces = catalogoAntesExamenAccesoDatos.map((asignatura) => asignatura.id === "desarrolloInterfaces"
  ? { ...asignatura, preguntas: asignatura.preguntas.filter(pregunta => pregunta.id > 40) }
  : asignatura);
const catalogoAntesExamenServicios = catalogoAntesExamenInterfaces.map((asignatura) => asignatura.id === "serviciosProcesos"
  ? { ...asignatura, preguntas: asignatura.preguntas.filter(pregunta => pregunta.id > 40) }
  : asignatura);
const catalogoAntesExamenMultimedia = catalogoAntesExamenServicios.map((asignatura) => asignatura.id === "multimediaMoviles"
  ? { ...asignatura, preguntas: asignatura.preguntas.filter(pregunta => pregunta.id > 40) }
  : asignatura);
const catalogoAntesMultimediaU12 = catalogoAntesExamenMultimedia.map((asignatura) => asignatura.id === "multimediaMoviles"
  ? { ...asignatura, preguntas: asignatura.preguntas.filter(pregunta => pregunta.id <= 150) }
  : asignatura);
const catalogoAntesMultimediaU11 = catalogoAntesMultimediaU12.map((asignatura) => asignatura.id === "multimediaMoviles"
  ? { ...asignatura, preguntas: asignatura.preguntas.filter(pregunta => pregunta.id <= 140) }
  : asignatura);
const catalogoAntesInterfacesU10 = catalogoAntesMultimediaU11.map((asignatura) => asignatura.id === "desarrolloInterfaces"
  ? { ...asignatura, preguntas: asignatura.preguntas.filter(pregunta => pregunta.id <= 130) }
  : asignatura);
const catalogoAntesMultimediaU10 = catalogoAntesInterfacesU10.map((asignatura) => asignatura.id === "multimediaMoviles"
  ? { ...asignatura, preguntas: asignatura.preguntas.filter(pregunta => pregunta.id <= 130) }
  : asignatura);
const catalogoAntesInterfacesU9 = catalogoAntesMultimediaU10.map((asignatura) => asignatura.id === "desarrolloInterfaces"
  ? { ...asignatura, preguntas: asignatura.preguntas.filter(pregunta => pregunta.id <= 120) }
  : asignatura);
const catalogoAntesMultimediaU9 = catalogoAntesInterfacesU9.map((asignatura) => asignatura.id === "multimediaMoviles"
  ? { ...asignatura, preguntas: asignatura.preguntas.filter(pregunta => pregunta.id <= 120) }
  : asignatura);
const catalogoAntesGestionU8 = catalogoAntesMultimediaU9.map((asignatura) => asignatura.id === "sistemasGestionEmpresarial"
  ? { ...asignatura, preguntas: asignatura.preguntas.filter(pregunta => pregunta.id <= 110) }
  : asignatura);
const catalogoAntesAccesoU8 = catalogoAntesGestionU8.map((asignatura) => asignatura.id === "accesoDatos"
  ? { ...asignatura, preguntas: asignatura.preguntas.filter(pregunta => pregunta.id <= 110) }
  : asignatura);
const catalogoAntesInterfacesU8 = catalogoAntesAccesoU8.map((asignatura) => asignatura.id === "desarrolloInterfaces"
  ? { ...asignatura, preguntas: asignatura.preguntas.filter(pregunta => pregunta.id <= 110) }
  : asignatura);
const catalogoAntesMultimediaU8 = catalogoAntesInterfacesU8.map((asignatura) => asignatura.id === "multimediaMoviles"
  ? { ...asignatura, preguntas: asignatura.preguntas.filter(pregunta => pregunta.id <= 110) }
  : asignatura);
const catalogoAntesGestionU7 = catalogoAntesMultimediaU8.map((asignatura) => asignatura.id === "sistemasGestionEmpresarial"
  ? { ...asignatura, preguntas: asignatura.preguntas.filter(pregunta => pregunta.id <= 100) }
  : asignatura);
const catalogoAntesAccesoU7 = catalogoAntesGestionU7.map((asignatura) => asignatura.id === "accesoDatos"
  ? { ...asignatura, preguntas: asignatura.preguntas.filter(pregunta => pregunta.id <= 100) }
  : asignatura);
const catalogoAntesInterfacesU7 = catalogoAntesAccesoU7.map((asignatura) => asignatura.id === "desarrolloInterfaces"
  ? { ...asignatura, preguntas: asignatura.preguntas.filter(pregunta => pregunta.id <= 100) }
  : asignatura);
const catalogoAntesMultimediaU7 = catalogoAntesInterfacesU7.map((asignatura) => asignatura.id === "multimediaMoviles"
  ? { ...asignatura, preguntas: asignatura.preguntas.filter(pregunta => pregunta.id <= 100) }
  : asignatura);
const catalogoAntesGestionU6 = catalogoAntesMultimediaU7.map((asignatura) => asignatura.id === "sistemasGestionEmpresarial"
  ? { ...asignatura, preguntas: asignatura.preguntas.filter(pregunta => pregunta.id <= 90) }
  : asignatura);
const catalogoAntesAccesoU6 = catalogoAntesGestionU6.map((asignatura) => asignatura.id === "accesoDatos"
  ? { ...asignatura, preguntas: asignatura.preguntas.filter(pregunta => pregunta.id <= 90) }
  : asignatura);
const catalogoAntesInterfacesU6 = catalogoAntesAccesoU6.map((asignatura) => asignatura.id === "desarrolloInterfaces"
  ? { ...asignatura, preguntas: asignatura.preguntas.filter(pregunta => pregunta.id <= 90) }
  : asignatura);
const catalogoAntesMultimediaU6 = catalogoAntesInterfacesU6.map((asignatura) => asignatura.id === "multimediaMoviles"
  ? { ...asignatura, preguntas: asignatura.preguntas.filter(pregunta => pregunta.id <= 90) }
  : asignatura);
const catalogoAntesGestionU5 = catalogoAntesMultimediaU6.map((asignatura) => asignatura.id === "sistemasGestionEmpresarial"
  ? { ...asignatura, preguntas: asignatura.preguntas.filter(pregunta => pregunta.id <= 80) }
  : asignatura);
const catalogoAntesAccesoU5 = catalogoAntesGestionU5.map((asignatura) => asignatura.id === "accesoDatos"
  ? { ...asignatura, preguntas: asignatura.preguntas.filter(pregunta => pregunta.id <= 80) }
  : asignatura);
const catalogoAntesInterfacesU5 = catalogoAntesAccesoU5.map((asignatura) => asignatura.id === "desarrolloInterfaces"
  ? { ...asignatura, preguntas: asignatura.preguntas.filter(pregunta => pregunta.id <= 80) }
  : asignatura);
const catalogoAntesServiciosU5 = catalogoAntesInterfacesU5.map((asignatura) => asignatura.id === "serviciosProcesos"
  ? { ...asignatura, preguntas: asignatura.preguntas.filter(pregunta => pregunta.id <= 80) }
  : asignatura);
const catalogoAntesMultimediaU5 = catalogoAntesServiciosU5.map((asignatura) => asignatura.id === "multimediaMoviles"
  ? { ...asignatura, preguntas: asignatura.preguntas.filter(pregunta => pregunta.id <= 80) }
  : asignatura);
const catalogoAntesGestionU4 = catalogoAntesMultimediaU5.map((asignatura) => asignatura.id === "sistemasGestionEmpresarial"
  ? { ...asignatura, preguntas: asignatura.preguntas.filter(pregunta => pregunta.id <= 70) }
  : asignatura);
const catalogoAntesAccesoU4 = catalogoAntesGestionU4.map((asignatura) => asignatura.id === "accesoDatos"
  ? { ...asignatura, preguntas: asignatura.preguntas.filter(pregunta => pregunta.id <= 70) }
  : asignatura);
const catalogoAntesInterfacesU4 = catalogoAntesAccesoU4.map((asignatura) => asignatura.id === "desarrolloInterfaces"
  ? { ...asignatura, preguntas: asignatura.preguntas.filter(pregunta => pregunta.id <= 70) }
  : asignatura);
const catalogoAntesServiciosU4 = catalogoAntesInterfacesU4.map((asignatura) => asignatura.id === "serviciosProcesos"
  ? { ...asignatura, preguntas: asignatura.preguntas.filter(pregunta => pregunta.id <= 70) }
  : asignatura);
const catalogoAntesMultimediaU4 = catalogoAntesServiciosU4.map((asignatura) => asignatura.id === "multimediaMoviles"
  ? { ...asignatura, preguntas: asignatura.preguntas.filter(pregunta => pregunta.id <= 70) }
  : asignatura);
const catalogoAntesGestionU3 = catalogoAntesMultimediaU4.map((asignatura) => asignatura.id === "sistemasGestionEmpresarial"
  ? { ...asignatura, preguntas: asignatura.preguntas.filter(pregunta => pregunta.id <= 60) }
  : asignatura);
const catalogoAntesAccesoU3 = catalogoAntesGestionU3.map((asignatura) => asignatura.id === "accesoDatos"
  ? { ...asignatura, preguntas: asignatura.preguntas.filter(pregunta => pregunta.id <= 60) }
  : asignatura);
const catalogoAntesInterfacesU3 = catalogoAntesAccesoU3.map((asignatura) => asignatura.id === "desarrolloInterfaces"
  ? { ...asignatura, preguntas: asignatura.preguntas.filter(pregunta => pregunta.id <= 60) }
  : asignatura);
const catalogoAntesServiciosU3 = catalogoAntesInterfacesU3.map((asignatura) => asignatura.id === "serviciosProcesos"
  ? { ...asignatura, preguntas: asignatura.preguntas.filter(pregunta => pregunta.id <= 60) }
  : asignatura);
const catalogoAntesMultimediaU3 = catalogoAntesServiciosU3.map((asignatura) => asignatura.id === "multimediaMoviles"
  ? { ...asignatura, preguntas: asignatura.preguntas.filter(pregunta => pregunta.id <= 60) }
  : asignatura);
const catalogoAntesNuevasU2 = catalogoAntesMultimediaU3.map((asignatura) =>
  ["multimediaMoviles", "serviciosProcesos", "desarrolloInterfaces", "accesoDatos", "sistemasGestionEmpresarial"].includes(asignatura.id)
    ? { ...asignatura, preguntas: asignatura.preguntas.filter(pregunta => pregunta.id <= 50) }
    : asignatura);
const catalogoAntesServiciosU2 = catalogoAntesMultimediaU3.map((asignatura) =>
  ["serviciosProcesos", "desarrolloInterfaces", "accesoDatos", "sistemasGestionEmpresarial"].includes(asignatura.id)
    ? { ...asignatura, preguntas: asignatura.preguntas.filter(pregunta => pregunta.id <= 50) }
    : asignatura);
const catalogoAntesInterfacesU2 = catalogoAntesMultimediaU3.map((asignatura) =>
  ["desarrolloInterfaces", "accesoDatos", "sistemasGestionEmpresarial"].includes(asignatura.id)
    ? { ...asignatura, preguntas: asignatura.preguntas.filter(pregunta => pregunta.id <= 50) }
    : asignatura);
const catalogoAntesAccesoU2 = catalogoAntesMultimediaU3.map((asignatura) =>
  ["accesoDatos", "sistemasGestionEmpresarial"].includes(asignatura.id)
    ? { ...asignatura, preguntas: asignatura.preguntas.filter(pregunta => pregunta.id <= 50) }
    : asignatura);
const catalogoAntesGestionU2 = catalogoAntesMultimediaU3.map((asignatura) => asignatura.id === "sistemasGestionEmpresarial"
  ? { ...asignatura, preguntas: asignatura.preguntas.filter(pregunta => pregunta.id <= 50) }
  : asignatura);
// El examen final de Sistemas de gestión empresarial conserva las 1340 preguntas ya existentes.
assert.equal(calcularHuellaContenidoEvaluable(catalogoAntesExamenGestion),
  "30d89c25ae6451ba2a204c752509836f456fd4225b26b50c2d65e2df2af7349a");
// El examen final de Acceso a datos conserva las 1300 preguntas ya existentes.
assert.equal(calcularHuellaContenidoEvaluable(catalogoAntesExamenAccesoDatos),
  "806da4044116b09e03ded80574d5d8e3bfd41f55507dcda40283f059b7b4ee93");
// El examen final de Desarrollo de interfaces conserva las 1260 preguntas ya existentes.
assert.equal(calcularHuellaContenidoEvaluable(catalogoAntesExamenInterfaces),
  "cde6e57f895e3b2113c42cb19ace39bd5cf3e914da027cdd06d3d814c2618128");
// El examen final de Servicios y Procesos conserva las 1220 preguntas ya existentes.
assert.equal(calcularHuellaContenidoEvaluable(catalogoAntesExamenServicios),
  "82244b064d4cde07a8dab518145d3527eaabc8d7cadb01a0aa6992970bfdd947");
// El examen final de Multimedia conserva las 1180 preguntas ya existentes.
assert.equal(calcularHuellaContenidoEvaluable(catalogoAntesExamenMultimedia),
  "ba8d3406d00e2ce5f301c55bbb5894250730c2e05424c0b39f13cb5a27ef4b5a");
// La U12 de Multimedia no puede modificar las 1170 preguntas ya existentes.
assert.equal(calcularHuellaContenidoEvaluable(catalogoAntesMultimediaU12),
  "a39d26671030cbef0e8fb13e81a6db426e4fdf076face034b6750d8121bead62");
// La U11 de Multimedia no puede modificar las 1160 preguntas ya existentes.
assert.equal(calcularHuellaContenidoEvaluable(catalogoAntesMultimediaU11),
  "3c87f1c8a7a300d9aeb04bbb586150662d1ae81bde555ab3f3888cf0329e314a");
// La U10 de Desarrollo de interfaces no puede modificar las 1150 preguntas ya existentes.
assert.equal(calcularHuellaContenidoEvaluable(catalogoAntesInterfacesU10),
  "89e1392ca30580536e9b3f39f65f67873c5b419e27a34769cfbc736158767e07");
// La U10 de Multimedia no puede modificar las 1140 preguntas ya existentes.
assert.equal(calcularHuellaContenidoEvaluable(catalogoAntesMultimediaU10),
  "0734e38121daba61d25e5414b834a9335df6be0c2b9b8fa3befb226361b68f67");
// La U9 de Desarrollo de interfaces no puede modificar las 1130 preguntas ya existentes.
assert.equal(calcularHuellaContenidoEvaluable(catalogoAntesInterfacesU9),
  "c23d7c1015faeedc4bc6e516f8b12479f6727afce0803f084c951f49650a27ec");
// La U9 de Multimedia no puede modificar las 1120 preguntas ya existentes.
assert.equal(calcularHuellaContenidoEvaluable(catalogoAntesMultimediaU9),
  "7c9066dd6d3a135f6f5938016309891d3b78f086bf1fddb8c3d8b4900a58235c");
// La U8 de Sistemas de gestión empresarial no puede modificar las 1110 preguntas ya existentes.
assert.equal(calcularHuellaContenidoEvaluable(catalogoAntesGestionU8),
  "710548654c2738322ebc56dce4e9b33b6f89195dc10d0948243832cac9ff4fa9");
// La U8 de Acceso a datos no puede modificar las 1100 preguntas ya existentes.
assert.equal(calcularHuellaContenidoEvaluable(catalogoAntesAccesoU8),
  "2288ba3c97914b036e71943d5492b264cde9d1b172258aed40d52ee7577926e0");
// La U8 de Desarrollo de interfaces no puede modificar las 1090 preguntas ya existentes.
assert.equal(calcularHuellaContenidoEvaluable(catalogoAntesInterfacesU8),
  "1a5d9728c2d42dacce1eff904b1ee4e995268993b96815e7fed02710270f1150");
// La U8 de Multimedia no puede modificar las 1080 preguntas ya existentes.
assert.equal(calcularHuellaContenidoEvaluable(catalogoAntesMultimediaU8),
  "71abb37c0dcf107d4f64e71365b03afad49c2d04118c02ca884abdf94b2902a4");
// La U7 de Sistemas de gestión empresarial no puede modificar las 1070 preguntas ya existentes.
assert.equal(calcularHuellaContenidoEvaluable(catalogoAntesGestionU7),
  "f5a9d7f84582f6c173691f57cdf6f4463a82d1ea8b096efb73a30c30c19bd708");
// La U7 de Acceso a datos no puede modificar las 1060 preguntas ya existentes.
assert.equal(calcularHuellaContenidoEvaluable(catalogoAntesAccesoU7),
  "181345c3710cda4e2e59addb0294262be1e448f42440b4deaf48141168e63d35");
// La U7 de Desarrollo de interfaces no puede modificar las 1050 preguntas ya existentes.
assert.equal(calcularHuellaContenidoEvaluable(catalogoAntesInterfacesU7),
  "2d16c16c1560eef1d6d92f719e37f200dc610745ba7594a044e1921b5f31b760");
// La U7 de Multimedia no puede modificar las 1040 preguntas ya existentes.
assert.equal(calcularHuellaContenidoEvaluable(catalogoAntesMultimediaU7),
  "6b81bff0d3cfb9c796b4d864ef720ad6ba64b1cba90f85a72fbe7d6c49a521e9");
// La U6 de Sistemas de gestión empresarial no puede modificar las 1030 preguntas ya existentes.
assert.equal(calcularHuellaContenidoEvaluable(catalogoAntesGestionU6),
  "36c0ccb7b3cd1a08da2abc6b2236375a074860e3f311a2beac55a6bab495141a");
// La U6 de Acceso a datos no puede modificar las 1020 preguntas ya existentes.
assert.equal(calcularHuellaContenidoEvaluable(catalogoAntesAccesoU6),
  "2e96f1aa09e4d72b5ee3dc5fc7024ffada6683ba3c6f2441069aa45b10ff978d");
// La U6 de Desarrollo de interfaces no puede modificar las 1010 preguntas ya existentes.
assert.equal(calcularHuellaContenidoEvaluable(catalogoAntesInterfacesU6),
  "90a51008c8e2b540e09061633605c3f0c6f6667e305e9f2b6b938a0d6d2fa2b1");
// La U6 de Multimedia no puede modificar las 1000 preguntas ya existentes.
assert.equal(calcularHuellaContenidoEvaluable(catalogoAntesMultimediaU6),
  "6bc859e6748a44838390eb2a0cd9b8a16c89e4f2e0c4ee1bf5693ad6f4b6d804");
// La U5 de Sistemas de gestión empresarial no puede modificar las 990 preguntas ya existentes.
assert.equal(calcularHuellaContenidoEvaluable(catalogoAntesGestionU5),
  "f600257656719ccc1974a8c060f09aad84cfb1c47d2cd6d1cca6b29337b3d37d");
// La U5 de Acceso a datos no puede modificar las 980 preguntas ya existentes.
assert.equal(calcularHuellaContenidoEvaluable(catalogoAntesAccesoU5),
  "53495c6dabae279d5fb74edfd9069637b5b9394e164e53ea4c4749b8a4bdcf56");
// La U5 de Desarrollo de interfaces no puede modificar las 970 preguntas ya existentes.
assert.equal(calcularHuellaContenidoEvaluable(catalogoAntesInterfacesU5),
  "4bd6ee30843695e14eaf6425ae027afc6c577bb594cf8228f7ec3deff1b9a6ef");
// La U5 de Servicios y procesos no puede modificar las 960 preguntas ya existentes.
assert.equal(calcularHuellaContenidoEvaluable(catalogoAntesServiciosU5),
  "e75597673c3578117fdf4e03c112495fdcbf36d85f670532ded39e332d1c511f");
// La U5 de Multimedia no puede modificar las 950 preguntas ya existentes.
assert.equal(calcularHuellaContenidoEvaluable(catalogoAntesMultimediaU5),
  "149104dd63f5cc5dee2af7344439a56135aaf65baf530a422da1ac8ab9eca82e");
// La U4 de Sistemas de gestión empresarial no puede modificar las 940 preguntas ya existentes.
assert.equal(calcularHuellaContenidoEvaluable(catalogoAntesGestionU4),
  "839c72796c6f5789c64efcbcab1006eb89286f8c5b12cbe9cbc5a840cabb5227");
// La U4 de Acceso a datos no puede modificar las 930 preguntas ya existentes.
assert.equal(calcularHuellaContenidoEvaluable(catalogoAntesAccesoU4),
  "b15ce9fddb09827beffd0ec57d452b3bef825eb7fda7e90c8786a87ecf3dcef0");
// La U4 de Desarrollo de interfaces no puede modificar las 920 preguntas ya existentes.
assert.equal(calcularHuellaContenidoEvaluable(catalogoAntesInterfacesU4),
  "e28ead196a1186652e7f71793ce070f14211e3fd69d3ab359bdb1435c834bab5");
// La U4 de Servicios y procesos no puede modificar las 910 preguntas ya existentes.
assert.equal(calcularHuellaContenidoEvaluable(catalogoAntesServiciosU4),
  "66857db3ac63b07dfd8b1f3a59939d752e75056af65603db029760ada58ed96d");
// La U4 de Multimedia no puede modificar las 900 preguntas ya existentes.
assert.equal(calcularHuellaContenidoEvaluable(catalogoAntesMultimediaU4),
  "ab4ae42dc81fad119ce4082eb46b38a808394cae9beffae029966dbc5f6524ab");
// La U3 de Sistemas de gestión empresarial no puede modificar las 890 preguntas ya existentes.
assert.equal(calcularHuellaContenidoEvaluable(catalogoAntesGestionU3),
  "2f6eca915e106cac6525d5e7faa142ca75802889708c0fe33080011162b35063");
// La U3 de Acceso a datos no puede modificar las 880 preguntas ya existentes.
assert.equal(calcularHuellaContenidoEvaluable(catalogoAntesAccesoU3),
  "6f8e04722e3288cc04c3683ac1490c829161d6625c94694dd02e91d6689b889c");
// La U3 de Desarrollo de interfaces no puede modificar las 870 preguntas ya existentes.
assert.equal(calcularHuellaContenidoEvaluable(catalogoAntesInterfacesU3),
  "e8b86a0da65438033576117d0092ca8949935b28c903fac82ceedb894ed7719c");
// La U3 de Servicios y procesos no puede modificar las 860 preguntas ya existentes.
assert.equal(calcularHuellaContenidoEvaluable(catalogoAntesServiciosU3),
  "730584f749ca01c4c1c5e8746541f5a88f80d1a2b8b460ae0d567f41510d487a");
// La U3 de Multimedia no puede modificar las 850 preguntas ya existentes.
assert.equal(calcularHuellaContenidoEvaluable(catalogoAntesMultimediaU3),
  "b0004789ab74b35e6e14164795bccf4d18c5e96a1409aaff3dfc17520cf21921");
// Protege también la incorporación anterior de Multimedia (760 preguntas).
assert.equal(calcularHuellaContenidoEvaluable(catalogoAntesNuevasU2.filter(a => !["serviciosProcesos", "desarrolloInterfaces", "accesoDatos", "sistemasGestionEmpresarial"].includes(a.id))),
  "71b75def7dc4a448f6c3a5572b9fcd95cd2fe2acce862d9ff61cc0c310c65e52");
// La nueva asignatura no permite modificar las 770 preguntas ya incorporadas.
assert.equal(calcularHuellaContenidoEvaluable(catalogoAntesNuevasU2.filter(a => !["desarrolloInterfaces", "accesoDatos", "sistemasGestionEmpresarial"].includes(a.id))),
  "31d2e6c9049e08a585cfaa66544ed97a6d52c6c53da60b2533554b20b5f00211");
// Acceso a datos no permite modificar las 780 preguntas incorporadas previamente.
assert.equal(calcularHuellaContenidoEvaluable(catalogoAntesNuevasU2.filter(a => !["accesoDatos", "sistemasGestionEmpresarial"].includes(a.id))),
  "3506ac008a7f41f7c56b1d608bbf31602b49eaf6c3b85a1b2d33eaa23c7e571a");
// Sistemas de gestión empresarial no permite modificar las 790 preguntas anteriores.
assert.equal(calcularHuellaContenidoEvaluable(catalogoAntesNuevasU2.filter(a => a.id !== "sistemasGestionEmpresarial")),
  "5be30c132000175960719ba7c8b5f7a140f8e5db583cffb9efeb2b9cd3926ca6");
// La U2 no permite modificar las 800 preguntas existentes antes de su incorporación.
assert.equal(calcularHuellaContenidoEvaluable(catalogoAntesNuevasU2),
  "12c1962fa60d910486aeb2d16d94fe5497ac9b71d46f3b8ec5680cc4cb58ce4c");
// La U2 de Servicios y procesos tampoco puede alterar las 810 preguntas ya existentes.
assert.equal(calcularHuellaContenidoEvaluable(catalogoAntesServiciosU2),
  "652337139f51e1abac0b9562e36b27e8cbd6b09ba4fb5f6416ad3107f5748857");
// La U2 de Desarrollo de interfaces no puede alterar las 820 preguntas ya existentes.
assert.equal(calcularHuellaContenidoEvaluable(catalogoAntesInterfacesU2),
  "cadebd48c99711ad5ebb1f56b4b5fdec54276042f53bf1c48159badcf4453c9a");
// La U2 de Acceso a datos no puede alterar las 830 preguntas ya existentes.
assert.equal(calcularHuellaContenidoEvaluable(catalogoAntesAccesoU2),
  "0c47ea626aef5677176dde74bcab417e05c44b0fffa63fd792b4244dd0ad47cb");
// La U2 de Sistemas de gestión empresarial no puede alterar las 840 preguntas ya existentes.
assert.equal(calcularHuellaContenidoEvaluable(catalogoAntesGestionU2),
  "4476aa403fb0bfa6d2f2d437b9ef1908941d33d82d7d4084569d35c05032d238");
const testsServicios = ["u1-test1.json", "u2-test1.json", "u3-test1.json", "u4-test1.json", "u5-test1.json"].flatMap((nombre) =>
  JSON.parse(fs.readFileSync(path.join(root, "contenido/tests/serviciosProcesos", nombre), "utf8")).preguntas);
const examenServicios = JSON.parse(fs.readFileSync(path.join(root, "contenido/tests/serviciosProcesos/examen-final.json"), "utf8"));
const servicios = catalogo.find(a => a.id === "serviciosProcesos");
assert.equal(examenServicios.tipo, "examen-final");
const idsExamenServicios = Array.from({ length: 40 }, (_, i) => i + 1);
assert.deepEqual(examenServicios.preguntas.map(p => p.numeroOriginal), idsExamenServicios);
assert.deepEqual(servicios.preguntas, [...examenServicios.preguntas, ...testsServicios].map(({ numeroOriginal, ...p }) => p));
assert.deepEqual(servicios.preguntas.map(p => p.id), Array.from({ length: 90 }, (_, i) => i + 1));
assert.deepEqual(bancoDePreguntas.serviciosProcesos.filter(p => p.id <= 40).map(p => p.correcta), [
  1, 0, 0, 3, 0, 3, 3, 2, 1, 2, 1, 1, 2, 0, 2, 0, 3, 3, 3, 1,
  0, 1, 2, 2, 3, 0, 2, 2, 1, 0, 0, 3, 1, 1, 0, 1, 3, 3, 0, 3
]);
assert.equal(servicios.preguntas.find(p => p.id === 19).imagen, "images/servicios-procesos/pregunta19.png");
assert.deepEqual(bancoDePreguntas.serviciosProcesos.filter(p => p.id > 40).map(p => p.correcta),
  [0, 0, 0, 2, 3, 1, 1, 1, 3, 0, 1, 3, 3, 3, 1, 0, 1, 0, 2, 3, 2, 0, 2, 2, 3, 3, 1, 0, 0, 3, 3, 1, 1, 2, 1, 3, 1, 2, 0, 3, 3, 0, 0, 2, 0, 2, 2, 3, 1, 0]);
assert.ok(servicios.preguntas.find(p => p.id === 41).opciones.slice(0, 3).every(opcion => opcion.includes("a la secundaria")));
assert.ok(servicios.preguntas.find(p => p.id === 48).opciones[0].includes("a medida que"));
assert.equal(servicios.preguntas.find(p => p.id === 53).respuesta_correcta, "D. Todas las opciones anteriores son correctas.");
assert.equal(servicios.preguntas.find(p => p.id === 54).pregunta, "¿Cuándo utilizaremos notifyAll() y cuándo notify()?");
assert.ok(servicios.preguntas.find(p => p.id === 56).opciones[2].includes("finalizará"));
assert.ok(servicios.preguntas.find(p => p.id === 56).opciones[3].includes("finalizarán"));
assert.equal(servicios.preguntas.find(p => p.id === 61).respuesta_correcta, "C. 2^16");
assert.equal(servicios.preguntas.find(p => p.id === 64).respuesta_correcta, "C. El datagrama contiene dicha información");
assert.equal(servicios.preguntas.find(p => p.id === 65).pregunta, "Con respecto al protocolo TCP, indica qué afirmación es verdadera:");
assert.equal(servicios.preguntas.find(p => p.id === 67).respuesta_correcta, "B. Se reciben normalmente en un puerto del sistema o registrado en el servidor");
assert.equal(servicios.preguntas.find(p => p.id === 70).respuesta_correcta, "D. Entre un puerto del sistema o registrado en el servidor y en el cliente un puerto efímero");
assert.equal(servicios.preguntas.find(p => p.id === 71).respuesta_correcta, "D. Todas son incorrectas.");
assert.equal(servicios.preguntas.find(p => p.id === 74).respuesta_correcta, "C. Un protocolo del nivel de aplicación para la encriptación de los datos");
assert.equal(servicios.preguntas.find(p => p.id === 77).pregunta, "Indica qué afirmación es correcta con respecto al protocolo SMTP:");
assert.equal(servicios.preguntas.find(p => p.id === 77).respuesta_correcta, "B. Permite enviar un mensaje de correo como resultado de varios mensajes agrupados");
assert.ok(servicios.preguntas.find(p => p.id === 78).opciones[0].includes("específico"));
assert.equal(servicios.preguntas.find(p => p.id === 81).imagen, "images/servicios-procesos/pregunta81.png");
assert.equal(servicios.preguntas.find(p => p.id === 84).pregunta, "¿Qué es X.509?");
assert.equal(servicios.preguntas.find(p => p.id === 86).respuesta_correcta, "C. SSH");
assert.equal(servicios.preguntas.find(p => p.id === 88).respuesta_correcta, "D. Todas son correctas");
assert.equal(servicios.preguntas.find(p => p.id === 90).respuesta_correcta, "A. Digital Signature Algorithm");
// La incorporación de una asignatura NO permite actualizar las 750 preguntas anteriores.
const anteriores = ["sistemas", "bases", "entornos", "programacion", "empleabilidad", "lenguajeMarcas"];
assert.equal(calcularHuellaContenidoEvaluable(catalogo.filter(a => anteriores.includes(a.id))),
  "339c3bcc2e35d4fad7909677446f215ccbd170151184424668498d091c933ba1");
const testsMultimedia = ["u1-test1.json", "u2-test1.json", "u3-test1.json", "u4-test1.json", "u5-test1.json", "u6-test1.json", "u7-test1.json", "u8-test1.json", "u9-test1.json", "u10-test1.json", "u11-test1.json", "u12-test1.json"].flatMap((nombre) =>
  JSON.parse(fs.readFileSync(path.join(root, "contenido/tests/multimediaMoviles", nombre), "utf8")).preguntas);
const examenMultimedia = JSON.parse(fs.readFileSync(path.join(root, "contenido/tests/multimediaMoviles/examen-final.json"), "utf8"));
const nueva = catalogo.find(a => a.id === "multimediaMoviles");
assert.equal(examenMultimedia.tipo, "examen-final");
const idsExamenMultimedia = Array.from({ length: 40 }, (_, i) => i + 1);
assert.deepEqual(examenMultimedia.preguntas.map(p => p.numeroOriginal), idsExamenMultimedia);
assert.deepEqual(nueva.preguntas, [...examenMultimedia.preguntas, ...testsMultimedia].map(({ numeroOriginal, ...p }) => p));
assert.deepEqual(nueva.preguntas.map(p => p.id), Array.from({ length: 160 }, (_, i) => i + 1));
assert.deepEqual(bancoDePreguntas.multimediaMoviles.filter(p => p.id <= 40).map(p => p.correcta), [
  0, 1, 2, 2, 2, 2, 1, 0, 2, 3, 2, 3, 1, 1, 1, 3, 0, 0, 2, 3,
  2, 1, 0, 0, 2, 3, 0, 3, 2, 0, 0, 1, 1, 0, 0, 0, 0, 3, 0, 3
]);
assert.deepEqual(bancoDePreguntas.multimediaMoviles.filter(p => p.id > 40).map(p => p.correcta),
  [2, 3, 1, 1, 2, 2, 3, 0, 2, 0, 2, 2, 0, 0, 1, 1, 1, 3, 3, 2, 0, 2, 3, 0, 1, 0, 3, 2, 1, 2, 2, 3, 1, 2, 1, 2, 0, 3, 0, 3, 0, 2, 1, 3, 1, 3, 0, 2, 0, 2, 3, 1, 0, 0, 1, 1, 1, 2, 3, 2, 3, 0, 3, 0, 3, 1, 0, 3, 1, 3, 1, 3, 3, 1, 1, 2, 0, 0, 1, 3, 0, 1, 3, 3, 2, 3, 3, 2, 2, 0, 3, 2, 2, 1, 3, 0, 2, 2, 3, 1, 2, 1, 3, 0, 3, 2, 2, 2, 0, 2, 2, 2, 3, 3, 1, 0, 0, 2, 2, 0]);
assert.ok(nueva.preguntas.find(p => p.id === 49).pregunta.includes("UMTS"));
assert.equal(nueva.preguntas.find(p => p.id === 51).respuesta_correcta, "C. Marshmallow.");
assert.equal(nueva.preguntas.find(p => p.id === 52).respuesta_correcta, "C. Carpeta res/Gradle.");
assert.equal(nueva.preguntas.find(p => p.id === 61).pregunta, "¿Cuál de los siguientes elementos no pertenece a un Intent?");
assert.equal(nueva.preguntas.find(p => p.id === 63).respuesta_correcta, "D. Todas son correctas.");
assert.equal(nueva.preguntas.find(p => p.id === 65).opciones[2], "C. En un fichero SQLite.");
assert.equal(nueva.preguntas.find(p => p.id === 67).respuesta_correcta, "D. Implícito.");
assert.equal(nueva.preguntas.find(p => p.id === 70).respuesta_correcta, "C. Podemos iniciar aplicaciones que esperen resultados.");
assert.equal(nueva.preguntas.find(p => p.id === 71).opciones[1], "B. ConstraintLayout.");
assert.equal(nueva.preguntas.find(p => p.id === 72).respuesta_correcta, "D. Ninguna de las anteriores.");
assert.equal(nueva.preguntas.find(p => p.id === 73).pregunta, "android:layout_alignTop determina la posición relativa con respecto a:");
assert.equal(nueva.preguntas.find(p => p.id === 74).respuesta_correcta, "C. TableLayout.");
assert.equal(nueva.preguntas.find(p => p.id === 75).respuesta_correcta, "B. TableLayout.");
assert.equal(nueva.preguntas.find(p => p.id === 77).respuesta_correcta, "A. De posición.");
assert.equal(nueva.preguntas.find(p => p.id === 79).pregunta, "Permite colocar los diferentes layouts en referencia a otros contenedores, especificando la posición de un objeto en referencia al elemento padre:");
assert.equal(nueva.preguntas.find(p => p.id === 81).pregunta, "android:background en TextView permite:");
assert.equal(nueva.preguntas.find(p => p.id === 84).opciones[0], "A. Traslación.");
assert.equal(nueva.preguntas.find(p => p.id === 86).respuesta_correcta, "D. Ninguna de las anteriores.");
assert.equal(nueva.preguntas.find(p => p.id === 89).respuesta_correcta, "A. La selección de un único valor numérico entre unos valores predefinidos en la aplicación.");
assert.equal(nueva.preguntas.find(p => p.id === 90).respuesta_correcta, "C. Poner en mayúscula la primera letra de cada frase.");
assert.equal(nueva.preguntas.find(p => p.id === 91).respuesta_correcta, "D. Definir el posicionamiento del contenido en cada celda.");
assert.equal(nueva.preguntas.find(p => p.id === 94).respuesta_correcta, "A. android:divider.");
assert.equal(nueva.preguntas.find(p => p.id === 98).respuesta_correcta, "C. La fuente de datos y la vista adaptada.");
assert.equal(nueva.preguntas.find(p => p.id === 100).pregunta, "Visión fuera de la pantalla que se prepara de antemano por el adaptador para ser mostrada:");
assert.equal(nueva.preguntas.find(p => p.id === 100).respuesta_correcta, "C. Dirty View.");
assert.equal(nueva.preguntas.find(p => p.id === 101).respuesta_correcta, "D. Todas las anteriores son incorrectas.");
assert.equal(nueva.preguntas.find(p => p.id === 104).pregunta, "Incluye los apartados de title, summary y key:");
assert.equal(nueva.preguntas.find(p => p.id === 108).respuesta_correcta, "D. Notificación.");
assert.equal(nueva.preguntas.find(p => p.id === 110).respuesta_correcta, "D. Notificación.");
assert.equal(nueva.preguntas.find(p => p.id === 111).respuesta_correcta, "B. El radio de la esquina de la card.");
assert.equal(nueva.preguntas.find(p => p.id === 112).respuesta_correcta, "D. Ninguna de las anteriores.");
assert.equal(nueva.preguntas.find(p => p.id === 114).respuesta_correcta, "B. 3.");
assert.equal(nueva.preguntas.find(p => p.id === 117).respuesta_correcta, "A. Snackbar.");
assert.equal(nueva.preguntas.find(p => p.id === 118).respuesta_correcta, "A. Que está por encima y puede ser más importante en ese momento.");
assert.equal(nueva.preguntas.find(p => p.id === 120).respuesta_correcta, "D. Scrapped.");
assert.equal(nueva.preguntas.find(p => p.id === 121).respuesta_correcta, "A. publishProgress");
assert.equal(nueva.preguntas.find(p => p.id === 122).respuesta_correcta, "B. Los fragmentos se declaran en el Manifest.");
assert.equal(nueva.preguntas.find(p => p.id === 123).respuesta_correcta, "D. Todas son correctas.");
assert.equal(nueva.preguntas.find(p => p.id === 124).respuesta_correcta, "D. Todos los anteriores.");
assert.equal(nueva.preguntas.find(p => p.id === 125).respuesta_correcta, "C. onDispatch");
assert.equal(nueva.preguntas.find(p => p.id === 126).respuesta_correcta, "D. Params, Progress, Result.");
assert.equal(nueva.preguntas.find(p => p.id === 127).respuesta_correcta, "D. Todas las opciones son correctas.");
assert.equal(nueva.preguntas.find(p => p.id === 128).respuesta_correcta, "C. Es aquel proceso que necesita esperar resultados y/o pausa el proceso que lo invocó.");
assert.equal(nueva.preguntas.find(p => p.id === 129).respuesta_correcta, "C. sendStickyBroadcast");
assert.equal(nueva.preguntas.find(p => p.id === 130).respuesta_correcta, "A. Aliviar la carga del hilo principal para evitar ralentizaciones o bloqueos en este.");
assert.equal(nueva.preguntas.find(p => p.id === 131).respuesta_correcta, "D. SQLiteOpenHelper.");
assert.equal(nueva.preguntas.find(p => p.id === 132).respuesta_correcta, "C. ContentResolver.");
assert.equal(nueva.preguntas.find(p => p.id === 133).respuesta_correcta, "C. elServer.Socket.accept()");
assert.equal(nueva.preguntas.find(p => p.id === 134).respuesta_correcta, "B. Si el volumen de datos es muy grande utilizamos bases de datos con SQLite.");
assert.equal(nueva.preguntas.find(p => p.id === 135).respuesta_correcta, "D. La variante HTTPS encripta la información para que esta no sea interceptada.");
assert.equal(nueva.preguntas.find(p => p.id === 136).respuesta_correcta, "A. setRequestProperty()");
assert.equal(nueva.preguntas.find(p => p.id === 137).respuesta_correcta, "C. Permite guardar y recuperar en formato de pares clave-valor.");
assert.equal(nueva.preguntas.find(p => p.id === 138).respuesta_correcta, "C. Es la combinación de memoria o base de datos con almacenamiento en red.");
assert.equal(nueva.preguntas.find(p => p.id === 139).respuesta_correcta, "D. Environment.getExternalStorageState()");
assert.equal(nueva.preguntas.find(p => p.id === 140).respuesta_correcta, "B. MODE_PRIVATE.");
assert.equal(nueva.preguntas.find(p => p.id === 141).respuesta_correcta, "C. release()");
assert.equal(nueva.preguntas.find(p => p.id === 142).respuesta_correcta, "B. getUpTime()");
assert.equal(nueva.preguntas.find(p => p.id === 143).respuesta_correcta, "D. Iluminación.");
assert.equal(nueva.preguntas.find(p => p.id === 144).respuesta_correcta, "A. El objeto se suele incluir en el fichero de la vista XML y se puede manipular desde Java.");
assert.equal(nueva.preguntas.find(p => p.id === 145).respuesta_correcta, "D. Todas son verdaderas");
assert.equal(nueva.preguntas.find(p => p.id === 146).respuesta_correcta, "C. PASSIVE");
assert.equal(nueva.preguntas.find(p => p.id === 147).respuesta_correcta, "C. Canvas nos da la superficie para pintar y con Paint podemos definir un pincel para hacerlo");
assert.equal(nueva.preguntas.find(p => p.id === 148).respuesta_correcta, "C. dp");
assert.equal(nueva.preguntas.find(p => p.id === 149).respuesta_correcta, "A. Con Bitmap podemos cargar imágenes desde un recurso, fichero, buffer, URL o Array");
assert.equal(nueva.preguntas.find(p => p.id === 150).respuesta_correcta, "C. Utilizaremos SoundPool para archivos de audio cortos y MediaPlayer para largos.");
assert.equal(nueva.preguntas.find(p => p.id === 151).respuesta_correcta, "C. A y B son correctas");
assert.equal(nueva.preguntas.find(p => p.id === 152).respuesta_correcta, "C. Producción");
assert.equal(nueva.preguntas.find(p => p.id === 153).respuesta_correcta, "D. El eje Z");
assert.equal(nueva.preguntas.find(p => p.id === 154).respuesta_correcta, "D. Un esquema temporal para el resalto de ciertos objetos");
assert.equal(nueva.preguntas.find(p => p.id === 155).respuesta_correcta, "B. AnimationDrawable");
assert.equal(nueva.preguntas.find(p => p.id === 156).respuesta_correcta, "A. Sombreado de Phong");
assert.equal(nueva.preguntas.find(p => p.id === 157).respuesta_correcta, "A. GL_LINE_LOOP");
assert.equal(nueva.preguntas.find(p => p.id === 158).opciones.length, 3);
assert.equal(nueva.preguntas.find(p => p.id === 158).respuesta_correcta, "C. Todas se deben tener en cuenta");
assert.equal(nueva.preguntas.find(p => p.id === 159).respuesta_correcta, "C. ViewAnimationUtils");
assert.equal(nueva.preguntas.find(p => p.id === 160).respuesta_correcta, "A. surfaceResize()");
const testsInterfaces = ["u1-test1.json", "u2-test1.json", "u3-test1.json", "u4-test1.json", "u5-test1.json", "u6-test1.json", "u7-test1.json", "u8-test1.json", "u9-test1.json", "u10-test1.json"].flatMap((nombre) =>
  JSON.parse(fs.readFileSync(path.join(root, "contenido/tests/desarrolloInterfaces", nombre), "utf8")).preguntas);
const examenInterfaces = JSON.parse(fs.readFileSync(path.join(root, "contenido/tests/desarrolloInterfaces/examen-final.json"), "utf8"));
const interfaces = catalogo.find(a => a.id === "desarrolloInterfaces");
assert.equal(examenInterfaces.tipo, "examen-final");
const idsExamenInterfaces = Array.from({ length: 40 }, (_, i) => i + 1);
assert.deepEqual(examenInterfaces.preguntas.map(p => p.numeroOriginal), idsExamenInterfaces);
assert.deepEqual(interfaces.preguntas, [...examenInterfaces.preguntas, ...testsInterfaces].map(({ numeroOriginal, ...p }) => p));
assert.deepEqual(interfaces.preguntas.map(p => p.id), Array.from({ length: 140 }, (_, i) => i + 1));
assert.deepEqual(bancoDePreguntas.desarrolloInterfaces.filter(p => p.id <= 40).map(p => p.correcta), [
  3, 0, 3, 2, 1, 0, 1, 1, 3, 0, 1, 2, 2, 2, 2, 1, 2, 3, 3, 1,
  3, 0, 3, 3, 3, 2, 2, 0, 2, 2, 1, 2, 3, 1, 2, 3, 0, 1, 0, 0
]);
assert.deepEqual(bancoDePreguntas.desarrolloInterfaces.filter(p => p.id > 40).map(p => p.correcta),
  [1, 2, 3, 1, 0, 2, 3, 3, 1, 0, 2, 1, 1, 3, 3, 2, 0, 2, 0, 2, 1, 2, 1, 3, 0, 0, 3, 2, 2, 3, 1, 2, 3, 3, 1, 3, 1, 0, 2, 3, 3, 1, 3, 0, 2, 3, 1, 1, 1, 3, 2, 1, 0, 1, 0, 3, 2, 1, 2, 3, 2, 2, 1, 2, 0, 3, 1, 1, 3, 0, 0, 0, 0, 3, 3, 2, 1, 2, 3, 3, 0, 3, 2, 1, 1, 2, 3, 3, 3, 3, 3, 3, 0, 3, 2, 1, 2, 2, 2, 3]);
const preguntaApoyo44 = interfaces.preguntas.find(p => p.id === 44);
assert.equal(preguntaApoyo44.respuesta_correcta, preguntaApoyo44.opciones[1]);
assert.equal(interfaces.preguntas.find(p => p.id === 50).respuesta_correcta, "A. El prototipo");
assert.equal(interfaces.preguntas.find(p => p.id === 58).respuesta_correcta, "C. Son elementos contenedores.");
assert.equal(interfaces.preguntas.find(p => p.id === 58).pregunta, "Los layouts son:");
assert.ok(interfaces.preguntas.find(p => p.id === 59).opciones[2].includes("simultáneas"));
assert.equal(interfaces.preguntas.find(p => p.id === 60).opciones[1], "B. Se recomienda evitar la POO.");
assert.equal(interfaces.preguntas.find(p => p.id === 61).respuesta_correcta, "B. Determina en qué parte de un programa un componente puede ser usado.");
assert.equal(interfaces.preguntas.find(p => p.id === 91).pregunta, "GIF:");
assert.equal(interfaces.preguntas.find(p => p.id === 93).respuesta_correcta, "A. Tamaño=R²·L·A·P");
assert.equal(interfaces.preguntas.find(p => p.id === 96).respuesta_correcta, "D. Cuatro conceptos: autoría, compartir igual, no comercial y no derivados");
assert.equal(interfaces.preguntas.find(p => p.id === 97).opciones[0], "A. Son empleados para representar marcas, personas, sociedades, etc.");
assert.equal(interfaces.preguntas.find(p => p.id === 100).respuesta_correcta, "D. Ninguna de las anteriores.");
assert.equal(interfaces.preguntas.find(p => p.id === 101).pregunta, "¿A qué dos fases puede pasar un proyecto tras la etapa de diseño?");
assert.equal(interfaces.preguntas.find(p => p.id === 103).respuesta_correcta, "B. Es llevado a cabo por profesionales.");
assert.equal(interfaces.preguntas.find(p => p.id === 106).respuesta_correcta, "D. Cuatro entre ellos está la perceptibilidad.");
assert.equal(interfaces.preguntas.find(p => p.id === 107).respuesta_correcta, "B. ISO.");
assert.equal(interfaces.preguntas.find(p => p.id === 110).respuesta_correcta, "A. Páginas completas: Los requisitos se deben incluir en la totalidad de la página, la exclusión de una parte anula completamente los requisitos.");
assert.equal(interfaces.preguntas.find(p => p.id === 111).respuesta_correcta, "A. Help Work World.");
assert.equal(interfaces.preguntas.find(p => p.id === 112).pregunta, "¿Cuál de estos no es un formato empleado por los ficheros de ayuda?");
assert.equal(interfaces.preguntas.find(p => p.id === 114).respuesta_correcta, "D. Ninguna de las anteriores es falsa.");
assert.equal(interfaces.preguntas.find(p => p.id === 115).respuesta_correcta, "D. Ninguna de las anteriores es correcta.");
assert.equal(interfaces.preguntas.find(p => p.id === 117).respuesta_correcta, "B. Documentación sobre un problema o proceso concreto.");
assert.equal(interfaces.preguntas.find(p => p.id === 120).respuesta_correcta, "D. Todas las anteriores son incorrectas.");
assert.equal(interfaces.preguntas.find(p => p.id === 121).respuesta_correcta, "A. Page Header.");
assert.equal(interfaces.preguntas.find(p => p.id === 122).respuesta_correcta, "D. Todas las anteriores son correctas.");
assert.equal(interfaces.preguntas.find(p => p.id === 123).respuesta_correcta, "C. Gráficas de líneas.");
assert.equal(interfaces.preguntas.find(p => p.id === 124).respuesta_correcta, "B. Absolute Path in the filesystem.");
assert.equal(interfaces.preguntas.find(p => p.id === 125).respuesta_correcta, "B. SELECT.");
assert.equal(interfaces.preguntas.find(p => p.id === 126).respuesta_correcta, "C. Incrustados.");
assert.equal(interfaces.preguntas.find(p => p.id === 127).respuesta_correcta, "D. Nunca, dependen totalmente de los informes.");
assert.equal(interfaces.preguntas.find(p => p.id === 128).respuesta_correcta, "D. Gráficas circulares.");
assert.equal(interfaces.preguntas.find(p => p.id === 129).respuesta_correcta, "D. Ninguna de las anteriores es correcta.");
assert.equal(interfaces.preguntas.find(p => p.id === 130).respuesta_correcta, "D. Ninguna de las anteriores es correcta.");
assert.equal(interfaces.preguntas.find(p => p.id === 131).respuesta_correcta, "D. Todas las anteriores son correctas.");
assert.equal(interfaces.preguntas.find(p => p.id === 132).respuesta_correcta, "D. Eclipse.");
assert.equal(interfaces.preguntas.find(p => p.id === 133).respuesta_correcta, "A. Idoneidad.");
assert.equal(interfaces.preguntas.find(p => p.id === 134).respuesta_correcta, "D. Ninguna de las anteriores es correcta.");
assert.equal(interfaces.preguntas.find(p => p.id === 135).respuesta_correcta, "C. Durante toda la creación del proyecto.");
assert.equal(interfaces.preguntas.find(p => p.id === 136).respuesta_correcta, "B. La fase del proyecto donde se lleva a cabo el desarrollo propiamente dicho de la aplicación.");
assert.equal(interfaces.preguntas.find(p => p.id === 137).respuesta_correcta, "C. La fase inicial del proyecto donde se lleva a cabo un análisis sobre qué tipo de aplicación se desea hacer y cómo se desarrollará.");
assert.equal(interfaces.preguntas.find(p => p.id === 138).respuesta_correcta, "C. Pruebas que se llevan a cabo sobre el código.");
assert.equal(interfaces.preguntas.find(p => p.id === 139).respuesta_correcta, "C. Ascendentes y descendentes.");
assert.equal(interfaces.preguntas.find(p => p.id === 140).respuesta_correcta, "D. Ninguna de las anteriores es correcta.");
assert.equal(interfaces.preguntas.find(p => p.id === 63).respuesta_correcta, "B. MotionKeyListener.");
assert.equal(interfaces.preguntas.find(p => p.id === 65).pregunta, "GIMP es un editor de imágenes:");
assert.equal(interfaces.preguntas.find(p => p.id === 66).respuesta_correcta, "A. Permiten modificar funcionalidades estáticas en Java.");
assert.equal(interfaces.preguntas.find(p => p.id === 70).respuesta_correcta, "D. Ninguna de las anteriores es correcta.");
assert.ok(interfaces.preguntas.find(p => p.id === 71).respuesta_correcta.includes("Acabó"));
assert.equal(interfaces.preguntas.find(p => p.id === 75).respuesta_correcta, "B. Un creador de asistentes de instalación.");
assert.ok(interfaces.preguntas.find(p => p.id === 77).respuesta_correcta.includes("acceso a acciones"));
assert.equal(interfaces.preguntas.find(p => p.id === 79).respuesta_correcta, "C. Paquete sin compresión destinado a una lectura lineal e indivisible.");
assert.equal(interfaces.preguntas.find(p => p.id === 81).respuesta_correcta, "D. Todas las anteriores son correctas.");
assert.equal(interfaces.preguntas.find(p => p.id === 85).respuesta_correcta, "C. Atributo=\"Valor\"");
assert.equal(interfaces.preguntas.find(p => p.id === 86).pregunta, "La sindicación de contenidos usa el lenguaje:");
assert.equal(interfaces.preguntas.find(p => p.id === 88).opciones[3], "D. Todas son correctas.");
assert.equal(interfaces.preguntas.find(p => p.id === 90).respuesta_correcta, "D. Todas las anteriores son incorrectas.");
const testsAccesoDatos = ["u1-test1.json", "u2-test1.json", "u3-test1.json", "u4-test1.json", "u5-test1.json", "u6-test1.json", "u7-test1.json", "u8-test1.json"].flatMap((nombre) =>
  JSON.parse(fs.readFileSync(path.join(root, "contenido/tests/accesoDatos", nombre), "utf8")).preguntas);
const examenAccesoDatos = JSON.parse(fs.readFileSync(path.join(root, "contenido/tests/accesoDatos/examen-final.json"), "utf8"));
const accesoDatos = catalogo.find(a => a.id === "accesoDatos");
assert.equal(examenAccesoDatos.tipo, "examen-final");
const idsExamenAccesoDatos = Array.from({ length: 40 }, (_, i) => i + 1);
assert.deepEqual(examenAccesoDatos.preguntas.map(p => p.numeroOriginal), idsExamenAccesoDatos);
assert.deepEqual(accesoDatos.preguntas, [...examenAccesoDatos.preguntas, ...testsAccesoDatos].map(({ numeroOriginal, ...p }) => p));
assert.deepEqual(accesoDatos.preguntas.map(p => p.id), Array.from({ length: 120 }, (_, i) => i + 1));
assert.deepEqual(bancoDePreguntas.accesoDatos.filter(p => p.id <= 40).map(p => p.correcta), [
  0, 1, 2, 2, 3, 1, 1, 3, 0, 1, 1, 0, 3, 3, 2, 1, 1, 0, 3, 3,
  1, 2, 0, 0, 0, 2, 3, 2, 1, 3, 1, 0, 0, 2, 0, 2, 2, 0, 3, 3
]);
assert.deepEqual(bancoDePreguntas.accesoDatos.filter(p => p.id > 40).map(p => p.correcta),
  [3, 0, 1, 3, 0, 3, 1, 3, 2, 3, 0, 1, 2, 0, 2, 2, 2, 0, 3, 1, 2, 1, 2, 0, 1, 3, 2, 0, 2, 0, 1, 1, 1, 3, 1, 3, 3, 1, 0, 0, 3, 2, 3, 1, 0, 0, 0, 3, 1, 1, 1, 2, 1, 0, 0, 0, 2, 0, 3, 2, 3, 2, 1, 2, 0, 2, 3, 3, 2, 0, 1, 3, 3, 0, 1, 2, 3, 3, 0, 3]);
assert.equal(accesoDatos.preguntas.find(p => p.id === 45).respuesta_correcta, "A. Atomic.");
assert.equal(accesoDatos.preguntas.find(p => p.id === 49).respuesta_correcta, "C. Bases de datos NoSQL.");
assert.equal(accesoDatos.preguntas.find(p => p.id === 57).respuesta_correcta, "C. Las dos anteriores son válidas.");
assert.equal(accesoDatos.preguntas.find(p => p.id === 58).pregunta, "RandomAccessFile es una clase para:");
assert.equal(accesoDatos.preguntas.find(p => p.id === 59).pregunta, "Try, catch y finally se emplean para:");
assert.equal(accesoDatos.preguntas.find(p => p.id === 61).pregunta, "El placeholder más empleado es:");
assert.equal(accesoDatos.preguntas.find(p => p.id === 62).opciones[3], "D. ODBC.");
assert.equal(accesoDatos.preguntas.find(p => p.id === 64).respuesta_correcta, "A. Son un fichero.");
assert.equal(accesoDatos.preguntas.find(p => p.id === 66).respuesta_correcta, "D. Todas las anteriores son incorrectas.");
assert.equal(accesoDatos.preguntas.find(p => p.id === 70).respuesta_correcta, "A. Es posible.");
assert.equal(accesoDatos.preguntas.find(p => p.id === 71).pregunta, "¿Qué es un ORM?");
assert.equal(accesoDatos.preguntas.find(p => p.id === 72).respuesta_correcta, "B. Un framework para aplicar ORM.");
assert.ok(accesoDatos.preguntas.find(p => p.id === 75).respuesta_correcta.includes("clases de Java"));
assert.equal(accesoDatos.preguntas.find(p => p.id === 77).respuesta_correcta, "D. Ninguna de las respuestas anteriores es correcta");
assert.equal(accesoDatos.preguntas.find(p => p.id === 78).respuesta_correcta, "B. Hibernate.cfg.xml");
assert.equal(accesoDatos.preguntas.find(p => p.id === 80).respuesta_correcta, "A. La interfaz Query con el método .createQuery");
assert.equal(accesoDatos.preguntas.find(p => p.id === 81).respuesta_correcta, "D. La opción A y C son correctas.");
assert.equal(accesoDatos.preguntas.find(p => p.id === 83).respuesta_correcta, "D. Todas las anteriores son ciertas.");
assert.equal(accesoDatos.preguntas.find(p => p.id === 85).respuesta_correcta, "A. La función REF(tabla)");
assert.equal(accesoDatos.preguntas.find(p => p.id === 87).pregunta, "¿Qué versión de SQL permite definir estructuras de objetos?");
assert.equal(accesoDatos.preguntas.find(p => p.id === 90).respuesta_correcta, "B. Una clase en ODL");
assert.equal(accesoDatos.preguntas.find(p => p.id === 91).respuesta_correcta, "B. Es la representación de un documento XML en forma arbórea.");
assert.equal(accesoDatos.preguntas.find(p => p.id === 92).opciones[1], "B. DTX");
assert.equal(accesoDatos.preguntas.find(p => p.id === 93).pregunta, "El XPath \"/Departamento/Empleados\":");
assert.equal(accesoDatos.preguntas.find(p => p.id === 95).respuesta_correcta, "A. Obtiene una lista de nodos hijos.");
assert.equal(accesoDatos.preguntas.find(p => p.id === 99).respuesta_correcta, "D. Generar clases a partir de un schema XML");
assert.equal(accesoDatos.preguntas.find(p => p.id === 100).respuesta_correcta, "C. Es una plantilla para crear documento XML, HTML, CSV, ...");
assert.equal(accesoDatos.preguntas.find(p => p.id === 101).respuesta_correcta, "D. Todas las respuestas anteriores son correctas.");
assert.equal(accesoDatos.preguntas.find(p => p.id === 102).respuesta_correcta, "C. Las respuestas A y B son correctas.");
assert.equal(accesoDatos.preguntas.find(p => p.id === 103).respuesta_correcta, "B. rollback()");
assert.equal(accesoDatos.preguntas.find(p => p.id === 106).respuesta_correcta, "C. Las respuestas A y B son correctas.");
assert.equal(accesoDatos.preguntas.find(p => p.id === 110).respuesta_correcta, "A. eXist.");
assert.equal(accesoDatos.preguntas.find(p => p.id === 111).respuesta_correcta, "B. Es igual que un JavaBean.");
assert.equal(accesoDatos.preguntas.find(p => p.id === 112).respuesta_correcta, "D. Todas las opciones son correctas.");
assert.equal(accesoDatos.preguntas.find(p => p.id === 114).pregunta, "¿Qué tipos de EJB hay?");
assert.equal(accesoDatos.preguntas.find(p => p.id === 115).respuesta_correcta, "B. web.xml");
assert.equal(accesoDatos.preguntas.find(p => p.id === 116).respuesta_correcta, "C. <%$ variable = 10 * 10; %>");
assert.equal(accesoDatos.preguntas.find(p => p.id === 117).opciones[0], "A. Tener etiquetas");
assert.equal(accesoDatos.preguntas.find(p => p.id === 118).respuesta_correcta, "D. Las opciones A y C son correctas.");
assert.equal(accesoDatos.preguntas.find(p => p.id === 119).respuesta_correcta, "A. Son programas contenidos en un módulo para ejecutarlos en el lado del servidor web.");
assert.equal(accesoDatos.preguntas.find(p => p.id === 120).respuesta_correcta, "D. El Modelo, la Vista y el Controlador.");
const testsGestion = ["u1-test1.json", "u2-test1.json", "u3-test1.json", "u4-test1.json", "u5-test1.json", "u6-test1.json", "u7-test1.json", "u8-test1.json"].flatMap((nombre) =>
  JSON.parse(fs.readFileSync(path.join(root, "contenido/tests/sistemasGestionEmpresarial", nombre), "utf8")).preguntas);
const examenGestion = JSON.parse(fs.readFileSync(path.join(root, "contenido/tests/sistemasGestionEmpresarial/examen-final.json"), "utf8"));
const gestion = catalogo.find(a => a.id === "sistemasGestionEmpresarial");
assert.equal(examenGestion.tipo, "examen-final");
const idsExamenGestion = Array.from({ length: 40 }, (_, i) => i + 1);
assert.deepEqual(examenGestion.preguntas.map(p => p.numeroOriginal), idsExamenGestion);
assert.deepEqual(gestion.preguntas, [...examenGestion.preguntas, ...testsGestion].map(({ numeroOriginal, ...p }) => p));
assert.deepEqual(gestion.preguntas.map(p => p.id), Array.from({ length: 120 }, (_, i) => i + 1));
assert.deepEqual(bancoDePreguntas.sistemasGestionEmpresarial.filter(p => p.id <= 40).map(p => p.correcta), [
  1, 2, 1, 2, 0, 3, 0, 1, 0, 1, 2, 1, 1, 3, 3, 3, 0, 0, 1, 0,
  0, 1, 0, 1, 3, 1, 1, 2, 0, 3, 1, 3, 1, 2, 1, 2, 0, 3, 3, 1
]);
assert.deepEqual(bancoDePreguntas.sistemasGestionEmpresarial.filter(p => p.id > 40).map(p => p.correcta),
  [3, 1, 0, 2, 0, 2, 3, 1, 1, 3, 3, 3, 1, 1, 0, 2, 2, 0, 3, 3, 1, 1, 1, 3, 3, 0, 2, 2, 0, 2, 2, 0, 2, 3, 1, 1, 0, 3, 1, 1, 2, 2, 2, 1, 1, 0, 3, 0, 3, 3, 1, 1, 2, 3, 3, 2, 1, 0, 3, 3, 2, 2, 2, 2, 3, 2, 1, 3, 1, 1, 1, 1, 1, 0, 1, 0, 2, 3, 2, 1]);
const preguntaApoyo48 = gestion.preguntas.find(p => p.id === 48);
assert.equal(preguntaApoyo48.pregunta, "Las siglas ERP corresponden con:");
assert.equal(preguntaApoyo48.respuesta_correcta, "B. Sistemas de colaboración empresarial.");
assert.equal(gestion.preguntas.find(p => p.id === 53).respuesta_correcta, "B. Data Warehouse.");
assert.equal(gestion.preguntas.find(p => p.id === 59).respuesta_correcta, "D. A y B son correctas.");
assert.equal(gestion.preguntas.find(p => p.id === 60).respuesta_correcta, "D. A y B son correctas.");
assert.equal(gestion.preguntas.find(p => p.id === 61).respuesta_correcta, "B. Vista.");
assert.equal(gestion.preguntas.find(p => p.id === 64).respuesta_correcta, "D. Todas son correctas.");
assert.equal(gestion.preguntas.find(p => p.id === 68).pregunta, "En la instalación de una solución cloud, si activamos el modo desarrollador en el menú de configuración:");
assert.equal(gestion.preguntas.find(p => p.id === 69).respuesta_correcta, "A. PostgreSQL.");
assert.equal(gestion.preguntas.find(p => p.id === 70).respuesta_correcta, "C. Controlador.");
assert.equal(gestion.preguntas.find(p => p.id === 71).respuesta_correcta, "C. La fiabilidad no se puede tocar ni manipular");
assert.ok(gestion.preguntas.find(p => p.id === 71).opciones[0].includes("heterogeneidad nunca está estandarizada"));
assert.equal(gestion.preguntas.find(p => p.id === 73).respuesta_correcta, "C. Registrar el tiempo y una descripción de las acciones realizadas");
assert.equal(gestion.preguntas.find(p => p.id === 77).respuesta_correcta, "A. Aplicación de punto de venta");
assert.equal(gestion.preguntas.find(p => p.id === 80).pregunta, "Las siglas CMR hacen referencia a la aplicación de:");
assert.equal(gestion.preguntas.find(p => p.id === 80).respuesta_correcta, "B. Planificación de actividades");
assert.equal(gestion.preguntas.find(p => p.id === 81).respuesta_correcta, "C. Caída de la eficacia general.");
assert.equal(gestion.preguntas.find(p => p.id === 83).respuesta_correcta, "C. El estudio de viabilidad del sistema.");
assert.equal(gestion.preguntas.find(p => p.id === 88).respuesta_correcta, "A. Dirigido al producto y dirigido al usuario.");
assert.equal(gestion.preguntas.find(p => p.id === 89).pregunta, "¿Qué punto es el resultado del trabajo inicial realizado por el equipo consultor?");
assert.equal(gestion.preguntas.find(p => p.id === 89).respuesta_correcta, "D. Todas son correctas");
assert.equal(gestion.preguntas.find(p => p.id === 91).respuesta_correcta, "B. Capa lógica o ORM, se encarga de las interacciones con los datos.");
assert.equal(gestion.preguntas.find(p => p.id === 92).respuesta_correcta, "B. Res_partner");
assert.equal(gestion.preguntas.find(p => p.id === 95).respuesta_correcta, "D. XPath.");
assert.equal(gestion.preguntas.find(p => p.id === 97).pregunta, "Señala cuál no es un objeto en Odoo:");
assert.equal(gestion.preguntas.find(p => p.id === 100).respuesta_correcta, "D. Todas son correctas");
assert.equal(gestion.preguntas.find(p => p.id === 101).respuesta_correcta, "C. record");
assert.equal(gestion.preguntas.find(p => p.id === 102).respuesta_correcta, "C. QWeb");
assert.equal(gestion.preguntas.find(p => p.id === 103).respuesta_correcta, "C. __init__.py y __manifest__.py");
assert.equal(gestion.preguntas.find(p => p.id === 106).respuesta_correcta, "C. CSV");
assert.equal(gestion.preguntas.find(p => p.id === 109).respuesta_correcta, "B. Se deben construir mediante métodos");
assert.equal(gestion.preguntas.find(p => p.id === 110).respuesta_correcta, "B. ir.ui.view");
assert.equal(gestion.preguntas.find(p => p.id === 111).respuesta_correcta, "B. ir.model.access");
assert.equal(gestion.preguntas.find(p => p.id === 112).respuesta_correcta, "B. Nada");
assert.equal(gestion.preguntas.find(p => p.id === 113).respuesta_correcta, "B. pg_dump");
assert.equal(gestion.preguntas.find(p => p.id === 115).respuesta_correcta, "B. Un servicio intermediario entre solicitudes de clientes y servidores");
assert.equal(gestion.preguntas.find(p => p.id === 117).respuesta_correcta, "C. El superusuario");
assert.equal(gestion.preguntas.find(p => p.id === 119).pregunta, "Indica qué afirmación es cierta acerca del usuario System (OdooBot) a partir de la versión 13:");
assert.equal(gestion.preguntas.find(p => p.id === 120).respuesta_correcta, "B. Configurar los servidores de correo de Odoo");

const elements = new Map();
function element(id) {
  if (!elements.has(id)) elements.set(id, { classList: { add() {}, remove() {}, toggle() {} }, style: {} });
  return elements.get(id);
}
const context = {
  console,
  preguntasMultimediaMoviles: nueva.preguntas,
  preguntasServiciosProcesos: servicios.preguntas,
  preguntasDesarrolloInterfaces: interfaces.preguntas,
  preguntasAccesoDatos: accesoDatos.preguntas,
  preguntasSistemasGestionEmpresarial: gestion.preguntas,
  bancoDePreguntas,
  document: { addEventListener() {}, getElementById: element },
  alert: message => { throw new Error(message); }
};
vm.createContext(context);
vm.runInContext(fs.readFileSync(path.join(root, "www/asignaturas.js"), "utf8"), context);
vm.runInContext(fs.readFileSync(path.join(root, "www/script.js"), "utf8"), context);
assert.equal(context.estaExamenDisponible("multimediaMoviles"), true);
for (const id of anteriores) assert.equal(context.estaExamenDisponible(id), true);
vm.runInContext(`
  resaltarAsignaturaSeleccionada = () => {};
  sincronizarConfigRango = () => {};
  sincronizarConfigAsignatura = () => {};
  actualizarPreviewTotal = () => {};
  mostrarSelectorModo = () => {};
  aplicarUIsegunModo = () => {};
  cargarPregunta = () => {};
  seleccionarAsignatura("multimediaMoviles");
`, context);
assert.equal(element("btn-modo-examen").disabled, false);
vm.runInContext("config.mezclarPreguntas = false;", context);
context.iniciarTest("multimediaMoviles", "examen");
assert.deepEqual(Array.from(vm.runInContext("preguntasActuales.map(p => p.id)", context)), idsExamenMultimedia);
vm.runInContext('config.extras = 2; iniciarTest("multimediaMoviles", "examen");', context);
assert.deepEqual(Array.from(vm.runInContext("preguntasActuales.map(p => p.id)", context)), [...idsExamenMultimedia, 41, 42]);
vm.runInContext(`
  config.extras = 0;
  config.usarRango = true;
  config.rangoDesde = 151;
  config.rangoHasta = 160;
  iniciarTest("multimediaMoviles", "estudio");
`, context);
assert.equal(vm.runInContext("preguntasActuales.length", context), 10);
assert.ok(vm.runInContext("preguntasActuales.every(p => p.id >= 151 && p.id <= 160)", context));
vm.runInContext("config.usarRango = false", context);
for (const p of nueva.preguntas) {
  const shuffled = context.barajarOpcionesPregunta(bancoDePreguntas.multimediaMoviles.find(q => q.id === p.id));
  assert.equal(shuffled.opciones[shuffled.correcta], p.respuesta_correcta);
}
vm.runInContext(`
  modoPendiente = "examen";
  continuarSesionGuardada();
  seleccionarAsignatura("sistemas");
`, context);
assert.equal(element("btn-modo-examen").disabled, false);
// Simulación aislada de un bloque al que aún le falta el ID 40.
vm.runInContext(`
  const asignaturaPrueba = obtenerAsignatura("multimediaMoviles");
  const examenCompleto = asignaturaPrueba.preguntas;
  asignaturaPrueba.preguntas = examenCompleto.filter(p => p.id !== 40);
`, context);
assert.equal(context.estaExamenDisponible("multimediaMoviles"), false);
vm.runInContext('asignaturaPrueba.preguntas = examenCompleto;', context);
assert.equal(context.estaExamenDisponible("multimediaMoviles"), true);
console.log("Multimedia: 40 preguntas de examen y 120 de apoyo. Soluciones, examen con y sin extras y estudio verificados.");

vm.runInContext(`
  preguntasActuales = [];
  seleccionarAsignatura("serviciosProcesos");
  modoPendiente = "estudio";
`, context);
assert.equal(element("btn-modo-examen").disabled, false);
assert.equal(context.estaExamenDisponible("serviciosProcesos"), true);
context.iniciarTest("serviciosProcesos", "examen");
assert.deepEqual(Array.from(vm.runInContext("preguntasActuales.map(p => p.id)", context)), idsExamenServicios);
vm.runInContext('config.extras = 2; iniciarTest("serviciosProcesos", "examen");', context);
assert.deepEqual(Array.from(vm.runInContext("preguntasActuales.map(p => p.id)", context)), [...idsExamenServicios, 41, 42]);
vm.runInContext(`
  config.extras = 0;
  config.usarRango = true;
  config.rangoDesde = 81;
  config.rangoHasta = 90;
  config.mezclarPreguntas = false;
  iniciarTest("serviciosProcesos", "estudio");
`, context);
assert.equal(vm.runInContext("preguntasActuales.length", context), 10);
assert.ok(vm.runInContext("preguntasActuales.every(p => p.id >= 81 && p.id <= 90)", context));
vm.runInContext("config.usarRango = false", context);
for (const p of servicios.preguntas) {
  const shuffled = context.barajarOpcionesPregunta(bancoDePreguntas.serviciosProcesos.find(q => q.id === p.id));
  assert.equal(shuffled.opciones[shuffled.correcta], p.respuesta_correcta);
}
vm.runInContext(`
  const serviciosPrueba = obtenerAsignatura("serviciosProcesos");
  const examenServiciosCompleto = serviciosPrueba.preguntas;
  serviciosPrueba.preguntas = examenServiciosCompleto.filter(p => p.id !== 40);
`, context);
assert.equal(context.estaExamenDisponible("serviciosProcesos"), false);
vm.runInContext('serviciosPrueba.preguntas = examenServiciosCompleto;', context);
assert.equal(context.estaExamenDisponible("serviciosProcesos"), true);
console.log("Servicios y procesos: 40 preguntas de examen y 50 de apoyo. Soluciones, imagen, examen con y sin extras y estudio verificados.");

vm.runInContext(`
  preguntasActuales = [];
  seleccionarAsignatura("desarrolloInterfaces");
  modoPendiente = "estudio";
`, context);
assert.equal(element("btn-modo-examen").disabled, false);
assert.equal(context.estaExamenDisponible("desarrolloInterfaces"), true);
context.iniciarTest("desarrolloInterfaces", "examen");
assert.deepEqual(Array.from(vm.runInContext("preguntasActuales.map(p => p.id)", context)), idsExamenInterfaces);
vm.runInContext('config.extras = 2; iniciarTest("desarrolloInterfaces", "examen");', context);
assert.deepEqual(Array.from(vm.runInContext("preguntasActuales.map(p => p.id)", context)), [...idsExamenInterfaces, 41, 42]);
vm.runInContext(`
  config.extras = 0;
  config.usarRango = true;
  config.rangoDesde = 131;
  config.rangoHasta = 140;
  config.mezclarPreguntas = false;
  iniciarTest("desarrolloInterfaces", "estudio");
`, context);
assert.equal(vm.runInContext("preguntasActuales.length", context), 10);
assert.ok(vm.runInContext("preguntasActuales.every(p => p.id >= 131 && p.id <= 140)", context));
vm.runInContext("config.usarRango = false", context);
for (const p of interfaces.preguntas) {
  const shuffled = context.barajarOpcionesPregunta(bancoDePreguntas.desarrolloInterfaces.find(q => q.id === p.id));
  assert.equal(shuffled.opciones[shuffled.correcta], p.respuesta_correcta);
}
vm.runInContext(`
  const interfacesPrueba = obtenerAsignatura("desarrolloInterfaces");
  const examenInterfacesCompleto = interfacesPrueba.preguntas;
  interfacesPrueba.preguntas = examenInterfacesCompleto.filter(p => p.id !== 40);
`, context);
assert.equal(context.estaExamenDisponible("desarrolloInterfaces"), false);
vm.runInContext('interfacesPrueba.preguntas = examenInterfacesCompleto;', context);
assert.equal(context.estaExamenDisponible("desarrolloInterfaces"), true);
console.log("Desarrollo de interfaces: 40 preguntas de examen y 100 de apoyo. Soluciones, examen con y sin extras y estudio verificados.");

vm.runInContext(`
  preguntasActuales = [];
  seleccionarAsignatura("accesoDatos");
  modoPendiente = "estudio";
`, context);
assert.equal(element("btn-modo-examen").disabled, false);
assert.equal(context.estaExamenDisponible("accesoDatos"), true);
context.iniciarTest("accesoDatos", "examen");
assert.deepEqual(Array.from(vm.runInContext("preguntasActuales.map(p => p.id)", context)), idsExamenAccesoDatos);
vm.runInContext('config.extras = 2; iniciarTest("accesoDatos", "examen");', context);
assert.deepEqual(Array.from(vm.runInContext("preguntasActuales.map(p => p.id)", context)), [...idsExamenAccesoDatos, 41, 42]);
vm.runInContext(`
  config.extras = 0;
  config.usarRango = true;
  config.rangoDesde = 111;
  config.rangoHasta = 120;
  config.mezclarPreguntas = false;
  iniciarTest("accesoDatos", "estudio");
`, context);
assert.equal(vm.runInContext("preguntasActuales.length", context), 10);
assert.ok(vm.runInContext("preguntasActuales.every(p => p.id >= 111 && p.id <= 120)", context));
vm.runInContext("config.usarRango = false", context);
for (const p of accesoDatos.preguntas) {
  const shuffled = context.barajarOpcionesPregunta(bancoDePreguntas.accesoDatos.find(q => q.id === p.id));
  assert.equal(shuffled.opciones[shuffled.correcta], p.respuesta_correcta);
}
vm.runInContext(`
  const accesoDatosPrueba = obtenerAsignatura("accesoDatos");
  const examenAccesoDatosCompleto = accesoDatosPrueba.preguntas;
  accesoDatosPrueba.preguntas = examenAccesoDatosCompleto.filter(p => p.id !== 40);
`, context);
assert.equal(context.estaExamenDisponible("accesoDatos"), false);
vm.runInContext('accesoDatosPrueba.preguntas = examenAccesoDatosCompleto;', context);
assert.equal(context.estaExamenDisponible("accesoDatos"), true);
console.log("Acceso a datos: 40 preguntas de examen y 80 de apoyo. Soluciones, examen con y sin extras y estudio verificados.");

vm.runInContext(`
  preguntasActuales = [];
  seleccionarAsignatura("sistemasGestionEmpresarial");
  modoPendiente = "estudio";
`, context);
assert.equal(element("btn-modo-examen").disabled, false);
assert.equal(context.estaExamenDisponible("sistemasGestionEmpresarial"), true);
context.iniciarTest("sistemasGestionEmpresarial", "examen");
assert.deepEqual(Array.from(vm.runInContext("preguntasActuales.map(p => p.id)", context)), idsExamenGestion);
vm.runInContext('config.extras = 2; iniciarTest("sistemasGestionEmpresarial", "examen");', context);
assert.deepEqual(Array.from(vm.runInContext("preguntasActuales.map(p => p.id)", context)), [...idsExamenGestion, 41, 42]);
vm.runInContext(`
  config.extras = 0;
  config.usarRango = true;
  config.rangoDesde = 111;
  config.rangoHasta = 120;
  config.mezclarPreguntas = false;
  iniciarTest("sistemasGestionEmpresarial", "estudio");
`, context);
assert.equal(vm.runInContext("preguntasActuales.length", context), 10);
assert.ok(vm.runInContext("preguntasActuales.every(p => p.id >= 111 && p.id <= 120)", context));
vm.runInContext("config.usarRango = false", context);
for (const p of gestion.preguntas) {
  const shuffled = context.barajarOpcionesPregunta(bancoDePreguntas.sistemasGestionEmpresarial.find(q => q.id === p.id));
  assert.equal(shuffled.opciones[shuffled.correcta], p.respuesta_correcta);
}
vm.runInContext(`
  const gestionPrueba = obtenerAsignatura("sistemasGestionEmpresarial");
  const examenGestionCompleto = gestionPrueba.preguntas;
  gestionPrueba.preguntas = examenGestionCompleto.filter(p => p.id !== 40);
`, context);
assert.equal(context.estaExamenDisponible("sistemasGestionEmpresarial"), false);
vm.runInContext('gestionPrueba.preguntas = examenGestionCompleto;', context);
assert.equal(context.estaExamenDisponible("sistemasGestionEmpresarial"), true);
console.log("Sistemas de gestión empresarial: 40 preguntas de examen y 80 de apoyo. Soluciones, examen con y sin extras y estudio verificados.");
