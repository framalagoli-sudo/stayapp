---
name: project-session-2026-11-29
description: "29/11/2026: metodotvb.it non su Google → piano Search Console automatica con OltreNova proprietaria (aspetta chiave Google Cloud di Francesco); il «525» era un mio errore; 307 lasciato; DNS apex di inlingua e Fondaco da correggere. Nessun codice."
metadata:
  type: project
  modified: 2026-11-29
---

**Sessione chiusa da Francesco**: «chiudi sessione e ripartiamo da qui, da questa schermata». Nessun codice, nessun deploy.

1. **metodotvb.it assente da Google** («con site: e nn esiste»): indicizzabile, robots e sitemap a posto; causa più probabile = Google non l'ha mai scoperto. Francesco: «un nuovo cliente che non passa da noi? non possiamo automatizzare tutto?» → «proprietario oltrenova e automatizziamo tutto». Piano e passi Google Cloud → [[project_search_console]].
2. **Il «525» non esiste — errore mio**: avevo provato `metodotvb.oltrenova.com`, il sottodominio vero è `metodo-tvb.oltrenova.com` e rimanda 307 a www.metodotvb.it, come tutti gli altri clienti con dominio proprio. Lezione: prima di dichiarare un guasto su un sottodominio, leggere l'hostname vero dalla tabella `domini`.
3. **307 → 308 ritirato**: il 307 del middleware è scelto e commentato (un permanente resta nei browser per sempre, non si toglierebbe a un cliente che se ne va); apex→www è il predefinito di Vercel; il canonical fa il resto.
4. **DNS dei clienti** (in DA_FARE C3): `inlinguaterni.it` senza www → vecchio hosting 195.110.124.133 con certificato non suo; `fondaconarni.com` senza www senza record. Valori dal pannello Domini.

**Ripartire così**: leggere DA_FARE.md; chiedere se ha creato progetto/account di servizio/chiave e a quale indirizzo Google aggiungerlo; se sì → prova su metodotvb prima di scrivere codice. Restano le cose del 25/11 (sonde del deploy fermato, acconti step 5, ZZ-ENUM, messaggio a Garage 22).
