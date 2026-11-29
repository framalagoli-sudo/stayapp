---
name: project-search-console
description: "Search Console automatica con OltreNova proprietaria (deciso 29/11): piano pronto, aspetta che Francesco crei progetto Google Cloud + account di servizio + chiave JSON; prima prova su metodotvb, codice non ancora scritto"
metadata:
  type: project
  modified: 2026-11-29
---

**29/11/2026 — decisione di Francesco**: «proprietario oltrenova e automatizziamo tutto». Ogni sito pubblicato e indicizzabile (anche dei clienti che si registrano da soli) va verificato e messo in Search Console da noi, in automatico. Nasce da metodotvb.it: zero pagine su Google (`site:`) dopo 2,5 mesi, pur indicizzabile — nessuno l'aveva mai segnalato a Google, nessun link in ingresso.

**Aspetta Francesco** (passi dati il 29/11): console.cloud.google.com → progetto «oltrenova-seo» → Libreria: «Site Verification API» + «Google Search Console API» → account di servizio «search-console», nessun ruolo → Chiavi → JSON → dirmi DOVE è salvata (non incollarla); la carico su Vercel e si cancella dai Download. Gli ho chiesto anche **a quale indirizzo Google aggiungerlo come co-proprietario**.

**API verificate nella documentazione**
- Site Verification: `POST https://www.googleapis.com/siteVerification/v1/token` body `{"site":{"type":"SITE","identifier":"https://www.x.it/"},"verificationMethod":"META"}` → `{method, token}`; poi `POST .../webResource?verificationMethod=META` con `{site, owners?}`; co-proprietari con `PUT .../webResource/{id}` (lista completa; Google avvisa via email tutti i proprietari). Scope `auth/siteverification`.
- Search Console: `PUT https://www.googleapis.com/webmasters/v3/sites/{siteUrl}` (aggiunge), `PUT .../sites/{siteUrl}/sitemaps/{feedpath}` (sitemap). Scope `auth/webmasters`.
- URL Inspection: `POST https://searchconsole.googleapis.com/v1/urlInspection/index:inspect` `{inspectionUrl, siteUrl, languageCode}` → verdict, coverageState, lastCrawlTime, googleCanonical… 2000/giorno, 600/min per sito.
- ⛔ «Richiedi indicizzazione» NON esiste via API (Indexing API = solo JobPosting/BroadcastEvent).
- ⚠️ La documentazione dice «authenticated user» e NON parla di account di servizio → prima prova dal vivo su metodotvb. Ripiego: account Google di OltreNova + OAuth refresh token (app in produzione: in «Testing» il refresh token scade in 7 giorni — a memoria, da riverificare).
- Non verificato: se la sitemap di un sottodominio si può inviare sotto `sc-domain:oltrenova.com`.

**Disegno (non scritto)**: migration su `domini` (token, stato, errore, verificato_il, sitemap_il, ultima ispezione jsonb) → `lib/search-console.js` unico punto verso Google (JWT RS256 con `crypto` di Node, nessuna dipendenza nuova) → token automatico accanto a quello del cliente in `verification.google` (accetta array; app/{s,r,a}/[slug]/page.js; il campo del cliente in SitoPage resta) → passo nel giro dei domini o cron gemello: per ogni entità indicizzabile con minisito attivo, host principale (dominio proprio attivo, se no sottodominio), salta «ZZ»: token → la home lo serve? → verifica con owner OltreNova → sites.add → sitemap → ispezione periodica della home → stato vero in «Stato del sito» (che oggi dice di proposito «non sappiamo se è indicizzato») → sonda → guida aggiornata. Eventuale IndexNow per Bing.

Vedi [[reference_visibilita_motori]], [[reference_stato_sito]], [[reference_domini_vercel]], [[project_session_2026_11_29]].
