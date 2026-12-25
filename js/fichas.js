/* Afiches dibujados y fichas (la ventana que se abre al tocar algo). */
(function (Cine) {
  const { crear } = Cine;
  const DIBUJOS = 6;
  const TINTAS = 5;

  // El afiche mide 38 x 56 "em": cambiando la letra base se agranda entero.
  Cine.crearAfiche = function (proyecto, indice) {
    const titulo = proyecto.titulo || "";
    const largo = titulo.length > 34 ? " titulo-largo" : titulo.length > 16 ? " titulo-medio" : "";
    const afiche = crear("div", {
      clase: `afiche dibujo-${indice % DIBUJOS} tinta-${indice % TINTAS}${largo}`,
    });
    const lamina = crear("div", { clase: "afiche-lamina" });
    afiche.append(lamina,
      crear("div", { clase: "afiche-textos" },
        crear("span", { clase: "afiche-anio", texto: proyecto.anio }),
        crear("span", { clase: "afiche-titulo", texto: titulo }),
        crear("span", { clase: "afiche-rol", texto: proyecto.rol })
      )
    );
    if (proyecto.imagen) {
      const imagen = crear("img", { src: proyecto.imagen, alt: "", decoding: "async", draggable: "false" });
      afiche.classList.add("con-imagen");
      // Si la imagen no existe, queda el afiche dibujado.
      imagen.addEventListener("error", () => {
        imagen.remove();
        afiche.classList.remove("con-imagen");
      });
      lamina.append(imagen);
    }
    return afiche;
  };

  let ventana, cuerpo, volverA;

  function preparar() {
    ventana = document.getElementById("ficha");
    cuerpo = ventana.querySelector(".ficha-cuerpo");
    const boton = ventana.querySelector(".ficha-cerrar");
    boton.setAttribute("aria-label", DATOS.textos.cerrar);
    boton.addEventListener("click", cerrar);
    ventana.addEventListener("click", (e) => { if (e.target === ventana) cerrar(); });
    ventana.addEventListener("keydown", (e) => {
      if (e.key === "Escape") { e.preventDefault(); cerrar(); }
    });
    // Por si el navegador la cierra por su cuenta (botón atrás de Android).
    ventana.addEventListener("close", alCerrar);
  }

  function abrir(contenido, tipo) {
    if (!ventana) preparar();
    if (ventana.open) return;
    volverA = document.activeElement;
    cuerpo.replaceChildren(...contenido);
    ventana.className = "ficha ficha-" + tipo;
    if (Cine.congelar) Cine.congelar(true);
    ventana.showModal();
    ventana.scrollTop = 0;
  }

  function cerrar() {
    if (!ventana || !ventana.open) return;
    ventana.close();
    alCerrar();
  }

  function alCerrar() {
    if (!volverA) return;
    volverA.focus({ preventScroll: true });
    volverA = null;
    if (Cine.congelar) Cine.congelar(false);
  }

  Cine.cerrarFicha = cerrar;
  Cine.fichaAbierta = () => Boolean(ventana && ventana.open);

  const titulo = (texto) => crear("h2", { id: "ficha-titulo", texto });
  const linea = (texto) => texto ? crear("p", { clase: "ficha-linea", texto }) : null;

  function dato(nombre, valor) {
    return valor ? crear("div", {}, crear("dt", { texto: nombre }), crear("dd", { texto: valor })) : null;
  }

  Cine.abrirProyecto = function (proyecto, indice) {
    const t = DATOS.textos;
    const afiche = crear("div", { clase: "ficha-afiche" }, Cine.crearAfiche(proyecto, indice));
    if (proyecto.imagen && proyecto.imagenAlt) {
      afiche.setAttribute("role", "img");
      afiche.setAttribute("aria-label", proyecto.imagenAlt);
    } else {
      afiche.setAttribute("aria-hidden", "true");
    }
    abrir([
      afiche,
      crear("div", { clase: "ficha-textos" },
        titulo(proyecto.titulo),
        crear("dl", {},
          dato(t.anio, proyecto.anio),
          dato(t.rol, proyecto.rol),
          dato(t.herramientas, (proyecto.herramientas || []).join(", "))
        ),
        crear("p", { texto: proyecto.sinopsis }),
        proyecto.link && Cine.crearLink(proyecto.link, t.verProyecto, "boton")
      ),
    ], "proyecto");
  };

  Cine.abrirExperiencia = (item) => abrir([
    crear("div", { clase: "ficha-textos" },
      linea(item.periodo), titulo(item.puesto), linea(item.lugar),
      crear("p", { texto: item.descripcion })),
  ], "texto");

  Cine.abrirSobreMi = () => abrir([
    crear("div", { clase: "ficha-textos" },
      titulo(DATOS.sobreMi.titulo),
      ...(DATOS.sobreMi.parrafos || []).map((texto) => crear("p", { texto }))),
  ], "texto");

  Cine.abrirExtra = (item) => abrir([
    crear("div", { clase: "ficha-textos" },
      titulo(item.titulo),
      crear("p", { texto: item.detalle }),
      item.link && Cine.crearLink(item.link, DATOS.textos.verMas, "boton")),
  ], "texto");
})(window.Cine);
