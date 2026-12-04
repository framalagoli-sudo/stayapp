// Garage 22: pagina «Open mic» nel menu, con un testo e il modulo per chiedere
// un casting (04/12/2026, richiesta di Francesco). Passa dalle route con un
// super_admin di passaggio (@playwright.internal), creato e cancellato qui.
//
// Rilanciabile: se il modulo o la pagina ci sono già, li riscrive.
// Uso: cd tests && node costruisci-openmic-garage22.mjs
import { createClient } from '@supabase/supabase-js'
import { config } from 'dotenv'
import { randomBytes, randomUUID } from 'crypto'

config({ path: '.env.test', quiet: true })
const { SUPABASE_URL, SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY } = process.env
const BASE = 'https://www.oltrenova.com'
const admin = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } })

const AZIENDA = 'e287644b-c331-4784-8e98-341c040af500'
const ENTITA = '764869c6-37ca-47ab-81d4-5390581adbe2'   // Garage 22, ristorante, slug garage22
const NOME_MODULO = 'Open mic — casting'
const SLUG = 'open-mic'

const p = (...pezzi) => ({ type: 'paragraph', attrs: { textAlign: null }, content: pezzi })
const t = (text, bold) => (bold ? { type: 'text', text, marks: [{ type: 'bold' }] } : { type: 'text', text })

