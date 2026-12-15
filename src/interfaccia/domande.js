// Domande e profili del quiz. Cinque domande e i profili li ha proposti ChatGPT, l'ultima domanda Claude; i fatti sono gli stessi della pagina, con le fonti lì.
// "giusta" è la posizione della risposta corretta, contando da 0.

export const DOMANDE = [
  {
    domanda: "Dove carichi il tuo capolavoro?",
    risposte: ["Nel Fascicolo sanitario", "Su Unica", "Su MyINPS"],
    giusta: 1,
    spiegazione: "Su Unica, nell'E-Portfolio. Il Fascicolo ha già abbastanza referti.",
  },
  {
    domanda: "Hai 16 anni. Puoi entrare da solo su MyINPS con il tuo SPID?",
    risposte: ["Sì, la porta è aperta", "No, deve entrare un genitore"],
    giusta: 1,
    spiegazione: "L'INPS non accetta SPID e CIE intestati a un minorenne. Entra un genitore con le sue credenziali e una delega.",
  },
  {
    domanda: "Con SPID metti nome utente e password, poi confermi nell'app. Che livello è?",
    risposte: ["Livello 1", "Livello 2", "Livello 3"],
    giusta: 1,
    spiegazione: "Nome utente e password sono il livello 1. La conferma nell'app ti porta al 2.",
  },
  {
    domanda: "Cosa serve per entrare con la CIE al livello 3?",
    risposte: ["La carta con il chip e il PIN", "Un'email e il codice postale", "La fototessera venuta bene"],
    giusta: 0,
    spiegazione: "Il telefono legge il chip e tu metti il PIN. La fototessera può restare com'è.",
  },
  {
    domanda: "Arriva questo SMS. Truffa o vero?",
    sms: "Sportello Nuvola17: il tuo SPID scade tra 10 minuti. Tocca il link e inserisci password e codice per salvarlo.",
    risposte: ["Truffa", "Vero, corro a salvarlo"],
    giusta: 0,
    spiegazione: "Il conto alla rovescia serve a farti sbagliare in fretta. Lascia stare il link e controlla sul sito del tuo gestore.",
  },
  {
    domanda: "Chi fa partire la richiesta del tuo SPID per minori?",
    risposte: ["Tu, di nascosto, alle due di notte", "La scuola", "Un tuo genitore, dal suo gestore"],
    giusta: 2,
    spiegazione: "Parte tutto da un genitore che ha già lo SPID. Poi tocca a te completare i passaggi.",
  },
];

// Vale il primo profilo con "da" minore o uguale ai punti.
export const PROFILI = [
  { da: 5, nome: "Portinaio digitale", frase: "Sai quale porta si apre, con quale chiave e chi deve girarla. Adesso spiegalo a casa." },
  { da: 3, nome: "Detective del PIN", frase: "Hai trovato quasi tutti gli indizi. Il prossimo SMS sospetto dovrà impegnarsi di più." },
  { da: 0, nome: "Esploratore di citofoni", frase: "Hai suonato a qualche porta a caso. Risali la pagina e al prossimo giro sai da dove partire." },
];
