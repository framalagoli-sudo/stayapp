import { supabaseAdmin } from '@/lib/supabase-server'
import { formatoValido, focalValido } from '@/lib/formati-foto'
import { requireAuth, resolveAziendaId, entitaDellaAzienda } from '@/lib/server-auth'
import { slugEvento, slugLibero } from '@/lib/evento-indirizzo'
import { annullamentoPulito } from '@/lib/annullamento-regole'
import { modoPosti, sogliaPosti } from '@/lib/mostra-posti'
import { preparaOpzioni } from '@/lib/opzioni-salvataggio'
import { righeComeFunziona, posizioneComeFunziona, ordineComeFunziona } from '@/lib/come-funziona'

// I tre modi in cui un evento può dire quanto costa (migration 123):
// «gratuito», una cifra, o una frase scritta dal cliente. Niente = non si scrive.
const MODI_PREZZO = ['gratuito', 'cifra', 'testo']

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
function isUUID(v) { return UUID_RE.test(v) }

async function getProfile(userId) {
  const { data } = await supabaseAdmin.from('profiles').select('role, azienda_id').eq('id', userId).single()
  return data
}

const ALLOWED = ['title', 'description', 'cover_url', 'date_start', 'date_end',
  'location', 'price', 'seats_total', 'posti_riservati', 'active', 'published', 'packages', 'entity_tipo', 'entity_id',
  'notify_owner_on_booking', 'send_guest_confirmation', 'formato_cover', 'cover_focal',
  'cta_label', 'cta_condizioni', 'comprende', 'come_funziona', 'come_funziona_posizione', 'come_funziona_ordine', 'acconto_percentuale', 'mostra_prezzo', 'mostra_prezzo_pagina', 'prezzo_testo', 'prezzo_modo', 'telefono_obbligatorio',
  'annullabile', 'annullabile_ore', 'lista_automatica', 'mostra_posti', 'mostra_posti_soglia']

export async function GET(request) {
  try {
    const { user, response } = await requireAuth(request)
    if (response) return response
    const profile = await getProfile(user.id)
    if (!profile) return Response.json({ error: 'Profilo non trovato' }, { status: 403 })

    const { searchParams } = new URL(request.url)
    let query = supabaseAdmin.from('eventi').select('*').order('date_start')
    if (profile.role !== 'super_admin') {
      if (!isUUID(profile.azienda_id)) return Response.json([])
      query = query.eq('azienda_id', profile.azienda_id)
    } else if (isUUID(searchParams.get('azienda_id'))) {
      query = query.eq('azienda_id', searchParams.get('azienda_id'))
    }

    const { data, error } = await query
    if (error) return Response.json({ error: error.message }, { status: 500 })
    return Response.json(data)
  } catch (e) { return Response.json({ error: e.message }, { status: 500 }) }
}

export async function POST(request) {
  try {
    const { user, response } = await requireAuth(request)
    if (response) return response
    const profile = await getProfile(user.id)
    if (!profile) return Response.json({ error: 'Profilo non trovato' }, { status: 403 })
    if (!['super_admin', 'admin_azienda'].includes(profile.role))
      return Response.json({ error: 'Permessi insufficienti' }, { status: 403 })

    const body = await request.json()
    const { title, date_start } = body
    if (!title?.trim()) return Response.json({ error: 'Il titolo è obbligatorio' }, { status: 400 })
    if (!date_start) return Response.json({ error: 'La data è obbligatoria' }, { status: 400 })

    const azienda_id = resolveAziendaId(profile, isUUID(body.azienda_id) ? body.azienda_id : null)
    if (!azienda_id) return Response.json({ error: 'Nessuna azienda valida associata al profilo.' }, { status: 400 })

    // L'indirizzo pubblico dell'evento, dal titolo. Stesse regole della
    // modifica: un posto solo, in lib/evento-indirizzo.js.
    const slug = await slugLibero(slugEvento(title))

    const payload = Object.fromEntries(Object.entries(body).filter(([k]) => ALLOWED.includes(k)))
    // Questi due finiscono in una proprietà CSS della pagina pubblica: si
    // accettano solo una chiave del catalogo e una coppia di percentuali.
    // Qualsiasi altra cosa diventa null, cioè il predefinito.
    if ('formato_cover' in payload) payload.formato_cover = formatoValido(payload.formato_cover)
    if ('cover_focal' in payload) payload.cover_focal = focalValido(payload.cover_focal)
    // Il testo del pulsante e' una riga, le condizioni un paragrafo: si tagliano
    // qui, cosi il cliente vede il testo accorciato invece di un errore opaco.
    if (typeof payload.cta_label === 'string') payload.cta_label = payload.cta_label.trim().slice(0, 60) || null
    if (typeof payload.cta_condizioni === 'string') payload.cta_condizioni = payload.cta_condizioni.trim().slice(0, 600) || null
    if (typeof payload.prezzo_testo === 'string') payload.prezzo_testo = payload.prezzo_testo.trim().slice(0, 40) || null
    // Cosa si compra: una riga, scritta dal locale (migration 146).
    if (typeof payload.comprende === 'string') payload.comprende = payload.comprende.replace(/\s+/g, ' ').trim().slice(0, 160) || null
    // Le righe di «Come funziona» (migration 150): solo testo, al massimo cinque.
    if ('come_funziona' in payload) payload.come_funziona = righeComeFunziona(payload.come_funziona)
    // Posizione e ordine: solo valori del catalogo (lib/come-funziona.js).
    if ('come_funziona_posizione' in payload) payload.come_funziona_posizione = posizioneComeFunziona(payload.come_funziona_posizione)
    if ('come_funziona_ordine' in payload) payload.come_funziona_ordine = ordineComeFunziona(payload.come_funziona_ordine)
    // Cosa si legge dove sta il prezzo: solo questi tre, o niente. Un valore

    // inventato dal client finirebbe in pagina — e il CHECK della 123 lo

    // rifiuterebbe comunque, con un 500 al posto di una risposta chiara.

    if ('prezzo_modo' in payload && !MODI_PREZZO.includes(payload.prezzo_modo)) payload.prezzo_modo = null
    // Quando si vede il numero dei posti: catalogo chiuso, soglia 1–99 (migration 149).
    if ('mostra_posti' in payload) payload.mostra_posti = modoPosti(payload.mostra_posti)
    if ('mostra_posti_soglia' in payload) payload.mostra_posti_soglia = sogliaPosti(payload.mostra_posti_soglia)
    if ('mostra_prezzo' in payload) payload.mostra_prezzo = payload.mostra_prezzo !== false
    if ('mostra_prezzo_pagina' in payload) payload.mostra_prezzo_pagina = payload.mostra_prezzo_pagina !== false
    annullamentoPulito(payload)
    if (payload.entity_id && !isUUID(payload.entity_id)) { payload.entity_id = null; payload.entity_tipo = null }
    // L'entità dev'essere propria: altrimenti l'evento comparirebbe sul sito di
    // un altro cliente, raccogliendone anche le prenotazioni.
    if (!(await entitaDellaAzienda(profile, payload.entity_tipo, payload.entity_id))) {
      return Response.json({ error: 'Entità non valida' }, { status: 404 })
    }
    // Le opzioni (migration 148): pulite, e i posti dell'evento calcolati da loro.
    await preparaOpzioni(null, payload)
    const { data, error } = await supabaseAdmin.from('eventi').insert({ ...payload, azienda_id, slug }).select().single()
    if (error) return Response.json({ error: error.message }, { status: 500 })
    return Response.json(data, { status: 201 })
  } catch (e) { return Response.json({ error: e.message }, { status: 500 }) }
}
