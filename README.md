# Portfolio de Paula Kozak

Un portfolio que se recorre como un cine de noche: se abre el telón y se camina por las salas de Proyectos, Experiencia, Sobre mí y Extras.

**Web:** https://paulakozak.vercel.app/

## Cómo verlo en la compu

Abrí `index.html` con doble clic. No hay que instalar nada. (Las letras se bajan de internet; sin conexión se ve igual, con otra tipografía.)

## Cómo moverse

| Para | Usá |
|---|---|
| Entrar | Clic en el telón, o cualquiera de las formas de avanzar |
| Avanzar (frena solo en cada cuadro) | Rueda del mouse, deslizar el dedo hacia arriba, `W` o `↑` |
| Retroceder | Lo mismo al revés, `S` o `↓` |
| Afiche anterior o siguiente | Flechas del cartel de abajo, `←` o `→` |
| Saltar a cualquier cuadro | La línea finita del borde de abajo (en la compu) |
| Ver el contacto | **Boletería (contacto)**, abajo a la izquierda |
| Abrir lo que tenés enfrente | El botón del cartel de abajo, clic, toque, o `Tab` y `Enter` |
| Cerrar una ficha | La cruz o `Esc` |
| Leer todo en una lista | Botón **Ver en lista** |

## Cómo cambiar los textos

Todos los textos de la pantalla están en **`js/datos.js`**. Abrilo con cualquier editor de texto (el Bloc de notas sirve).

1. Cambiá solo lo que está entre comillas: `"así"`.
2. No borres las comas del final de cada línea.
3. Si un texto lleva comillas adentro, usá las simples: `"Dije 'hola'"`.
4. Si no tenés un dato, dejalo vacío: `""`.
5. Reemplazá todo lo que diga `EJEMPLO`.
6. Guardá y volvé a cargar `index.html`.

Si aparece un aviso de error en la pantalla, casi siempre es una coma o una comilla que falta. Deshacé el último cambio.

### Agregar un proyecto

En la lista `proyectos`, copiá un bloque entero, desde `{` hasta `},`, y pegalo abajo:

```js
{
  titulo: "Nombre del proyecto",
  anio: "2026",
  rol: "Qué hice yo",
  herramientas: ["Una", "Otra"],
  resumen: "Una o dos oraciones.",
  links: [
    { texto: "Ver la web", link: "https://..." },
  ],
  video: "",
  imagen: "",
  imagenAlt: "",
},
```

Se cuelga solo en el pasillo, en el orden de la lista. Está pensado para tener entre 6 y 15 proyectos.

Eso alcanza. Para que la página del proyecto tenga más información se pueden sumar `contexto`, `miParte`, `numeros`, `partes` (capturas con texto) y `porDentro`. Están explicados en `js/datos.js`, y CulturArg los usa casi todos.

Cada proyecto tiene su propia dirección para compartir, por ejemplo `#proyecto-culturarg`.

### Ponerle video a un proyecto

Guardá un `.mp4` corto (menos de 20 segundos y de 3 MB) en la carpeta `video` y escribí `video: "video/mi-proyecto.mp4"`. Se reproduce solo, sin sonido.

### Ponerle imagen a un afiche

1. Guardá la imagen en la carpeta `img`, con un nombre sin espacios ni acentos. Conviene que pese menos de 300 KB y mida unos 800 × 800 píxeles.
2. Escribí `imagen: "img/mi-proyecto.jpg"`.
3. En `imagenAlt` contá en pocas palabras qué se ve.

Si no hay imagen, se dibuja un afiche solo. Para elegir cuál, agregá `dibujo:` con un número: 0 desierto, 1 ciudad, 2 ojo, 3 escalera, 4 barco, 5 plato volador.

### Agregar el CV

1. Sacá del PDF lo que no quieras hacer público (DNI, dirección, teléfono).
2. Guardalo en la carpeta `cv`, por ejemplo `cv/paula-kozak.pdf`.
3. En `js/datos.js`, buscá `cv` y escribí `archivo: "cv/paula-kozak.pdf"`.

Hasta que lo hagas, el botón dice "CV disponible pronto" y no lleva a ningún lado.

### Contactos

En la lista `contactos`. Para un email, el link es `"mailto:nombre@correo.com"`. Lo que pongas ahí lo ve cualquiera.

### Lo único que no está en `datos.js`

El título y la descripción que muestran Google y WhatsApp están al principio de `index.html`, y la imagen para compartir es `img/compartir.png`.

## Qué hay en cada archivo

| Archivo | Qué hace |
|---|---|
| `js/datos.js` | Todos los textos y proyectos |
| `js/salas.js` | Arma los pasillos, las puertas y las salas |
| `js/pasillo.js` | La cámara: scroll, teclas, flechas y dedo |
| `js/dibujos.js` | Los dibujos de los afiches sin imagen |
| `js/fichas.js` | Los afiches y las ventanas que se abren |
| `js/telon.js` | El telón de la entrada: la tela, la luz y el título proyectado |
| `js/ambiente.js` | El polvo de la sala y el pochoclo |
| `js/vista-simple.js` | La vista en lista |
| `js/inicio.js` | El header, el contacto y los links de cada sección |
| `js/util.js` | Herramientas que usan los demás |
| `js/vendor/` | [GSAP](https://gsap.com), la biblioteca de animación |
| `css/estilos.css` | Colores, tipografías y dibujos |
