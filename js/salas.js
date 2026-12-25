/* Arma el cine: pasillos, puertas y salas. El telón de la entrada está en telon.js.
   Todo se ubica sobre un riel recto: "s" es la distancia desde el telón. */
(function (Cine) {
  const { crear } = Cine;

  const MITAD = 560;        // del centro del pasillo a cada pared
  const PISO = 330;
  const TECHO = -470;
  const ALTO = PISO - TECHO;
  const PUERTA_MITAD = 200;
  const PUERTA_TOPE = -140;
  const PASO = 620;         // distancia entre un afiche y el siguiente
  const VISION = 620;       // desde dónde se mira cada afiche
  const COMIENZO = 480;     // donde empieza la sala de proyectos
  const ENTRADA_SALA = 1050; // de la puerta al primer cuadro
  const SALIDA_SALA = 750;   // del último cuadro a la puerta siguiente

  const COSTADO = 400;       // del centro del pasillo a cada cuadro

  Cine.medidas = { MITAD, VISION, COSTADO };

  Cine.construir = function (mundo) {
    const t = DATOS.textos;
    const nombres = DATOS.secciones;
    const piezas = [];   // lo que se muestra u oculta según la distancia
    const paradas = [];  // dónde frenan las flechas laterales
    const puertas = [];
    const giros = [];    // hacia dónde mira la cámara en cada punto
    const pantallas = [];
    const secciones = []; // { id, desde, parada }
    let zona = 0;

    function poner(el, { x = 0, y = 0, s = 0, rx = 0, ry = 0, ancho, alto, desde, hasta, capas, enfocable }) {
      el.classList.add("pieza");
      if (ancho) el.style.width = ancho + "px";
      if (alto) el.style.height = alto + "px";
      el.style.transform =
        `translate3d(${x}px,${y}px,${-s}px) rotateY(${ry}deg) rotateX(${rx}deg) translate(-50%,-50%)`;
      mundo.append(el);
      const pieza = { el, desde: desde ?? s, hasta: hasta ?? s, zona, capas: capas || [el], enfocable, visible: null, niebla: null };
      piezas.push(pieza);
      return pieza;
    }

    const plano = (clase, lugar) => poner(crear("div", { clase, "aria-hidden": "true" }), lugar);

    // Un pedazo de pasillo: dos paredes, piso y techo.
    function tramo(desde, largo, tema, lado) {
      const s = desde + largo / 2;
      const hasta = desde + largo;
      const comun = { s, desde, hasta, ancho: largo, alto: ALTO, y: (PISO + TECHO) / 2 };
      const luz = (cual) => lado === cual ? " con-luz" : "";
      plano(`pared pared-${tema}${luz(-1)}`, { ...comun, x: -MITAD, ry: 90 });
      plano(`pared pared-${tema}${luz(1)}`, { ...comun, x: MITAD, ry: -90 });
      plano(`piso piso-${tema}`, { s, desde, hasta, y: PISO, rx: 90, ancho: MITAD * 2, alto: largo });
      plano(`techo techo-${tema}`, { s, desde, hasta, y: TECHO, rx: -90, ancho: MITAD * 2, alto: largo });
    }

    function pasillo(desde, largo, tema) {
      const partes = Math.max(1, Math.round(largo / PASO));
      for (let i = 0; i < partes; i++) tramo(desde + (largo / partes) * i, largo / partes, tema, 0);
    }

    function hojasDePuerta(s, destino, tema) {
      const hoja = (lado) => crear("span", { clase: `hoja hoja-${lado}`, "aria-hidden": "true" },
        crear("span", { clase: "manija" }));
      const izquierda = hoja("izq");
      const derecha = hoja("der");
      const cartel = crear("span", { clase: "cartel-puerta", texto: nombres[destino] });
      const link = crear("a", { clase: `puerta puerta-${tema} sala-${destino}`, href: hash(destino), "data-ir": destino }, cartel, izquierda, derecha);
      poner(link, { s, y: 0, capas: [cartel, izquierda, derecha], enfocable: true });
      puertas.push({ s, izquierda, derecha, abierta: null });
      link.dataset.parada = Math.max(0, s - 760);
    }

    // Pared del fondo con una puerta en el medio.
    function paredConPuerta(s, destino, tema) {
      const anchoLado = MITAD - PUERTA_MITAD;
      const y = (PISO + TECHO) / 2;
      for (const lado of [-1, 1]) {
        plano(`pared fondo pared-${tema}`, { s, y, x: lado * (PUERTA_MITAD + anchoLado / 2), ancho: anchoLado, alto: ALTO });
      }
      plano(`pared fondo dintel pared-${tema}`, { s, y: (TECHO + PUERTA_TOPE) / 2, ancho: PUERTA_MITAD * 2, alto: PUERTA_TOPE - TECHO });
      hojasDePuerta(s, destino, tema);
      giros.push({ s: s - 500, lado: 0 }, { s: s + 80, lado: 0 });
      zona++;
    }

    // titulo: lo que se tiene enfrente. accion y abrir: qué hace el botón del medio.
    function agregarParada(s, titulo, seccion, lado, mas) {
      paradas.push({ s, titulo, seccion, detalle: nombres[seccion], ...mas });
      giros.push({ s, lado: lado || 0 });
    }

    // Una sala con cuadros alternados en las dos paredes. Devuelve dónde termina.
    function salaConCuadros(id, puerta, tema, lista, armar, abrir) {
      const primero = puerta + ENTRADA_SALA;
      secciones.push({ id, desde: puerta, parada: primero - VISION });
      if (!lista.length) {
        agregarParada(primero - VISION, nombres[id], id, 0);
        pasillo(puerta, ENTRADA_SALA + SALIDA_SALA, tema);
        return primero + SALIDA_SALA;
      }
      pasillo(puerta, ENTRADA_SALA - PASO / 2, tema);
      lista.forEach((item, i) => {
        const s = primero + i * PASO;
        const lado = i % 2 ? 1 : -1;
        tramo(s - PASO / 2, PASO, tema, lado);
        const boton = armar(item, i);
        boton.type = "button";
        boton.classList.add("cuadro");
        boton.setAttribute("aria-haspopup", "dialog");
        boton.addEventListener("click", () => abrir(item, i));
        boton.dataset.parada = s - VISION;
        poner(boton, { x: lado * COSTADO, y: -14, s, ry: lado * -50, desde: s - 90, hasta: s + 90, enfocable: true });
        agregarParada(s - VISION, item.titulo || item.puesto, id, lado, {
          el: boton, abrir: () => boton.click(), accion: id === "proyectos" ? t.verFicha : t.leerMas,
          detalle: `${nombres[id]}, ${i + 1} de ${lista.length}`,
        });
      });
      const ultimo = primero + (lista.length - 1) * PASO;
      pasillo(ultimo + PASO / 2, SALIDA_SALA - PASO / 2, tema);
      return ultimo + SALIDA_SALA;
    }

    /* ---------- Entrada: lo que hay detrás del telón ---------- */
    secciones.push({ id: "entrada", desde: -Infinity, parada: 0 });
    agregarParada(0, t.bienvenidaTitulo, "entrada", 0, {
      accion: t.entrar, abrir: () => Cine.pasarCuadro(1), detalle: t.bienvenidaDetalle,
    });
    giros.push({ s: 260, lado: 0 });
    pasillo(-420, 420 + COMIENZO, "terciopelo");

    /* ---------- Proyectos ---------- */
    let puerta = salaConCuadros("proyectos", COMIENZO, "terciopelo", DATOS.proyectos || [],
      (proyecto, i) => crear("button", { clase: "cuadro-afiche marco", "aria-label": `${proyecto.titulo}, ${proyecto.anio}` },
        Cine.crearAfiche(proyecto, i)),
      Cine.abrirProyecto);
    paredConPuerta(puerta, "experiencia", "terciopelo");

    /* ---------- Experiencia: carteleras de letras ---------- */
    puerta = salaConCuadros("experiencia", puerta, "letras", DATOS.experiencia || [],
      (item) => crear("button", { clase: "cartelera" },
        crear("span", { clase: "cartelera-periodo", texto: item.periodo }),
        crear("span", { clase: "cartelera-puesto" + (Cine.palabraLarga(item.puesto, 12) ? " achicado" : ""), texto: item.puesto }),
        crear("span", { clase: "cartelera-lugar", texto: item.lugar })),
      Cine.abrirExperiencia);
    paredConPuerta(puerta, "sobreMi", "letras");

    /* ---------- Sobre mí: la sala con la pantalla ---------- */
    const paradaPantalla = puerta + 950;
    secciones.push({ id: "sobreMi", desde: puerta, parada: paradaPantalla });
    const finSala = paradaPantalla + 1550;
    pasillo(puerta, finSala - puerta, "auditorio");
    for (let s = puerta + 520; s < paradaPantalla + 560; s += 210) {
      for (const lado of [-1, 1]) {
        plano("butacas", { s, x: lado * 380, y: PISO - 85, ancho: 330, alto: 170 });
      }
    }
    const pantalla = crear("button", { clase: "cuadro pantalla", type: "button", "aria-haspopup": "dialog" },
      crear("span", { clase: "pantalla-titulo", texto: DATOS.sobreMi.titulo }),
      ...(DATOS.sobreMi.parrafos || []).map((texto) => crear("span", { clase: "pantalla-parrafo", texto })),
      crear("span", { clase: "cuenta", "aria-hidden": "true" }));
    agregarParada(paradaPantalla, DATOS.sobreMi.titulo, "sobreMi", 0, {
      el: pantalla, accion: t.leerMas, abrir: () => pantalla.click(),
    });
    pantalla.addEventListener("click", Cine.abrirSobreMi);
    pantalla.dataset.parada = paradaPantalla;
    const piezaPantalla = poner(pantalla, { s: paradaPantalla + 800, y: -50, enfocable: true });
    pantallas.push({ el: pantalla, parada: paradaPantalla, base: pantalla.style.transform, pieza: piezaPantalla });
    puerta = finSala;
    paredConPuerta(puerta, "extras", "auditorio");

    /* ---------- Extras: el candy bar ---------- */
    const final = salaConCuadros("extras", puerta, "golosinas", DATOS.extras || [],
      (item) => crear("button", { clase: "pochoclo" },
        crear("span", { clase: "pochoclo-salta", "aria-hidden": "true" },
          ...[0, 1, 2].map((n) => crear("i", { style: `--n:${n}` }))),
        crear("span", { clase: "pochoclo-granos", "aria-hidden": "true" }),
        crear("span", { clase: "pochoclo-caja" },
          crear("span", { clase: "pochoclo-etiqueta" },
            crear("span", { clase: "pochoclo-titulo" + (Cine.palabraLarga(item.titulo, 10) ? " achicado" : ""), texto: item.titulo }),
            crear("span", { clase: "pochoclo-detalle", texto: item.detalle })))),
      Cine.abrirExtra) + 100;

    /* ---------- Fin ---------- */
    pasillo(final - 100, 100, "golosinas");
    plano("pared fondo pared-golosinas", { s: final, y: (PISO + TECHO) / 2, ancho: MITAD * 2, alto: ALTO });
    const botonVista = crear("button", { clase: "boton", type: "button", texto: t.vistaSimple, "data-vista": "simple" });
    const fin = crear("div", { clase: "cartel-fin" },
      crear("p", { clase: "cartel-fin-titulo", texto: t.fin }),
      crear("p", { texto: t.finTexto }),
      Cine.listaContactos(),
      Cine.crearBotonCV(), botonVista,
      crear("a", { clase: "boton boton-suave", href: "#entrada", "data-ir": "entrada", texto: t.volverEntrada }));
    const paradaFin = final - 830;
    poner(fin, { s: final - 20, y: -30, enfocable: true });
    for (const el of fin.querySelectorAll("a, button")) el.dataset.parada = paradaFin;
    agregarParada(paradaFin, t.fin, "extras", 0, {
      detalle: t.finDetalle, accion: t.volver, abrir: () => Cine.irASeccion("entrada"), final: true,
    });

    giros.sort((a, b) => a.s - b.s);
    return { piezas, paradas, puertas, giros, pantallas, secciones, largo: paradaFin };
  };

  // "sobreMi" en el código, "#sobre-mi" en la dirección.
  const hash = Cine.hashDe = (id) => "#" + (id === "sobreMi" ? "sobre-mi" : id);
})(window.Cine);
