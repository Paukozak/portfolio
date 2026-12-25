/* Afiches, y lo que se abre al tocar algo: la página de un proyecto
   (a pantalla completa) o una ficha corta de texto. */
(function (Cine) {
  const { crear } = Cine;

  // El afiche mide 38 x 56 "em": cambiando la letra base se agranda entero.
  Cine.crearAfiche = function (proyecto, indice) {
    const titulo = proyecto.titulo || "";
    const dibujo = (proyecto.dibujo ?? indice) % Cine.dibujos.length;
    const lamina = crear("div", { clase: "afiche-lamina" });
    if (proyecto.imagen) {
      const imagen = crear("img", { src: proyecto.imagen, alt: "", decoding: "async", draggable: "false" });
      // Si la imagen no existe, queda un afiche dibujado.
      imagen.addEventListener("error", () => { lamina.innerHTML = Cine.dibujos[dibujo]; });
      lamina.append(imagen);
    } else lamina.innerHTML = Cine.dibujos[dibujo];
    const largo = titulo.length > 30 || Cine.palabraLarga(titulo, 14) ? " titulo-largo" : "";
    return crear("div", { clase: "afiche" + largo }, lamina,
      crear("div", { clase: "afiche-textos" },
        crear("span", { clase: "afiche-titulo", texto: titulo }),
        crear("span", { clase: "afiche-rol", texto: proyecto.anio })));
  };

  let ventana, cuerpo, volverA, otroCuadro, proyectoAbierto = null;

  function preparar() {
    ventana = document.getElementById("ficha");
    cuerpo = ventana.querySelector(".ficha-cuerpo");
    const boton = ventana.querySelector(".ficha-cerrar");
    boton.setAttribute("aria-label", DATOS.textos.cerrar);
    boton.addEventListener("click", salir);
    ventana.addEventListener("click", (e) => { if (e.target === ventana) salir(); });
    ventana.addEventListener("keydown", (e) => {
      if (e.key === "Escape") { e.preventDefault(); salir(); }
    });
    // Por si el navegador la cierra por su cuenta (botón atrás de Android).
    ventana.addEventListener("close", alCerrar);
  }

  function abrir(contenido, tipo) {
    if (!ventana) preparar();
    if (ventana.open) return false;
    volverA = document.activeElement;
    otroCuadro = null;
    llenar(contenido, tipo);
    if (Cine.congelar) Cine.congelar(true);
    ventana.showModal();
    ventana.scrollTop = 0;
    // Se abre en círculo desde lo que se tocó, como en el cine mudo.
    const desde = volverA && volverA.closest("#mundo") ? volverA.getBoundingClientRect() : null;
    const marco = ventana.getBoundingClientRect();
    ventana.style.setProperty("--ix", desde ? `${desde.left + desde.width / 2 - marco.left}px` : "50%");
    ventana.style.setProperty("--iy", desde ? `${desde.top + desde.height / 2 - marco.top}px` : "50%");
    ventana.classList.add("ficha-abriendo");
    return true;
  }

  function llenar(contenido, tipo) {
    cuerpo.replaceChildren(...contenido.filter(Boolean));
    ventana.className = "ficha ficha-" + tipo;
  }

  // La persona la cierra: si es un proyecto, también se vuelve en el historial.
  function salir() {
    if (proyectoAbierto != null && Cine.alSalirDeProyecto && Cine.alSalirDeProyecto()) return;
    cerrar();
  }

  function cerrar() {
    if (!ventana || !ventana.open) return;
    ventana.close();
    alCerrar();
  }

  function alCerrar() {
    if (!volverA) return;
    for (const video of cuerpo.querySelectorAll("video")) video.pause();
    const cuadro = otroCuadro;
    (cuadro || volverA).focus({ preventScroll: true });
    volverA = otroCuadro = proyectoAbierto = null;
    if (Cine.congelar) Cine.congelar(false);
    if (cuadro) Cine.pararFrenteA(cuadro);
  }

  Cine.cerrarFicha = cerrar;
  Cine.fichaAbierta = () => Boolean(ventana && ventana.open);
  Cine.proyectoAbierto = () => proyectoAbierto;

  /* ---------- Página de un proyecto ---------- */

  // La dirección de cada proyecto: "Destroy the City" es #proyecto-destroy-the-city.
  Cine.hashDeProyecto = (indice) => "#proyecto-" + (DATOS.proyectos[indice].titulo || String(indice))
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  Cine.proyectoDeHash = (hash) => (DATOS.proyectos || []).findIndex((_, i) => Cine.hashDeProyecto(i) === hash);

  Cine.abrirProyecto = function (proyecto, indice, sinHistoria) {
    if (Cine.fichaAbierta() && proyectoAbierto != null) return pasarA(indice, sinHistoria);
    if (!abrir(paginaDeProyecto(proyecto, indice), "proyecto")) return;
    proyectoAbierto = indice;
    if (!sinHistoria) Cine.alAbrirProyecto(indice, false);
    cuerpo.querySelector("h2").focus({ preventScroll: true });
    arrancarVideo();
  };

  function pasarA(indice, sinHistoria) {
    if (indice === proyectoAbierto) return;
    llenar(paginaDeProyecto(DATOS.proyectos[indice], indice), "proyecto");
    ventana.scrollTop = 0;
    proyectoAbierto = indice;
    otroCuadro = document.documentElement.classList.contains("en-cine")
      ? document.querySelectorAll("#mundo .cuadro-afiche")[indice] : null;
    if (!sinHistoria) Cine.alAbrirProyecto(indice, true);
    cuerpo.querySelector("h2").focus({ preventScroll: true });
    arrancarVideo();
  }

  function arrancarVideo() {
    const video = cuerpo.querySelector("video");
    if (video && !Cine.quiereMenosMovimiento()) video.play().catch(() => {});
  }

  function paginaDeProyecto(p, indice) {
    const t = DATOS.textos;
    const total = DATOS.proyectos.length;
    const bloque = (titulo, contenido) => contenido &&
      crear("section", { clase: "pelicula-bloque" }, crear("h3", { texto: titulo }), contenido);
    const parrafo = (texto) => texto ? crear("p", { texto }) : null;

    let pantalla;
    if (p.video) {
      pantalla = crear("video", {
        src: p.video, poster: (p.partes && p.partes[0] && p.partes[0].imagen) || p.imagen || null,
        controls: true, loop: true, playsinline: true, preload: "metadata", "aria-label": `${t.videoDe} ${p.titulo}`,
      });
      pantalla.muted = true;
    } else if (p.partes && p.partes[0] && p.partes[0].imagen) {
      pantalla = crear("img", { src: p.partes[0].imagen, alt: p.partes[0].imagenAlt || "" });
    } else {
      pantalla = crear("div", { clase: "pelicula-dibujo", "aria-hidden": "true" });
      pantalla.innerHTML = Cine.dibujos[(p.dibujo ?? indice) % Cine.dibujos.length];
    }

    const links = (p.links || []).map((l, i) => Cine.crearLink(l.link, l.texto, i ? "boton boton-suave" : "boton"));
    const partes = (p.partes || []).map((parte) => crear("figure", { clase: "pelicula-parte" },
      crear("figcaption", {}, crear("h3", { texto: parte.titulo }), parrafo(parte.texto)),
      parte.imagen && crear("img", { src: parte.imagen, alt: parte.imagenAlt || "", loading: "lazy", decoding: "async" })));

    const siguiente = (indice + 1) % total;
    const proximo = DATOS.proyectos[siguiente];
    const sigue = crear("button", { type: "button", clase: "pelicula-sigue" },
      crear("span", {}, crear("span", { clase: "pelicula-sigue-aviso", texto: t.sigue }), crear("span", { clase: "pelicula-sigue-titulo", texto: proximo.titulo })),
      proximo.imagen && crear("img", { src: proximo.imagen, alt: "", loading: "lazy" }));
    sigue.addEventListener("click", () => pasarA(siguiente));

    return [
      crear("div", { clase: "pelicula-inicio" },
        crear("div", { clase: "pelicula-resumen" },
          crear("h2", { id: "ficha-titulo", tabindex: "-1", texto: p.titulo }),
          crear("p", { clase: "pelicula-dato", texto: [p.anio, p.rol].filter(Boolean).join(", ") }),
          crear("p", { clase: "pelicula-bajada", texto: p.resumen }),
          p.herramientas && p.herramientas.length && crear("ul", { clase: "pelicula-tecnologias", "aria-label": t.herramientas },
            ...p.herramientas.map((texto) => crear("li", { texto }))),
          links.length && crear("div", { clase: "pelicula-links" }, ...links)),
        crear("div", { clase: "pelicula-pantalla" }, pantalla)),
      crear("div", { clase: "pelicula-detalle" },
        bloque(t.contexto, parrafo(p.contexto)),
        bloque(t.miParte, parrafo(p.miParte)),
        bloque(t.numeros, p.numeros && crear("dl", { clase: "pelicula-numeros" }, ...p.numeros.map((n) =>
          crear("div", {}, crear("dt", { texto: n.texto }), crear("dd", { texto: n.numero }))))),
        ...partes,
        bloque(t.porDentro, p.porDentro && crear("ul", {}, ...p.porDentro.map((texto) => crear("li", { texto }))))),
      total > 1 && sigue,
    ];
  }

  /* ---------- Fichas cortas ---------- */
  const titulo = (texto) => crear("h2", { id: "ficha-titulo", texto });
  const linea = (texto) => texto ? crear("p", { clase: "ficha-linea", texto }) : null;

  Cine.abrirExperiencia = (item) => abrir([
    titulo(item.puesto), linea(item.lugar), linea(item.periodo), crear("p", { texto: item.descripcion }),
  ], "texto");

  Cine.abrirSobreMi = () => abrir([
    titulo(DATOS.sobreMi.titulo), ...(DATOS.sobreMi.parrafos || []).map((texto) => crear("p", { texto })),
  ], "texto");

  Cine.abrirExtra = (item) => abrir([
    titulo(item.titulo), crear("p", { texto: item.detalle }),
    item.link && Cine.crearLink(item.link, DATOS.textos.verMas, "boton"),
  ], "texto");
})(window.Cine);
