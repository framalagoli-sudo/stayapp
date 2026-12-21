// «Come funziona» e «Duplica» sugli eventi (migration 150), dal punto da cui ci
// arrivano il titolare e chi guarda:
//   1. la regola delle righe, senza rete (valori ostili);
//   2. editor da titolare: il campo c'è, due righe, «Salva modifiche» le scrive;
//   3. «Duplica» dall'elenco: titolo e data, la copia nasce in bozza, senza
//      locandina né prenotazioni, con tutto il resto e la fine spostata;
//   4. route ostile: senza login, evento di un'altra azienda, data inventata,
//      un prezzo mandato dal browser (ignorato);
//   5. pagina dell'evento: il riquadro è nell'HTML del server, le tessere dicono
//      prezzo / comprende / come si paga / annullamento, le righe restano testo,
//      un evento senza niente da dire non ha il riquadro; telefono senza sbordi;
//      app del QR col riquadro.
// Uso: cd tests && node probe-come-funziona.mjs [cartella-foto]   ($env:TEST_URL per il locale)
import { createClient } from '@supabase/supabase-js'
import { randomBytes } from 'crypto'
import { chromium, devices } from 'playwright'
import { admin, cancellaAziendaDiProva } from './probe-auth.mjs'
import { righeComeFunziona } from '../client-next/lib/come-funziona.js'

const { SUPABASE_URL, SUPABASE_ANON_KEY } = process.env
const BASE = (process.env.TEST_URL || 'https://www.oltrenova.com').replace(/\/$/, '')
const FOTO = process.argv[2]
let ko = 0
const ok = (c, t, x) => { console.log(`  ${c ? '✓' : '✗'} ${t}${!c && x !== undefined ? '  → ' + JSON.stringify(x).slice(0, 300) : ''}`); if (!c) ko++ }
const foto = async (p, nome, intera = false) => { if (FOTO) await p.screenshot({ path: `${FOTO}/${nome}.png`, fullPage: intera }) }
const giorni = n => new Date(Date.now() + n * 86400000).toISOString()

console.log('\n1. LA REGOLA DELLE RIGHE')
ok(JSON.stringify(righeComeFunziona(['  a  b ', '', 3, null, 'c'])) === '["a b","c"]', 'spazi, vuoti e non-testo via')
ok(righeComeFunziona(Array(9).fill('x')).length === 5, 'al massimo cinque righe')
ok(righeComeFunziona(['y'.repeat(500)])[0].length === 140, 'una riga al massimo di 140 caratteri')
ok(righeComeFunziona('<script>').length === 0 && righeComeFunziona({ 0: 'a' }).length === 0, 'una forma diversa da un elenco → nessuna riga')

