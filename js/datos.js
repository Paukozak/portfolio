/* ==========================================================
   TODOS LOS TEXTOS DEL PORTFOLIO ESTÁN ACÁ
   ==========================================================
   Cómo editar sin romper nada:

   1. Cambiá solo lo que está ENTRE comillas: "así".
   2. No borres las comas del final de cada línea.
   3. Si un texto lleva comillas adentro, usá las simples: "Dije 'hola'".
   4. Si no tenés un dato, dejalo vacío: "" (no se muestra).
   5. Todo lo que diga EJEMPLO hay que reemplazarlo.

   Guardá el archivo y abrí index.html para ver el cambio.
   ========================================================== */

window.DATOS = {

  /* ---------- 1. LA MARQUESINA DE LA ENTRADA ---------- */
  persona: {
    nombre: "Paula Kozak",
    rol: "Estudiante de Ingeniería en Sistemas",
    bienvenida: "Hago software que se siente vivo, con personalidad visual propia y buena ingeniería detrás.",
  },

  /* ---------- 2. PROYECTOS (de 6 a 15) ----------
     Cada proyecto va entre { y }, con una coma al final.
     Para agregar uno: copiá un bloque entero, pegalo abajo y cambialo.
     Se cuelga solo en el pasillo, en el orden de esta lista.

     LO QUE SE VE PRIMERO
     titulo        Nombre del proyecto.
     anio          Año.
     rol           Qué hiciste vos, en pocas palabras.
     resumen       Una o dos oraciones.
     herramientas  Lista: cada una entre comillas y separada por comas.
     links         Botones: { texto: "Ver la web", link: "https://..." }
     video         "video/mi-proyecto.mp4"  (o "" si no hay). Sin sonido.
     imagen        El afiche: "img/mi-proyecto.webp"  (o "" y se dibuja uno solo).
     imagenAlt     Qué se ve en la imagen, para quien no puede verla.

     LO QUE SIGUE AL BAJAR (todo es opcional)
     contexto      Para qué o para quién se hizo.
     miParte       Qué hiciste vos, con más detalle.
     numeros       { numero: "24", texto: "provincias" }
     partes        { titulo, texto, imagen, imagenAlt }
     porDentro     Lista de oraciones: cómo está hecho.
  */
  proyectos: [
    {
      titulo: "CulturArg",
      anio: "2026",
      rol: "Diseño y desarrollo, sola",
      resumen: "Un mapa interactivo para recorrer los espacios culturales de Argentina, provincia por provincia, hasta llegar a la dirección de cada uno.",
      herramientas: ["React 19", "TypeScript", "D3-geo", "Tailwind CSS", "Zustand", "Vitest"],
      links: [
        { texto: "Abrir el mapa", link: "https://culturaarg.vercel.app/" },
        { texto: "Ver el código", link: "https://github.com/Paukozak/cultura-arg" },
        { texto: "Video en YouTube", link: "https://youtu.be/jTInQMovkg4" },
      ],
      video: "video/culturarg.mp4",
      imagen: "img/culturarg.webp",
      imagenAlt: "Mapa de Argentina con las provincias pintadas según su densidad de espacios culturales",
      contexto: "Lo hice para Contar con Datos 2026, el concurso nacional de visualización de datos. Reúne los datos oficiales de museos, teatros, bibliotecas, cines y librerías, y los cruza con la población del Censo 2022.",
      numeros: [
        { numero: "11.234", texto: "espacios culturales" },
        { numero: "11", texto: "tipos de espacio" },
        { numero: "528", texto: "departamentos y comunas" },
        { numero: "417", texto: "pruebas automáticas" },
      ],
      partes: [
        { titulo: "Cada provincia tiene su ficha", texto: "Un dato curioso y cinco lugares elegidos a mano, con foto y ubicación.", imagen: "img/culturarg/provincia.webp", imagenAlt: "Ficha de Chaco con la Casa de las Culturas destacada" },
        { titulo: "Cantidad no es lo mismo que densidad", texto: "Buenos Aires es segunda en cantidad de espacios y anteúltima por habitante. Se puede cambiar de una vista a la otra.", imagen: "img/culturarg/ranking.webp", imagenAlt: "Dos rankings de provincias, por cantidad y cada 100 mil habitantes" },
        { titulo: "Más cerca: los departamentos", texto: "Cada provincia se abre en sus departamentos para ver cómo se reparten los lugares.", imagen: "img/culturarg/departamentos.webp", imagenAlt: "Mapa de Salta dividido en departamentos" },
        { titulo: "Todos los lugares, con filtros", texto: "Por localidad, departamento, categoría y gestión, con el contacto y el mapa de cada espacio.", imagen: "img/culturarg/listado.webp", imagenAlt: "Listado de espacios de Salta con filtros y un mapa" },
        { titulo: "Pensado también para el celular", texto: "En el teléfono, la ficha de cada provincia sube como una hoja desde abajo.", imagen: "img/culturarg/celulares.webp", imagenAlt: "Tres pantallas de CulturArg en el celular" },
      ],
      porDentro: [
        "El mapa es SVG puro con d3-geo, sin librería de mapas.",
        "Unifiqué 11 planillas con formatos distintos en una sola base, y dejé registrado cada cambio.",
        "Los datos salen de SInCA, Georef y el Censo 2022 del INDEC.",
        "Tiene modo claro y oscuro, y respeta a quien prefiere menos movimiento.",
      ],
    },
    {
      titulo: "Destroy the City",
      anio: "2026",
      rol: "Diseño y desarrollo, sola",
      resumen: "Un puzzle diario en pixel art que se juega adentro de un post de Reddit: tres herramientas y un solo intento para armar la mejor reacción en cadena.",
      herramientas: ["TypeScript", "React 19", "Devvit", "Hono", "Redis", "Vitest"],
      links: [
        { texto: "Ver el código", link: "https://github.com/Paukozak/destroy-the-city" },
      ],
      video: "video/destroy-the-city.mp4",
      imagen: "img/destroy-the-city.webp",
      imagenAlt: "Portada del juego: una ciudad en pixel art con casas y árboles en llamas",
      contexto: "Lo hice para un hackathon de juegos de Reddit. Cada día trae una ciudad nueva y una misión, por ejemplo: volá todos los tanques y salvá el hospital. En la ciudad solo hay edificios, no hay personas.",
      numeros: [
        { numero: "12 × 12", texto: "casilleros por ciudad" },
        { numero: "3", texto: "herramientas por día" },
        { numero: "1", texto: "intento con puntaje" },
        { numero: "847", texto: "pruebas automáticas" },
      ],
      partes: [
        { titulo: "Una misión por día", texto: "Los contadores de tanques, depósitos y edificios cambian en vivo mientras avanza el fuego.", imagen: "img/destroy-the-city/mission.webp", imagenAlt: "Tablero del juego con la misión del día" },
        { titulo: "Cinco herramientas", texto: "Chispa, meteorito, lluvia, topadora y viento. Cada día te tocan tres.", imagen: "img/destroy-the-city/tools.webp", imagenAlt: "Las cinco herramientas del juego y su alcance" },
        { titulo: "La reacción en cadena", texto: "Una chispa llega a un tanque, el tanque explota y prende la manzana de al lado.", imagen: "img/destroy-the-city/chain.webp", imagenAlt: "La ciudad en plena reacción en cadena" },
        { titulo: "Dónde jugó el resto", texto: "Después de tu intento ves un mapa de calor con las jugadas de la comunidad. En la captura hay datos de prueba.", imagen: "img/destroy-the-city/community.webp", imagenAlt: "Mapa de calor con las jugadas de la comunidad" },
        { titulo: "Primero el dedo", texto: "Apretás, arrastrás para apuntar y soltás. Lo probé en un teléfono real, dentro de la app de Reddit.", imagen: "img/destroy-the-city/phones.webp", imagenAlt: "Tres pantallas del juego en el celular" },
      ],
      porDentro: [
        "El servidor no confía en el jugador: recibe solo las jugadas, repite la simulación y calcula el puntaje él mismo.",
        "El motor no usa azar, así que la misma jugada da siempre el mismo resultado.",
        "Un programa resuelve cada nivel para asegurar que se pueda ganar, y que no sea demasiado fácil.",
        "Todo el pixel art está dibujado con código.",
      ],
    },
    {
      titulo: "Data4Quality",
      anio: "2026",
      rol: "Frontend, equipo de 6",
      resumen: "Una historia de datos interactiva sobre qué pasa cuando tenés la plata, pero el banco no te deja usarla.",
      herramientas: ["HTML", "CSS", "JavaScript", "GitHub Pages"],
      links: [
        { texto: "Vivir la historia", link: "https://big-brain-oficial.github.io/data4quality2026/" },
      ],
      video: "video/data4quality.mp4",
      imagen: "img/data4quality.webp",
      imagenAlt: "Un celular con el mensaje: no se pudo realizar el pago",
      contexto: "Empieza con un caso real: una familia que no pudo comprar su casa porque el banco se cayó ese día. Desde ahí muestra las fallas de los bancos del Reino Unido, los avisos de Mercado Pago y casos de 35 países.",
      miParte: "Hice la introducción interactiva y la simulación del pago, los bloques de datos de Reino Unido y Argentina, el diseño para celular, la accesibilidad y el modo presentación.",
      partes: [
        { titulo: "Primero lo vivís", texto: "Vos apretás el botón para pagar la casa nueva. Y el pago no sale.", imagen: "img/data4quality/pago.webp", imagenAlt: "Simulación del pago rechazado, junto a la historia real" },
        { titulo: "Después ves que no fue un mal día", texto: "158 incidentes informados por nueve bancos y entidades: al menos 803 horas de problemas.", imagen: "img/data4quality/reino-unido.webp", imagenAlt: "Gráfico de incidentes por banco en el Reino Unido" },
        { titulo: "Qué significa un 99,99 %", texto: "Suena perfecto, pero son 52 minutos por año sin servicio. La página lo dibuja para que se entienda.", imagen: "img/data4quality/disponibilidad.webp", imagenAlt: "Explicación visual de la disponibilidad de un sistema" },
      ],
      porDentro: [
        "Está hecha sin frameworks: HTML, CSS y JavaScript.",
        "Cada dato tiene su fuente a la vista, y se aclara qué mide y qué no.",
      ],
    },
    {
      titulo: "Catalog Quality",
      anio: "2026",
      rol: "Datos y app, equipo de 5",
      resumen: "Encuentra avisos duplicados, republicados o contradictorios en un catálogo inmobiliario. La última palabra la tiene siempre una persona.",
      herramientas: ["Python", "DuckDB", "scikit-learn", "Streamlit", "SQL"],
      links: [
        { texto: "Ver el código", link: "https://github.com/CienciadeDatos2026/tpi-ODD" },
      ],
      video: "",
      imagen: "img/catalog-quality.webp",
      imagenAlt: "Pantalla de inicio de la app, con las alertas pendientes del catálogo",
      contexto: "Fue el trabajo integrador de la materia Ciencia de Datos, sobre el catálogo de Properati: avisos de todo el país que llegan de varias fuentes y muchas veces repiten la misma propiedad.",
      miParte: "Trabajé en el etiquetado a mano, las variables y los modelos, el procesamiento de texto con los datos personales ocultos, la app del agente y la presentación.",
      numeros: [
        { numero: "3,9 M", texto: "pares de avisos candidatos" },
        { numero: "400", texto: "pares etiquetados a mano" },
        { numero: "0,96", texto: "de precisión media, con texto" },
        { numero: "0,71", texto: "era el punto de partida" },
      ],
      partes: [
        { titulo: "Una app para el equipo de catálogo", texto: "Se le hacen preguntas, se cierra el mes o se revisan avisos nuevos. Cada alerta espera que alguien la apruebe.", imagen: "img/catalog-quality/app.webp", imagenAlt: "Inicio de la app con alertas pendientes, rechazadas y aprobadas" },
        { titulo: "De los datos crudos a la evidencia", texto: "Los datos pasan por tres capas. Al final queda qué unificar, qué revisar y con qué pruebas.", imagen: "img/catalog-quality/datos.webp", imagenAlt: "Diagrama del recorrido de los datos" },
      ],
      porDentro: [
        "Probamos dos familias de modelos y registramos también los experimentos que no funcionaron.",
        "Unificar dos avisos distintos es el error más caro, así que el modelo prioriza no equivocarse.",
        "Se le puede preguntar en español: el sistema arma la consulta a la base de datos.",
      ],
    },
    {
      titulo: "Caminito",
      anio: "2026",
      rol: "Equipo Big Brain",
      resumen: "Celulares en desuso, montados sobre ruedas, que detectan veredas rotas y trazan rutas seguras para personas con movilidad reducida o discapacidad visual.",
      herramientas: ["FreeCAD", "Visor 3D web", "Prototipo interactivo"],
      links: [
        { texto: "Ver el prototipo", link: "https://caminito.vercel.app/prototipo" },
        { texto: "Modelos en 3D", link: "https://caminito.vercel.app" },
        { texto: "Video en YouTube", link: "https://youtu.be/nzMUxgbWwb0" },
      ],
      video: "video/caminito.mp4",
      imagen: "img/caminito.webp",
      imagenAlt: "Modelo 3D del carrito que releva las veredas",
      contexto: "Lo creamos en 28 horas para el Rally Latinoamericano de Innovación 2026 y salimos segundos en nuestra sede, en la categoría Impacto Social. Es una idea conceptual: los recorridos del prototipo son ejemplos.",
      partes: [
        { titulo: "El carrito", texto: "Tres ruedas, celulares abajo que registran el movimiento y cámaras arriba que miran la vereda.", imagen: "img/caminito/modelo.webp", imagenAlt: "Visor 3D con el modelo del carrito y sus medidas" },
        { titulo: "Cada recorrido, a tu manera", texto: "Elegís cómo te movés y qué querés evitar, y comparás tres caminos posibles.", imagen: "img/caminito/recorrido.webp", imagenAlt: "Prototipo con un mapa y las preferencias del recorrido" },
        { titulo: "El soporte para el celular", texto: "Una pieza ajustable para montar el teléfono en cualquier tubo.", imagen: "img/caminito/kit.webp", imagenAlt: "Modelo 3D del soporte para celular" },
      ],
    },
    {
      titulo: "ARIA",
      anio: "2026",
      rol: "Investigación, UTN FRRe",
      resumen: "Un sistema de agentes inteligentes que ayuda a los equipos ágiles a clasificar, validar, completar y priorizar sus requerimientos.",
      herramientas: ["Sistema multiagente", "Requerimientos ágiles"],
      links: [],
      video: "",
      imagen: "",
      imagenAlt: "",
      dibujo: 2,
      contexto: "Es un proyecto de investigación del grupo CInApTIC, de la UTN Resistencia, y parte de la tesis doctoral de Gabriela Tomaselli.",
      miParte: "Participo como estudiante investigadora. Lo presenté junto a Valentino Honnorat en CONAIISI 2026, el congreso nacional de ingeniería en informática y sistemas.",
    },
    {
      titulo: "EnviGo",
      anio: "2025",
      rol: "Frontend, equipo de 10",
      resumen: "El módulo de logística de un sistema de microservicios: calcula cuánto cuesta un envío, lo crea y permite seguirlo.",
      herramientas: ["Next.js", "TypeScript", "Tailwind CSS", "NestJS", "MySQL", "Docker", "Keycloak"],
      links: [
        { texto: "Ver el código", link: "https://github.com/FRRe-DS/2025-03-TPI" },
      ],
      video: "video/envigo.mp4",
      imagen: "img/envigo.webp",
      imagenAlt: "Pantalla de EnviGo con el detalle de un envío en tránsito",
      contexto: "Fue el trabajo integrador de la materia Desarrollo de Software. Se conecta con los módulos de Compras y Stock, que hicieron otros equipos.",
      miParte: "Armé la base del frontend y su diseño: la página de inicio, el cálculo de costos y el seguimiento de envíos, con sus mensajes de error.",
      partes: [
        { titulo: "La entrada", texto: "Una portada simple y tres caminos: calcular, crear o consultar un envío.", imagen: "img/envigo/inicio.webp", imagenAlt: "Portada de EnviGo: tu carga, nuestro compromiso" },
        { titulo: "Cuánto cuesta enviarlo", texto: "Con la dirección, el transporte y los productos, muestra el costo estimado.", imagen: "img/envigo/costo.webp", imagenAlt: "Resultado del cálculo de costo de un envío" },
        { titulo: "Dónde está mi envío", texto: "El estado, la fecha estimada, las direcciones y los productos, todo en una pantalla.", imagen: "img/envigo/seguimiento.webp", imagenAlt: "Detalle de un envío en tránsito" },
      ],
      porDentro: [
        "Cada módulo es un servicio aparte, y todos se levantan juntos con Docker.",
        "El inicio de sesión pasa por Keycloak.",
        "Las pantallas se prueban solas con Cypress. El video usa esos datos de prueba.",
      ],
    },
    {
      titulo: "Bahía",
      anio: "2022",
      rol: "Frontend, equipo de 2",
      resumen: "El sitio de una agencia de relaciones públicas y comunicación estratégica de Resistencia.",
      herramientas: ["Django", "HTML", "CSS", "JavaScript"],
      links: [
        { texto: "Visitar el sitio", link: "https://bahia-web-lime.vercel.app/inicio" },
      ],
      video: "video/bahia.mp4",
      imagen: "img/bahia.webp",
      imagenAlt: "Portada del sitio de Bahía: surfeando las tormentas de tu marca",
      contexto: "Fue nuestro proyecto de la secundaria técnica, junto a Luz María Roldán, para una agencia real.",
      miParte: "Me encargué del frontend: las páginas, los estilos y la interacción.",
      partes: [
        { titulo: "Con la identidad de la agencia", texto: "Olas, colores y dibujos de mar acompañan todo el recorrido.", imagen: "img/bahia/inicio.webp", imagenAlt: "Portada del sitio de Bahía" },
        { titulo: "Lo que dicen sus clientes", texto: "Testimonios, servicios y contacto, en un sitio corto y directo.", imagen: "img/bahia/clientes.webp", imagenAlt: "Sección de testimonios de clientes" },
      ],
    },
  ],

  /* ---------- 3. EXPERIENCIA (la más nueva primero) ---------- */
  experiencia: [
    {
      puesto: "Estudiante investigadora",
      lugar: "UTN Facultad Regional Resistencia",
      periodo: "Junio 2026 – hoy",
      descripcion: "Participo en ARIA, un proyecto del grupo CInApTIC que usa inteligencia artificial para mejorar la calidad de los requerimientos en equipos ágiles. Lo presentamos en CONAIISI 2026.",
    },
    {
      puesto: "Becaria en Desarrollo Profesional",
      lugar: "Secretaría de Asuntos Universitarios, UTN FRRe",
      periodo: "Abril 2026 – hoy",
      descripcion: "Soy el nexo entre la facultad y sus graduados. Difundo capacitaciones y oportunidades de empleo, creo contenido para LinkedIn e Instagram y armo propuestas para acompañar su crecimiento profesional.",
    },
    {
      puesto: "Asistente de Cuentas",
      lugar: "Bahía Comunicación Estratégica",
      periodo: "Enero 2022 – enero 2023",
      descripcion: "Llevé adelante estrategias de comunicación para distintos clientes: redacción, programación de redes con calendario editorial y organización del material de cada campaña.",
    },
    {
      puesto: "Ingeniería en Sistemas de Información",
      lugar: "Universidad Tecnológica Nacional",
      periodo: "2023 – hoy",
      descripcion: "Estoy cursando el cuarto año de la carrera.",
    },
    {
      puesto: "Técnica en Informática",
      lugar: "E.E.T. N.º 24 Simón de Iriondo",
      periodo: "2017 – 2022",
      descripcion: "Título secundario de Técnica en Informática Profesional y Personal.",
    },
  ],

  /* ---------- 4. SOBRE MÍ ----------
     Cada párrafo va entre comillas, con una coma al final.
     Si es largo, la pantalla del cine muestra el comienzo y
     al tocarla se lee completo. */
  sobreMi: {
    titulo: "Software con personalidad",
    parrafos: [
      "Soy Paula, estudiante avanzada de Ingeniería en Sistemas de Información en la UTN, y vivo en Resistencia, Chaco.",
      "Me importa crear software que se sienta vivo: productos con identidad visual propia, respaldados por ingeniería sólida, arquitectura limpia y pruebas automatizadas.",
    ],
  },

  /* ---------- 5. EXTRAS (cursos, idiomas, hobbies...) ---------- */
  extras: [
    { titulo: "Programación competitiva", detalle: "Llegué con mi equipo a la regional latinoamericana de ICPC en 2025 y 2026. En el TAP 2026 salimos terceros en nuestra sede.", link: "https://github.com/Paukozak/icpc-practice" },
    { titulo: "Tecnologías", detalle: "TypeScript, JavaScript, Python y C++. React, Next.js, Tailwind CSS y Django. MySQL, MongoDB y Redis. Git, Docker, Vitest y Figma.", link: "" },
    { titulo: "Idiomas", detalle: "Inglés avanzado (C1, con First Certificate) y alemán básico.", link: "" },
    { titulo: "Cursos", detalle: "Selenium con Python (Test Automation University, 2026), Pandas (Kaggle, 2026), Gestor de Redes Sociales (Paulo Freire, 2025), Git y GitHub (Platzi, 2023), HTML y CSS (Platzi, 2022).", link: "" },
  ],

  /* ---------- 6. CONTACTOS (la boletería) ----------
     Ojo: lo que pongas acá lo ve cualquiera.
     Sin link, el contacto aparece como "pendiente" y no se puede tocar.
     Para un email, el link es "mailto:nombre@correo.com". */
  contactos: [
    { nombre: "GitHub", texto: "Paukozak", link: "https://github.com/Paukozak" },
    { nombre: "LinkedIn", texto: "paula-kozak", link: "https://www.linkedin.com/in/paula-kozak/" },
  ],

  /* ---------- 7. CV ----------
     1. Guardá el PDF dentro de la carpeta cv.
     2. Escribí acá su ubicación, por ejemplo: "cv/paula-kozak.pdf"
     Mientras esté vacío, el botón avisa que falta y no lleva a ningún lado. */
  cv: {
    archivo: "",
    texto: "Descargar CV",
    textoPendiente: "CV disponible pronto",
  },

  /* ---------- 8. NOMBRES DE LAS SECCIONES ---------- */
  secciones: {
    entrada: "Entrada",
    proyectos: "Proyectos",
    experiencia: "Experiencia",
    sobreMi: "Sobre mí",
    extras: "Extras",
  },

  /* ---------- 9. OTROS TEXTOS DE LA PANTALLA ---------- */
  textos: {
    carteleraArriba: "Hoy en cartelera",
    bienvenidaTitulo: "Hoy hay función",
    bienvenidaDetalle: "Pasá, está por empezar",
    // Cómo moverse. En el celular se muestra la que dice "Celular".
    guiaTitulo: "Avanzá con las flechas",
    guiaMouse: "o con la rueda del mouse",
    guiaCelular: "Deslizá hacia arriba para entrar",
    boleteria: "Boletería",
    boleteriaAclaracion: "(contacto)",
    entrar: "Entrar",
    verFicha: "Ver proyecto",
    leerMas: "Leer más",
    proyectoAnterior: "Anterior",
    proyectoSiguiente: "Siguiente",
    vistaSimple: "Ver en lista",
    vistaCine: "Ver como cine",
    contacto: "Contacto",
    boleteriaTitulo: "Contacto",
    contactoPendiente: "pendiente",
    anterior: "Anterior",
    siguiente: "Siguiente",
    cerrar: "Cerrar",
    anio: "Año",
    rol: "Rol",
    herramientas: "Tecnologías",
    contexto: "De qué se trata",
    miParte: "Qué hice yo",
    numeros: "En números",
    porDentro: "Cómo está hecho",
    videoDe: "Video del proyecto",
    sigue: "Próxima función",
    volverAlCine: "Volver",
    verProyecto: "Ver el proyecto completo",
    verProyectos: "Ver proyectos",
    verMas: "Ver más",
    abreOtraPestania: "se abre en otra pestaña",
    fin: "Fin",
    finTexto: "Gracias por venir. ¿Seguimos la charla?",
    finDetalle: "Terminó el recorrido",
    volverEntrada: "Volver a la entrada",
    volver: "Volver",
  },
};
