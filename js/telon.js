/* El telón de la entrada: terciopelo con un proyector que le tira el título encima.
   No es una imagen: los pliegues, la luz y el pelo de la tela se calculan en la placa de video.
   - Los bordes son resortes: arriba tira el riel y abajo la tela llega tarde.
   - El mouse (o el dedo) la mueve y la "peina", como pasa con el terciopelo. */
(function (Cine) {
  const { limitar } = Cine;

  const VERTICES = "attribute vec2 a; void main(){ gl_Position = vec4(a, 0., 1.); }";
  const PINTURA = `
precision highp float;
uniform vec2 tam;
uniform float t, pliegues, luz, foco, escenario, sacudon;
uniform vec4 bordeI, bordeD;   // qué parte de la pantalla tapa cada paño, a cuatro alturas
uniform vec2 temblor;
uniform vec4 cuadroLuz;        // centro y medio tamaño del rectángulo de luz
uniform sampler2D titulo, tela, hebra;

float azar(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float ruido(vec2 p){
  vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(azar(i), azar(i + vec2(1, 0)), f.x), mix(azar(i + vec2(0, 1)), azar(i + vec2(1, 1)), f.x), f.y);
}
float fibra(vec2 p){ return texture2D(hebra, p / 128.).r; }
float curva(vec4 b, float y){
  y *= 3.;
  return b.x * (y - 1.) * (y - 2.) * (y - 3.) / -6. + b.y * y * (y - 2.) * (y - 3.) / 2.
       + b.z * y * (y - 1.) * (y - 3.) / -2. + b.w * y * (y - 1.) * (y - 2.) / 6.;
}
vec4 marcas(float u, float y, float lado){ return texture2D(tela, vec2(lado < .5 ? u * .5 : 1. - u * .5, y)) - .5; }

// Altura de la tela: 0 en el fondo del pliegue, 1 en la cresta.
float altura(float u, float y, float lado){
  float w = u * pliegues + lado * 3.7;
  w += .85 * ruido(vec2(w * .55 + lado * 31., y * .7)) + .22 * ruido(vec2(w * 1.6, y * 2.1 + 9.));
  w += y * (.035 * sin(t * .55 + u * 7. + lado * 2.) + sacudon * sin(y * 7. - t * 7. + lado * 3.));
  float cresta = .5 + .5 * cos(6.2832 * w);
  float h = pow(cresta, .85) * mix(.5, 1., ruido(vec2(w * .9 + 4., y * .5 + lado * 7.)));
  h += .07 * cos(6.2832 * w * 2.1 + y * 2.6) * (1. - cresta * .5);
  h += marcas(u, y, lado).r * 2.6 * smoothstep(0., .25, y);
  return h * smoothstep(0., .3, (1. - u) * pliegues);
}

float marco(vec2 p, float blando){
  vec2 d = abs(p - cuadroLuz.xy) - cuadroLuz.zw + blando;
  d.x *= tam.x / tam.y;
  return 1. - smoothstep(-blando, blando, length(max(d, 0.)) + min(max(d.x, d.y), 0.) - blando * .5);
}

void main(){
  vec2 p = gl_FragCoord.xy / tam;
  float y = 1. - p.y, forma = tam.x / tam.y, px = 1.5 / tam.y;
  float eI = curva(bordeI, y), eD = curva(bordeD, y);
  float enI = smoothstep(px, -px, (p.x - eI) * forma);
  float enD = smoothstep(px, -px, (1. - p.x - eD) * forma);
  float lado = enI > .5 ? 0. : 1.;
  float e = max(lado < .5 ? eI : eD, .004), q = lado < .5 ? p.x : 1. - p.x;
  float u = q / e, tapa = max(enI, enD);

  float piso = .885 + escenario;
  float parpadeo = luz * (.94 + .06 * ruido(vec2(t * 17., 3.)));
  vec3 col; float alfa;

  float h = u < 1. ? altura(u, y, lado) : 0.;
  float ruedo = piso + .012 * h - .004;

  if (y < ruedo) {
    // Cuánto se inclina la tela en este punto.
    float d = 1.6 / tam.y, hondo = .058 * (1. + 1.3 * (1. - min(e / .5, 1.)));
    float hx = (altura(u + d / forma / e, y, lado) - h) / d * hondo * (lado < .5 ? 1. : -1.);
    float hy = (marcas(u, y + .02, lado).r - marcas(u, y - .02, lado).r) * 65. * hondo;
    vec3 n = normalize(vec3(-hx, hy, 1.));

    // El terciopelo brilla de costado y se apaga de frente.
    vec3 L = normalize(vec3(-.42, .3, .86));
    float frente = max(dot(n, L), 0.), canto = pow(1. - n.z, 1.35);
    float hueco = mix(.05, 1., smoothstep(-.05, .85, h));
    vec4 m = marcas(u, y, lado);
    vec2 hilo = vec2(u * e * forma, y) * tam.y;
    float pelo = .72 + .38 * fibra(hilo * vec2(.85, .2)) + .24 * fibra(hilo * vec2(.06, .012) + 40.);
    pelo *= 1. + m.g * 1.5;

    float proyectado = marco(p + vec2(n.x * .006, h * .004), .03);
    float ambiente = .035 + .05 * smoothstep(.45, .95, y) + .11 * luz * exp(-2.9 * length((p - cuadroLuz.xy) * vec2(forma * .75, 1.15)));
    float claridad = ambiente * 1.9 + proyectado * parpadeo * .4;
    vec3 rojo = vec3(.5, .014, .035), brillo = vec3(1., .13, .13);
    col = (rojo * frente * .8 + brillo * canto * .85) * hueco * pelo * claridad;

    // El título se deforma con los pliegues, como una proyección.
    float grande = 1. - smoothstep(.3, .45, abs(p.y - cuadroLuz.y) / cuadroLuz.w);
    vec2 v = p + temblor + vec2(n.x * .0016, (h - .5) * mix(.0018, .0075, grande));
    float letra = texture2D(titulo, v, foco).r * marco(v, .02);
    col += letra * parpadeo * mix(vec3(1., .22, .16), vec3(1., .82, .62), .72) * (.5 + .8 * frente * hueco) * (.8 + .3 * pelo);

    // Sombra del paño de adelante sobre el de atrás, y arriba la penumbra del techo.
    if (lado > .5) col *= mix(.38, 1., smoothstep(0., .035, (p.x - eI) * forma));
    col *= mix(.18, 1., smoothstep(0., .3, y)) * mix(1., .35, smoothstep(ruedo - .05, ruedo, y));
    alfa = tapa;
  } else {
    // Tablas del escenario, con el resplandor de la tela.
    float d = (y - piso) / .115;
    float x = (p.x - .5) * forma / (.55 + max(d, 0.) * .75);
    float tabla = x * 9.;
    float veta = .6 + .5 * fibra(vec2(tabla * 9., d * 1.4 + floor(tabla) * 7.)) + .25 * azar(vec2(floor(tabla), 2.));
    float junta = smoothstep(0., .035, abs(fract(tabla) - .5) * -1. + .5);
    float reflejo = marco(vec2(p.x, cuadroLuz.y - cuadroLuz.w * .7), .12) * exp(-d * 1.7);
    col = vec3(.055, .022, .016) * veta * mix(.25, 1., junta) * (.22 + parpadeo * reflejo * 1.5);
    col += vec3(.09, .008, .012) * parpadeo * reflejo * veta;
    col *= smoothstep(-.04, .16, d);
    alfa = 1.;
  }

  // Por el hueco se ve la sala, con la sombra de la tela en los bordes.
  if (y < piso && tapa < 1.) {
    float cerca = min((p.x - eI), (1. - p.x - eD)) * forma;
    float sombra = .75 * (1. - smoothstep(0., .16, cerca));
    alfa = max(tapa, sombra);
    col *= tapa / max(alfa, .001);
  }

  col = col / (col + .82) * 1.75;
  col = pow(max(col, 0.), vec3(1. / 2.2));
  col += (azar(gl_FragCoord.xy + fract(t) * 91.) - .5) * .045;
  gl_FragColor = vec4(clamp(col, 0., 1.) * alfa, alfa);
}`;

  const ANCHO = 72, ALTO = 36;     // la tela, vista como una red
  const altoRed = new Float32Array(ANCHO * ALTO);
  const velRed = new Float32Array(ANCHO * ALTO);
  const peinado = new Float32Array(ANCHO * ALTO);
  const red = new Uint8Array(ANCHO * ALTO * 4);

  const CERRADO = 0.508;
  const paños = [0, 1].map(() => ({ x: [CERRADO, CERRADO, CERRADO, CERRADO], v: [0, 0, 0, 0] }));
  const estado = { cierre: 0, luz: 0, foco: 6 };
  let lienzo, gl, lugares, textura;
  let escala = 1, lentos = 0, medidos = 0, reloj = 0, visible = null;
  let puntero = null;

  function programa() {
    const parte = (tipo, codigo) => {
      const x = gl.createShader(tipo);
      gl.shaderSource(x, codigo);
      gl.compileShader(x);
      if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(x));
      return x;
    };
    const p = gl.createProgram();
    gl.attachShader(p, parte(gl.VERTEX_SHADER, VERTICES));
    gl.attachShader(p, parte(gl.FRAGMENT_SHADER, PINTURA));
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
    gl.useProgram(p);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.bindAttribLocation(p, 0, "a");
    gl.vertexAttribPointer(gl.getAttribLocation(p, "a"), 2, gl.FLOAT, false, 0, 0);
    lugares = {};
    for (const n of ["tam", "t", "pliegues", "luz", "foco", "escenario", "sacudon", "bordeI", "bordeD", "temblor", "cuadroLuz", "titulo", "tela", "hebra"]) {
      lugares[n] = gl.getUniformLocation(p, n);
    }
    const nueva = (lugar) => {
      const x = gl.createTexture();
      gl.activeTexture(gl.TEXTURE0 + lugar);
      gl.bindTexture(gl.TEXTURE_2D, x);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, lugar ? gl.LINEAR : gl.LINEAR_MIPMAP_LINEAR);
      return x;
    };
    textura = nueva(0);
    nueva(1);
    nueva(2);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT);
    const pelusa = Uint8Array.from({ length: 128 * 128 }, () => Math.random() * 256);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, 128, 128, 0, gl.LUMINANCE, gl.UNSIGNED_BYTE, pelusa);
    gl.uniform1i(lugares.hebra, 2);
    gl.uniform1i(lugares.titulo, 0);
    gl.uniform1i(lugares.tela, 1);
  }

  // Escribe el título en una "película" que después proyecta la luz.
  function filmar() {
    const w = lienzo.clientWidth, h = lienzo.clientHeight;
    if (!w || !gl) return;
    const parado = w / h < 0.8;
    const hoja = document.createElement("canvas");
    hoja.width = parado ? 1024 : 2048;
    hoja.height = parado ? 2048 : 1024;
    const c = hoja.getContext("2d");
    c.scale(hoja.width / w, hoja.height / h);
    c.fillStyle = "#000";
    c.fillRect(0, 0, w, h);
    c.fillStyle = "#fff";
    c.textAlign = "center";
    c.textBaseline = "alphabetic";
    const estilo = getComputedStyle(document.documentElement);
    const letraNombre = estilo.getPropertyValue("--fuente-nombre");
    const letraTexto = estilo.getPropertyValue("--fuente-texto");
    const renglones = parado ? DATOS.persona.nombre.split(" ") : [DATOS.persona.nombre];
    const espacio = parado ? w * 0.78 : Math.min(w * 0.7, h * 1.35);
    c.font = `400 100px ${letraNombre}`;
    const cuerpo = Math.min((espacio / Math.max(...renglones.map((r) => c.measureText(r).width))) * 100, h * 0.26);
    c.font = `600 100px ${letraTexto}`;
    const chico = Math.min(limitar(cuerpo * 0.22, 15, 40), ((w * 0.84) / c.measureText(DATOS.persona.rol).width) * 100);
    const centro = h * (parado ? 0.43 : 0.47);
    const altoNombre = cuerpo * (0.74 + (renglones.length - 1) * 0.98);
    c.font = `400 ${cuerpo}px ${letraNombre}`;
    renglones.forEach((r, i) => c.fillText(r, w / 2, centro - altoNombre / 2 + cuerpo * (0.74 + i * 0.98)));
    c.font = `600 ${chico}px ${letraTexto}`;
    c.fillStyle = "#e2e2e2";
    c.fillText(DATOS.textos.carteleraArriba, w / 2, centro - altoNombre / 2 - chico * 1.5);
    c.fillText(DATOS.persona.rol, w / 2, centro + altoNombre / 2 + chico * 2.3);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, textura);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, hoja);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    gl.generateMipmap(gl.TEXTURE_2D);
    const medioAlto = (altoNombre / 2 + chico * 4.6) / h;
    gl.uniform4f(lugares.cuadroLuz, 0.5, 1 - centro / h, parado ? 0.45 : Math.min(0.46, (espacio / 2 + cuerpo * 0.62) / w), medioAlto);
    gl.uniform1f(lugares.pliegues, limitar((w / h) * 4, 3, 8.5));
  }

  function medir() {
    const w = lienzo.clientWidth, h = lienzo.clientHeight;
    if (!w || !gl) return;
    const nitidez = Math.min(window.devicePixelRatio || 1, 1.5, Math.sqrt(2.4e6 / (w * h))) * escala;
    lienzo.width = Math.round(w * nitidez);
    lienzo.height = Math.round(h * nitidez);
    gl.viewport(0, 0, lienzo.width, lienzo.height);
    gl.uniform2f(lugares.tam, lienzo.width, lienzo.height);
  }

  /* ---------- La tela ---------- */
  function tocar(x, y) {
    const ahora = { x: x / window.innerWidth, y: y / window.innerHeight };
    if (puntero && visible) {
      const vx = limitar(ahora.x - puntero.x, -0.08, 0.08);
      const vy = limitar(ahora.y - puntero.y, -0.08, 0.08);
      const fuerza = Math.hypot(vx, vy);
      const pasos = Math.ceil(fuerza * 60);
      for (let k = 1; k <= pasos; k++) {
        const cx = (puntero.x + (vx * k) / pasos) * ANCHO;
        const cy = (puntero.y + (vy * k) / pasos) * ALTO;
        for (let j = Math.max(1, Math.floor(cy - 5)); j < Math.min(ALTO, cy + 5); j++) {
          for (let i = Math.max(0, Math.floor(cx - 5)); i < Math.min(ANCHO, cx + 5); i++) {
            const lejos = (i - cx) ** 2 + (j - cy) ** 2;
            const cuanto = Math.exp(-lejos / 5);
            velRed[j * ANCHO + i] -= (cuanto * fuerza * 34) / pasos;
            const n = j * ANCHO + i;
            peinado[n] += (limitar((vx - vy * 0.5) * 22, -0.45, 0.45) - peinado[n]) * Math.exp(-lejos / 3) * 0.5;
          }
        }
      }
    }
    puntero = ahora;
  }

  function moverRed(dt) {
    const pasos = Math.max(1, Math.round(dt / 0.012));
    const p = dt / pasos;
    for (let k = 0; k < pasos; k++) {
      for (let j = 1; j < ALTO; j++) {
        for (let i = 0; i < ANCHO; i++) {
          const n = j * ANCHO + i;
          const izq = altoRed[i ? n - 1 : n], der = altoRed[i < ANCHO - 1 ? n + 1 : n];
          const arr = altoRed[n - ANCHO], aba = altoRed[j < ALTO - 1 ? n + ANCHO : n];
          velRed[n] += ((izq + der + arr + aba - 4 * altoRed[n]) * 420 - altoRed[n] * 22 - velRed[n] * 2.6) * p;
        }
      }
      for (let n = 0; n < altoRed.length; n++) altoRed[n] = limitar(altoRed[n] + velRed[n] * p, -0.19, 0.19);
    }
    const olvido = Math.exp(-dt * 0.32);
    for (let n = 0; n < altoRed.length; n++) {
      peinado[n] *= olvido;
      red[n * 4] = 127.5 + altoRed[n] * 255;
      red[n * 4 + 1] = 127.5 + peinado[n] * 255;
    }
  }

  // Cada paño se cuelga de cuatro puntos: el de arriba obedece y los otros lo siguen.
  function moverPaños(dt, abierto) {
    const meta = CERRADO - abierto * (CERRADO + 0.09);
    const pasos = Math.max(1, Math.round(dt / 0.006));
    const p = dt / pasos;
    paños.forEach(({ x, v }, lado) => {
      for (let k = 0; k < pasos; k++) {
        for (let i = 0; i < 4; i++) {
          const guia = i ? x[i - 1] * 0.62 + meta * 0.38 : meta;
          const dureza = [260, 210, 170, 135][i] * (lado ? 0.93 : 1);
          v[i] += ((guia - x[i]) * dureza - v[i] * [30, 17, 13.5, 11][i]) * p;
          x[i] += v[i] * p;
          if (x[i] > CERRADO + 0.015) { x[i] = CERRADO + 0.015; v[i] *= -0.2; }
        }
      }
    });
  }

  function clavar(abierto) {
    const meta = CERRADO - abierto * (CERRADO + 0.09);
    for (const { x, v } of paños) { x.fill(meta); v.fill(0); }
  }

  const abiertoEn = (s) => {
    const x = limitar((s - 8) / 780, 0, 1);
    return x * x * (3 - 2 * x);
  };

  /* ---------- Lo que usan los demás archivos ---------- */
  Cine.telon = {
    estado,
    clavar: (s) => clavar(Math.min(abiertoEn(s), 1 - estado.cierre)),

    preparar() {
      lienzo = document.getElementById("telon");
      try {
        gl = lienzo.getContext("webgl", { alpha: true, antialias: false, powerPreference: "high-performance" });
        if (gl) programa();
      } catch (error) { gl = null; }
      document.documentElement.classList.toggle("sin-telon", !gl);
      if (!gl) return;
      medir();
      filmar();
      // Cuando llegan las letras de verdad, se vuelve a filmar el título.
      if (document.fonts) {
        Promise.all([document.fonts.load("400 80px Righteous"), document.fonts.load("600 30px Archivo")]).then(filmar, () => {});
        document.fonts.addEventListener("loadingdone", filmar);
      }
      window.addEventListener("resize", () => { medir(); filmar(); });
      window.addEventListener("pointermove", (e) => { if (e.pointerType !== "touch") tocar(e.clientX, e.clientY); }, { passive: true });
      window.addEventListener("touchstart", () => { puntero = null; }, { passive: true });
      window.addEventListener("touchmove", (e) => tocar(e.touches[0].clientX, e.touches[0].clientY), { passive: true });
      lienzo.addEventListener("click", () => Cine.pasarCuadro(1));
      lienzo.addEventListener("webglcontextlost", (e) => {
        e.preventDefault();
        gl = null;
        document.documentElement.classList.add("sin-telon");
      });
    },

    // El proyector arranca, parpadea y hace foco.
    encender() {
      gsap.killTweensOf(estado, "luz,foco");
      if (Cine.quiereMenosMovimiento()) { estado.luz = 1; estado.foco = 0; return; }
      estado.luz = 0;
      estado.foco = 5.5;
      gsap.timeline()
        .to(estado, { keyframes: { luz: [0, 0.5, 0.08, 0.75, 0.4, 1] }, duration: 0.9, ease: "none" }, 0.35)
        .to(estado, { keyframes: { foco: [5.5, 3.2, 3.9, 0.9, 1.5, 0] }, duration: 2.1, ease: "sine.inOut" }, 0.55);
    },

    cuadro(dt, s) {
      if (!gl) return;
      const abierto = Math.min(abiertoEn(s), 1 - estado.cierre);
      moverPaños(dt, abierto);
      const seVe = abierto < 1 || paños.some(({ x }) => Math.max(...x) > -0.02);
      if (seVe !== visible) {
        visible = seVe;
        lienzo.style.visibility = seVe ? "visible" : "hidden";
      }
      lienzo.classList.toggle("se-toca", s < 60 && !estado.cierre);
      if (!seVe) return;
      reloj += dt;
      moverRed(dt);
      gl.activeTexture(gl.TEXTURE1);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, ANCHO, ALTO, 0, gl.RGBA, gl.UNSIGNED_BYTE, red);
      const enEntrada = 1 - limitar((s - 60) / 420, 0, 1);
      const velocidad = Math.abs(paños[0].v[1]);
      gl.uniform1f(lugares.t, reloj % 1000);
      gl.uniform1f(lugares.luz, estado.luz * enEntrada);
      gl.uniform1f(lugares.foco, estado.foco);
      gl.uniform1f(lugares.escenario, 0.2 * limitar(s / 420, 0, 1));
      gl.uniform1f(lugares.sacudon, Math.min(velocidad * 0.13, 0.16));
      gl.uniform4fv(lugares.bordeI, paños[0].x);
      gl.uniform4fv(lugares.bordeD, paños[1].x);
      gl.uniform2f(lugares.temblor, Math.sin(reloj * 11) * 0.0002, Math.sin(reloj * 7.3) * 0.0005 + (Math.random() < 0.015 ? 0.0015 : 0));
      gl.drawArrays(gl.TRIANGLES, 0, 3);

      // Si la compu no llega, se dibuja con menos detalle antes que a los saltos.
      if (reloj > 1.5) {
        medidos++;
        // Con batería el navegador baja solo a 30 por segundo: eso no cuenta como lento.
        if (dt > 0.041) lentos++;
        if (medidos === 50) {
          if (lentos > 22 && escala > 0.45) { escala *= 0.78; medir(); }
          medidos = lentos = 0;
        }
      }
    },
  };
})(window.Cine);
