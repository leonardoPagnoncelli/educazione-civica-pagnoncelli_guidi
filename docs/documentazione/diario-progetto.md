# Diario del progetto: sito sull'identità digitale

Appunti di lavoro per il README. Ultimo aggiornamento: 15-12-2026 (fase 6, nuova versione del sito).
Regola del diario: ogni decisione indica chi l'ha presa (Guidi o proposta di Claude approvata da Guidi), perché la valutazione guarda le scelte dello studente.

## Strumenti di IA usati

- Claude (Anthropic, modello Opus 5.5), nell'app Claude per computer. Correzione della fase 3: prima qui c'era scritto "Sonnet 5.5, in chat su claude.ai", che non era esatto.
- Fasi 1 e 2: brainstorming guidato sui punti della consegna, ricerca di fonti sul web, scrittura dei testi, del codice del sito e della pipeline GitHub Actions.
- Fase 3: Claude Code, nella stessa app e con lo stesso modello, per la revisione di tutto il lavoro e le correzioni.
- Fase 4: Claude Code, stessa sessione, per la nuova grafica, la scena 3D con Three.js, i controlli rieseguiti e il push.
- Fase 5: Claude Code, stessa sessione, per i ritocchi grafici chiesti da Guidi e due nuove scene 3D.
- 11-12-2026: Codex (OpenAI), chiamato da Claude Code su richiesta di Guidi, per cercare nei log il motivo dei deploy falliti. Solo lettura, nessun file modificato.
- Fase 6 (15-12-2026): Claude Code e ChatGPT (modello gpt-6.2-sol, usato con Codex), insieme, su richiesta di Guidi.

## Prompt principali di Guidi

1. Invio della consegna in formato .md con la richiesta di fare prima una fase di brainstorming sui punti del file e poi passare alla creazione del codice del sito, scritto da Claude.
2. Risposta sul target: un ragazzo di 15-16 anni che va a scuola e usa i social ogni giorno. Su SPID e CIE non sa molto, sui social sì.
3. Risposta sul messaggio: prima di tutto capire cosa sono SPID e CIE, poi una spiegazione molto semplice sul perché usarli.
4. Correzione di Guidi dopo il consiglio di Claude: al posto di "perché dobbiamo usarli" ci sarà una parte pro vs contro, anche visiva.
5. Risposta sull'ostacolo del target: il ragazzo non ha dimestichezza con SPID e CIE, non sa come si usano e perché usarli.
6. Indicazione di metodo: concentrarsi prima sui contenuti, lasciare la grafica a dopo che i contenuti sono completi.
7. Richiesta di tenere traccia di tutto per il README: brainstorming, punti analizzati e modo in cui Guidi ha usato l'IA.

## Fase 1: brainstorming dei punti della Parte 1 (10-12-2026)

### Punto 1: il target
- Domanda di Claude: chi apre il sito, con una persona reale in mente.
- Risposta di Guidi: ragazzo di 15-16 anni, scuola, social ogni giorno, poca conoscenza di SPID e CIE.
- Decisione di Guidi: questo è il target.
- Proposta di Claude, approvata da Guidi: usare i social, che il ragazzo conosce, come ingresso al tema.

### Punto 2: il messaggio chiave
- Risposta di Guidi: capire cosa sono SPID e CIE, poi capire a cosa servono.
- Consiglio di Claude: "perché dobbiamo usarli" sposta il sito da una parte, mentre la consegna chiede pro e contro entrambi presenti e corretti.
- Decisione di Guidi: sostituire quella parte con un confronto pro vs contro, anche visivo.

### Punto 3: ostacolo del target e struttura
- Guidi: il ragazzo esita perché non sa come si usano e a che servono.
- Proposta di Claude, approvata da Guidi ("mi piace a livello di contenuto e va bene così"): aggiungere una sezione "come si usano".
- Struttura della pagina concordata:
  1. Apertura legata ai suoi social
  2. Cosa sono SPID e CIE
  3. Come si usano
  4. Pro vs contro (visivo)
  5. Chiusura con un'azione

### Priorità di lavoro e decisioni successive
- Decisione di Guidi: prima i contenuti, la grafica dopo.
- Decisione di Guidi (11:09): il lavoro si mostra la settimana prossima, quindi nessuna gestione degli aggiornamenti dopo la consegna.
- Decisione di Guidi (11:09): nella pipeline devono esserci tutti e 8 i controlli della tabella della consegna, per puntare a un buon voto. Claude ha segnalato che la consegna chiede almeno un controllo e che ogni riga va spiegata a voce.
- Guidi dice che i contenuti trovati gli piacciono e chiede di renderli più specifici.

