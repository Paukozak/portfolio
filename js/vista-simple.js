/* Vista simple: todo el contenido en una lista, sin animaciones. */
(function (Cine) {
  const { crear } = Cine;

  Cine.armarVistaSimple = function () {
    const d = DATOS;
    const t = d.textos;
    const seccion = (id, ...hijos) => crear("section", { id: "simple-" + id, tabindex: "-1" },
      crear("h2", { texto: d.secciones[id] }), ...hijos);
    const parrafo = (texto, clase) => texto ? crear("p", { clase, texto }) : null;
    const unir = (...partes) => partes.filter(Boolean).join(" · ");

    const proyectos = (d.proyectos || []).map((p) => crear("article", {},
      p.imagen && crear("img", { src: p.imagen, alt: p.imagenAlt || "", loading: "lazy" }),
      crear("h3", { texto: p.titulo }),
      parrafo(unir(p.anio, p.rol), "simple-dato"),
      parrafo(p.sinopsis),
      p.herramientas && p.herramientas.length ? parrafo(`${t.herramientas}: ${p.herramientas.join(", ")}`, "simple-dato") : null,
      p.link && crear("p", {}, conNombre(Cine.crearLink(p.link, t.verProyecto), p.titulo))));

    const experiencia = (d.experiencia || []).map((x) => crear("article", {},
      crear("h3", { texto: x.puesto }),
      parrafo(unir(x.lugar, x.periodo), "simple-dato"),
      parrafo(x.descripcion)));

    const extras = (d.extras || []).map((x) => crear("article", {},
      crear("h3", { texto: x.titulo }),
      parrafo(x.detalle),
      x.link && crear("p", {}, conNombre(Cine.crearLink(x.link, t.verMas), x.titulo))));

    // Las imágenes que no existen no dejan un hueco roto.
    for (const articulo of proyectos) {
      const img = articulo.querySelector("img");
      if (img) img.addEventListener("error", () => img.remove());
    }

    document.getElementById("vista-simple").append(
      crear("div", { clase: "programa" },
        crear("header", { id: "simple-entrada", tabindex: "-1" },
          crear("h1", { texto: d.persona.nombre }),
          parrafo(d.persona.rol, "simple-rol"),
          parrafo(d.persona.bienvenida),
          Cine.crearBotonCV()),
        seccion("proyectos", ...proyectos),
        seccion("experiencia", ...experiencia),
        seccion("sobreMi", crear("h3", { texto: d.sobreMi.titulo }), ...(d.sobreMi.parrafos || []).map((p) => parrafo(p))),
        seccion("extras", ...extras),
        crear("section", { id: "simple-contacto" },
          crear("h2", { texto: t.boleteriaTitulo }), Cine.listaContactos())));
  };

  // "Ver el proyecto" repetido diez veces no dice nada a un lector de pantalla.
  function conNombre(link, nombre) {
    link.append(crear("span", { clase: "solo-lector", texto: `: ${nombre}` }));
    return link;
  }
})(window.Cine);
