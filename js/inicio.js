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
      if (!cineListo) { Cine.prepararPasillo(); cineListo = true; }
      Cine.activarPasillo(true);
    } else {
      window.scrollTo(0, 0);
      marcar(null);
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
    for (const link of document.querySelectorAll("#cabecera [data-ir]")) {
      if (link.dataset.ir === id) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    }
  }

  // Lee la dirección (o el botón "atrás") y va ahí, sin caminar.
  function seguirDireccion() {
    const guardado = history.state || {};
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
    porId("pista").classList.toggle("escondida", s > 60);
    porId("flecha-izq").disabled = s < 8;
    porId("flecha-der").disabled = s > largo - 8;
  };

  Cine.alFrenar = function (parada) {
    const donde = porId("donde");
    if (donde.textContent !== parada.etiqueta) donde.textContent = parada.etiqueta;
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

  botonBoleteria.addEventListener("click", () => {
    if (cerrarBoleteria()) return;
    panelBoleteria.hidden = false;
    botonBoleteria.setAttribute("aria-expanded", "true");
  });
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
  botonBoleteria.querySelector("span").textContent = t.boleteria;
  panelBoleteria.append(crear("h2", { texto: t.boleteriaTitulo }), Cine.listaContactos(), Cine.crearBotonCV());
  porId("flecha-izq").setAttribute("aria-label", t.anterior);
  porId("flecha-der").setAttribute("aria-label", t.siguiente);
  porId("pista").textContent = window.matchMedia("(pointer: coarse)").matches ? t.ayudaCelular : t.ayudaCompu;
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
    if ((history.state || {}).seccion !== id || location.hash !== hashDe(id)) historia("pushState", id, hashDe(id));
    if (vista === "simple") irEnSimple(id);
    else { marcar(id); Cine.irASeccion(id); }
  });
  porId("cambiar-vista").addEventListener("click", () => cambiarVista(vista === "cine" ? "simple" : "cine"));
  porId("flecha-izq").addEventListener("click", () => Cine.pasarCuadro(-1));
  porId("flecha-der").addEventListener("click", () => Cine.pasarCuadro(1));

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
