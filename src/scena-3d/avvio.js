// Avvio delle scene 3D: la carta in apertura, la chiave in "Cosa sono", la bilancia in "Pro e contro".
//
// Questo file è piccolo e parte subito. Decide SE caricare le scene 3D e QUANDO:
// Three.js pesa, quindi lo scarichiamo solo se serve, dopo il resto della pagina
// e al primo segno di vita del visitatore (mouse, rotella o tastiera).
// Le scene stanno in scene.js e le carichiamo con un normale tag <script>, non con import():
// i moduli JavaScript il browser li blocca se la pagina è aperta con un doppio clic sul file.
// Accendere la grafica 3D blocca la pagina per qualche centinaio di millisecondi:
// farlo mentre il visitatore muove il mouse non ferma né lo scorrimento né i clic.
// Se le scene non partono, il sito resta uguale, con la grafica fatta in CSS.

const tela = document.querySelector(".scena-3d");

// 1. Schermo largo: il sito è pensato per il computer.
const schermoLargo = window.matchMedia("(min-width: 60rem)").matches;

// 2. Chi ha chiesto al sistema meno movimento vede le scene ferme.
const menoMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// 3. Serve una vera scheda grafica. Senza, il browser disegna il 3D con il processore
//    (SwiftShader, llvmpipe): la pagina diventerebbe lenta, quindi la scena non parte.
//    Il contesto WebGL che apriamo qui è lo stesso che userà la scena: lo creiamo una volta sola.
function contestoGrafico() {
  const gl = tela.getContext("webgl2", { antialias: true, alpha: true, powerPreference: "high-performance" });
  if (!gl) return null;
  const info = gl.getExtension("WEBGL_debug_renderer_info");
  const nome = info ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER);
  if (/swiftshader|llvmpipe|software|basic render/i.test(String(nome))) {
    const perdi = gl.getExtension("WEBGL_lose_context");
    if (perdi) perdi.loseContext(); // liberiamo subito la memoria
    return null;
  }
  return gl;
}

// 4. Aspettiamo che la pagina sia caricata e poi il primo movimento del visitatore.
const SEGNALI = ["pointermove", "wheel", "keydown"];

function alPrimoSegnale(fai) {
  const una = () => {
    SEGNALI.forEach((tipo) => window.removeEventListener(tipo, una));
    fai();
  };
  const ascolta = () => SEGNALI.forEach((tipo) => window.addEventListener(tipo, una, { passive: true }));
  if (document.readyState === "complete") ascolta();
  else window.addEventListener("load", ascolta, { once: true });
}

// 5. Le altre scene partono dopo la carta, una alla volta, quando il browser non ha altro da fare.
//    Ognuna apre un suo contesto WebGL, che costa qualche decina di millisecondi:
//    così quel lavoro non capita mentre il visitatore scorre la pagina.
const ALTRE_SCENE = [
  [".tela-chiave", "avviaChiave"],
  [".tela-bilancia", "avviaBilancia"],
];

const quandoLibero = () => new Promise((fatto) => {
  if ("requestIdleCallback" in window) requestIdleCallback(() => fatto(), { timeout: 2000 });
  else setTimeout(fatto, 300);
});

// 6. scene.js sta nella stessa cartella di questo file. L'indirizzo lo leggiamo adesso,
//    perché document.currentScript esiste solo mentre questo file viene eseguito.
const indirizzoScene = document.currentScript ? new URL("scene.js", document.currentScript.src).href : "js/scene.js";

function caricaScene() {
  return new Promise((fatto, errore) => {
    const script = document.createElement("script");
    script.src = indirizzoScene;
    script.onload = () => fatto(window.scene3D);
    script.onerror = errore;
    document.head.appendChild(script);
  });
}

if (tela && schermoLargo) {
  alPrimoSegnale(async () => {
    const gl = contestoGrafico();
    if (!gl) return;
    const movimento = !menoMovimento;
    // Il file delle scene (con Three.js) si scarica solo in questo momento.
    const scene = await caricaScene();
    await scene.avviaScena(tela, gl, { movimento });

    for (const [selettore, funzione] of ALTRE_SCENE) {
      const altraTela = document.querySelector(selettore);
      if (!altraTela) continue;
      await quandoLibero();
      await scene[funzione](altraTela, { movimento });
    }
  });
}
