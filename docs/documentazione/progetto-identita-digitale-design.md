# Documento di progetto: sito sull'identità digitale

Data: 10-12-2026. Stato: approvato da Guidi il 10-12-2026 con "partiamo con la creazione del sito". I testi del sito seguono poi le correzioni descritte nelle fasi 2 e 3 del diario-progetto.md.

Aggiornamento del 15-12-2026: su richiesta di Guidi il sito è stato rifatto (fase 6 del diario). È responsive, ha un solo sfondo animato, porte, pop-up e un quiz, e non ha più il piè di pagina. La struttura di oggi è descritta nel README; qui resta il progetto iniziale.

## Intento e perché

Consegna di Educazione Civica e TPSIT. Guidi costruisce un sito che convince un ragazzo di 15-16 anni che l'identità digitale (SPID e CIE) è un modo migliore di provare l'età online rispetto alla data dichiarata da soli. Il sito si pubblica su GitHub Pages tramite una pipeline GitHub Actions con otto controlli prima del deploy.

Il prof ha chiarito a voce che il lettore va convinto e che si può fare propaganda. La traccia scritta chiede comunque pro e contro presenti e corretti e contenuti verificati, e la griglia valuta questi punti. Guidi presenta il lavoro la settimana del 14-12-2026 e può essere interrogato a voce su qualsiasi riga della pipeline.

Messaggio chiave: "Oggi basta una data falsa per entrare. L'identità digitale è il modo per provare l'età davvero, e puoi prepararti da ora."
Azione finale: "Parlane con i tuoi genitori: lo SPID per minori si chiede insieme a loro."

## Target e tono

- Target (scelta di Guidi): ragazzo di 15-16 anni, scuola, social ogni giorno, poca conoscenza di SPID e CIE. L'ostacolo che il sito rimuove: non sa come si usano né perché.
- Tono (approvato da Guidi): seconda persona singolare, frasi corte, esempi dalla vita sui social, ironia leggera senza slang forzato, niente predica, ogni dato con la fonte accanto, termini tecnici spiegati alla prima comparsa.

## Obiettivi, non-obiettivi, anti-obiettivi

Obiettivi
- Sito in una pagina con contenuti completi e verificati.
- Pipeline con tutti e otto i controlli della tabella della traccia. Se uno fallisce il deploy non parte.
- README che spiega scelte comunicative, pipeline e uso dell'IA con i prompt principali.
- Ogni controllo visto fallire e poi passare, con la prova descritta nel README.

Non-obiettivi
- Aggiornare il sito dopo la consegna (scelta di Guidi).
- Framework, più pagine, backend.
- JavaScript. Aggiornamento del 10-12-2026: Guidi ha deciso di aggiungere una scena 3D con Three.js, quindi il sito ora ha JavaScript. I contenuti restano tutti nell'HTML e il sito funziona anche senza.
- Guida completa alla CIE o allo SPID per adulti.

Anti-obiettivi (il lavoro fallisce anche se funziona)
- Un dato falso o non verificato.
- Un contro minimizzato o sparito.
- Una riga di pipeline che Guidi non sa spiegare.
- Un controllo che passa a vuoto perché il sito non contiene nulla da controllare.
- Un tono da predica o con slang finto.

## Vincoli

- Repository GitHub pubblico, sito su GitHub Pages con origine "GitHub Actions" (impostazione manuale di Guidi nelle Impostazioni del repository).
- Consegna: link al repository, link al sito, README con target e messaggio, passaggi di pipeline, strumenti di IA e prompt.
- Commenti nel codice in italiano. Soluzioni semplici, nessuna funzione non richiesta.
- La rete dell'ambiente di lavoro è limitata: link esterni e Lighthouse potrebbero non essere provabili qui e verranno provati al primo push.

## Approcci considerati

Sito. Una pagina contro più pagine. Scelta una pagina: si legge bene da telefono, i controlli lavorano su un solo file e ogni riga resta spiegabile.

Pipeline (scelta di Guidi, consigliata da Claude la partenza da C):
- A. Un job lineare. Semplice, ma controllo e pubblicazione non sono separati in modo visibile.
- C. Due job, `verifica` e `deploy` con `needs`. Un solo concetto in più, blocco del deploy visibile.
- B. Quattro job: `controlli-sorgente` e `build` in parallelo, `qualita` dopo `build`, `deploy` dopo `controlli-sorgente` e `qualita`. Più difficile, con grafo visibile e parallelismo.

Scelta: B, costruita partendo da una C funzionante. C resta salvata come ripiego se Guidi non padroneggia B prima della consegna.

