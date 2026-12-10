// Tutte le scene 3D in un solo file, insieme a Three.js.
//
// avvio.js carica questo file solo quando serve, con un normale tag <script>.
// Non usiamo i moduli JavaScript (import/export nel browser) perché il browser li blocca
// quando la pagina è aperta con un doppio clic sul file: così le scene funzionano
// sia dal sito pubblicato sia dal file sul computer.
// Le tre funzioni di avvio restano disponibili per avvio.js in window.scene3D.

import { avviaScena } from "./scena.js";
import { avvia as avviaChiave } from "./chiave.js";
import { avvia as avviaBilancia } from "./bilancia.js";

window.scene3D = { avviaScena, avviaChiave, avviaBilancia };
