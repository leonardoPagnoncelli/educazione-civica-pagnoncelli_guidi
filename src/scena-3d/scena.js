// Scena 3D: una carta d'identità elettronica (CIE) che fluttua dietro il telefono dell'apertura.
//
// Usa Three.js (https://threejs.org), una libreria per disegnare il 3D nel browser con WebGL.
// Le scritte e la trama della carta le disegniamo qui con il canvas 2D: nessuna immagine da scaricare.
// Il messaggio: sul telefono c'è scritto 1998, ma la carta vera dice 2011.

import {
  ACESFilmicToneMapping,
  AmbientLight,
  BufferGeometry,
  CanvasTexture,
  DirectionalLight,
  ExtrudeGeometry,
  Float32BufferAttribute,
  Group,
  MathUtils,
  Mesh,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  PerspectiveCamera,
  PointLight,
  Points,
  PointsMaterial,
  Scene,
  Shape,
  ShapeGeometry,
  SRGBColorSpace,
  WebGLRenderer,
} from "three";
import { rettangoloArrotondato2D } from "./piccola-scena.js";

// Misure della carta, in proporzione a una vera carta d'identità (85,6 x 54 mm).
const LARGHEZZA = 3.37;
const ALTEZZA = 2.125;
const SPESSORE = 0.03;
const RAGGIO = 0.16;

const CARATTERE = 'system-ui, "Segoe UI", Roboto, sans-serif';
const MONO = 'ui-monospace, "Cascadia Code", Consolas, monospace';

// Aspetta il prossimo fotogramma: dividiamo il lavoro in pezzi piccoli,
// così la pagina non resta mai bloccata a lungo (lo misura Lighthouse, controllo 8).
const prossimoFotogramma = () => new Promise((fatto) => requestAnimationFrame(fatto));

