// Scena 3D della sezione "Pro e contro": una bilancia con un piatto verde (pro) e uno ambra (contro).
//
// A riposo la bilancia è in equilibrio: il sito mostra pro e contro con lo stesso peso.
// Si inclina solo verso il lato dove passa il mouse: a sinistra i pro, a destra i contro, come nella pagina.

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
import { avviaPiccolaScena, CARATTERE, texture } from "./piccola-scena.js";

const BRACCIO = 1.7; // distanza di ogni piatto dal centro
const DISCESA = 1.0; // quanto pendono i piatti sotto il giogo
const INCLINAZIONE_MASSIMA = 0.16; // circa 9 gradi

export function avvia(tela, opzioni) {
  return avviaPiccolaScena(tela, costruisci, opzioni);
}

function costruisci(scena) {
  const scuro = new MeshPhysicalMaterial({ color: 0x182139, metalness: 0.4, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.2 });

  const bilancia = new Group();
  bilancia.position.y = 0.02; // un po' più in alto, così la base non tocca il bordo del canvas
  scena.add(bilancia);

  // Base e colonna.
  const base = new Mesh(new CylinderGeometry(0.85, 1.05, 0.16, 48), scuro);
  base.position.y = -1.15;
  const colonna = new Mesh(new CylinderGeometry(0.06, 0.09, 2.05, 24), scuro);
  colonna.position.y = -0.1;
  const pomello = new Mesh(new SphereGeometry(0.13, 24, 16), new MeshStandardMaterial({ color: 0xffd43b, roughness: 0.35 }));
  pomello.position.y = 1.0;
  bilancia.add(base, colonna, pomello);

  // Giogo: la sbarra che oscilla, con il perno in cima alla colonna.
  const giogo = new Group();
  giogo.position.y = 0.88;
  giogo.add(new Mesh(new CylinderGeometry(0.045, 0.045, BRACCIO * 2 + 0.2, 16).rotateZ(Math.PI / 2), scuro));
  bilancia.add(giogo);

  // I due piatti, appesi alle estremità del giogo.
  const pro = creaPiatto("PRO", 0x08703f, "#08703f");
  pro.position.x = -BRACCIO;
  const contro = creaPiatto("CONTRO", 0xa3470a, "#a3470a");
  contro.position.x = BRACCIO;
  giogo.add(pro, contro);

  let inclinazione = 0;

  function aggiorna(t, puntatore) {
    // Mouse a sinistra: scende il piatto dei pro. Mouse a destra: scende quello dei contro.
    // Al centro (o senza mouse) la bilancia resta in equilibrio e oscilla appena.
    const verso = -puntatore.x * INCLINAZIONE_MASSIMA;
    inclinazione += (verso - inclinazione) * 0.05;
    giogo.rotation.z = inclinazione + Math.sin(t * 1.1) * 0.02;
    // I piatti ruotano al contrario del giogo, così restano dritti come se fossero appesi.
    pro.rotation.z = -giogo.rotation.z;
    contro.rotation.z = -giogo.rotation.z;
    // Tutta la bilancia gira piano, per far vedere che è in 3D. Poco: per la prospettiva
    // il piatto più vicino sembra più basso, e la bilancia non deve sembrare pendere da sola.
    bilancia.rotation.y = Math.sin(t * 0.35) * 0.18;
  }

  return { larghezza: BRACCIO * 2 + 1.6, altezza: 2.85, aggiorna };
}

// Un piatto: tre fili che scendono dal giogo, il piatto colorato e un'etichetta con la scritta.
function creaPiatto(scritta, colore, coloreTesto) {
  const piatto = new Group();
  const filo = new MeshStandardMaterial({ color: 0x4b5468, roughness: 0.6 });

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
    g.roundRect(0, 0, l, a, 60);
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