### Punto 4: pro e contro scelti (11:15)
- Pro scelti da Guidi: 1) una chiave al posto di molte password; 2) prova dell'età senza consegnare l'identità; 4) un solo accesso per molti servizi.
- Contro scelti da Guidi: 1) costi; 4) sotto i 18 anni servono i genitori; 5) il dubbio sulla privacy.
- Osservazione di Claude: i pro 1 e 4 dicono quasi la stessa cosa. Proposta di Claude, accettata da Guidi (11:25): unirli e aggiungere come terzo pro il punto 5 (far rispettare i limiti d'età).
- Proposta di Claude, accettata da Guidi (11:25): nel contro "costi" precisare che il canone riguarda SPID e che la CIE è gratuita, per restare corretti.
- Proposta di Claude, accettata da Guidi (11:25): truffe e dati registrati, esclusi dal confronto, entrano come riquadro "Attenzione a..." nella sezione "Come si usano".
- Confronto finale (Guidi ha approvato alle 11:27 l'abbinamento nella pagina del pro 2 con il contro 3: prima la promessa, poi il dubbio):
  - Pro: 1) una chiave, molti servizi; 2) prova dell'età senza consegnare l'identità; 3) un modo concreto per far rispettare i limiti d'età.
  - Contro: 1) costi (SPID a pagamento, CIE gratuita); 2) sotto i 18 anni servono i genitori; 3) il dubbio sulla privacy (proteggere i minori o identificare tutti).

### Punto 5: tono e linguaggio (approvato da Guidi alle 11:27)
- Proposta di Claude, approvata: seconda persona singolare, frasi corte, esempi dalla vita sui social, niente predica, un filo di ironia senza slang forzato (un sedicenne riconosce subito quando un adulto prova a parlare come lui), ogni dato con la fonte accanto, termini tecnici spiegati alla prima comparsa.

