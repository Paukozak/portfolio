/* Polvo en la luz del proyector y un poco de pochoclo al llegar al final.
   Se dibuja encima de la escena, sin tapar clics. */
(function (Cine) {
  let lienzo, pincel, ancho, alto, escala;
  let polvo = [], pochoclos = [];
  let festejo = false;
  let limpio = true;
  const azar = (a, b) => a + Math.random() * (b - a);

  function medir() {
    escala = Math.min(window.devicePixelRatio || 1, 1.5);
    ancho = lienzo.clientWidth;
    alto = lienzo.clientHeight;
    lienzo.width = ancho * escala;
    lienzo.height = alto * escala;
    polvo = Array.from({ length: 46 }, () => ({ x: azar(0, 1), y: azar(0, 1), z: azar(0.3, 1), f: azar(0, 6) }));
  }

  Cine.prepararAmbiente = function () {
    lienzo = document.getElementById("ambiente");
    pincel = lienzo.getContext("2d");
    medir();
    window.addEventListener("resize", medir);
  };

  Cine.festejar = function () {
    if (festejo) return;
    festejo = true;
    pochoclos = Array.from({ length: ancho < 700 ? 14 : 26 }, () => ({
      x: azar(0, ancho), y: azar(-alto * 0.9, -20), vy: azar(160, 340), vx: azar(-30, 30),
      r: azar(7, 15), g: azar(0, 6), vg: azar(-4, 4),
    }));
  };
  Cine.finFestejo = () => { festejo = false; };

  // luz va de 0 (nada) a 1 (toda).
  Cine.dibujarAmbiente = function (dt, tiempo, luz) {
    const hay = luz > 0.01 || pochoclos.length;
    if (!hay && limpio) return;
    pincel.setTransform(escala, 0, 0, escala, 0, 0);
    pincel.clearRect(0, 0, ancho, alto);
    limpio = !hay;

    if (luz > 0.01) {
      for (const p of polvo) {
        p.y -= dt * 0.012 * p.z;
        if (p.y < -0.02) p.y = 1.02;
        const x = (p.x + Math.sin(tiempo * 0.3 + p.f) * 0.02) * ancho;
        pincel.fillStyle = `rgba(255,232,205,${(luz * p.z * (0.35 + 0.25 * Math.sin(tiempo + p.f))).toFixed(3)})`;
        pincel.beginPath();
        pincel.arc(x, p.y * alto, 1 + p.z * 1.6, 0, 7);
        pincel.fill();
      }
    }

    if (pochoclos.length) {
      for (const p of pochoclos) {
        p.y += p.vy * dt;
        p.x += p.vx * dt;
        p.g += p.vg * dt;
        pincel.save();
        pincel.translate(p.x, p.y);
        pincel.rotate(p.g);
        for (const [dx, dy, r, color] of [[-0.6, 0, 0.75, "#ffe9a8"], [0.6, 0.1, 0.7, "#fff7dd"], [0, -0.6, 0.8, "#fff7dd"], [0.05, 0.4, 0.55, "#f3b93c"]]) {
          pincel.fillStyle = color;
          pincel.beginPath();
          pincel.arc(dx * p.r, dy * p.r, r * p.r, 0, 7);
          pincel.fill();
        }
        pincel.restore();
      }
      pochoclos = pochoclos.filter((p) => p.y < alto + 30);
    }
  };
})(window.Cine);
