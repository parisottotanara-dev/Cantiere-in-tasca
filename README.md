# Cantiere in Tasca

App per artigiani dell'edilizia che lavorano in proprio (idraulici, elettricisti, muratori, imbianchini, piastrellisti e altri 11 mestieri): agenda, lavori, preventivi, bolle di lavoro firmate, fatture elettroniche, materiali, contabilità e riepiloghi.
Web app (PWA): si apre dal link e si aggiunge alla schermata Home (Safari → Condividi → "Aggiungi alla schermata Home").

## Primo avvio
1. **Che lavoro fai?** Si sceglie il mestiere: l'app prende i suoi colori, gli esempi nei moduli, i tipi di intervento della bolla, le unità di misura e gli articoli suggeriti. Si cambia da Riepilogo → "Il tuo mestiere".
2. **Come vuoi iniziare?** Accesso con Google o email (stessi dati su tutti i dispositivi) oppure **prova gratuita di 14 giorni senza account**. A prova finita si possono vedere i dati e salvarne una copia; per continuare a lavorare serve l'account (i dati della prova vengono portati nell'account).

## Foto dei lavori
Nella pagina del lavoro e della bolla: **+ Prima**, **+ Durante**, **+ Dopo** (fotocamera o galleria, anche più foto insieme). Ogni foto ha una nota facoltativa e l'opzione "Nel PDF" (di base sì per Prima e Dopo). Le foto con "Nel PDF" finiscono in fondo al PDF della bolla ("Documentazione fotografica") e quindi anche nel pacchetto ZIP della fattura. Lavoro e bolla collegati condividono le stesse foto. Le foto sono comprese nel backup e nella sincronizzazione (per ora nello spazio gratuito di Firestore, a pezzi come gli allegati delle fatture).

## File principali
- `trades.js` — i 16 mestieri (colori, esempi, tipi di intervento, unità, articoli).
- `welcome.js` — benvenuto, prova gratuita, blocco a prova finita.
- `photos.js` — foto prima/durante/dopo di lavori e bolle.
- `sync.js` + `firebase-config.js` — account e sincronizzazione (vedi GUIDA-ACCOUNT.md).
- `app.js`, `preventivi.js`, `bolle.js`, `fatture.js`, `promemoria.js`, `dacomprare.js` — le funzioni dell'app.

## Librerie
- [jsPDF](https://github.com/parallax/jsPDF) 2.5.2 (licenza MIT, in `vendor/`) per i PDF.
- [Firebase JS SDK](https://github.com/firebase/firebase-js-sdk) 11.10.0 (licenza Apache 2.0, in `vendor/`) per account e sincronizzazione.