### Punto 6: cosa deve restare al visitatore (11:31)
- Risposta di Guidi: deve restare l'idea che l'uso di SPID e CIE sia migliore rispetto alle modalità di oggi.
- Osservazione di Claude: "è migliore" è un verdetto, mentre la traccia chiede un sito che informa senza propaganda con pro e contro entrambi presenti. I tre contro scelti da Guidi mostrano che non è una vittoria netta, e una fonte riporta che AGCOM giudica SPID poco adatto alla verifica dell'età.
- Proposta di Claude (frase chiave): "Dichiarare la tua età da solo è facile da aggirare; SPID e CIE la provano meglio, ma hanno un prezzo." Interpretazione di Claude: le "modalità di oggi" sono l'autodichiarazione dell'età. Guidi ha risposto (11:34) che il sito deve convincere l'utente, come in una campagna elettorale, che SPID e CIE siano migliori delle modalità di oggi. Claude ha segnalato il limite scritto nella traccia (pro e contro entrambi presenti e corretti, niente propaganda) e propone una tesi persuasiva con i tre contro trattati come obiezioni, ciascuno con risposta onesta e senza minimizzarli. Suggerito a Guidi di chiedere al prof se a voce ha detto altro.
- Chiarimento del prof riferito da Guidi (11:38): il sito deve convincere il lettore, si può fare propaganda. Claude accetta la linea e mantiene un solo limite: fatti veri, perché la griglia valuta "contenuti verificati".
- Verifica fatta da Claude (11:40): l'età dichiarata si aggira con facilità (fonti: rivista di sociologia del diritto dell'Università di Milano, 2025; proposta di legge alla Camera; Commissione europea su Meta).
- Correzione di Claude: la risposta "la CIE è gratuita" al contro sui costi vale per gli adulti. Per un minorenne le credenziali CIE danno accesso solo alle scuole e le funzioni per la fascia 14-18 sono in analisi (Ministero dell'Interno, riportato da pmi.it). SPID 14-17 anni: fascicolo sanitario, INPS, punti patente ciclomotori, piattaforme studenti; nessun servizio social. SPID minori si chiede tramite un genitore che ha già SPID con lo stesso gestore, e non tutti i gestori lo offrono. L'app IO ai minorenni dai 14 anni è ancora in valutazione.
- Proposta di Claude: tesi "Oggi basta una data falsa per entrare. L'identità digitale è il modo per provare l'età davvero, e puoi prepararti da ora" e azione finale "Parlane con i tuoi genitori: lo SPID per minori si chiede insieme a loro". Guidi ha risposto (11:40) che va bene concentrarsi sui fatti veri, a condizione che pro e contro restino visibili all'utente. Claude considera approvate la tesi e l'azione finale con questa condizione.
- Disposizione della sezione pro e contro (proposta di Claude, coerente con l'abbinamento approvato da Guidi): riga 1) una chiave, molti servizi, contro i costi; riga 2) far rispettare i limiti d'età, contro i genitori obbligatori sotto i 18 anni; riga 3) prova dell'età senza consegnare l'identità, contro il dubbio sulla privacy.
- Testo del contro 1 corretto: il canone dipende dal gestore, senza il riferimento alla CIE gratuita.
- Scelta di Claude da dichiarare nel README: sito in una sola pagina con HTML e CSS senza framework, perché ogni riga va spiegata a voce.

### Punto 7: apertura del sito (11:42)
- Descrizione di Guidi: iscrivendosi a un social si inserisce giorno, mese e anno di nascita senza alcun controllo, quindi si può scrivere 2019 come 1998, senza documenti.
- Verifica di Claude: i social fissano da soli una soglia minima a 13 anni, quindi con 2019 la piattaforma probabilmente ferma l'iscrizione. Proposta di Claude: usare come esempio un anno da adulto (a 15 anni scrivo 1998 e passo per adulto), che resta vero e credibile.
- Bozza di apertura proposta da Claude: "Hai 15 anni. Scrivi 1998 e, per un social, sei un adulto. Nessun documento. Nessun controllo." seguita da un gancio sul Parlamento che discute di cambiarlo. In attesa della risposta di Guidi.

### Punto 8: sezione "Cosa sono SPID e CIE" (11:44)
- Decisione di Guidi: usare entrambe le immagini. All'inizio la carta d'identità per internet, poi la chiave come secondo argomento a favore della tesi.
- Scelta di Claude: la chiave compare nella sezione come spiegazione e nel confronto come riassunto di una riga (pro 1). Nella campagna la ripetizione del messaggio rafforza la tesi. Il rischio della chiave unica (se la rubano, apre tutto) entra nel riquadro "Attenzione a..." sulle truffe.
- Bozza proposta da Claude: carta d'identità per internet; SPID = identità digitale data da un gestore autorizzato, senza forma fisica; CIE = carta d'identità elettronica con chip e PIN; poi la chiave: un solo accesso per molti servizi di pubblica amministrazione e privati aderenti. Bozza approvata da Guidi (11:45): "mi convince".

### Punto 9: sezione "Come si usano" e fonti verificate
- Ricerca di Claude, fatti trovati per un ragazzo di 15-16 anni:
  - SPID minori si chiede tramite un genitore che ha già SPID con lo stesso gestore; il gestore genera un codice di verifica che il genitore dà al figlio fuori dai canali del gestore; sopra i 14 anni serve anche il consenso del minore.
    Fonti: https://www.pmi.it/card/spid-per-i-minori-come-attivarlo-e-a-cosa-serve (pagine 1 e 5), https://www.fastweb.it/fastweb-plus/digital-magazine/spid-minorenni-come-richiede-cosa-serve/
  - Servizi per 14-17 anni: fascicolo sanitario, INPS, punti patente ciclomotori, piattaforme studenti. CIE dei minori: solo scuole, funzioni 14-18 in analisi.
    Fonte: https://www.pmi.it/card/spid-per-i-minori-come-attivarlo-e-a-cosa-serve (pagine 4 e 9)
  - Costi: Poste è gratuito per i minorenni; sei gestori non applicano canone (Sielte, Lepida, EtnaID, Intesi Group, ID InfoCamere, TIM ID); chi attiva lo SPID del figlio presso un gestore a pagamento lo ritrova a costo pieno due anni dopo.
    Fonti: https://www.poste.it/posteid/posteid-costi-del-servizio , https://www.pmi.it/?p=472501
  - L'età dichiarata si falsifica senza difficoltà (rivista di sociologia del diritto, Università di Milano, 2025; relazione a una proposta di legge alla Camera; delibera AGCOM 96/25/CONS).
    Fonti: https://riviste.unimi.it/index.php/sociologiadeldiritto/article/download/30050/24911/88167 , https://documenti.camera.it/leg19/pdl/pdf/leg.19.pdl.camera.2861.19PDL0189590.pdf
  - App IO ai minorenni dai 14 anni: ancora in valutazione.
    Fonte: https://www.punto-informatico.it/app-io-minorenni-accesso-14-anni-verifica-eta/
- Risposta onesta al contro "costi": dipende dal gestore; con Poste i minorenni non pagano e sei gestori non chiedono canone. Resta da segnalare che il costo può arrivare ai 18 anni presso i gestori a pagamento.
- Bozza proposta da Claude: 5 passaggi con il genitore, servizi di oggi, costi, riquadro "Attenzione a..." con phishing, doppio SPID e registro degli accessi. Bozza approvata da Guidi (11:46): "mi convince anche questa sezione".

### Punto 10: pipeline B e documento di progetto (11:49)
- Decisione di Guidi: pipeline B costruita partendo da una C funzionante, con C come ripiego.
- Claude ha scritto il documento di progetto (progetto-identita-digitale-design.md) e lo ha fatto leggere a un revisore, con l'occhio di chi deve costruire. Domanda emersa che spetta a Guidi: repository GitHub e modo di consegnare i file. Scelte di Claude segnate nel documento: sito in una pagina senza JavaScript, immagine PNG generata, soglie Lighthouse a 0,9, controlli di verifica su sed e minificazione, aspetto grafico alla fase 4.

### Punto 11: repository e README (12:45)
- Guidi ha indicato il repository https://github.com/leonardoPagnoncelli/educazione-civica-pagnoncelli_guidi (pubblico, con un solo commit iniziale e un README di una riga) e ha chiesto di pubblicare subito il README, lasciando il prodotto finale a dopo.
- Claude ha collegato e clonato il repository, scritto il README iniziale e creato il commit in locale (dd4c981). Il push è stato rifiutato con errore 403: l'app GitHub di Claude non ha accesso a questo repository. Sblocco: installare l'app Claude GitHub sull'account proprietario del repository, oppure ricollegare GitHub dalle impostazioni dei connettori su claude.ai. In alternativa Guidi carica il README a mano dal sito di GitHub.

### Ancora aperti
- Taglio del sito (proposto da Claude): "provare la propria età sui social con SPID, CIE o app IO", oppure identità digitale in generale. Guidi ha chiesto al suo compagno di lavoro di analizzare la proposta e porterà la sua versione (10-12-2026, ore 11:04). Guidi ha detto che i contenuti proposti gli piacciono, quindi il taglio resta come base provvisoria, in attesa dell'eventuale obiezione del compagno.
- Parte 1 chiusa: apertura (bozza non contestata da Guidi, da confermare nel documento di progetto), cosa sono, come si usano, confronto pro e contro, azione finale.
- Organizzazione della pipeline con gli 8 controlli (Parte 2). Claude ha presentato tre approcci: A) un solo job lineare; B) quattro job collegati; C) due job, verifica e deploy con needs. Consigliato C. Guidi (11:48) punta sull'opzione migliore e chiede un'analisi della difficoltà, perché pensa che più è difficile più il voto si alza. Claude ha segnalato che la griglia della traccia non assegna punti extra per la difficoltà e valuta pipeline funzionante, blocco del deploy e spiegazione nel README. Claude propone B (grafo con quattro job, due in parallelo) costruita partendo da una C funzionante come rete di sicurezza. Chiuso alle 11:49: Guidi ha scelto B partendo da C (Punto 10).

