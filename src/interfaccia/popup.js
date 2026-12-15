// I pop-up di SPID e CIE. Usiamo <dialog>, l'elemento HTML fatto apposta:
// tiene la tastiera dentro il pop-up, si chiude con Esc e blocca la pagina dietro.
// Qui aggiungiamo l'animazione: la carta cliccata si gira e cresce fino a diventare il pop-up.

export function avviaPopup({ movimento }) {
  document.querySelectorAll("[data-popup]").forEach((bottone) => {
    const popup = document.getElementById(bottone.dataset.popup);
    const carta = bottone.closest(".carta");
    let apertura = null;
    let inChiusura = false;

    // Da dove parte (e dove torna) il pop-up: la posizione della carta rispetto a lui.
    function comeLaCarta() {
      const c = carta.getBoundingClientRect();
      const p = popup.getBoundingClientRect();
      const x = c.left + c.width / 2 - (p.left + p.width / 2);
      const y = c.top + c.height / 2 - (p.top + p.height / 2);
      return `translate(${x}px, ${y}px) scale(${c.width / p.width}, ${c.height / p.height}) rotateY(-70deg)`;
    }

    function anima(da, a, durata) {
      return popup.animate(
        [{ transform: da, opacity: da === "none" ? 1 : 0.2 }, { transform: a, opacity: a === "none" ? 1 : 0 }],
        { duration: durata, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)" },
      );
    }

    bottone.addEventListener("click", () => {
      popup.showModal();
      popup.scrollTop = 0;
      document.documentElement.classList.add("fermo"); // la pagina dietro non scorre
      if (movimento) {
        apertura = anima(comeLaCarta(), "none", 620);
        apertura.finished.catch(() => {}); // l'apertura può essere annullata
      }
    });

    async function chiudi() {
      if (inChiusura) return;
      inChiusura = true;
      popup.classList.add("esce");
      try {
        if (movimento) {
          if (apertura?.playState === "running") {
            apertura.reverse();
            await apertura.finished;
          } else {
            await anima("none", comeLaCarta(), 340).finished;
          }
        }
      } catch {
        // Chiudiamo anche se l'animazione viene annullata.
      }
      popup.close();
      popup.classList.remove("esce");
      apertura = null;
      inChiusura = false;
    }

    popup.querySelector(".chiudi").addEventListener("click", chiudi);
    popup.addEventListener("cancel", (e) => { e.preventDefault(); chiudi(); }); // tasto Esc
    popup.addEventListener("click", (e) => { if (e.target === popup) chiudi(); }); // clic fuori
    popup.addEventListener("close", () => {
      document.documentElement.classList.remove("fermo");
      bottone.focus({ preventScroll: true }); // la tastiera riparte dalla carta
    });
  });
}
