/* Impostazioni del servizio Firebase per account e sincronizzazione (vedi GUIDA-ACCOUNT.md).
   Si copiano da console.firebase.google.com → Impostazioni progetto → Le tue app → Configurazione SDK.
   Non sono segrete: dicono solo all'app quale progetto usare. La protezione dei dati è data
   dalle regole di sicurezza del database (ognuno legge e scrive solo i propri dati).
   Finché qui c'è null l'app funziona senza account (solo dati sul dispositivo, senza prova a tempo). */
window.FB_CONFIG = null;
