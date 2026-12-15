// Animazioni legate allo scorrimento: gli elementi compaiono quando entrano nello schermo,
// la linea dei passaggi si riempie, la barra indica la sezione in cui siamo.

// Quali elementi compaiono. Il modo in cui compaiono lo decide il CSS (classe "comparsa").
const DA_ANIMARE = [
  ".sezione .sopratitolo", ".sezione h2", ".sezione .grande",
  ".carta", ".porta", ".passi li", ".gestori", ".scheda",
  ".lato", ".bilancina", ".verdetto", ".quiz", ".tessera", ".saluto",
].join(",");

export function avviaComparse({ movimento }) {
  const elementi = document.querySelectorAll(DA_ANIMARE);

  if (movimento && "IntersectionObserver" in window) {
    const osservatore = new IntersectionObserver((voci) => {
      // Chi entra insieme agli altri aspetta un attimo in più: l'effetto è a cascata.
      voci.filter((v) => v.isIntersecting).forEach((voce, i) => {
        voce.target.style.setProperty("--attesa", `${i * 90}ms`);
        voce.target.classList.add("vista");
        osservatore.unobserve(voce.target); // ogni elemento compare una volta sola
      });
    }, { rootMargin: "0px 0px -12% 0px" });
    elementi.forEach((e) => {
      e.classList.add("comparsa");
      osservatore.observe(e);
    });
  }

  avviaLineaPassi();
  avviaBarra();
}

// La linea al centro dei passaggi si riempie man mano che si scende.
function avviaLineaPassi() {
  const passi = document.querySelector(".passi");
  let inAttesa = false;
  function misura() {
    inAttesa = false;
    const r = passi.getBoundingClientRect();
    const fatto = (window.innerHeight * 0.6 - r.top) / r.height;
    passi.style.setProperty("--fatto", Math.min(1, Math.max(0, fatto)).toFixed(3));
  }
  // Al massimo una misura per fotogramma, anche se lo scorrimento manda molti eventi.
  function chiedi() {
    if (!inAttesa) {
      inAttesa = true;
      requestAnimationFrame(misura);
    }
  }
  window.addEventListener("scroll", chiedi, { passive: true });
  window.addEventListener("resize", chiedi);
  chiedi();
}

// Nella barra si accende il nome della sezione che sta a metà schermo.
function avviaBarra() {
  const collegamenti = [...document.querySelectorAll(".barra a[href^='#']")];
  const osservatore = new IntersectionObserver((voci) => {
    voci.forEach((voce) => {
      const a = collegamenti.find((c) => c.hash === `#${voce.target.id}`);
      if (voce.isIntersecting) a.setAttribute("aria-current", "true");
      else a.removeAttribute("aria-current");
    });
  }, { rootMargin: "-50% 0px -50% 0px" });
  collegamenti.forEach((a) => osservatore.observe(document.querySelector(a.hash)));

  // Scendendo la barra si toglie, per non coprire il testo. Risalendo torna.
  const barra = document.querySelector(".barra");
  let prima = window.scrollY;
  window.addEventListener("scroll", () => {
    const ora = window.scrollY;
    if (Math.abs(ora - prima) < 8) return; // un tremolio del dito non conta
    barra.classList.toggle("via", ora > prima && ora > 200);
    prima = ora;
  }, { passive: true });
}

// Nel titolo l'anno vero (2011) gira e diventa quello falso (1998), una cifra alla volta.
// Il testo della pagina resta sempre "1998": le cifre che girano stanno nell'attributo data-cifre
// e le disegna il CSS sopra. Così lettori di schermo e motori di ricerca leggono la frase giusta.
export function avviaAnno(anno, { movimento }) {
  if (!movimento) return;
  const finale = "1998";
  const cifre = [..."2011"];
  const PASSI_PER_CIFRA = 7;
  let passo = 0;
  anno.dataset.cifre = cifre.join("");

  setTimeout(function gira() {
    const quale = Math.floor(passo / PASSI_PER_CIFRA);
    if (quale >= finale.length) {
      delete anno.dataset.cifre;
      return;
    }
    const ultima = passo % PASSI_PER_CIFRA === PASSI_PER_CIFRA - 1;
    cifre[quale] = ultima ? finale[quale] : String(Math.floor(Math.random() * 10));
    anno.dataset.cifre = cifre.join("");
    passo += 1;
    setTimeout(gira, 55);
  }, 1100);
}
