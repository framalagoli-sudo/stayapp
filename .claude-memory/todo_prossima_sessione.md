---
name: todo-prossima-sessione
description: "Da dove riprendere — 22/12 SESSIONE CHIUSA: ripartire da DA_FARE.md e project_session_2026_12_21 (eventi Garage 22 LIVE: come funziona, duplica, colori, posizione/ordine, prenota subito; dire a Garage 22). Prima: 29/11 SESSIONE CHIUSA: ripartire da DA_FARE.md e project_session_2026_11_29 (Search Console automatica: aspetta chiave Google Cloud di Francesco, prova su metodotvb prima del codice). Prima: 25/11 SESSIONE CHIUSA: ripartire da DA_FARE.md e da project_session_2026_11_25 (mostra posti LIVE; rilanciare smoke+sonde del deploy fermato; risposte su acconti step 5 e ZZ-ENUM). Prima: 20/11 SESSIONE CHIUSA: ripartire da DA_FARE.md; posta → POSTA.md, aspetta account AWS di Francesco. Prima: 19/11 SESSIONE CHIUSA: ripartire da DA_FARE.md (spam marcato LIVE dopo migration 147). Prima: 10/11 SESSIONE CHIUSA: calendario prezzi + offerte fase 2 LIVE (Automax), da spiegare ad Automax + 2 sonde. Prima, dal 01/11: sentinella A LIVE; Francesco deve scegliere dove gira la B (consigliata routine Claude in cloud), poi registro scadenze. Restano le 4 cose del 28/10 (Resend tracking/webhook, robots Cloudflare, frase privacy, Fatti trovare dall AI) e l allarme newsletter programmata ferma."
metadata: 
  node_type: memory
  type: project
  modified: 2026-11-24T13:24:05.511Z
  originSessionId: e263e4b1-058b-42a5-9135-875e7c667ea8
---

# Si riprende da qui

