import { supabaseAdmin } from '@/lib/supabase-server'
import { formatoValido, focalValido } from '@/lib/formati-foto'
import { requireRecordAccess, entitaDellaAzienda } from '@/lib/server-auth'
import { slugEvento, slugLibero } from '@/lib/evento-indirizzo'
import { annullamentoPulito } from '@/lib/annullamento-regole'
import { modoPosti, sogliaPosti } from '@/lib/mostra-posti'
import { muoviListaAttesa } from '@/lib/lista-attesa-automatica'
import { preparaOpzioni } from '@/lib/opzioni-salvataggio'
import { righeComeFunziona, posizioneComeFunziona, ordineComeFunziona } from '@/lib/come-funziona'
import { recomputeEventSeats } from '@/lib/event-seats'

// I tre modi in cui un evento può dire quanto costa (migration 123):
// «gratuito», una cifra, o una frase scritta dal cliente. Niente = non si scrive.
const MODI_PREZZO = ['gratuito', 'cifra', 'testo']

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
function isUUID(v) { return UUID_RE.test(v) }

const ALLOWED = ['title', 'description', 'cover_url', 'date_start', 'date_end',
  'location', 'price', 'seats_total', 'posti_riservati', 'active', 'published', 'packages', 'entity_tipo', 'entity_id',
  'notify_owner_on_booking', 'send_guest_confirmation', 'formato_cover', 'cover_focal',
  'cta_label', 'cta_condizioni', 'comprende', 'come_funziona', 'come_funziona_posizione', 'come_funziona_ordine', 'acconto_percentuale', 'mostra_prezzo', 'mostra_prezzo_pagina', 'prezzo_testo', 'prezzo_modo', 'telefono_obbligatorio',
  'prenotazioni_chiuse', 'prenotazioni_chiuse_testo', 'slug',
  'annullabile', 'annullabile_ore', 'lista_automatica', 'mostra_posti', 'mostra_posti_soglia']

export async function GET(request, props) {
  const params = await props.params;
  try {
    const { response } = await requireRecordAccess(request, 'eventi', params.id)
    if (response) return response
    const { data, error } = await supabaseAdmin.from('eventi').select('*').eq('id', params.id).single()
    if (error || !data) return Response.json({ error: 'Evento non trovato' }, { status: 404 })
    return Response.json(data)
  } catch (e) { return Response.json({ error: e.message }, { status: 500 }) }
}

export async function PATCH(request, props) {
  const params = await props.params;
  try {
    const { profile, response } = await requireRecordAccess(request, 'eventi', params.id)
    if (response) return response
    const body = await request.json()
    const payload = Object.fromEntries(Object.entries(body).filter(([k]) => ALLOWED.includes(k)))
    // Questi due finiscono in una proprietà CSS della pagina pubblica: si
    // accettano solo una chiave del catalogo e una coppia di percentuali.
    // Qualsiasi altra cosa diventa null, cioè il predefinito.
    if ('formato_cover' in payload) payload.formato_cover = formatoValido(payload.formato_cover)
    if ('cover_focal' in payload) payload.cover_focal = focalValido(payload.cover_focal)
    // Il testo del pulsante e' una riga, le condizioni un paragrafo: si tagliano
    // qui, cosi il cliente vede il testo accorciato invece di un errore opaco.
    if (typeof payload.cta_label === 'string') payload.cta_label = payload.cta_label.trim().slice(0, 60) || null
    // Una stringa vuota non e' un messaggio: diventa null, cosi la pagina usa
    // la frase predefinita invece di mostrare un riquadro senza testo.
    if (typeof payload.prenotazioni_chiuse_testo === 'string')
      payload.prenotazioni_chiuse_testo = payload.prenotazioni_chiuse_testo.trim().slice(0, 300) || null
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
    // Spostare l'evento su un'entità altrui lo pubblicherebbe sul sito di un
    // altro cliente: il record è mio, la destinazione no.
    if (!(await entitaDellaAzienda(profile, payload.entity_tipo, payload.entity_id))) {
      return Response.json({ error: 'Entità non valida' }, { status: 404 })
    }
    // ── L'indirizzo pubblico ────────────────────────────────────────────────
    // Si può cambiare, ma il vecchio non muore: chi l'ha condiviso su un social
    // non torna indietro a correggere il link. Quello di prima finisce
    // nell'elenco degli indirizzi che portano ancora qui (migration 114).
    if ('slug' in payload) {
      const { data: prima } = await supabaseAdmin.from('eventi')
        .select('slug').eq('id', params.id).maybeSingle()
      const richiesto = slugEvento(payload.slug)
      if (!richiesto || richiesto === prima?.slug) {
        delete payload.slug               // svuotato o uguale a prima: niente da fare
      } else {
        payload.slug = await slugLibero(richiesto, params.id)
        // ⚠️ La colonna arriva con la migration 114. Finché non è stata
        // eseguita si cambia lo slug lo stesso — il vecchio indirizzo non viene
        // conservato, ma salvare l'evento non deve fallire per questo.
        const { data: storico, error: errStorico } = await supabaseAdmin.from('eventi')
          .select('slug_precedenti').eq('id', params.id).maybeSingle()
        if (!errStorico) {
          const vecchi = new Set(storico?.slug_precedenti || [])
          if (prima?.slug) vecchi.add(prima.slug)
          vecchi.delete(payload.slug)
          payload.slug_precedenti = [...vecchi].slice(-20)
        }
      }
    }

    // Le opzioni (migration 148): pulite, e i posti dell'evento calcolati da loro.
    const opzioni = await preparaOpzioni(params.id, payload)
    if (opzioni.errore) return Response.json({ error: opzioni.errore }, { status: 409 })

    payload.updated_at = new Date().toISOString()
    const { data, error } = await supabaseAdmin.from('eventi').update(payload).eq('id', params.id).select().single()
    if (error) return Response.json({ error: error.message }, { status: 500 })
    if ('packages' in payload) {
      await opzioni.dopo()
      // I posti per opzione si ricontano subito: le pagine pubbliche li leggono.
      await recomputeEventSeats(params.id)
    }
    // Più posti, prenotazioni riaperte, lista automatica appena accesa: se c'è
    // posto, chi aspetta lo riceve adesso e non al prossimo giro.
    await muoviListaAttesa(params.id)
    return Response.json(data)
  } catch (e) { return Response.json({ error: e.message }, { status: 500 }) }
}

export async function DELETE(request, props) {
  const params = await props.params;
  try {
    const { response } = await requireRecordAccess(request, 'eventi', params.id)
    if (response) return response
    const { error } = await supabaseAdmin.from('eventi').delete().eq('id', params.id)
    if (error) return Response.json({ error: error.message }, { status: 500 })
    return Response.json({ ok: true })
  } catch (e) { return Response.json({ error: e.message }, { status: 500 }) }
}
