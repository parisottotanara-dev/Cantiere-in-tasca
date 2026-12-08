# Come pubblicare un aggiornamento

A ogni modifica aumentare **insieme** questi tre numeri, così l'app sul telefono si aggiorna da sola:

1. `version.txt` (es. `1` → `2`)
2. `APP_VERSION` in `app.js`
3. `CACHE` in `sw.js` (es. `cit-v1` → `cit-v2`)

Le memorie dell'app usano nomi propri (`cit.data.v1`, database `cantiere`, cache `cit-…`): non toccano quelli dell'app "Agenda Idraulico", che sta sullo stesso dominio.
