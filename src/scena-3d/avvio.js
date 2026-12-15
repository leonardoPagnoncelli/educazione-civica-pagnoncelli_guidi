// Avvio delle scene 3D: la carta in apertura, la chiave delle quattro porte, la bilancia in "Pro e contro".
//
// Questo file è piccolo e parte subito. Decide SE caricare le scene 3D e QUANDO:
// Three.js pesa, quindi lo scarichiamo solo se serve, dopo il resto della pagina
// e al primo segno di vita del visitatore (mouse, dito, rotella, scorrimento o tastiera).
// Le scene stanno in scene.js e le carichiamo con un normale tag <script>, non con import():
// i moduli JavaScript il browser li blocca se la pagina è aperta con un doppio clic sul file.
// Accendere la grafica 3D blocca la pagina per qualche centinaio di millisecondi:
// farlo mentre il visitatore muove il mouse non ferma né lo scorrimento né i clic.
// Se le scene non partono, il sito resta uguale, con la grafica fatta in CSS.

const tela = document.querySelector(".scena-3d");

// 1. Chi ha chiesto al sistema meno movimento vede le scene ferme.
const menoMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// 2. Serve una vera scheda grafica. Senza, il browser disegna il 3D con il processore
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

// 3. Aspettiamo che la pagina sia caricata e poi il primo movimento del visitatore.
const SEGNALI = ["pointermove", "touchstart", "wheel", "scroll", "keydown"];

function alPrimoSegnale(fai) {
  const una = () => {
    SEGNALI.forEach((tipo) => window.removeEventListener(tipo, una));
    fai().catch((errore) => console.warn("Avvio delle scene 3D non riuscito", errore));
  };
  const ascolta = () => SEGNALI.forEach((tipo) => window.addEventListener(tipo, una, { passive: true }));
  if (document.readyState === "complete") ascolta();
  else window.addEventListener("load", ascolta, { once: true });
}

// 4. Le altre scene partono dopo la carta, una alla volta, quando il browser non ha altro da fare.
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

// 5. scene.js sta nella stessa cartella di questo file. L'indirizzo lo leggiamo adesso,
//    perché document.currentScript esiste solo mentre questo file viene eseguito.
const indirizzoScene = document.currentScript ? new URL("scene.js", document.currentScript.src).href : "js/scene.js";

function caricaScene() {
  return new Promise((fatto, errore) => {
    const script = document.createElement("script");
    script.src = indirizzoScene;
    script.onload = () => {
      if (window.scene3D) fatto(window.scene3D);
      else errore(new Error("scene.js non ha caricato le scene 3D"));
    };
    script.onerror = errore;
    document.head.appendChild(script);
  });
}

async function avviaTela(tela, fai) {
  try {
    await fai();
    tela.classList.add("pronta");
  } catch (errore) {
    console.warn("Scena 3D non disponibile", tela, errore);
  }
}

if (tela) {
  alPrimoSegnale(async () => {
    let gl;
    try {
      gl = contestoGrafico();
      if (!gl) return;
    } catch (errore) {
      console.warn("Scena 3D non disponibile", tela, errore);
    }
    const movimento = !menoMovimento;
    // Il file delle scene (con Three.js) si scarica solo in questo momento.
    const scene = await caricaScene();
    if (gl) await avviaTela(tela, () => scene.avviaScena(tela, gl, { movimento }));

    for (const [selettore, funzione] of ALTRE_SCENE) {
      const altraTela = document.querySelector(selettore);
      // Sul telefono la chiave 3D è nascosta dal CSS: non la costruiamo nemmeno.
      if (!altraTela || !altraTela.clientWidth) continue;
      await avviaTela(altraTela, async () => {
        await quandoLibero();
        await scene[funzione](altraTela, { movimento });
      });
    }
  });
}
