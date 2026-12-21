import { supabaseAdmin } from '@/lib/supabase-server'
import { requireRecordAccess, entitaDellaAzienda } from '@/lib/server-auth'
import { slugEvento, slugLibero } from '@/lib/evento-indirizzo'
import { preparaOpzioni } from '@/lib/opzioni-salvataggio'
import { righeComeFunziona, posizioneComeFunziona, ordineComeFunziona } from '@/lib/come-funziona'

// «Duplica»: un evento nuovo che parte da uno che c'è già (Garage 22, 21/12/2026:
// le serate sono quasi tutte uguali e cambiano artista, data e locandina).
//
// Dal browser arrivano SOLO titolo e data: tutto il resto si rilegge
// dall'evento originale, che dev'essere dell'azienda di chi chiede. Così una
// copia non può portarsi dietro un prezzo o un'entità scelti dal client.
//
// Cosa NON si copia, di proposito:
//  - la locandina: ogni serata ha la sua, e una bozza con la locandina della
//    serata prima rischia di andare online con l'artista sbagliato;
//  - prenotazioni, posti presi e conteggi per opzione: l'evento nuovo è vuoto;
//  - l'indirizzo pubblico (nasce dal titolo) e gli indirizzi vecchi;
//  - «prenotazioni chiuse»: una serata nuova nasce aperta.
// E nasce in bozza: va online solo quando il titolare lo pubblica.

// Le colonne che passano all'evento nuovo, elencate: una colonna aggiunta domani
// non si copia da sola finché qualcuno non decide che deve.
const COPIATE = [
  'entity_tipo', 'entity_id', 'description', 'location',
  'price', 'seats_total', 'posti_riservati', 'packages', 'acconto_percentuale',
  'prezzo_modo', 'prezzo_testo', 'mostra_prezzo', 'mostra_prezzo_pagina', 'comprende', 'come_funziona', 'come_funziona_posizione', 'come_funziona_ordine',
  'cta_label', 'cta_condizioni', 'telefono_obbligatorio', 'formato_cover',
  'annullabile', 'annullabile_ore', 'lista_attesa', 'lista_automatica', 'prenotazioni_chiuse_testo',
  'mostra_posti', 'mostra_posti_soglia', 'notify_owner_on_booking', 'send_guest_confirmation',
]

export async function POST(request, props) {
  const params = await props.params
  try {
    const { profile, response } = await requireRecordAccess(request, 'eventi', params.id)
    if (response) return response
    // Duplicare è creare un evento: stesse persone che possono crearne uno.
    if (!['super_admin', 'admin_azienda'].includes(profile.role))
      return Response.json({ error: 'Permessi insufficienti' }, { status: 403 })

    const body = await request.json().catch(() => ({}))
    const title = typeof body.title === 'string' ? body.title.replace(/\s+/g, ' ').trim().slice(0, 200) : ''
    if (!title) return Response.json({ error: 'Il titolo è obbligatorio' }, { status: 400 })
    const inizio = typeof body.date_start === 'string' ? new Date(body.date_start) : null
    if (!inizio || Number.isNaN(inizio.getTime())) return Response.json({ error: 'La data non è valida' }, { status: 400 })

    const { data: orig, error: errOrig } = await supabaseAdmin.from('eventi')
      .select(['azienda_id', 'date_start', 'date_end', ...COPIATE].join(', ')).eq('id', params.id).single()
    if (errOrig || !orig) return Response.json({ error: 'Non trovato' }, { status: 404 })

    const nuovo = Object.fromEntries(COPIATE.map(k => [k, orig[k]]))
    nuovo.come_funziona = righeComeFunziona(orig.come_funziona)
    nuovo.come_funziona_posizione = posizioneComeFunziona(orig.come_funziona_posizione)
    nuovo.come_funziona_ordine = ordineComeFunziona(orig.come_funziona_ordine)
    // Difesa in profondità: l'entità dell'originale dev'essere ancora sua.
    // Un record vecchio scritto prima dei controlli non deve propagarsi.
    if (!(await entitaDellaAzienda(profile, nuovo.entity_tipo, nuovo.entity_id))) {
      nuovo.entity_tipo = null
      nuovo.entity_id = null
    }

    // La fine si sposta insieme all'inizio: la serata dura quanto l'originale.
    let fine = null
    if (orig.date_end && orig.date_start) {
      const durata = new Date(orig.date_end).getTime() - new Date(orig.date_start).getTime()
      if (durata > 0) fine = new Date(inizio.getTime() + durata).toISOString()
    }

    // Le opzioni ripassano dalla stessa pulizia del salvataggio, e i posti
    // dell'evento si ricalcolano da loro.
    await preparaOpzioni(null, nuovo)

    const { data, error } = await supabaseAdmin.from('eventi').insert({
      ...nuovo,
      azienda_id: orig.azienda_id,
      title,
      slug: await slugLibero(slugEvento(title)),
      date_start: inizio.toISOString(),
      date_end: fine,
      active: true,
      published: false,
      prenotazioni_chiuse: false,
    }).select('id').single()
    if (error) return Response.json({ error: error.message }, { status: 500 })
    return Response.json({ id: data.id }, { status: 201 })
  } catch (e) { return Response.json({ error: e.message }, { status: 500 }) }
}
