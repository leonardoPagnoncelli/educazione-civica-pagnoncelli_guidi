// Scena 3D della sezione "Una chiave, quattro porte".
//
// Le porte sono bottoni veri della pagina (porte.js), così si usano anche con la tastiera e dal telefono.
// Qui c'è solo la chiave: quando si clicca una porta vola sotto quella porta, punta in alto e gira.
// Finché nessuno sceglie, passa piano da una porta all'altra.

import {
  BoxGeometry,
  CylinderGeometry,
  Group,
  Mesh,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  TorusGeometry,
} from "three";
import { avviaPiccolaScena } from "./piccola-scena.js";

const POSIZIONI = [-0.375, -0.125, 0.125, 0.375]; // centro delle quattro porte nella fila, da -0.5 a 0.5
const SECONDI_PER_PORTA = 2.6;
const DURATA_GIRO = 0.65; // come l'attesa in porte.js prima che la porta si apra

export function avvia(tela, opzioni) {
  return avviaPiccolaScena(tela, costruisci, opzioni);
}

function costruisci(scena, movimento) {
  // "mira" sposta la chiave e la inclina; dentro, la chiave gira sul suo asse come in una serratura.
  const mira = new Group();
  const chiave = creaChiave();
  chiave.scale.setScalar(0.62);
  mira.add(chiave);
  mira.position.y = -0.78;
  scena.add(mira);

  // porte.js manda l'evento "porta" con la posizione della porta cliccata.
  let scelta;
  let inizioGiro = -10;
  let adesso = 0;
  window.addEventListener("porta", (e) => {
    scelta = e.detail.scelta ? e.detail.x : null;
    if (e.detail.scelta) inizioGiro = adesso;
  });

  let x;

  function aggiorna(t, puntatore, vista) {
    if (scelta === undefined) {
      const porta = document.querySelector(".porta[aria-expanded='true']");
      const f = porta?.closest(".porte")?.getBoundingClientRect();
      scelta = null;
      if (f?.width) {
        const p = porta.getBoundingClientRect();
        scelta = (p.left + p.width / 2 - f.left) / f.width - 0.5;
      }
    }
    if (!movimento) {
      mira.position.x = (scelta ?? 0) * vista.larghezza;
      mira.rotation.z = Math.PI / 2;
      return;
    }
    adesso = t;
    const turno = POSIZIONI[Math.floor(t / SECONDI_PER_PORTA) % POSIZIONI.length];
    const obiettivo = (scelta === null ? turno : scelta) * vista.larghezza;
    if (x === undefined) x = (scelta ?? 0) * vista.larghezza;
    // Ogni fotogramma fa una piccola parte della strada: più svelta se la porta l'hai scelta tu.
    const passo = scelta === null ? 0.04 : 0.14;
    const distanza = obiettivo - x;
    x += distanza * passo;
    mira.position.x = x;
    // Punta in alto, verso la porta, e si piega nella direzione in cui vola.
    mira.rotation.z = Math.PI / 2 - distanza * 0.16;
    mira.position.y = -0.78 + Math.sin(t * 1.4) * 0.05;

    // Il giro nella serratura: mezzo giro in avanti, poi resta un dondolio leggero.
    const giro = Math.min((t - inizioGiro) / DURATA_GIRO, 1);
    const spinta = 1 - (1 - giro) ** 3;
    chiave.rotation.x = (giro < 1 ? spinta * Math.PI * 2 : 0) + Math.sin(t * 1.1) * 0.45 + puntatore.x * 0.3;
  }

  // Spazio da inquadrare: conta l'altezza, perché il canvas è molto largo.
  return { larghezza: 2, altezza: 2.3, aggiorna, evento: "porta" };
}

// ---------- La chiave ----------

function creaChiave() {
  // Metallo giallo lucido con uno strato trasparente sopra (clearcoat).
  const oro = new MeshPhysicalMaterial({ color: 0xffc928, metalness: 0.35, roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.15 });
  const azzurro = new MeshStandardMaterial({ color: 0x4f74ff, roughness: 0.4 });

  const chiave = new Group();

  // Testa: un anello, con dentro un disco azzurro.
  const testa = new Mesh(new TorusGeometry(0.52, 0.15, 20, 48), oro);
  testa.position.x = -1.3;
  const disco = new Mesh(new CylinderGeometry(0.3, 0.3, 0.08, 40), azzurro);
  disco.rotation.x = Math.PI / 2;
  disco.position.x = -1.3;

  // Collare tra la testa e il gambo.
  const collare = new Mesh(new TorusGeometry(0.15, 0.06, 12, 32), oro);
  collare.rotation.y = Math.PI / 2;
  collare.position.x = -0.68;

  // Gambo: un cilindro sdraiato lungo l'asse x.
  const gambo = new Mesh(new CylinderGeometry(0.11, 0.11, 2.2, 24), oro);
  gambo.rotation.z = Math.PI / 2;
  gambo.position.x = 0.35;

  chiave.add(testa, disco, collare, gambo);

  // Denti: tre blocchetti di altezza diversa sotto la punta del gambo.
  [[0.95, 0.3], [1.2, 0.48], [1.42, 0.36]].forEach(([x, alto]) => {
    const dente = new Mesh(new BoxGeometry(0.17, alto, 0.12), oro);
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
