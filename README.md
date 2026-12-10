# Identità digitale: un sito per ragazzi di 15-16 anni
 
Progetto di Educazione Civica e TPSIT. Costruiamo un sito che spiega SPID e CIE a chi usa i social ogni giorno e lo pubblichiamo su GitHub Pages con una pipeline GitHub Actions. La pipeline controlla il sito prima del deploy e blocca la pubblicazione se un controllo fallisce.
 
**Stato del lavoro al 10-12-2026:** brainstorming e contenuti chiusi. Sito e pipeline sono in costruzione. Il link al sito pubblicato comparirà qui quando la pipeline sarà attiva, e questo README si completerà con la spiegazione di ogni controllo.
 
## Target e messaggio chiave
 
- **Target:** un ragazzo di 15-16 anni che va a scuola e usa i social ogni giorno. Sui social si muove bene, su SPID e CIE sa poco. Non sa come si usano né perché.
- **Messaggio chiave:** "Oggi basta una data falsa per entrare. L'identità digitale è il modo per provare l'età davvero, e puoi prepararti da ora."
- **Azione finale:** "Parlane con i tuoi genitori: lo SPID per minori si chiede insieme a loro."
- **Tono:** seconda persona singolare, frasi corte, esempi dalla vita sui social, ironia leggera e niente slang forzato. Ogni dato ha la fonte accanto e i termini tecnici si spiegano alla prima comparsa.
 
## Perché abbiamo scelto così
 
- **Si parte da un gesto che il target conosce.** Quando ci si iscrive a un social si scrive la data di nascita e nessuno la controlla. Dichiarare l'età da soli è il metodo più diffuso e un minore lo falsifica senza difficoltà. Il sito apre con questa scena.
- **Il sito vuole convincere, e il docente ci ha chiarito a voce che si può fare.** Un sito che convince mostra anche i contro, perché un contro nascosto si scopre in fretta e toglie credibilità. Ogni contro riceve una risposta onesta e nessuno viene minimizzato.
- **La tesi poggia su fatti verificati.** Durante la verifica delle fonti abbiamo corretto due nostre idee. La CIE gratuita non è una risposta al costo per un minorenne, perché per i minori le credenziali CIE valgono solo per le scuole. Un anno di nascita che renderebbe sotto i 13 anni probabilmente viene fermato dalla piattaforma, quindi l'esempio usa un anno da adulto.
- **Una pagina sola, in cinque sezioni.** Si legge bene da telefono e ogni controllo della pipeline lavora su un solo file.
- **Prima i contenuti, poi la grafica.** L'aspetto si decide dopo che i testi sono chiusi.
 
## Struttura del sito
 
1. **Apertura:** "Hai 15 anni. Scrivi 1998 e, per un social, sei un adulto. Nessun documento. Nessun controllo."
2. **Cosa sono SPID e CIE:** la carta d'identità per internet, poi l'immagine della chiave che apre molte porte.
3. **Come si usano a 15-16 anni:** cinque passaggi con un genitore, cosa si fa oggi con lo SPID, quanto costa e un riquadro "Attenzione a..." su phishing, doppio SPID e rischi della chiave unica.
4. **Pro e contro**, accostati riga per riga.
5. **Chiusura** con l'azione finale e l'elenco delle fonti.
 
### Il confronto
 
| Pro | Contro |
| --- | --- |
| Una chiave, molti servizi | Costi: il canone dipende dal gestore |
| Far rispettare i limiti d'età | Sotto i 18 anni servono i genitori |
| Prova dell'età senza consegnare l'identità | Il dubbio sulla privacy: proteggere i minori o identificare tutti? |
 
## Come abbiamo lavorato: il brainstorming
 
Abbiamo discusso con Claude un punto alla volta, partendo dai cinque punti della traccia (target, messaggio, tono, formato, azione finale). Ogni decisione indica chi l'ha presa.
 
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
 
## La pipeline (in costruzione)
 
Inseriremo tutti e otto i controlli della traccia prima della pubblicazione. Se uno fallisce, il sito non viene pubblicato.
 
```mermaid
flowchart LR
    S[controlli-sorgente] --> D[deploy]
    B[build] --> Q[qualita]
    Q --> D
```
 
