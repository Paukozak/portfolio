/* La cámara: camina por el cine.
   La posición del scroll es la única que manda. La rueda, el dedo, las teclas
   y las flechas mueven el scroll, y la cámara siempre lo sigue. */
(function (Cine) {
  const { limitar } = Cine;

  const LEJOS_COMPU = 3700;
  const LEJOS_CELULAR = 3000;
  const VELOCIDAD = 900;      // caminando con el teclado, por segundo
  const ANTES_DE_PUERTA = 780; // desde dónde se empieza a ver la sala siguiente

  let mundo, escena, recorrido, plano;
  let activo = false;
  let congelado = false;
  let s = 0;            // dónde está la cámara
  let objetivo = 0;     // dónde está el scroll
  let suave = true;     // si la cámara persigue al scroll o va pegada
  let sordoHasta = 0;   // ignora los avisos de scroll que provocamos nosotros
  let velTecla = 0;
  let velCamara = 0;
  let anterior = 0;
  let caminata = null;
  let telon = null;
  let destino = null;
  let seccion = null;
  let perspectiva = 800;
  let giroMaximo = 17;
  let lejos = LEJOS_COMPU;
  let sucio = true;
  let ensayando = false;
  const teclas = new Set();
  let sentidoUsuario = 0; // hacia dónde venía caminando la persona
  let ultimoGesto = 0;
  let dedo = false;
  let enFoco = null;
  const mirada = { x: 0, y: 0, dx: 0, dy: 0 };

  function medir() {
    const ancho = escena.clientWidth;
    const alto = escena.clientHeight;
    if (!ancho) return;
    perspectiva = limitar(Math.min(alto * 0.85, ancho * 1.5), 330, 1500);
    escena.style.perspective = perspectiva + "px";
    lejos = ancho < 800 ? LEJOS_CELULAR : LEJOS_COMPU;
    // En pantallas angostas la cabeza gira más, para que el afiche entre entero.
    const lateral = Cine.medidas.COSTADO;
    const distancia = Math.hypot(lateral, Cine.medidas.VISION);
    const mitadAfiche = (200 * perspectiva) / distancia;
    const corrido = limitar(Math.min(ancho / 2 - mitadAfiche - 30, ancho * 0.15), 0, 600);
    giroMaximo = ((Math.atan(lateral / Cine.medidas.VISION) - Math.atan(corrido / perspectiva)) * 180) / Math.PI;
    recorrido.style.height = `calc(${plano.largo}px + 100lvh)`;
    sucio = true;
  }

  function giroEn(pos) {
    const giros = plano.giros;
    let i = 0;
    while (i < giros.length - 1 && giros[i + 1].s <= pos) i++;
    const a = giros[i];
    const b = giros[i + 1] || a;
    if (a === b || pos <= a.s) return a.lado;
    // Se queda mirando un momento el afiche antes de girar al otro.
    const t = limitar(((pos - a.s) / (b.s - a.s) - 0.12) / 0.76, 0, 1);
    return a.lado + (b.lado - a.lado) * (t * t * (3 - 2 * t));
  }

  function dibujar() {
    const calmo = Cine.quiereMenosMovimiento();
    const apuro = limitar((velCamara - 200) / 1000, 0, 1);
    const giro = giroEn(s) * giroMaximo * (1 - 0.6 * apuro) + mirada.x * 2.5;
    const pasoY = calmo ? 0 : Math.sin(s / 48) * 3.5;
    const pasoX = calmo ? 0 : Math.sin(s / 96) * 4;
    mundo.style.transform =
      `translateZ(${perspectiva}px) rotateX(${(-mirada.y * 1.5).toFixed(3)}deg) rotateY(${giro.toFixed(3)}deg) ` +
      `translate3d(${pasoX.toFixed(2)}px,${pasoY.toFixed(2)}px,${s.toFixed(2)}px)`;

    const puertas = plano.puertas;
    for (const pieza of plano.piezas) {
      const distancia = pieza.desde - s;
      const visible = pieza.hasta > s + 5 && distancia < lejos &&
        (!pieza.zona || s > puertas[pieza.zona - 1].s - ANTES_DE_PUERTA);
      if (visible !== pieza.visible) {
        pieza.visible = visible;
        pieza.el.classList.toggle(pieza.enfocable ? "lejos" : "oculta", !visible);
      }
      if (!visible) continue;
      // Lo que está lejos se pierde en la oscuridad.
      const niebla = Math.round((1 - limitar((distancia - 1500) / (lejos - 1500), 0, 1)) * 50) / 50;
      if (niebla !== pieza.niebla) {
        pieza.niebla = niebla;
        for (const capa of pieza.capas) capa.style.opacity = niebla;
      }
    }

    for (const puerta of puertas) {
      const abierta = limitar((s - (puerta.s - 720)) / 440, 0, 1);
      if (abierta === puerta.abierta) continue;
      puerta.abierta = abierta;
      const angulo = 98 * abierta * (2 - abierta);
      puerta.izquierda.style.transform = `translate3d(-200px,-140px,0) rotateY(${angulo}deg)`;
      puerta.derecha.style.transform = `translate3d(0,-140px,0) rotateY(${-angulo}deg)`;
    }

    for (const { el, parada, base } of plano.pantallas) {
      const subida = limitar((s - parada - 110) / 380, 0, 1);
      el.style.transform = `translate3d(0,${(-900 * subida * subida).toFixed(1)}px,0) ${base}`;
    }
  }

  function seccionEn(pos) {
    let actual = plano.secciones[0];
    for (const candidata of plano.secciones) if (pos >= candidata.desde - 90) actual = candidata;
    return actual.id;
  }

  function avisar() {
    if (Cine.alAvanzar) Cine.alAvanzar(s, plano.largo);
    const nueva = seccionEn(s);
    if (nueva !== seccion && !caminata && !telon) {
      seccion = nueva;
      if (Cine.alCambiarSeccion) Cine.alCambiarSeccion(nueva);
    }
    let cerca = plano.paradas[0];
    for (const p of plano.paradas) if (Math.abs(p.s - s) < Math.abs(cerca.s - s)) cerca = p;
    if (!telon && velCamara < 900) enfocar(Math.abs(cerca.s - s) < 300 ? cerca : null);
    if (Cine.alPasar) Cine.alPasar(plano.paradas.indexOf(cerca));
    if (!caminata && !telon && velCamara < 40 && Cine.alFrenar) Cine.alFrenar(cerca);
    if (cerca.final && Math.abs(cerca.s - s) < 60) Cine.festejar();
    else if (plano.largo - s > 900) Cine.finFestejo();
  }

  // Lo que se tiene enfrente se ilumina y cobra vida; lo demás queda quieto.
  function enfocar(parada) {
    const el = (parada && parada.el) || null;
    if (el === enFoco) return;
    if (enFoco) enFoco.classList.remove("en-foco");
    if (el) el.classList.add("en-foco");
    enFoco = el;
  }

  // Al soltar la rueda, el dedo o la tecla, sigue solo hasta el próximo cuadro.
  function acomodar() {
    if (!sentidoUsuario || caminata || telon || dedo || velTecla || teclas.size) return;
    if (performance.now() - ultimoGesto < 170 || Math.abs(objetivo - s) > 6) return;
    const hacia = sentidoUsuario;
    sentidoUsuario = 0;
    if (!plano.paradas.some((p) => Math.abs(p.s - s) < 12)) Cine.pasarCuadro(hacia);
  }

  function cuadro(tiempo, delta) {
    if (!activo) return;
    const dt = Math.min(delta, 50) / 1000;
    Cine.telon.cuadro(dt, ensayando ? 0 : s);
    if (congelado || ensayando) return;
    const sala = plano.secciones.find((x) => x.id === "sobreMi").parada;
    Cine.dibujarAmbiente(dt, tiempo, limitar(1 - (Math.abs(s - sala) - 300) / 500, 0, 1));

    const sentido = (teclas.has("adelante") ? 1 : 0) - (teclas.has("atras") ? 1 : 0);
    if (sentido || Math.abs(velTecla) > 15) {
      if (sentido && Math.abs(velTecla) < 200) velTecla = sentido * 200;
      velTecla += (sentido * VELOCIDAD - velTecla) * (1 - Math.exp(-dt * (sentido ? 6 : 10)));
      llevarScroll(s + velTecla * dt);
      if (sentido) { sentidoUsuario = sentido; ultimoGesto = performance.now(); }
    } else velTecla = 0;
    acomodar();

    if (suave) {
      const falta = objetivo - s;
      s = Math.abs(falta) < 0.2 ? objetivo : s + falta * (1 - Math.exp(-dt * 9));
    } else s = objetivo;

    const instante = dt ? Math.abs(s - anterior) / dt : 0;
    velCamara += (instante - velCamara) * Math.min(1, dt * 6);
    anterior = s;

    const dx = mirada.dx - mirada.x;
    const dy = mirada.dy - mirada.y;
    mirada.x += dx * Math.min(1, dt * 4);
    mirada.y += dy * Math.min(1, dt * 4);

    if (sucio || instante > 0 || velCamara > 1 || Math.abs(dx) + Math.abs(dy) > 0.002) {
      sucio = false;
      dibujar();
      avisar();
    }
  }

  // Mueve el scroll desde el código, con la cámara pegada.
  function llevarScroll(pos) {
    objetivo = limitar(pos, 0, plano.largo);
    suave = false;
    sordoHasta = performance.now() + 150;
    window.scrollTo(0, objetivo);
  }

  function frenar() {
    if (caminata) caminata.kill();
    caminata = null;
    destino = null;
  }

  function alMoverScroll(pos) {
    if (!activo || congelado || caminata || telon || velTecla || performance.now() < sordoHasta) return;
    if (Math.abs(pos - objetivo) < 1.5) return;
    sentidoUsuario = Math.sign(pos - objetivo);
    ultimoGesto = performance.now();
    objetivo = limitar(pos, 0, plano.largo);
    suave = true;
  }

  // Camina solo hasta un punto. Tarda un segundo como mucho, salvo al entrar.
  function caminarHasta(pos) {
    frenar();
    sentidoUsuario = 0;
    pos = limitar(pos, 0, plano.largo);
    if (Cine.quiereMenosMovimiento()) return saltarA(pos);
    const viaje = { s };
    destino = pos;
    velTecla = 0;
    caminata = gsap.to(viaje, {
      s: pos,
      // La primera vez se toma su tiempo: hay que ver abrirse el telón.
      duration: s < 100 && pos > 100 ? 2.6 : Math.abs(pos - s) > 750 ? 1 : 0.85,
      ease: "power2.inOut",
      onUpdate: () => llevarScroll(viaje.s),
      onComplete: () => { caminata = null; destino = null; sucio = true; },
    });
  }

  function saltarA(pos) {
    frenar();
    sentidoUsuario = 0;
    velTecla = velCamara = 0;
    llevarScroll(pos);
    s = anterior = objetivo;
    sucio = true;
  }

  // Cierra el telón, cambia de lugar y lo vuelve a abrir (menos de un segundo).
  function saltarConTelon(pos) {
    if (Cine.quiereMenosMovimiento()) return saltarA(pos);
    frenar();
    if (telon) telon.kill();
    destino = pos;
    const { estado } = Cine.telon;
    telon = gsap.timeline({ onComplete: () => { telon = null; sucio = true; } })
      .to(estado, { cierre: 1, duration: 0.3, ease: "power1.in" })
      .add(() => { Cine.telon.clavar(s); saltarA(pos); }, "+=0.22")
      .to(estado, { cierre: 0, duration: 0.35, ease: "power1.inOut" }, "+=0.08");
  }

  // Con el telón cerrado dibuja el primer pasillo, así después abre sin tirones.
  Cine.estrenar = function () {
    if (Cine.quiereMenosMovimiento() || s > 100) return Cine.abrirTelon();
    const lugar = s;
    ensayando = true;
    s = 620;
    dibujar();
    gsap.delayedCall(0.25, () => {
      s = lugar;
      ensayando = false;
      sucio = true;
    });
    Cine.telon.clavar(0);
    Cine.telon.encender();
  };

  // Arranca con el telón cerrado y lo abre. En la entrada queda cerrado, con el título.
  Cine.abrirTelon = function () {
    Cine.telon.encender();
    const { estado } = Cine.telon;
    if (telon) telon.kill();
    telon = null;
    estado.cierre = Cine.quiereMenosMovimiento() ? 0 : 1;
    Cine.telon.clavar(s);
    if (!estado.cierre) return;
    telon = gsap.timeline({ onComplete: () => { telon = null; sucio = true; } })
      .to(estado, { cierre: 0, duration: 0.6, ease: "power1.inOut" }, 0.15);
  };

  Cine.irASeccion = function (id, deUna) {
    const pos = plano.secciones.find((x) => x.id === id).parada;
    if (deUna) saltarA(pos);
    else if (Math.abs(pos - s) < 2300) caminarHasta(pos);
    else saltarConTelon(pos);
  };

  Cine.irAParada = (indice) => {
    const pos = plano.paradas[indice].s;
    if (Math.abs(pos - s) < 2300) caminarHasta(pos);
    else saltarConTelon(pos);
  };

  // Al cerrar una ficha a la que se llegó con "siguiente", la cámara ya está ahí.
  Cine.pararFrenteA = (el) => { if (plano && activo) saltarA(+el.dataset.parada); };

  Cine.pasarCuadro = function (sentido) {
    if (!activo || congelado) return;
    const desde = destino ?? s;
    const paradas = plano.paradas;
    const cual = sentido > 0
      ? paradas.find((p) => p.s > desde + 8)
      : paradas.findLast((p) => p.s < desde - 8);
    if (cual) caminarHasta(cual.s);
  };

  Cine.sujetarScroll = () => { if (plano && activo && !congelado) llevarScroll(s); };

  Cine.congelar = function (si) {
    if (!plano || !activo) return;
    if (si) {
      frenar();
      teclas.clear();
      velTecla = velCamara = 0;
      llevarScroll(s);
      congelado = true;
    }
    document.documentElement.classList.toggle("congelado", si);
    if (!si) {
      llevarScroll(s);
      congelado = false;
      sucio = true;
    }
  };

  Cine.activarPasillo = function (si) {
    activo = si;
    frenar();
    teclas.clear();
    velTecla = velCamara = 0;
    if (si) { medir(); saltarA(s); }
  };

  Cine.seccionActual = () => seccionEn(destino ?? s);

  const ADELANTE = ["w", "arrowup"];
  const ATRAS = ["s", "arrowdown"];

  function alBajarTecla(e) {
    if (!activo || congelado || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.target.closest && e.target.closest("input, textarea, select")) return;
    const tecla = e.key.toLowerCase();
    if (ADELANTE.includes(tecla) || ATRAS.includes(tecla)) {
      e.preventDefault();
      // En la entrada no hay nada atrás: cualquier flecha hace entrar.
      if (tecla === "arrowdown" && s < 8 && !caminata) return e.repeat ? null : Cine.pasarCuadro(1);
      if (!e.repeat) frenar();
      teclas.add(ADELANTE.includes(tecla) ? "adelante" : "atras");
    } else if (tecla === "arrowleft" || tecla === "arrowright") {
      e.preventDefault();
      if (!e.repeat || !caminata) Cine.pasarCuadro(tecla === "arrowright" ? 1 : -1);
    } else if (["pagedown", "pageup", "home", "end"].includes(tecla) || (tecla === " " && !e.target.closest("button, a"))) {
      frenar();
      sordoHasta = 0;
    }
  }

  function alSoltarTecla(e) {
    const tecla = e.key.toLowerCase();
    if (ADELANTE.includes(tecla)) teclas.delete("adelante");
    if (ATRAS.includes(tecla)) teclas.delete("atras");
  }

  function interrumpir() {
    if (!activo || congelado || telon) return;
    frenar();
    velTecla = 0;
    sordoHasta = 0;
  }

  Cine.prepararPasillo = function () {
    escena = document.getElementById("escena");
    mundo = document.getElementById("mundo");
    recorrido = document.getElementById("recorrido");
    plano = Cine.construir(mundo);
    Cine.paradas = plano.paradas;
    Cine.prepararAmbiente();
    Cine.telon.preparar();
    medir();

    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.create({ start: 0, end: () => plano.largo, onUpdate: (st) => alMoverScroll(st.scroll()) });
    gsap.ticker.add(cuadro);
    gsap.ticker.lagSmoothing(0);

    window.addEventListener("resize", medir);
    window.addEventListener("wheel", interrumpir, { passive: true });
    window.addEventListener("touchstart", interrumpir, { passive: true });
    window.addEventListener("touchstart", () => { dedo = true; }, { passive: true });
    for (const fin of ["touchend", "touchcancel"]) {
      window.addEventListener(fin, (e) => { dedo = e.touches.length > 0; ultimoGesto = performance.now(); }, { passive: true });
    }
    window.addEventListener("keydown", alBajarTecla);
    window.addEventListener("keyup", alSoltarTecla);
    window.addEventListener("blur", () => teclas.clear());

    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      window.addEventListener("pointermove", (e) => {
        if (Cine.quiereMenosMovimiento()) return;
        mirada.dx = (e.clientX / window.innerWidth) * 2 - 1;
        mirada.dy = (e.clientY / window.innerHeight) * 2 - 1;
      }, { passive: true });
    }

    // Con Tab, la cámara va hasta lo que quedó elegido.
    mundo.addEventListener("focusin", (e) => {
      const parada = e.target.dataset.parada;
      if (!activo || congelado || parada == null || !e.target.matches(":focus-visible")) return;
      if (Math.abs(parada - s) < 2300) caminarHasta(+parada);
      else saltarA(+parada);
    });
    // El navegador a veces corre la escena para mostrar lo elegido: la volvemos a su lugar.
    escena.addEventListener("scroll", () => { escena.scrollTop = escena.scrollLeft = 0; });
  };
})(window.Cine);