const aziende = []
let uid = null, browser = null
try {
  const tag = Date.now()
  const nuovaAzienda = async nome => {
    const { data } = await admin.from('aziende').insert({ ragione_sociale: `ZZ-COME-FUNZIONA-${nome}-${tag}`, require_2fa: false, moduli: { struttura: true } }).select().single()
    aziende.push(data.id)
    return data
  }
  const az = await nuovaAzienda('A')
  const slugEnt = `zz-cfun-${tag}`
  const { data: ent } = await admin.from('entita').insert({ azienda_id: az.id, tipo: 'struttura', name: 'ZZ Sala come funziona', slug: slugEnt, active: true, moduli: { eventi: true },
    // Un colore del sito riconoscibile: la pagina dell'evento deve prenderlo (21/12).
    theme: { primaryColor: '#6f651f' }, minisito: { active: true } }).select().single()
  const base = { azienda_id: az.id, entity_tipo: 'struttura', entity_id: ent.id, published: true, active: true, notify_owner_on_booking: false, send_guest_confirmation: false }
  const { data: ev } = await admin.from('eventi').insert({
    ...base, title: 'ZZ Cena e spettacolo', slug: `zz-cfun-ev-${tag}`, description: 'Una serata di prova, con la cena e lo spettacolo dal vivo.', date_start: giorni(9), date_end: new Date(Date.now() + 9 * 86400000 + 3 * 3600000).toISOString(),
    price: 30, prezzo_modo: 'cifra', seats_total: 60, seats_booked: 7, posti_riservati: 10, acconto_percentuale: 20,
    comprende: 'Cena di due portate + drink', annullabile: true, annullabile_ore: 24, cover_url: 'https://example.com/locandina.jpg',
    cta_label: 'Prenota il tavolo', cta_condizioni: 'Condizioni di prova', telefono_obbligatorio: true,
  }).select().single()
  const { data: vuoto } = await admin.from('eventi').insert({
    ...base, title: 'ZZ Niente da dire', slug: `zz-cfun-vuoto-${tag}`, date_start: giorni(10), price: 0, annullabile: false,
    // Prenotazioni chiuse: qui «Prenota subito» non deve comparire.
    prenotazioni_chiuse: true,
  }).select().single()

  const email = `probe-cfun-${tag}@playwright.internal`, password = randomBytes(24).toString('base64url') + 'Aa1!'
  const { data: us } = await admin.auth.admin.createUser({ email, password, email_confirm: true })
  uid = us.user.id
  await admin.from('profiles').upsert({ id: uid, role: 'admin_azienda', azienda_id: az.id, full_name: 'P' }, { onConflict: 'id' })
  const { data: s } = await createClient(SUPABASE_URL, SUPABASE_ANON_KEY, { auth: { persistSession: false } }).auth.signInWithPassword({ email, password })
  const token = s.session.access_token
  const ref = new URL(SUPABASE_URL).hostname.split('.')[0]
  browser = await chromium.launch()
  const sessione = { cookies: [], origins: [{ origin: new URL(BASE).origin, localStorage: [{ name: `sb-${ref}-auth-token`, value: JSON.stringify(s.session) }] }] }

  console.log('\n2. L’EDITOR, COME IL TITOLARE')
  const pc = await (await browser.newContext({ viewport: { width: 1280, height: 900 }, storageState: sessione })).newPage()
  const errori = []; pc.on('pageerror', e => errori.push(e.message))
  await pc.goto(`${BASE}/admin/eventi/${ev.id}`, { waitUntil: 'networkidle', timeout: 90000 })
  const campo = pc.locator('[data-campo-come-funziona]')
  // L'editor mostra «Caricamento…» finché l'evento non è arrivato: si aspetta il campo.
  ok(await campo.waitFor({ timeout: 30000 }).then(() => true).catch(() => false), 'il campo «Come funziona» c’è')
  await campo.getByRole('button', { name: 'Aggiungi una riga' }).click()
  await campo.getByLabel('Riga 1 di «Come funziona»').fill('Il live show è offerto da noi')
  await campo.getByRole('button', { name: 'Aggiungi una riga' }).click()
  await campo.getByLabel('Riga 2 di «Come funziona»').fill('<img src=x onerror="window.__xss=1">Spettacolo per adulti')
  // Dopo la descrizione, e le righe del locale in cima al riquadro.
  await campo.getByRole('button', { name: 'Dopo la descrizione' }).click()
  for (let k = 0; k < 4; k++) await campo.getByRole('button', { name: 'Sposta su: Le tue righe' }).click()
  ok(await campo.locator('[data-voce]').first().getAttribute('data-voce') === 'righe', 'le righe salgono in cima con le frecce')
  await campo.scrollIntoViewIfNeeded(); await foto(pc, 'editor-come-funziona')
  const [risp] = await Promise.all([
    pc.waitForResponse(r => r.url().includes(`/api/eventi/${ev.id}`) && r.request().method() === 'PATCH', { timeout: 30000 }),
    pc.getByRole('button', { name: 'Salva modifiche' }).click(),
  ])
  ok(risp.ok(), `il salvataggio risponde ${risp.status()}`, await risp.text().catch(() => ''))
  const { data: e1 } = await admin.from('eventi').select('come_funziona, come_funziona_posizione, come_funziona_ordine').eq('id', ev.id).single()
  ok(e1.come_funziona?.length === 2 && e1.come_funziona[0] === 'Il live show è offerto da noi', 'salvate le due righe', e1)
  ok(e1.come_funziona_posizione === 'fine' && e1.come_funziona_ordine?.[0] === 'righe' && e1.come_funziona_ordine.length === 5, 'salvati posizione e ordine', e1)
  ok(await pc.locator('[data-duplica-evento]').count() === 1, 'in cima all’evento c’è «Duplica»')
  ok(!errori.length, 'nessun errore nel browser', errori)

  console.log('\n3. «DUPLICA» DALL’ELENCO')
  await pc.goto(`${BASE}/admin/eventi`, { waitUntil: 'networkidle', timeout: 90000 })
  const riga = pc.locator('div', { hasText: 'ZZ Cena e spettacolo' }).filter({ has: pc.getByRole('button', { name: 'Duplica' }) }).last()
  await riga.getByRole('button', { name: 'Duplica' }).click()
  const finestra = pc.locator('[data-finestra-duplica]')
  ok(await finestra.isVisible(), 'si apre la finestra della copia')
  ok(/Ti proponiamo una settimana dopo/.test(await finestra.innerText()), 'propone una settimana dopo')
  await foto(pc, 'duplica-finestra')
  await finestra.locator('input').first().fill('ZZ Cena e spettacolo — copia')
  await Promise.all([
    pc.waitForURL(u => /\/admin\/eventi\/[0-9a-f-]{36}$/.test(u.pathname) && !u.pathname.endsWith(ev.id), { timeout: 30000 }),
    finestra.getByRole('button', { name: 'Crea la copia' }).click(),
  ])
  const nuovoId = pc.url().split('/').pop()
  const { data: cp } = await admin.from('eventi').select('*').eq('id', nuovoId).single()
  ok(cp?.published === false && cp.active === true, 'la copia nasce in bozza', { published: cp?.published })
  ok(cp.cover_url === null, 'senza locandina', cp.cover_url)
  ok(cp.seats_booked === 0 && cp.slug !== ev.slug, 'senza prenotazioni, indirizzo nuovo', { seats_booked: cp.seats_booked, slug: cp.slug })
  ok(cp.price === 30 && cp.acconto_percentuale === 20 && cp.seats_total === 60 && cp.posti_riservati === 10 && cp.comprende === ev.comprende
    && cp.cta_label === 'Prenota il tavolo' && cp.telefono_obbligatorio === true && cp.come_funziona?.length === 2, 'prezzo, acconto, posti, comprende, pulsante, righe copiati')
  const settimana = new Date(cp.date_start).getTime() - new Date(ev.date_start).getTime()
  ok(Math.abs(settimana - 7 * 86400000) < 120000, 'data proposta: una settimana dopo', cp.date_start)
  ok(new Date(cp.date_end).getTime() - new Date(cp.date_start).getTime() === 3 * 3600000, 'la fine si sposta insieme (stessa durata)', cp.date_end)
  await pc.locator('[data-campo-come-funziona] input').nth(1).waitFor({ timeout: 30000 }).catch(() => {})
  ok(await pc.locator('[data-campo-come-funziona] input').count() === 2, 'si apre l’editor della copia, con le righe')
  await foto(pc, 'editor-copia')
  ok(!errori.length, 'nessun errore nel browser', errori)

  console.log('\n4. LA ROUTE, CON IL CASO OSTILE')
  const duplica = (id, corpo, tok = token) => fetch(`${BASE}/api/eventi/${id}/duplica`, {
    method: 'POST', headers: { 'Content-Type': 'application/json', ...(tok ? { Authorization: `Bearer ${tok}` } : {}) }, body: JSON.stringify(corpo),
  })
  ok((await duplica(ev.id, { title: 'x', date_start: giorni(20) }, null)).status === 401, 'senza login: 401')
  const azB = await nuovaAzienda('B')
  const { data: evB } = await admin.from('eventi').insert({ azienda_id: azB.id, title: 'ZZ di un altro', slug: `zz-cfun-b-${tag}`, date_start: giorni(9), published: false }).select().single()
  const rB = await duplica(evB.id, { title: 'rubato', date_start: giorni(20) })
  const rInv = await duplica('00000000-0000-4000-8000-000000000000', { title: 'x', date_start: giorni(20) })
  ok(rB.status === 404 && rInv.status === 404 && (await rB.text()) === (await rInv.text()), 'evento di un’altra azienda: stessa risposta di uno inventato (404)')
  ok((await duplica(ev.id, { title: 'x', date_start: 'domani' })).status === 400, 'data inventata: 400')
  ok((await duplica(ev.id, { title: '   ', date_start: giorni(20) })).status === 400, 'titolo vuoto: 400')
  const rP = await duplica(ev.id, { title: 'ZZ prezzo dal browser', date_start: giorni(21), price: 1, azienda_id: azB.id, published: true, cover_url: 'https://evil.example/x.jpg' })
  const { id: idP } = await rP.json()
  const { data: cP } = await admin.from('eventi').select('price, azienda_id, published, cover_url').eq('id', idP).single()
  ok(rP.status === 201 && cP.price === 30 && cP.azienda_id === az.id && cP.published === false && cP.cover_url === null, 'prezzo, azienda, stato e locandina dal browser ignorati', cP)
  // Posizione e ordine dal browser: solo valori del catalogo.
  const rO = await fetch(`${BASE}/api/eventi/${idP}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify({ come_funziona_posizione: 'sopra; color:red', come_funziona_ordine: ['x', 'annulla', 'annulla', '<b>', 'righe'] }) })
  const { data: cO } = await admin.from('eventi').select('come_funziona_posizione, come_funziona_ordine').eq('id', idP).single()
  ok(rO.ok && cO.come_funziona_posizione === 'inizio' && JSON.stringify(cO.come_funziona_ordine) === '["annulla","righe","prezzo","comprende","paga"]',
    'posizione e ordine ostili ripuliti (inizio; annulla, righe, poi il resto)', cO)
  const { count: nB } = await admin.from('eventi').select('id', { count: 'exact', head: true }).eq('azienda_id', azB.id)
  ok(nB === 1, 'nell’altra azienda non è nato niente')

  console.log('\n5. LA PAGINA DELL’EVENTO E L’APP DEL QR')
  const grezzo = await (await fetch(`${BASE}/eventi/${ev.slug}`)).text()
  ok(grezzo.includes('data-come-funziona') && grezzo.includes('Il live show è offerto da noi'), 'il riquadro e le righe sono nell’HTML del server')
  for (const t of ['prezzo', 'comprende', 'paga', 'annulla']) ok(grezzo.includes(`data-tessera="${t}"`), `tessera «${t}» c’è`)
  // Un'azienda di prova non ha un conto Stripe: la cassa non si apre, quindi
  // la frase vera è «sul posto» anche con l'acconto al 20%.
  ok(grezzo.includes('Si paga sul posto'), 'senza conto che incassa: «Si paga sul posto»')
  ok(!/"(acconto_percentuale|mostra_posti_soglia|seats_total|posti_riservati)"\s*:/.test(grezzo), 'nel corpo grezzo nessuna colonna riservata')
  const grezzoVuoto = await (await fetch(`${BASE}/eventi/${vuoto.slug}`)).text()
  ok(!grezzoVuoto.includes('data-come-funziona'), 'un evento senza niente da dire non ha il riquadro')
  ok(!grezzoVuoto.includes('data-prenota-subito'), 'con le prenotazioni chiuse «Prenota subito» non c’è')

  for (const [nome, opz] of [['computer', { viewport: { width: 1280, height: 900 } }], ['telefono', devices['iPhone 13']]]) {
    const p = await (await browser.newContext({ ...opz, locale: 'it-IT' })).newPage()
    const err = []; p.on('pageerror', e => err.push(e.message))
    await p.addInitScript(() => { try { localStorage.setItem('cookie_consent_v2', JSON.stringify({ necessary: true })) } catch {} })
    await p.goto(`${BASE}/eventi/${ev.slug}`, { waitUntil: 'networkidle', timeout: 90000 })
    const box = p.locator('[data-come-funziona]')
    ok(await box.isVisible(), `${nome}: il riquadro si vede`)
    const testo = await box.innerText()
    ok(/€30/.test(testo) && /Cena di due portate/.test(testo) && /annullare gratuitamente/.test(testo), `${nome}: prezzo, comprende e annullamento`)
    ok(testo.includes('<img src=x') && !(await p.evaluate(() => window.__xss)) && !(await box.locator('img').count()), `${nome}: la riga ostile resta testo`)
    const sborda = await box.evaluate(el => [...el.querySelectorAll('*')].some(n => n.getBoundingClientRect().right > window.innerWidth + 1))
    ok(!sborda, `${nome}: niente esce dallo schermo`)
    // Scelto «Dopo la descrizione»: fra la descrizione e il modulo.
    const dove = await p.evaluate(() => {
      const b = document.querySelector('[data-come-funziona]').getBoundingClientRect()
      const testo = [...document.querySelectorAll('p')].find(x => /Una serata di prova/.test(x.textContent))?.getBoundingClientRect()
      const modulo = document.getElementById('prenota')?.getBoundingClientRect()
      return { dopo: !!testo && testo.bottom <= b.top, prima: !!modulo && b.bottom <= modulo.top }
    })
    ok(dove.dopo && dove.prima, `${nome}: il riquadro sta dopo la descrizione e prima del modulo`, dove)
    const primo = await box.evaluate(el => el.querySelector('[data-righe-come-funziona], [data-tessera]')?.hasAttribute('data-righe-come-funziona'))
    ok(primo, `${nome}: nel riquadro le righe vengono per prime`)
    const pulsante = p.locator('[data-prenota-subito]')
    ok(await pulsante.count() === 1 && (await pulsante.innerText()) === 'Prenota il tavolo', `${nome}: «Prenota subito» c’è, col testo del pulsante dell’evento`)
    await pulsante.click()
    await p.waitForTimeout(1200)
    const visibile = await p.evaluate(() => { const r = document.getElementById('prenota').getBoundingClientRect(); return r.top >= 0 && r.top < window.innerHeight })
    ok(visibile, `${nome}: il pulsante porta al modulo`)
    // «Il prezzo comprende» resta anche sotto il prezzo, nel modulo (tolto e
    // rimesso il 22/12: Francesco lo cercava lì).
    ok((await p.locator('[data-comprende] p').innerText().catch(() => '')) === 'Cena di due portate + drink', `${nome}: sotto il prezzo c’è ancora «Il prezzo comprende»`)
    // I colori del sito: pulsante pieno del colore del sito, icone e prezzo nello
    // stesso colore (qui si legge già su bianco, quindi identico), nessun turchese.
    const colori = await p.evaluate(() => {
      const bott = [...document.querySelectorAll('button')].find(b => /Prenota il tavolo/.test(b.textContent))
      const svg = document.querySelector('svg.lucide-calendar')
      const turchese = [...document.querySelectorAll('*')].some(el => { const cs = getComputedStyle(el); return [cs.color, cs.backgroundColor, cs.borderColor, cs.stroke].includes('rgb(0, 181, 181)') })
      return { bottone: bott && getComputedStyle(bott).backgroundColor, icona: svg && getComputedStyle(svg).stroke, turchese }
    })
    ok(colori.bottone === 'rgb(111, 101, 31)', `${nome}: il pulsante ha il colore del sito`, colori)
    ok(colori.icona === 'rgb(111, 101, 31)', `${nome}: le icone hanno il colore del sito`, colori)
    ok(!colori.turchese, `${nome}: nessun turchese di OltreNova rimasto`, colori)
    await box.scrollIntoViewIfNeeded(); await foto(p, `pagina-come-funziona-${nome}`)
    ok(!err.length, `${nome}: nessun errore`, err)
  }

  const app = await (await browser.newContext({ ...devices['iPhone 13'], locale: 'it-IT' })).newPage()
  const errApp = []; app.on('pageerror', e => errApp.push(e.message))
  await app.addInitScript(() => { try { localStorage.setItem('cookie_consent_v2', JSON.stringify({ necessary: true })) } catch {} })
  await app.goto(`${BASE}/s/${slugEnt}?qr=1`, { waitUntil: 'networkidle', timeout: 90000 })
  await app.getByText('ZZ Cena e spettacolo').first().waitFor({ timeout: 8000 }).catch(async () => { await app.getByText(/^Eventi$/).first().click() })
  await app.getByText('ZZ Cena e spettacolo').first().click()
  const boxApp = app.locator('[data-come-funziona]')
  ok(await boxApp.waitFor({ timeout: 15000 }).then(() => true).catch(() => false), 'app del QR: il riquadro c’è')
  ok(/Il live show è offerto da noi/.test(await boxApp.innerText().catch(() => '')), 'app del QR: con le righe del locale')
  await foto(app, 'app-come-funziona')
  ok(!errApp.length, 'app del QR: nessun errore', errApp)
} catch (e) {
  console.error('  ✗ errore:', e.message); ko++
} finally {
  if (browser) await browser.close()
  for (const id of aziende) { try { await cancellaAziendaDiProva(id) } catch (e) { console.log('pulizia: ' + e.message) } }
  if (uid) { try { await admin.auth.admin.deleteUser(uid) } catch {} }
}
console.log(ko ? `\n${ko} da guardare` : '\ntutto verde')
process.exit(ko ? 1 : 0)
