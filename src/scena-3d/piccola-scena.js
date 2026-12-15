// Base comune per le scene 3D piccole dentro le sezioni (la chiave e la bilancia).
//
// Ogni scena ha il suo canvas e il suo "motore" WebGL. Questo file fa le parti uguali per tutte:
// crea il motore, la telecamera e le luci, adatta il disegno alla misura del canvas,
// segue il mouse e disegna solo quando il canvas si vede.
// La scena vera e propria la costruisce la funzione "costruisci" che riceve da chiave.js o bilancia.js.

import {
  ACESFilmicToneMapping,
  CanvasTexture,
  DirectionalLight,
  HemisphereLight,
  MathUtils,
  PerspectiveCamera,
  Scene,
  Shape,
  SRGBColorSpace,
  WebGLRenderer,
} from "three";

export const CARATTERE = 'system-ui, "Segoe UI", Roboto, sans-serif';

// Aspetta il prossimo fotogramma: dividiamo il lavoro in pezzi piccoli, così la pagina non si blocca.
const prossimoFotogramma = () => new Promise((fatto) => requestAnimationFrame(fatto));

// costruisci(scena, movimento) aggiunge gli oggetti e restituisce:
//   - larghezza e altezza: quanto spazio occupa la scena nel mondo 3D, per inquadrarla tutta;
//   - aggiorna(t, puntatore, vista): muove gli oggetti a ogni fotogramma (t in secondi, puntatore da -1 a 1,
//     vista.larghezza è quanto mondo 3D si vede da un bordo all'altro del canvas);
//   - evento: quando ridisegnare la scena ferma.
export async function avviaPiccolaScena(tela, costruisci, { movimento }) {
  // alpha: true lascia il fondo trasparente, così si vede il colore della sezione.
  const renderer = new WebGLRenderer({ canvas: tela, antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  renderer.toneMapping = ACESFilmicToneMapping;

  const scena = new Scene();
  const camera = new PerspectiveCamera(30, 1, 0.1, 100);

  // Luci: una luce diffusa (bianca dall'alto, color carta dal basso) e un "sole" in alto a sinistra.
  scena.add(new HemisphereLight(0xffffff, 0xd9d2c5, 1.8));
  const sole = new DirectionalLight(0xffffff, 2.6);
  sole.position.set(-3, 5, 6);
  scena.add(sole);
  await prossimoFotogramma();

  const { larghezza, altezza, aggiorna, evento } = costruisci(scena, movimento);
  await prossimoFotogramma();

  const vista = { larghezza };

  // Allontana la telecamera quanto basta perché la scena entri tutta nel canvas.
  function adatta() {
    const l = tela.clientWidth;
    const a = tela.clientHeight;
    if (!l || !a) return;
    renderer.setSize(l, a, false);
    camera.aspect = l / a;
    camera.updateProjectionMatrix();
    const tangente = Math.tan(MathUtils.degToRad(camera.fov / 2));
    const perAltezza = altezza / 2 / tangente;
    const perLarghezza = larghezza / camera.aspect / 2 / tangente;
    camera.position.set(0, 0, Math.max(perAltezza, perLarghezza));
    vista.larghezza = 2 * camera.position.z * tangente * camera.aspect;
  }

  // Posizione del mouse nella finestra: x e y vanno da -1 a 1.
  const puntatore = { x: 0, y: 0 };
  if (movimento) {
    window.addEventListener("pointermove", (e) => {
      puntatore.x = (e.clientX / window.innerWidth) * 2 - 1;
      puntatore.y = (e.clientY / window.innerHeight) * 2 - 1;
    }, { passive: true });
  }

  let visibile = false;
  let inCorso = false;

  function disegna(ora) {
    aggiorna(ora / 1000, puntatore, vista);
    renderer.render(scena, camera);
  }

  function fotogramma(ora) {
    disegna(ora);
    if (movimento && visibile) requestAnimationFrame(fotogramma);
    else inCorso = false;
  }

  function parti() {
    if (inCorso) return;
    inCorso = true;
    requestAnimationFrame(fotogramma);
  }

  adatta();
  // Prepara i programmi della scheda grafica (shader) senza bloccare la pagina, poi inizia a disegnare.
  await renderer.compileAsync(scena, camera);
  disegna(await prossimoFotogramma());

  // Il listener di costruisci ha già aggiornato la posizione.
  if (!movimento) window.addEventListener(evento, () => disegna(0));

  // Disegna solo quando il canvas è sullo schermo.
  new IntersectionObserver(([voce]) => {
    visibile = voce.isIntersecting;
    if (visibile) parti();
  }).observe(tela);

  window.addEventListener("resize", () => {
    adatta();
    parti();
  });
}

// Rettangolo con gli angoli arrotondati, centrato in (0, 0): la forma delle tessere e delle etichette.
export function rettangoloArrotondato(l, a, r) {
  const x = -l / 2;
  const y = -a / 2;
  const forma = new Shape();
  forma.moveTo(x + r, y);
  forma.lineTo(x + l - r, y);
  forma.quadraticCurveTo(x + l, y, x + l, y + r);
  forma.lineTo(x + l, y + a - r);
  forma.quadraticCurveTo(x + l, y + a, x + l - r, y + a);
  forma.lineTo(x + r, y + a);
  forma.quadraticCurveTo(x, y + a, x, y + a - r);
  forma.lineTo(x, y + r);
  forma.quadraticCurveTo(x, y, x + r, y);
  return forma;
}

// Traccia gli angoli anche sui browser senza roundRect.
export function rettangoloArrotondato2D(g, x, y, l, a, r) {
  if (typeof g.roundRect === "function") {
    g.roundRect(x, y, l, a, r);
    return;
  }
  const destra = x + l;
  const fondo = y + a;
  const raggio = Math.min(r, l / 2, a / 2);
  g.moveTo(x + raggio, y);
  g.arcTo(destra, y, destra, fondo, raggio);
  g.arcTo(destra, fondo, x, fondo, raggio);
  g.arcTo(x, fondo, x, y, raggio);
  g.arcTo(x, y, destra, y, raggio);
  g.closePath();
}

// Disegna con il canvas 2D e trasforma il disegno in una "texture", cioè un'immagine da incollare su un oggetto 3D.
export function texture(larghezza, altezza, disegna) {
  const foglio = document.createElement("canvas");
  foglio.width = larghezza;
  foglio.height = altezza;
  disegna(foglio.getContext("2d"), larghezza, altezza);
  const t = new CanvasTexture(foglio);
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
