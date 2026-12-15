// Pro e contro: ogni coppia ha la sua bilancina, che si inclina verso il lato dove sei.
// Con "Per me pesa" metti un argomento sul piatto: la bilancia grande in fondo somma le tue scelte.
// Il sito non dà un verdetto suo: all'inizio i piatti sono pari.

export function avviaBilance() {
  const coppie = [...document.querySelectorAll(".coppia")];
  const frase = document.querySelector(".verdetto-frase");
  const conti = { pro: document.querySelector(".conto-pro"), contro: document.querySelector(".conto-contro") };
  const grande = document.querySelector(".verdetto");
  const azzera = document.querySelector(".azzera");
  const bottoni = [...document.querySelectorAll(".pesa")];

  const scelto = (dove, lato) => dove.querySelectorAll(`.${lato} .pesa[aria-pressed="true"]`).length;

  // Inclinazione di una bilancina: -1 scende il piatto dei pro, 1 quello dei contro.
  function inclina(coppia, sopra) {
    const scelte = scelto(coppia, "contro") - scelto(coppia, "pro");
    coppia.style.setProperty("--pende", scelte || sopra || 0);
  }

  function aggiorna() {
    const pro = scelto(document, "pro");
    const contro = scelto(document, "contro");
    conti.pro.textContent = pro;
    conti.contro.textContent = contro;
    azzera.hidden = pro + contro === 0;
    if (pro + contro === 0) frase.textContent = "Per ora è in equilibrio. Scegli gli argomenti che per te contano di più.";
    else if (pro === contro) frase.textContent = "Pari. Per te vantaggi e dubbi hanno lo stesso peso.";
    else if (pro > contro) frase.textContent = "Per te pesano di più i vantaggi. Tieni d'occhio i dubbi che hai lasciato fuori.";
    else frase.textContent = "Per te pesano di più i dubbi. Sono domande giuste da fare prima di attivarla.";
    grande.style.setProperty("--pende", Math.max(-1, Math.min(1, (contro - pro) / 3)));
    window.dispatchEvent(new CustomEvent("pesi", { detail: { pro, contro } })); // per la bilancia 3D
  }

  coppie.forEach((coppia) => {
    [["pro", -0.5], ["contro", 0.5]].forEach(([lato, verso]) => {
      const riquadro = coppia.querySelector(`.${lato}`);
      riquadro.addEventListener("pointerenter", () => inclina(coppia, verso));
      riquadro.addEventListener("focusin", () => inclina(coppia, verso));
      riquadro.addEventListener("pointerleave", () => inclina(coppia, 0));
      riquadro.addEventListener("focusout", () => inclina(coppia, 0));
    });
  });

  bottoni.forEach((b) => {
    b.addEventListener("click", () => {
      const attivo = b.getAttribute("aria-pressed") !== "true";
      b.setAttribute("aria-pressed", String(attivo));
      inclina(b.closest(".coppia"), 0);
      aggiorna();
    });
  });

  azzera.addEventListener("click", () => {
    bottoni.forEach((b) => b.setAttribute("aria-pressed", "false"));
    coppie.forEach((c) => inclina(c, 0));
    aggiorna();
    bottoni[0].focus();
  });
}
