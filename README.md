# Cantiere in Tasca

App per artigiani dell'edilizia che lavorano in proprio (idraulici, elettricisti, muratori, imbianchini, piastrellisti e altri 11 mestieri): agenda, lavori, preventivi, bolle di lavoro firmate, fatture elettroniche, materiali, contabilità e riepiloghi.
Web app (PWA): si apre dal link e si aggiunge alla schermata Home (Safari → Condividi → "Aggiungi alla schermata Home").

## Primo avvio
1. **Che lavoro fai?** Si sceglie il mestiere: l'app prende i suoi colori, gli esempi nei moduli, i tipi di intervento della bolla, le unità di misura e gli articoli suggeriti. Si cambia da Riepilogo → "Il tuo mestiere".
2. **Come vuoi iniziare?** Accesso con Google o email (stessi dati su tutti i dispositivi) oppure **prova gratuita di 14 giorni senza account**. A prova finita si possono vedere i dati e salvarne una copia; per continuare a lavorare serve l'account (i dati della prova vengono portati nell'account).

## Foto dei lavori
Nella pagina del lavoro e della bolla: **+ Prima**, **+ Durante**, **+ Dopo** (fotocamera o galleria, anche più foto insieme). Ogni foto ha una nota facoltativa e l'opzione "Nel PDF" (di base sì per Prima e Dopo). Le foto con "Nel PDF" finiscono in fondo al PDF della bolla ("Documentazione fotografica") e quindi anche nel pacchetto ZIP della fattura. Lavoro e bolla collegati condividono le stesse foto. Le foto sono comprese nel backup e nella sincronizzazione (per ora nello spazio gratuito di Firestore, a pezzi come gli allegati delle fatture).

## Cantieri di più giorni e pagamenti a rate
- Nel lavoro: **"Lavoro di più giorni (cantiere)"** con inizio e fine prevista. In agenda compare da lunedì a venerdì; nella pagina del lavoro ogni giornata ha ore e nota, si possono togliere giorni (pioggia, fermo) o aggiungerne (un sabato). Il cronometro segna le ore sulla giornata di oggi.
- Più bolle sullo stesso cantiere (una per SAL o per la fine): ogni bolla riassume le giornate del suo periodo, con le ore.
- **Pagamenti a rate**: acconto e saldo (più eventuali SAL), in % dell'importo o in euro, con data prevista. Il saldo è quello che resta. Le rate da incassare compaiono in Agenda il giorno previsto e in Contabilità.
- Quando una rata è incassata l'app propone la fattura: **fattura d'acconto (TD02)** per acconto e SAL, **fattura di saldo (TD01)** per la parte che resta, con il riferimento alle fatture d'acconto (DatiFattureCollegate).
- Il totale di ogni fattura è uguale al centesimo all'importo della rata: quando lo scorporo dell'IVA non torna (succede con circa una cifra su dieci) l'app aggiunge l'**arrotondamento** di 1 centesimo (campo Arrotondamento della FatturaPA, riga "Arrotondamento" nel PDF). Se poi si cambiano le righe, l'arrotondamento sparisce da solo.

## Manutenzioni periodiche
- Quando completi un lavoro l'app chiede se è **da ripetere** (6 mesi, 1 anno, 2 anni, altro): nasce una manutenzione con cliente, cosa fare, impianto e matricola. Si aggiungono anche a mano (Lavori → Manutenzioni periodiche → +).
- In Agenda l'avviso **"Manutenzioni da fissare"** arriva 30 giorni prima (15 o 60 da Riepilogo).
- Dalla manutenzione: Chiama, WhatsApp con il messaggio già scritto (se nel campo ci sono due numeri, es. "333 1234567 / 02 7654321", usa il cellulare; i numeri esteri con + o 00 restano esteri), **Fissa appuntamento** (crea il lavoro), Rimanda di 1 mese, Non la vuole più / Riattiva. Quando il lavoro fissato è completato la scadenza passa al giro successivo; sotto c'è lo storico degli interventi.

