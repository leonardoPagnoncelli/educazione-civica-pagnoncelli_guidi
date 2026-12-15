// Lo sfondo animato di tutta la pagina: un "guilloché", la trama di linee intrecciate
// che si stampa su carte d'identità e banconote per renderle difficili da copiare.
// (Scritto da ChatGPT su nostra richiesta, controllato e collegato da Claude.)
//
// Come funziona: tre nastri di linee e una rosetta, ridisegnati circa 40 volte al secondo
// con il canvas 2D. Scorrendo la pagina cambiano forma e colore; il mouse apre le linee vicine;
// l'evento "impulso" (una porta che si apre, una risposta giusta) fa partire un'onda.
// Quando la scheda del browser è nascosta si ferma, per non consumare batteria.

export function avviaSfondo(tela, { movimento = true } = {}) {
  const contesto = tela.getContext("2d");
  if (!contesto) return;

  const giro = 2 * Math.PI;
  const passo = 16;
  const raggioPuntatore = 220;
  const durataImpulso = 1200;
  const tavolozze = [
    [0x4f74ff, 0x3fd0c9],
    [0x3fd0c9, 0x37c98b],
    [0xffb02e, 0xff6b5e],
    [0xffd43b, 0x4f74ff],
  ];
  const nastri = [
    { angolo: -0.44, quota: -0.23, fase: 0.2, alfa: 0.26, spessore: 1.05 },
    { angolo: 0.30, quota: 0.01, fase: 2.3, alfa: 0.22, spessore: 1 },
    { angolo: -0.56, quota: 0.23, fase: 4.1, alfa: 0.25, spessore: 1.15 },
  ];
  const impulsi = [];

  let larghezza = 0;
  let altezza = 0;
  let filiPerFamiglia = 10;
  let raggioRosetta = 0;
  let puntiRosetta;
  let scorrimento = 0;
  let scorrimentoFase = 0;
  let ultimoColore = -1;
  let daMisurare = true;
  let daLeggereScorrimento = true;
  let richiesta = null;
  let ultimoFotogramma = -Infinity;
  let tempo = 0;
  let puntatoreDentro = false;
  let miraX = 0;
  let miraY = 0;
  let puntatoreX = 0;
  let puntatoreY = 0;
  let forzaPuntatore = 0;

  function misura() {
    larghezza = tela.clientWidth;
    altezza = tela.clientHeight;
    filiPerFamiglia = larghezza < 700 ? 5 : 10;
    const rapporto = Math.min(window.devicePixelRatio || 1, 1.5);
    tela.width = Math.round(larghezza * rapporto);
    tela.height = Math.round(altezza * rapporto);
    if (!larghezza || !altezza) return;
    contesto.setTransform(tela.width / larghezza, 0, 0, tela.height / altezza, 0, 0);

    const latoCorto = Math.min(larghezza, altezza);
    for (const nastro of nastri) {
      nastro.coseno = Math.cos(nastro.angolo);
      nastro.seno = Math.sin(nastro.angolo);
      nastro.centroY = altezza * (0.5 + nastro.quota);
      nastro.ampiezza = latoCorto * (0.101 + nastro.alfa * 0.1);
      const proiezione = (larghezza * Math.abs(nastro.coseno)
        + altezza * Math.abs(nastro.seno)) / 2;
      nastro.raggio = proiezione + nastro.ampiezza + 32;
      const intervalli = Math.ceil(2 * nastro.raggio / passo);
      nastro.punti = new Float32Array((intervalli + 1) * 5);
    }

    // La rosetta si calcola al resize. Durante il disegno basta ruotarla.
    raggioRosetta = latoCorto * 0.405;
    const intervalli = Math.ceil(giro * raggioRosetta * (0.72 * 3 + 0.28 * 11) / passo);
    puntiRosetta = new Float32Array((intervalli + 1) * 2);
    for (let i = 0; i <= intervalli; i++) {
      const angolo = giro * i / intervalli;
      puntiRosetta[i * 2] = raggioRosetta * (0.72 * Math.cos(3 * angolo) + 0.28 * Math.cos(11 * angolo));
      puntiRosetta[i * 2 + 1] = raggioRosetta * (0.72 * Math.sin(3 * angolo) - 0.28 * Math.sin(11 * angolo));
    }
  }

  function leggiScorrimento() {
    const pagina = document.scrollingElement || document.documentElement;
    const corsa = pagina.scrollHeight - pagina.clientHeight;
    scorrimento = corsa > 0 ? Math.max(0, Math.min(1, pagina.scrollTop / corsa)) : 0;
  }

  function miscelaColore(inizio, fine, peso) {
    const rosso = Math.round((inizio >> 16) * (1 - peso) + (fine >> 16) * peso);
    const verde = Math.round((inizio >> 8 & 255) * (1 - peso) + (fine >> 8 & 255) * peso);
    const blu = Math.round((inizio & 255) * (1 - peso) + (fine & 255) * peso);
    return `rgb(${rosso},${verde},${blu})`;
  }

  function spostaPunto(x, y, primo) {
    let spintaX = 0;
    let spintaY = 0;

    if (forzaPuntatore > 0) {
      const dx = x - puntatoreX;
      const dy = y - puntatoreY;
      const vicinanza = 1 - (dx * dx + dy * dy) / (raggioPuntatore * raggioPuntatore);
      if (vicinanza > 0) {
        const forza = forzaPuntatore * vicinanza * vicinanza * 0.19;
        spintaX = dx * forza;
        spintaY = dy * forza;
      }
    }

    // Si muove solo una fascia attorno al fronte circolare dell'impulso.
    for (let i = 0; i < impulsi.length; i++) {
      const onda = impulsi[i];
      const dx = x - onda.x;
      const dy = y - onda.y;
      const distanzaQuadra = dx * dx + dy * dy;
      if (distanzaQuadra < onda.interno || distanzaQuadra > onda.esterno) continue;
      const distanza = Math.sqrt(distanzaQuadra);
      const scarto = (distanza - onda.raggio) / onda.fascia;
      const bordo = 1 - scarto * scarto;
      const forza = onda.forza * bordo * bordo * (1 - 4 * scarto * scarto) / Math.max(16, distanza);
      spintaX += dx * forza;
      spintaY += dy * forza;
    }

    if (primo) contesto.moveTo(x + spintaX, y + spintaY);
    else contesto.lineTo(x + spintaX, y + spintaY);
  }

  function disegnaNastro(nastro, fase, coloreA, coloreB, reazione) {
    const centroX = larghezza / 2;
    const { centroY, coseno, seno, ampiezza, punti, raggio } = nastro;
    const trattoX = raggio * coseno;
    const trattoY = raggio * seno;
    const sfumatura = contesto.createLinearGradient(
      centroX - trattoX, centroY - trattoY, centroX + trattoX, centroY + trattoY,
    );
    sfumatura.addColorStop(0, coloreA);
    sfumatura.addColorStop(1, coloreB);

    // I due gruppi di fili si scambiano lato dove il coseno passa per zero.
    // Qui calcoliamo le onde una sola volta e le riusiamo per tutti i fili.
    const intervalli = punti.length / 5 - 1;
    for (let i = 0; i <= intervalli; i++) {
      const t = i / intervalli;
      const lungo = (2 * t - 1) * raggio;
      const nodo = t * giro * 1.8 + nastro.fase + fase * 0.67;
      const cosenoNodo = Math.cos(nodo);
      const asse = ampiezza * (0.51 * Math.sin(t * giro * 1.14 + nastro.fase - fase * 0.52)
        + 0.16 * Math.sin(t * giro * 2.7 + fase * 0.41));
      const indice = i * 5;
      punti[indice] = centroX + lungo * coseno - asse * seno;
      punti[indice + 1] = centroY + lungo * seno + asse * coseno;
      punti[indice + 2] = ampiezza * 0.46 * cosenoNodo;
      punti[indice + 3] = ampiezza * (0.23 + 0.29 * cosenoNodo * cosenoNodo);
      punti[indice + 4] = ampiezza * 0.13 * Math.sin(2 * nodo);
    }

    contesto.beginPath();
    for (let verso = -1; verso <= 1; verso += 2) {
      for (let filo = 0; filo < filiPerFamiglia; filo++) {
        const posizione = 2 * (filo + (verso + 1) / 4) / (filiPerFamiglia - 0.5) - 1;
        const curva = verso * (posizione * posizione - 0.5);
        for (let i = 0; i < punti.length; i += 5) {
          const lato = verso * punti[i + 2] + posizione * punti[i + 3] + curva * punti[i + 4];
          const x = punti[i] - lato * seno;
          const y = punti[i + 1] + lato * coseno;
          if (reazione) spostaPunto(x, y, i === 0);
          else if (i === 0) contesto.moveTo(x, y);
          else contesto.lineTo(x, y);
        }
      }
    }
    contesto.globalAlpha = nastro.alfa;
    contesto.lineWidth = nastro.spessore;
    contesto.strokeStyle = sfumatura;
    contesto.stroke();
  }

  function disegnaRosetta(fase, colore, reazione) {
    const centroX = larghezza * 0.78;
    const centroY = altezza * 0.55;
    const angolo = 0.16 + fase * 0.074;
    const coseno = Math.cos(angolo);
    const seno = Math.sin(angolo);
    contesto.beginPath();
    for (let i = 0; i < puntiRosetta.length; i += 2) {
      const baseX = puntiRosetta[i];
      const baseY = puntiRosetta[i + 1];
      const x = centroX + baseX * coseno - baseY * seno;
      const y = centroY + (baseX * seno + baseY * coseno) * 0.84;
      if (reazione) spostaPunto(x, y, i === 0);
      else if (i === 0) contesto.moveTo(x, y);
      else contesto.lineTo(x, y);
    }
    contesto.closePath();
    contesto.globalAlpha = 0.25;
    contesto.lineWidth = 1.1;
    contesto.strokeStyle = colore;
    contesto.stroke();
  }

  function disegna() {
    const tratto = scorrimento * 3;
    const indice = Math.min(2, Math.floor(tratto));
    const peso = tratto - indice;
    const inizio = tavolozze[indice];
    const fine = tavolozze[indice + 1];
    const coloreA = miscelaColore(inizio[0], fine[0], peso);
    const coloreB = miscelaColore(inizio[1], fine[1], peso);
    const fase = tempo * 0.00024 + scorrimentoFase * 3.6;
    const reazione = forzaPuntatore > 0 || impulsi.length > 0;

    contesto.clearRect(0, 0, larghezza, altezza);
    for (const nastro of nastri) disegnaNastro(nastro, fase, coloreA, coloreB, reazione);
    disegnaRosetta(fase, coloreB, reazione);
    ultimoColore = scorrimento;
  }

  function aggiornaMovimento(ora, trascorso) {
    tempo += trascorso;
    const morbidezza = 1 - Math.exp(-trascorso / 105);
    scorrimentoFase += (scorrimento - scorrimentoFase) * morbidezza;
    puntatoreX += (miraX - puntatoreX) * morbidezza;
    puntatoreY += (miraY - puntatoreY) * morbidezza;
    forzaPuntatore += (Number(puntatoreDentro) - forzaPuntatore) * morbidezza;
    if (forzaPuntatore < 0.001) forzaPuntatore = 0;

    for (let i = impulsi.length - 1; i >= 0; i--) {
      const onda = impulsi[i];
      const vita = Math.max(0, ora - onda.inizio) / durataImpulso;
      if (vita >= 1) {
        impulsi[i] = impulsi[impulsi.length - 1];
        impulsi.pop();
        continue;
      }
      onda.raggio = vita * onda.portata;
      onda.forza = 14 * (1 - vita) * (1 - vita);
      onda.interno = Math.max(0, onda.raggio - onda.fascia) ** 2;
      onda.esterno = (onda.raggio + onda.fascia) ** 2;
    }
  }

  function prenotaFotogramma() {
    if (richiesta === null && !document.hidden) richiesta = requestAnimationFrame(fotogramma);
  }

  function fotogramma(ora) {
    richiesta = null;
    if (document.hidden) return;
    if (movimento) {
      prenotaFotogramma();
      if (ora - ultimoFotogramma < 25) return;
    }

    const ridimensionato = daMisurare;
    if (ridimensionato) {
      misura();
      daMisurare = false;
    }
    if (daLeggereScorrimento) {
      leggiScorrimento();
      daLeggereScorrimento = false;
    }
    if (!larghezza || !altezza) return;

    if (movimento) {
      const primo = !Number.isFinite(ultimoFotogramma);
      if (ultimoColore < 0) scorrimentoFase = scorrimento;
      aggiornaMovimento(ora, primo ? 16 : Math.min(ora - ultimoFotogramma, 80));
      ultimoFotogramma = ora;
    }
    if (movimento || ridimensionato || scorrimento !== ultimoColore) disegna();
  }

  window.addEventListener("resize", () => {
    daMisurare = true;
    daLeggereScorrimento = true;
    prenotaFotogramma();
  }, { passive: true });
  window.addEventListener("scroll", () => {
    daLeggereScorrimento = true;
    prenotaFotogramma();
  }, { passive: true });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      if (richiesta !== null) cancelAnimationFrame(richiesta);
      richiesta = null;
      ultimoFotogramma = -Infinity;
      puntatoreDentro = false;
    } else {
      daLeggereScorrimento = true;
      prenotaFotogramma();
    }
  });

  if (movimento) {
    window.addEventListener("pointermove", (evento) => {
      miraX = evento.clientX;
      miraY = evento.clientY;
      if (!puntatoreDentro && forzaPuntatore === 0) {
        puntatoreX = miraX;
        puntatoreY = miraY;
      }
      puntatoreDentro = true;
    }, { passive: true });
    window.addEventListener("pointerout", (evento) => {
      if (!evento.relatedTarget) puntatoreDentro = false;
    }, { passive: true });
    window.addEventListener("pointercancel", () => { puntatoreDentro = false; }, { passive: true });
    window.addEventListener("blur", () => { puntatoreDentro = false; });
    window.addEventListener("impulso", (evento) => {
      const { x, y } = evento.detail || {};
      if (document.hidden || !Number.isFinite(x) || !Number.isFinite(y)) return;
      const fascia = 76;
      const dx = Math.max(Math.abs(x), Math.abs(larghezza - x));
      const dy = Math.max(Math.abs(y), Math.abs(altezza - y));
      impulsi.push({ x, y, inizio: performance.now(), fascia, portata: Math.hypot(dx, dy) + fascia });
    });
  }

  prenotaFotogramma();
}
