/* Vista simple: todo el contenido en una lista, sin animaciones. */
(function (Cine) {
  const { crear } = Cine;

  Cine.armarVistaSimple = function () {
    const d = DATOS;
    const t = d.textos;
    const seccion = (id, ...hijos) => crear("section", { id: "simple-" + id, tabindex: "-1" },
      crear("h2", { texto: d.secciones[id] }), crear("div", { clase: "lista lista-" + id }, ...hijos));
    const parrafo = (texto, clase) => texto ? crear("p", { clase, texto }) : null;
    const unir = (...partes) => partes.filter(Boolean).join(", ");

    const proyectos = (d.proyectos || []).map((p, i) => {
      const boton = crear("button", { type: "button", clase: "lista-abrir", "aria-haspopup": "dialog", texto: p.titulo });
      boton.addEventListener("click", () => Cine.abrirProyecto(p, i));
      const afiche = crear("div", { clase: "lista-imagen", "aria-hidden": "true" });
      if (p.imagen) afiche.append(crear("img", { src: p.imagen, alt: "", loading: "lazy" }));
      else afiche.innerHTML = Cine.dibujos[(p.dibujo ?? i) % Cine.dibujos.length];
      return crear("article", {}, afiche,
        crear("div", {},
          crear("h3", {}, boton),
          parrafo(p.resumen),
          parrafo((p.herramientas || []).join(", "), "simple-dato")),
        parrafo(p.anio, "simple-dato lista-anio"));
    });

    const experiencia = (d.experiencia || []).map((x) => crear("article", {},
      parrafo(x.periodo, "simple-dato"),
      crear("div", {}, crear("h3", { texto: x.puesto }), parrafo(x.lugar, "simple-dato"), parrafo(x.descripcion))));

    const extras = (d.extras || []).map((x) => crear("article", {},
      crear("h3", { texto: x.titulo }),
      crear("div", {}, parrafo(x.detalle), x.link && crear("p", {}, conNombre(Cine.crearLink(x.link, t.verMas), x.titulo)))));

    document.getElementById("vista-simple").append(
      crear("div", { clase: "programa" },
        crear("header", { id: "simple-entrada", tabindex: "-1" },
          crear("h1", { texto: d.persona.nombre }),
          parrafo(unir(d.persona.rol) + ". " + (d.persona.bienvenida || ""), "simple-rol"),
          crear("p", { clase: "simple-botones" },
            crear("a", { clase: "boton", href: "#proyectos", "data-ir": "proyectos", texto: t.verProyectos }),
            Cine.crearBotonCV())),
        seccion("proyectos", ...proyectos),
        seccion("experiencia", ...experiencia),
        seccion("sobreMi", crear("div", { clase: "simple-parrafos" }, crear("h3", { texto: d.sobreMi.titulo }), ...(d.sobreMi.parrafos || []).map((p) => parrafo(p)))),
        seccion("extras", ...extras),
        crear("section", { id: "simple-contacto" }, crear("h2", { texto: t.boleteriaTitulo }), Cine.listaContactos())));
  };

  // "Ver más" repetido varias veces no dice nada a un lector de pantalla.
  function conNombre(link, nombre) {
    link.append(crear("span", { clase: "solo-lector", texto: `: ${nombre}` }));
    return link;
  }
})(window.Cine);
