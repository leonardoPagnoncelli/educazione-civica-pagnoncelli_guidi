// Tutta la parte interattiva della pagina, tranne il 3D (che sta in src/scena-3d).
//
// Rolldown unisce i file di questa cartella in site/js/interfaccia.js.
// Se JavaScript è spento la pagina si legge lo stesso: la classe "js" su <html>
// accende le animazioni e nasconde i pannelli solo quando questo file è partito davvero.

import { avviaSfondo } from "./sfondo.js";
import { avviaComparse, avviaAnno } from "./comparse.js";
import { avviaPorte } from "./porte.js";
import { avviaPopup } from "./popup.js";
import { avviaBilance } from "./bilance.js";
import { avviaQuiz } from "./quiz.js";

// Chi ha chiesto al sistema meno movimento vede la pagina ferma.
const movimento = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

document.documentElement.classList.add("js");

// VoiceOver su Safari non annuncia come elenchi quelli senza pallini: glielo diciamo noi.
document.querySelectorAll("main ul, main ol, dialog ol").forEach((elenco) => elenco.setAttribute("role", "list"));

avviaSfondo(document.querySelector(".sfondo"), { movimento });
avviaComparse({ movimento });
avviaAnno(document.querySelector(".anno"), { movimento });
avviaPorte({ movimento });
avviaPopup({ movimento });
avviaBilance();
avviaQuiz({ movimento });
