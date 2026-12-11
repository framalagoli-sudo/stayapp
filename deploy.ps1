# deploy.ps1 - deploy Vercel + git push + smoke test
# Uso: .\deploy.ps1            (flusso normale)
#      .\deploy.ps1 -AllowDirty  (emergenza: deploya anche con modifiche non committate)
# Da lanciare dalla root del repo.

param([switch]$AllowDirty)

Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

# Ancora alla cartella dello script (= root del repo) così funziona anche se
# lanciato da una sottocartella (client-next, tests, ...). Senza questo, i
# Set-Location relativi sotto si romperebbero e .\deploy.ps1 da subfolder fallisce.
Set-Location $PSScriptRoot

# ── Guardie: garantire che ciò che va in produzione sia ciò che è in git ──────
# `vercel --prod` carica i FILE LOCALI, non il commit: senza questi controlli si
# può pubblicare codice che in git non esiste (modifiche non committate, oppure
# un branch diverso da quello che poi viene pushato).
$branch = (git rev-parse --abbrev-ref HEAD).Trim()
if ($branch -ne 'main') {
    Write-Host "`nSei sul branch '$branch', non su 'main'." -ForegroundColor Red
    Write-Host "  Il deploy pubblica i file locali ma il push aggiorna 'main': git e produzione divergerebbero." -ForegroundColor Yellow
    Write-Host "  Passa su main (git checkout main) oppure fai il merge prima di deployare." -ForegroundColor Yellow
    exit 1
}

$dirty = git status --porcelain
if ($dirty -and -not $AllowDirty) {
    Write-Host "`nCi sono modifiche non committate:" -ForegroundColor Red
    $dirty | ForEach-Object { Write-Host "  $_" -ForegroundColor Yellow }
    Write-Host "`n  Verrebbero pubblicate in produzione senza finire in git (nessuna traccia, nessun rollback)." -ForegroundColor Yellow
    Write-Host "  Committale prima, oppure usa .\deploy.ps1 -AllowDirty se è un'emergenza consapevole." -ForegroundColor Yellow
    exit 1
}
if ($dirty) { Write-Host "`n-AllowDirty: deploy con modifiche NON committate (fuori da git)." -ForegroundColor Yellow }

# Sorveglianza vulnerabilità dipendenze (CVE). Informativo: NON blocca il deploy,
# ma stampa high/critical così le vedi ad ogni rilascio. Fix: aggiorna il pacchetto
# (o mergia la PR di Dependabot). Vedi SECURITY.md §0.
Write-Host "`n=== npm audit (dipendenze - informativo) ===" -ForegroundColor Cyan
Set-Location client-next
npm audit --audit-level=high
if ($LASTEXITCODE -ne 0) { Write-Host "  Vulnerabilita high/critical rilevate (vedi sopra) - valuta un aggiornamento." -ForegroundColor Yellow }
Set-Location ..

# Il deploy viene PRIMA del push: la build di Vercel fa da gate. Se il codice non
# compila, 'main' resta pulito. (Il check CI "Build client-next" non protegge da
# questi push diretti, che hanno il bypass del branch protection.)
# ── Le nostre regole, sul codice ─────────────────────────────────────────────
# Gira PRIMA del deploy, non dopo: le sonde provano il sistema vivo (secondo
# muro), questo legge il codice e trova le violazioni meccaniche delle regole
# che ci siamo dati — ognuna nata da un difetto vero. Se trova qualcosa il
# deploy non parte: e' il momento giusto per accorgersene.
Write-Host "`n=== Le nostre regole, sul codice ===" -ForegroundColor Cyan
Set-Location tests
node verifica-regole.mjs
$regoleExit = $LASTEXITCODE
Set-Location ..
if ($regoleExit -ne 0) {
    Write-Host "`nIl codice viola una regola che ci siamo dati: GUARDARE SOPRA." -ForegroundColor Red
    Write-Host "   Niente e' stato deployato. Si sistema, oppure si dichiara l'eccezione" -ForegroundColor Yellow
    Write-Host "   con un commento 'regola-ok: <motivo>' sopra la riga." -ForegroundColor Yellow
    exit 1
}