## Dichiarazione di conformità (D.M. 37/2008)
- Per chi fa impianti (idraulico, elettricista, termotecnico, antennista, fotovoltaico, fabbro, lattoniere, isolamenti, altro); per gli altri mestieri si accende da Riepilogo → "Dichiarazioni di conformità".
- **Dati dell'impresa una volta sola** (Riepilogo): registro imprese e/o albo artigiani, responsabile tecnico, lettere abilitate (art. 1, a–g), settore, **timbro** (foto) e **visura camerale** o certificato dei requisiti (PDF o foto).
- Si crea dalla pagina della **bolla** o del **lavoro** ("📋 Dichiarazione di conformità": committente, indirizzo, descrizione e materiali già compilati), oppure da Lavori → Dichiarazioni → +.
- Nella dichiarazione: tipo di impianto (lettere), nuovo/trasformazione/ampliamento/manutenzione straordinaria/altro, tipo di gas o potenza impegnabile, norma tecnica, luogo, proprietario, uso dell'edificio, progetto (schema del responsabile tecnico o progetto di un professionista con file allegato), **relazione dei materiali** (marca e modello, conformità), **schema disegnato col dito** (con scritte) o in foto, firme del responsabile tecnico e del dichiarante (anche le firme predefinite).
- **Controlli** come per le fatture: non si emette se manca qualcosa. All'emissione prende il numero (1/2026, 2/2026…) e si blocca; i dati dell'impresa vengono "fotografati". Per correggerla: "Correggi con una nuova dichiarazione", che riporta "Sostituisce la dichiarazione n. …".
- **Un solo PDF** sul modello dell'Allegato I: dichiarazione, legenda, relazione dei materiali, schemi, progetto e visura (i PDF allegati vengono uniti in fondo).
- I PDF allegati vengono controllati al caricamento: un PDF rovinato o protetto da password viene rifiutato subito (non si potrebbe unire), con il consiglio di caricarne una foto. Se nei testi ci sono caratteri che il PDF non sa stampare (ideogrammi, emoji) compare un avviso; i simboli tecnici (≥ ≤ ⌀ Ω…) vengono scritti in lettere.
- Se due telefoni senza rete emettono dichiarazioni con lo stesso numero, la pagina avvisa "Numero doppio" e si corregge una delle due con una nuova dichiarazione.
- Promemoria per il **deposito in Comune** entro 30 giorni (art. 11), quando serve: elenco "Da depositare" e avviso in Agenda.
- Avviso nell'app: la responsabilità resta dell'impresa; consigliato far controllare un esempio da CNA/Confartigianato.

## File principali
- `trades.js` — i 16 mestieri (colori, esempi, tipi di intervento, unità, articoli).
- `welcome.js` — benvenuto, prova gratuita, blocco a prova finita.
- `photos.js` — foto prima/durante/dopo di lavori e bolle.
- `manut.js` — manutenzioni periodiche.
- `dico.js` — dichiarazione di conformità (modulo, schema col dito, PDF Allegato I).
- `cantieri.js` — giornate dei cantieri, pagamenti a rate, fatture d'acconto e di saldo.
- `sync.js` + `firebase-config.js` — account e sincronizzazione (vedi GUIDA-ACCOUNT.md). Se la stessa scheda viene cambiata su due dispositivi (uno senza rete), le modifiche vengono unite campo per campo (es. le foto aggiunte su uno e le note scritte sull'altro restano tutte e due); una dichiarazione emessa o una fattura con il numero vince sempre su una bozza.
- `app.js`, `preventivi.js`, `bolle.js`, `fatture.js`, `promemoria.js`, `dacomprare.js` — le funzioni dell'app.

## Librerie
- [jsPDF](https://github.com/parallax/jsPDF) 4.2.1 (licenza MIT, in `vendor/`) per i PDF.
- [pdf-lib](https://github.com/Hopding/pdf-lib) 1.17.1 (licenza MIT, in `vendor/`) per unire al PDF della dichiarazione la visura e il progetto in PDF.
- [Firebase JS SDK](https://github.com/firebase/firebase-js-sdk) 11.10.0 (licenza Apache 2.0, in `vendor/`) per account e sincronizzazione.

## Sicurezza
- **Copyright**: vedi `LICENSE` (tutti i diritti riservati). Il codice di un'app web si può sempre scaricare dal browser; la protezione vera è nei servizi (vedi GUIDA-ACCOUNT.md, passo 7).
- **Dati**: ognuno vede solo i propri (regole in `firestore.rules`, che accettano solo le schede dell'app). Uscendo dall'account i dati vengono tolti dal dispositivo.
- **Nella pagina**: regola CSP in `index.html` (si caricano programmi solo dall'app e dai servizi Google dell'account, quindi un testo con dentro del codice non viene mai eseguito); l'app non si apre dentro pagine di altri siti; i moduli non inviano nulla.
- **Backup**: un file di backup modificato per infilare codice viene rifiutato; gli allegati che sono pagine web vengono lasciati fuori. Lo stesso controllo vale per i dati che arrivano dalla sincronizzazione.
- **Password**: per i nuovi account almeno 8 caratteri con lettere e numeri.
- Se si aggiunge un servizio esterno (es. pagamenti) va aggiunto anche alla regola CSP in `index.html`.

