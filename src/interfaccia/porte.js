// Le quattro porte: si clicca una porta, la chiave gira, la porta si apre
// e sotto compare il riquadro con quello che puoi fare con quel servizio.

export function avviaPorte({ movimento }) {
  const porte = [...document.querySelectorAll(".porta")];
  const stanze = porte.map((p) => document.getElementById(p.getAttribute("aria-controls")));
  const fila = document.querySelector(".porte");
  let inArrivo = 0; // timer dell'apertura in corso

  stanze.forEach((s) => { s.hidden = true; });

  // Dice alla chiave 3D (chiave.js) dove andare: x è la posizione nella fila, da -0.5 a 0.5.
  function avvisaChiave(porta) {
    const f = fila.getBoundingClientRect();
    const p = porta ? porta.getBoundingClientRect() : f;
    const x = (p.left + p.width / 2 - f.left) / f.width - 0.5;
    window.dispatchEvent(new CustomEvent("porta", { detail: { x, scelta: Boolean(porta) } }));
  }

  function chiudiTutte() {
    clearTimeout(inArrivo);
    porte.forEach((p, i) => {
      p.setAttribute("aria-expanded", "false");
      p.classList.remove("gira");
      stanze[i].hidden = true;
    });
  }

  function apri(i) {
    chiudiTutte();
    const porta = porte[i];
    avvisaChiave(porta);
    porta.classList.add("gira"); // la chiave gira nella serratura (CSS)
    inArrivo = setTimeout(() => {
      porta.classList.remove("gira");
      porta.setAttribute("aria-expanded", "true"); // il CSS apre la porta
      stanze[i].hidden = false;
      const r = porta.getBoundingClientRect();
      window.dispatchEvent(new CustomEvent("impulso", { detail: { x: r.left + r.width / 2, y: r.top + r.height / 2 } }));
      stanze[i].scrollIntoView({ block: "nearest", behavior: movimento ? "smooth" : "auto" });
    }, movimento ? 650 : 0);
  }

  porte.forEach((porta, i) => {
    porta.addEventListener("click", () => {
      if (porta.classList.contains("gira") || porta.getAttribute("aria-expanded") === "true") {
        chiudiTutte();
        avvisaChiave(null);
      } else {
        apri(i);
      }
    });
  });

  document.querySelectorAll(".stanza .chiudi").forEach((bottone) => {
    bottone.addEventListener("click", () => {
      const i = stanze.indexOf(bottone.closest(".stanza"));
      chiudiTutte();
      avvisaChiave(null);
      porte[i].focus();
    });
  });
}