| Controllo | Quando | Cosa blocca |
| --- | --- | --- |
| Segnaposto (`grep`) | sul sorgente | "Lorem ipsum" o "TODO" rimasti nell'HTML |
| Validazione HTML (`html-validate`) | sul sorgente | HTML con errori |
| Link rotti (`lychee`) | sul sorgente | link che non rispondono |
| Peso delle immagini (`find`) | sul sorgente | immagini jpg o png sopra i 500 KB |
| Data e commit nel footer (`sed`) | nella build | segnaposto non sostituiti |
| Minificazione (`html-minifier-terser`) | nella build | HTML compresso non prodotto |
| Accessibilità (`pa11y-ci`) | sul sito compilato | errori di accessibilità |
| Punteggio Lighthouse (`@lhci/cli`) | sul sito compilato | punteggio sotto la soglia scelta |
 
La traccia chiede di spiegare ogni riga a voce. Per questo la pipeline avrà commenti in italiano e ogni controllo sarà provato nel caso di fallimento, per vederlo diventare rosso e poi verde. Qui aggiungeremo la spiegazione di ogni passaggio e il motivo della scelta.
 
## Uso dell'intelligenza artificiale
 
- **Strumento:** Claude (Anthropic, modello Sonnet 5.5), in chat su claude.ai.
- **Cosa ha fatto Claude:** ha guidato il brainstorming con una domanda alla volta, ha cercato fonti sul web, ha proposto struttura, tono e organizzazione della pipeline e ha scritto le bozze dei testi. Scriverà anche il codice del sito e della pipeline e ce lo spiegherà riga per riga.
- **Cosa abbiamo deciso noi:** target, messaggio, ostacolo del lettore, pro e contro, azione finale, quali controlli mettere in pipeline e come organizzarli. Dove la proposta era di Claude lo abbiamo indicato nella tabella sopra.
- **Come controlliamo i contenuti:** ogni dato ha una fonte, e Claude ha segnalato dove i fatti non reggevano, come nei due esempi sopra. Prima di pubblicare ricontrolleremo i punti segnati qui sotto.
- **Regola che seguiamo:** usiamo solo ciò che sappiamo spiegare.
 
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
 
## Fonti consultate
 
- Differenze tra SPID e CIE: https://focus.namirial.com/it/differenza-tra-spid-e-carta-di-dentita-elettronica/
- SPID per minori, linee guida AgID: https://www.agid.gov.it/sites/agid/files/2024-06/linee_guida_operative_fruizione_spid_minori_0.pdf
- SPID per minori, guida: https://www.pmi.it/card/spid-per-i-minori-come-attivarlo-e-a-cosa-serve
- Costi dello SPID nel 2026: https://www.pmi.it/?p=472501
- Costi di PosteID: https://www.poste.it/posteid/posteid-costi-del-servizio
- Dati registrati a ogni accesso: https://www.fastweb.it/fastweb-plus/digital-magazine/quali-dati-vengono-tracciati-quando-si-accede-con-spid/
- Phishing contro gli utenti SPID: https://www.cybersecurity360.it/nuove-minacce/allarme-truffe-nuove-campagne-di-phishing-spid-analisi-delle-tecniche-e-dei-rischi/
- Truffa del doppio SPID: https://www.altroconsumo.it/hi-tech/internet-telefono/news/truffa-doppio-spid
- Età dichiarata all'iscrizione: https://riviste.unimi.it/index.php/sociologiadeldiritto/article/download/30050/24911/88167
- Regole AGCOM sulla verifica dell'età, delibera 96/25/CONS, allegato B: https://www.agcom.it/sites/default/files/media/allegato/2025/Allegato%20B%20-%20delibera%2096-25-CONS.pdf
- Social e minori nel decreto-legge 22 ottobre 2026 n. 190: https://www.agendadigitale.eu/?p=290571
- App europea di verifica dell'età: https://www.open.online/2026/04/15/verifica-eta-minori-app-ue-von-der-leyen/
- Il dibattito su proteggere i minori e identificare tutti: https://www.agendadigitale.eu/sicurezza/proteggere-i-minori-o-identificare-tutti-il-dilemma-delleta-digitale/
- App IO e minorenni dai 14 anni: https://www.punto-informatico.it/app-io-minorenni-accesso-14-anni-verifica-eta/
 
## Da ricontrollare prima della pubblicazione
 
- Testo ufficiale del decreto-legge n. 190 del 2026 e stato degli emendamenti sulle soglie d'età, perché le fonti riportano 13, 15 e 16 anni.
- Elenco dei gestori SPID senza canone e relativi costi, che cambiano nel tempo.
- Passaggi dello SPID per minori sul sito di un gestore, preso come esempio.
 