## Ricerca delle fonti (fatta da Claude con ricerca web, 10-12-2026)

Fatti emersi, da ricontrollare su fonti ufficiali prima di pubblicarli nel sito:

- SPID e CIE sono due identità digitali con funzioni simili. SPID è rilasciato da gestori privati accreditati e non ha forma fisica. La CIE è un documento con chip e PIN.
  Fonte: https://focus.namirial.com/it/differenza-tra-spid-e-carta-di-dentita-elettronica/
- Costi: dal 1 gennaio 2026 anche SPID di Poste ha un canone annuo di 6 euro. Nel 2026 sei gestori fanno pagare da 5,98 a 9,99 euro l'anno (dato superato: nella revisione della fase 3, PMI.it aggiornato al 26-11-2026 dava cinque gestori da 5,98 a 12,19 euro). La CIE è gratuita.
  Fonti: https://www.altroconsumo.it/vita-privata-famiglia/servizi-e-contratti/news/spid-a-pagamento e https://www.pmi.it/?p=472501
- Minori: SPID per minori da 5 anni, richiesto dai genitori, non offerto da tutti i gestori.
  Fonti: https://www.fastweb.it/fastweb-plus/digital-magazine/spid-minorenni-come-richiede-cosa-serve/ e https://www.agid.gov.it/sites/agid/files/2024-06/linee_guida_operative_fruizione_spid_minori_0.pdf
- Dati: a ogni accesso il gestore registra data, ora, IP, dispositivo e metodo di autenticazione. Le operazioni dentro il servizio sono registrate dal fornitore del servizio, con conservazione dei log per 24 mesi.
  Fonte: https://www.fastweb.it/fastweb-plus/digital-magazine/quali-dati-vengono-tracciati-quando-si-accede-con-spid/
- Truffe: campagne di phishing segnalate dal CERT-AgID e truffa del "doppio SPID".
  Fonti: https://www.cybersecurity360.it/nuove-minacce/allarme-truffe-nuove-campagne-di-phishing-spid-analisi-delle-tecniche-e-dei-rischi/ e https://www.altroconsumo.it/hi-tech/internet-telefono/news/truffa-doppio-spid
