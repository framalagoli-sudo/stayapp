// «Mostra solo se…» nei moduli, dal lato del server.
//
// Una domanda obbligatoria che si vede solo con una certa risposta (es. «Di dove
// sei?» solo se «Sei di Terni?» = No) non deve fermare chi non la vede: fino al
// 04/12/2026 il browser la toglieva e la route la pretendeva lo stesso, e chi
// rispondeva «Sì» non riusciva mai a inviare.
//
// Crea un'azienda ZZ con un modulo, invia le risposte come le manda il sito e
// guarda cosa resta salvato. Le notifiche vanno al pozzo di Resend.
// Uso: cd tests && node probe-modulo-condizioni.mjs   ($env:TEST_URL per il locale)
import { admin, cancellaAziendaDiProva } from './probe-auth.mjs'
import { randomUUID } from 'crypto'

const BASE = (process.env.TEST_URL || 'https://www.oltrenova.com').replace(/\/$/, '')
let ko = 0
const ok = (c, t, x) => { console.log(`  ${c ? '✓' : '✗'} ${t}${!c && x !== undefined ? '  → ' + JSON.stringify(x).slice(0, 300) : ''}`); if (!c) ko++ }

let aziendaId = null
try {
  const { data: az } = await admin.from('aziende').insert({ ragione_sociale: `ZZ-MODULO-COND-${Date.now()}`, require_2fa: false }).select().single()
  aziendaId = az.id
  const EMAIL = randomUUID(), NOME = randomUUID(), TERNI = randomUUID(), DOVE = randomUUID(), PRIV = randomUUID()
  const campi = [
    { id: NOME, tipo: 'text', label: 'Come ti chiami?', required: true, opzioni: [] },
    { id: EMAIL, tipo: 'email', label: 'Email', required: false, opzioni: [] },
    { id: TERNI, tipo: 'select', label: 'Sei di Terni?', required: true, opzioni: ['Sì', 'No'] },
    { id: DOVE, tipo: 'text', label: 'Di dove sei?', required: true, opzioni: [], condizione: { campo_id: TERNI, operatore: 'eq', valore: 'No' } },
    { id: PRIV, tipo: 'consenso', label: 'Accetto il trattamento dei dati', required: true, opzioni: [] },
  ]
  const { data: form } = await admin.from('form_builder').insert({ azienda_id: az.id, nome: 'ZZ condizioni', campi, email_notifica: 'delivered+cond@resend.dev', attivo: true }).select('id, token').single()

  const invia = corpo => fetch(`${BASE}/api/form-builder/public/${form.token}/submit`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ _hp: '', _t: 15000, ...corpo }),
  }).then(async r => ({ status: r.status, j: await r.json().catch(() => ({})) }))
  const ultima = async () => (await admin.from('form_submissions').select('dati').eq('form_id', form.id).order('created_at', { ascending: false }).limit(1).maybeSingle()).data?.dati

  console.log('\nDOMANDE CHE SI VEDONO SOLO CON UNA CERTA RISPOSTA\n')
  const indirizzo = `delivered+cond${Date.now()}@resend.dev`
  let r = await invia({ [NOME]: 'ZZ Ternano', [EMAIL]: indirizzo, [TERNI]: 'Sì', [PRIV]: true })
  ok(r.status === 200, `«Sì»: la domanda nascosta obbligatoria non ferma l'invio (HTTP ${r.status})`, r.j)
  const { data: ct } = await admin.from('contatti').select('nome').eq('azienda_id', az.id).eq('email', indirizzo).limit(1)
  ok(ct?.[0]?.nome === 'ZZ Ternano', `il nome di «Come ti chiami?» arriva sul contatto («${ct?.[0]?.nome}»)`)

  r = await invia({ [NOME]: 'ZZ Forestiero', [TERNI]: 'No', [PRIV]: true })
  ok(r.status === 400 && /Di dove sei/.test(r.j.error || ''), `«No» senza «Di dove sei?»: rifiutato (HTTP ${r.status} «${r.j.error}»)`)

  r = await invia({ [NOME]: 'ZZ Forestiero', [TERNI]: 'No', [DOVE]: 'Perugia', [PRIV]: true })
  ok(r.status === 200, `«No» con «Di dove sei?»: accettato (HTTP ${r.status})`, r.j)
  ok((await ultima())?.[DOVE] === 'Perugia', 'la risposta alla domanda visibile è salvata')

  r = await invia({ [NOME]: 'ZZ Cambia idea', [TERNI]: 'Sì', [DOVE]: 'Roma', [PRIV]: true })
  const d = await ultima()
  ok(r.status === 200 && d?.[NOME] === 'ZZ Cambia idea' && !(DOVE in (d || {})),
    'una risposta a una domanda nascosta (data e poi cambiata idea) non si salva', d)

  r = await invia({ [NOME]: 'ZZ Senza consenso', [TERNI]: 'Sì' })
  ok(r.status === 400, `il consenso resta obbligatorio (HTTP ${r.status})`)
} catch (e) {
  console.log('  ✗ ERRORE: ' + e.message); ko++
} finally {
  try { await cancellaAziendaDiProva(aziendaId) } catch (e) { console.log('pulizia: ' + e.message) }
}
console.log(ko ? `\n${ko} DA GUARDARE` : '\n[probe] dati di prova eliminati — tutto verde')
process.exit(ko ? 1 : 0)