# La guida del pannello (client-next/lib/guida): una pagina cambiata dopo la
# sua scheda, un pulsante citato che non c'e' piu', una voce di menu senza
# scheda. Una guida che mente e' peggio di nessuna guida.
Write-Host "`n=== La guida del pannello ===" -ForegroundColor Cyan
Set-Location tests
node verifica-guida.mjs
$guidaExit = $LASTEXITCODE
Set-Location ..
if ($guidaExit -ne 0) {
    Write-Host "`nLa guida non e' allineata alle pagine: GUARDARE SOPRA." -ForegroundColor Red
    Write-Host "   Niente e' stato deployato. Si rilegge la scheda, si corregge se serve," -ForegroundColor Yellow
    Write-Host "   si aggiorna 'rivista' e la si mette nello stesso commit della pagina." -ForegroundColor Yellow
    exit 1
}

Write-Host "`n=== Deploy Vercel (Next.js) ===" -ForegroundColor Cyan
Set-Location client-next
# --force: rebuild SENZA build cache. Necessario perché Vercel, riusando la cache,
# può NON re-inlinare le env var NEXT_PUBLIC_* nel bundle client (es. la Site Key
# Turnstile) → widget rotto → form bloccati. La cache stale ci ha già rotto i form
# in produzione (17/6, campagna live). Affidabilità > 1-2 min di build in più.
npx vercel --prod --force --yes
$deployExit = $LASTEXITCODE
Set-Location ..
if ($deployExit -ne 0) {
    Write-Host "`nDeploy fallito. Niente e' stato pushato: 'main' e' rimasto com'era." -ForegroundColor Red
    exit 1
}

Write-Host "`n=== Git push ===" -ForegroundColor Cyan
git push origin main
if ($LASTEXITCODE -ne 0) {
    # Caso scomodo: la produzione è già aggiornata ma git no. Va sanato subito,
    # altrimenti il prossimo deploy parte da una base che non corrisponde al live.
    Write-Host "`nGit push fallito DOPO un deploy riuscito: la produzione e' aggiornata, 'main' no." -ForegroundColor Red
    Write-Host "  Risolvi e ripusha (git push origin main) prima del prossimo deploy." -ForegroundColor Yellow
    exit 1
}

Write-Host "`n=== Attendo 15s che il deploy si propaghi... ===" -ForegroundColor Cyan
Start-Sleep -Seconds 15

Write-Host "`n=== Smoke test ===" -ForegroundColor Cyan
Set-Location tests
npm test
$testExit = $LASTEXITCODE
Set-Location ..

if ($testExit -ne 0) {
    Write-Host "`nSmoke test falliti." -ForegroundColor Red
    exit 1
}