- Verifica dell'età: modello con prova dell'età rilasciata da un terzo certificato. Le regole AGCOM 2025 chiedono sistemi "a doppia anonimizzazione". Una fonte riporta che AGCOM giudica SPID poco adatto allo scopo.
  Fonti: https://focus.namirial.com/it/verifica-eta-online-approvate-le-nuove-regole-agcom/ , https://www.agendadigitale.eu/sicurezza/tutela-dei-minori-online-come-viene-gestita-nel-mondo/ , https://www.agendadigitale.eu/?p=236942
- App europea di verifica dell'età, presentata ad aprile 2026, da integrare nei portafogli digitali nazionali (in Italia app IO e IT Wallet).
  Fonte: https://www.open.online/2026/04/15/verifica-eta-minori-app-ue-von-der-leyen/
- Legge sui social: il decreto-legge 22 ottobre 2026 n. 190 va convertito entro il 21 dicembre 2026. Un emendamento prevede account autonomi dai 15 anni e profili collegati a un genitore dai 13. Altre fonti parlano di account collegati ai genitori fino a 16 anni. Non è ancora legge.
  Fonti: https://www.agendadigitale.eu/?p=290571 , https://pasqualepillitteri.it/news/38247/divieto-social-sotto-13-anni-italia , https://lespresso.it/c/innovazione/2026/11/18/divieto-social-under-13-quando-entra-in-vigore/66007
- Dibattito sul tema: proteggere i minori o identificare tutti.
  Fonte: https://www.agendadigitale.eu/sicurezza/proteggere-i-minori-o-identificare-tutti-il-dilemma-delleta-digitale/

Punto di attenzione: le fonti divergono sulle soglie d'età e la legge è in conversione, quindi il sito deve mostrare una data di aggiornamento e separare "cosa vale oggi" da "cosa è in discussione".

## Fase 2: costruzione del sito e della pipeline (10-12-2026, dalle 12:50; file scritti nella cartella alle 13:08)

- Guidi ha caricato il README a mano sul repository (il push di Claude era stato rifiutato con errore 403) e ha chiesto di costruire il sito completo in una cartella `lavoro_ed_civica` sul Desktop.
- Claude ha scritto il piano di implementazione (`docs/piano/`) a partire dal documento di progetto, con cinque compiti e una lista di rischi per ogni controllo.
- Verifica delle fonti ufficiali prima di scrivere i testi (Claude, con ricerca e lettura delle pagine):
  - AgID, linee guida SPID per minori, paragrafi 5.1.2 e 6.2: il genitore può sospendere e revocare l'identità e le autorizzazioni, riceve una notifica e può autorizzare o bloccare l'accesso. Per i servizi scolastici e di prevenzione non serve l'autorizzazione. Conseguenza: il passaggio 5 approvato da Guidi ("possono controllare e fermare le richieste") è stato riscritto per essere esatto.
  - Camera dei deputati, scheda del d.l. 190/2026: l'articolo 7-bis fissa 15 anni per aprire da soli un account social, 13 anni con un account collegato a un genitore, obbliga i fornitori a verificare l'età e affida all'AGCOM il metodo. L'esame in commissione si è chiuso il 2 dicembre. Il sito dice solo che è all'esame della Camera al 10 dicembre.
  - AGCOM, allegato B alla delibera 96/25/CONS: SPID nella modalità esaminata non è pienamente conforme al doppio anonimato, perché il gestore può conoscere il sito visitato. Il sito lo scrive nel contro sulla privacy.
  - Open, 15 aprile 2026: l'Italia integrerà l'app europea nel portafoglio digitale nazionale. L'articolo non nomina app IO né IT Wallet, quindi Claude ha tolto i due nomi dal sito.
  - Punto Informatico: l'app IO non è ancora aperta ai minorenni e si valuta di aprirla dai 14 anni.
  - PMI.it: per i gestori a pagamento il costo ricade sull'identità del genitore, e a 18 anni l'esenzione decade.
  - Non verificabile da Claude: la pagina dell'Università di Milano blocca i programmi, quindi la frase sull'età dichiarata resta da rileggere a mano da Guidi. Il documento della Camera con la proposta di legge non si è aperto.