let uid = null
try {
  const email = `probe-openmic-${Date.now()}@playwright.internal`, password = randomBytes(24).toString('base64url') + 'Aa1!'
  const { data: u, error: eu } = await admin.auth.admin.createUser({ email, password, email_confirm: true }); if (eu) throw eu
  uid = u.user.id
  await admin.from('profiles').upsert({ id: uid, role: 'super_admin', full_name: 'Pagina Open mic Garage 22' }, { onConflict: 'id' })
  const { data: s, error: es } = await createClient(SUPABASE_URL, SUPABASE_ANON_KEY, { auth: { persistSession: false } }).auth.signInWithPassword({ email, password }); if (es) throw es
  const api = async (metodo, percorso, corpo) => {
    const r = await fetch(BASE + percorso, { method: metodo, headers: { Authorization: `Bearer ${s.session.access_token}`, 'content-type': 'application/json' }, body: corpo ? JSON.stringify(corpo) : undefined })
    const txt = await r.text(); let j; try { j = JSON.parse(txt) } catch { j = txt }
    if (!r.ok) throw new Error(`${metodo} ${percorso} → ${r.status} ${txt.slice(0, 200)}`)
    return j
  }

  // ── il modulo ──
  const { data: esistente } = await admin.from('form_builder').select('id, token, campi').eq('azienda_id', AZIENDA).eq('nome', NOME_MODULO).maybeSingle()
  const modulo = esistente || await api('POST', '/api/form-builder', { azienda_id: AZIENDA, nome: NOME_MODULO })
  // Gli id delle domande restano quelli di prima: le risposte già arrivate li usano.
  const id = label => esistente?.campi?.find(c => c.label === label)?.id || randomUUID()
  const TERNI = id('Sei di Terni?')
  const campi = [
    { id: id('Come ti chiami?'), tipo: 'text', label: 'Come ti chiami?', required: true, placeholder: 'Nome e cognome', opzioni: [] },
    { id: id('Email'), tipo: 'email', label: 'Email', required: true, placeholder: 'la-tua@email.it', opzioni: [] },
    { id: id('Telefono'), tipo: 'tel', label: 'Telefono', required: true, placeholder: '333 1234567', opzioni: [] },
    { id: TERNI, tipo: 'select', label: 'Sei di Terni?', required: true, placeholder: '', opzioni: ['Sì', 'No'] },
    { id: id('Di dove sei?'), tipo: 'text', label: 'Di dove sei?', required: true, placeholder: 'La tua città', opzioni: [],
      condizione: { campo_id: TERNI, operatore: 'eq', valore: 'No' } },
    { id: id('Che tipo di contenuti vuoi raccontare?'), tipo: 'textarea', label: 'Che tipo di contenuti vuoi raccontare?', required: true, placeholder: 'Raccontaci in breve il tuo pezzo', opzioni: [] },
    { id: id('In quale data vorresti fare un eventuale casting?'), tipo: 'date', label: 'In quale data vorresti fare un eventuale casting?', required: true, placeholder: '', opzioni: [] },
    { id: id('Scrivi qui se sei disponibile solo in una data specifica'), tipo: 'textarea', label: 'Scrivi qui se sei disponibile solo in una data specifica', required: false, placeholder: '', opzioni: [] },
    { id: id('Passaci il tuo profilo Instagram'), tipo: 'text', label: 'Passaci il tuo profilo Instagram', required: true, placeholder: '@iltuonome', opzioni: [] },
    { id: id('Accetto il trattamento dei miei dati personali ai sensi del GDPR'), tipo: 'consenso', label: 'Accetto il trattamento dei miei dati personali ai sensi del GDPR', required: true, placeholder: '', opzioni: [], privacy_url: '' },
  ]
  await api('PATCH', `/api/form-builder/${modulo.id}`, { campi, email_notifica: 'garage22terni@gmail.com', attivo: true })
  const { data: m } = await admin.from('form_builder').select('token').eq('id', modulo.id).single()
  console.log('modulo', modulo.id, esistente ? '(riscritto)' : '(creato)')

  // ── la pagina ──
  // La copertina con la stessa foto della home, un po' più bassa: è una pagina
  // interna. Il pulsante porta al modulo (àncora «casting» sul blocco).
  const { data: home } = await admin.from('pagine').select('blocks').eq('entity_id', ENTITA).eq('slug', '__home__').single()
  const fotoHome = home.blocks.find(b => b.type === 'hero')?.data?.bg_image_url
  if (!fotoHome) throw new Error('la home non ha una copertina con foto')
  const blocks = [
    { id: randomUUID(), type: 'hero', data: {
      title: 'Open mic al Garage 22', tagline: 'Ogni mercoledì dalle 21:30<br>Via Silvestri 18 Terni',
      height: 'medium', bg_image_url: fotoHome, overlay_opacity: 0.5,
      cta1_text: 'Prenota il casting', cta1_url: '#casting', cta2_text: '', cta2_url: '',
    } },
    { id: randomUUID(), type: 'about', data: {
      title: 'Come funziona',
      text: { type: 'doc', content: [
        p(t('Hai un monologo nel cassetto? Il palco del Garage 22 ti aspetta.')),
        p(t('L’open mic si fa di '), t('mercoledì', true), t(', con inizio tra le '), t('21:30 e le 22', true),
          t(', al Garage 22 in via Silvestri 18. Per ogni monologo ci sono '), t('al massimo 7 minuti circa', true),
          t(': l’importante è non sforare.')),
        p(t('Compilare il modulo qui sotto '), t('non equivale a una conferma di partecipazione', true),
          t(': serve solo a prenotare un eventuale casting.')),
      ] },
    } },
    { id: randomUUID(), type: 'form_builder', data: { form_token: m.token, titolo_sezione: 'Prenota il casting' }, style: { anchor: 'casting' } },
  ]
  const { data: giaEsiste } = await admin.from('pagine').select('id').eq('entity_id', ENTITA).eq('slug', SLUG).maybeSingle()
  const pagina = giaEsiste || await api('POST', '/api/pagine', { entity_tipo: 'ristorante', entity_id: ENTITA, titolo: 'Open mic', slug: SLUG, status: 'bozza', nel_menu: true })
  await api('PATCH', `/api/pagine/${pagina.id}`, {
    titolo: 'Open mic', blocks, nel_menu: true, status: 'pubblicata', ordine: 2,
    seo_title: 'Open mic al Garage 22 — Terni',
    seo_description: 'Open mic del mercoledì al Garage 22, via Silvestri 18 a Terni: monologhi di massimo 7 minuti circa. Compila il modulo per prenotare un casting.',
  })
  // Nel menu fra «Eventi» e «Contatti».
  const { data: contatti } = await admin.from('pagine').select('id, ordine').eq('entity_id', ENTITA).eq('slug', 'contatti').maybeSingle()
  if (contatti && contatti.ordine <= 2) await api('PATCH', `/api/pagine/${contatti.id}`, { ordine: 3 })
  console.log('pagina', pagina.id, giaEsiste ? '(riscritta)' : '(creata)', '→ https://www.garage22terni.it/p/open-mic')
} catch (e) {
  console.log('ERRORE: ' + e.message); process.exitCode = 1
} finally {
  if (uid) { try { await admin.auth.admin.deleteUser(uid) } catch {} }
}