⭐ **21–22/12 — SESSIONE CHIUSA da Francesco** («devo staccare, chiudi sessione»). Fatto per Garage 22, tutto LIVE (migration 150 e 151 eseguite): riquadro «Come funziona» (posizione e ordine a scelta), «Duplica», «Prenota subito», pagina evento nei colori del sito; «Il prezzo comprende» nel modulo RIMESSO (l'avevo tolto senza chiedere). Ultimo deploy `94924c35`: smoke 74/74, pagina viva verificata; le sonde di sicurezza stavano ancora girando alla chiusura. **Ripartire così:** (1) `DA_FARE.md`; (2) leggere l'esito delle sonde di quel deploy (log in %TEMP%\deploy-1222.log, se c'è ancora) o rilanciarle una alla volta; (3) ricordare il messaggio a Garage 22 (due voci in C3); (4) domande aperte su Borgo del Lago. Dettagli → [[project_session_2026_12_21]].

⭐ **29/11 — SESSIONE CHIUSA da Francesco** («ripartiamo da qui, da questa schermata»). Nessun codice. metodotvb.it non è su Google → **Search Console automatica con OltreNova proprietaria**: piano pronto, gli ho dato i passi su Google Cloud (progetto, due API, account di servizio, chiave JSON — mi dice dove l ha salvata, non la incolla) e gli ho chiesto a quale indirizzo Google aggiungerlo. **Ripartire così:** (1) DA_FARE.md; (2) ha la chiave? → prova su metodotvb (verifica, aggiunta, sitemap) PRIMA di scrivere codice, perché decide se basta l account di servizio o serve OAuth; (3) le cose del 25/11 restano. Il «525» era un mio errore (sottodominio sbagliato). Dettagli → [[project_session_2026_11_29]], [[project_search_console]].

⭐ **25/11 — SESSIONE CHIUSA da Francesco** («quando riprendiamo riprendiamo da qui»). Fatto: consigli «Come arriva nella casella» nella newsletter; **«Mostra quanti posti restano»** sugli eventi (migration 149 eseguita, LIVE, `probe-mostra-posti` verde in produzione, CLAUDE.md nota 95). **Ripartire così:** (1) leggere `DA_FARE.md`; (2) rilanciare smoke e sonde di sicurezza del deploy `fa45b7c3`, fermato dal sistema per memoria (resti CI già tolti) — prima misurare la memoria del PC; (3) chiedere le due risposte aperte: acconti a passi di 5 → step 1? e ZZ-ENUM-A/B togliere?; (4) ricordargli il messaggio a Garage 22 su «Mostra quanti posti restano» (serata del 26/11 ora scrive «Restano 27 posti»). Dettagli → [[project_session_2026_11_25]].

⭐ **21–23/11 (ripresa il 24/11 dopo riavvio del PC)** — eventi con opzioni per Garage 22 LIVE e verificati sulla loro serata del 26/11 (nota 94). Niente perso. Domande aperte e dettagli → [[project_session_2026_11_21_23]]. Se il PC si riavvia di nuovo: la trascrizione `.jsonl` più recente in `~/.claude/projects/C--Users-francesco-progetti-hospitality/` dice dove eravamo.

⭐ **20/11 — SESSIONE CHIUSA da Francesco.** Nessun codice: webhook Resend iscritto a delivered/opened/clicked e provato (battito `consegna-posta` acceso); tetto Resend gratis 100/giorno superato il 19/11 da Garage 22 → piano **`POSTA.md`** (lib/posta/, newsletter su SES, servizio su Resend gratis, tetto per azienda). **Ripartire così:** leggere `DA_FARE.md`; se Francesco ha creato l account AWS si parte con POSTA.md (guidarlo, poi utente IAM solo invio); verificare che la prossima newsletter di Garage 22 abbia le «consegnate»; ricordargli il messaggio a Garage 22 (una newsletter al giorno). Resoconto → [[project_session_2026_11_20]].

⭐ **19/11 — SESSIONE CHIUSA da Francesco** («poi chiudi sessione e quando ripartiamo prendiamo il file appena scritto»). **Ripartire leggendo `DA_FARE.md`** (il «file appena scritto»), poi questo diario.
Fatto il 18–19/11: esportazione GDPR completa (A1), campo trappola che non scarta più da solo (richiesta Panoramic persa), **spam marcato invece di buttato** (migration 147 eseguita da Francesco il 19/11, pubblicato dopo; linguette «Richieste / Possibile spam» nel pannello moduli). Restano per Francesco: Turnstile sui siti dei clienti (domini nella chiave Cloudflare), riprovare il modulo di www.suitepanoramic.it (scrive al cliente). Prossimo per Ettore in DA_FARE A1: permessi dei collaboratori per entità (aspetta il suo «procedi»), conservazione dati, prova di ripristino.

📋 **Dal 18/11/2026 l'elenco delle cose aperte è `DA_FARE.md`** (radice del repo). Questo file è il diario delle sessioni: le voci aperte qui sotto sono state riportate lì; per sapere cosa resta, leggere quello.

⭐ **18/11 sera — pannello illeggibile col tema scuro del computer** (inlingua: categorie blog; Automax). Causa: globals.css di partenza di Next (#ededed + color-scheme dark). Tolto: `color-scheme: light` fisso. Più 74 grigi #bbb/#ccc → #8a8a8a e le etichette del menu laterale → #8b8ba3. Sonda nuova `tests/probe-colori-pannello.mjs` (43 pagine, tema chiaro e scuro). Francesco ha verificato da inlingua: «si vede, funziona». ⚠️ L'ultimo deploy (538b9bbe) è stato fermato per memoria DOPO smoke 74/74, durante le sonde di sicurezza: da rilanciare quelle e probe-colori-pannello (tolta a mano una ZZ-COLLAB-A rimasta).

⭐ **18/11 — sito Panoramic Luxury Suite Penthouse** nella struttura del cliente (azienda «Brunetti Giovanni» 96479848…, slug `panoramix-luxury-suite-penthouse`, nome corretto in «Panoramic»), LIVE su **www.suitepanoramic.it**, noindex di proposito (lo accende Francesco). Script `tests/costruisci-panoramic.mjs`, stato nella cartella del cliente. Tutti i «Prenota ora» → WhatsApp; modulo → brunettigio@gmail.com; carattere nuovo Jost (accoppiata «Essenziale»); intestazione chiara, nel layout classico i pulsanti «testo» sono menu al centro (SiteNav). L'azienda doppia creata dallo script è stata cancellata dalla route. Aperti: suitepanoramic.it senza www punta ancora ad Aruba (62.149.128.40); titoli delle tessere del mosaico e fascia che scorre restano in grassetto (cambiarlo tocca tutti i siti: chiedere).
✅ **18/11 — registrazione**: link di conferma «signup» con password (il magiclink la cancellava), probe-registrazione verde col controllo nuovo. **Editor evento**: «Caricamento…» finché i dati non arrivano. Deploy 49bbce43: smoke 74/74, sonde verdi tranne robots; probe-colori-pannello verde (43 pagine, due temi); Garage 22 ha compilato «Cosa comprende».

⭐ **11/11 — blocco prenotazioni/calendario/risorse CHIUSO.** Guida del pannello LIVE (nota 93; schede Prenotazioni e Calendario e risorse, 48 voci in DA_SCRIVERE). probe-widget-giornate sistemata e verde in produzione (una risorsa sola → date subito; casella privacy per etichetta). FEATURES e PROGETTO aggiornati all'11/11. Francesco si occupa lui di: prova «Modifica» + «Come funziona» da titolare, messaggio ad Automax. **Ripartire così:** prossimo gruppo di schede (proposto: Eventi, Contatti, Newsletter) oppure probe-registrazione (429); poi le cose aperte sotto.
⭐ **13/11** — «Cosa comprende il prezzo» sugli eventi (Garage 22, migration 146 eseguita da Francesco): sotto il prezzo, riepilogo, cassa Stripe, conferma, /en. Deployato, probe-evento-comprende verde in produzione. Da dire a Garage 22 di compilarlo (es. «Cena + spettacolo dal vivo»). Non provati: cassa Stripe vera, email in casella. Aperto: l'editor evento mostra il modulo vuoto prima dei dati (scrivere in quel mezzo secondo si perde) — proporre di non mostrarlo finché non carica. Poi guida: Richieste, Recensioni, Offerte.
⭐ **11/11 pomeriggio** — col «procedi» di Francesco: allarme `logError` (`newsletter-programmata:<id>`, max 1/ora) quando una newsletter programmata non parte; tolto `NewsletterArchivePage.jsx` (morto); schede guida **Eventi, Contatti, Newsletter** (45 da scrivere; prossimo gruppo proposto Richieste, Recensioni, Offerte). Deployato, smoke 74/74, probe-guida verde in produzione. Unica sonda rossa: probe-molti-indirizzi, robots.txt di Cloudflare senza sitemap ora su 6 sottodomini (era 4) — stessa decisione aperta.
⭐ **10/11 sera — SESSIONE CHIUSA da Francesco** («chiudiamo sessione e aggiorniamo ogni cosa»). Resoconto → [[project-session-2026-11-09-10]]; CLAUDE.md nota 92, FEATURES e PROGETTO aggiornati.
➕ 10/11 sera: **«Modifica» prenotazione LIVE** (nota 92); l'ultimo deploy fermato dal sistema per memoria alle sonde finali → 11/11 rilanciate a mano tutte e 14 rimaste: VERDI, nessuna ZZ rimasta. ➕ Stessa sera: corretto il noleggio di un giorno solo (13→13), LIVE e provato sul sito di Automax. **Ripartire così:** (1) chiedere se vuole il messaggio pronto per Automax (Risorse → Furgone → «Prezzi e regole» / «Offerte» → «Che tipo di offerta?»); (2) sistemare probe-widget-giornate e probe-registrazione (429); (3) poi le cose aperte qui sotto (sentinella B, Resend, robots, privacy, «Fatti trovare dall'AI»).

⭐ **10/11 — calendario dei prezzi + offerte (fase 1 e 2) LIVE** → [[project_tariffe_risorse]]. Chiusi 2 buchi (offerte su risorsa altrui, offerta slot non ricontrollata). Restano: spiegare ad Automax, due sonde da aggiornare. Liberati 4,6 GB su C: (Temp + vecchio chromium), npm-cache lasciata. Il resto qui sotto (sentinella B, Resend, ecc.) resta aperto e in attesa.

⭐ **01/11 sera — SESSIONE CHIUSA da Francesco** («chiudiamo la sessione e tieni in memoria tutto… ripartiamo da lì»). Cosa è stato fatto → [[project-session-2026-10-31-11-01]] · CLAUDE.md note 90–91.
**Ripartire così:**
1. **Sentinella B** — ultima domanda sua «ma hai fatto sia A che B?», risposto: solo A. Gli ho chiesto DOVE far girare la B: (1) routine Claude in cloud il lunedì (consigliata) o (2) cron dentro OltreNova. **Aspetta la sua scelta.** Primo pezzo in ogni caso: registro delle scadenze in PROGETTO.md (dettagli in [[project-sentinella-fornitori]]).
2. **Su Resend (lui)**: iscrivere il webhook https://www.oltrenova.com/api/resend-webhook a email.delivered/opened/clicked + Open/Click tracking sul dominio → poi Diagnostica → «Fai girare la sentinella adesso» (il ○ «Conferma di consegna» deve diventare ✓) e io lancio tests/probe-newsletter-statistiche.mjs --vivo.
3. Proposto e senza risposta: **allarme quando una newsletter programmata si ferma** (lista sparita → oggi solo nei log; agganciarlo a logError alert), poi il logo scuro su scuro nelle email delle automazioni.
4. Il resto in pausa: robots gestito di Cloudflare (4 ✗ in probe-molti-indirizzi), frase privacy aperture/clic, «Fatti trovare dall AI» (3 risposte), toggle AI bot di SeoGeoPage non letto da robots, Meta/WhatsApp.
⚠️ Il prossimo deploy porta in produzione anche il bump Dependabot #68 (già su main): prima `git fetch` + eventuale `npm install` in client-next.

⭐ **29/10 — RIPARTIRE DALL'ULTIMO MESSAGGIO DEL 28/10 sera** (Francesco non stava bene, ha chiesto di riprendere «da questa schermata»). Rimettergli davanti, con calma e in breve, le 4 cose aperte: (1) su **Resend** accendere Open/Click tracking sul dominio + iscrivere il webhook https://www.oltrenova.com/api/resend-webhook a email.delivered/opened/clicked → poi io rilancio tests/probe-newsletter-statistiche.mjs --vivo (stasera: invio OK, consegna dal webhook NON arrivata); (2) **Cloudflare robots.txt gestito** acceso sulla zona oltrenova.com (blocca i bot AI su *.oltrenova.com, sui sottodomini che rimandano niente sitemap): l'ha acceso lui? spegnere?; (3) frase **informativa privacy** su aperture/clic: sì/no; (4) **«Fatti trovare dall'AI»**: 3 risposte. Rilanciare anche le sonde di sicurezza dopo probe-cancella-entita-altrui (deploy 3 interrotto per memoria).

✅ **28/10** — (0) **Prima newsletter Garage 22 NON partita** (Resend ha rifiutato il blocco per l'email «lanterna»): corretto (commit 237927a8, LIVE, sonde newsletter verdi), newsletter «StandUp Comedy» poi INVIATA da Francesco a 30 (20:56). (0b) **Statistiche newsletter «Com'è andata»** LIVE (commit 7432c0e2+611aa1db, migration 143 eseguita): sonda locale verde (webhook firmato, permessi, pannello 1360/390); --vivo: invio e riga con resend_id OK, ma **nessuna consegna dal webhook in 2 min** → su Resend mancano probabilmente open/click tracking sul dominio e/o gli eventi email.delivered/opened/clicked sul webhook: Francesco deve farlo, poi rilanciare probe-newsletter-statistiche.mjs --vivo. In sospeso la frase sull'informativa privacy (aperture/clic) — chiesta a Francesco. ⚠️ **Cloudflare «robots.txt gestito» acceso sulla zona oltrenova.com**: su ogni *.oltrenova.com antepone il blocco di ClaudeBot/GPTBot/Google-Extended ecc. e sui sottodomini che rimandano al dominio del cliente serve SOLO il suo robots (senza sitemap: 4 ✗ in probe-molti-indirizzi, nuovi stasera). Contrasta con «Fatti trovare dall'AI»: decisione di Francesco. Deploy 3 interrotto per memoria bassa dopo gli smoke (74/74): resti ZZ puliti a mano, probe-enumerazione rilanciata verde; le sonde dopo cancella-entita-altrui non sono state rilanciate. (1) Garage 22 «impossibile inviare» = errore del LORO pc (detto da Francesco); colta l'occasione: i 4 pulsanti che mandano email ora dicono se Resend ha rifiutato (commit 658eefe2, LIVE, non cliccati dal pannello). (2) **Newsletter «Escludi chi è in…»** LIVE (commit 470bd12c, migration 142 eseguita da Francesco al 2° tentativo — il primo non era arrivato sul DB), sonda probe-newsletter-escludi.mjs verde in produzione (computer + telefono). Da dire a Francesco/Garage 22: Newsletter → bozza → sotto «Destinatari» scegliere la serata in «Escludi chi è in…». Annotato: invio PROGRAMMATO fermato da lista sparita lo dice solo nei log (da agganciare a logError). (2b) **Testo newsletter formattabile** LIVE (commit 2d6b6edb, probe-newsletter-testo verde in produzione). Nel deploy 1 rosso NON vero: probe-registrazione «il rinvio risponde uguale» = limite 5/ora di conferma-rinvio superato da due deploy in un'ora (rate_limits count 8): far riconoscere il 429 alla sonda. (3) **COSA IMPORTANTE detta il 28/10: «Fatti trovare dall'AI»** — SEO di tutte le pagine scritta dall'AI su nostra regia + ottimizzazione per le AI. Proposta data (5 pezzi: fondamenta automatiche JSON-LD server/llms.txt/robots · scheda dei fatti · AI scrive SEO per pagina con regia di Francesco · misura «Ti trova l'AI?» · checklist fuori sito); trovati: JSON-LD solo via JS (0 nell'HTML grezzo dei siti), /llms.txt 404, toggle AI bot di SeoGeoPage non letto da robots. Aspetta 3 risposte: ok al punto 1, chi vede la misura, approvazione titolare sì/no. Prima: (vecchio) Francesco ha «una cosa importante che fa la differenza su OltreNova» da dirmi: chiedergliela.

## ✅ (27/10) testo della sentinella mostrato il 01/11 e A costruita: NON riproporlo.

## ✅ 23/10 — permessi dei collaboratori chiusi (CLAUDE.md nota 84, SECURITY invariante 27)
- Francesco ha scelto il punto 1 di questo elenco (in ordine): 1 sicurezza collaboratori ✅ · 2 aprire le registrazioni (verifica email + Turnstile) · 3 intervista che costruisce il sito · 4 piccole (newsletter su fondo scuro, email «posto liberato» su evento passato, ripristino `contatti_attivita`, PR Dependabot stripe) · 5 Halloween 31/10 nel Club (testo suo).
- LIVE (commit 5575fe37 + test 56a1f28b). Deploy: smoke 1 rosso (prova IDOR col collaboratore senza permesso del sito → 403 prima del 404) → corretto il test; security spec 29/29 e 19 sonde verdi lanciate a mano in produzione.
- Fermato su ok di Francesco il suo `npm run dev` (5,8 GB): gli ho detto che non gli serve ([[feedback-server-sviluppo-non-serve-a-francesco]]).
- Da fare prima di un cliente con più sedi e collaboratori: permessi per entità lato server ([[project_backlog_staff_attivita_perm]]).
- ✅ 23/10 punto 4 (piccole) FATTO (CLAUDE.md nota 85): 🔴 webhook conti Stripe MAI funzionato (parseThinEvent → parseEventNotification) corretto; newsletter fondo scuro già ok (misurata); email «riprenota» a evento concluso tolta; ripristino contatti_attivita ok (letto). Stripe 23 NON unita (aspetta sandbox attiva).
- ✅ Francesco 23/10: sulla dashboard Stripe entrambi i webhook (requisiti Thin, pagamenti Istantanea) **Attivi, tasso di errore 0 %** → Stripe non ha mai consegnato un evento a webhook-account (nessun cambio di requisiti finora): niente perso, e la correzione arriva prima del primo evento vero. Il test «evento di prova» non fatto: la prova sarà il primo evento reale (allarme se il conto si blocca).

## ✅ 23/10 punto 2 — registrazione con conferma email LIVE (CLAUDE.md nota 86), registrazioni ancora CHIUSE
- Commit ca889896 + b3fa3331 (Studio contenuti: blocco «senza azienda» solo dove parte l'AI — il primo deploy aveva un rosso smoke sul super_admin). Ultimo deploy: Vercel + push + smoke 74/74 ok; sonde fermate DAL SISTEMA per memoria a metà (sweep, rls, colonne verdi; da molti-indirizzi in poi NON girate) → rilanciare le sonde a mano quando la memoria lo permette (solo se Francesco dice ok).
- ✅ Francesco 23/10: Supabase «Allow new users to sign up» OFF (manual linking e anonymous OFF, Confirm email ON). Verificato: signUp diretto → signup_disabled; createUser, magiclink, invite, recovery ok. Sonde rilanciate a mano in produzione: 17/17 verdi (probe-registrazione compresa; il falso rosso di probe-permessi-collaboratori su completa-registrazione è dichiarato SOLO_SU_SE_STESSO).
- ⏳ Francesco NON vuole aprire le registrazioni per ora (interruttore: Impostazioni → «Registrazioni pubbliche»). Quando vorrà: ok ad aprire le registrazioni pochi minuti per `node probe-registrazione.mjs --signup` in produzione (la route vera non è mai stata provata dal vivo).

## ⏸️ 23/10 — META/WHATSAPP IN PAUSA (Francesco: «mettiamolo in pausa, lo facciamo dopo»)
Tutto il blocco 18/10 qui sotto resta valido così com'è: si riprende dal punto 1 (config webhook in dashboard). In pausa con lui anche: la prova dal vivo della scelta «giorno di uscita» di Automax (blocco 17/10) e il «Mandala a me» dei resoconti (blocco 15/10). Ricordarglielo a inizio sessione finché non li riprende.

✅ 25/10: **email: il testo del visitatore resta testo** (CLAUDE.md nota 87, SECURITY inv. 28, commit 4fb74574) — LIVE insieme al Dependabot #66; deploy tutto verde (smoke 74/74 + tutte le sonde, compresa la nuova probe-email-sicure). NON verificata a occhio un'email vera in casella dopo il cambio: chiedere a Francesco di mandarsi un messaggio dal modulo contatti di un suo sito con un nome tipo «<b>prova</b>» e guardare che arrivi scritto così, e che grassetti/a-capo delle email normali siano a posto.
✅ **26/10** ([[project-session-2026-10-26]]): risponditore **rimandato a quando c'è WhatsApp** (4 messaggi in 5 mesi dalle porte previste). Fatti: buco `/api/requests` + 3 porte senza limite (LIVE), **annullamento dell'ospite + lista d'attesa automatica** (migration 141, CLAUDE.md nota 89). Da chiedere a Francesco: prenotare un evento di prova e guardare l'email di conferma (frase del termine + link «Annulla»), e l'email «Si è liberato un posto».
🔒 **27/10: Next 15.5.28 LIVE** (commit 668c63e6; GHSA-2464 RCE immagini SVG critica + GHSA-p3m5 DoS; deploy tutto verde, avvisi Dependabot chiusi «fixed»). Gli avvisi erano aperti dal 25/10 e nessuno se n'era accorto. Proposto a Francesco: (1) attivare email Dependabot su GitHub; (2) agente settimanale che legge gli avvisi e prepara la correzione — **aspetta la sua risposta**. PR #67 (Next 16) resta aperta di proposito.
🖥️ **26–27/10, PC di Francesco** (dettaglio in [[project-session-2026-10-26]]): nessuno script malevolo trovato; i riavvii sono BSOD 0xEF ricorrenti. Liberati 9 → 33,5 GB su C: (cache npm + Temp >7 giorni, con suo ok; Download non toccata). **Da ricordargli**: copiare i dati del Toshiba E: (blocchi danneggiati, «Futura Vacanze»), `sfc /scannow` + `DISM /RestoreHealth` da admin (lo guido io), PostgreSQL 9.5 ✅ spento e disabilitato da lui il 27/10 (verificato: Stopped/Disabled), Google 18 GB da guardare, memoria piena (Chrome). Primo deploy dopo la pulizia: `npx vercel` riscarica, un po' più lento.
(storico) **RISPONDITORE**: progetto dato il 25/10 (bozza dai dati veri, approvazione con un tocco, poi pilota automatico per le domande semplici; lib/conoscenza-attivita.js condivisa col chatbot; tabella proposte = base della coda degli agenti; link firmato monouso per «Invia» dall'email). **In attesa di 2 risposte di Francesco**: (1) «Invia» direttamente dall'email sì/no; (2) porte della prima versione = messaggio dal sito + richieste dall'app del QR.

➕ **25/10, deciso con Francesco:** quando si riprende Meta, la App Review deve includere ANCHE i permessi di **pubblicazione su Instagram e Facebook** (pubblicare da OltreNova) — stessa app, una revisione sola. Regole di progetto in [[project-agenti-automatismi]].

## ⏸️ 18/10 — META/WHATSAPP avviato col numero di test (in pausa dal 23/10)

Sessione dedicata a Meta. Accesso a developers.facebook.com **OK** (blocco dispositivo superato). App ID `28469155976047675`, business_id `245401402797669`.

**FATTO oggi:**
- ✅ Numero di test Meta trovato e usato: **+1 555 658-7398** · Phone Number ID **1436368769549848** · WABA ID **1100326706242983**. Mandato **«hello_world»** al cellulare di Francesco dalla dashboard → **ARRIVATO**. (Meta → telefono confermato; il suo numero come *destinatario* non rischia niente, non viene registrato sull'API.)
- ✅ Su Vercel (produzione) 3 chiavi su 4: `META_APP_ID` (io, CLI, = 28469155976047675) · `WHATSAPP_WEBHOOK_TOKEN` (io, CLI) · `META_APP_SECRET` (Francesco, **rigenerato** in dashboard + messo su Vercel — valore MAI passato in chat). **Manca `META_ES_CONFIG_ID`** (serve solo al Livello 2 / Embedded Signup, non al test).
- ✅ **Deploy fatto** (deploy.ps1, exit 0, 18 sonde verdi nonostante RAM ~2,6 GB) → chiavi applicate. **Webhook GET verify provato dal vivo: risponde la challenge, HTTP 200** → `WHATSAPP_WEBHOOK_TOKEN` e `META_APP_SECRET` sono vivi in produzione.

**🔑 Valore del token webhook**: è su Vercel come `WHATSAPP_WEBHOOK_TOKEN`. Per rileggerlo: `cd client-next && npx vercel env pull --environment=production` (finisce in `.env.local`, gitignored). Altrimenti rigenerarlo e aggiornare Vercel + Meta. (Non lo scrivo nei file memoria: finiscono nel repo.)

**⛔ SCOPERTA IMPORTANTE — corregge la memoria:** il **Tech Provider NON è registrato**. La dashboard oggi mostra *«Decidi come vorresti iniziare la registrazione»* (Independent Tech Provider vs Solution Partner, entrambi «è richiesta l'analisi dell'app»). La memoria/WHATSAPP.md del 30/09 «Tech Provider approvato» era **SBAGLIATA** (corretto in WHATSAPP.md e CLAUDE.md). App **NON pubblicata**. Questo **blocca**: (a) ricevere i messaggi **veri** dei clienti (webhook in arrivo), (b) l'**Embedded Signup** per i clienti veri (Livello 2). `whatsapp_business_management`/`messaging` = «Pronta per il test» (standard: basta per il dev; serve Accesso avanzato via App Review per il live).

**SI RIPRENDE DA QUI** (priorità decise da Ettore — Francesco: «decidi tu le priorità»):
1. **Finire la config del webhook in dashboard** — Francesco era *esattamente qui* quando ha chiuso. WhatsApp → Configurazione → «Configura webhook»:
   - URL callback: `https://www.oltrenova.com/api/whatsapp/webhook` (**www**, mai l'apex)
   - Verify token: (quello su Vercel, vedi sopra come leggerlo)
   - «Verifica e salva» (già provato: funziona) → sottoscrivere i campi **`messages`**, **`message_template_status_update`**, **`account_update`**.
   - Poi pulsante **«Test»** della dashboard sul campo `messages`. ⚠️ ATTESO: se il payload di test di Meta non è firmato col nostro app secret, il nostro webhook risponde **401** («firma non valida») — **non è un errore, è la sicurezza che funziona** (vedi `webhook/route.js`, `firmaValida`). Se è firmato, 200.
2. **Validare il NOSTRO invio in dev mode** col numero di test (prova che `lib/whatsapp.js` → Graph → telefono funziona, non solo il pulsante di Meta). ⚠️ I nostri 5 template del catalogo NON sono sul WABA di test (si creano su un WABA vero solo via `connect`/Embedded Signup): sul numero di test si manda «hello_world» o un testo libero nella finestra 24h. Il token del numero di test è **segreto e scade in 24h** → inserirlo nel DB (azienda `ZZ`) senza passarlo in chat: script locale che lo legge da una env var del terminale di Francesco.
3. **Traguardo PUBBLICAZIONE** (il palo lungo, per lo più attesa Meta): **verifica azienda** (DA RIVERIFICARE: le schermate di oggi — «Successivo: verifica dell'azienda» — suggeriscono NON completa; memoria conflittuale, 15/09 respinta→reinviata, 30/09 «approvata») + **Independent Tech Provider** + **App Review** con **2 video** (registrabili in dev mode: un messaggio ricevuto su WhatsApp, la creazione di un modello). Solo dopo: ricezione reale + Embedded Signup + sonda `probe-whatsapp-numeri` verde.

**⛔ Non toccare adesso**: la registrazione Tech Provider (traguardo 3), «Registra il tuo numero di telefono» e «Aggiungi il pagamento» (sono per un numero **reale** / Livello 2, non per il numero di test).

**Numero per il test reale (Livello 2), quando ci arriviamo**: NON il suo personale (verrebbe tolto dal suo WhatsApp; la coesistenza richiede l'app WhatsApp Business che non ha). Vie pulite: un **fisso** non-WhatsApp (verifica con chiamata, gratis) o una **prepagata da pochi euro**. Le SIM/numeri virtuali (VoIP, usa-e-getta) spesso rifiutati da WhatsApp: evitarli.

---

## ✅ FATTO 17/10 — calendario «conta il giorno di uscita» + scelta obbligatoria nel setup (Automax)
- ✅ **Fix backend LIVE e verificato** (commit 055571ae): `/api/booking/occupancy` ora usa `fineOccupazione` come il sito → il 18 risulta occupato anche in admin. Sonda `probe-calendario-uscita.mjs` verde in produzione (deploy completo, exit 0).
- ✅ **Setup risorsa reso a prova di fraintendimento** (commit 448548c6, in deploy quando scrivo): la vecchia spunta ambigua sostituita da **due opzioni esplicite con esempi** (hotel = ultimo giorno libero; noleggio = ultimo giorno occupato), **scelta OBBLIGATORIA senza preselezione** per le risorse a giornate (non si salva finché non si sceglie). Stesso dato `disponibilita.conta_giorno_uscita`; risorse esistenti invariate.
- ⚠️ **La UI è scritta e da PROVARE dal vivo** (non ho fatto un browser-probe per i vincoli di memoria/reset; il build gate protegge dalla sintassi). Verifica: `/admin/booking/risorse` → nuova risorsa → modalità «a giornate» → devono comparire le due opzioni e il «Salva» resta disattivato finché non se ne sceglie una. Se si rompe l'editor, è lì.
- Storico del sintomo originale sotto.

## 🐛 (storico) calendario admin ignorava «conta il giorno di uscita» (Automax, 17/10)
- **Sintomo** (Automax, segnalato da Francesco): prenotazione Cirulli Romina 17→18 inclusi. Sul **sito** il 18 è rosso/occupato (corretto); nel **calendario admin** il 18 risulta prenotabile.
- **Causa certa** (diagnosi dal codice): la risorsa ha `disponibilita.conta_giorno_uscita: true` (noleggio auto → l'ultimo giorno conta). Il **sito** usa `fineOccupazione(risorsa, dal, al)` in `lib/booking-giornaliero.js` (se `conta_giorno_uscita` → `giornoDopo(fine)`, quindi occupa anche il 18). Il **calendario admin** (`GET /api/booking/occupancy`, consumato da `BookingCalendarioPage.jsx`) ha una COPIA inline di `giorniOccupati(b)` che fa `iso >= b.data_fine → break`, cioè tratta SEMPRE l'ultimo giorno come uscita libera (stile hotel) e IGNORA `conta_giorno_uscita`.
- **Fix**: in `occupancy/route.js` sostituire il loop a mano con l'uso di `fineOccupazione` (occupa finché `iso < fineOccupazione(ris, b.data, b.data_fine)`). Serve leggere `risorse.disponibilita.conta_giorno_uscita` per ogni risorsa (oggi la route NON fa join su `risorse`). Doppione da eliminare: una formula sola. Verificare dal vivo su Automax (il 18 deve diventare occupato anche in admin). Nessuna migration.
- ⚠️ Mentre c'ero (giro 9) ho già validato le date in `occupancy`/`prenotazioni` — non toccare quella parte, è ortogonale.


## ▶️ 17/10 — agente che prova a entrare: TUTTI i giri del baseline fatti (note 81–83)
- Francesco: «fai tutti i giri senza chiedere, se trovi buchi risolvi e poi rendiconti». Fatti i 6 giri rimasti (G9–G14, commit 3c03e609 + docs 02c64e71). **Due buchi veri chiusi**: 🔴 G10 copertina cross-tenant (`/api/upload/cover` scriveva `cover_url` su qualunque entità senza controllo di proprietà → defacement); 🟠 G12 SSRF nei webhook in uscita (nuovo `lib/url-sicuro.js`). Irrobustiti: date dei filtri booking (G9), rate-limit su 4 scritture pubbliche (G14). G11/G13 nessun buco.
- **17 sonde di sicurezza verdi in produzione** (deploy fermato dal sistema a metà per memoria, ma Vercel aveva già pubblicato e il push era avvenuto; 13 sonde girate nel deploy + 4 a mano, tutte verdi). 6 sonde nuove in deploy.ps1.
- ⚠️ Il deploy completo (smoke + 17 sonde, alcune con browser) è TROPPO per la RAM del PC (2–3 GB liberi): il sistema lo ferma a metà. NON è un errore: Vercel pubblica e il push avviene prima delle sonde. Se ricapita, completare le sonde a mano (le 4 finali sono fetch-only, leggere).
- Roadmap dei giri e classi ancora fuori baseline (log fornitori, pentest esterno): [[project_agente_attaccante]].
- Il loop LLM autonomo resta per DOPO il lancio (deciso, vedi sotto).

## ▶️ 17/10 — agente: i 2 primi giri (storico, note 81–82)
- Primo giro: dirottamento → buco newsletter `entity_id` chiuso (commit 5f03fd47), sonda `probe-dirottamento.mjs`. Secondo giro: **XSS stored** → **nessun buco**, difese reggono su tutte le vie (testo-ricco, safeUrl/siteHref, getEmbedUrl, embed sandbox senza allow-same-origin, sanitize-html del blog). Sonda nuova `probe-xss-pubblico.mjs` (in deploy.ps1), verde in produzione.
- ⚠️ La sonda XSS NON fa grep sul corpo grezzo (i dati dei blocchi sono JSON inerte nella pagina): misura il **browser** e il **DOM**. 6 falsi rossi alla prima stesura, corretti.
- **DECISO (Francesco «mi torna»): il loop LLM autonomo si fa DOPO IL LANCIO**, con utilizzo vero (oggi la piattaforma è in test, qualche suo piccolo cliente, 90% seguiti da lui). Fino ad allora **zero euro**: sonde gratis a ogni deploy + giri manuali di Ettore a costo zero. Quando si fa: NON a ogni deploy (= ~90 $/mese col suo ritmo); gira solo ≥1 settimana + diff di sicurezza, mirato al diff, tetto 5 $/mese fail-closed via `chiamaAI` → ~2–4 $/mese Sonnet (<1 $ Haiku). Dettaglio in [[project_agente_attaccante]].
- ✅ Committato e pushato (commit 0102af27, rebased sopra il merge Dependabot #64): `probe-xss-pubblico.mjs` + deploy.ps1 + docs. NESSUN deploy di produzione (nessun cambio al codice dell'app).
- ⚠️ Su origin/main c'è il merge Dependabot #64 (bump minori) NON ancora deployato in produzione: partirà al prossimo deploy vero. Aperte le PR Dependabot `stripe-23` e `next-16` (next-16 = upgrade grosso rimandato, serve migrare i params).
- Classi ancora da guardare nei giri successivi: iniezione nei filtri, abuso/rate-limit (senza volume), contenuto dei file caricati, log dei fornitori.

## ▶️ 16/10 — sicurezza: enumerazione chiusa (nota 80, commit ddca0a05), Next 15.5.27, SENTRY_DSN tolta
- Francesco: «manutenzione e sicurezza hanno la priorità». Sonda `probe-enumerazione.mjs` (in deploy.ps1). Trovato e chiuso: resend-invite verso utenti di altre aziende (🔴), commenti su post altrui, vetrina in bozza pubblica, sei route che rivelavano l'esistenza. Se fosse mai stato usato: solo dalla cronologia Resend.
- Prossimi di sicurezza che servono a lui: rotazione META_APP_SECRET, contratto art. 28 coi clienti, log dei fornitori. ✅ La **chiave fisica sugli account è GIÀ fatta** (Google al massimo + Advanced Protection, login via Google ovunque; 17/07, riconfermato 17/10 — vedi `SICUREZZA-ACCOUNT.md` e [[project_session_2026_07_17]]). NON riproporla come da fare.
- Poi, proposto: intervista che costruisce il sito (STRATEGIA §6.4 p.5).

## ▶️ 15/10 sera — «Stile sezione» uguale per tutti i blocchi LIVE (nota 79, commit 2fe3fb22)
- Francesco: «tutti i blocchi non sono uguali nello stile… a chi funziona a chi no». Sonda nuova `tests/probe-stile-blocchi.mjs` (38 blocchi × 12 opzioni, `--sito-scuro`): prima fino a 29/38 e 36/38 con difetti, ora 0 in produzione.
- Il «blocco staff» di inlingua chi-siamo era un **Carosello** (ignorava lo stile), non il Team: ora ha bianco + alone come scelto.
- ✅ 16/10 secondo giro («sistemare tutto»): 52 blocchi provati, Banner CTA e Numeri con sfondo/alone, frecce con «Colore icone», Vetrina/Modulo/Negozio/Menù/Prenotazione sistemati sui siti scuri. Gli sfondi mai mostrati di 15 banner riallineati all'aspetto di oggi (scelta di Francesco). Nota 79.
- Detto a Francesco: nella Chi siamo pubblicata di inlingua il carosello ha ancora i testi d'esempio («Seconda scheda», «Scrivi qui il testo…»).

## ▶️ 15/10 pomeriggio — chat tolta, StayApp Development cancellata, interprete LIVE
- Francesco: «togli la chat — se collegheremo whatsapp non ha più senso» → tolta tutta (nota 78, commit d2c8f3c9, menu e app del QR verificati in produzione). «StayApp Development si ma si può cancellare» → cancellata dalla route (era tutta di prova: 2 strutture, 4 contatti di prova, il suo account f.malagoli@futuravacanze.it — cancellato anche quello; sottodomini staccati da Vercel).
- **«Dimmi cosa cambiare»** (nota 77): da far provare a Francesco dal pannello, anche a voce (Chrome chiede il permesso del microfono la prima volta). Dal punto 5 restano: l'intervista nell'AI Builder e le richieste di foto per sezione.
- Stripe sandbox: Francesco non sapeva come lanciarlo → gli ho spiegato `! cd tests && node stripe-sandbox-link.mjs` + link da aprire con i dati di prova.
- `probe-seo` nel deploy segnala due titoli di eventi di Garage 22 sopra i 60 caratteri (il conto include `&quot;`): basso, non sicurezza; da guardare se la sonda conta le entità HTML.

## ▶️ 15/10 — resoconto per email FATTO e SPENTO (CLAUDE.md nota 76, migration 139–140 eseguite)
- Francesco: «la mail se la vuoi impostare ma poi devo attivarla io» · «per adesso il club non ha senso» · cadenza «solo ogni settimana o ogni mese», la sceglie LUI dal cruscotto (il titolare no; predefinito ogni mese, scelto da me e detto a lui).
- **Da fare lui**: Impostazioni → «Resoconti per email ai titolari» → «Mandala a me» (primo invio vero, non l'ho mai visto arrivare in una casella), poi accendere. StayApp Development riceverebbe il mese: è un'azienda sua?
- Trovato e corretto: le tabelle del Club NON erano nel backup notturno (lib/backup.js). Il giro del 16/10 03:00 è finito «ok»; il contenuto si vede solo scaricando un archivio (la chiave R2 di lettura non è sul PC).
- Club e «com'è andata» dopo un consiglio: fermi per decisione di Francesco.
- ✅ 15/10 stesso giorno, LIVE: **stato vero del conto Stripe** (puoIncassare chiede a Stripe; Garage22 verificato 6 € come prima) · **sonde e sottodomini** (giro domini salta aziende «ZZ…» sia pendenti sia riparazione; 3 sonde TEST- → ZZ-) · **onboarding v2** («Che attività hai?», lib/crea-entita.js usata dalle 3 route). CLAUDE.md nota 54 e roadmap.
- ❓ **Chiesto a Francesco 15/10**: la voce di menu «Chat» (`menu-pannello.js`, `/admin/chat`) porta a un 404 da quando il menu è a dati (24/09): la pagina Next non è mai esistita (c'è solo `components/admin/ChatPage.jsx`, mai montato). La vede Borgo del Lago (funzione chat accesa) e chi «vede tutto». Nell'app del QR la scheda Chat NON è raggiungibile (BASE_NAV non la contiene): nessun ospite può aver scritto. 7 messaggi in tabella, tutti di prova del 27/04. Togliere la voce = sua decisione; alternativa: montare ChatPage, ma sarebbe una casella che nessun ospite può riempire.
- ⏳ Da Francesco: `node stripe-sandbox-link.mjs` (dalla cartella tests) per avere un conto di prova ATTIVO — senza, la cassa vera di probe-risorse-pagamento in locale si ferma.
- Una sonda in produzione ha dato UNA volta 404 «Non trovato» da requireSuperAdmin, non riprodotto: ora la lettura del profilo fallita si scrive nei log (`[auth] requireSuperAdmin`). Se ricapita, cercare quella riga nei log Vercel.
- Prossimo, dal piano: interprete vocale nell'editor (STRATEGIA §6.4 punto 5) — chiedere a Francesco prima: è una funzione nuova grossa. Registrazione aperta: mancano verifica email e Turnstile.

## ▶️ 15/10 mattina — sessione del 13–14/10 chiusa a posteriori (reset del PC)
- Verificato a freddo: repo pulito e su GitHub, deploy di ieri sera in produzione, nessun residuo di prova, 1 super_admin, Club con 0 contenuti e 4 consigli in bozza. Nota: [[project_session_2026_10_13_14]].
- Aggiornati PROGETTO.md (date, 253 route, migration 138, tabelle Club, §11), FEATURES.md, SECURITY-CHECK.md (14/10).
- Il «PROSSIMO» resta quello del 14/10 sera qui sotto.

## ▶️ 14/10 sera — strategia + «Cosa succede» / «Cosa fare adesso» (CLAUDE.md nota 74, STRATEGIA §6.4)
- Lunga conversazione di strategia con Francesco (vedi [[project_positioning_target]], [[project_agente_vocale]]): a chi si vende (chi fa siti/social per altri), niente white label, ~80 €/mese × 200, il consulente dentro OltreNova. Il partner («gestore») è **parcheggiato**. Ordine deciso: cruscotto + consulente PRIMA dell'interprete vocale; Stripe aspetta il primo cliente che collega il conto.
- Fatto: cruscotto e consigli in Dashboard (commit de8130fb). I 4 consigli sono **bozze mie, visibili solo al super_admin**: **Francesco deve riscrivere i testi (quando lo dai · perché · cosa fargli fare) e approvarli**. Gli ho proposto uno schema da compilare.
- Da chiedergli: togliere la vecchia riga di numeri della Dashboard (visite e contatti ora compaiono due volte) — cambio che il cliente nota, serve il suo sì.
- Landing: lui vuole «consulenti» al plurale; gli ho detto una volta che «consulenza strategica guidata da Francesco» è vera e altrettanto forte. Decide lui.
- **Club OltreNova LIVE** (nota 75, migration 137 eseguita da Francesco): regia in /admin/club (solo super_admin), carta «Oggi per te» in Dashboard, archivio. Vuoto: **Francesco deve preparare i primi contenuti** (Halloween il 31/10). Nessuna voce di menu finché non c'è contenuto: chiedergli il sì. Consigli personali ora nella regia (migration 138, LIVE): i 4 di partenza sono BOZZE, Francesco deve rivederli e attivarli.
- Dashboard riordinata LIVE (testata, Cosa succede con recensioni, cosa fare, Oggi + In programma, siti, contatti; vecchia riga tolta con ok di Francesco). Sicurezza: firma dei byte prima di sharp + sharp 0.35.5 (GHSA-wq5f-xc86-pv6w). next 15.5.24 ha advisory ISR «self-hosted»: su Vercel da verificare se ci riguarda, poi eventuale 15.5.28.
- PROSSIMO concordato: la mail settimanale/mensile (Francesco: «metti la mail per ultima»).
- Dopo: «com'è andata» dopo un consiglio, resoconto settimanale + report mensile per email, poi interprete vocale nell'editor, intervista nell'AI Builder, richieste di foto per sezione.

## ▶️ 14/10 — «Modifica sulla pagina» da telefono (CLAUDE.md nota 73)
- Francesco: l'editor da telefono «in sede di vendita ci caratterizzerebbe» → «si ok». Fatto: sotto i 1000px, la pagina vera a tutto schermo, un tocco sceglie la sezione e la scheda sale dal basso; «+» sopra/sotto la sezione scelta, sezioni pronte, Chiedi all'AI, Stile, Salva/Pubblica. Niente trascinamento né scrittura sulla pagina (scelta mia, detta a lui prima).
- Sonda `tests/probe-editor-telefono.mjs` verde in locale; `probe-editor-visuale.mjs` riallineata a due nomi cambiati (era la sonda a dare rosso).
- **Deve provarlo lui dal suo telefono**: una pagina → «Modifica sulla pagina» → tocca una sezione → cambia il titolo → Salva. La simulazione non sostituisce un telefono vero (tastiera che sale, Safari).
- Ordine dopo, detto a lui: stato vero del conto Stripe (nessun cliente l'ha collegato, quindi può aspettare la vendita, non il primo cliente).

## ▶️ 13/10, quarta parte — «Marchio e stile» e caratteri rifatti, LIVE (CLAUDE.md nota 72)
- Francesco: i font «macchinosi», logo/header/footer «sparpagliati… ho fatto fatica io»; poi «sposta senza problemi - sistema come pensi sia meglio». Fatto: un pannello solo (logo, copertina, colori, caratteri) per i tre tipi, aperto anche dall'editor visuale («Stile»); 18 accoppiate; social e frase con intestazione e piede; «Aspetto» → «Marchio e stile». Provato in produzione (`probe-marchio-stile.mjs`, menu identico alla fotografia aggiornata, siti dei clienti senza regole nuove).
- **Deve provarlo lui**: una pagina → «Editor visuale» → «Stile» → un'accoppiata (es. «Locandina»): la pagina accanto cambia.
- Poi («si vai avanti cosi finiamo con questo aspetto»): icona del sito e parola in evidenza nei titoli, FATTE e provate in produzione. Resta di proposito fuori il carattere blocco per blocco. I caratteri si caricano ancora da Google: prima di allargare ancora, verificare la questione privacy (sentenza tedesca citata a memoria).
- Il pannello «Stile» nell'editor copre la parte destra della pagina invece di stringerla: da migliorare se gli dà fastidio.

## ▶️ 13/10, terza parte — galleria delle sezioni pronte LIVE (CLAUDE.md nota 71)
- Francesco: «template come fa Elementor… per me puoi procedere». Fatta la galleria (20 sezioni, 7 categorie, anteprima vera nei colori del sito), provata in produzione con `tests/probe-sezioni-pronte.mjs`. **Deve guardarla lui e dire quali sezioni gli piacciono**: una pagina → «Inserisci sezione pronta».
- **Secondo giro** (lui: «a livello di design siamo molto molto basic… potresti stupirmi»): copertina divisa e tipografica (`hero.layout`), blocchi `mosaico` e `scorrevole`, 27 sezioni. LIVE e provato in produzione. Aspetta il suo giudizio; idee successive solo se le chiede: linea del tempo, recensione in grande con foto, prezzi a schede con quella consigliata in risalto.
- (Primo giro) Detto a lui: le sezioni sono pulite ma non «da vetrina» — il limite sono i blocchi che abbiamo. Per il salto servono varianti nuove (copertina divisa testo/foto, mosaico) e altre sezioni: aspettano il suo giudizio sulla prima ventina.
- Aperti: «salva questa sezione come modello» (non fatto); Newsletter su fondo scuro illeggibile (difetto del blocco).

## ▶️ 13/10, seconda parte — cinque blocchi nuovi LIVE (CLAUDE.md nota 70)
- «falle tutte e 5»: Titolo, Citazione, Schede a linguette, Tabella, Popup. Provati in produzione (`tests/probe-blocchi-nuovi.mjs` verde: corpo grezzo, computer, telefono, valori ostili, /en, tabella costruita dal pannello) e nell'editor visuale in locale. **Francesco deve provarli**: una pagina → «Editor visuale» → colonna dei blocchi → «Tabella» (o Popup, Schede a linguette).
- Detto a lui: il popup ricorda «già visto» nel browser del visitatore (anche il suo: finestra anonima per riprovarlo); citazione e popup non li scrive l'AI; la tabella non ha «Chiedi all'AI» né «Riscrivi».
- **Non provato**: `probe-editor-visuale.mjs` in produzione coi cinque tipi (verde in locale); `generate-site` con lo schema nuovo.
- Punto 4 ancora aperto: anche oggi una sonda locale ha lasciato un sottodominio `zz-visuale-…` su Vercel (tolto a mano). La pulizia dal locale non può staccarlo: manca il token.
- **Prossimo**: (3) stato vero del conto Stripe, (4) sonde e sottodomini, (5) onboarding v2. Dei blocchi restano le proposte non approvate in [[project_blocchi_ricognizione]].
- Alla chiusura della sessione del 13/10 mancano ancora: `PROGETTO.md` e la nota di sessione.

## ▶️ 13/10 — «Riscrivi i testi con l'AI» LIVE (CLAUDE.md nota 69), migration ferme alla 136
- Fatto e provato in produzione (4 giri con l'AI vera, 0,0013 $ a richiesta): in cima alla scheda di ogni sezione (editor visuale ed elenco) e nel tasto destro. **Francesco deve provarlo**: una pagina → apri una sezione con del testo → «Riscrivi i testi con l'AI» → «Più corto».
- Limite detto a lui: il codice ferma i **numeri** nuovi, non le frasi (l'AI vera ha aggiunto «premi per la qualità dei nostri servizi» a un «3 premi» dettato): i testi vanno riletti.
- **Prossimo, in ordine proposto** (lui ha detto «ok vai» all'elenco del 13/10): (2) i blocchi che mancano — linguette, tabella di confronto, citazione, titolo, popup; (3) stato vero del conto Stripe; (4) **le sonde lasciano sottodomini `zz-…` su Vercel**; (5) onboarding v2.
- **Punto 4, misurato il 13/10**: il giro dei domini in produzione (ogni 15 min) registra un sottodominio alle entità di prova mentre la sonda gira; se la sonda viene fermata, o pulisce dal locale (dove manca il token di Vercel), l'hostname resta agganciato. Il 13/10 ne ho tolti 17 vecchi (ok di Francesco: «vai con la pulizia») + `struttura-test.stayapp.it` dal vecchio progetto, poi altri 5 lasciati dalle mie sonde del giorno. Sul progetto restano 22 domini, nessuno di prova. Lasciati: `struttura-test.oltrenova.com`, `prova.oltrenova.com`.
- **Fondaco Narni**: `fondaconarni.com` senza `www` non ha record A (zona sui nameserver SiteGround). Francesco: «dopo faccio fondaco». Servono due A su `@`: i valori si leggono dal pannello Domini. Quando dice fatto: verificare che l'indirizzo senza www apra col certificato. Domanda senza risposta: di chi è l'account SiteGround che tiene quella zona.
- L'email di Vercel «3 domains need configuration»: `*.oltrenova.com` è un falso allarme (proxy di Cloudflare).
- Recensioni inventate dall'AI: sempre senza risposta, non riproporre.
- ⚠️ Sonde: `innerText()` senza `timeout` dentro un ciclo di attesa blocca la sonda per mezz'ora (30 s a giro); una sonda fermata a mano lascia azienda, utente e sottodomini di prova — pulire subito.

## ▶️ 12/10, seconda parte — «Chiedi all'AI» dentro la pagina LIVE (CLAUDE.md nota 68)
- Fatto e provato in produzione: «+» → riquadro sulla pagina → «Chiedi all'AI» → la sezione arriva lì. Francesco deve ancora provarlo lui: una pagina → «Editor visuale» → «+» fra due sezioni → «Chiedi all'AI».
- **Punto aperto con Francesco**: lui aveva proposto recensioni inventate dall'AI su richiesta; io ho detto no (pratica commerciale scorretta) e non l'ho costruito. Non ha ancora risposto. Non riproporlo io; se insiste, prima una verifica legale vera.
- Prossimo sul filone: «Riscrivi questa sezione» (AI su un blocco che c'è già), poi i blocchi che mancano (linguette, tabella, citazione, titolo, popup).

## ▶️ Chiusura del 12/10 sera — migration alla **136**, tutto live, repo allineato
- **Si riparte dal punto 4 del piano: l'AI dentro la pagina** (nell'editor: scrivere/riscrivere il testo di un blocco). Prima di scrivere: guardare cosa c'è già (`ai-fill`, `from-document`, `chiamaAI`, tetto per azienda) e portare a Francesco una proposta corta.
- Da far provare a Francesco: editor visuale (tre giri), sezioni condivise (pagina → «Rendi condivisa» → altra pagina → blocco «Sezione condivisa»), foto in grande (serve un sito con una galleria: oggi nessuno ce l'ha).
- Idea nuova in valutazione: agente AI al telefono tipo bookli.ai → [[project_agente_vocale]], `STRATEGIA.md` §6.3. Aspetta una sua decisione sul prototipo.

## ▶️ 12/10 — editor visuale rifatto dopo la prima prova di Francesco
- Bocciato alla prima prova (blocco trascinato = fascia vuota; si scriveva a sinistra e non si vedeva niente). Ora: il blocco nasce già scritto e i testi si scrivono sulla pagina con un clic (CLAUDE.md nota 64, lib/editor-visuale.js). **Deve riprovarlo lui**: pagina di Guru → Editor visuale → trascina «FAQ» → clicca una domanda sulla pagina e scrivi.
- **Secondo giro lo stesso giorno** («termina questo editor»): foto con un clic sulla pagina, elementi di lista (copia/togli/sposta), «+» fra le sezioni, tasto destro, tasti, struttura della pagina, Contenuto/Stile, tablet, Pubblica. **Deve provarlo lui.**
- **Terzo giro** («parti dal punto 1»): grassetto/corsivo/link/a-capo nei paragrafi, «Aggiungi la foto» dove manca, intestazione e piede → Sito web, avviso d'uscita. Due corse «si perdono lettere scrivendo in fretta» chiuse alla radice (CLAUDE.md nota 64).
- **Punto 2 fatto il 12/10**: blocchi «Contatti e orari» (tipo `recapiti`, legge dalle Informazioni) e «Listino prezzi» (`listino`) — CLAUDE.md nota 65. Il vecchio blocco `contatti` della home di **Fondaco Narni** è diventato «Contatti e orari» il 12/10 (ok di Francesco; titolo «Contatti» scelto da me, detto a lui). L'AI è stata istruita sui due blocchi il 12/10 (sonda `probe-ai-blocchi.mjs`, solo in produzione). Ricognizione dei blocchi mancanti portata a Francesco: le foto che si ingrandiscono FATTE il 12/10 (nota 67); il resto aspetta il suo sì — vedi `project_blocchi_ricognizione`.
- **Punto 3 fatto il 12/10**: sezioni condivise LIVE (migration 136, CLAUDE.md nota 66, sonda `probe-sezioni.mjs`). **Francesco non le ha ancora provate.** Limiti detti a lui: testi non scrivibili sulla pagina, versioni salvate del sito senza le sezioni, traduzione corretta a mano pagina per pagina. Primo uso vero il 12/10: metodotvb, pulsante e banner ripetuti sono due sezioni condivise (pagine identiche prima e dopo; copia di prima in `progetti/backup-pagine-tvb-fondaco-2026-10-12.json`).
- **Piano concordato il 12/10, quello che resta**: (4) AI dentro la pagina. Poi: schede a linguette, tabella di confronto, citazione, titolo, popup; opzioni solo-telefono, larghezza del contenuto, copia stile.
- Restano fuori di proposito: colonne libere annidate (decisione sua). Francesco: «i clienti non usano i blocchi perché la piattaforma è in sviluppo» — niente misura d'uso prima di aggiungerne.
- Piccolo, da fare: i numeri animati delle statistiche diventano scrivibili solo a conteggio finito; il menu laterale non avvisa delle modifiche non salvate.

## ▶️ 11/10 — sessione lunga in autonomia (Francesco ha lasciato il PC acceso). Migration ferme alla **135**.
- ✅ **Editor visuale delle pagine** LIVE e provato in produzione (CLAUDE.md nota 64, sonda probe-editor-visuale.mjs): pulsante «Editor visuale» nell'editor di una pagina. Francesco NON l'ha ancora visto: fargli aprire una pagina di Guru → «Editor visuale» → trascinare un blocco, cliccare una sezione. Chiedergli se lo vuole come modo predefinito (oggi lo è l'elenco) e se servono le colonne libere (cambio di forma dei dati: decisione sua).
- ✅ Corretti due difetti del testo formattato (aprire un blocco lo segnava «non salvato»; scrivendo in fretta si perdeva una lettera).
- ✅ Stripe: nome «OltreNova» e icona nell'iscrizione dei clienti (li ha messi Francesco; verificato su un link vero).
- ✅ Editor dell'assistente a 360px riaperto in produzione: a posto.
- ⏳ Posta di Guru: sempre in attesa del clic di verifica del cliente su infogururoma@gmail.com.
- ⏳ Automax: conto Stripe a metà, deve finire da Account → Pagamenti.
- Aperti come prima: stato vero del conto Stripe (serve Francesco 5 minuti per la sandbox) · Meta/WhatsApp (serve lui) · onboarding v2 · banner dei cookie sulla barra in basso delle app del QR.

## ▶️ 10/10 sera — SESSIONE CHIUSA. Migration ferme alla **135**. Cosa è stato fatto → [[project-session-2026-10-10]] · CLAUDE.md note 60–62

### ⛔ PRIMA COSA: posta di Guru — 11/10: zona ATTIVA, MX e SPF di Cloudflare misurati, catch-all creato; MANCA SOLO la verifica di infogururoma@gmail.com da parte del cliente, poi la prova di invio di Francesco (passi sotto: storico)
1. Misurare se il cambio nameserver è visibile: Resolve-DnsName -Name gurumanagement.it. -Type NS -Server 8.8.8.8 -DnsOnly → deve dare mona / quincy.ns.cloudflare.com. Su Cloudflare la zona passa da Pending ad Active.
2. Guidare Francesco (PRIMA spiegare il disegno in tre righe, poi i clic): Email → Email Routing → Enable; destinazione infogururoma@gmail.com (il cliente deve cliccare il link di verifica); Routing rules → Catch-all → Send to an email; togliere a mano da DNS → Records i tre MX mailspamprotection.com e il TXT SPF dnssmarthost.net, lasciare _dmarc e i tre record del sito (2 A + CNAME www, DNS only).
3. Rimisurare: MX route1/2/3.mx.cloudflare.net, SPF _spf.mx.cloudflare.net, sito ancora 200 da Vercel, www ancora 307. Poi una prova vera di Francesco.
4. Finché non è fatto, la posta @gurumanagement.it va al server SiteGround che si spegne: se l hosting è già scaduto le email tornano indietro.

### Subito dopo
- ✅ 11/10 **Banner dei cookie: pulsanti fissi sopra il banner** (scelta B di Francesco) + editor assistente a una colonna su telefono — LIVE, CLAUDE.md nota 63, sonda probe-banner-cookie.mjs.
- ⏳ **Stato vero del conto Stripe** — Francesco ha scelto la strada 1 (attivare un conto di prova nella sandbox, poi correggere puoIncassare). Misurato 11/10: nessuno dei 4 conti sandbox è attivo eppure la cassa si apre; l iscrizione ospitata ha un CAPTCHA e l API rifiuta i dati dell intestatario (forbidden) e il conto bancario → la deve fare Francesco a mano: `cd tests; node stripe-sandbox-link.mjs` stampa il link (conto acct_1UATI4L24buL8fjD, ora «pending», tipo persona fisica messo da me). Quando è «active»: puoIncassare chiede statoAccount (memoria breve; su ERRORE di Stripe resta il sì di prima, mai «gratis» per un guasto), aggiornare probe-risorse-pagamento 1b (a metà → niente cassa, niente allarme) e controllare probe-evento-riepilogo (usa acct finto → errore → sì).
- ✅ 11/10 **Pannello Domini corretto e LIVE** (rispondeDaNoi, sonda probe-dominio-altrove.mjs; CLAUDE.md nota 62).
- Guru: far provare a Francesco il modulo contatti (gurumanagement.it/p/contatti → deve arrivare a infogururoma@gmail.com); chiedere se serve un utente titolare.
- info@oltrenova.com è solo un inoltro: se serve rispondere da lì, Zoho resta da aprire (decisione sua).
- Resta dal 09/10: «Aggiungi opzione» del chatbot tagliato di 2px a 360px; banner dei cookie che copre un elemento fisso su telefono.
- Poi l ordine di prima: META / WhatsApp · stato vero del conto Stripe · onboarding v2.

### Il PC
Server di sviluppo: si avvia solo per le prove e si ferma subito dopo, controllando la porta 3000 (accordo del 10/10). I comandi in sottofondo muoiono dopo 2 ore e lasciano il processo orfano che risponde 500.

## ▶️ 05/10 — SESSIONE CHIUSA (03–05/10). Tutto live. Migration eseguite fino alla **133**

Cosa è stato fatto → [[project-session-2026-10-03-05]] · `CLAUDE.md` note 44, 55, 56.
Prima di toccare contatti o newsletter: [[reference-contatti-porta-unica]], [[reference-newsletter-editor-e-disiscrizione]].

### Si riparte da qui (ordine proposto, decide Francesco)
1. 🟦 **META / WhatsApp** (resta il primo: «ricordiamoci META»). Passi nel blocco 30/09 qui sotto. In più, da provare alla prima prova col numero di test: chi scrive entra fra i contatti e apre una trattativa; lo STOP toglie il consenso solo in quell'azienda (scritto il 04/10, mai provato dal vivo). Poi: campagne per **lista** come le newsletter, e via i tag col titolo dell'evento.
2. ✅ **Booking RISORSE come gli eventi — FATTO e LIVE l 08/10** (migration 134 eseguita; CLAUDE.md nota 44; sonda probe-risorse-pagamento.mjs). Scelta presa col «procedi» di Francesco: si paga online SOLO con conferma automatica.
   - ✅ **Link di pagamento per le prenotazioni prese a voce — FATTO e LIVE 08/10** (migration 135; CLAUDE.md nota 57; sonda probe-link-pagamento.mjs). Copia link, WhatsApp (wa.me), email; 24 ore; la prenotazione non cambia. Scelte prese da me e dette a Francesco, in attesa di conferma: 24 ore, a scadenza torna «si paga sul posto», annullando si ritira.
   - ✅ **Avviso al titolare per le risorse** (email, `risorse.avvisa_titolare`): Francesco ha detto SI; WhatsApp quando ci sarà Meta (punto segnato in `avvisaTitolare`).
   - ⚠️ NON provato: un pagamento vero da link in produzione (serve un cliente col conto attivo: Garage 22 è il primo candidato) e l arrivo in casella dell avviso al titolare.
   - **Da fare prima del link**: `puoIncassare` dice sì appena esiste `stripe_account_id`, anche col collegamento a metà (la cassa poi non si apre: prenotazione valida, si paga sul posto, allarme). Salvare lo stato vero del conto (charges_enabled) dal webhook-account.
   - Visti e non toccati: nessuna email al titolare per una prenotazione di una risorsa; annullando con la cassa aperta la cassa resta pagabile (arriva l allarme «da rimborsare»). La conferma via email quando il titolare approva una richiesta è NUOVA: gli ho detto che la tolgo se non la vuole.
3. 🎯 **Onboarding v2** per la registrazione aperta (blocco 30/09).
4. 📧 Posta: in attesa per scelta di Francesco.

### Da guardare a mano (non ho potuto)
- Una newsletter di prova aperta in **Outlook per Windows**: c'è la correzione standard per la larghezza, nessuno l'ha vista.
- Francesco ha già visto in Gmail che «Annulla iscrizione» compare ✅.

### Decisioni chieste a Francesco e ancora senza risposta
- Doppia conferma via email per chi spunta «Avvisatemi…» nei moduli? (oggi no)
- Togliere «rimetti in attesa» fra i pulsanti delle prenotazioni evento?
- Totali a € 0 su UOMA / Spallino (prezzo messo dopo le prenotazioni).
- BRUFENOCENE: 4 in lista d'attesa e capienza non impostata.
- Interruttore per modulo «apre una trattativa» (proposto, non chiesto).
- Miniature dei modelli più grandi o ingrandibili con un clic (offerto).
- Newsletter a blocchi con lo stesso editor del sito: parere dato («andiamo per pezzi»), non un lavoro approvato.

### Da fare, piccole
- Sonda in `deploy.ps1` per «stessa azienda, collaboratore senza permesso»: la sweep prova solo «un'altra azienda», ed è la classe che ha lasciato passare la rubrica (SECURITY-CHECK, aggiornamento 05/10).
- Unire il doppione su Garage 22 (stessa persona, due email): lo decide il titolare dalla scheda.
- Misurare fra 1–2 settimane le non pagate di Garage 22 prima/dopo il riepilogo (deploy del 03/10).
- `tests/ripristino.mjs`: verificare che carichi `contatti_attivita` dopo `contatti` (il backup la esporta dal 04/10; il ripristino non è stato riprovato).
- In locale manca `npm install` in `client-next/` e `tests/` dopo Dependabot #58.
- Non mandare l'email «posto tornato disponibile» per un evento già concluso.

## ▶️ 01/10 — EVENTI CON PAGAMENTO CORRETTI (LIVE)
- Chi non paga non è prenotato: nota 44 di CLAUDE.md, [[reference-eventi-chi-non-paga]].
- ✅ Le 5 non pagate di Luca Zesi Live Show annullate il 01/10 su decisione di Francesco (posti 20 → 3, tutti pagati).
- Da fare: booking RISORSE con lo stesso schema (cassa senza scadenza, nessun cron); non mandare l'email «posto tornato disponibile» per un evento già concluso.

## ▶️ 30/09 — SESSIONE CHIUSA. Si riprende da qui (ordine concordato con Francesco)
0. ✅ 30/09 **`posti_riservati` chiuso** (Francesco: «vedi tu»): `postiPubblici()` manda solo `posti_online`; sonda colonne pubbliche su TUTTI gli eventi con colonne vietate. Nota in CLAUDE.md §44.
1. 🟦 **META / WHATSAPP — «ricordiamoci META» (Francesco, 30/09).** ✅ **Tech Provider APPROVATO** (Francesco, 30/09). Su Vercel c'è solo `WHATSAPP_TOKEN_KEY`; mancano `META_APP_ID`, `META_APP_SECRET`, `META_ES_CONFIG_ID`, `WHATSAPP_WEBHOOK_TOKEN`. Passi: configurazione Embedded Signup in dashboard (→ config id) · webhook su **www** con token di verifica · rigenerare il token client incollato in chat il 15/09 · chiavi su Vercel + redeploy · prova col numero di test (Garage 22 pilota) · coesistenza · tariffe Meta Italia · 2 video App Review. ✅ Deciso 30/09: collegamento SOLO super_admin per ora («non farlo vedere a Garage 22, è l'unico che accede al pannello e non vorrei che si inalberi»); quando si apre, solo `admin_azienda`, mai lo staff (`lib/whatsapp-pilota.js`, cancello nella route). **Ambiente di test = Giochi senza Panciere** (0 consensi WA, 0 automazioni, 0 eventi futuri), collegato dal super_admin. ⚠️ `info@oltrenova.com` è l'indirizzo dell'app Meta: la migrazione della posta non deve farlo rimbalzare. Vedi WHATSAPP.md (aggiornamento 30/09), [[reference_meta_app_setup]].
2. 🎯 **Onboarding «Inizia qui»**: ⚠️ esiste già `components/admin/OnboardingPage.jsx` (wizard di giugno mai collegato: tipo + nome → crea la prima entità → logo) — trovato DOPO aver scritto IniziaQui: è la base della v2, da adattare alle categorie. ✅ prima versione LIVE il 30/09 (nota 54, sonda `probe-inizia-qui.mjs`). Resta la seconda, da fare PRIMA di aprire le registrazioni: passo «che attività hai?» (categorie NOSTRE, ok di Francesco) che crea entità + categoria per chi si registra da solo; escape del nome azienda nell'email di benvenuto. Cosa mostra oggi ai clienti: Automax 5 dati mancanti + primo contatto; Giachini logo; Giochi email+telefono; inlingua descrizione; Borgo (struttura+ristorante) sito da fare — Francesco: «lo gestisco io, no problema».
3. 📧 Posta (sotto): **in attesa per scelta di Francesco (30/09: «per la posta aspettiamo»)**; servono le 3 risposte.
- ✅ 29–30/09 fatto: «Aspetto dell'app» + Garage 22 scuro + verde/grigio nelle app → [[project-session-2026-09-29-30]].
- Da proporre (non approvato): verde WhatsApp e #777 anche sul **sito**.
- ⚠️ Smoke 30/09: «QR Code» (/admin/qrcode) rimasto in «Caricamento…» oltre 9,5 s una volta, passato al secondo tentativo. Non toccato da noi: se ricapita, indagare la lentezza.
- Sul PC resta un node su :3000 avviato il 23/09 (non di questa sessione): non toccato.


## ▶️ 27/09 — POSTA ELETTRONICA: si fa alla prossima sessione (decisioni prese, vedi [[project-posta-elettronica]] e STRATEGIA §4.6)
- **Da Francesco servono**: (1) elenco caselle attuali su `oltrenova.com`; (2) chi legge le 3 caselle di Guru Management (solo lui → 3 alias nello Zoho di OltreNova, gratis e può rispondere; altre persone → inoltro Cloudflare); (3) dove è registrato `gurumanagement.it`.
- **OltreNova**: Francesco apre Zoho Mail Lite da **zoho.eu** (paese Italia), aggiunge `oltrenova.com`, mi manda il TXT di verifica → io su Cloudflare, MX ANCORA NO → migrazione IMAP da SiteGround (host IMAP + password) → MX/SPF/DKIM su Zoho, **record Resend intatti** (`send.oltrenova.com`, `resend._domainkey`) → prova dal vivo (arriva, parte, non in spam; `info@` usato da Meta) → seconda copia → solo allora spegnere SiteGround.
- **Guru**: salvare le mail vecchie; DNS da SiteGround a Cloudflare (ricopiare i record); poi posta; poi sito su OltreNova; poi disdetta.
- **Clienti nuovi**: posta intestata a loro (Zoho/Google/Microsoft o inoltro Cloudflare); noi DNS e prima migrazione. Pagina di istruzioni da mettere nell onboarding.
- ⚠️ Garage 22 e Fondaco Narni hanno DNS su SiteGround e nessun MX: spostarli PRIMA di disdire SiteGround (Francesco: «ci penseremo poi»).
- Dependabot #53 (supabase-js, lucide-react, dompurify, aws-sdk minori) è su main, NON ancora deployato: parte al prossimo deploy.

## ▶️ 24/09 — F0 + F1 dei preconfiguratori LIVE (sessione ancora aperta, docs da aggiornare alla chiusura)
- **F0** `4820c0d7`: `FUNZIONI_AZIENDA` in `lib/funzioni.js` + menu da `VOCI`/`MENU_PER_RUOLO` in `AdminLayout.jsx`. Sonda `tests/probe-menu-pannello.mjs` + `menu-pannello.atteso.json` (14 scenari, identici in prod).
- **Cancello** `65923449`: `verifica-regole.mjs` ora capisce il menu a dati (voce spostata ≠ tolta; chiave tolta da `voci:[…]` = tolta). Provato su ramo usa e getta.
- **F1** `262b47ce`: `/admin/funzioni` + `GET /api/admin/funzioni-uso` (solo super_admin) + `requireSuperAdmin` in `lib/server-auth.js`. Sonda `probe-funzioni-uso.mjs` verde in prod.
- ⚠️ Deploy da bash: `powershell.exe -NoProfile -ExecutionPolicy Bypass -File deploy.ps1 > log 2>&1`. Con `*>` dentro PowerShell l'avviso di npx su stderr diventa errore (ErrorActionPreference Stop).
- ✅ **Account orfani BLOCCATI** (ban, reversibile) su ok di Francesco: 5 staff + il titolare di Futura Vacanze. Resta attivo `oltrenova@gmail.com` (admin_azienda senza azienda, ultimo accesso 24/04): chiedere cosa farne.
- 🔴→✅ **Buco di sicurezza chiuso e LIVE** `37c61a0b`: DELETE /api/ristoranti|attivita/:id di un'ALTRA azienda → 200 e domini della vittima staccati da Vercel. Ora `cancellaEntita` (lib/cancellazione.js) chiede «è sua?» prima di tutto. Sonda `probe-cancella-entita-altrui.mjs` in deploy.ps1. Audit log: mai sfruttato.
- ✅ **Migration 127 eseguita e verificata** (11 FK in cascata, orfani a zero). `probe-cancella-azienda.mjs` in deploy.ps1: nessuna riga, file o account resta.
- ✅ `oltrenova@gmail.com` bloccato su ok di Francesco («sono io ma se non serve via»): 0 account senza azienda attivi.
- ✅ **F2 LIVE** (migration 128 eseguita): tabella `profili_mestiere` + 6 profili, scheda «Profili di mestiere» in /admin/funzioni con anteprima del menu (oggi 41 voci; Locale 25, Struttura 30, Da zero 18). Sonda `probe-profili-mestiere.mjs` verde in prod (non in deploy.ps1). Il cancello ora confronta l'intero diff (voci spostate fra file).
- ✅ **Menu nuovo LIVE** `e4f8e035` (autorizzato da Francesco «ci sta così»): costruisciMenu() in components/admin/menu-pannello.js è l'unica regola (barra + anteprima profili). Gruppi Il tuo sito · Contenuti · Clienti · Promozione · Impostazioni. Sito web = 1ª voce. Funzioni dell'entità solo super. Breadcrumb dai nomi del menu. Dashboard «Il tuo sito» → /sito.
- ✅ **25/09 — CATEGORIE LIVE E ASSEGNATE** (migration 129 eseguita). 9 entità con categoria, verificate col menu VERO di ogni titolare (`tests/probe-menu-clienti.mjs`, a mano: accesso di prova con 2FA fatto come una persona, poi cancellato; MAI spegnere il 2FA dei clienti). Garage 41→24 voci, Giochi 21, Giachini 23, Automax 26, TVB 27, inlingua 26, Borgo 29–30. Protezioni: funzione di entità con contenuti non si spegne; funzione di azienda USATA resta (lib/uso-funzioni.js, misura condivisa con la pagina Uso) → TVB tiene Piano editoriale+Studio contenuti, Automax Offerte, Borgo Blog. Pubblico invariato (verificato: solo TVB Vetrine off→on, non letto dal pubblico).
- ✅ **Categoria alla nascita LIVE** (25/09): le 3 route POST accettano `profilo` solo dal super_admin; `SceltaCategoria` obbligatoria in area Aziende e pagine elenco attività/ristoranti. Provato nel browser e in produzione. Le sonde ora puliscono dalla route (`cancellaAziendaDiProva`): 21 hostname orfani staccati da Vercel (restano 19 veri).
- ➡️ **PROSSIMO: onboarding «Inizia qui»** (STRATEGIA §4.1).
- ✅ «Parto da zero» rinominato **«Base»** (25/09, decisione di Francesco), chiave `da_zero` invariata, nessuna entità lo usa.
- Annotati 25/09: pagina elenco Strutture non crea per il super_admin (manca azienda_id); lo smoke security.spec cancella dal DB e può lasciare hostname su Vercel.
- 🐛→✅ Trovato: il titolare di D.O. Giachini non vedeva NESSUNA voce del suo sito (aziende.moduli.attivita=false) — ora conta se l'entità esiste.
- ⚠️ Il menu non si disegna finché azienda+entità non sono caricate (prima: lampo con tutte le voci; e con ruolo sconosciuto il menu nuovo mostrava tutto).
- ⚠️ `probe-molti-indirizzi` si è interrotta UNA volta nel deploy senza messaggio (dopo metodo-tvb); rilanciata verde. Se ricapita, indagare.
- ⚠️ Script node dentro heredoc bash: `\` diventa `` → regex e escape si rompono. Usare String.fromCharCode(92) o l'Edit.
- Annotati, non toccati: staff col permesso «ristorante» NON vede le sezioni dell'entità nel menu; Vetrine in nessun menu; strutture cancellabili solo da super_admin/admin_gruppo (ristoranti e attività anche dall'admin azienda); tendina «Azienda attiva» non si aggiorna dopo una cancellazione; export GDPR per azienda copre ~15 tabelle su ~50; cancellando UNA entità restano eventi/articoli/offerte con entity_id pendente (scelta di prodotto).

## ▶️ 23/09 pomeriggio — SESSIONE DI STRATEGIA CHIUSA (nessun codice, migration ferme alla 126)

**Leggere prima `STRATEGIA.md`**: è il documento cardine → [[project-strategia-cardine]] · [[project-session-2026-09-23-strategia]]

### Il prossimo lavoro: preconfiguratori F0 + F1 (via libera di Francesco)
- **F0** (2 sessioni): catalogo unico in `lib/funzioni.js` esteso alle ~25 voci di livello
  azienda + **un menu solo** al posto dei tre scritti a mano in `AdminLayout.jsx`
  (super_admin / admin_azienda / staff con i `perm.*`). **Nessun cambio visibile**: prima di
  toccare, scrivere la sonda che fotografa il menu di ogni ruolo, e dopo confrontarla.
  ⚠️ I permessi staff non coincidono 1:1 con le voci (`perm.newsletter` apre anche WhatsApp,
  `perm.eventi` anche Offerte, `perm.shop` Prodotti + Shop).
- **F1** (1 sessione): area super_admin «Funzioni e profili» in sola lettura con la matrice
  aziende × funzioni (accesa e usata / accesa e vuota / spenta).
- **Prima chiedere a Francesco** (domande lasciate aperte):
  1. i profili di partenza vanno bene? (locale con eventi · struttura ricettiva · scuola e corsi · catalogo e noleggio · professionista · parto da zero)
  2. le funzioni a zero (shop, loyalty, automazioni, gift card) fuori dai profili nuovi ma in «Aggiungi funzioni»?
  3. perché Giochi senza Panciere raccoglie le iscrizioni col form builder e non con gli eventi?
  4. le decisioni di `STRATEGIA.md` §7 (più clienti o che paghino di più · verticale eventi · data commercialista · città/consorzio per l'aggregatore).
- Aggregatore: niente da costruire, ma **i sei vincoli di §6.2** valgono già per F2/F3 (adesione come prova, dati strutturati, una proiezione pubblica a colonne elencate, canonical al cliente, host → rete nel middleware, ordinamento neutrale). Da verificare se le entità hanno già le coordinate.

Tutto quello che segue (22–23/09 mattina) resta valido.

## ▶️ 23/09 — SESSIONE CHIUSA (Ettore). Nessuna migration nuova: ferme alla **126**

1. ✅ **Hydration evento + blog risolta** — la causa vera era la **lingua** (`_lang` esiste solo nella riscrittura del middleware, non nell'URL del browser); la diagnosi del 22/09 era un artefatto di localhost. Chiusi nello stesso giro: condivisione articoli con URL **vuoto**, `?back=` aperto verso siti esterni. Smoke 74/74 → [[project_backlog_hydration_evento]] · note 47 `CLAUDE.md`, SECURITY §0 inv. 19
2. ✅ **Domini tripli** — il giro notturno leggeva `entita` tre volte (via `ENTITY_TABLES`) e creava tre sottodomini, due in 404. Codice corretto; i due di Ristorante Borgo del Lago staccati da Vercel (`npx vercel api … -X DELETE`) e cancellati, su autorizzazione di Francesco → nota 48
3. **Borgo del Lago** (ristorante + struttura) usa **solo le web app** dell'app del QR, internamente: il sito è su WordPress, la migrazione verrà. Le due entità sono `active:false` ma **devono restare raggiungibili** — non «sistemare» quel flag.

### Nuovi aperti dal 23/09
- ❓ **Meta Tech Provider**: `PROGETTO.md` §2.6 lo dà **approvato il 18/09**, la roadmap di `CLAUDE.md` lo elenca ancora come da fare. Chiedere a Francesco quale è vera e allineare.
- Su `/en` il pulsante «Torna a <sito>» della pagina evento resta in italiano.
- Blog: date con `toLocaleDateString` senza fuso → un articolo pubblicato vicino a mezzanotte può mostrare giorno diverso fra server e browser (altro #418 possibile, raro).
- Sul PC di Francesco c'erano processi in ascolto su **:3001–:3009** (vecchi dev server?): non toccati.
- ⚠️ `TaskStop` su un `npm run dev` in background chiude la shell ma **non** il node figlio: fermarlo per PID.

---

## ▶️ 22/09 — SESSIONE CHIUSA. Tutto live. Migration eseguite: fino alla **126**

**Due giorni di lavoro, tutto in produzione e verificato dal vivo.**

### Blocchi e registro visivo
1. **Team in tre varianti** — `griglia` (quella di sempre, resta il predefinito dei siti online) · `ritratti` · `editoriale`. I blocchi nuovi nascono «ritratti». Su Metodo TVB i soci sono in «editoriale» → [[reference_blocco_team_varianti]]
2. **Vetrina: «numeri in evidenza»** — barra dell'avanzamento e tessere con icona; **quali numeri lo dice il preset**, non il codice. Poi **video** (YouTube/Vimeo) e **mappa** nel dettaglio di un progetto, via i campi riservati (decisione di Francesco), «Capitale richiesto» → «Investimento totale» → [[reference_vetrina_evidenza]]
3. **Separatore a forma**: prende il colore della sezione sotto. Era bianco fisso — su un sito scuro, una fascia bianca in mezzo alla pagina.
4. **CTA ricorrenti su Metodo TVB** (pulsante progetti + banner) su tutte le pagine tranne dove non ha senso.

### Eventi (migration 125 e 126, entrambe eseguite)
5. **Note nel modulo** di prenotazione, su pagina evento **e** app del QR. La colonna c'era da sempre: mancava il campo.
6. **«Chiedi il telefono per forza»**, interruttore per evento (125).
7. ⛔ **Il modulo dentro l'app del QR era ROTTO**: non mandava il consenso privacy → **400 a ogni prenotazione**, per un mese, senza spunta da mettere → [[reference_modulo_prenotazione_evento]]
8. **Posti riservati al telefono** (126) + **avviso a soglia** (restano 5 · esaurito). Nato dal sold out di Garage 22: 60 posti, 29 nel sistema, **una sola** prenotazione telefonica segnata su trenta → [[reference_posti_riservati_eventi]]

### inlingua Terni — rifatto da brief
9. Home e **11 pagine interne** allineate: testi ufficiali del cliente verbatim, registro di inlingua Verona (turchese, Sora), contatti veri, SEO locale su ogni pagina (titoli unici entro 60, H1 con «Terni», 1100+ parole). ⛔ **Nessuna CTA delle pagine interne aveva un link**: i pulsanti non comparivano affatto → [[project_inlingua_terni]]

### Difetti di piattaforma corretti (valgono per tutti i clienti)
10. ⛔ **Un pulsante sullo slider mandava la pagina in 500** — `siteHref` fuori scope in `HeroSlider` e `Carousel`. Mai emerso perché ogni slider aveva il link vuoto → [[reference_identificatore_fuori_scope]]
11. **Contrasto**: grigi chiari sotto il minimo leggibile, `readableOn` con soglia da testo grande anche sui link piccoli, pulsanti del menu con bianco fisso. Tutti corretti.
12. **La sonda del contrasto ora prova sé stessa** prima di misurare: è la terza volta che misurava la cosa sbagliata.

### 💳 IL PRIMO INCASSO VERO (coda del 22/09, dopo la chiusura)
13. **Garage 22 ha incassato davvero**: Agnese, 1 €, un posto a un evento di prova. Cassa → webhook → riga `pagamento_stato: pagato` → email: **tutto al primo colpo**. Noi non tocchiamo nessun dato di carta.
14. ⛔ **Ma non si vedeva in nessuno dei tre punti.** La pagina dopo il pagamento chiedeva all'endpoint dello **shop** (parlava di «ordine» a chi aveva pagato una cena, senza nome del locale né link per tornare); la riga nel pannello mostrava `€1` e basta; «Pagamenti» era **solo** il collegamento del conto. Tutto corretto e live → [[reference_primo_incasso_invisibile]]
15. **`PROGETTO.md` diceva il falso su Stripe** («mai collegato») da tre settimane. Corretto, e ora `tests/probe-documenti.mjs` in `deploy.ps1` confronta le *affermazioni* del documento con le chiavi vere su Vercel → [[reference_documento_che_mente]]
16. **§2.8 di `PROGETTO.md`**: Stripe si apre con `fra.malagoli@gmail.com` via Google. ⚠️ **Non esiste una password Stripe**: chi perde l'account Google perde Stripe.

---

## ⛔ SI RIPARTE DA QUI

### 0. Due verifiche a mano che NON ho potuto fare (5 minuti)
La sonda crea un admin effimero di un'altra azienda, e la lista incassi compare
solo a conto collegato: ho verificato che le pagine non vadano in errore e che
le query siano giuste, **non che si vedano bene**.
- `/admin/pagamenti` → scegli **Garage 22**: deve comparire «Incassi ricevuti €1,00» con la riga di Agnese
- Prenotazioni dell'evento di prova → pastiglia verde **`Pagato`** sulla riga di Agnese, e «€1,00 già incassati online» in cima

### 1. WhatsApp — la dashboard Meta (dipende da Francesco, invariato dal 19/09)
Su Vercel c'è solo `WHATSAPP_TOKEN_KEY`: mancano `META_APP_ID` · `META_APP_SECRET` (**da rigenerare**) · `META_ES_CONFIG_ID` (dalla configurazione Embedded Signup, da creare) · `WHATSAPP_WEBHOOK_TOKEN`. Finché mancano il pulsante «Collega WhatsApp» non compare a nessuno (voluto).
- ⚠️ Ogni variabile nuova **richiede un redeploy**.
- ⚠️ Il webhook risponde **403** finché manca il token: metterlo **prima** di registrare l'URL su Meta. URL: `https://www.oltrenova.com/api/whatsapp/webhook` — **su www, mai sull'apex**.
- Restano: numero di test, App Review con i **due video**, tariffe Meta Italia, e la **prova dal vivo** del collegamento (l'unico pezzo scritto e mai provato).
- ⚠️ Email da uniformare prima dell'App Review: `info@oltrenova.com` · `oltrenova@gmail.com` · `fra.malagoli@gmail.com`.

### 2. ~~Hydration sul dettaglio evento~~ ✅ risolta il 23/09 (vedi in cima).

### 3. Tre siti senza titolo per Google (10 minuti, serve solo il tuo ok)
`noleggio-automax`, `d-o-pier-francesco-giachini` e **`metodotvb`** non hanno `seo_title`/`seo_description`: nei risultati di ricerca Google si inventa il titolo. Si scrivono a mano o col pulsante «Proponili tu» nel pannello Stato del sito. Sono testi che vede il pubblico: li approvi tu.

### 4. Aperti da prima, invariati
- **Search Console**: non esiste per nessun dominio → senza, «indicizzato» non si può dire → [[project_search_console]]
- **Sezioni universali**: FATTE il 12/10 → [[project_sezioni_universali]]
- **Foto vere** di inlingua Terni: oggi sono Unsplash, e le slide del cliente dicono per prime che servirebbero quelle vere.
- **OltreNova cliente di sé stessa** + rifare la landing (il fermo per Meta è tolto) · **DNS** metodotvb e fondaconarni · elenco **Offerte** nel pannello che deduce «Gratis».
- ~~primo incasso Stripe con Garage 22~~ ✅ **fatto il 22/09** (punti 13–14 qui sopra).
- ✅ `SENTRY_DSN` tolta da Vercel il 16/10.
- 💡 **Proposto a Francesco il 22/09, da decidere**: estendere `probe-documenti.mjs` a segnalare le voci di `FEATURES.md` marcate «futuro / da fare» il cui **codice però esiste già**. Nasce da un caso vero: «Sprint 11 — Stripe payments (futuro)» aveva tutte le caselle vuote mentre incassava da tre settimane. Oggi il controllo automatico copre solo `PROGETTO.md`; su `FEATURES.md` e su questo promemoria **non c'è niente che contraddica una riga falsa** — restano affidati alla memoria di chi chiude la sessione, che è esattamente ciò che ha fallito → [[reference_documento_che_mente]]

### 5. Da chiedere a Garage 22
Quante prenotazioni arrivano al telefono su 60 posti? La risposta decide quanto grande deve essere la quota riservata (punto 8 qui sopra).

---

## 📄 Storico delle sessioni precedenti

## ▶️ 19/09 — SESSIONE CHIUSA. Tutto live. Migration eseguite: fino alla **124**

**Fatto oggi:**
1. **Il prezzo di un evento lo dichiara il cliente** (migration **123**, segnalato da Garage 22: la cena si paga sul posto e la pagina diceva «Gratuito»). Tre pulsanti nell'editor — Gratuito · Una cifra · Lo scrivo io — e se non si sceglie non si scrive niente → [[reference_prezzo_evento_scelto]].
2. **Pubblicare un sito lo rende trovabile su Google** (migration **124**), e **chi spegne di proposito non viene riacceso**: provati tutti e due i versi in produzione. Più **titolo e descrizione proposti dall'AI** («Proponili tu» nel pannello Stato del sito), che **propone e non salva** → [[reference_visibilita_alla_pubblicazione]].

## ⛔ SI RIPARTE DA QUI: WhatsApp, cosa manca nella dashboard Meta

Verificato il 19/09. **Su Vercel c'è solo `WHATSAPP_TOKEN_KEY`**: ne mancano **quattro**, e finché non ci sono il pulsante «Collega WhatsApp» non compare a nessuno (voluto).
- `META_APP_ID` · `META_APP_SECRET` (**da rigenerare**: il 15/09 è passato dalla chat) · `META_ES_CONFIG_ID` (lo dà la **configurazione Embedded Signup**, ancora da creare) · **`WHATSAPP_WEBHOOK_TOKEN`** (mancava anche dalla nostra lista).
- ⚠️ Ogni variabile nuova **richiede un redeploy**: senza, Vercel la mostra configurata e il codice la vede vuota.
- ⚠️ **Il webhook oggi risponde 403** perché manca il token: registrando l'URL su Meta **prima** di metterlo, la verifica fallisce e si cerca l'errore nel posto sbagliato. URL da registrare: `https://www.oltrenova.com/api/whatsapp/webhook` — **su www, mai sull'apex** (l'apex dà 308, e un 3xx è una consegna fallita).
- Restano poi: **numero di test** di Meta, **App Review** dei permessi `whatsapp_business_management` + `whatsapp_business_messaging` con i **due video** e le «Istruzioni per il test» (lasciate vuote apposta), **tariffe Meta Italia** al posto di quelle Spoki, e la **prova dal vivo** del collegamento — l'unico pezzo scritto e mai provato.
- Offerta fatta a Francesco e non ancora accettata: preparargli l'elenco campo per campo di cosa incollare dove, più le due tracce per i video.
- ⚠️ **Email incoerenti** da uniformare prima dell'App Review: `info@oltrenova.com` (app Meta), `oltrenova@gmail.com` (informativa), `fra.malagoli@gmail.com` (DPO).

**Altri aperti**: Search Console (non esiste: senza, «indicizzato» non si può dire) · i 4 siti senza titolo/descrizione, ora sistemabili in un clic · OltreNova cliente di sé stessa + rifare la landing (**il fermo per Meta è tolto**) · primo incasso Stripe con Garage 22 · DNS metodotvb (Francesco, settimana prossima) e fondaconarni · elenco Offerte nel pannello che deduce «Gratis».

## ▶️ 18/09 — SESSIONE CHIUSA. Tutto live, nessuna migration in sospeso (ultima: 122)

**Fatto oggi, in ordine:**
1. **Credito AI in euro** (cambio BCE fisso 1 € = 1,1537 $ in `lib/valuta-ai.js`), tetto predefinito **5 €**. Console Anthropic messa da Francesco a **20 $/mese**.
2. **Il 404 di `/admin` sul dominio di un cliente** — corretto, sonda `probe-molti-indirizzi` a ogni deploy → [[reference_molti_indirizzi]].
3. **Le 8 funzioni del registro visivo** (font display, fondo scuro vero, alone, etichetta, `<mark>`, barra a pillola, pulsante con alone; i numeri animati c'erano già) → [[reference_registro_visivo_siti]]. Tutte **spente di default**.
4. **SEO, due giri**: evento e blog erano **vuoti per Google**; canonical, descrizioni automatiche, un solo H1, articoli in sitemap; `probe-seo` + `probe-contrasto` in `deploy.ps1` → [[reference_seo_primo_giro]].
5. **Pannello «Stato del sito»** in Sito web + riga in Dashboard (per cliente **e** super_admin) → [[reference_stato_sito]].

**Aperto, e sono decisioni di Francesco:**
- ⛔ **Un sito nuovo nasce invisibile ai motori.** Tre strade: resta manuale ma dentro l'onboarding · si accende da solo quando il cliente pubblica (**consigliata**) · sempre acceso.
- **Quattro siti veri non hanno titolo e descrizione** per i risultati: Metodo TVB, inlingua, Automax, D.O. Giachini. Proposta non ancora approvata: farli **proporre dall'AI**, da confermare con un clic.
- **OltreNova cliente di sé stessa** (blog e pagine dal pannello) + **rifare la landing**: deciso di riparlarne, fermo per l'esame Meta.
- **Search Console**: non esiste per nessun dominio → [[project_search_console]].
- **WhatsApp**: sbloccato (Tech Provider approvato). Servono le chiavi Meta e il numero di prova: primo pezzo di Francesco.

⚠️ **Due trappole di metodo imparate oggi** (valgono sempre): non lanciare `npm run build` mentre gira `npm run dev` (il dev poi serve una copia vecchia o si rompe); e per provare qualcosa «come la vede il cliente» serve un utente effimero `admin_azienda` **e** togliere il 2FA obbligatorio sulla nostra azienda di prova per il tempo del controllo, rimettendolo subito.

## 🟢 18/09 — META: VERIFICA TECH PROVIDER **APPROVATA**

«La tua azienda è stata verificata come Tech Provider» (Francesco, 18/09). Era il passo che bloccava WhatsApp. **Restano**: configurazione Embedded Signup + `META_APP_ID`/`META_APP_SECRET`/`META_ES_CONFIG_ID` in `.env.local` (li mette lui), segreto dell'app da rigenerare, prova dal vivo col numero di test (unico pezzo scritto e non provato), i **due video** per l'App Review dei permessi, tariffe Meta Italia.
⚠️ **Chiedere se il fermo sul sito pubblico vale ancora**: l'App Review dei permessi non è finita e un revisore potrebbe aprire `oltrenova.com`.

## ⛔ PRIMA COSA DELLA PROSSIMA SESSIONE — la decisione sul sito di OltreNova

**Sessione chiusa il 17/09/2026.** Tutto live, nessuna migration in sospeso (ultima eseguita: **122**).

🚨 **Siamo sotto esame di Meta per diventare Tech Provider: non si tocca niente di visibile** — sito pubblico, landing, `/#canali`, pagine legali, `/cancellazione-dati`. Se il revisore apre il sito deve trovarlo com'era quando la richiesta è partita. Vale finché Francesco non dice che la valutazione è finita.

**Da decidere insieme domani** (Francesco: «vorrei pure rifarla», riferito alla landing):
1. **OltreNova diventa cliente di sé stessa?** Azienda + entità nostre dentro la piattaforma, così il blog e le pagine di marketing si scrivono dal pannello invece che con un deploy. Motivi: contenuti veri su cui posizionarsi, usiamo il nostro prodotto (i difetti li troviamo noi), e «il sito di OltreNova è fatto con OltreNova».
2. ⚠️ **`oltrenova.com/blog` oggi pubblica l'articolo di un CLIENTE**: `/api/blog/public` senza filtri elenca gli articoli di tutte le aziende, e l'unico pubblicato è «Degustazione di farine» dell'entità di prova `struttura-test`. Da filtrare sulla nostra azienda — ma serve che la nostra azienda esista (punto 1).
3. **Rifare la landing**: oggi è hardcoded in `LandingPage.jsx`. Se passa nel CMS, ogni parola non richiede più un deploy. Da valutare **dopo** il via libera di Meta.
4. Nodo tecnico già individuato: l'entità «OltreNova» genererebbe un proprio indirizzo che **non deve farsi concorrenza con `oltrenova.com`** nei motori (canonical + «un sito, un indirizzo»). Ho la soluzione in mente, va discussa prima di scrivere.

## ▶️ 17/09 — stato aggiornato da Francesco (VALE SU TUTTO QUELLO SOTTO)
- Verifica accesso Meta (Tech Provider) **inviata, in valutazione**.
- `metodotvb.it` DNS: lo fa la settimana prossima. `fondaconarni.com` (record A apex **mancante**, DNS SiteGround): ce lo notifica lui. Al 17/09 entrambi ancora giù.
- Abbonamento OltreNova su Stripe + prezzo ricarica AI: **fermi**, sta inquadrando l'attività con la commercialista.
- Nome pubblico su Stripe **cambiato**. Garage22 dovrebbe collegare Stripe il 17/09 → poi primo incasso vero.
- Progetto Supabase di ripristino **cancellato**; Futura Vacanze **cancellata**; offerta Automax **risolta** da lui.
- Evento «A cena con…» di Garage22: **non interessa**, non riproporlo.
- Chiesto: tetto AI **in euro** (clienti italiani).
- ⚠️ Già FATTI, non riproporre come aperti: vetrina shop sui siti (blocco Shop, `f4f5edc4`). Le 13 prenotazioni eventi `pending` sono una decisione presa (non si toccano). Le 2 offerte con orario forse spostato sono scadute (maggio e 30/08–02/09): irrilevanti.
- Lezione: le sezioni «da decidere» di questo file invecchiano; prima di riportarle, verificarle su git log e DB.
- Limite di spesa sulla **Console Anthropic messo a 20 $/mese** (era 200.000): il tetto della piattaforma ora c'è.
- ✅ **Credito AI in euro — LIVE 17/09** (deploy `11fbee69`, nessuna migration). `lib/valuta-ai.js` è l'unico punto della conversione, cambio BCE **fisso** 1 € = 1,1537 $; il DB resta in dollari. Pannello, Diagnostica ed email di avviso in euro; route credito-ai riceve `tetto_su_misura_eur`/`extra_mese_eur`, max 850 €. **Tetto predefinito ora 5 € (5,77 $)**, scelto da Francesco. Verificato in produzione: «Tetto 5,00 € (predefinito)», 5000 € rifiutato, Diagnostica in euro.
- 🕐 **Credito annuale invece che mensile**: ragionato il 17/09 e **rimandato di proposito**. Il contratto sarà annuale, ma oggi mancano i dati (il registro `ai_consumi` ha 1 sola chiamata) e la data di inizio contratto (l'abbonamento OltreNova su Stripe non esiste). Quando ci saranno: credito annuale legato all'anniversario + freno mensile più largo (~3× la quota) contro l'abuso.
- 🔴 **Il 404 di `/admin` sul dominio di un cliente — successo davanti a un cliente, CORRETTO e live** (`153e005b`). `www.garage22terni.it/admin` → ora 307 al pannello; `/termini` e `/cancellazione-dati` idem; `/checkout` invece **resta** sul dominio del cliente (prima 404 dopo il pagamento) ed è in `Disallow`. Sitemap di `oltrenova.com` non più vuota. Nuova sonda `probe-molti-indirizzi.mjs` in `deploy.ps1`: **15 indirizzi su 15 verdi**, provata prima della correzione (li trovava tutti rotti). Regola 9 in `CLAUDE.md`. → [[reference_molti_indirizzi]]
- ⚠️ Lo smoke di `deploy.ps1` ha dato **❌ Form Builder «loop di caricamento» a 9,5s**: falso allarme da partenza a freddo — riprovato subito dal vivo, carica in 530 ms e 251 ms. Se si ripete, alzare quella soglia invece di indagare il codice.

**Sessione chiusa il 16/09/2026.** Tutto live, migration eseguite fino alla **122**, nessuna in sospeso. Riepilogo → [[project_session_2026_09_16]].
**Prima domanda alla ripresa**: ha inviato la verifica dell'accesso? Ha creato la configurazione Embedded Signup e messo `META_APP_ID`/`META_APP_SECRET`/`META_ES_CONFIG_ID` in `client-next/.env.local`? Se sì → provo il collegamento col numero di test (è l'unico pezzo **scritto e non provato**), poi i due video per l'App Review.
Risposte già date al modulo Meta: «gestisci più portfolio business?» → **No**; sito → `https://www.oltrenova.com` (ora con la sezione `/#canali` che descrive il servizio, aggiunta apposta perché il revisore la trovi).

## ▶️ 16/09 — verifica aziendale Meta APPROVATA, si costruisce WhatsApp

Prossimi passi di Francesco: (1) avviare la **verifica dell'accesso** (Tech Provider) col testo inglese che gli ho dato in chat — Business Verification era il prerequisito, decisione in ~5 giorni; (2) l'**App Review** dei permessi pretende **due video**: un messaggio inviato dalla nostra piattaforma e ricevuto su WhatsApp, e la creazione di un modello dalla nostra piattaforma → prima serve il collegamento funzionante (si gira col numero di test).

Fatto oggi ed è **LIVE** (migration 122 eseguita, deploy `4e36718f`, `probe-whatsapp-numeri` verde in produzione, pagina WhatsApp aperta dal browser senza errori — mostra ancora «stiamo completando l'attivazione» perché mancano le chiavi Meta, ed è voluto):
- **Embedded Signup v4 vero** in `components/admin/CollegaWhatsApp.jsx`: SDK Facebook, `FB.login` con `config_id`+`response_type:'code'`, il codice va al server e l'evento `WA_EMBEDDED_SIGNUP` dà waba/numero. Origini Meta confrontate per uguaglianza (non `endsWith`). Prima era un `alert()`.
- **Un numero per entità** + uno generale: migration **122** (droppa l'UNIQUE su azienda_id cercandone il nome, due indici parziali, numero unico globale). `lib/whatsapp-account.js` = unico punto per «quale numero usa questa entità»; aggiornati i 4 lettori che usavano `.maybeSingle()` su azienda (con due numeri **fallivano**) + i 3 chiamanti di `inviaMessaggioWhatsapp` che ora passano `entityId`.
- Route connect: elenco numeri, POST con `entity_id` verificato, DELETE di un singolo numero (i modelli restano). Sonda `tests/probe-whatsapp-numeri.mjs`.
- Serve **META_ES_CONFIG_ID** (configurazione Embedded Signup nella dashboard Meta) oltre a META_APP_ID/SECRET: finché mancano, il pulsante non compare (voluto).
⛔ **Due passi obbligatori che mancavano**, trovati grazie alla domanda di Francesco «ma basta solo quello che hai scritto?»: iscrizione ai webhook del WABA (`POST /{waba}/subscribed_apps`) e registrazione del numero (`POST /{phone}/register` con PIN a 6 cifre, conservato cifrato in `dettaglio.pin_cifrato`). Senza il primo non arriva nessuno stato di consegna, senza il secondo **ogni invio viene rifiutato**. Se la registrazione fallisce il numero resta `in_verifica`, non `attivo`.
⚠️ Da verificare al primo test dal vivo: la **coesistenza** (numero già sull'app WhatsApp Business) potrebbe richiedere un `featureType` negli extras del launcher.
⚠️ Manca ancora, prima del primo cliente vero: tariffe Meta Italia al posto di quelle prese da Spoki.

**Sessione del 15/09**: tutto live, migration fino alla **121**. Riepilogo → [[project_session_2026_09_15]].

## ✅ 15/09 notte — tetto AI LIVE (migration 119 eseguita, deploy 12c378df)
`probe-ai-consumi.mjs` in produzione: tutto regge (429 su 6 funzioni, chatbot
con contatti, blog-auto altrui 404). Diagnostica aperta dal browser: riga visibile.
Migration **120 eseguita** e verificata (anon 401 in lettura e scrittura).
**$5/mese per AZIENDA confermato** da Francesco. API: approvato il piano in 3 passi
(operazioni in lib/ → assistente AI → /api/v1 solo con un utilizzatore vero).
**Ricarica credito — LIVE 15/09 (deploy 1500a4b3, migration 121 eseguita)**: Aziende → Credito AI
(tetto su misura + extra solo del mese, route `/api/aziende/[id]/credito-ai`
solo super_admin), banner al cliente dall'80% in AdminLayout, Diagnostica conta
l'extra e mostra 3 decimali. Verificato: il cliente NON può aggiornare `aziende`
dal browser (RLS, 0 righe). Provato in produzione: banner 85%, cliente 404 su ricarica, ricarica 5$ → 14%, AI riparte; probe-ai-consumi ancora verde.
Trovato e corretto: password sonde non conformi alla nuova policy Supabase (31 file, anche global-setup).

## (storico) PRIORITÀ 15/09 sera — tetto AI: scritto, NON live
Francesco: «ho già fornito le password a più di un cliente e non vorrei che nel
tentativo di giocare possano già sforare». Delle 13 chiamate all'AI solo il
chatbot aveva un limite vero. Fatto sul ramo **`ai-consumi`** (pushato, build ok,
regole ok): `lib/ai-consumi.js` unico punto, tetto $ per azienda, riga in
`ai_consumi` per chiamata, avvisi 80/100%, Diagnostica, regola 12 in
verifica-regole. → [[project_ai_consumi]]
**Sequenza**: Francesco esegue **migration 119** (su main, idempotente anche se
avesse eseguito la prima versione) → merge del ramo in main → `deploy.ps1` →
`node tests/probe-ai-consumi.mjs` → aprire Diagnostica e un «Genera con AI».
⚠️ NON deployare il ramo prima della 119: senza tabella il controllo lancia e
l'AI si ferma per tutti. Da decidere con lui: tetto predefinito (messo **$5**).

## ▶️ 15/09/2026 — fatto stamattina

- **Diagnosi domini chiusa**: il gemello (con/senza www) dice `manca` →
  «aggiungi», `altrove` → «sostituisci» col record da cancellare,
  `certificato` → niente da fare. Prima diceva sempre «manca un record».
- **Rete di sicurezza del redirect, che il 14/09 avevo dichiarato e NON
  esisteva** (il cron rimisurava solo i pendenti). Opzione A di Francesco →
  [[reference_un_sito_un_indirizzo]]. Anche: un dominio attivo non viene più
  declassato da una prova a vuoto aprendo la pagina Domini.
- ⚠️ **Correzione a quanto scritto ieri**: `fondaconarni.com` NON ha lo stesso
  guasto di metodotvb. Lì il record A dell'apex **manca** (va aggiunto); su
  metodotvb c'è e punta ad Aruba (va sostituito).

### ✅ Migration 117 eseguita (15/09) e lavoro pubblicato
Migration eseguite: fino alla **117**. Live e provato: punto focale sulla
copertina del sito (striscia dell'app del QR), forma + punto focale sul blog
(senza forma resta la fascia da 340px; con forma la foto entra intera nello
schermo), valori ostili → null in creazione, modifica e PATCH entità.
`prodotti.immagine_focal` esiste ma NON è usata: aspetta la vetrina dello shop.

### ✅ BLOCCO SHOP — LIVE (15/09). Migration eseguite: fino alla **118**
Un visitatore ora può vedere e comprare. Provato: ordine completo dal sito
(prezzo riletto dal server, prova del consenso salvata, scorte NON scalate da
un ordine non pagato), casi ostili (400 senza consenso, 409 scorte), editor.
Dati di prova cancellati. La route pubblica dell'ordine ora risponde solo
`{ numero, checkout_url }` (prima la riga intera).
Per le prove d'ordine: email `delivered@resend.dev`, MAI un indirizzo inventato.

### ▶️ PROSSIMO: acquisto vero con Stripe (serve Francesco)
Mai provato un pagamento reale dal blocco Shop. Serve un'azienda con i
pagamenti attivi (Garage22 dopo l'onboarding Stripe): prodotto da 1–2 €, blocco
Shop su una pagina, acquisto con carta vera → soldi sul cruscotto Stripe del
cliente · email di conferma · ordine «pagato» · punti/gift card finalizzati.

### ✅ Fatto il 15/09 pomeriggio (live)
- **Una sola galleria** (`GalleriaFoto`) al posto di 5 copie: riordino, Unsplash,
  4 MB, errori nella pagina, un file sbagliato non ferma gli altri.
- **Miniature** (piatto, attività, escursioni): `useCaricaFoto`, stessa logica,
  aspetto invariato. Attività ed escursioni non controllavano il peso affatto.
- ⛔ **Le foto dei prodotti non si erano MAI potute caricare**: la route
  `minisito-image` non conosceva `entity_type=prodotto` (400). Corretto.

### ⚠️ Da dire / decidere con Francesco
- **Lo shop non ha una vetrina sui siti.** `ShopWidget` esiste ma nessuna pagina
  né blocco lo monta: pannello, carrello, pagamento e ordini ci sono, il catalogo
  pubblico no. È una funzione che un cliente non può usare davvero.
- Punto focale per singola foto nelle gallerie: richiede di cambiare la forma dei
  dati (elenco di indirizzi) letta da più punti → va chiesto prima.
- `RestaurantSection.jsx` ha ancora il limite a 2 MB ma nessuna route lo monta.

## ▶️ 14/09/2026 — SI RIPARTE ESATTAMENTE DA QUI

Tutto quello di oggi è **live e verificato in produzione**. Migration eseguite:
fino alla **116**. Nessuna migration in sospeso.

### La domanda aperta, da fare a Francesco appena si riprende
Il gruppo "libero" dei formati foto è finito. Restano **tre strade**, lui sceglie:

1. **Il secondo componente condiviso** — per le **gallerie a più foto**
   (prodotti shop, risorse prenotabili, gallery entità) e le **miniature dentro
   liste fitte** (foto del piatto nel menu, 56×56 in una riga densa).
   ⚠️ NON infilarci dentro `CampoImmagine`: snaturerebbe la pagina in cui il
   cliente lavora ogni giorno. Serve una forma diversa. Vedi
   [[reference_caricamento_foto]].
2. **Le migration per i formati mancanti** — servono a me le colonne per:
   copertina dell'entità (`cover_focal`/`formato` su `entita`), copertina del
   blog, foto dei prodotti. `cover_focal` oggi esiste **solo** su `eventi`
   (migration 083). Le migration le esegue lui.
3. **Il messaggio impreciso della diagnosi domini** (rimasto in coda due volte,
   lui ha detto «poi vediamo»): dice «manca un record nei DNS» anche quando il
   record **c'è ma punta altrove** — è successo su `metodotvb.it`, che punta ad
   Aruba invece che a Vercel, e ha fatto dubitare Francesco del pannello.
   Da far dire: «c'è un record ma porta da un'altra parte», col valore trovato.

### ⚠️ In attesa di Francesco (dominio)
**`metodotvb.it` senza www NON funziona**, e non è propagazione: il nameserver
autoritativo di Aruba pubblica **un solo** record A → `62.149.128.40` (Aruba,
risponde IIS sulla porta 80 e rifiuta la 443). Il `www` è giusto (CNAME Vercel,
200). Deve sostituire quel record A con i **due** che chiede Vercel — le due
righe che gli sembravano un doppione nel pannello **non lo sono**, servono
entrambe. Valori da leggere in `Admin → metodotvb → Domini` (li chiede a Vercel
dal vivo, mai scriverli nel codice). Stesso identico problema su
**`fondaconarni.com`** (apex irraggiungibile, www a posto). Garage22 è a posto.
Quando dice che ha salvato → rifare il giro dai tre resolver.
⚠️ Il resolver locale di Telecom **falsifica `nslookup`**: usare
`https://dns.google/resolve?name=…&type=A`. Vedi [[reference_un_sito_un_indirizzo]].

### Fatto oggi, tutto live
- **Un sito, un indirizzo** — se il cliente ha un dominio, il nostro percorso e
  il sottodominio ci mandano lì (307, query preservata, app del QR compresa), e
  il **QR si incide sul suo dominio**. Sistemate sitemap ed email che
  dichiaravano un indirizzo diverso dal canonical. → [[reference_un_sito_un_indirizzo]]
- **Caricamento foto**: `CampoImmagine` (campo unico) su copertina blog, logo +
  logo negativo + copertina delle Info dei tre tipi, Foto+Testo. Il peso massimo
  è **4 MB misurati** (sopra risponde 413 la piattaforma). Trovato che **solo le
  strutture non avevano il campo del logo negativo**, pur avendo colonna, route
  e sito. → [[reference_caricamento_foto]]
- **La forma la sceglie il cliente**: selettore condiviso su evento, **Team**
  (niente più cerchio obbligatorio), Foto+Testo, Carosello, Card paragrafi.
  ⚠️ Senza scelta resta il rapporto storico: i siti online non cambiano faccia.
- **Difetto ricorrente trovato due volte**: la foto si poteva solo *incollare*
  come indirizzo (blocco Team, poi Card paragrafi). Guardare gli altri blocchi.
- **Test reso meno fragile**: `public-render.spec.js` chiedeva `/r/garage22` sul
  nostro dominio → dal 14/09 fa 307, quindi due avvii a freddo, e gli smoke
  partono 15s dopo il deploy. A freddo una pagina impiega ~9s, a caldo ~1s, e il
  timeout era 10s: ha bocciato un deploy sano. Ora chiede l'indirizzo vero.

### Lezione da non ripetere
[[feedback_vincolo_o_scelta]] — avevo scritto che il formato «non avrebbe senso»
sul Team «perché la cornice è un cerchio fisso». Era una riga di CSS, non un
vincolo: una scelta di prodotto, che spetta a lui.

---

## ✅ RIPRISTINO PROVATO E RIUSCITO (13/09/2026)

Dettaglio in [[reference_backup_e_ripristino]] e INCIDENTE.md §3.2.
✅ **Migration `078b` e `115` eseguite in produzione il 13/09** e verificate:
4 tabelle e 12 colonne al loro posto, dati invariati, servizio in piedi. Da qui
le migration descrivono di nuovo la realtà. **Migration eseguite: fino a 115
(+078b).**

**Chiuso davvero il 13/09 sera**: rifatto su un secondo progetto e passata per
intero la lista di `tests/verifica-ripristino.mjs` — **24 controlli su 24**,
scritture comprese (un ospite manda una richiesta, il pannello crea e modifica,
il contenuto compare sul sito). Francesco ha anche guardato a mano.
Produzione mai sfiorata: righe invariate, zero tracce, sito 200.

**Resta:**
1. **Francesco**: cancellare il progetto Supabase di prova (autorizzato il
   13/09) e svuotare `tests/.env.ripristino`. Contiene una copia completa dei
   dati personali dei clienti.
2. ✅ **Immagini provate leggendo dall’archivio su R2** (13/09): copia dei file
   **e riscrittura degli indirizzi nel database**, senza la quale un ripristino
   vero riporta i siti con le foto morte. **Niente resta non provato.**


## ▶️ (storico) PROVA DI RIPRISTINO — come si è arrivati qui (12/09/2026)

Lo script c'è ed è provato: **`tests/ripristino.mjs`** (schema → account →
dati → verifica, tutto cronometrato; la sicura che rifiuta la produzione è
stata provata in tre casi). Manca solo quello che richiede l'account di
Francesco. **Claude non può fare questi due passi**: le chiavi R2 non esistono
in locale (`vercel env pull` scrive `[SENSITIVE]`) e nessuna route del pannello
scarica gli archivi — l'unica che esiste li *crea*.

**Passo 1 — Francesco: l'archivio.** Cloudflare → R2 → bucket → l'ultimo
`backup-*.json.gz` → Download. Poi dire a Claude il percorso del file.
→ Claude lancia `node tests/verifica-backup.mjs <file>`.
⚠️ Finito, **cancellare il file**: è il database dei clienti in chiaro.

**Passo 2 — Francesco: il progetto di prova.** Supabase → New project, piano
gratuito, regione EU (`oltrenova-ripristino`). Segnare la password del database
(si vede una volta sola). Creare `tests/.env.ripristino` — è in .gitignore,
**i valori non passano dalla chat**:
```
RIPRISTINO_SUPABASE_URL=https://xxxxx.supabase.co      (Settings → API)
RIPRISTINO_SERVICE_ROLE_KEY=...                        (Settings → API)
RIPRISTINO_DB_URL=postgresql://postgres:PWD@db.xxxxx.supabase.co:5432/postgres
                                                       (Settings → Database → URI)
```

**Passo 3 — Claude**: `node tests/ripristino.mjs <archivio> ` (simula) e poi
`--esegui`. Poi **la prova vera**, che non è «le righe sono entrate»: puntare
l'app locale al progetto ripristinato (env var) e **aprire il sito di un
cliente ed entrare nel pannello**.


Domanda a cui la prova risponde (aperta da luglio): **si può imporre l'id a un
account ricreato?** Se no, il ripristino deve riscrivere gli id nei profili e
in tutto ciò che li riferisce. Lo script lo misura e lo dichiara.
Vedi [[project_backup_lacune]], [[reference_backup_e_ripristino]].

## ✅ Migration 114 eseguita (12/09), e provata in produzione

Cambio indirizzo dal pannello → il vecchio risponde **308** verso il nuovo,
l'inesistente **404**. Provato con un evento di prova, poi cancellato.
Migration eseguite: fino alla **114**. Vedi [[reference_eventi_conclusi]].

⚠️ Da proporre a Francesco: l'evento di Garage22 «A cena con Chiara e Daniele»
ha ancora indirizzo `a-cena-con-sara-e-chiara`. Ora si può correggere senza
rompere niente — è un dato di un cliente, quindi si chiede prima.

## Fatto l'11/09 (live, verificato in produzione)

- **Eventi**: un evento finisce alla sua fine (non all'inizio), dopo non si
  prenota più (route + pagina), e il blocco eventi del sito mostra i **passati,
  acceso di default** (deciso da Francesco). → [[reference_eventi_conclusi]]
- **Orari che scivolavano**: modulo evento e newsletter programmate perdevano
  2h a ogni salvataggio. Corretto → [[reference_fuso_orario]].

### ⚠️ Da chiedere ai clienti (orari già scivolati: il DB non si ripara da solo)
- **Garage22, «Listening con Federico» del 17/09**: in DB 18:00–21:30. È l'ora
  giusta? Se era stato salvato più volte potrebbe essere scivolato (es. 20:00).
- **inLingua, Open Week**: 14/09 14:51 → 18/09 14:52 — minuti strani, sembrano
  l'ora di creazione. Chiedere orari veri: dalla fine dipende quando si chiude.
- **Offerte**: variante del difetto non corretta (istante sbagliato di 2h ma
  stabile). Decisione di Francesco se sistemarla — cambia l'ora mostrata.

### Email degli eventi: ora giusta (11/09, live) — manca la prova sull'email vera
Le route funzionano in produzione, ma **nessuno ha letto un'email vera**. Prova
di Francesco: evento di prova nell'azienda StayApp Development alle 20:30 →
prenotarlo con la sua email → la conferma deve dire «alle ore 20:30».
Poi cancellare evento e prenotazione.

### Fatto il 12/09
- **Email di conferma provata davvero**: evento di prova alle 20:30 → email a
  Francesco. Nella nota CRM scritta dalla produzione: «alle ore 20:30» (prima
  18:30). Tutto cancellato dopo, contatto rimesso com'era.
  ⚠️ La scrittura nel CRM avviene in `after()`, **dopo** la risposta: una
  pulizia fatta subito non trova ancora la riga.
- **Categoria orari chiusa + guardia** → [[reference_fuso_orario]] §12/09.
- **Blog automatico**: cercava `start_date` (colonna inesistente) → corretto.
- Garage22 ha corretto l'orario: il Listening ora è 20:30–23:30, salvato col
  codice nuovo. inLingua Open Week era **di prova**: nessuna telefonata.

### Trovato e NON toccato
- **Le due offerte già in archivio** hanno l'istante spostato di 2h (salvate col
  vecchio modo). Il codice ora salva giusto; quelle due righe no. Sono
  «Week end di Natale sconto 30%» e «Nuova offerta», entrambe con aria di
  prova: da guardare con Francesco prima di toccarle.
- **Avviso React «unique key prop»** sull'app di `deborahresinart`, solo in
  modalità sviluppo. Verificato il 12/09 che **non** viene dalle modifiche di
  oggi (provato con e senza, stesso dev): è preesistente, in
  `LandingBlockRenderer`.

## ✅ Archivio completo — resta da provare il ripristino

Chiuso il 09/09 pomeriggio: nel backup ora ci sono i **15 account di accesso**
e le **62 immagini** dei clienti, più una copia mensile tenuta un anno. Provato
in produzione. Due difetti trovati strada facendo: il pulsante «esegui backup
adesso» era rotto dal 29/08 (il bucket lock vieta di riscrivere il file del
giorno) e il cron non dichiarava un tempo massimo.

**Il ripristino resta da provare** — ora però su un archivio completo, che era
il punto. Piano e prima domanda a cui rispondere in [[project_backup_lacune]].

⚠️ **Due verifiche piccole prima di considerarlo chiuso davvero:**
1. **Francesco**: scaricare l'ultimo `backup-*.json.gz` dal bucket R2 su
   Cloudflare e lanciare `node tests/verifica-backup.mjs <file>` — nessuno ha
   ancora aperto un archivio **vero** fatto dal codice nuovo (in locale le
   chiavi R2 non si possono avere: `vercel env pull` le maschera). Poi
   cancellare il file: è il database dei clienti in chiaro.
2. La notte fra il **9 e il 10 settembre** è la prima volta che il cron gira col
   codice nuovo. Se fallisce arriva un'email.

Sessione chiusa il **9 settembre 2026** (sera). Tutto live e provato in
produzione; migration eseguite l'8: **112**, **113** — il 9 **nessuna**, niente
da eseguire su Supabase. Dettaglio in [[project_session_2026_09_08]].

## Fatto il 09/09

- **sharp non è più una fortuna.** Era una `optionalDependency` di Next: npm poteva
  saltarla **senza errore** e la compressione delle immagini sarebbe morta muta.
  Ora è dichiarata, e `tests/probe-compressione-immagini.mjs` se ne accorge —
  provata anche al contrario, togliendo sharp. Vedi [[reference_guasti_silenziosi]].

- **Il forfait vale solo per le sue date.** Il ponte 5→9 a €850 veniva applicato
  anche a chi ne prenotava due giorni: pagava €850 invece di €240. Ora solo le
  date esatte lo prendono, e chi ne sceglie una parte vede un riquadro con le
  date giuste e il prezzo, che tocca per impostarle. Vedi
  [[reference_offerte_risorse]].
- **I domini non si perdono più, da nessuna delle quattro porte.** La riga in
  `domini` spariva anche quando Vercel non era stato liberato, e l'hostname
  restava agganciato e invisibile. Corretto cancellando un'entità, cancellando
  un'**azienda** (che porta via tutto in cascata) e nel giro del cron. Chiusa
  anche la radice: i sottodomini nascono **`attivo`** e la manutenzione guardava
  solo i pendenti, quindi le righe orfane non le vedeva nessuno.
  **Pulizia**: erano 77 hostname su Vercel contro 15 righe nel database — 56
  staccati, residui delle sonde più `futura-club-spiagge-bianche`. Ora zero
  orfani, e il ciclo si richiude da solo. Vedi [[reference_domini_vercel]].
- **Patch di sicurezza**: `next 15.5.24` + `sharp 0.35.4`. Un RCE non
  autenticato che **questa volta ci riguardava davvero** — `/_next/image` era
  vivo e processava AVIF anche se `next/image` non è importato da nessuna parte.
  Vedi [[reference_triage_next_vulns]] §09/09.

## 🗑️ Futura Vacanze Spa — da cancellare (deciso da Francesco il 09/09)

Dentro c'è **una sola entità**, `piano-editoriale-futura-vacanze` (attività),
con 0 pagine, 0 offerte, 0 contatti, 0 eventi, 0 prenotazioni. E il suo
indirizzo `piano-editoriale-futura-vacanze.oltrenova.com`, che ora viene
staccato da Vercel **prima** che l'azienda sparisca.

Due cose da sapere (la terza è già fatta: `futura-club-spiagge-bianche` è stato
staccato da Vercel il 09/09 insieme agli altri 55 orfani):
1. L'indirizzo dell'entità viene staccato **prima**, e se Vercel non risponde la
   cancellazione si blocca invece di perderlo.
2. I **6 account restano attivi** e possono ancora entrare: Futura
   (admin_azienda), FV Hotels, Francesca Del Monte, Giulia Valletta, Fra Del
   Monte, Angela Salgarelli. Si tolgono da `/admin/users`, anche dopo la
   cancellazione. Vedi [[reference_domini_vercel]].
3. Se Vercel non risponde la cancellazione **si blocca** con un messaggio: è
   voluto, si riprova.

## ⚠️ Da chiedere a un cliente

1. **L'offerta «Ponte dell'8 dicembre» del Furgone (Automax).** È su «per tutto
   il periodo»: dal 5 al 9 dicembre costa **€850** invece di €600 di listino, e
   ora vale **solo** per quelle date esatte. **Confermare col cliente che
   intendesse €850 per tutto il ponte** e non €850 al giorno.

2. **Garage 22 e Stripe.** Prima corregge il nome dal pannello Stripe
   (Impostazioni → Dati dell'attività) con la ragione sociale **esatta della
   visura**, poi carica la visura. Rifare l'iscrizione dal nostro pannello senza
   correggere il nome riporta al punto di partenza — è già successo due volte.
   Vedi [[reference_stripe_onboarding_campo]].

3. **Il nome pubblico su Stripe** (`Impostazioni → Dati dell'attività` e
   `Impostazioni → Connect → Branding`, nome **e** logo): chi si iscrive legge
   «FRANCESCO MALAGOLI» mentre sta per consegnare IBAN e documento.

4. **Il primo incasso vero non è mai avvenuto.** Quando Garage 22 sarà attivo:
   una prenotazione da due euro, pagata davvero. Tre verifiche: soldi sul suo
   cruscotto Stripe · email di conferma · prenotazione che risulta pagata.

## Fatto l'08/09 (live e provato)

- **Lista d'attesa eventi** completa (iscrizione, promozione, conferma che parte).
- **La conferma di prenotazione non partiva per nessuno** — era spenta su tutti
  e quattro gli eventi veri. Migration **112**.
- **Booking a giornate**: il calendario nascondeva le prenotazioni e lo stesso
  furgone si vendeva due volte nello stesso giorno →
  [[reference_intervalli_date_booking]]. E «notti» ora segue la risorsa.
- **Offerte sulle risorse**: valevano solo per gli slot orari →
  [[reference_offerte_risorse]]. Migration **113**.
- **Eventi**: contatti nel CRM con tag, bottoni comprensibili, pannello degli
  invii con testo e spunte, descrizione formattabile.
- **15 contatti storici recuperati** nel CRM (`tests/recupera-contatti-eventi.mjs`).
  ⚠️ **Non iscritti alla newsletter**, deciso da Francesco: la formula che
  avevano accettato diceva «per gestire questa prenotazione», e 5 non hanno
  nemmeno quella. Se servirà: invito col double opt-in, che esiste già.

## Poi

**Il ripristino del backup non è mai stato provato**, e viene **dopo** aver
completato l'archivio (vedi la priorità in cima): `verifica-backup.mjs` dimostra
che l'archivio è leggibile e completo *rispetto alle tabelle che elenca*, non
che da lì si torna in piedi. Piano della prova già concordato in
[[project_backup_lacune]]. Vedi anche [[reference_backup_e_ripristino]].

**L'onboarding** ([[project_onboarding_mappa]]) resta il capitolo che vale di
più, tenuto per ultimo da Francesco perché vuole ragionarci di marketing.

Il **voto Google** ([[reference_voto_google]]) aspetta solo
`GOOGLE_PLACES_API_KEY` su Vercel.

## Fermo, e dipende da Francesco

- **Meta**: verifica business bloccata; restiamo Tech Provider, non BSP.
- **Termini e privacy** a un avvocato; le 10 aziende devono accettarli.
- **2FA** su Vercel, Supabase, Cloudflare, GitHub.
- **Ripristino del backup** mai provato (l'archivio però ora è completo).
- Le **13 prenotazioni storiche** degli eventi restano «in attesa»: nessuno le
  ha mai confermate e non le tocchiamo.
- ⚠️ Gli hostname staccati da Vercel **continuano a rispondere 200** finché il
  certificato già emesso resta valido: il routing passa dal wildcard
  `*.oltrenova.com`. Uno mai registrato dà 525. Quanto duri non è misurato.

## In coda, nessuno urgente

Next 16, multilingua DE, import documento v2, QR con logo, PWA installabile,
notifiche realtime, PMS, TripAdvisor (in attesa di Terra).
