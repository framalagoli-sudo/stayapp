---
name: project_session_2026_12_21
description: 21/12/2026 — eventi per Garage 22: riquadro «Come funziona», «Duplica», pagina evento nei colori del sito
metadata:
  type: project
---
- Il PC si era spento (Kernel-Power 41 il 18/12, riavvii Windows Update): niente perso, `ee0ca981` era pubblicato.
- Garage 22 ha chiesto: «come funziona» sotto il titolo + duplicare gli eventi. Fatti entrambi (migration 150, eseguita da Francesco). Rassegne/categorie di eventi **rimandate** («ok duplica»).
- Francesco: «si porta i colori del sito su ogni pagina evento di ogni sito» → `lib/colore-leggibile.js` (`tintaLeggibile` mantiene la tinta; `readableOn` la sostituiva col nero). Garage 22 ha primary `#141414` (nero) e secondary `#9da079`.
- Correzione data a Francesco: il 48/24 può tornare dalle «Condizioni sotto il pulsante», che restano testo libero.
- ⚠️ Mio errore: `npx vercel ls --prod` fa scattare l'hook (regex `vercel.*--prod`) e lancia gli smoke in produzione. Mai comandi con «vercel» e «--prod» insieme fuori dal deploy.
- Le sonde dell'editor evento devono **aspettare** il campo (l'editor mostra «Caricamento…»): corrette probe-come-funziona e probe-mostra-posti.
- Aperte su Borgo del Lago: titolo del modulo «Francesco Malagoli», prova del modulo incorporato, email anche per i «Possibile spam»?
Link: [[project_session_2026_11_25]]
