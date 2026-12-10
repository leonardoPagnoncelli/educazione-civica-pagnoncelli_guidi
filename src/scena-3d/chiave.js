// Scena 3D della sezione "Cosa sono": una sola chiave apre molte porte.
//
// In alto, quattro tessere: le "porte" che la frase della sezione nomina (sanità, INPS, scuola, siti aderenti).
// Sotto, una chiave blu punta a turno verso ognuna e la porta indicata si illumina di giallo.

import {
  BoxGeometry,
  CylinderGeometry,
  ExtrudeGeometry,
  Group,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  PlaneGeometry,
  ShapeGeometry,
  TorusGeometry,
} from "three";
import { avviaPiccolaScena, CARATTERE, rettangoloArrotondato, texture } from "./piccola-scena.js";

const PORTE = ["Sanità", "INPS", "Scuola", "Siti aderenti"];
const PORTE_X = [-2.55, -0.85, 0.85, 2.55]; // posizione orizzontale di ogni tessera
const PORTE_Y = 0.62; // le tessere stanno in alto
const CHIAVE_Y = -0.95; // la testa della chiave sta in basso, al centro
const SECONDI_PER_PORTA = 2.2;

export function avvia(tela, opzioni) {
  return avviaPiccolaScena(tela, costruisci, opzioni);
}

function costruisci(scena) {
  // Tutto sta in un gruppo, che si inclina un poco seguendo il mouse.
  const insieme = new Group();
  scena.add(insieme);

  const tessere = PORTE.map((nome, i) => {
    const tessera = creaTessera(nome);
    tessera.position.set(PORTE_X[i], PORTE_Y, 0);
    insieme.add(tessera);
    return tessera;
  });

  // "mira" ruota nel piano dello schermo, con il perno sulla testa della chiave, e la fa puntare
  // verso una porta; dentro, la chiave gira anche sul suo asse, come quando la giri nella serratura.
  const mira = new Group();
  mira.position.y = CHIAVE_Y;
  const chiave = creaChiave();
  chiave.scale.setScalar(0.55);
  mira.add(chiave);
  insieme.add(mira);

  let angolo = Math.PI / 2;
  let versoY = 0;
  let versoX = 0;

  function aggiorna(t, puntatore) {
    // Ogni 2,2 secondi la chiave passa alla porta successiva.
    const scelta = Math.floor(t / SECONDI_PER_PORTA) % PORTE.length;
    const obiettivo = Math.atan2(PORTE_Y - CHIAVE_Y, PORTE_X[scelta]);
    // Ogni fotogramma la chiave fa il 6% della strada: movimento morbido.
    angolo += (obiettivo - angolo) * 0.06;
    mira.rotation.z = angolo;
    chiave.rotation.x = Math.sin(t * 1.3) * 0.9;

    // La porta indicata si accende (cornice gialla) e viene un po' in avanti.
    tessere.forEach((tessera, i) => {
      const accesa = i === scelta ? 1 : 0;
      tessera.userData.luce += (accesa - tessera.userData.luce) * 0.08;
      tessera.userData.cornice.material.opacity = tessera.userData.luce;
      tessera.position.z = tessera.userData.luce * 0.35;
      tessera.position.y = PORTE_Y + Math.sin(t * 0.9 + i) * 0.04;
    });

    // Il mouse inclina appena tutta la scena, per far vedere che è in 3D.
    versoY += (puntatore.x * 0.35 - versoY) * 0.06;
    versoX += (puntatore.y * 0.2 - versoX) * 0.06;
    insieme.rotation.set(versoX, versoY, 0);
  }

  // Spazio da inquadrare: le quattro tessere in larghezza, tessere e chiave in altezza, con margine.
  return { larghezza: PORTE_X[3] * 2 + 1.6, altezza: 2.75, aggiorna };
}

// ---------- La chiave ----------