- Scelte di Claude da confermare da Guidi: sito di una pagina senza JavaScript, aspetto grafico (carte d'identità, SPID tratteggiato, verde e ambra con etichette scritte, nessun font esterno), soglie Lighthouse a 0,9, versioni stabili delle azioni GitHub.
- Costruzione: schermata d'iscrizione generata con una pagina HTML fotografata da Chrome (42 KB). Pipeline C a due job, poi trasformata in B a quattro job. La C è salvata in `docs/ripiego/`.
- Prove in locale, eseguendo i comandi scritti in `pages.yml`: tutti gli otto controlli passano sul sito. Ognuno blocca quando lo si rompe di proposito (segnaposto, `alt` tolto, link a file inesistente, PNG da 600 KB, `sed` con segnaposto sbagliato, HTML vuoto, testo grigio chiaro, titolo e descrizione tolti). Lighthouse misura 100, 100 e 100.
- Limiti noti: `lychee` provato solo offline, azioni GitHub e Lighthouse sul runner da provare al primo push.
- Push su GitHub non riuscito da Claude (403), quindi i file stanno nella cartella sul Desktop e Guidi li carica a mano o li pubblica con git.

## Fase 3: revisione e correzioni (10-12-2026, pomeriggio)

- Strumento: Claude Code nell'app Claude per computer, modello Opus 5.5. Richieste di Guidi: "analizza il lavoro dentro questa cartella e dimmi cosa trovi", poi "correggi tutti i punti che sono da correggere", poi rifare la grafica e fare il push sul repository.
- Fonti ricontrollate da Claude:
  - Camera dei deputati: l'articolo 7-bis è stato introdotto durante l'esame in commissione, e dal 9 dicembre il testo è nell'Aula della Camera. Correzione: il sito diceva "il decreto obbliga i social", ora usa il condizionale e dice che non è ancora legge.
  - PMI.it, aggiornato al 26-11-2026: cinque gestori a pagamento da 5,98 a 12,19 euro l'anno (Aruba, InfoCert, Poste, Register.it, Namirial), sei senza canone (Sielte, Lepida, EtnaID, Intesi Group, ID InfoCamere, TIM ID). Con Aruba, se il genitore non rinnova, vengono revocate anche le identità dei minori collegate. TeamSystem esce dallo SPID il 17-12-2026. Correzione: il sito diceva "da 5,98 a 9,99 euro".
  - Poste Italiane: canone di 6 euro l'anno, gratuito per i minorenni.
  - I 14 link del sito rispondono. Due portavano a un nuovo indirizzo (Altroconsumo, PMI.it) e sono stati aggiornati. La rivista dell'Università di Milano mostra ai programmi una pagina anti-bot: la frase sull'età dichiarata resta da rileggere a mano.
- Pipeline: aggiunto `setup-node` con Node 24, perché le versioni bloccate di `html-validate`, `pa11y-ci` e `@lhci/cli` chiedono Node 22 o più recente. I permessi per pubblicare ora li ha solo il job `deploy`. Stesse modifiche nel ripiego.
- Documenti: corretti strumento e modello di IA (Opus 5.5 nell'app per computer, non Sonnet 5.5 su claude.ai), aggiunti gli autori al README (scelta di Guidi), corretti in questo diario un orario impossibile, l'ordine delle fasi e la dimensione dell'immagine.
- GitHub: l'account di Guidi può fare push sul repository. GitHub Pages non è ancora attivo e può attivarlo solo il proprietario del repository, Pagnoncelli.
- Decisione di Guidi: rifare la grafica del sito, che non gli piace.

## Fase 4: grafica e 3D (10-12-2026, sera)

- Richieste di Guidi: "io voglio che sia bello visivamente, come i siti che di solito fai tu, quindi per ora ti do io il via libera per renderlo bello visivamente secondo i tuoi standard predefiniti"; poi aggiungere JavaScript, elementi 3D, effetti e animazioni, chiedendo a Claude di dire cosa lo bloccava; "non devi adattarlo per un telefono fallo per pc"; prendere ispirazione per lo stile 3D da un modello di ThreeUI.
- Cosa poteva bloccare il 3D, segnalato da Claude: il controllo Lighthouse (prestazioni almeno 0,9), il peso della libreria, il codice da saper spiegare all'orale, il computer di GitHub senza scheda grafica. I modelli di ThreeUI sono a pagamento: Claude ha preso solo idee dalla pagina pubblica, senza copiare codice o immagini.
- Decisione di Guidi: 3D vero con Three.js, invece di soli effetti CSS. Permesso di Guidi a scaricare `pa11y-ci` e `@lhci/cli` per provare i controlli 7 e 8 in locale.
- Grafica (scelte di Claude con il via libera di Guidi): apertura scura a quadretti con il telefono inclinato in 3D e l'adesivo "Età non verificata", carte SPID e CIE inclinate con un riflesso, passaggi su una linea numerata, pro e contro con un "vs" in mezzo, chiusura su fascia blu. Nessun font esterno. Schermata d'iscrizione ridisegnata (45 KB).
- Scena 3D: una CIE in 3D dietro il telefono, con la data di nascita 2011 contro il 1998 scritto sul telefono. Codice con commenti in italiano in `src/scena-3d/`, file compressi con Rolldown in `site/js/`.
- Misure di Claude: con la scena che partiva al caricamento, Lighthouse dava prestazioni fra 0,70 e 0,77, sotto la soglia. Cause trovate: due contesti WebGL, una mappa d'ambiente pesante, la compilazione dei materiali durante il caricamento. Correzioni: un solo contesto, niente mappa d'ambiente, scena avviata al primo movimento del mouse. Risultato: Lighthouse 1,00 su prestazioni, accessibilità e SEO; con la scheda grafica la scena occupa la pagina per circa 0,2 secondi, una volta sola.
- Pipeline: Lighthouse usa le impostazioni da computer (`preset: desktop`). Il controllo 1 cerca i segnaposto anche nel nostro JavaScript (`src`).
- Controlli rieseguiti sul nostro computer: 1, 2, 3, 5, 6, 7 (`pa11y-ci`, 0 errori) e 8 (Lighthouse, tre esecuzioni). `lychee` non è installato sul nostro computer e gira su GitHub.
- Alla fine della fase Claude fa il push dei file sul repository dall'account di Guidi. Primo run su GitHub: i controlli passano tutti (`lychee` 21 link su 22 a posto, uno saltato perché non controllabile, nessun errore), `deploy` fallisce perché `deploy-pages` non trova il pacchetto preparato nello stesso job (problema noto, issue 451 di `actions/deploy-pages`). Correzione di Claude: il pacchetto per Pages si prepara alla fine del job `qualita`.

## Fase 5: ritocchi grafici e altre scene 3D (10-12-2026, sera)

- Giudizio di Guidi sulla nuova grafica: il "1998" nero su fondo giallo non gli piace, perché arriva a toccare la riga sopra; i riquadri della sezione "Come si usa" che scendono con la pagina non gli piacciono, perché coprono le scritte sotto. Il resto per ora va bene.
- Correzioni: il "1998" ora è scritto in giallo, senza sfondo, con le righe del titolo un po' più distanziate. Claude aveva provato anche una sottolineatura rossa ondulata, tolta su richiesta di Guidi ("togli la sottolineatura e lascia il colore giallo per ora"). I riquadri di "Come si usa" restano fermi accanto ai passaggi. Commit e push fatti su richiesta di Guidi.
- Domanda di Guidi: perché non ci sono elementi 3D fatti con JavaScript. Risposta di Claude: la carta in apertura c'è, ma parte solo al primo movimento del mouse, con una scheda grafica e su uno schermo largo, e non parte se la pagina è aperta con un doppio clic sul file. Decisione di Guidi: aggiungere altri elementi 3D.
- Nuove scene (soggetti proposti da Claude): in "Cosa sono" una chiave che punta a turno verso quattro porte (sanità, INPS, scuola, siti aderenti, i servizi nominati nella pagina); in "Pro e contro" una bilancia con i piatti PRO e CONTRO, in equilibrio a riposo perché il sito mostra pro e contro con lo stesso peso, che si inclina verso il lato dove passa il mouse.
- Scelte di Claude: le due scene stanno sopra spazi già vuoti, quindi senza 3D la pagina resta identica; partono dopo la carta, una alla volta, quando il browser è libero; Three.js è in un file comune alle tre scene. Prima versione della chiave scartata da Claude perché le tessere che giravano coprivano la chiave.
- Misure: prima del primo movimento del mouse il browser scarica solo `avvio.js`. Con tutte e tre le scene la pagina resta occupata per circa 0,2 secondi in tutto, in due o tre momenti brevi. Lighthouse resta a 1,00 su prestazioni, accessibilità e SEO; `pa11y-ci` 0 errori.
- Segnalazione di Guidi: dal suo PC le animazioni non si vedono. Causa trovata da Claude: il sito, non ancora pubblicato, si apre con un doppio clic sul file, e da un file locale Edge e Chrome bloccano i moduli JavaScript (provato: "Failed to fetch dynamically imported module"). Le animazioni di Windows sono attive e lo schermo è abbastanza largo, quindi non erano la causa. Correzione: `avvio.js` e `scene.js` (Three.js più le tre scene) sono ora script normali, e `scene.js` si carica con un tag `<script>` al primo movimento del mouse. Provato: dal file entrambi gli script si caricano senza errori; nel browser le tre scene partono.
- 11-12-2026: Pagnoncelli attiva Pages e rilancia a mano la pipeline (run 6), che pubblica il sito. Domanda di Guidi: perché il run 6 passa e i precedenti no. Su richiesta di Guidi, Codex cerca il motivo nei log: il run 1 falliva per il pacchetto non trovato (issue 451), i run dal 2 al 5 per `HttpError: Not Found`, perché Pages non era ancora attivo. Il run 6 usa lo stesso commit del run 5: cambiava solo l'impostazione. Claude verifica che Pages usi GitHub Actions, che il sito risponda, e fa un push di prova per controllare la pubblicazione automatica: il run 7 pubblica il sito da solo.
- 12-12-2026: i run 1-5 restano rossi nello storico. Domanda di Guidi: "non c'è modo di sistemarli?". Claude li rilancia uno alla volta e in ordine (ogni rilancio ripubblica il suo commit): passano tutti e cinque. Poi un nuovo push rimette online l'ultima versione.

## Fase 6: nuova versione del sito (15-12-2026)

- Richiesta di Guidi, in otto punti, da fare insieme a ChatGPT: sito responsive; pro e contro animati; animazioni in tutto il sito; un unico sfondo animato al posto di uno per sezione; porte da cliccare con un riquadro su cosa si può fare ("sembra tutto troppo basilare"); carte SPID e CIE che si aprono in un pop-up quasi a pagina intera; un finale divertente, magari un quiz, perché la chiusura blu era piatta; via la descrizione in fondo con data e commit.
- Altre indicazioni di Guidi: ChatGPT con il modello gpt-6.2-sol e ragionamento alto, massimo quando corregge errori; controllare i consumi di Claude e di ChatGPT.
- Chi ha fatto cosa: ChatGPT ha cercato i fatti con le fonti, proposto cinque domande e i profili del quiz, scritto lo sfondo, riletto il codice e corretto sette difetti nel JavaScript. Claude ha progettato la pagina, scritto HTML, CSS, porte, pop-up, bilance e motore del quiz, adattato le scene 3D, controllato i fatti sulle fonti e provato tutto.
- Errori trovati nei contenuti e corretti:
  - il sito diceva che a 15 anni si possono usare INPS, Fascicolo sanitario e punti della patente. L'INPS non accetta credenziali intestate a minorenni, nel Fascicolo entra il genitore, per i punti della patente l'accesso con lo SPID per minori non è confermato. Ora ogni porta dice chi la apre;
  - la CIE di un minorenne vale online solo per i servizi delle scuole;
  - il decreto-legge 190/2026 non è più alla Camera: approvato il 10 dicembre, ora è al Senato;
  - tolta la frase sull'app IO dai 14 anni: le domande frequenti ufficiali chiedono ancora la maggiore età.
- Scelte di Claude: la trama delle carte d'identità come sfondo; la tessera da completare con le risposte giuste; il menu che sparisce mentre si scende, perché a Guidi non piacciono i riquadri che coprono il testo; data e commit in un tag invisibile, per tenere il controllo 2 della traccia dopo aver tolto il piè di pagina.
- Errori trovati con le prove e corretti: lo sfondo era coperto dal colore della pagina; il "1998" risultava trasparente per il controllo di accessibilità mentre le cifre giravano; sul telefono la luce della porta copriva il pulsante "Chiudi"; a 320 pixel il menu usciva dallo schermo. ChatGPT ha trovato anche doppi clic sulle porte, Esc durante l'apertura del pop-up e testi dei pop-up irraggiungibili senza JavaScript.
- Run 9: il controllo 4 ha bloccato il deploy, perché il certificato di `helpdesk.spid.gov.it` non passa la verifica di `lychee`. Claude ha sostituito la fonte con le domande frequenti di AgID, che dicono la stessa cosa, e ha precisato la frase sul livello 3.
- Run 11: il controllo 4 ha bloccato il deploy perché il sito della Regione Toscana non ha risposto per circa 75 secondi. ChatGPT (gpt-6.2-sol, ragionamento molto alto) ha ricostruito la causa dai log e dal codice di `lychee`, e proponeva di cambiare fonte. Claude ha scelto di portare i nuovi tentativi da 3 a 5, perché così vale per tutti i link e non solo per quello.
- Rifatte in locale le prove di rottura dei controlli 1, 2, 3, 5, 6, 7 e 8 sulla nuova versione, una alla volta: ognuna blocca. Togliere l'`alt` fa fallire sia il 3 sia il 7, perché anche `pa11y-ci` lo cerca. Cambiata quella del controllo 8: togliere titolo e descrizione fa fallire prima il 3 e il 7, quindi ora si aggiunge `noindex` (SEO 0,63).
- Non provato: un telefono vero, Safari e Firefox.

## Prossimi passi

1. Provare il sito sul computer della presentazione e su un telefono vero.
2. Rileggere a mano la pagina dell'Università di Milano e lo stato del decreto 190/2026 il giorno prima della presentazione.
3. Studiare la spiegazione riga per riga della pipeline e il codice in `src/`, perché la traccia permette domande orali.
