// Il quiz finale. Ogni risposta giusta completa un pezzo della tessera di fianco:
// chip, foto, nome, firma, ologramma e timbro. Alla fine la tessera gira e dice che tipo sei.
// Non salviamo e non mandiamo niente: ricaricando la pagina si ricomincia da capo.

import { DOMANDE, PROFILI } from "./domande.js";

const PEZZI = [".p-chip", ".p-foto", ".p-nome", ".p-firma", ".p-ologramma", ".p-timbro"];

// Crea un elemento con classe e testo. Usiamo textContent, quindi il testo non diventa mai codice HTML.
function crea(tipo, classe, testo) {
  const e = document.createElement(tipo);
  if (classe) e.className = classe;
  if (testo) e.textContent = testo;
  return e;
}

export function avviaQuiz({ movimento }) {
  const quiz = document.querySelector(".quiz");
  const tessera = document.querySelector(".tessera");
  const punti = document.querySelector(".punti");
  const pezzi = PEZZI.map((p) => tessera.querySelector(p));

  let numero = 0;
  let giuste = 0;

  const tacche = crea("div", "tacche");
  tacche.setAttribute("aria-hidden", "true");
  DOMANDE.forEach(() => tacche.append(crea("span")));
  const campo = crea("div", "campo");
  quiz.replaceChildren(tacche, campo);

  function aggiornaPunti() {
    punti.textContent = `${giuste} pezzi su ${DOMANDE.length}`;
  }

  // portaFuoco: dopo un clic la tastiera e il lettore di schermo passano alla nuova domanda.
  function mostraDomanda(portaFuoco) {
    const d = DOMANDE[numero];
    const blocco = crea("div", "domanda");
    tacche.children[numero].className = "ora";

    const titolo = crea("h3", "", d.domanda);
    titolo.tabIndex = -1;
    const conta = crea("p", "fonte", `Domanda ${numero + 1} di ${DOMANDE.length}`);
    blocco.append(conta, titolo);
    if (d.sms) blocco.append(crea("p", "sms", d.sms));

    const risposte = crea("div", "risposte");
    d.risposte.forEach((testo, i) => {
      const b = crea("button", "risposta", testo);
      b.type = "button";
      b.addEventListener("click", () => rispondi(i, risposte, blocco));
      risposte.append(b);
    });
    blocco.append(risposte);
    campo.replaceChildren(blocco);
    if (portaFuoco) {
      titolo.focus({ preventScroll: true });
      titolo.scrollIntoView({ block: "nearest", behavior: movimento ? "smooth" : "auto" });
    }
  }

  function rispondi(scelta, risposte, blocco) {
    const d = DOMANDE[numero];
    const giusta = scelta === d.giusta;
    [...risposte.children].forEach((b, i) => {
      b.disabled = true;
      if (i === d.giusta) b.classList.add("giusta");
      else if (i === scelta) b.classList.add("sbagliata");
    });
    tacche.children[numero].className = giusta ? "giusta" : "sbagliata";
    pezzi[numero].classList.add(giusta ? "preso" : "perso");
    if (giusta) {
      giuste += 1;
      const r = pezzi[numero].getBoundingClientRect();
      window.dispatchEvent(new CustomEvent("impulso", { detail: { x: r.left + r.width / 2, y: r.top + r.height / 2 } }));
    }
    aggiornaPunti();

    const spiegazione = crea("p", "spiegazione");
    spiegazione.tabIndex = -1;
    spiegazione.append(crea("b", "", giusta ? "Giusto. " : "No. "), d.spiegazione);
    const ultima = numero === DOMANDE.length - 1;
    const avanti = crea("button", "bottone", ultima ? "Guarda il risultato" : "Prossima domanda");
    avanti.type = "button";
    avanti.addEventListener("click", () => {
      numero += 1;
      if (ultima) mostraFine();
      else mostraDomanda(true);
    });
    blocco.append(spiegazione, avanti);
    spiegazione.focus({ preventScroll: true });
    avanti.scrollIntoView({ block: "nearest", behavior: movimento ? "smooth" : "auto" });
  }

  function mostraFine() {
    const profilo = PROFILI.find((p) => giuste >= p.da);
    const blocco = crea("div", "domanda");
    const titolo = crea("h3", "profilo", profilo.nome);
    titolo.tabIndex = -1;
    const ancora = crea("button", "bottone", "Rifai il quiz");
    ancora.type = "button";
    ancora.addEventListener("click", ricomincia);
    blocco.append(crea("p", "grande", `${giuste} risposte giuste su ${DOMANDE.length}. Sei:`), titolo, crea("p", "grande", profilo.frase), ancora);
    campo.replaceChildren(blocco);
    titolo.focus({ preventScroll: true });
    titolo.scrollIntoView({ block: "nearest", behavior: movimento ? "smooth" : "auto" });
    tessera.classList.add("finita");
    if (movimento && giuste >= DOMANDE.length / 2) coriandoli(giuste * 14);
  }

  function ricomincia() {
    numero = 0;
    giuste = 0;
    tessera.classList.remove("finita");
    pezzi.forEach((p) => p.classList.remove("preso", "perso"));
    [...tacche.children].forEach((t) => { t.className = ""; });
    aggiornaPunti();
    mostraDomanda(true);
  }

  // Coriandoli: quadratini che partono dalla tessera, cadono e poi vengono tolti dalla pagina.
  function coriandoli(quanti) {
    const r = tessera.getBoundingClientRect();
    const colori = ["#ffd43b", "#52d69b", "#8fb0ff", "#ff9b8c", "#f4f1ea"];
    for (let i = 0; i < quanti; i++) {
      const c = crea("span", "coriandolo");
      c.style.left = `${r.left + r.width / 2}px`;
      c.style.top = `${r.top + r.height / 2}px`;
      c.style.background = colori[i % colori.length];
      document.body.append(c);
      const angolo = Math.random() * Math.PI * 2;
      const forza = 120 + Math.random() * 320;
      const x = Math.cos(angolo) * forza;
      const y = Math.sin(angolo) * forza - 160;
      c.animate([
        { transform: "none", opacity: 1 },
        { transform: `translate(${x}px, ${y}px) rotate(${Math.random() * 500}deg)`, opacity: 1, offset: 0.45, easing: "ease-in" },
        { transform: `translate(${x * 1.25}px, ${y + 520}px) rotate(${Math.random() * 1100}deg)`, opacity: 0 },
      ], { duration: 1700 + Math.random() * 900, easing: "ease-out" }).finished.then(() => c.remove());
    }
  }

  aggiornaPunti();
  mostraDomanda(false);
}