Motivo per cui conviene: la griglia valuta pipeline funzionante, blocco del deploy e spiegazione, non la difficoltà in sé. B aggiunge valore solo se Guidi la sa difendere a voce.

## Struttura del sito (una pagina)

1. Apertura: "Hai 15 anni. Scrivi 1998 e, per un social, sei un adulto. Nessun documento. Nessun controllo." Gancio: in Parlamento si discute di cambiarlo, riguarda la sua età. Immagine PNG di una schermata generica di iscrizione, senza marchi, con testo alternativo.
2. Cosa sono SPID e CIE: carta d'identità per internet, poi la chiave. SPID come identità digitale data da un gestore autorizzato, senza forma fisica. CIE come carta d'identità elettronica con chip e PIN.
3. Come si usano (15-16 anni): cinque passaggi con un genitore, cosa si fa oggi (fascicolo sanitario, INPS, punti patente ciclomotori, piattaforme studenti, nessun servizio social), costi (dipende dal gestore, Poste gratuito per minorenni, sei gestori senza canone, costo possibile ai 18 anni presso gestori a pagamento), riquadro "Attenzione a..." con phishing, doppio SPID e una chiave sola che apre tutto.
4. Confronto pro e contro, tre righe accostate: una chiave molti servizi contro costi; far rispettare i limiti d'età contro genitori obbligatori sotto i 18 anni; prova dell'età senza consegnare l'identità contro il dubbio sulla privacy (proteggere i minori o identificare tutti). Ogni contro riceve una risposta onesta, mai una cancellazione.
5. Chiusura con l'azione finale.
6. Fonti: ogni dato citato con link, preferendo fonti istituzionali.
7. Piè di pagina con `__DATA__` e `__COMMIT__`, sostituiti dalla pipeline.

I testi di dettaglio approvati da Guidi stanno nel diario. L'apertura non è stata contestata ma non ha avuto approvazione esplicita.

## Pipeline

Ordine dei job: `controlli-sorgente` e `build` partono insieme. `qualita` aspetta `build`. `deploy` aspetta `controlli-sorgente` e `qualita`.

| # | Controllo | Job | Strumento | Fallisce quando |
|---|-----------|-----|-----------|-----------------|
| 1 | Segnaposto | controlli-sorgente | `grep` su "Lorem ipsum" e "TODO" | trova il testo in un file html |
| 3 | Validazione HTML | controlli-sorgente | `html-validate` | l'HTML ha errori |
| 4 | Link rotti | controlli-sorgente | `lychee` | un link non risponde |
| 5 | Peso immagini | controlli-sorgente | `find -size +500k` su jpg, png | un'immagine supera 500 KB |
| 2 | Data e commit (nel footer fino al 15-12-2026, ora in un tag `<meta>`) | build | `sed` su `__DATA__` e `__COMMIT__` | il segnaposto manca dopo la sostituzione |
| 6 | Minificazione | build | `html-minifier-terser` verso `dist/` | il comando fallisce |
| 7 | Accessibilità | qualita | `pa11y-ci` su `dist/` | un errore di accessibilità |
| 8 | Lighthouse | qualita | `@lhci/cli autorun` su `dist/` | un punteggio sotto soglia |

Soglie iniziali di Lighthouse: 0,9 su prestazioni, accessibilità e SEO, da ritarare dopo la prima misura. Scelta di Claude, spiegabile come "alta ma raggiungibile".

Il controllo 2 e il controllo 6 non sono veri controlli in senso stretto, quindi ricevono un controllo di verifica esplicito: dopo `sed` il file non deve contenere `__DATA__` né `__COMMIT__`, e dopo la minificazione `dist/index.html` deve esistere e non essere vuoto. Così anche questi due step possono bloccare il deploy.

Link e configurazione sono lasciati al costruttore: file di configurazione per `html-validate`, `lychee`, `pa11y-ci` e `lighthouserc`, con commenti in italiano.

## Struttura del repository

```
.github/workflows/pages.yml
site/index.html, site/style.css, site/img/*.png
site/js/         (JavaScript compresso: interfaccia e scene 3D con Three.js)
src/interfaccia/ (codice leggibile di sfondo, porte, pop-up, bilance e quiz)
src/scena-3d/    (codice leggibile delle scene 3D)
dist/            (generata dalla pipeline, non versionata)
README.md
configurazioni dei controlli
```

## Fasi

1. Pagina con i contenuti approvati e base grafica pulita, mobile first.
2. Pipeline C funzionante e verde, con ogni controllo provato nel caso di fallimento.
3. Trasformazione in B e spiegazione nel README, con diagramma dei job.
4. Aspetto grafico deciso da Guidi guardando bozze, poi controlli rieseguiti.
5. README finale a partire dal diario.
6. Verifica finale dei fatti sulle fonti ufficiali.

