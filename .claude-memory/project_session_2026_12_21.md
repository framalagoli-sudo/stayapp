---
name: project_session_2026_12_21
description: "21/12/2026 — eventi per Garage 22: riquadro «Come funziona», «Duplica», pagina evento nei colori del sito"
metadata:
  node_type: memory
  type: project
  originSessionId: 073de8f4-5728-4a9d-ab86-3622b3f42713
  modified: 2026-12-21T22:41:04.717Z
---

- Il PC si era spento (Kernel-Power 41 il 18/12, riavvii Windows Update): niente perso, `ee0ca981` era pubblicato.
- Garage 22 ha chiesto: «come funziona» sotto il titolo + duplicare gli eventi. Fatti entrambi (migration 150, eseguita da Francesco). Rassegne/categorie di eventi **rimandate** («ok duplica»).
- Francesco: «si porta i colori del sito su ogni pagina evento di ogni sito» → `lib/colore-leggibile.js` (`tintaLeggibile` mantiene la tinta; `readableOn` la sostituiva col nero). Garage 22 ha primary `#141414` (nero) e secondary `#9da079`.
- Correzione data a Francesco: il 48/24 può tornare dalle «Condizioni sotto il pulsante», che restano testo libero.
- ⚠️ Mio errore: `npx vercel ls --prod` fa scattare l'hook (regex `vercel.*--prod`) e lancia gli smoke in produzione. Mai comandi con «vercel» e «--prod» insieme fuori dal deploy.
- Stessa sera, Garage 22 voleva il riquadro in fondo (Francesco non era d'accordo): fatto a scelta per evento — posizione inizio/fine, ordine delle voci, «Prenota subito» sotto il titolo per tutti (migration 151).
- ⚠️ La stessa lezione dell'hook si è ripetuta: il comando che scriveva QUESTA nota conteneva il testo vietato e ha lanciato smoke sovrapposti al deploy. Le note che citano quel comando si scrivono con Write/Edit, mai da Bash.
- Il PC è rimasto senza memoria durante le sonde di sicurezza: Claude Code le ha fermate. Lanciarle una alla volta, server di sviluppo riavviato.
- 22/12: Francesco: «il recap sotto a prenota ora, prima del modulo, che fine ha fatto?» — era «Il prezzo comprende», tolto da me come doppione senza chiedere. Rimesso. Sua regola: il modulo riassume SEMPRE cosa si prenota (comprende o le opzioni), anche se il riquadro lo dice già.
- Deploy finali: `720102bc`/`8b1437b8` (posizione, ordine, prenota subito) e `94924c35` (comprende rimesso), smoke 74/74; sonde dell'ultimo ancora in corso alla chiusura.
- Le sonde dell'editor evento devono **aspettare** il campo (l'editor mostra «Caricamento…»): corrette probe-come-funziona e probe-mostra-posti.
- Aperte su Borgo del Lago: titolo del modulo «Francesco Malagoli», prova del modulo incorporato, email anche per i «Possibile spam»?
Link: [[project_session_2026_11_25]]
