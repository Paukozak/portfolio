/* Herramientas chicas que usan los demás archivos. */
window.Cine = window.Cine || {};

(function (Cine) {
  // Crea un elemento. Los textos siempre entran como texto, nunca como código.
  Cine.crear = function (etiqueta, opciones, ...hijos) {
    const el = document.createElement(etiqueta);
    const { clase, texto, ...atributos } = opciones || {};
    if (clase) el.className = clase;
    if (texto != null) el.textContent = texto;
    for (const [nombre, valor] of Object.entries(atributos)) {
      if (valor === true) el.setAttribute(nombre, "");
      else if (valor !== false && valor != null) el.setAttribute(nombre, valor);
    }
    el.append(...hijos.filter(Boolean));
    return el;
  };

  // Completa links escritos a medias: "www.algo.com" o "yo@correo.com".
  Cine.arreglarLink = function (link) {
    const limpio = (link || "").trim();
    if (/^www\./i.test(limpio)) return "https://" + limpio;
    if (/^[^\s/:]+@[^\s/:]+$/.test(limpio)) return "mailto:" + limpio;
    return limpio;
  };

  // Un link que, si sale del sitio, se abre en otra pestaña.
  Cine.crearLink = function (link, texto, clase) {
    const href = Cine.arreglarLink(link);
    const externo = /^https?:/i.test(href);
    return Cine.crear("a", {
      clase, href,
      target: externo ? "_blank" : null,
      rel: externo ? "noopener noreferrer" : null,
    }, texto, externo && Cine.crear("span", {
      clase: "solo-lector", texto: ` (${DATOS.textos.abreOtraPestania})`,
    }));
  };

  // Botón del CV: solo es un link cuando hay un archivo cargado.
  Cine.crearBotonCV = function () {
    const cv = DATOS.cv || {};
    const archivo = (cv.archivo || "").trim();
    return archivo
      ? Cine.crear("a", { clase: "boton", href: archivo, download: true, texto: cv.texto })
      : Cine.crear("span", { clase: "boton boton-pendiente", texto: cv.textoPendiente });
  };

  Cine.listaContactos = function () {
    const lista = Cine.crear("ul", { clase: "contactos" });
    for (const contacto of DATOS.contactos || []) {
      const link = Cine.arreglarLink(contacto.link);
      const texto = contacto.texto || contacto.nombre;
      lista.append(Cine.crear("li", {},
        Cine.crear("span", { clase: "contacto-nombre", texto: contacto.nombre }),
        link
          ? Cine.crearLink(link, texto)
          : Cine.crear("span", { clase: "contacto-pendiente", texto: `${texto} (${DATOS.textos.contactoPendiente})` })
      ));
    }
    return lista;
  };

  // Las palabras muy largas no entran en un cartel: avisa para achicar la letra.
  Cine.palabraLarga = (texto, tope) => (texto || "").split(/\s+/).some((palabra) => palabra.length > tope);

  Cine.limitar = (n, min, max) => Math.min(max, Math.max(min, n));

  Cine.quiereMenosMovimiento = () =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
})(window.Cine);
