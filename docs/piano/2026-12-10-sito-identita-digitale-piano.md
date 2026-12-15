# Sito sull'identità digitale: piano di implementazione

> **Per chi esegue:** usare superpowers:executing-plans (esecuzione in questa sessione, senza agenti). I passi usano la sintassi `- [ ]` per il tracciamento.

**Obiettivo:** pubblicare su GitHub Pages un sito di una pagina su SPID e CIE, con una pipeline GitHub Actions di quattro job e otto controlli che bloccano il deploy.

**Architettura:** HTML e CSS statici in `site/`. La pipeline si costruisce prima a due job (C, ripiego), poi si trasforma in quattro (B): `controlli-sorgente` e `build` in parallelo, `qualita` dopo `build`, `deploy` dopo `controlli-sorgente` e `qualita`.

**Stack:** HTML5, CSS, GitHub Actions, `html-validate`, `lychee`, `html-minifier-terser`, `pa11y-ci`, `@lhci/cli`, `grep`, `sed`, `find`.

**Documento di progetto:** `docs/documentazione/progetto-identita-digitale-design.md` (testi approvati nell'allegato).

## Come è andata (aggiunto il 10-12-2026, nella revisione)

Il piano è stato eseguito il 10-12-2026. Le caselle qui sotto non sono state spuntate durante il lavoro, quindi restano vuote: quello che è stato fatto è descritto nel README e nel diario. Differenze tra il piano e il lavoro finito:

- il confronto pro e contro è fatto con riquadri affiancati, non con una tabella, e i riquadri si impilano sotto i 48rem (768 px);
- non c'è una sezione `fonti`: ogni fonte sta accanto al dato che sostiene;
- il ripiego è salvato come `docs/ripiego/pages-C-due-job.yml`;
- il controllo dei segnaposto usa anche `-w` (parola intera), così "metodo" non conta come "todo";
- prove di fallimento: per la minificazione è stato svuotato `site/index.html`, per Lighthouse sono stati tolti titolo e descrizione;
- il push dall'ambiente di Claude è stato rifiutato (403);
- nella revisione sono stati aggiunti Node 24 con `setup-node` e i permessi di pubblicazione dati solo al job `deploy`;
- l'aspetto grafico non è stato approvato ed è stato rifatto, pensato per il computer invece che mobile first (scelta di Guidi);
- su richiesta di Guidi il sito ha ora JavaScript: una scena 3D con Three.js che parte al primo movimento del mouse. Il vincolo "nessun JavaScript" qui sotto vale per il piano originale;
- Lighthouse usa le impostazioni da computer e il controllo dei segnaposto guarda anche `src`.
- il pacchetto per Pages si prepara alla fine del job `qualita` e non nel job `deploy`, che lo pubblica soltanto: al primo run su GitHub, prepararlo e pubblicarlo nello stesso job ha fatto fallire `deploy-pages`;
- il 15-12-2026 il sito è stato rifatto su richiesta di Guidi: di nuovo responsive, con sfondo animato, porte, pop-up e quiz. Il footer non c'è più: data e commit stanno in un tag `<meta>`.

## Vincoli globali

- Una sola pagina, nessun JavaScript, nessun framework, mobile first.
- Testi approvati da Guidi nell'allegato del documento di progetto: non cambiarne il senso. Ogni dato con la fonte accanto.
- Messaggio: "Oggi basta una data falsa per entrare. L'identità digitale è il modo per provare l'età davvero, e puoi prepararti da ora." Azione finale: "Parlane con i tuoi genitori: lo SPID per minori si chiede insieme a loro."
- Tono: seconda persona singolare, frasi corte, nessuna predica, niente slang forzato. Nessun trattino lungo nei testi.
- Pro e contro entrambi visibili e corretti. Nessun dato non verificato.
- Una sola immagine PNG sotto 500 KB, senza marchi, con testo alternativo.
- Footer con `__DATA__` e `__COMMIT__` nel sorgente, sostituiti dalla pipeline.
- Commenti in italiano nel workflow e nei file di configurazione. Ogni riga della pipeline deve essere spiegabile a voce.
- Soglie Lighthouse iniziali 0,9 su prestazioni, accessibilità e SEO, da ritarare dopo la prima misura.
- Il deploy parte solo da `main`. Permessi minimi: `contents: read`, `pages: write`, `id-token: write`.

## Revisione mirata

Condizioni che il documento di progetto non nomina e che possono rompere il lavoro. Ognuna ha un test nel task indicato.

1. Siti istituzionali che rispondono 403 o 429 ai robot: `lychee` accetta quei codici e segnala solo 404, errori DNS e timeout (Task 3).
2. Immagini in formati diversi da PNG (jpg, jpeg, webp) caricate in futuro: il controllo peso le copre tutte (Task 3).
3. Segnaposto in minuscolo ("todo"): `grep -i` (Task 3).
4. La minificazione toglie o rovina attributi essenziali (`lang`, `alt`, `viewport`): `pa11y` e Lighthouse girano su `dist/`, non sul sorgente (Task 4).
5. Punteggi Lighthouse che oscillano tra due esecuzioni: `numberOfRuns` a 3 e mediana (Task 3).

## Struttura dei file

| File | Compito |
|------|---------|
| `site/index.html` | Contenuti, struttura, footer con segnaposto |
| `site/style.css` | Tutto l'aspetto grafico |
| `site/img/schermata-iscrizione.png` | Immagine dell'apertura |
| `.github/workflows/pages.yml` | Pipeline |
| `.htmlvalidate.json` | Regole di `html-validate` |
| `lychee.toml` | Opzioni di `lychee` |
| `.pa11yci.json` | Opzioni di `pa11y-ci` (browser, standard) |
| `lighthouserc.json` | Soglie di Lighthouse |
| `README.md` | Spiegazione per il prof |
| `.gitignore` | Esclude `dist/` e `node_modules/` |

## Task 1: Cartella sul Desktop e documenti

**File:** `~/Desktop/lavoro_ed_civica/` con `README.md`, `docs/documentazione/` (progetto, diario), `docs/piano/` (questo piano).

- [ ] Creare la cartella sul Desktop e copiarci README, progetto, diario e piano.
- [ ] Verifica: `ls` della cartella mostra i quattro file.

## Task 2: Pagina e stile

**File:** crea `site/index.html`, `site/style.css`, `site/img/schermata-iscrizione.png`.

**Produce:** un `index.html` con `lang="it"`, titolo e descrizione, sezioni con id `apertura`, `cosa-sono`, `come-si-usano`, `confronto`, `chiusura`, `fonti`, e un `<footer>` con le stringhe `__DATA__` e `__COMMIT__`.

- [ ] Generare il PNG (schermata generica con data di nascita 1998) sotto 500 KB.
- [ ] Scrivere `index.html` con i testi approvati. Il confronto è una tabella a tre righe e due colonne (pro, contro), con didascalia e intestazioni di colonna.
- [ ] Scrivere `style.css`, usando la skill `frontend-design`: tipografia di sistema, contrasto AA, tabella che diventa lista sotto 600 px.
- [ ] Verifica: `npx html-validate site/index.html` esce con 0. Screenshot a 390 px e 1280 px, mostrati a Guidi.

## Task 3: Pipeline C (due job) con gli otto controlli

**File:** crea `.github/workflows/pages.yml`, `.htmlvalidate.json`, `lychee.toml`, `.pa11yci.json`, `lighthouserc.json`, `.gitignore`.

**Interfaccia:** job `verifica` (tutti i controlli e la build in `dist/`, che carica come artefatto Pages) e job `deploy` con `needs: verifica`.

- [ ] Scrivere i passi nell'ordine: segnaposto (`grep -rniE "lorem ipsum|todo" site --include=*.html`), validazione, link, peso immagini (`find site -type f \( -name "*.png" -o -name "*.jpg" -o -name "*.jpeg" -o -name "*.webp" \) -size +500k`), `sed` su data e commit con verifica che i segnaposto siano spariti, minificazione verso `dist/` con verifica che `dist/index.html` non sia vuoto, `pa11y-ci`, Lighthouse.
- [ ] Per ogni controllo, provare il fallimento in locale e annotare il comando e l'esito:
  - segnaposto: aggiungere "Lorem ipsum" a una copia dell'HTML, atteso exit 1;
  - html-validate: togliere `alt` all'immagine, atteso exit 1;
  - lychee: un link a un file inesistente, atteso exit 2 (provato con `--offline`; i link esterni si provano al primo push);
  - peso: un PNG da 600 KB, atteso exit 1;
  - sed: un segnaposto scritto diversamente, atteso exit 1;
  - minificazione: un file sorgente assente, atteso exit 1;
  - pa11y: testo grigio chiaro su bianco, atteso exit 2;
  - Lighthouse: soglia 1 su una pagina con immagine non ottimizzata o `lang` assente, atteso exit 1.
- [ ] Verifica: tutti gli otto controlli passano sul sito vero in locale.

## Task 4: Trasformazione in B (quattro job)

**Modifica:** `.github/workflows/pages.yml`. Salvare prima la versione C come `docs/ripiego/pages-C.yml`.

**Interfaccia:** `controlli-sorgente` (controlli 1, 3, 4, 5), `build` (controlli 2 e 6, carica l'artefatto `sito`), `qualita` (`needs: build`, scarica `sito`, controlli 7 e 8), `deploy` (`needs: [controlli-sorgente, qualita]`, scarica `sito`, `upload-pages-artifact`, `deploy-pages`). Meccanismo scelto per passare i file: `upload-artifact` e `download-artifact`.

- [ ] Spostare i passi nei job indicati. Controllare con un parser YAML che `needs` formi il grafo previsto.
- [ ] Verifica: lo YAML è valido (PyYAML), e i comandi di ogni job funzionano se eseguiti in sequenza in locale partendo da una cartella pulita.

## Task 5: README e verifica finale

**Modifica:** `README.md`.

- [ ] Sostituire la sezione "pipeline in costruzione" con: diagramma dei quattro job, tabella degli otto controlli (cosa controlla, perché, come provocare il fallimento, esito della prova), motivazione dell'ordine dei job, pezzi da ricontrollare al primo push.
- [ ] Aggiornare "Stato del lavoro", la tabella delle decisioni e il registro dei prompt.
- [ ] Rileggere ogni dato del sito sulle fonti e correggere la sezione "Da ricontrollare".
- [ ] Copiare l'albero finale in `~/Desktop/lavoro_ed_civica/`, fare commit locale e provare il push.
- [ ] Verifica: `diff -r` tra repo e cartella del Desktop non mostra differenze (esclusi `.git`, `node_modules`, `dist`).
