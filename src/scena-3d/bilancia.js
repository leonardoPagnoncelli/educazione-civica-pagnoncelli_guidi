// Scena 3D della sezione "Pro e contro": una bilancia con un piatto verde (pro) e uno ambra (contro).
//
// A riposo la bilancia è in equilibrio: il sito mostra pro e contro con lo stesso peso.
// Si inclina solo quando chi legge mette un argomento su un piatto con il bottone "Per me pesa".

import {
  CylinderGeometry,
  Group,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  PlaneGeometry,
  SphereGeometry,
  Vector3,
} from "three";
import { avviaPiccolaScena, CARATTERE, rettangoloArrotondato2D, texture } from "./piccola-scena.js";

const BRACCIO = 1.7; // distanza di ogni piatto dal centro
const DISCESA = 1.0; // quanto pendono i piatti sotto il giogo
const INCLINAZIONE_PER_SCELTA = 0.08; // circa 4,5 gradi per ogni argomento in più su un piatto

export function avvia(tela, opzioni) {
  return avviaPiccolaScena(tela, costruisci, opzioni);
}

function costruisci(scena, movimento) {
  // Ottone lucido: si stacca bene dallo sfondo scuro della pagina.
  const ottone = new MeshPhysicalMaterial({ color: 0xd8a92c, metalness: 0.45, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.2 });

  const bilancia = new Group();
  bilancia.position.y = 0.02; // un po' più in alto, così la base non tocca il bordo del canvas
  scena.add(bilancia);

  // Base e colonna.
  const base = new Mesh(new CylinderGeometry(0.85, 1.05, 0.16, 48), ottone);
  base.position.y = -1.15;
  const colonna = new Mesh(new CylinderGeometry(0.06, 0.09, 2.05, 24), ottone);
  colonna.position.y = -0.1;
  const pomello = new Mesh(new SphereGeometry(0.13, 24, 16), new MeshStandardMaterial({ color: 0xffd43b, roughness: 0.35 }));
  pomello.position.y = 1.0;
  bilancia.add(base, colonna, pomello);

  // Giogo: la sbarra che oscilla, con il perno in cima alla colonna.
  const giogo = new Group();
  giogo.position.y = 0.88;
  giogo.add(new Mesh(new CylinderGeometry(0.045, 0.045, BRACCIO * 2 + 0.2, 16).rotateZ(Math.PI / 2), ottone));
  bilancia.add(giogo);

  // I due piatti, appesi alle estremità del giogo.
  const pro = creaPiatto("PRO", 0x1f9d63, "#08703f");
  pro.position.x = -BRACCIO;
  const contro = creaPiatto("CONTRO", 0xe07b1f, "#a3470a");
  contro.position.x = BRACCIO;
  giogo.add(pro, contro);

  // bilance.js manda l'evento "pesi" ogni volta che cambia una scelta.
  const sceltiPro = Number(document.querySelector(".conto-pro")?.textContent) || 0;
  const sceltiContro = Number(document.querySelector(".conto-contro")?.textContent) || 0;
  let verso = (sceltiPro - sceltiContro) * INCLINAZIONE_PER_SCELTA;
  window.addEventListener("pesi", (e) => {
    verso = (e.detail.pro - e.detail.contro) * INCLINAZIONE_PER_SCELTA;
  });

  let inclinazione;

  function aggiorna(t) {
    // Più argomenti a favore: scende il piatto dei pro. Più dubbi: scende quello dei contro.
    if (!movimento || inclinazione === undefined) inclinazione = verso;
    else inclinazione += (verso - inclinazione) * 0.05;
    giogo.rotation.z = inclinazione + (movimento ? Math.sin(t * 1.1) * 0.02 : 0);
    // I piatti ruotano al contrario del giogo, così restano dritti come se fossero appesi.
    pro.rotation.z = -giogo.rotation.z;
    contro.rotation.z = -giogo.rotation.z;
    // Tutta la bilancia gira piano, per far vedere che è in 3D. Poco: per la prospettiva
    // il piatto più vicino sembra più basso, e la bilancia non deve sembrare pendere da sola.
    bilancia.rotation.y = movimento ? Math.sin(t * 0.35) * 0.18 : 0;
  }

  return { larghezza: BRACCIO * 2 + 1.6, altezza: 3.1, aggiorna, evento: "pesi" };
}

// Un piatto: tre fili che scendono dal giogo, il piatto colorato e un'etichetta con la scritta.
function creaPiatto(scritta, colore, coloreTesto) {
  const piatto = new Group();
  const filo = new MeshStandardMaterial({ color: 0xaeb6ca, roughness: 0.6 });

  // Tre fili dal punto di aggancio (0, 0, 0) al bordo del piatto.
  const alto = new Vector3(0, 0, 0);
  for (let i = 0; i < 3; i++) {
    const angolo = (i * Math.PI * 2) / 3 + Math.PI / 2;
    const basso = new Vector3(Math.cos(angolo) * 0.5, -DISCESA, Math.sin(angolo) * 0.5);
    const lunghezza = alto.distanceTo(basso);
    const f = new Mesh(new CylinderGeometry(0.012, 0.012, lunghezza, 6), filo);
    // Il cilindro nasce verticale: lo mettiamo a metà strada e lo orientiamo verso il bordo.
    f.position.copy(basso).multiplyScalar(0.5);
    f.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), basso.clone().normalize().negate());
    piatto.add(f);
  }

  const disco = new Mesh(
    new CylinderGeometry(0.6, 0.45, 0.1, 48),
    new MeshPhysicalMaterial({ color: colore, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.2 }),
  );
  disco.position.y = -DISCESA - 0.05;

  // Etichetta sotto il piatto, rivolta verso di noi.
  const disegno = texture(360, 120, (g, l, a) => {
    g.fillStyle = coloreTesto;
    g.beginPath();
    rettangoloArrotondato2D(g, 0, 0, l, a, 60);
    g.fill();
    g.fillStyle = "#ffffff";
    g.font = `800 64px ${CARATTERE}`;
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillText(scritta, l / 2, a / 2 + 3);
  });
  const etichetta = new Mesh(
    new PlaneGeometry(0.9, 0.3),
    new MeshBasicMaterial({ map: disegno, transparent: true, alphaTest: 0.5 }),
  );
  etichetta.position.set(0, -DISCESA - 0.36, 0.3);

  piatto.add(disco, etichetta);
  return piatto;
}
