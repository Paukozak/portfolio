/* Los seis dibujos de los afiches. Los colores salen de la paleta de cada afiche
   (--fondo, --a, --b, --c) y lo que lleva "vivo-..." se mueve al pararse enfrente. */
(function (Cine) {
  const varios = (n, armar) => Array.from({ length: n }, (_, i) => armar(i)).join("");
  const ola = (y, alto) => `M-120 ${y}` + varios(12, () => `q30 ${-alto} 60 0t60 0`) + "V420H-120Z";

  // 0: desierto con sol
  const desierto = `<rect width="380" height="400" fill="var(--b)"/>
    <g class="vivo-gira" style="transform-origin:190px 210px">${varios(18, (i) =>
      `<path d="M190 210 162-250h56z" fill="var(--a)" transform="rotate(${i * 20} 190 210)"/>`)}</g>
    <circle cx="190" cy="210" r="92" fill="var(--c)"/>
    <path d="M0 300h38l16-74h74l14 74h110l12-104h62l16 104h38v100H0z" fill="var(--b)"/>
    <path d="M0 300h38l16-74h74l14 74h110l12-104h62l16 104h38v100H0z" fill="var(--fondo)" opacity=".38"/>
    <path d="M0 300h38l16-74h26l-10 74zM252 300l12-104h20l-8 104z" fill="var(--fondo)" opacity=".45"/>
    <path d="M0 336q90-40 190-14t190-8v90H0z" fill="var(--fondo)"/>
    <path d="M192 380V232M192 312q-40 4-40-34v-10M192 292q42 4 42-32v-14" fill="none" stroke="var(--fondo)" stroke-width="24" stroke-linecap="round"/>`;

  // 1: ciudad de noche
  const torres = [[0, 210, 62], [54, 130, 70], [118, 244, 60], [172, 90, 74], [240, 190, 66], [300, 140, 84]];
  const ciudad = `<rect width="380" height="400" fill="var(--a)"/>
    <circle cx="118" cy="98" r="62" fill="var(--c)"/>
    ${torres.map(([x, y, w], t) => `<path d="M${x} 400V${y}h${w}v${400 - y}z" fill="var(--b)" ${t % 2 ? 'opacity=".86"' : ""}/>` +
      varios(5, (f) => varios(3, (c) => (f * 5 + c * 3 + t) % 4 ? "" :
        `<path class="vivo-ventana" style="animation-delay:${-(f * 7 + c * 5 + t * 3) % 11 * 0.23}s" d="M${x + 11 + c * 17} ${y + 22 + f * 30}h10v16h-10z" fill="var(--c)"/>`))).join("")}
    <path d="M206 90V36h5v54z" fill="var(--b)"/>
    <g class="vivo-lluvia" stroke="var(--fondo)" stroke-width="3" opacity=".75">${varios(44, (i) =>
      `<path d="m${(i * 83) % 420} ${(i * 57) % 520 - 110}-9 34"/>`)}</g>
    <path d="M0 400v-22h380v22z" fill="var(--fondo)"/>
    <path d="M226 378v-74q0-16 16-16t16 16v74zM242 288a11 11 0 1 0-.1 0zM190 274q8-44 52-44t52 44q-13-9-26 0-13-9-26 0-13-9-26 0-13-9-26 0z" fill="var(--fondo)"/>`;

  // 2: el ojo
  const ojo = `<rect width="380" height="400" fill="var(--fondo)"/>
    ${varios(13, (i) => `<path d="M190 200 184 14h12z" fill="var(--a)" transform="rotate(${-72 + i * 12} 190 230)"/>`)}
    <path d="M14 210Q190 46 366 210 190 374 14 210z" fill="var(--c)"/>
    <circle cx="190" cy="210" r="82" fill="var(--b)"/>
    <g class="vivo-gira" style="transform-origin:190px 210px">${varios(8, (i) =>
      `<path d="M190 210q34-30 12-80 44 20 40 66z" fill="var(--a)" transform="rotate(${i * 45} 190 210)"/>`)}</g>
    <circle cx="190" cy="210" r="30" fill="var(--fondo)"/><circle cx="202" cy="197" r="9" fill="var(--c)"/>
    <path class="vivo-parpado" d="M14 210Q190 46 366 210 190 46 14 210z" fill="var(--a)"/>
    <path d="M14 210Q190 374 366 210" fill="none" stroke="var(--a)" stroke-width="10"/>`;

  // 3: la escalera
  const escalera = `<rect width="380" height="400" fill="var(--fondo)"/>
    <path class="vivo-luz" d="M262 40h72v128L40 400h-90z" fill="var(--a)" opacity=".5"/>
    <path d="M262 40h72v128h-72z" fill="var(--a)"/>
    ${varios(8, (i) => `<path d="M${262 - i * 38} ${168 + i * 29}H380v29H${262 - i * 38}z" fill="var(${i % 2 ? "--fondo" : "--b"})"/>
      <path d="M${262 - i * 38} ${168 + i * 29}H380v5H${262 - i * 38}z" fill="var(--c)"/>`)}
    <path d="M285 168v-60q0-15 14-15t14 15v60zM299 88a11 11 0 1 0-.1 0zM280 70h38v5h-38zM287 54h24v18h-24z" fill="var(--b)"/>`;

  // 4: luna, mar y un barquito
  const mar = `<rect width="380" height="400" fill="var(--a)"/>
    <circle cx="190" cy="150" r="112" fill="var(--c)"/><circle cx="154" cy="112" r="18" fill="var(--a)" opacity=".14"/><circle cx="226" cy="170" r="28" fill="var(--a)" opacity=".14"/>
    <path class="vivo-ola" d="${ola(262, 26)}" fill="var(--b)"/>
    <g class="vivo-barco" style="transform-origin:190px 270px"><path d="M118 238h144l-26 42h-92z" fill="var(--fondo)"/><path d="M186 226V92l-62 134zM196 226V112l50 114z" fill="var(--b)"/><path d="M186 92h6v148h-6z" fill="var(--a)"/></g>
    <path class="vivo-ola vivo-ola-lenta" d="${ola(290, 30)}" fill="var(--a)"/>
    <path class="vivo-ola" d="${ola(326, 30)}" fill="var(--b)"/>
    <path class="vivo-ola vivo-ola-lenta" d="${ola(364, 26)}" fill="var(--fondo)"/>`;

  // 5: plato volador
  const ovni = `<rect width="380" height="400" fill="var(--b)"/>
    ${varios(26, (i) => `<circle class="vivo-ventana" style="animation-delay:${-(i % 9) * 0.3}s" cx="${(i * 97 + 20) % 380}" cy="${(i * 53 + 14) % 270}" r="${2 + i % 3}" fill="var(--c)"/>`)}
    <g class="vivo-flota"><path class="vivo-luz" d="M140 150h100l84 250H56z" fill="var(--a)" opacity=".88"/>
      <path d="M136 118a54 54 0 0 1 108 0z" fill="var(--c)"/><ellipse cx="190" cy="132" rx="138" ry="32" fill="var(--fondo)"/>
      <ellipse cx="190" cy="124" rx="138" ry="26" fill="var(--a)"/>${varios(5, (i) => `<circle cx="${94 + i * 48}" cy="128" r="8" fill="var(--b)"/>`)}</g>
    <path d="M0 352q100-34 200-8t180-10v66H0z" fill="var(--fondo)"/>
    <path d="M154 348v-42l36-30 36 30v42zM206 280h12v24h-12z" fill="var(--fondo)"/><path d="M180 312h20v20h-20z" fill="var(--c)"/>`;

  Cine.dibujos = [desierto, ciudad, ojo, escalera, mar, ovni].map((d) =>
    `<svg viewBox="0 0 380 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${d}</svg>`);
})(window.Cine);