export async function avviaScena(tela, gl, { movimento }) {
  const telefono = document.querySelector(".telefono");

  // Il "motore" che disegna la scena dentro il canvas, con il contesto WebGL già aperto da avvio.js.
  const renderer = new WebGLRenderer({ canvas: tela, context: gl });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  renderer.toneMapping = ACESFilmicToneMapping;

  const scena = new Scene();
  const camera = new PerspectiveCamera(30, 1, 0.1, 100);
  camera.position.set(0, 0, 10);

  // Luci: un sole bianco e due luci colorate, blu a sinistra e verde a destra,
  // che fanno brillare la plastica e i riflessi arcobaleno della carta.
  scena.add(new AmbientLight(0xffffff, 0.9));
  const sole = new DirectionalLight(0xffffff, 2.2);
  sole.position.set(-3, 4, 6);
  const blu = new PointLight(0x2f5bff, 40, 20);
  blu.position.set(-4, 1, 3);
  const verde = new PointLight(0x00a36c, 30, 20);
  verde.position.set(4, -2, 3);
  scena.add(sole, blu, verde);
  await prossimoFotogramma();

  const carta = creaCarta(renderer);
  await prossimoFotogramma();
  const polvere = creaPolvere();
  scena.add(carta, polvere);

  // Adatta il disegno alla dimensione del canvas e mette la carta dietro il telefono.
  function adatta() {
    const l = tela.clientWidth;
    const a = tela.clientHeight;
    if (!l || !a) return;
    renderer.setSize(l, a, false);
    camera.aspect = l / a;
    camera.updateProjectionMatrix();

    // Quanto mondo 3D si vede a distanza 10: altezza = 2 x 10 x tan(metà dell'angolo di vista).
    const altezzaVista = 2 * camera.position.z * Math.tan(MathUtils.degToRad(camera.fov / 2));
    const larghezzaVista = altezzaVista * camera.aspect;

    // Centro del telefono, da pixel della pagina a coordinate del mondo 3D.
    const r = tela.getBoundingClientRect();
    const t = telefono.getBoundingClientRect();
    const cx = (t.left + t.width / 2 - r.left) / l;
    const cy = (t.top + t.height / 2 - r.top) / a;
    const scala = ((t.width / l) * larghezzaVista * 1.55) / LARGHEZZA;
    carta.scale.setScalar(scala);
    carta.userData.x = (cx - 0.5) * larghezzaVista - 1.0 * scala;
    carta.userData.y = -(cy - 0.5) * altezzaVista + 0.8 * scala;
    carta.position.set(carta.userData.x, carta.userData.y, -0.5);
    polvere.position.x = carta.userData.x;
  }

  // Il mouse inclina la carta: x e y vanno da -1 a 1.
  const puntatore = { x: 0, y: 0 };
  if (movimento) {
    window.addEventListener("pointermove", (e) => {
      puntatore.x = (e.clientX / window.innerWidth) * 2 - 1;
      puntatore.y = (e.clientY / window.innerHeight) * 2 - 1;
    }, { passive: true });
  }

  // Posizione di riposo della carta, girata verso il centro della pagina.
  carta.rotation.set(0.22, -0.55, 0.12);

  let visibile = false;
  let inCorso = false;

  function disegna(ora) {
    const t = ora / 1000;
    // 0 quando l'apertura è in cima, 1 quando è uscita dallo schermo scorrendo.
    const scorrimento = Math.min(window.scrollY / Math.max(tela.clientHeight, 1), 1);
    const versoY = -0.55 + puntatore.x * 0.35 + scorrimento * 0.9;
    const versoX = 0.22 + puntatore.y * 0.2 - scorrimento * 0.3;
    // Ogni fotogramma la carta fa solo il 6% della strada: così il movimento è morbido.
    carta.rotation.y += (versoY - carta.rotation.y) * 0.06;
    carta.rotation.x += (versoX - carta.rotation.x) * 0.06;
    carta.rotation.z = 0.12 + Math.sin(t * 0.5) * 0.03;
    carta.position.y = carta.userData.y + Math.sin(t * 0.8) * 0.08;
    polvere.rotation.y = t * 0.03;
    renderer.render(scena, camera);

    if (movimento && visibile) requestAnimationFrame(disegna);
    else inCorso = false;
  }

  function parti() {
    if (inCorso) return;
    inCorso = true;
    requestAnimationFrame(disegna);
  }

  adatta();
  // I "programmi" che la scheda grafica usa per disegnare (shader) si preparano in parallelo,
  // senza bloccare la pagina. Solo quando sono pronti iniziamo a disegnare:
  // per questo tutto quello che fa partire il disegno viene collegato dopo questa riga.
  await renderer.compileAsync(scena, camera);
  disegna(await prossimoFotogramma());

  // Quando l'apertura esce dallo schermo smettiamo di disegnare: niente lavoro inutile.
  new IntersectionObserver(([voce]) => {
    visibile = voce.isIntersecting;
    if (visibile) parti();
  }).observe(tela);

  window.addEventListener("resize", () => {
    adatta();
    parti();
  });
}

// ---------- La carta ----------

