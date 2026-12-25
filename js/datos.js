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
    rol: "EJEMPLO: a qué me dedico",
    bienvenida: "EJEMPLO: una frase corta para dar la bienvenida.",
  },

  /* ---------- 2. PROYECTOS (de 6 a 15) ----------
     Cada proyecto va entre { y }, con una coma al final.
     Para agregar uno: copiá un bloque entero, pegalo abajo y cambialo.
     Se cuelga solo en el pasillo, en el orden de esta lista.

     titulo        Nombre del proyecto.
     anio          Año.
     rol           Qué hiciste vos.
     herramientas  Lista: cada una entre comillas y separada por comas.
     sinopsis      2 o 3 líneas.
     link          Dirección completa, con https://  (o "" si no tiene).
     imagen        "img/mi-proyecto.jpg"  (o "" y se dibuja un afiche solo).
     imagenAlt     Qué se ve en la imagen, para quien no puede verla.
  */
  proyectos: [
    {
      titulo: "EJEMPLO Proyecto uno",
      anio: "2026",
      rol: "EJEMPLO: mi rol",
      herramientas: ["EJEMPLO 1", "EJEMPLO 2", "EJEMPLO 3"],
      sinopsis: "EJEMPLO: acá van dos o tres líneas que cuentan de qué se trata el proyecto, qué problema resolvía y qué hiciste vos.",
      link: "https://github.com/Paukozak",
      imagen: "",
      imagenAlt: "",
    },
    {
      titulo: "EJEMPLO Proyecto dos",
      anio: "2026",
      rol: "EJEMPLO: mi rol",
      herramientas: ["EJEMPLO 1", "EJEMPLO 2"],
      sinopsis: "EJEMPLO: acá van dos o tres líneas que cuentan de qué se trata el proyecto, qué problema resolvía y qué hiciste vos.",
      link: "",
      imagen: "",
      imagenAlt: "",
    },
    {
      titulo: "EJEMPLO Proyecto tres",
      anio: "2025",
      rol: "EJEMPLO: mi rol",
      herramientas: ["EJEMPLO 1", "EJEMPLO 2"],
      sinopsis: "EJEMPLO: acá van dos o tres líneas que cuentan de qué se trata el proyecto, qué problema resolvía y qué hiciste vos.",
      link: "",
      imagen: "",
      imagenAlt: "",
    },
    {
      titulo: "EJEMPLO Proyecto cuatro",
      anio: "2025",
      rol: "EJEMPLO: mi rol",
      herramientas: ["EJEMPLO 1", "EJEMPLO 2"],
      sinopsis: "EJEMPLO: acá van dos o tres líneas que cuentan de qué se trata el proyecto, qué problema resolvía y qué hiciste vos.",
      link: "",
      imagen: "",
      imagenAlt: "",
    },
    {
      titulo: "EJEMPLO Proyecto cinco",
      anio: "2024",
      rol: "EJEMPLO: mi rol",
      herramientas: ["EJEMPLO 1", "EJEMPLO 2"],
      sinopsis: "EJEMPLO: acá van dos o tres líneas que cuentan de qué se trata el proyecto, qué problema resolvía y qué hiciste vos.",
      link: "",
      imagen: "",
      imagenAlt: "",
    },
    {
      titulo: "EJEMPLO Proyecto seis",
      anio: "2024",
      rol: "EJEMPLO: mi rol",
      herramientas: ["EJEMPLO 1", "EJEMPLO 2"],
      sinopsis: "EJEMPLO: acá van dos o tres líneas que cuentan de qué se trata el proyecto, qué problema resolvía y qué hiciste vos.",
      link: "",
      imagen: "",
      imagenAlt: "",
    },
  ],

  /* ---------- 3. EXPERIENCIA (la más nueva primero) ---------- */
  experiencia: [
    {
      puesto: "EJEMPLO Puesto uno",
      lugar: "EJEMPLO Empresa",
      periodo: "EJEMPLO 2025 – hoy",
      descripcion: "EJEMPLO: qué hacías ahí, en una o dos líneas.",
    },
    {
      puesto: "EJEMPLO Puesto dos",
      lugar: "EJEMPLO Empresa",
      periodo: "EJEMPLO 2023 – 2025",
      descripcion: "EJEMPLO: qué hacías ahí, en una o dos líneas.",
    },
    {
      puesto: "EJEMPLO Estudios",
      lugar: "EJEMPLO Institución",
      periodo: "EJEMPLO 2020 – 2023",
      descripcion: "EJEMPLO: qué estudiaste, en una o dos líneas.",
    },
  ],

  /* ---------- 4. SOBRE MÍ ----------
     Cada párrafo va entre comillas, con una coma al final.
     Si es largo, la pantalla del cine muestra el comienzo y
     al tocarla se lee completo. */
  sobreMi: {
    titulo: "EJEMPLO: un título sobre mí",
    parrafos: [
      "EJEMPLO: acá va un párrafo corto que cuenta quién sos y qué te gusta hacer.",
      "EJEMPLO: acá va otro párrafo, con lo que estás buscando o aprendiendo ahora.",
    ],
  },

  /* ---------- 5. EXTRAS (cursos, idiomas, hobbies...) ---------- */
  extras: [
    { titulo: "EJEMPLO Idiomas", detalle: "EJEMPLO: qué idiomas hablás y en qué nivel.", link: "" },
    { titulo: "EJEMPLO Cursos", detalle: "EJEMPLO: un curso o certificado que quieras mostrar.", link: "" },
    { titulo: "EJEMPLO Hobbies", detalle: "EJEMPLO: algo que te guste fuera del trabajo.", link: "" },
  ],

  /* ---------- 6. CONTACTOS (la boletería) ----------
     Ojo: lo que pongas acá lo ve cualquiera.
     Sin link, el contacto aparece como "pendiente" y no se puede tocar.
     Para un email, el link es "mailto:nombre@correo.com". */
  contactos: [
    { nombre: "GitHub", texto: "Paukozak", link: "https://github.com/Paukozak" },
    { nombre: "LinkedIn", texto: "EJEMPLO: falta el link", link: "" },
    { nombre: "Email", texto: "EJEMPLO: falta la dirección", link: "" },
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
    ayudaCompu: "Usá la rueda del mouse, W y S o las flechas para caminar",
    ayudaCelular: "Deslizá hacia arriba para entrar",
    vistaSimple: "Vista simple",
    vistaCine: "Entrar al cine",
    boleteria: "Boletería",
    boleteriaTitulo: "Contacto",
    contactoPendiente: "pendiente",
    anterior: "Anterior",
    siguiente: "Siguiente",
    cerrar: "Cerrar",
    anio: "Año",
    rol: "Rol",
    herramientas: "Herramientas",
    verProyecto: "Ver el proyecto",
    verMas: "Ver más",
    abreOtraPestania: "se abre en otra pestaña",
    fin: "Fin",
    finTexto: "Gracias por venir.",
    volverEntrada: "Volver a la entrada",
  },
};