# ── Sonde di sicurezza ───────────────────────────────────────────────────────
# Un check di sicurezza fatto una volta e' una fotografia: vale finche' nessuno
# tocca il codice. Queste tre girano a ogni deploy perche' le classi che coprono
# sono esattamente quelle che in passato sono rientrate da una porta laterale:
#   - security-sweep      chi puo' leggere cosa senza titolo (multi-tenant)
#   - rls-secondo-muro    cosa esce bussando al database, colonne comprese
#   - colonne-pubbliche   quali colonne escono da una route senza login
#   - molti-indirizzi     la piattaforma vive su 15 hostname, gli smoke ne provano UNO
#   - seo                 cosa dichiariamo ai motori, e soprattutto quante PAROLE
#                         ci sono nell'HTML senza JavaScript: e' cosi' che si
#                         scopre una pagina che il browser riempie dopo, e che
#                         per Google resta vuota (eventi e blog, 18/09/2026)
#   - cancella-entita-altrui  un'azienda non deve poter cancellare, ne' staccare i
#                         domini di, un'entita' di un'altra: la sweep guarda cosa
#                         ESCE da una route, e un effetto collaterale non esce
#                         (buco trovato e chiuso il 24/09/2026)
#   - cancella-azienda    cancellare un'azienda porta via TUTTO: righe in ogni
#                         tabella dello schema, file e account (che prima restavano
#                         vivi e capaci di fare login)
#   - enumerazione        nessuna porta risponde in modo diverso a un id inventato
#                         e a uno vero di un'altra azienda; i dati di A restano
#                         intatti dopo le richieste di B (16/10/2026)
#   - dirottamento        un'azienda non scrive i propri dati dentro quelli di
#                         un'altra (azienda_id/entity_id dal corpo), non si cambia
#                         un campo privilegiato, non legge le liste altrui via
#                         query; e il titolare fa le sue cose (17/10/2026)
#   - xss-pubblico        nessun contenuto scritto da un'azienda (testo, URL dei
#                         blocchi, codice incorporato, corpo del blog) diventa
#                         codice eseguibile nella pagina di un visitatore: lo
#                         prova col browser vero (nessun alert, nessun errore) e
#                         con l'iframe dell'embed murato (sandbox senza
#                         allow-same-origin) (17/10/2026)
#   - iniezione-filtri    un'iniezione nei parametri di ricerca/filtro (.or di
#                         PostgREST) non fa leggere a B i dati di A; le date dei
#                         filtri booking sono validate, non interpolate (giro 9)
#   - upload-sicurezza    l'azienda B non scrive file (ne' la copertina) in
#                         un'entita' di A; solo immagini vere; il file e' sempre
#                         servito come immagine (buco copertina cross-tenant
#                         chiuso il 17/10) (giro 10)
#   - webhook-cron-auth   webhook (Stripe/Resend/WhatsApp) e cron rifiutano una
#                         chiamata forgiata/senza firma; mai un 200 che processa (giro 11)
#   - ssrf-webhook        un webhook in uscita non puo' puntare a un indirizzo
#                         interno (169.254.169.254, localhost, rete privata):
#                         creazione, modifica, test e invio lo rifiutano (SSRF
#                         chiusa il 17/10) (giro 12)
#   - ban-sessione        un account bloccato e' fermato SUBITO: il token gia'
#                         emesso non vale piu', e non si puo' rifare login (giro 13)
#   - rate-limit          ogni scrittura pubblica ha un rateLimit(): una route
#                         pubblica nuova senza limite viene segnalata (giro 14)
#   - calendario-uscita   (correttezza, non sicurezza) il calendario del titolare
#                         occupa gli stessi giorni del sito: una prenotazione su
#                         una risorsa che "conta il giorno di uscita" occupa anche
#                         l'ultimo giorno, cosi' non si ri-affitta al telefono una
#                         data gia' presa (Automax, 17/10)
# Non bloccano il deploy (e' gia' avvenuto): segnalano subito, forte.
Write-Host "`n=== Sonde di sicurezza ===" -ForegroundColor Cyan
Set-Location tests
$sicurezzaKo = 0
# Prima delle sonde: via le aziende «ZZ-…» e gli account @playwright.internal
# lasciati da un giro precedente fermato a meta' (piu' vecchi di tre ore).
Write-Host "-- pulisci-resti-sonde.mjs" -ForegroundColor DarkGray
node pulisci-resti-sonde.mjs
foreach ($sonda in @("probe-security-sweep.mjs", "probe-rls-secondo-muro.mjs", "probe-colonne-pubbliche.mjs", "probe-molti-indirizzi.mjs", "probe-seo.mjs", "probe-documenti.mjs", "probe-cancella-entita-altrui.mjs", "probe-cancella-azienda.mjs", "probe-esportazione-azienda.mjs", "probe-enumerazione.mjs", "probe-permessi-collaboratori.mjs", "probe-registrazione.mjs", "probe-email-sicure.mjs", "probe-dirottamento.mjs", "probe-xss-pubblico.mjs", "probe-iniezione-filtri.mjs", "probe-upload-sicurezza.mjs", "probe-webhook-cron-auth.mjs", "probe-ssrf-webhook.mjs", "probe-ban-sessione.mjs", "probe-rate-limit.mjs", "probe-richieste-ospite.mjs", "probe-calendario-uscita.mjs")) {
    Write-Host "-- $sonda" -ForegroundColor DarkGray
    node $sonda
    if ($LASTEXITCODE -ne 0) { $sicurezzaKo++ }
}
Set-Location ..

if ($sicurezzaKo -gt 0) {
    Write-Host "`n!! $sicurezzaKo sonde di sicurezza hanno segnalato qualcosa: GUARDARE SOPRA." -ForegroundColor Red
    Write-Host "   Il deploy e' gia' avvenuto. Se e' un buco vero, si chiude adesso." -ForegroundColor Yellow
    exit 1
}

Write-Host "`nDeploy + smoke test + sonde di sicurezza: tutto a posto." -ForegroundColor Green
