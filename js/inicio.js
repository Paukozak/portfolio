/* Arranque: header, boletería, direcciones (#proyectos...) y cambio de vista. */
(function (Cine) {
  if (!window.DATOS) {
    const aviso = document.createElement("p");
    aviso.className = "aviso-error";
    aviso.textContent = "Hay un error de escritura en js/datos.js (suele ser una coma o una comilla que falta). Deshacé el último cambio y volvé a probar.";
    document.body.replaceChildren(aviso);
    return;
  }

  const { crear, hashDe } = Cine;
  const t = DATOS.textos;
  const raiz = document.documentElement;
  const porId = (id) => document.getElementById(id);
  const HASH_SIMPLE = "#vista-simple";
  let vista = null;
  let cineListo = false;

  const conocidas = Object.keys(DATOS.secciones);
  const seccionDeHash = () => conocidas.find((id) => hashDe(id) === location.hash);

  function historia(metodo, seccion, hash) {
    try {
      history[metodo]({ vista, seccion }, "", hash);
    } catch (error) { /* Algunos navegadores no lo permiten al abrir el archivo con doble clic. */ }
  }

  /* ---------- Vistas ---------- */
  function mostrar(nueva) {
    if (nueva === vista) return;
    Cine.cerrarFicha();
    cerrarBoleteria();
    if (vista === "cine") Cine.activarPasillo(false);
    vista = nueva;
    raiz.classList.toggle("en-cine", nueva === "cine");
    raiz.classList.toggle("en-simple", nueva === "simple");
    porId("cambiar-vista").textContent = nueva === "cine" ? t.vistaSimple : t.vistaCine;
    if (nueva === "cine") {
      if (!cineListo) { Cine.prepararPasillo(); armarTira(); cineListo = true; }
      Cine.activarPasillo(true);
    } else {
      window.scrollTo(0, 0);
      marcar("entrada");
    }
  }

  function cambiarVista(nueva, seccion) {
    mostrar(nueva);
    if (nueva === "simple") {
      historia("pushState", seccion || null, seccion ? hashDe(seccion) : HASH_SIMPLE);
      if (seccion) irEnSimple(seccion);
      else porId("simple-entrada").focus({ preventScroll: true });
    } else {
      const donde = Cine.seccionActual();
      historia("pushState", donde, hashDe(donde));
      marcar(donde);
      Cine.abrirTelon();
    }
  }

  function irEnSimple(id) {
    const el = porId("simple-" + id);
    if (id === "entrada") window.scrollTo(0, 0);
    else el.scrollIntoView();
    el.focus({ preventScroll: true });
  }

  function marcar(id) {
    raiz.dataset.sala = id;
    for (const link of document.querySelectorAll("#cabecera [data-ir]")) {
      if (link.dataset.ir === id) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    }
  }

  /* ---------- Página de un proyecto: tiene su propia dirección ---------- */
  Cine.alAbrirProyecto = function (indice, reemplazar) {
    const propio = reemplazar ? (history.state || {}).propio : true;
    try {
      history[reemplazar ? "replaceState" : "pushState"]({ vista, seccion: "proyectos", propio }, "", Cine.hashDeProyecto(indice));
    } catch (error) { /* Igual que arriba: sin historial, se cierra y listo. */ }
  };
  // Devuelve true si alcanza con volver atrás en el historial.
  Cine.alSalirDeProyecto = function () {
    if (Cine.proyectoDeHash(location.hash) < 0) return false;
    if ((history.state || {}).propio) { history.back(); return true; }
    historia("replaceState", "proyectos", hashDe("proyectos"));
    return false;
  };

  // Lee la dirección (o el botón "atrás") y va ahí, sin caminar.
  function seguirDireccion() {
    const guardado = history.state || {};
    const proyecto = Cine.proyectoDeHash(location.hash);
    if (proyecto >= 0) {
      const enSimple = guardado.vista ? guardado.vista === "simple" : vista === "simple";
      if (vista !== (enSimple ? "simple" : "cine") || !Cine.fichaAbierta()) mostrar(enSimple ? "simple" : "cine");
      if (vista === "cine" && !Cine.fichaAbierta()) Cine.pararFrenteA(document.querySelectorAll("#mundo .cuadro-afiche")[proyecto]);
      marcar("proyectos");
      Cine.abrirProyecto(DATOS.proyectos[proyecto], proyecto, true);
      return;
    }
    // Volver de un proyecto deja todo como estaba.
    if (Cine.proyectoAbierto() != null && (!guardado.vista || guardado.vista === vista)) {
      Cine.cerrarFicha();
      // El navegador corre la página al volver atrás: la dejamos donde está la cámara.
      requestAnimationFrame(() => requestAnimationFrame(Cine.sujetarScroll));
      return;
    }
    const seccion = guardado.seccion || seccionDeHash();
    const simple = guardado.vista ? guardado.vista === "simple" : location.hash === HASH_SIMPLE || (vista === "simple");
    mostrar(simple ? "simple" : "cine");
    if (simple) {
      if (seccion) irEnSimple(seccion);
      else window.scrollTo(0, 0);
    } else {
      Cine.cerrarFicha();
      Cine.irASeccion(seccion || "entrada", true);
      marcar(seccion || "entrada");
    }
    historia("replaceState", seccion || null, location.hash || hashDe("entrada"));
  }

  Cine.alCambiarSeccion = function (id) {
    marcar(id);
    if ((history.state || {}).seccion !== id) historia("replaceState", id, hashDe(id));
  };

  Cine.alAvanzar = function (s, largo) {
    porId("flecha-izq").disabled = s < 8;
    porId("flecha-der").disabled = s > largo - 8;
  };

  // Al frenar, el lector de pantalla cuenta qué hay enfrente.
  Cine.alFrenar = function (parada) {
    const texto = `${parada.titulo}. ${parada.detalle}`;
    if (porId("aviso").textContent !== texto) porId("aviso").textContent = texto;
  };

  function mostrarParada(parada) {
    frente = parada;
    const donde = porId("donde");
    donde.querySelector(".donde-titulo").textContent = parada.titulo;
    donde.querySelector(".donde-detalle").textContent = parada.detalle;
    donde.querySelector(".donde-accion").textContent = parada.accion || "";
    donde.disabled = !parada.abrir;
  }

  // En la entrada y en el primer cuadro: cómo se avanza.
  function armarGuia(tactil) {
    const dibujo = (clase, svg) => { const el = crear("span", { clase, "aria-hidden": "true" }); el.innerHTML = svg; return el; };
    const flecha = (d) => `<svg viewBox="0 0 24 24"><path d="${d}"/></svg>`;
    const guia = porId("guia");
    guia.append(crear("span", { texto: tactil ? t.guiaCelular : t.guiaTitulo }));
    if (tactil) guia.append(dibujo("tecla", flecha("M12 20V4M6 10l6-6 6 6")));
    else guia.append(dibujo("tecla", flecha("M5 12h14M13 6l6 6-6 6")), crear("span", { texto: t.guiaMouse }), dibujo("guia-mouse", "<i></i>"));
    guia.addEventListener("click", () => Cine.pasarCuadro(1));
  }

  // El grano de la película, hecho una sola vez.
  function armarGrano() {
    const hoja = crear("canvas", { width: 220, height: 220 });
    const pincel = hoja.getContext("2d");
    const puntos = pincel.createImageData(220, 220);
    for (let i = 0; i < puntos.data.length; i += 4) {
      const tono = Math.random() * 255;
      puntos.data.set([tono, tono, tono, 255], i);
    }
    pincel.putImageData(puntos, 0, 0);
    porId("grano").style.backgroundImage = `url(${hoja.toDataURL()})`;
  }

  /* La tira de abajo: un cuadradito por cada cosa para ver, con el color de su sala. */
  let frente = null;
  let marcada = -1;
  function armarTira() {
    porId("tira").append(...Cine.paradas.map((parada, i) => {
      const cuadro = crear("button", { type: "button", tabindex: "-1", clase: "sala-" + parada.seccion, title: `${parada.titulo} (${parada.detalle})` });
      cuadro.addEventListener("click", () => Cine.irAParada(i));
      return cuadro;
    }));
  }
  Cine.alPasar = function (indice) {
    if (indice === marcada) return;
    marcada = indice;
    // Las instrucciones acompañan la entrada y el primer cuadro.
    porId("guia").classList.toggle("guia-visible", indice < 2);
    porId("guia").classList.toggle("guia-seguir", indice === 1);
    raiz.classList.toggle("en-entrada", indice === 0);
    mostrarParada(Cine.paradas[indice]);
    [...porId("tira").children].forEach((cuadro, i) => {
      cuadro.classList.toggle("vista", i < indice);
      cuadro.classList.toggle("actual", i === indice);
    });
  };

  /* ---------- Boletería ---------- */
  const botonBoleteria = porId("boton-boleteria");
  const panelBoleteria = porId("panel-boleteria");

  function cerrarBoleteria() {
    const abierta = !panelBoleteria.hidden;
    panelBoleteria.hidden = true;
    botonBoleteria.setAttribute("aria-expanded", "false");
    return abierta;
  }

  Cine.abrirContacto = function () {
    panelBoleteria.hidden = false;
    botonBoleteria.setAttribute("aria-expanded", "true");
  };
  botonBoleteria.addEventListener("click", () => { if (!cerrarBoleteria()) Cine.abrirContacto(); });
  document.addEventListener("click", (e) => { if (!e.target.closest("#boleteria")) cerrarBoleteria(); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !Cine.fichaAbierta() && cerrarBoleteria()) botonBoleteria.focus();
  });

  /* ---------- Textos fijos ---------- */
  document.title = `${DATOS.persona.nombre} · Portfolio`;
  const cabecera = porId("cabecera");
  cabecera.querySelector(".marca").textContent = DATOS.persona.nombre;
  const nav = cabecera.querySelector("nav");
  for (const id of conocidas) {
    if (id !== "entrada") nav.append(crear("a", { href: hashDe(id), "data-ir": id, texto: DATOS.secciones[id] }));
  }
  botonBoleteria.querySelector("span").append(crear("b", { texto: t.boleteria }), crear("small", { texto: t.boleteriaAclaracion }));
  panelBoleteria.append(crear("h2", { texto: t.boleteriaTitulo }), Cine.listaContactos(), Cine.crearBotonCV());
  porId("flecha-izq").setAttribute("aria-label", t.anterior);
  porId("flecha-der").setAttribute("aria-label", t.siguiente);
  porId("presentacion").firstChild.textContent = DATOS.persona.nombre;
  porId("presentacion").lastChild.textContent = DATOS.persona.rol;
  armarGrano();
  armarGuia(window.matchMedia("(pointer: coarse)").matches);
  Cine.armarVistaSimple();

  /* ---------- Clics ---------- */
  document.addEventListener("click", (e) => {
    if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.shiftKey || e.button) return;
    const boton = e.target.closest("[data-vista]");
    if (boton) return cambiarVista(boton.dataset.vista);
    const link = e.target.closest("a[data-ir]");
    if (!link) return;
    e.preventDefault();
    const id = link.dataset.ir;
    // El nombre lleva siempre a la entrada del cine, también desde la lista.
    if (vista === "simple" && link.matches(".marca") && !sinAnimaciones) {
      mostrar("cine");
      Cine.irASeccion("entrada", true);
      historia("pushState", "entrada", hashDe("entrada"));
      marcar("entrada");
      Cine.abrirTelon();
      return;
    }
    if ((history.state || {}).seccion !== id || location.hash !== hashDe(id)) historia("pushState", id, hashDe(id));
    if (vista === "simple") irEnSimple(id);
    else { marcar(id); Cine.irASeccion(id); }
  });
  porId("cambiar-vista").addEventListener("click", () => cambiarVista(vista === "cine" ? "simple" : "cine"));
  porId("donde").addEventListener("click", () => { if (frente && frente.abrir) frente.abrir(); });
  porId("flecha-izq").addEventListener("click", () => Cine.pasarCuadro(-1));
  porId("flecha-der").addEventListener("click", () => Cine.pasarCuadro(1));

  // En la lista, el header también marca la sección que se está leyendo.
  if ("IntersectionObserver" in window) {
    const vigia = new IntersectionObserver((entradas) => {
      if (vista !== "simple") return;
      for (const e of entradas) if (e.isIntersecting) marcar(e.target.id.replace("simple-", ""));
    }, { rootMargin: "-45% 0px -50%" });
    for (const id of conocidas) vigia.observe(porId("simple-" + id));
  }

  /* ---------- Arranque ---------- */
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  const sinAnimaciones = !window.gsap || !window.ScrollTrigger;
  if (sinAnimaciones) porId("cambiar-vista").hidden = true;
  if ((sinAnimaciones || Cine.quiereMenosMovimiento()) && !(history.state || {}).vista) mostrar("simple");
  seguirDireccion();
  if (vista === "cine") Cine.estrenar();
  window.addEventListener("popstate", seguirDireccion);
  window.matchMedia("(prefers-reduced-motion: reduce)").addEventListener("change", (e) => {
    if (e.matches && vista === "cine") cambiarVista("simple");
  });
})(window.Cine);
