/* Impostazioni del servizio Firebase per account e sincronizzazione (vedi GUIDA-ACCOUNT.md).
   Si copiano da console.firebase.google.com → Impostazioni progetto → Le tue app → Configurazione SDK.
   Non sono segrete: dicono solo all'app quale progetto usare. La protezione dei dati è data
   dalle regole di sicurezza del database (ognuno legge e scrive solo i propri dati).
   Con null l'app funzionerebbe senza account (solo dati sul dispositivo, senza prova a tempo). */
window.FB_CONFIG = {
  apiKey: 'AIzaSyATx1R0L_ttx4qduizgaooKv7i5uqlaAWU',
  authDomain: 'cantiere-in-tasca.firebaseapp.com',
  projectId: 'cantiere-in-tasca',
  storageBucket: 'cantiere-in-tasca.firebasestorage.app',
  messagingSenderId: '512025804553',
  appId: '1:512025804553:web:b0480987f006cca9a15dd8'
};