Come è andata la fase 4: Guidi ha dato a Claude il via libera sulla grafica, l'ha voluta pensata per il computer invece che mobile first e ha chiesto una scena 3D. I controlli sono stati rieseguiti dopo.

## Lasciato al costruttore

- Versioni di Node e degli strumenti.
- Come i file passano da `build` a `qualita` e a `deploy` (artefatti), con il vincolo di usare il meccanismo che richiede meno concetti da spiegare.
- Dettagli CSS e testo alternativo dell'immagine.
- Soglie e eccezioni di `lychee` per i siti istituzionali che bloccano i bot, da documentare nel README.

## Scelte di Claude da controllare

- Sito in una pagina, HTML e CSS, senza JavaScript. Superata il 10-12-2026 dalla scelta di Guidi di aggiungere il 3D.
- Immagine PNG generata da Claude, senza marchi.
- Soglie Lighthouse a 0,9.
- Controlli di verifica aggiuntivi per `sed` e minificazione.
- Fasi in quest'ordine, con l'aspetto grafico dopo la pipeline C.

## Da verificare prima di pubblicare

- Testo ufficiale del decreto-legge 22 ottobre 2026 n. 190 e stato degli emendamenti sulle soglie d'età (13, 15, 16 anni secondo fonti diverse).
- Frase "oggi basta una data falsa", già sostenuta da più fonti.
- Elenco dei gestori senza canone e costi, che cambiano nel tempo.
- Passaggi dello SPID per minori sul sito del gestore scelto come esempio.

## Aperto

- Repository GitHub e modo di consegnare i file. Chiuso: il repository è https://github.com/leonardoPagnoncelli/educazione-civica-pagnoncelli_guidi e Claude fa il push dall'account di Guidi, che ha il permesso di scrittura.
- Aspetto grafico: base neutra ora, decisione di Guidi guardando bozze alla fase 4. Lo stile sta tutto in `style.css`, quindi cambiarlo dopo costa poco. Chiuso: Guidi ha chiesto una grafica nuova e ha lasciato a Claude le scelte, con il sito pensato per il computer e una scena 3D.

## Allegato: testi approvati

Apertura (non contestata da Guidi)
```
Hai 15 anni.
Scrivi 1998 e, per un social, sei un adulto.
Nessun documento. Nessun controllo.
In Parlamento si discute di cambiarlo.
Riguarda proprio la tua età.
```

Cosa sono SPID e CIE (approvata da Guidi)
```
Pensa alla carta d'identità, ma per internet.
Provi chi sei senza caricare la foto del documento su ogni sito.
SPID  La tua identità digitale, data da un gestore autorizzato. Non esiste in forma fisica.
CIE   La carta d'identità elettronica: ha un chip e un PIN. È il documento vero, che vale anche online.
E una sola chiave apre molte porte: servizi pubblici e siti privati aderenti, senza ricordare mille password.
```

Come si usano, a 15-16 anni (approvata da Guidi)
```
Da solo non puoi. Lo SPID per minorenni si chiede con un genitore.
1. Un tuo genitore ha già lo SPID? Se no, parte lui. Controllate che il suo gestore offra lo SPID per minori: si chiede allo stesso gestore.
2. Il genitore avvia la richiesta e inserisce i tuoi dati.
3. Il gestore crea un codice di verifica. Il genitore te lo dà di persona.
4. Completi i tuoi passaggi. Hai più di 14 anni, quindi serve anche il tuo consenso ai dati.
5. Fatto. I tuoi genitori possono controllare e fermare le richieste fatte col tuo SPID.
Cosa ci fai oggi: fascicolo sanitario, INPS, punti della patente del motorino, piattaforme per studenti. Per i social ancora niente: la prova dell'età si sta costruendo, e tu parti in anticipo.
Quanto costa: dipende dal gestore. Con Poste i minorenni non pagano. Sei gestori non chiedono canone.
Attenzione a: SMS e mail finti che chiedono le credenziali; il "doppio SPID" con documenti rubati; una chiave sola apre tutto, se la perdi apre tutto.
```

Confronto pro e contro (approvato da Guidi)
```
Una chiave, molti servizi              | Costi: il canone dipende dal gestore
Far rispettare i limiti d'età          | Sotto i 18 anni servono i genitori
Prova dell'età senza consegnare        | Il dubbio sulla privacy: proteggere i minori
l'identità                             | o identificare tutti?
```
