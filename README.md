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

## Manutenzioni periodiche
- Quando completi un lavoro l'app chiede se è **da ripetere** (6 mesi, 1 anno, 2 anni, altro): nasce una manutenzione con cliente, cosa fare, impianto e matricola. Si aggiungono anche a mano (Lavori → Manutenzioni periodiche → +).
- In Agenda l'avviso **"Manutenzioni da fissare"** arriva 30 giorni prima (15 o 60 da Riepilogo).
- Dalla manutenzione: Chiama, WhatsApp con il messaggio già scritto, **Fissa appuntamento** (crea il lavoro), Rimanda di 1 mese, Non la vuole più / Riattiva. Quando il lavoro fissato è completato la scadenza passa al giro successivo; sotto c'è lo storico degli interventi.

## File principali
- `trades.js` — i 16 mestieri (colori, esempi, tipi di intervento, unità, articoli).
- `welcome.js` — benvenuto, prova gratuita, blocco a prova finita.
- `photos.js` — foto prima/durante/dopo di lavori e bolle.
- `manut.js` — manutenzioni periodiche.
- `cantieri.js` — giornate dei cantieri, pagamenti a rate, fatture d'acconto e di saldo.
- `sync.js` + `firebase-config.js` — account e sincronizzazione (vedi GUIDA-ACCOUNT.md).
- `app.js`, `preventivi.js`, `bolle.js`, `fatture.js`, `promemoria.js`, `dacomprare.js` — le funzioni dell'app.

## Librerie
- [jsPDF](https://github.com/parallax/jsPDF) 2.5.2 (licenza MIT, in `vendor/`) per i PDF.
- [Firebase JS SDK](https://github.com/firebase/firebase-js-sdk) 11.10.0 (licenza Apache 2.0, in `vendor/`) per account e sincronizzazione.
