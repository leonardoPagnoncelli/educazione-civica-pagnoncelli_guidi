# Identità digitale: un sito per ragazzi di 15-16 anni

Progetto di Educazione Civica e TPSIT. Il sito spiega SPID e CIE a chi usa i social ogni giorno e si pubblica su GitHub Pages con una pipeline GitHub Actions. La pipeline fa otto controlli prima del deploy e blocca la pubblicazione se uno fallisce.

- **Autori:** Marco Guidi, Leonardo Pagnoncelli e il signor Claude Code (l'intelligenza artificiale: cosa ha fatto è spiegato nella sezione sull'uso dell'IA).
- **Repository:** https://github.com/leonardoPagnoncelli/educazione-civica-pagnoncelli_guidi
- **Sito pubblicato:** https://leonardopagnoncelli.github.io/educazione-civica-pagnoncelli_guidi/ (online dall'11-12-2026)

**Stato del lavoro all'11-12-2026:** sito e pipeline sono scritti. Tutti gli otto controlli sono stati provati fuori da GitHub, sia nel caso che passa sia nel caso che blocca. Una revisione ha poi corretto due dati del sito (la norma sui social, non ancora legge, e i prezzi dello SPID) e alcuni punti della pipeline. Dopo la revisione la grafica è stata rifatta, pensata per il computer, con tre scene 3D fatte con Three.js: una carta d'identità in apertura, una chiave in "Cosa sono" e una bilancia in "Pro e contro". Sul nostro computer passano tutti i controlli che si possono eseguire qui, e Lighthouse misura 1,00 su prestazioni, accessibilità e SEO. Su GitHub i controlli passano tutti e, dopo l'attivazione di GitHub Pages, il sito è pubblicato (sezione sulla pipeline).

## Target e messaggio chiave

- **Target:** un ragazzo di 15-16 anni che va a scuola e usa i social ogni giorno. Sui social si muove bene, su SPID e CIE sa poco. Non sa come si usano né perché.
- **Messaggio chiave:** "Oggi basta una data falsa per entrare. L'identità digitale è il modo per provare l'età davvero, e puoi prepararti da ora."
- **Azione finale:** "Parlane con i tuoi genitori: lo SPID per minori si chiede insieme a loro."
- **Tono:** seconda persona singolare, frasi corte, esempi dalla vita sui social, ironia leggera e niente slang forzato. Ogni dato ha la fonte accanto e i termini tecnici si spiegano alla prima comparsa.

## Perché abbiamo scelto così

- **Si parte da un gesto che il target conosce.** Quando ci si iscrive a un social si scrive la data di nascita e nessuno la controlla. Dichiarare l'età da soli è il metodo più diffuso e un minore lo falsifica senza difficoltà. Il sito apre con questa scena e con una schermata di iscrizione inventata, senza marchi.
- **Il sito vuole convincere, e il docente ci ha chiarito a voce che si può fare.** Un sito che convince mostra anche i contro, perché un contro nascosto si scopre in fretta e toglie credibilità. I tre contro restano visibili accanto ai tre pro.
- **La tesi poggia su fatti verificati.** Durante la verifica delle fonti abbiamo corretto più di una nostra idea:
  - la CIE gratuita non è una risposta al costo per un minorenne, perché per i minori le credenziali CIE valgono solo per le scuole;
  - un anno di nascita che renderebbe sotto i 13 anni probabilmente viene fermato dalla piattaforma, quindi l'esempio usa un anno da adulto;
  - le linee guida AgID dicono che il genitore può sospendere e revocare l'identità del minore e, per i servizi che lo richiedono, autorizzare ogni accesso. Il testo del passaggio 5 segue questa formulazione;
  - l'allegato B della delibera AGCOM 96/25/CONS considera lo SPID di oggi non pienamente conforme al doppio anonimato, perché il gestore può sapere quale sito visiti. Il sito lo scrive nel contro sulla privacy;
  - l'obbligo per i social di verificare l'età sta nell'articolo 7-bis, che è stato aggiunto in commissione durante la conversione del decreto-legge 190/2026. Finché il Parlamento non approva, non è legge: il sito usa il condizionale ("obbligherebbe");
  - i canoni dello SPID sono cambiati: secondo PMI.it, aggiornato al 26 novembre 2026, cinque gestori chiedono da 5,98 a 12,19 euro l'anno, e con Aruba, se il genitore non rinnova, si perde anche lo SPID del figlio.
- **Il sito non promette più di quello che sappiamo.** Non dice che i social imporranno lo SPID. Dice che il testo del decreto-legge 190/2026 in esame alla Camera obbligherebbe i social a verificare l'età e che, se diventa legge, il metodo lo deciderà l'AGCOM. Al 10 dicembre 2026 il testo è in discussione nell'Aula della Camera.
- **Una pagina sola, in cinque sezioni, pensata per il computer.** Il sito si presenta in classe e si guarda dal PC: la composizione a più colonne e le scene 3D sono fatte per uno schermo largo. Su uno schermo stretto la pagina resta leggibile, in una colonna. Ogni controllo della pipeline lavora su un solo file HTML.
- **Prima i contenuti, poi la grafica.** L'aspetto si è deciso dopo che i testi erano chiusi. La prima grafica non ci piaceva: l'abbiamo fatta rifare a Claude, poi abbiamo aggiunto il 3D, prendendo ispirazione da un modello di ThreeUI senza copiarne il codice.

## Struttura del sito

La pagina è `site/index.html`, lo stile è `site/style.css`, l'immagine è `site/img/schermata-iscrizione.png`. Le scene 3D stanno in `site/js/` (file compressi) e il loro codice leggibile, con i commenti in italiano, in `src/scena-3d/`.

1. **Apertura:** "Hai 15 anni. Scrivi 1998 e, per un social, sei un adulto. Nessun documento. Nessun controllo." Fondo scuro a quadretti, come la carta di un modulo, "1998" scritto in giallo, il telefono con la schermata d'iscrizione inclinato in 3D e un adesivo ironico "Età non verificata". Dietro il telefono fluttua la CIE in 3D.
2. **Cosa sono SPID e CIE:** la carta d'identità per internet, poi la chiave che apre molte porte. Le due carte sono disegnate nelle proporzioni di una vera carta d'identità e sono inclinate in 3D con il CSS. La CIE è chiara e ha il chip, lo SPID è scuro e tratteggiato perché non esiste in forma fisica. Su entrambe scorre un riflesso, come su una tessera plastificata. Sotto la frase sulla chiave, una chiave 3D punta a turno verso quattro porte: sanità, INPS, scuola e siti aderenti.
3. **Come si usano a 15-16 anni:** cinque passaggi con un genitore su una linea numerata, accanto due riquadri fermi (cosa si fa oggi, quanto costa) e sotto un riquadro scuro "Attenzione a" su phishing, doppio SPID e rischi della chiave unica.
4. **Pro e contro**, accostati riga per riga con un "vs" in mezzo. Accanto al titolo, una bilancia 3D con il piatto dei pro e quello dei contro. Pro in verde, contro in ambra, ognuno con l'etichetta scritta, così il significato non dipende dal colore.
5. **Chiusura** su una fascia blu con l'azione finale. In fondo, un piè di pagina con la data e il commit della pubblicazione.

### La grafica

- **Colori:** blu notte per l'apertura, color carta per le sezioni, blu per i link e la chiusura, giallo per i punti da notare, verde per i pro e ambra per i contro. Il testo sta sempre su un colore pieno, così il contrasto si può misurare (controllo 7).
- **Caratteri:** solo quelli già presenti sul computer (`system-ui`), più un carattere a spaziatura fissa per etichette e numeri, come su un modulo. Nessun font scaricato da fuori.
- **Movimento:** il telefono fluttua, le carte si raddrizzano sotto il mouse, il riflesso scorre. Chi ha chiesto al sistema meno movimento (`prefers-reduced-motion`) vede tutto fermo.

### Le scene 3D

Le scene 3D sono tre e sono fatte con Three.js (versione 0.187.0, licenza MIT, testo della licenza in `site/js/LICENSE-three.txt`), una libreria che disegna il 3D nel browser con WebGL.

1. **Apertura** (`scena.js`): una carta d'identità elettronica fluttua dietro il telefono. Il messaggio: sul telefono c'è scritto 1998, la carta vera dice 2011.
2. **Cosa sono** (`chiave.js`): "una sola chiave apre molte porte". In alto quattro tessere, le porte che la frase della sezione nomina (sanità, INPS, scuola, siti aderenti). Sotto, una chiave blu ruota intorno alla sua testa, punta a turno verso ogni porta e gira su sé stessa come in una serratura; la porta indicata si accende con una cornice gialla.
3. **Pro e contro** (`bilancia.js`): una bilancia con il piatto verde dei pro a sinistra e quello ambra dei contro a destra, come nella pagina. A riposo è in equilibrio, perché il sito mostra pro e contro con lo stesso peso; si inclina solo verso il lato dove passa il mouse.

Come sono fatte:

- **La carta** è una forma con gli angoli arrotondati, allungata in spessore (`ExtrudeGeometry`). Le facce sono disegnate con il canvas 2D: trama di sicurezza, chip, una sagoma al posto della foto, barre al posto di nome e cognome. Nessuna immagine da scaricare e nessun dato di una persona vera. Il materiale ha un riflesso arcobaleno, come gli ologrammi (`iridescence`).
- **La chiave e la bilancia** sono fatte con forme semplici di Three.js: anelli (`TorusGeometry`), cilindri, sfere e parallelepipedi. Le scritte sulle tessere e sulle etichette PRO e CONTRO sono disegnate con il canvas 2D. Le parti uguali delle due scene (motore, luci, inquadratura, mouse) stanno in `piccola-scena.js`.
- **Il movimento:** la carta si inclina seguendo il mouse, ondeggia piano e ruota quando si scorre la pagina. A ogni fotogramma ogni oggetto fa solo una piccola parte della strada verso la posizione voluta (il 5-6%), così non scatta. Quando una scena esce dallo schermo, smette di disegnare.
- **Dove stanno:** la chiave e la bilancia sono messe sopra uno spazio che nella pagina era già vuoto, senza occupare posto. Se non partono, la pagina resta identica.
- **Quando partono:** il file piccolo `avvio.js` decide se e quando caricare le scene. Partono solo se lo schermo è largo, se c'è una vera scheda grafica (senza, il 3D lo farebbe il processore e la pagina diventerebbe lenta) e al primo movimento del mouse, della rotella o della tastiera. Solo allora scarica `scene.js`, il file con le tre scene e Three.js. Lo carica con un normale tag `<script>` e non come modulo JavaScript (`import`): i moduli il browser li blocca quando la pagina è aperta con un doppio clic sul file, e così le scene funzionano sia dal sito pubblicato sia dal computer. Dopo la carta partono la chiave e la bilancia, una alla volta, quando il browser non ha altro da fare (`requestIdleCallback`): ognuna apre un suo contesto WebGL, e così quel lavoro non capita mentre si scorre la pagina.
- **Quanto costa:** `scene.js`, con dentro Three.js e le tre scene, pesa 586 KB, circa 146 KB compressi, e si scarica una volta sola. Il nostro codice delle scene ne occupa circa 12 KB. Sul nostro computer, quando partono tutte e tre le scene, la pagina resta occupata per circa 0,2 secondi in tutto, divisi in due o tre momenti brevi (misurati 113 + 62 ms in una prova, 154 + 61 ms in un'altra). Quando la scena partiva subito al caricamento, Lighthouse misurava 1,3-1,5 secondi di pagina bloccata e un punteggio di prestazioni fra 0,70 e 0,77, sotto la soglia di 0,9.
- **Lighthouse non vede le scene:** non muove il mouse, quindi misura la pagina senza 3D. Lo diciamo apertamente: il punteggio 1,00 vale per la pagina com'è al primo caricamento. Sul computer di GitHub, che non ha una scheda grafica, le scene non partirebbero comunque.
- **Senza le scene** (schermo stretto, niente scheda grafica, JavaScript spento) il sito resta uguale, con la grafica fatta in CSS: il 3D è solo decorazione, i contenuti stanno tutti nell'HTML.

#### Come si rigenera `site/js`

I file in `site/js` sono già pronti nel repository: la pipeline li copia così come sono e non li ricostruisce. Se si cambia il codice in `src/scena-3d/`, si rigenerano dalla cartella del progetto con Node:

```
npm install --no-save three@0.187.0
npx rolldown@1.0.3 src/scena-3d/avvio.js -o site/js/avvio.js -f iife -p browser -m
npx rolldown@1.0.3 src/scena-3d/scene.js -o site/js/scene.js -f iife -p browser -m --legal-comments inline
```

Rolldown unisce il nostro codice e le parti di Three.js che usiamo, e li comprime. Noi abbiamo usato Rolldown 1.0.3, che avevamo già sul computer, con gli stessi argomenti: rigenerando i file, escono identici byte per byte a quelli del repository. La versione con `npm install` e `npx` qui sopra scarica gli stessi pacchetti da npm e non l'abbiamo eseguita così. `avvio.js` resta piccolo e carica `scene.js` solo quando serve. Il formato `iife` produce script normali e non moduli, così il sito funziona anche aprendo il file con un doppio clic. La cartella `node_modules` non va nel repository.

### Il confronto

| Pro | Contro |
| --- | --- |
| Una chiave, molti servizi | Costi: il canone dipende dal gestore |
| Far rispettare i limiti d'età | Sotto i 18 anni servono i genitori |
| Prova dell'età senza consegnare l'identità | Il dubbio sulla privacy: proteggere i minori o identificare tutti? |

Sul sito ogni cella ha due o tre frasi di spiegazione con la fonte accanto.

## Come abbiamo lavorato

Abbiamo discusso con Claude un punto alla volta, partendo dai cinque punti della traccia (target, messaggio, tono, formato, azione finale). Prima dei file c'è stato un documento di progetto e un piano di implementazione, che si trovano in `docs/`. Ogni decisione indica chi l'ha presa.

| Punto | Decisione | Chi |
| --- | --- | --- |
| Target | Ragazzo di 15-16 anni, social ogni giorno, poca conoscenza di SPID e CIE | Noi |
| Ingresso al tema | Partire dai social, che il target conosce | Proposta di Claude, approvata da noi |
| Messaggio | Prima capire cosa sono SPID e CIE, poi una sezione pro e contro anche visiva | Noi, dopo un consiglio di Claude su un sito a senso unico |
| Struttura | Cinque sezioni, con "come si usano" | Proposta di Claude, approvata da noi |
| Priorità | Prima i contenuti, la grafica dopo | Noi |
| Pro e contro | Tre per lato, scelti tra i punti trovati, uniti i due pro simili | Noi, con un'osservazione di Claude |
| Tono | Seconda persona, frasi corte, ironia leggera | Proposta di Claude, approvata da noi |
| Tesi e azione finale | Convincere il lettore, con una frase chiave basata su fatti verificati | Noi, dopo il chiarimento del docente e le verifiche di Claude |
| Spiegazione di SPID e CIE | Prima la carta d'identità, poi la chiave | Noi |
| Pipeline | Tutti e otto i controlli della traccia | Noi |
| Organizzazione della pipeline | Quattro job, partendo da una versione a due job funzionante | Noi, dopo l'analisi di difficoltà di Claude |
| Sito in una pagina | Meno parti da spiegare e da controllare | Proposta di Claude, approvata da noi |
| Rifare la grafica | La prima versione non ci piaceva: grafica nuova, decisa da Claude | Noi |
| Aspetto grafico | Carte d'identità come elemento grafico, fondo scuro a quadretti in apertura, verde per i pro e ambra per i contro con etichetta scritta, nessun font esterno | Proposta di Claude, con il nostro via libera |
| Sito pensato per il computer | Il sito si presenta e si guarda dal PC | Noi |
| JavaScript e 3D con Three.js | Una scena 3D vera in apertura, invece di solo effetti CSS | Noi, dopo che Claude ci ha spiegato i rischi (peso, prestazioni, codice da saper spiegare) |
| Scena 3D al primo movimento del mouse | Così il caricamento resta veloce e Lighthouse resta sopra 0,9 | Proposta di Claude, dopo le misure |
| Altre scene 3D nelle sezioni | Una chiave in "Cosa sono" e una bilancia in "Pro e contro" | Noi; i soggetti sono proposta di Claude |
| Bilancia in equilibrio a riposo | Il sito mostra pro e contro con lo stesso peso: la bilancia non deve pendere da sola | Proposta di Claude |
| Script normali invece di moduli JavaScript | Il sito si apre dal computer, anche con un doppio clic sul file: da un file locale il browser blocca i moduli, e le scene 3D non partivano | Noi (segnalazione di Guidi); soluzione di Claude |
| Lighthouse con impostazioni da computer | Coerente con il sito pensato per il PC | Proposta di Claude |
| Soglie Lighthouse a 0,9 | Alte ma raggiungibili, dopo una misura di 1,00 in locale | Proposta di Claude, da confermare da noi |

## La pipeline

Il file è `.github/workflows/pages.yml`. Parte a ogni push sul ramo `main`, oppure a mano dal pulsante "Run workflow", e ha quattro job.

```mermaid
flowchart LR
    S["controlli-sorgente<br/>controlli 1, 3, 4, 5"] --> D[deploy]
    B["build<br/>controlli 2 e 6"] --> Q["qualita<br/>controlli 7 e 8"]
    Q --> D
```

### Come il deploy viene bloccato

Ogni comando termina con un codice di uscita: 0 significa che è andato bene, qualsiasi altro numero significa errore. Un passo che esce con errore fa fallire il suo job. La parola `needs` fa partire un job solo se i job elencati sono riusciti. Il job `deploy` ha `needs: [controlli-sorgente, qualita]` e `qualita` ha `needs: build`. Un errore in qualsiasi punto ferma la catena prima della pubblicazione.

### Perché quattro job

- `controlli-sorgente` e `build` non dipendono l'uno dall'altro, quindi partono insieme e la pipeline finisce prima.
- `qualita` aspetta `build` perché controlla il sito già costruito e minificato, quello che leggeranno gli utenti. Se i controlli lavorassero sul sorgente, non vedrebbero i guasti della minificazione.
- Ogni job gira su un computer nuovo. Per questo `build` salva la cartella `dist/` come artefatto (`upload-artifact`) e `qualita` la scarica (`download-artifact`).
- Se i controlli 7 e 8 passano, `qualita` prepara il pacchetto per Pages (`upload-pages-artifact`) con il sito appena controllato.
- `deploy` aspetta tutti i controlli e pubblica il pacchetto con `deploy-pages`. Al primo run il pacchetto stava nel job `deploy`, insieme alla pubblicazione, e `deploy-pages` non l'ha trovato: è un problema noto dell'azione (issue 451 di `actions/deploy-pages`), che si evita preparando il pacchetto in un job precedente, come nel modello ufficiale di GitHub.

### Node e permessi

- **Node 24.** I job che lanciano strumenti con `npx` hanno un passo `setup-node` che installa Node 24. Le versioni bloccate degli strumenti chiedono un Node recente (per esempio `html-validate@11.28.0` vuole almeno 22.22), e così non dipendiamo da quello già installato sul computer di GitHub.
- **Permessi minimi.** Tutti i job possono solo leggere il codice (`contents: read`). Solo `deploy` riceve `pages: write`, per pubblicare, e `id-token: write`, per farsi riconoscere da GitHub Pages. Un job di controllo, anche se qualcosa andasse storto, non può pubblicare niente.

### I controlli

| # | Controllo e strumento | Job | Cosa controlla e perché | Come l'abbiamo fatto fallire | Esito |
| --- | --- | --- | --- | --- | --- |
| 1 | Segnaposto, `grep` | controlli-sorgente | Cerca "Lorem ipsum" e "TODO" nell'HTML e nel nostro JavaScript (`src`). Esclude `site/js`, che contiene Three.js, codice non nostro. Un testo provvisorio non deve arrivare online. `grep` esce con 0 quando trova, quindi la riga lo capovolge con `if`. `-w` cerca la parola intera, così "metodo" non conta come "todo" | Aggiunta la frase "Lorem ipsum dolor sit amet" nel sorgente, poi un commento "TODO" in `src` | esce con 1, blocca |
| 3 | Validazione HTML, `html-validate` | controlli-sorgente | Controlla che l'HTML sia scritto bene: tag chiusi, attributi giusti, testo alternativo sulle immagini. Un HTML sbagliato si legge male con uno screen reader | Tolto l'attributo `alt` all'immagine | esce con 1, errore `wcag/h37` |
| 4 | Link rotti, `lychee` | controlli-sorgente | Visita ogni link della pagina. Una fonte che non risponde toglie credibilità al sito | Aggiunto un link a un file che non esiste | esce con 2, blocca (provato offline, vedi sotto) |
| 5 | Peso delle immagini, `find -size +500k` | controlli-sorgente | Cerca immagini png, jpg, jpeg e webp sopra i 500 KB. Un'immagine pesante rallenta la pagina. `find` conta in blocchi da 1024 byte | Aggiunto un file `.png` da 600 KB | esce con 1, elenca il file |
| 2 | Data e commit nel footer, `sed` | build | `sed` sostituisce `__DATA__` e `__COMMIT__` con la data (fuso Europe/Rome) e i primi sette caratteri del commit. Poi un `grep` verifica che nessun segnaposto sia rimasto, così il passo blocca anche quando `sed` non fa il suo lavoro | Cambiato il segnaposto cercato da `sed` (`__DATE__` al posto di `__DATA__`) | esce con 1, blocca |
| 6 | Minificazione, `html-minifier-terser` | build | Copia il sito in `dist/` e toglie spazi e commenti dall'HTML. Poi `test -s` verifica che `dist/index.html` esista e non sia vuoto. Sul nostro sito l'HTML passa da 13.436 a 11.581 byte. CSS e JavaScript vengono copiati così come sono | Svuotato `site/index.html`, quindi `dist/index.html` esce vuoto | esce con 1, blocca |
| 7 | Accessibilità, `pa11y-ci` | qualita | Apre il sito costruito in Chrome e applica le regole WCAG 2 livello AA (contrasto, etichette, struttura) | Testo grigio chiaro su fondo bianco | esce con 2, contrasto 1,52:1 invece di 4,5:1 |
| 8 | Punteggio Lighthouse, `@lhci/cli` | qualita | Misura prestazioni, accessibilità e SEO del sito costruito, in tre esecuzioni, e pretende almeno 0,9 su ognuna. Usa le impostazioni da computer (`preset: desktop`), perché il sito è pensato per il PC. Sul sito vero in locale ha misurato 1,00 su tutte e tre, senza le scene 3D, che partono solo al primo movimento del mouse: la soglia lascia margine per le oscillazioni del computer di GitHub | Tolti titolo e descrizione della pagina | esce con 1, SEO 0,82 |

Le configurazioni stanno in file separati con commenti in italiano: `.htmlvalidate.json`, `lychee.toml`, `.pa11yci.json`, `lighthouserc.json`. Gli strumenti lanciati con `npx` sono bloccati a una versione precisa (per esempio `html-validate@11.28.0`), così non cambiano comportamento da soli. Le azioni di GitHub invece sono indicate con la versione principale (`@v4`, `lychee-action@v2`): ricevono le correzioni minori in automatico, e con loro anche la versione di `lychee`.

### Cosa abbiamo provato e cosa no

Ogni controllo è stato eseguito sul sito vero nell'ambiente di lavoro di Claude, non sul nostro computer, prima nel caso che passa e poi nel caso che blocca. Lo schema è sempre lo stesso: un comando che fallisce, l'esito letto dal codice di uscita, poi il ritorno al sito integro e un nuovo passaggio. Le prove usano i comandi scritti nel file `pages.yml`. La pipeline a quattro job è stata provata eseguendo i passi dei job in ordine, ognuno in una copia pulita del repository, con la cartella `dist/` passata da `build` a `qualita` come farebbe l'artefatto. Dopo la revisione, i controlli 1, 2, 3, 5 e 6 sono stati rieseguiti sul nostro computer, su una copia del sito corretto: passano tutti, e `html-validate` blocca ancora se si toglie l'`alt` all'immagine. Dopo la nuova grafica e la scena 3D abbiamo rieseguito sul nostro computer i controlli 1, 2, 3, 5 e 6, e anche il 7 (`pa11y-ci`, 0 errori) e l'8 (Lighthouse, 1,00 su prestazioni, accessibilità e SEO in tre esecuzioni). La scena 3D l'abbiamo provata nel browser con la scheda grafica: parte al primo movimento del mouse e la console non segnala errori. Dopo l'aggiunta della chiave e della bilancia abbiamo rifatto le stesse prove: i controlli passano, Lighthouse resta a 1,00, e nel browser partono tutte e tre le scene senza errori in console.

Il primo run su GitHub (10-12-2026) ha provato quello che fuori da GitHub non si poteva provare:

- `controlli-sorgente`, `build` e `qualita` sono passati. Le azioni di GitHub (`checkout`, `setup-node`, `upload-artifact`, `download-artifact`, `lychee-action`) funzionano;
- `lychee` ha controllato 22 link: i 14 esterni e i file e le ancore interne. 21 sono a posto, nessun errore. Uno non è controllabile per natura (`data:,`, l'icona vuota della scheda) e viene saltato. Nella configurazione accettiamo anche le risposte 403 e 429, perché alcuni siti istituzionali rispondono così ai programmi anche quando la pagina esiste. Un link morto risponde 404 o non risponde, e quello fallisce;
- `pa11y-ci` e Lighthouse sono passati anche sul computer di GitHub, con le soglie di 0,9;
- `deploy` è fallito perché non trovava il pacchetto per Pages (vedi "Perché quattro job").

Per pubblicare serve una sola impostazione a mano: nel repository, **Settings, Pages, Build and deployment, Source: GitHub Actions**. Può farla solo il proprietario del repository (Leonardo). Per questo i run dal 2 al 5 sono falliti tutti nello stesso punto: i tre job di controllo passavano, ma `deploy` riceveva da GitHub l'errore `HttpError: Not Found` (404), con l'indicazione "Ensure GitHub Pages has been enabled", perché Pages non era ancora attivo. L'11-12-2026 Leonardo ha attivato Pages e ha rilanciato a mano la pipeline (run 6) sullo stesso commit del run 5: questa volta il deploy è riuscito e il sito è online. Da allora ogni push su `main` che passa i controlli si pubblica da solo. Il 12-12-2026 abbiamo rilanciato i run dal 1 al 5, uno alla volta e in ordine: con Pages attivo sono passati tutti. Su GitHub restano visibili anche i primi tentativi falliti, con i loro log. Ogni run rilanciato ripubblica il suo commit, quindi alla fine abbiamo ripubblicato l'ultima versione con un nuovo push. La causa l'ha cercata Codex, un altro assistente di IA, leggendo i log dei run; Claude ha verificato le impostazioni di Pages e il sito pubblicato.

### Ripiego

La versione a due job (`verifica` e `deploy`), con gli stessi otto controlli, è salvata in `docs/ripiego/pages-C-due-job.yml`. Per usarla basta copiarla in `.github/workflows/pages.yml`. Serve se la versione a quattro job desse problemi prima della consegna.

## Uso dell'intelligenza artificiale

- **Strumento:** Claude (Anthropic, modello Opus 5.5) nell'app Claude per computer. In una seconda sessione, Claude Code nella stessa app, con lo stesso modello. Per cercare il motivo dei deploy falliti abbiamo usato anche Codex (OpenAI), chiamato da Claude Code: ha letto i log dei run senza modificare niente.
- **Cosa ha fatto Claude:** ha guidato il brainstorming con una domanda alla volta, ha cercato e letto le fonti sul web, ha proposto struttura, tono e organizzazione della pipeline, ha scritto i testi, il codice del sito (HTML e CSS), la pipeline e i file di configurazione, ha disegnato la schermata d'iscrizione e ha provato i controlli nel suo ambiente di lavoro.
- **Revisione (seconda sessione):** Claude Code ha riletto tutto il lavoro e ricontrollato le fonti. Ha trovato una frase che dava per legge una norma non ancora approvata, un prezzo dello SPID non più aggiornato, la versione di Node non fissata nella pipeline e alcune incoerenze fra i documenti, e le ha corrette.
- **Grafica e 3D (seconda sessione):** su nostra richiesta Claude Code ha rifatto la grafica, ridisegnato la schermata d'iscrizione e scritto la scena 3D con Three.js. Ha misurato quanto rallentava la pagina e, visto che Lighthouse scendeva sotto 0,9, ha spostato l'avvio della scena al primo movimento del mouse. Poi, su nostra richiesta, ha aggiunto la chiave e la bilancia 3D e ha misurato di nuovo.
- **Cosa abbiamo deciso noi:** target, messaggio, ostacolo del lettore, pro e contro, azione finale, quali controlli mettere in pipeline e come organizzarli, rifare la grafica, il sito pensato per il computer e il 3D con Three.js. Dove la proposta era di Claude lo abbiamo indicato nella tabella sopra.
- **Come controlliamo i contenuti:** ogni dato ha una fonte. Claude ha riletto le fonti ufficiali (linee guida AgID, delibera AGCOM, Camera dei deputati, Poste Italiane) e ha segnalato dove i fatti non reggevano. Prima di consegnare ricontrolliamo i punti segnati nell'ultima sezione.
- **Regola che seguiamo:** usiamo solo ciò che sappiamo spiegare. Ogni riga della pipeline e del codice delle scene 3D (`src/scena-3d/`) ha un commento in italiano e la spiegazione sta in questo README. Three.js è una libreria esterna: spieghiamo cosa le chiediamo di fare, non come funziona al suo interno.

### Prompt principali (le nostre parole)

1. "prima di tutto dovremo fare una fase di brainstorming su vari punti che ci sono scritti sul file, per poi passare alla creazione (che farai tu) del codice per un sito."
2. "un ragazzo 15-16 anni, che normalmente va a scuola e usa i social normalmente e giornalmente. su spid e cie non sa molto, ma sui social si"
3. "prima di tutto capire cosa è spid e cie. poi si potrebbe pensare anche ad una spiegazione molto semplice su perche dobbiamo usarli"
4. "al posto del perche dobbiamo usarli mettiamo una parte pro vs contro, anche visiva."
5. "la cosa su cui ci dobbiamo focalizzare maggiormente sono i contenuti, non la bellezza estetica (per ora)"
6. "devono esserci tutte, saranno anche cose abbastanza complicate ma voglio prendere un buon voto quindi ci devono essere tutte."
7. "il profe ha detto che noi dobbiamo convincere il lettore; gli ho chiesto chiarimenti, possiamo fare propaganda."
8. "va bene focalizzarci su ciò che è vero, ma dobbiamo cmq tenere i pro e i contro da mostrare all'utente"
9. "molto semplicemente tu devi mettere il giorno, mese e anno di quando sei nato, ma non c'è nessun controllo, quindi io posso tranquillamente dire di essere nato nel 2019 come nel 1998; non vengono chiesti documenti di identità o altro"
10. "possiamo metterle entrambe no? mettiamo all'inizio la storia della carta d'identità e sotto come secondo punto a favore della nostra tesi il fatto della chiave"
11. "io punterei sulla migliore, ma analizziamo anche il fattore difficoltà"
12. "ora partiamo con la creazione del sito. crea una cartella sul desktop chiamata lavoro_ed_civica e li dentro metti dentro tutto, partendo dal readme e finendo con il sito completo."
13. "analizza il lavoro dentro questa cartella e dimmi cosa trovi"
14. "allora, si correggi tutti i punti che sono da correggere ma poi bisogna cambiare la grafica del sito […]"
15. "questo è il link della repo di github, quando hai fatto tutto pusha […]"
16. "io voglio che sia bello visivamente, come i siti che di solito fai tu, quindi per ora ti do io il via libera per renderlo bello visivamente secondo i tuoi standard predefiniti"
17. "dopo io voglio implementare oltre a javascript anche elementi in 3D, effetti, animazioni e il resto, se c'è qualcosa che lo blocca dimmelo e vediamo se si può aggirare o toglierlo"
18. "non devi adattarlo per un telefono fallo per pc"
19. "lo stile 3D cercalo in questa pagina: https://threeui.com/landing-pages/folvra qua dentro hai tantissime fonti d'ispirazione dove guardare"
20. "allora eccpo i punti che mi piacciono e i punti che andrei a migliorare graficamente: all'inizio la scritta 1998 in nero con lo sfondo giallo è orribile […] nella sezione come si usa, i riquadri a sinistra che scendono con la pagina non mi piacciono […]"
21. "togli la sottolineatura e lascia il colore giallo per ora"
22. "perche non ci sono elementi in 3D fatti con js o con gli altri enti?"
23. "Sì, aggiungili"
24. "quello che tu devi capire è che questo sito viene aperto da un pc e non da un telefono, quindi tutte quelle animazioni non si vedono da pc"
25. "perche la prima va e le altre no? collegati con codex e fallo lavorare sulla ricerca del motivo, tu invece lavora su come risolvere quel motivo"
26. "non c'è modo di sistemarli?" (riferito ai run rimasti rossi)

## Fonti consultate

Le fonti con il segno (sito) compaiono anche come link nella pagina.

- (sito) Differenze tra SPID e CIE: https://focus.namirial.com/it/differenza-tra-spid-e-carta-di-dentita-elettronica/
- (sito) SPID per minori, linee guida AgID: https://www.agid.gov.it/sites/agid/files/2024-06/linee_guida_operative_fruizione_spid_minori_0.pdf
- (sito) SPID per minori, guida: https://www.pmi.it/card/spid-per-i-minori-come-attivarlo-e-a-cosa-serve
- (sito) Costi dello SPID nel 2026: https://www.pmi.it/pubblica-amministrazione/servizi-online/472501/spid-gratis-e-a-pagamento-prezzi-degli-operatori-a-confronto.html
- (sito) Costi di PosteID: https://www.poste.it/posteid/posteid-costi-del-servizio
- (sito) Dati registrati a ogni accesso: https://www.fastweb.it/fastweb-plus/digital-magazine/quali-dati-vengono-tracciati-quando-si-accede-con-spid/
- (sito) Phishing contro gli utenti SPID: https://www.cybersecurity360.it/nuove-minacce/allarme-truffe-nuove-campagne-di-phishing-spid-analisi-delle-tecniche-e-dei-rischi/
- (sito) Truffa del doppio SPID: https://www.altroconsumo.it/soldi/truffe/news/truffa-doppio-spid
- (sito) Età dichiarata all'iscrizione: https://riviste.unimi.it/index.php/sociologiadeldiritto/article/download/30050/24911/88167
- (sito) Regole AGCOM sulla verifica dell'età, delibera 96/25/CONS, allegato B: https://www.agcom.it/sites/default/files/media/allegato/2025/Allegato%20B%20-%20delibera%2096-25-CONS.pdf
- (sito) Decreto-legge 190/2026 e articolo 7-bis sui social: https://temi.camera.it/leg19/provvedimento/d-l-190-2026-disposizioni-urgenti-in-materia-di-sicurezza-pubblica-e-contrasto-alla-criminalit-minorile-1.html
- (sito) App europea di verifica dell'età: https://www.open.online/2026/04/15/verifica-eta-minori-app-ue-von-der-leyen/
- (sito) Il dibattito su proteggere i minori e identificare tutti: https://www.agendadigitale.eu/sicurezza/proteggere-i-minori-o-identificare-tutti-il-dilemma-delleta-digitale/
- (sito) App IO e minorenni dai 14 anni: https://www.punto-informatico.it/app-io-minorenni-accesso-14-anni-verifica-eta/
- Ispirazione per lo stile 3D (solo idee, nessun codice o immagine copiati): https://threeui.com/landing-pages/folvra
- Three.js, la libreria delle scene 3D (licenza MIT): https://threejs.org
- Consultata per la verifica: sintesi delle linee guida AgID su notifiche e poteri del genitore: https://www.agendadigitale.eu/cittadinanza-digitale/identita-digitale/spid-per-i-minori-come-farlo-tutto-quello-che-ce-da-sapere/

## Da ricontrollare prima della presentazione

- **Decreto-legge 190/2026.** Il sito dice che al 10 dicembre 2026 è all'esame della Camera. Dal 9 dicembre il testo è nell'Aula della Camera, poi passa al Senato, e va convertito entro il 21 dicembre. La frase quindi diventerà vecchia prima della presentazione: da rileggere sulla pagina della Camera il giorno prima e da aggiornare, anche il condizionale se il testo diventa legge.
- **Costi dei gestori.** PMI.it, aggiornato al 26 novembre 2026, elenca sei gestori senza canone (Sielte, Lepida, EtnaID, Intesi Group, ID InfoCamere, TIM ID) e cinque a pagamento da 5,98 a 12,19 euro l'anno (Aruba, InfoCert, Poste, Register.it, Namirial). TeamSystem esce dallo SPID il 17 dicembre 2026. I prezzi cambiano spesso: da rileggere sul listino.
- **Pagina della rivista dell'Università di Milano.** Si apre da browser, ma ai programmi mostra una pagina anti-bot con risposta 200. Quindi `lychee` la dà per buona anche senza vedere l'articolo. Da rileggere a mano la frase sull'età dichiarata.
- **Run su GitHub.** Al primo run `lychee` e Lighthouse sono passati. Se in un run successivo i punteggi oscillano troppo, la soglia si abbassa in `lighthouserc.json` e si annota qui il motivo. Il sito pubblicato si apre dall'11-12-2026.
- **Scene 3D sul computer della presentazione.** Partono al primo movimento del mouse e solo con una scheda grafica e uno schermo largo. Da provare prima sul computer della scuola: se le scene non compaiono, il sito resta completo senza.