function creaChiave() {
  // Plastica blu lucida con uno strato trasparente sopra (clearcoat), come un portachiavi.
  const blu = new MeshPhysicalMaterial({ color: 0x2448e0, metalness: 0.3, roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.15 });
  const giallo = new MeshStandardMaterial({ color: 0xffd43b, roughness: 0.4 });

  const chiave = new Group();

  // Testa: un anello, con dentro un disco giallo.
  const testa = new Mesh(new TorusGeometry(0.52, 0.15, 20, 48), blu);
  testa.position.x = -1.3;
  const disco = new Mesh(new CylinderGeometry(0.3, 0.3, 0.08, 40), giallo);
  disco.rotation.x = Math.PI / 2;
  disco.position.x = -1.3;

  // Collare tra la testa e il gambo.
  const collare = new Mesh(new TorusGeometry(0.15, 0.06, 12, 32), blu);
  collare.rotation.y = Math.PI / 2;
  collare.position.x = -0.68;

  // Gambo: un cilindro sdraiato lungo l'asse x.
  const gambo = new Mesh(new CylinderGeometry(0.11, 0.11, 2.2, 24), blu);
  gambo.rotation.z = Math.PI / 2;
  gambo.position.x = 0.35;

  chiave.add(testa, disco, collare, gambo);

  // Denti: tre blocchetti di altezza diversa sotto la punta del gambo.
  [[0.95, 0.3], [1.2, 0.48], [1.42, 0.36]].forEach(([x, alto]) => {
    const dente = new Mesh(new BoxGeometry(0.17, alto, 0.12), blu);
    dente.position.set(x, -0.08 - alto / 2, 0);
    chiave.add(dente);
  });

  // Il centro della testa è a x = -1,3: spostiamo la chiave di 1,3 dentro un gruppo,
  // così la testa sta nel punto (0, 0, 0) e la chiave ruota intorno alla testa.
  chiave.position.x = 1.3;
  const centrata = new Group();
  centrata.add(chiave);
  return centrata;
}

// ---------- Le tessere ("porte") ----------

const TESSERA_L = 1.25;
const TESSERA_A = 0.72;

function creaTessera(nome) {
  const tessera = new Group();

  // Spessore della tessera: una forma arrotondata allungata in profondità.
  const corpo = new Mesh(
    new ExtrudeGeometry(rettangoloArrotondato(TESSERA_L, TESSERA_A, 0.12), { depth: 0.05, bevelEnabled: false }),
    new MeshStandardMaterial({ color: 0x0e1424, roughness: 0.5 }),
  );
  corpo.position.z = -0.05;

  // Faccia davanti: il disegno con la serratura e il nome del servizio.
  const disegno = texture(520, 296, (g, l, a) => {
    g.fillStyle = "#182139";
    g.beginPath();
    g.roundRect(0, 0, l, a, 48);
    g.fill();
    // Serratura gialla.
    g.fillStyle = "#ffd43b";
    g.beginPath();
    g.arc(l / 2, 92, 30, 0, Math.PI * 2);
    g.fill();
    g.beginPath();
    g.moveTo(l / 2 - 16, 100);
    g.lineTo(l / 2 + 16, 100);
    g.lineTo(l / 2 + 24, 160);
    g.lineTo(l / 2 - 24, 160);
    g.closePath();
    g.fill();
    // Nome del servizio.
    g.fillStyle = "#f4f1ea";
    g.font = `700 58px ${CARATTERE}`;
    g.textAlign = "center";
    g.fillText(nome, l / 2, 240);
  });
  const faccia = new Mesh(
    new PlaneGeometry(TESSERA_L, TESSERA_A),
    new MeshBasicMaterial({ map: disegno, transparent: true, alphaTest: 0.5 }),
  );
  faccia.position.z = 0.002;

  // Cornice gialla dietro la tessera: invisibile, si accende quando la chiave punta qui.
  const cornice = new Mesh(
    new ShapeGeometry(rettangoloArrotondato(TESSERA_L + 0.14, TESSERA_A + 0.14, 0.18)),
    new MeshBasicMaterial({ color: 0xffd43b, transparent: true, opacity: 0 }),
  );
  cornice.position.z = -0.06;

  tessera.add(cornice, corpo, faccia);
  tessera.userData = { luce: 0, cornice };
  return tessera;
}