function rettangoloArrotondato(l, a, r) {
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

function creaCarta(renderer) {
  const forma = rettangoloArrotondato(LARGHEZZA, ALTEZZA, RAGGIO);
  const carta = new Group();

  // Il corpo: la forma "estrusa", cioè allungata in spessore, con i bordi smussati.
  const corpo = new Mesh(
    new ExtrudeGeometry(forma, {
      depth: SPESSORE,
      bevelEnabled: true,
      bevelThickness: 0.01,
      bevelSize: 0.01,
      bevelSegments: 3,
      curveSegments: 16,
    }),
    new MeshStandardMaterial({ color: 0xdcebe7, roughness: 0.35 }),
  );
  corpo.position.z = -SPESSORE / 2;

  // Davanti e dietro: due "adesivi" con il disegno, appena sopra il corpo.
  const anisotropia = renderer.capabilities.getMaxAnisotropy();
  const fronte = faccia(forma, disegnaFronte(), anisotropia, 0.6);
  fronte.position.z = SPESSORE / 2 + 0.012;
  const retro = faccia(forma, disegnaRetro(), anisotropia, 0.3);
  retro.rotation.y = Math.PI;
  retro.position.z = -(SPESSORE / 2 + 0.012);

  carta.add(corpo, fronte, retro);
  return carta;
}

// Una faccia della carta. L'iridescenza è il riflesso arcobaleno degli ologrammi.
function faccia(forma, disegno, anisotropia, iridescenza) {
  const geometria = new ShapeGeometry(forma, 16);
  // ShapeGeometry usa le coordinate come posizione nell'immagine: le portiamo tra 0 e 1.
  const uv = geometria.attributes.uv;
  for (let i = 0; i < uv.count; i++) {
    uv.setXY(i, uv.getX(i) / LARGHEZZA + 0.5, uv.getY(i) / ALTEZZA + 0.5);
  }
  const immagine = new CanvasTexture(disegno);
  immagine.colorSpace = SRGBColorSpace;
  immagine.anisotropy = anisotropia;
  return new Mesh(geometria, new MeshPhysicalMaterial({
    map: immagine,
    roughness: 0.32,
    clearcoat: 1,
    clearcoatRoughness: 0.08,
    iridescence: iridescenza,
    iridescenceIOR: 1.35,
    iridescenceThicknessMinimum: 120,
    iridescenceThicknessMaximum: 420,
  }));
}

// ---------- Disegni delle facce, con il canvas 2D ----------

// I disegni usano misure "logiche" larghe 2048, ma il canvas vero è più piccolo (scala 0,75):
// meno pixel da caricare sulla scheda grafica, stessa resa a questa dimensione.
const LOGICA_L = 2048;
const LOGICA_A = Math.round(LOGICA_L / 1.586);
const SCALA_DISEGNO = 0.75;

function nuovaTela() {
  const tela = document.createElement("canvas");
  tela.width = Math.round(LOGICA_L * SCALA_DISEGNO);
  tela.height = Math.round(LOGICA_A * SCALA_DISEGNO);
  const g = tela.getContext("2d");
  g.scale(SCALA_DISEGNO, SCALA_DISEGNO);
  return [tela, g];
}

// Trama di sicurezza: onde sottili come sui documenti veri.
function trama(g, l, a, colore) {
  g.strokeStyle = colore;
  g.lineWidth = 3;
  for (let k = 0; k < 28; k++) {
    g.beginPath();
    for (let x = 0; x <= l; x += 16) {
      const y = a * 0.12 + k * (a / 30) + Math.sin(x / 140 + k * 0.45) * 38 + Math.sin(x / 47 + k) * 9;
      if (x === 0) g.moveTo(x, y);
      else g.lineTo(x, y);
    }
    g.stroke();
  }
}

function chip(g, x, y, l, a) {
  const oro = g.createLinearGradient(x, y, x + l, y + a);
  oro.addColorStop(0, "#f0d98c");
  oro.addColorStop(1, "#b8963c");
  g.fillStyle = oro;
  g.beginPath();
  rettangoloArrotondato2D(g, x, y, l, a, 30);
  g.fill();
  g.strokeStyle = "rgba(90, 70, 20, 0.6)";
  g.lineWidth = 5;
  g.stroke();
  g.beginPath();
  g.moveTo(x, y + a / 3);
  g.lineTo(x + l, y + a / 3);
  g.moveTo(x, y + (2 * a) / 3);
  g.lineTo(x + l, y + (2 * a) / 3);
  g.moveTo(x + l / 2, y);
  g.lineTo(x + l / 2, y + a / 3);
  g.moveTo(x + l / 2, y + (2 * a) / 3);
  g.lineTo(x + l / 2, y + a);
  g.stroke();
}

// Al posto della foto, una sagoma: la carta non è di una persona vera.
function sagoma(g, x, y, l, a) {
  g.save();
  g.beginPath();
  rettangoloArrotondato2D(g, x, y, l, a, 36);
  g.clip();
  const fondo = g.createLinearGradient(x, y, x, y + a);
  fondo.addColorStop(0, "#d3def0");
  fondo.addColorStop(1, "#b7c8e4");
  g.fillStyle = fondo;
  g.fillRect(x, y, l, a);
  g.fillStyle = "#8ea2c6";
  g.beginPath();
  g.arc(x + l / 2, y + a * 0.38, l * 0.2, 0, Math.PI * 2);
  g.fill();
  g.beginPath();
  g.ellipse(x + l / 2, y + a * 0.98, l * 0.4, a * 0.32, 0, Math.PI, Math.PI * 2);
  g.fill();
  g.restore();
}

function campo(g, x, y, etichetta, valore) {
  g.font = `600 40px ${MONO}`;
  g.fillStyle = "rgba(29, 79, 73, 0.9)";
  g.fillText(etichetta.toUpperCase(), x, y);
  if (valore) {
    g.font = `700 80px ${MONO}`;
    g.fillStyle = "#0e1424";
    g.fillText(valore, x, y + 88);
  } else {
    // Al posto di nome e cognome, una barra: nessun dato inventato di una persona.
    g.fillStyle = "rgba(14, 20, 36, 0.16)";
    g.beginPath();
    rettangoloArrotondato2D(g, x, y + 30, 560, 54, 27);
    g.fill();
  }
}

function disegnaFronte() {
  const [tela, g] = nuovaTela();
  const l = LOGICA_L;
  const a = LOGICA_A;

  const fondo = g.createLinearGradient(0, 0, l, a);
  fondo.addColorStop(0, "#e6f2fb");
  fondo.addColorStop(0.55, "#dff3ea");
  fondo.addColorStop(1, "#f4f0e3");
  g.fillStyle = fondo;
  g.fillRect(0, 0, l, a);
  trama(g, l, a, "rgba(36, 72, 224, 0.10)");

  // Fascia blu in alto
  g.fillStyle = "#2448e0";
  g.fillRect(0, 0, l, 160);
  g.fillStyle = "#ffffff";
  g.textBaseline = "middle";
  g.font = `700 62px ${CARATTERE}`;
  g.fillText("Carta d'identità elettronica", 110, 82);
  g.textAlign = "right";
  g.font = `800 92px ${CARATTERE}`;
  g.fillText("CIE", l - 110, 84);
  g.textAlign = "left";
  g.textBaseline = "alphabetic";

  chip(g, 110, 270, 260, 200);
  sagoma(g, l - 560, 250, 450, 560);
  campo(g, 110, 600, "Cognome", null);
  campo(g, 110, 760, "Nome", null);
  campo(g, 110, 920, "Data di nascita", "12.03.2011");

  // Le righe leggibili dalle macchine, in basso
  g.font = `600 54px ${MONO}`;
  g.fillStyle = "rgba(14, 20, 36, 0.5)";
  g.fillText("C<ITA<<0000000<<<<<<<<<<<<<<<<<<<", 110, a - 140);
  g.fillText("1103120<<<<<<<<<<<<<<<<<<<<<<<<<<", 110, a - 70);
  return tela;
}

function disegnaRetro() {
  const [tela, g] = nuovaTela();
  const l = LOGICA_L;
  const a = LOGICA_A;
  const fondo = g.createLinearGradient(0, 0, l, a);
  fondo.addColorStop(0, "#16304f");
  fondo.addColorStop(1, "#0e1424");
  g.fillStyle = fondo;
  g.fillRect(0, 0, l, a);
  trama(g, l, a, "rgba(163, 184, 255, 0.14)");
  g.fillStyle = "#a3b8ff";
  g.font = `800 280px ${CARATTERE}`;
  g.fillText("CIE", 110, a / 2 + 60);
  g.fillStyle = "rgba(244, 241, 234, 0.85)";
  g.font = `600 58px ${MONO}`;
  g.fillText("DOCUMENTO FISICO · CHIP E PIN", 110, a / 2 + 200);
  return tela;
}

// ---------- Polvere luminosa ----------

function creaPolvere() {
  const posizioni = [];
  for (let i = 0; i < 160; i++) {
    posizioni.push((Math.random() - 0.5) * 9, (Math.random() - 0.5) * 6, (Math.random() - 0.5) * 4 - 1);
  }
  const geometria = new BufferGeometry();
  geometria.setAttribute("position", new Float32BufferAttribute(posizioni, 3));
  return new Points(geometria, new PointsMaterial({
    color: 0xa3b8ff,
    size: 0.035,
    transparent: true,
    opacity: 0.55,
    depthWrite: false,
  }));
}
