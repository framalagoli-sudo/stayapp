'use client'
import { useEffect, useRef, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { useAzienda } from '../../../context/AziendaContext'
import { apiFetch, uploadMedia } from '../../../lib/api'
import { FORMATI, FORMATO_PREDEFINITO, rapportoDi, fotoTroppoPesante } from '@/lib/formati-foto'
import { FocalPointPicker } from '@/components/admin/FocalPointPicker'
import { SelettoreFormato } from '@/components/admin/SelettoreFormato'
import { perCampoDataOra, daCampoDataOra } from '@/lib/fuso'
import { modoPosti, sogliaPosti, SOGLIA_PREDEFINITA } from '@/lib/mostra-posti'
import { RIGHE_MASSIME, LUNGHEZZA_RIGA, NOMI_VOCI, posizioneComeFunziona, ordineComeFunziona } from '@/lib/come-funziona'
import { Trash2, Plus, X, Upload, Share2, Copy, ChevronUp, ChevronDown } from 'lucide-react'
import PostSocialModal from '../../../components/admin/PostSocialModal'
import DuplicaEvento from './DuplicaEvento'

const INCLUDES_OPTIONS = [
  { key: 'cena',       label: 'Cena' },
  { key: 'pranzo',     label: 'Pranzo' },
  { key: 'colazione',  label: 'Colazione' },
  { key: 'drink',      label: 'Drink di benvenuto' },
  { key: 'notte',      label: 'Pernottamento' },
  { key: 'trasporto',  label: 'Trasporto' },
  { key: 'ingresso',   label: 'Ingresso incluso' },
]

// Un'opzione dell'evento (migration 148): posti vuoto = senza limite,
// acconto = quanto si paga prenotando, per questa opzione.
const BLANK_PKG = { id: '', name: '', description: '', price: '', includes: [], posti: '', posti_riservati: '', acconto_percentuale: '' }
const numero = v => (v === '' || v == null ? null : Number(v))


export default function EventoEditPage() {
  const { id } = useParams()   // 'new' = creation
  const router = useRouter()
  const { azienda, strutture, ristoranti, attivita, loading: aziLoading } = useAzienda()
  const isNew = id === 'new'
  // L'ora dell'evento è quella del posto dove si svolge, non del computer di
  // chi la scrive: un titolare che modifica da un altro fuso non deve spostare
  // la serata. Finché l'azienda non è caricata non si legge niente, altrimenti
  // il campo si riempirebbe con il fuso sbagliato e resterebbe così.
  const fuso = azienda?.fuso_orario

  const [form, setForm] = useState({
    title: '', slug: '', description: '', date_start: '', date_end: '', location: '',
    price: '', seats_total: '', posti_riservati: '', active: true, published: false,
    entity_tipo: '', entity_id: '', azienda_id: '', packages: [],
    // ⚠️ Il default della colonna (migration 112) NON basta: qui il valore
    // parte sempre esplicito, quindi un evento creato dal pannello nascerebbe
    // spento comunque. Le due righe si muovono insieme.
    notify_owner_on_booking: true, send_guest_confirmation: true,
    cta_label: '', cta_condizioni: '', comprende: '', come_funziona: [], come_funziona_posizione: 'inizio', come_funziona_ordine: ordineComeFunziona([]),
    mostra_prezzo: true, mostra_prezzo_pagina: true, prezzo_testo: '', prezzo_modo: '', acconto_percentuale: 0,
    prenotazioni_chiuse: false, prenotazioni_chiuse_testo: '', telefono_obbligatorio: false,
    // Un evento nuovo nasce con l'annullamento fino a 24 ore prima e con la
    // lista d'attesa che si muove da sola (decisione di Francesco, 26/10). Sugli
    // eventi che c'erano la lista automatica resta spenta: la colonna nasce false.
    annullabile: true, annullabile_ore: 24, lista_automatica: true,
    mostra_posti: 'sempre', mostra_posti_soglia: SOGLIA_PREDEFINITA,
  })
  const [cover, setCover] = useState(null)       // URL attuale
  const [formato, setFormato] = useState(FORMATO_PREDEFINITO)
  const [focal, setFocal] = useState(null)
  const [uploading, setUploading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState(null)
  const [showPostModal, setShowPostModal] = useState(false)
  const [duplica, setDuplica] = useState(false)
  // Un evento che c'è già si mostra solo quando i suoi dati sono arrivati.
  // Prima il modulo compariva vuoto e la lettura, arrivando, sovrascriveva
  // quello che si era scritto nel frattempo.
  const [caricato, setCaricato] = useState(isNew)

  useEffect(() => {
    if (aziLoading) return
    if (!isNew) {
      apiFetch(`/api/eventi/${id}`).then(ev => {
        setCover(ev.cover_url || null)
        setFormato(ev.formato_cover || FORMATO_PREDEFINITO)
        setFocal(ev.cover_focal || null)
        setForm({
          title:       ev.title || '',
          slug:        ev.slug || '',
          description: ev.description || '',
          // Nell'ora dell'azienda: è quella in cui il salvataggio li rilegge.
          date_start:  perCampoDataOra(ev.date_start, fuso),
          date_end:    perCampoDataOra(ev.date_end, fuso),
          location:    ev.location || '',
          price:       ev.price ?? '',
          seats_total: ev.seats_total ?? '',
          posti_riservati: ev.posti_riservati ?? '',
          active:      ev.active ?? true,
          published:   ev.published ?? false,
          entity_tipo: ev.entity_tipo || '',
          entity_id:   ev.entity_id   || '',
          azienda_id:  ev.azienda_id  || '',
          cta_label:       ev.cta_label || '',
          cta_condizioni:  ev.cta_condizioni || '',
          comprende:       ev.comprende || '',
          come_funziona:   Array.isArray(ev.come_funziona) ? ev.come_funziona : [],
          come_funziona_posizione: posizioneComeFunziona(ev.come_funziona_posizione),
          come_funziona_ordine:    ordineComeFunziona(ev.come_funziona_ordine),
          acconto_percentuale:  ev.acconto_percentuale ?? 0,
          mostra_prezzo:        ev.mostra_prezzo ?? true,
          mostra_prezzo_pagina: ev.mostra_prezzo_pagina ?? true,
          prezzo_testo:    ev.prezzo_testo || '',
          prezzo_modo:     ev.prezzo_modo || '',
          prenotazioni_chiuse: ev.prenotazioni_chiuse ?? false,
          telefono_obbligatorio: ev.telefono_obbligatorio ?? false,
          prenotazioni_chiuse_testo: ev.prenotazioni_chiuse_testo || '',
          annullabile:      ev.annullabile ?? true,
          annullabile_ore:  ev.annullabile_ore ?? 24,
          lista_automatica: ev.lista_automatica ?? false,
          mostra_posti:        modoPosti(ev.mostra_posti),
          mostra_posti_soglia: ev.mostra_posti_soglia ?? SOGLIA_PREDEFINITA,
          notify_owner_on_booking: ev.notify_owner_on_booking ?? true,
          send_guest_confirmation: ev.send_guest_confirmation ?? true,
          packages:    (ev.packages || []).map(p => ({
            ...p, price: p.price ?? '', includes: p.includes || [],
            posti: p.posti ?? '', posti_riservati: p.posti_riservati || '', acconto_percentuale: p.acconto_percentuale ?? '',
          })),
        })
        setCaricato(true)
      }).catch(() => setError('Evento non trovato'))
    }
  }, [id, aziLoading, fuso])

  function set(key, val) { setForm(f => ({ ...f, [key]: val })) }

  // Un'opzione nuova parte con la quota dell'evento: è quella che il titolare
  // aveva già deciso, e la cambia riga per riga.
  function addPackage() {
    setForm(f => ({ ...f, packages: [...f.packages, { ...BLANK_PKG, id: crypto.randomUUID(), acconto_percentuale: f.acconto_percentuale ?? '' }] }))
  }

  // Il passaggio da prezzo unico a opzioni: il prezzo e i posti di adesso
  // diventano la PRIMA opzione (non si perde niente), più una seconda da
  // scrivere. Le prenotazioni già fatte vanno nella prima (lo fa il server).
  function iniziaOpzioni() {
    // «Cosa comprende» generale, se c'era, passa nella prima opzione: con le
    // opzioni si scrive dentro ognuna, e non deve andare perso.
    setForm(f => ({
      ...f,
      comprende: '',
      packages: [
        { ...BLANK_PKG, id: crypto.randomUUID(), price: f.price, posti: f.seats_total, posti_riservati: f.posti_riservati, acconto_percentuale: f.acconto_percentuale ?? '', description: (f.comprende || '').trim() },
        { ...BLANK_PKG, id: crypto.randomUUID(), acconto_percentuale: f.acconto_percentuale ?? '' },
      ],
    }))
  }

  function updatePkg(pkgId, patch) {
    setForm(f => ({ ...f, packages: f.packages.map(p => p.id === pkgId ? { ...p, ...patch } : p) }))
  }

  // Togliendo l'ultima opzione si torna al prezzo unico, coi numeri di quella.
  function removePkg(pkgId) {
    setForm(f => {
      const resta = f.packages.filter(p => p.id !== pkgId)
      if (resta.length) return { ...f, packages: resta }
      const u = f.packages.find(p => p.id === pkgId) || {}
      return { ...f, packages: [], price: u.price ?? f.price, seats_total: u.posti ?? '', posti_riservati: u.posti_riservati ?? '', acconto_percentuale: u.acconto_percentuale === '' ? f.acconto_percentuale : Number(u.acconto_percentuale) || 0 }
    })
  }

  function toggleInclude(pkgId, key) {
    const pkg = form.packages.find(p => p.id === pkgId)
    const includes = pkg.includes.includes(key)
      ? pkg.includes.filter(k => k !== key)
      : [...pkg.includes, key]
    updatePkg(pkgId, { includes })
  }

  // «Come funziona» (migration 150): le righe del locale, nel riquadro sotto il
  // titolo. Prezzo, cosa comprende, quota e annullamento li scrive la pagina
  // dalle impostazioni: qui si dice solo il resto, e lo si dice prima, perché
  // scritti anche a mano finirebbero per contraddirle.
  function renderComeFunziona() {
    const righe = form.come_funziona
    const cambia = (i, v) => set('come_funziona', righe.map((r, k) => k === i ? v : r))
    return (
      <div style={fieldWrap} data-campo-come-funziona>
        <label style={lbl}>Come funziona</label>
        <p style={{ margin: '0 0 10px', fontSize: 12, color: '#767676', lineHeight: 1.55 }}>
          Sul sito compare in un riquadro, sotto il titolo o dopo la descrizione (lo scegli qui sotto). Prezzo, cosa comprende, come si paga e fino a quando
          si annulla li scriviamo noi, da quello che imposti più sotto: qui aggiungi il resto, una riga per punto
          (es. «Il live show è offerto da noi», «Spettacolo per adulti»).
        </p>
        {righe.map((r, i) => (
          <div key={i} style={{ display: 'flex', gap: 6, alignItems: 'center', marginBottom: 6 }}>
            <input value={r} onChange={e => cambia(i, e.target.value)} maxLength={LUNGHEZZA_RIGA}
              aria-label={`Riga ${i + 1} di «Come funziona»`} placeholder="Una riga breve" style={{ ...inp, flex: 1 }} />
            <button type="button" onClick={() => set('come_funziona', righe.filter((_, k) => k !== i))}
              title="Togli questa riga" aria-label="Togli questa riga"
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#8a8a8a', padding: 6, flexShrink: 0 }}>
              <X size={16} strokeWidth={1.5} />
            </button>
          </div>
        ))}
        {righe.length < RIGHE_MASSIME ? (
          <button type="button" onClick={() => set('come_funziona', [...righe, ''])}
            style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 600, color: '#1a1a2e', background: '#f0f4ff', border: 'none', borderRadius: 8, padding: '8px 14px', cursor: 'pointer' }}>
            <Plus size={14} strokeWidth={2.5} /> Aggiungi una riga
          </button>
        ) : (
          <p style={{ margin: 0, fontSize: 12, color: '#767676' }}>Al massimo {RIGHE_MASSIME} righe: brevi si leggono meglio.</p>
        )}

        {/* Dove sta e in che ordine (migration 151): Garage 22 lo voleva in fondo
            e con le voci in un altro ordine. Predefinito = com'era. */}
        <div style={{ marginTop: 18 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: '#444', marginBottom: 6 }}>Dove compare</div>
          <div role="group" aria-label="Dove compare il riquadro «Come funziona»" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {[['inizio', 'Sotto il titolo'], ['fine', 'Dopo la descrizione']].map(([v, nome]) => {
              const attivo = form.come_funziona_posizione === v
              return (
                <button key={v} type="button" aria-pressed={attivo} onClick={() => set('come_funziona_posizione', v)}
                  style={{ padding: '8px 14px', borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: 'pointer', border: `1.5px solid ${attivo ? '#1a1a2e' : '#ddd'}`, background: attivo ? '#1a1a2e' : '#fff', color: attivo ? '#fff' : '#444' }}>
                  {nome}
                </button>
              )
            })}
          </div>
        </div>

        <div style={{ marginTop: 18 }} data-ordine-come-funziona>
          <div style={{ fontSize: 13, fontWeight: 600, color: '#444', marginBottom: 4 }}>Ordine delle voci</div>
          <p style={{ margin: '0 0 8px', fontSize: 12, color: '#767676', lineHeight: 1.5 }}>
            Una voce senza niente da dire (per esempio «Come si paga» su un evento gratuito) non compare.
          </p>
          <ol style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: 6, maxWidth: 360 }}>
            {form.come_funziona_ordine.map((v, i, tutte) => {
              const sposta = d => {
                const nuovo = [...tutte]; [nuovo[i], nuovo[i + d]] = [nuovo[i + d], nuovo[i]]
                set('come_funziona_ordine', nuovo)
              }
              return (
                <li key={v} data-voce={v} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 8px 6px 12px', border: '1px solid #e6e6ee', borderRadius: 8, background: '#fff' }}>
                  <span style={{ fontSize: 12, color: '#999', width: 16 }}>{i + 1}</span>
                  <span style={{ flex: 1, fontSize: 14, color: '#1a1a2e' }}>{NOMI_VOCI[v]}</span>
                  <button type="button" onClick={() => sposta(-1)} disabled={i === 0} aria-label={`Sposta su: ${NOMI_VOCI[v]}`} title="Sposta su"
                    style={{ background: 'none', border: 'none', padding: 4, cursor: i === 0 ? 'default' : 'pointer', opacity: i === 0 ? 0.25 : 1, color: '#444' }}>
                    <ChevronUp size={16} strokeWidth={1.5} />
                  </button>
                  <button type="button" onClick={() => sposta(1)} disabled={i === tutte.length - 1} aria-label={`Sposta giù: ${NOMI_VOCI[v]}`} title="Sposta giù"
                    style={{ background: 'none', border: 'none', padding: 4, cursor: i === tutte.length - 1 ? 'default' : 'pointer', opacity: i === tutte.length - 1 ? 0.25 : 1, color: '#444' }}>
                    <ChevronDown size={16} strokeWidth={1.5} />
                  </button>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    )
  }

  // Se sul sito e nell'app del QR si legge quanti posti restano (migration 149).
  // «60 posti disponibili» su una serata appena aperta dice «non è venuto
  // nessuno»: il locale sceglie sempre, mai, o da una percentuale di occupati.
  // Ha senso solo con posti limitati; «esaurito» si vede comunque.
  function renderMostraPosti() {
    const limitati = form.packages.length > 0
      ? form.packages.some(p => Number(p.posti) > 0)
      : Number(form.seats_total) > 0
    if (!limitati) return null
    const scelte = [
      { k: 'sempre', t: 'Sempre' },
      { k: 'soglia', t: 'Quando stanno finendo' },
      { k: 'mai',    t: 'Mai' },
    ]
    const modo = modoPosti(form.mostra_posti)
    return (
      <div style={fieldWrap} data-mostra-posti>
        <label style={lbl}>Mostra quanti posti restano</label>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 8 }}>
          {scelte.map(o => {
            const scelto = modo === o.k
            return (
              <button key={o.k} type="button" aria-pressed={scelto} onClick={() => set('mostra_posti', o.k)}
                style={{ padding: '7px 14px', borderRadius: 20, fontSize: 13, fontWeight: 600, cursor: 'pointer',
                  border: `1.5px solid ${scelto ? '#1a1a2e' : '#ddd'}`, background: scelto ? '#1a1a2e' : '#fff', color: scelto ? '#fff' : '#444' }}>
                {o.t}
              </button>
            )
          })}
        </div>
        {modo === 'soglia' && (
          <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 8, fontSize: 13, color: '#444', marginBottom: 6 }}>
            <span>Il numero compare quando è occupato il</span>
            <input type="number" min="1" max="99" step="1" value={form.mostra_posti_soglia}
              onChange={e => set('mostra_posti_soglia', e.target.value)}
              onBlur={() => set('mostra_posti_soglia', sogliaPosti(form.mostra_posti_soglia))}
              aria-label="Percentuale di posti occupati" style={{ ...inp, width: 80 }} />
            <span>% dei posti</span>
          </div>
        )}
        <p style={{ margin: 0, fontSize: 12, color: '#999', lineHeight: 1.5 }}>
          {modo === 'sempre' && <>Sul sito e nell’app del QR si legge «48 posti disponibili» fin dall’inizio.</>}
          {modo === 'soglia' && <>Finché la sala è vuota non si scrive niente; poi «Restano 6 posti». Contano come occupati anche i posti tenuti per il telefono.</>}
          {modo === 'mai' && <>Il numero non si vede mai.</>}
          {' '}«Esaurito» si vede sempre.{form.packages.length > 0 && <> Vale per ogni opzione, sui suoi posti.</>}
        </p>
      </div>
    )
  }

  // «Opzioni e prezzi»: ogni opzione ha nome, prezzo, posti, posti per il
  // telefono e quota da pagare prenotando. Il totale dell'evento si calcola.
  function renderOpzioni() {
    const limitate = form.packages.every(p => Number(p.posti) > 0)
    const totale = form.packages.reduce((s, p) => s + (Number(p.posti) || 0), 0)
    const telefono = form.packages.reduce((s, p) => s + (Number(p.posti) > 0 ? Number(p.posti_riservati) || 0 : 0), 0)
    const campo = { ...inp, padding: '8px 10px' }
    const piccola = { display: 'block', fontSize: 11.5, fontWeight: 600, color: '#666', marginBottom: 4 }
    return (
      <div style={{ marginBottom: 16 }}>
        <label style={{ ...lbl, marginBottom: 4 }}>Opzioni e prezzi</label>
        <p style={{ margin: '0 0 12px', fontSize: 12, color: '#8a8a8a', lineHeight: 1.5 }}>
          Ogni opzione ha i suoi posti: chi prenota ne sceglie quante vuole di ognuna. Posti vuoto = senza limite.
        </p>
        {form.packages.map(pkg => {
          const posti = Number(pkg.posti) || 0
          const online = Math.max(0, posti - (Number(pkg.posti_riservati) || 0))
          const perc = pkg.acconto_percentuale === '' ? null : Number(pkg.acconto_percentuale)
          return (
            <div key={pkg.id} style={{ background: '#f9f9fb', border: '1px solid #eee', borderRadius: 12, padding: 14, marginBottom: 10 }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) auto', gap: 10, alignItems: 'start', marginBottom: 10 }}>
                <input value={pkg.name} onChange={e => updatePkg(pkg.id, { name: e.target.value })} maxLength={80}
                  placeholder="Nome dell’opzione * (es. Cena & spettacolo)" style={{ ...campo, fontWeight: 600 }} />
                <button type="button" onClick={() => removePkg(pkg.id)} title="Togli questa opzione" aria-label="Togli questa opzione"
                  style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#8a8a8a', padding: 6 }}>
                  <Trash2 size={16} strokeWidth={1.5} />
                </button>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: 10, marginBottom: 8 }}>
                <div>
                  <label style={piccola}>Prezzo (€)</label>
                  <input type="number" min="0" step="0.5" value={pkg.price} onChange={e => updatePkg(pkg.id, { price: e.target.value })} placeholder="0" style={campo} />
                </div>
                <div>
                  <label style={piccola}>Posti</label>
                  <input type="number" min="1" value={pkg.posti} onChange={e => updatePkg(pkg.id, { posti: e.target.value })} placeholder="Senza limite" style={campo} />
                </div>
                {posti > 0 && (
                  <div>
                    <label style={piccola}>Di cui per il telefono</label>
                    <input type="number" min="0" max={posti} value={pkg.posti_riservati} onChange={e => updatePkg(pkg.id, { posti_riservati: e.target.value })} placeholder="0" style={campo} />
                  </div>
                )}
                <div>
                  <label style={piccola}>Si paga prenotando (%)</label>
                  <input type="number" min="0" max="100" step="5" value={pkg.acconto_percentuale}
                    onChange={e => updatePkg(pkg.id, { acconto_percentuale: e.target.value === '' ? '' : String(Math.min(100, Math.max(0, parseInt(e.target.value) || 0))) })}
                    placeholder="0" style={campo} />
                </div>
              </div>
              <div style={{ fontSize: 12, color: '#777', lineHeight: 1.5, marginBottom: 8 }}>
                {posti > 0 ? <>Il sito ne vende <strong>{online}</strong>{Number(pkg.posti_riservati) > 0 && <>, {Number(pkg.posti_riservati)} restano a te per il telefono</>}. </> : <>Posti senza limite. </>}
                {perc > 0 && Number(pkg.price) > 0
                  ? <>Chi prenota paga subito <strong>{(Math.round(Number(pkg.price) * perc) / 100).toFixed(2)} €</strong> a posto{perc < 100 && <>, il resto sul posto</>}.</>
                  : <>Si paga sul posto.</>}
              </div>
              <input value={pkg.description} onChange={e => updatePkg(pkg.id, { description: e.target.value })} maxLength={300}
                placeholder="Cosa comprende (es. cena con antipasto, primo e dolce + spettacolo). Come si paga lo scriviamo noi." style={{ ...campo, marginBottom: 8 }} />
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {INCLUDES_OPTIONS.map(({ key, label }) => {
                  const active = pkg.includes.includes(key)
                  return (
                    <button key={key} type="button" onClick={() => toggleInclude(pkg.id, key)}
                      style={{ fontSize: 12, fontWeight: 600, padding: '4px 10px', borderRadius: 16, border: `1px solid ${active ? '#1a1a2e' : '#ddd'}`, background: active ? '#1a1a2e' : '#fff', color: active ? '#fff' : '#555', cursor: 'pointer' }}>
                      {active ? '✓ ' : '+ '}{label}
                    </button>
                  )
                })}
              </div>
            </div>
          )
        })}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap', marginTop: 4 }}>
          <button type="button" onClick={addPackage}
            style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 600, color: '#1a1a2e', background: '#f0f4ff', border: 'none', borderRadius: 8, padding: '8px 14px', cursor: 'pointer' }}>
            <Plus size={14} strokeWidth={2.5} /> Aggiungi opzione
          </button>
          <span style={{ fontSize: 13, color: '#444' }}>
            {limitate
              ? <>Totale: <strong>{totale} posti</strong>{telefono > 0 && <> · di cui {telefono} per il telefono</>}</>
              : <>Totale: <strong>senza limite</strong> (almeno un’opzione non ha un numero di posti)</>}
          </span>
        </div>
        {Number(form.acconto_percentuale) > 0 || form.packages.some(p => Number(p.acconto_percentuale) > 0) ? (
          <p style={{ margin: '10px 0 0', fontSize: 12, color: '#b7791f', lineHeight: 1.5 }}>
            Per incassare online serve un conto collegato in <strong>Pagamenti</strong>: senza, la prenotazione si registra lo stesso e si paga sul posto.
          </p>
        ) : null}
      </div>
    )
  }

  async function handleCoverUpload(file) {
    if (!file) return
    // ⚠️ Diceva 5 MB, cioè più di quanto la piattaforma accetti: una locandina
    // da 4,5 MB partiva e tornava un 413 opaco. Il tetto vero è 4 MB, misurato.
    const pesante = fotoTroppoPesante(file)
    if (pesante) { alert(pesante); return }
    if (isNew) { alert('Salva prima l\'evento, poi carica la copertina.'); return }
    setUploading(true)
    try {
      const { url } = await uploadMedia(`/api/upload/event-cover?evento_id=${id}`, file)
      setCover(url)
    } catch (e) { alert(e.message) }
    finally { setUploading(false) }
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError(null)
    // Un'opzione senza nome non si può scegliere: il server la scarterebbe in
    // silenzio, e sparirebbe insieme ai suoi posti. Meglio dirlo adesso.
    if (form.packages.some(p => !String(p.name || '').trim())) {
      setError('Dai un nome a ogni opzione (es. «Cena & spettacolo»), oppure toglila.')
      return
    }
    setSaving(true)
    try {
      const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
      const safeEntityId = UUID_RE.test(form.entity_id) ? form.entity_id : null
      const resolvedAziendaId = azienda?.id || (UUID_RE.test(form.azienda_id) ? form.azienda_id : undefined)
      const payload = {
        ...form,
        azienda_id:  resolvedAziendaId,
        price:       form.price       === '' ? 0    : parseFloat(form.price),
        seats_total: form.seats_total === '' ? null : parseInt(form.seats_total),
        posti_riservati: form.posti_riservati === '' ? 0 : Math.max(0, parseInt(form.posti_riservati) || 0),
        // Vuoto = 24, come scritto accanto al campo.
        annullabile_ore: form.annullabile_ore === '' ? 24 : Math.min(720, Math.max(0, parseInt(form.annullabile_ore) || 0)),
        mostra_posti:        modoPosti(form.mostra_posti),
        mostra_posti_soglia: sogliaPosti(form.mostra_posti_soglia),
        date_start:  daCampoDataOra(form.date_start, fuso)?.toISOString() || null,
        date_end:    daCampoDataOra(form.date_end, fuso)?.toISOString()   || null,
        entity_tipo: safeEntityId ? (form.entity_tipo || null) : null,
        entity_id:   safeEntityId,
        packages: form.packages.map(p => ({
          ...p,
          price: p.price === '' ? 0 : parseFloat(p.price),
          posti: numero(p.posti),
          posti_riservati: numero(p.posti_riservati) || 0,
          acconto_percentuale: numero(p.acconto_percentuale),
        })),
        // Formato e punto focale vivono nel loro stato, non in `form`: senza
        // queste due righe si scelgono, sembrano salvati e non arrivano mai.
        formato_cover: formato,
        cover_focal: focal,
      }

      if (isNew) {
        const created = await apiFetch('/api/eventi', { method: 'POST', body: JSON.stringify(payload) })
        router.push(`/admin/eventi/${created.id}`, { replace: true })
      } else {
        await apiFetch(`/api/eventi/${id}`, { method: 'PATCH', body: JSON.stringify(payload) })
      }
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  async function handleDelete() {
    if (!confirm('Eliminare questo evento e tutte le prenotazioni?')) return
    await apiFetch(`/api/eventi/${id}`, { method: 'DELETE' })
    router.push('/admin/eventi')
  }

  const entityOptions = [
    ...strutture.map(s => ({ tipo: 'struttura', id: s.id, name: `Struttura: ${s.name}`, azienda_id: s.azienda_id })),
    ...ristoranti.map(r => ({ tipo: 'ristorante', id: r.id, name: `Ristorante: ${r.name}`, azienda_id: r.azienda_id })),
    ...attivita.map(a => ({ tipo: 'attivita', id: a.id, name: `Attività: ${a.name}`, azienda_id: a.azienda_id })),
  ]

  // Con una sola entità disponibile, un nuovo evento si associa in automatico a
  // quella (evita l'evento "aziendale" per sbaglio). Una volta sola: se poi
  // l'utente sceglie "nessuna associazione", non lo forziamo di nuovo.
  const autoAssociated = useRef(false)
  useEffect(() => {
    if (!isNew || autoAssociated.current) return
    if (entityOptions.length === 1 && !form.entity_id) {
      autoAssociated.current = true
      const o = entityOptions[0]
      setForm(f => ({ ...f, entity_id: o.id, entity_tipo: o.tipo, azienda_id: o.azienda_id }))
    }
  }, [isNew, entityOptions.length])

  if (!caricato) return (
    <p data-evento-in-caricamento style={{ padding: 32, color: error ? '#c00' : '#888', fontSize: 14 }}>{error || 'Caricamento…'}</p>
  )

  return (
    <>
    <div style={{ maxWidth: 700 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, marginBottom: 24 }}>
        <div style={{ flex: '1 1 240px' }}>
          <h2 style={{ margin: 0, fontSize: 22 }}>{isNew ? 'Nuovo evento' : 'Modifica evento'}</h2>
          <p style={{ margin: '4px 0 0', fontSize: 13, color: '#888' }}>
            {isNew ? 'Compila i dati e salva per ottenere l\'ID e caricare la copertina.' : 'Le modifiche vengono salvate al click su Salva.'}
          </p>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {!isNew && (
            <button type="button" onClick={() => setDuplica(true)} data-duplica-evento
              style={{ display: 'flex', alignItems: 'center', gap: 6, background: '#f0f4ff', color: '#1a1a2e', border: 'none', borderRadius: 8, padding: '8px 14px', fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>
              <Copy size={14} strokeWidth={1.5} /> Duplica
            </button>
          )}
          {!isNew && (
            <button type="button" onClick={() => setShowPostModal(true)}
              style={{ display: 'flex', alignItems: 'center', gap: 6, background: '#f5f0ff', color: '#6b21a8', border: 'none', borderRadius: 8, padding: '8px 14px', fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>
              <Share2 size={14} strokeWidth={1.5} /> Post social
            </button>
          )}
          <button onClick={() => router.push('/admin/eventi')}
            style={{ background: 'none', border: '1px solid #ddd', borderRadius: 8, padding: '8px 14px', fontSize: 13, cursor: 'pointer', color: '#555' }}>
            ← Lista
          </button>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        {/* Come si legge il prezzo */}
        <div style={cardStyle}>
          <h3 style={sectionTitle}>Il prezzo, come lo vede chi guarda</h3>

          <label style={{ display: 'flex', alignItems: 'flex-start', gap: 12, marginBottom: 12, cursor: 'pointer' }}>
            <input type="checkbox" checked={form.mostra_prezzo !== false}
              onChange={e => set('mostra_prezzo', e.target.checked)}
              style={{ accentColor: '#00b5b5', width: 17, height: 17, marginTop: 2 }} />
            <span style={{ fontSize: 14, color: '#333' }}>
              Nella copertina
              <span style={{ display: 'block', fontSize: 12, color: '#999' }}>La scheda dell’evento nell’elenco e sul sito</span>
            </span>
          </label>

          <label style={{ display: 'flex', alignItems: 'flex-start', gap: 12, marginBottom: 16, cursor: 'pointer' }}>
            <input type="checkbox" checked={form.mostra_prezzo_pagina !== false}
              onChange={e => set('mostra_prezzo_pagina', e.target.checked)}
              style={{ accentColor: '#00b5b5', width: 17, height: 17, marginTop: 2 }} />
            <span style={{ fontSize: 14, color: '#333' }}>
              Nella pagina dell’evento
              <span style={{ display: 'block', fontSize: 12, color: '#999' }}>Dove si prenota. Puoi tenerlo qui e toglierlo dalla copertina, o il contrario</span>
            </span>
          </label>

          {(form.mostra_prezzo !== false || form.mostra_prezzo_pagina !== false) && (
            <>
              {/* ⛔ Segnalato da Garage 22 (18/09/2026): la cena si paga sul
                  posto, il campo prezzo era vuoto, e la pagina scriveva
                  «Gratuito». Prima lo deducevamo — nessuna cifra = gratis — e
                  «nessuno l'ha detto» diventava un'informazione falsa. Adesso
                  lo si sceglie, e se non si sceglie non si scrive niente. */}
              <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#444', marginBottom: 8 }}>
                Cosa si legge dove sta il prezzo
              </label>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
                {[
                  { k: 'gratuito', l: 'Gratuito' },
                  { k: 'cifra',    l: 'Una cifra' },
                  { k: 'testo',    l: 'Lo scrivo io' },
                ].map(o => {
                  const scelto = form.prezzo_modo === o.k
                  return (
                    <button key={o.k} type="button" onClick={() => set('prezzo_modo', scelto ? '' : o.k)}
                      style={{
                        padding: '9px 16px', borderRadius: 8, fontSize: 13.5, fontWeight: 600, cursor: 'pointer',
                        background: scelto ? '#1a1a2e' : '#fff', color: scelto ? '#fff' : '#444',
                        border: `1px solid ${scelto ? '#1a1a2e' : '#ddd'}`,
                      }}>{o.l}</button>
                  )
                })}
              </div>

              {!form.prezzo_modo && (
                <div style={{ padding: '12px 14px', background: '#fff8e8', borderRadius: 8, fontSize: 12.5, color: '#8a6410', lineHeight: 1.55, marginBottom: 12 }}>
                  Finché non scegli, dove sta il prezzo <strong>non si legge niente</strong>.
                  È voluto: prima un evento senza cifra diceva «Gratuito» anche quando si pagava sul posto.
                </div>
              )}

              {form.prezzo_modo === 'cifra' && (
                <div style={{ fontSize: 12.5, color: '#666', marginBottom: 12 }}>
                  {form.packages.length > 0
                    ? (() => {
                        const prezzi = form.packages.map(p => Number(p.price) || 0)
                        const min = Math.min(...prezzi)
                        return <>Si legge il prezzo più basso delle opzioni: oggi <strong>{new Set(prezzi).size > 1 ? 'da ' : ''}€{min}</strong>.</>
                      })()
                    : Number(form.price) > 0
                    ? <>Si legge la cifra del campo <strong>Prezzo base</strong> qui sotto: oggi <strong>€{form.price}</strong>.</>
                    : <>Il <strong>Prezzo base</strong> qui sotto è a zero: si leggerebbe «Gratis». Scrivi la cifra, o scegli «Gratuito».</>}
                </div>
              )}

              {form.prezzo_modo === 'testo' && (
                <>
                  <input value={form.prezzo_testo} onChange={e => set('prezzo_testo', e.target.value)} maxLength={40}
                    placeholder="Cena alla carta"
                    style={{ display: 'block', width: '100%', maxWidth: 280, padding: '12px 14px', borderRadius: 8, border: '1px solid #ddd', fontSize: 14, marginBottom: 4 }} />
                  <div style={{ fontSize: 12, color: '#999' }}>
                    Per una cena alla carta, un preventivo su misura, un ingresso a offerta libera.
                  </div>
                  <div style={{ marginTop: 14, padding: '12px 14px', background: '#fff8e8', borderRadius: 8, fontSize: 12.5, color: '#8a6410', lineHeight: 1.55 }}>
                    Attenzione: questo è <strong>solo quello che si legge</strong>. Se qualcuno prenota,
                    il totale viene calcolato dal <strong>Prezzo base</strong> qui sotto — mettilo a 0 se
                    l’importo si fa di persona, altrimenti a chi prenota risulterà una cifra che non ha mai visto.
                  </div>
                </>
              )}
            </>
          )}

          {/* Sotto «€30 / persona» non si leggeva per cosa: che fossero cena e
              spettacolo lo diceva, se andava bene, il titolo (Garage 22, 13/11).
              Lo scrive il locale: dedurlo dalla descrizione è la trappola del
              «Gratuito». Si legge anche nel riepilogo, alla cassa e nella conferma. */}
          {/* Con le opzioni «cosa comprende» si scrive in ognuna: una riga
              generale finirebbe anche sotto l'opzione che non la comprende
              (la cena scritta sulla ricevuta di chi ha preso il drink). */}
          {form.packages.length > 0 ? (
            <div data-comprende-nelle-opzioni style={{ marginTop: 18, padding: '12px 14px', background: '#f6f7fb', borderRadius: 8, fontSize: 13, color: '#555', lineHeight: 1.55 }}>
              <strong>Cosa comprende il prezzo</strong>: con più proposte si scrive dentro ognuna, in «Opzioni e prezzi» qui sotto.
              Chi prenota legge quella dell’opzione che sceglie.
            </div>
          ) : (<>
          <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#444', margin: '18px 0 4px' }}>
            Cosa comprende il prezzo
          </label>
          <input value={form.comprende} onChange={e => set('comprende', e.target.value)} maxLength={160}
            placeholder="Cena (antipasto, primo, dolce) + spettacolo dal vivo"
            style={{ display: 'block', width: '100%', padding: '12px 14px', borderRadius: 8, border: '1px solid #ddd', fontSize: 14, marginBottom: 4 }} />
          <div style={{ fontSize: 12, color: '#999' }}>
            Una riga, sotto il prezzo. La legge anche chi paga, prima della cassa e nell’email di conferma.
            Se lo lasci vuoto non compare niente. {form.comprende.length}/160
          </div>
          </>)}
        </div>

        {/* Il pulsante di prenotazione e le sue condizioni */}
        <div style={cardStyle}>
          <h3 style={sectionTitle}>Il pulsante di prenotazione</h3>

          <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#444', marginBottom: 4 }}>
            Cosa c’è scritto sopra
          </label>
          <input value={form.cta_label} onChange={e => set('cta_label', e.target.value)} maxLength={60}
            placeholder="Prenota ora"
            style={{ display: 'block', width: '100%', padding: '12px 14px', borderRadius: 8, border: '1px solid #ddd', fontSize: 14, marginBottom: 4 }} />
          <div style={{ fontSize: 12, color: '#999', marginBottom: 18 }}>
            «Prenota il tavolo», «Iscriviti alla lezione», «Richiedi il preventivo».
            Se lo lasci vuoto resta «Prenota ora».
          </div>

          <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#444', marginBottom: 4 }}>
            Condizioni, sotto al pulsante
          </label>
          <textarea value={form.cta_condizioni} onChange={e => set('cta_condizioni', e.target.value)} maxLength={600} rows={3}
            placeholder="Caparra di 20€ alla prenotazione. Disdetta gratuita fino a 24 ore prima."
            style={{ display: 'block', width: '100%', padding: '12px 14px', borderRadius: 8, border: '1px solid #ddd', fontSize: 14, resize: 'vertical', fontFamily: 'inherit', marginBottom: 4 }} />
          <div style={{ fontSize: 12, color: '#999' }}>
            Quello che deve sapere prima di premere. Puoi usare &lt;b&gt; per il grassetto
            e &lt;br&gt; per andare a capo. {form.cta_condizioni.length}/600
          </div>

          <div style={{ marginTop: 16, padding: '12px 14px', background: '#f0f7f7', borderRadius: 8, fontSize: 12.5, color: '#40706e', lineHeight: 1.55 }}>
            Chi prenota lascia nome, email e telefono: sotto al pulsante gli viene chiesto il
            consenso al trattamento dei dati, e senza quello la prenotazione non parte. Il
            consenso viene registrato con data e testo — è quello che serve se un domani
            qualcuno chiede conto di come sono stati raccolti.
          </div>
        </div>

        {/* Cover */}
        {!isNew && (
          <div style={cardStyle}>
            <h3 style={sectionTitle}>Copertina</h3>
            <label style={{ cursor: 'pointer', display: 'block' }}>
              {cover
                ? <img src={cover} alt="cover" style={{ width: '100%', maxWidth: 420, aspectRatio: rapportoDi(formato), objectFit: 'cover', objectPosition: focal || 'center', borderRadius: 10, marginBottom: 10, display: 'block' }} />
                : <div style={{ height: 120, borderRadius: 10, border: '2px dashed #ddd', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, color: '#aaa', marginBottom: 10 }}>
                    <Upload size={18} strokeWidth={1.5} /> {uploading ? 'Caricamento…' : 'Clicca per caricare l\'immagine'}
                  </div>
              }
              <input type="file" accept="image/*" style={{ display: 'none' }}
                onChange={e => handleCoverUpload(e.target.files[0])} />
            </label>
            {cover && (
              <>
                <div style={{ marginTop: 14, marginBottom: 10 }}>
                  <SelettoreFormato
                    valore={formato} onChange={setFormato} formati={FORMATI}
                    aiuto="Come si vede la foto nella pagina dell’evento. Nell’elenco tutte le schede restano della stessa forma, così la pagina non si scompone."
                  />
                </div>

                <div style={{ marginBottom: 12 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: '#444', marginBottom: 2 }}>Punto da tenere sempre visibile</div>
                  <div style={{ fontSize: 12.5, color: '#888', marginBottom: 8, lineHeight: 1.5 }}>
                    Nell’elenco la foto viene ritagliata: clicca sul soggetto e resterà lui al centro.
                  </div>
                  <FocalPointPicker src={cover} value={focal} onChange={setFocal} />
                </div>

                <div style={{ marginBottom: 12 }}>
                  <div style={{ fontSize: 12.5, color: '#888', marginBottom: 6 }}>Come apparirà nell’elenco:</div>
                  <div style={{ width: 190, aspectRatio: '16 / 9', borderRadius: 10, overflow: 'hidden', border: '1px solid #eee' }}>
                    <img src={cover} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: focal || 'center', display: 'block' }} />
                  </div>
                </div>

                <button type="button" onClick={() => handleCoverUpload(null)}
                  style={{ fontSize: 12, color: '#e53e3e', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>
                  Rimuovi copertina
                </button>
              </>
            )}
          </div>
        )}

        {/* Dati principali */}
        <div style={cardStyle}>
          <h3 style={sectionTitle}>Informazioni</h3>

          <div style={fieldWrap}>
            <label style={lbl}>Titolo *</label>
            <input value={form.title} onChange={e => set('title', e.target.value)} required style={inp} placeholder="es. Cena di San Valentino" />
          </div>

          {renderComeFunziona()}

          <div style={fieldWrap}>
            <label style={lbl}>Descrizione</label>
            <textarea value={form.description} onChange={e => set('description', e.target.value)} rows={7} style={{ ...inp, resize: 'vertical', lineHeight: 1.6 }} placeholder={"Descrivi l'evento, cosa è incluso, il programma…\n\nVai a capo quando serve: sulla pagina si vede come lo scrivi qui."} />
            {/* ⚠️ Se non si dice, nessuno lo sa: la formattazione c'era già sulle
                condizioni del pulsante e nessuno l'ha mai usata nella
                descrizione, perché nessuno l'aveva scritto. */}
            <div style={{ fontSize: 12, color: '#999', marginTop: 4, lineHeight: 1.55 }}>
              Gli a-capo si vedono sulla pagina, così com’è scritto qui. Per il grassetto usa
              &lt;b&gt;parola&lt;/b&gt;, per il corsivo &lt;i&gt;parola&lt;/i&gt;.
            </div>
          </div>

          {/* L'indirizzo con cui l'evento si apre sul sito. Si vede solo quando
              l'evento esiste già: alla creazione nasce dal titolo. */}
          {!isNew && (
            <div style={fieldWrap}>
              <label style={lbl}>Indirizzo pubblico</label>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                <span style={{ fontSize: 13, color: '#888' }}>…/eventi/</span>
                <input value={form.slug} onChange={e => set('slug', e.target.value)}
                  placeholder="nome-dell-evento" style={{ ...inp, flex: 1, minWidth: 180 }} />
              </div>
              <div style={{ fontSize: 12, color: '#999', marginTop: 4, lineHeight: 1.55 }}>
                È quello che si legge nel link e che i motori di ricerca mostrano: meglio se contiene
                il nome dell’evento. Se lo cambi, <strong>il vecchio indirizzo continua a funzionare</strong>
                {' '}e porta qui — chi l’ha già condiviso non si accorge di niente.
              </div>
            </div>
          )}

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12 }}>
            <div style={fieldWrap}>
              <label style={lbl}>Data e ora inizio *</label>
              <input type="datetime-local" value={form.date_start} onChange={e => set('date_start', e.target.value)} required style={inp} />
            </div>
            <div style={fieldWrap}>
              <label style={lbl}>Data e ora fine</label>
              <input type="datetime-local" value={form.date_end} onChange={e => set('date_end', e.target.value)} style={inp} />
            </div>
          </div>

          <div style={fieldWrap}>
            <label style={lbl}>Location</label>
            <input value={form.location} onChange={e => set('location', e.target.value)} style={inp} placeholder="es. Sala principale, Terrazza, Giardino" />
          </div>

          {form.packages.length > 0 ? renderOpzioni() : (<>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12 }}>
            <div style={fieldWrap}>
              <label style={lbl}>Prezzo base (€)</label>
              <input type="number" min="0" step="0.5" value={form.price} onChange={e => set('price', e.target.value)} style={inp} placeholder="0 = gratuito" />
            </div>
            <div style={fieldWrap}>
              <label style={lbl}>Posti disponibili</label>
              <input type="number" min="1" value={form.seats_total} onChange={e => set('seats_total', e.target.value)} style={inp} placeholder="Vuoto = illimitati" />
              <p style={{ margin: '6px 0 0', fontSize: 12, color: '#999', lineHeight: 1.5 }}>Quanti ne tiene il posto in tutto.</p>
            </div>
            {/* La quota per il telefono. Nasce da un caso vero: un evento da 60
                posti sold out, e nel sistema ne risultavano 29 — il resto era
                stato venduto al telefono senza segnarlo. Chi è in servizio non
                apre il gestionale, quindi invece di pretenderlo gli si riserva
                una quota e il sito non può più sovravvendere. */}
            {form.seats_total !== '' && Number(form.seats_total) > 0 && (
              <div style={fieldWrap}>
                <label style={lbl}>Di cui tenuti per il telefono</label>
                <input type="number" min="0" max={form.seats_total} value={form.posti_riservati}
                  onChange={e => set('posti_riservati', e.target.value)} style={inp} placeholder="0" />
                <p style={{ margin: '6px 0 0', fontSize: 12, color: '#999', lineHeight: 1.5 }}>
                  Il sito ne vende <strong>{Math.max(0, (parseInt(form.seats_total) || 0) - (parseInt(form.posti_riservati) || 0))}</strong>{' '}
                  e poi dice «esaurito». Gli altri restano a te per telefono e sala — e se li segni qui dentro, puoi usarli comunque.
                </p>
              </div>
            )}
            {/* ⚠️ Un numero, non tre scelte: 0 = si paga all'ingresso,
                100 = tutto subito, 30 = acconto. Stessa regola delle risorse:
                il numero copre anche i casi che non abbiamo previsto. */}
            <div style={fieldWrap}>
              <label style={lbl}>Quanto si paga prenotando (%)</label>
              <input type="number" min="0" max="100" step="5" value={form.acconto_percentuale ?? 0}
                onChange={e => set('acconto_percentuale', Math.min(100, Math.max(0, parseInt(e.target.value) || 0)))}
                style={inp} placeholder="0 = si paga all'ingresso" />
            </div>
          </div>

          {Number(form.acconto_percentuale) > 0 && (
            <div style={{ fontSize: 12.5, color: '#b7791f', marginTop: -4, marginBottom: 12, lineHeight: 1.6 }}>
              {Number(form.price) > 0
                ? <>Chi prenota pagherà subito <strong>{(Math.round(Number(form.price) * Number(form.acconto_percentuale)) / 100).toFixed(2)} €</strong> a posto
                    {Number(form.acconto_percentuale) < 100 && <>, il resto all’ingresso</>}.{' '}</>
                : <>⚠️ Il prezzo è 0: non ci sarà nulla da pagare.{' '}</>}
              Richiede un conto collegato in <strong>Pagamenti</strong>: senza, la prenotazione
              si registra lo stesso e si paga sul posto.
            </div>
          )}

          {/* Più proposte nella stessa serata (Garage 22: cena ai tavoli,
              ingresso + drink al bancone). Il prezzo e i posti di adesso
              diventano la prima opzione. */}
          <button type="button" onClick={iniziaOpzioni}
            style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 600, color: '#1a1a2e', background: '#f0f4ff', border: 'none', borderRadius: 8, padding: '9px 14px', cursor: 'pointer', marginBottom: 6 }}>
            <Plus size={14} strokeWidth={2.5} /> Più proposte con prezzi diversi
          </button>
          <p style={{ margin: '0 0 16px', fontSize: 12, color: '#8a8a8a', lineHeight: 1.5 }}>
            Es. «Cena & spettacolo» e «Ingresso + drink», ognuna coi suoi posti e il suo prezzo. Chi prenota può prenderne più d’una insieme.
          </p>
          </>)}

          {renderMostraPosti()}

          {entityOptions.length > 0 && (
            <div style={fieldWrap}>
              <label style={lbl}>Associa a struttura / ristorante / attività</label>
              <select
                value={form.entity_id}
                onChange={e => {
                  const opt = entityOptions.find(o => o.id === e.target.value)
                  set('entity_id',    opt?.id         || '')
                  set('entity_tipo',  opt?.tipo        || '')
                  set('azienda_id',   opt?.azienda_id  || '')
                }}
                style={{ ...inp, cursor: 'pointer' }}
              >
                <option value="">— Nessuna associazione (evento aziendale) —</option>
                {entityOptions.map(o => <option key={o.id} value={o.id}>{o.name}</option>)}
              </select>
              <span style={{ fontSize: 11, color: '#aaa', marginTop: 4, display: 'block' }}>
                L'evento apparirà nel sito e nell'app dell'entità selezionata. Senza associazione è un evento aziendale: comparirà sui siti di tutte le tue entità.
              </span>
            </div>
          )}
        </div>

        {/* Stato */}
        <div style={cardStyle}>
          <h3 style={sectionTitle}>Stato</h3>
          <div style={{ display: 'flex', gap: 32 }}>
            <Toggle label="Attivo" hint="L'evento è visibile nell'admin" value={form.active} onChange={v => set('active', v)} />
            <Toggle label="Pubblicato" hint="Visibile sul sito e nell'app ospiti" value={form.published} onChange={v => set('published', v)} />
          </div>
        </div>

        {/* Chiudere le prenotazioni.
            ⚠️ Non e' «spegnere l'evento»: la pagina resta viva e continua a
            raccontarlo. Serve quando il locale e' pieno ma il sistema non lo
            sa — perche' le prenotazioni al telefono non sono state segnate
            tutte — e serve soprattutto quando c'e' una campagna a pagamento che
            manda su quella pagina: spegnerla vorrebbe dire pagare clic che
            finiscono nel vuoto. */}
        <div style={cardStyle}>
          <h3 style={sectionTitle}>Prenotazioni</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {/* Nome, email e consenso sono sempre obbligatori: senza, la
                prenotazione non esiste e i dati non si possono nemmeno
                raccogliere. Il telefono invece dipende dall'evento. */}
            <Toggle
              label="Chiedi il telefono per forza"
              hint="Nel modulo il telefono diventa obbligatorio. Utile quando devi poter richiamare (una cena, un posto limitato); inutile per un evento online."
              value={form.telefono_obbligatorio}
              onChange={v => set('telefono_obbligatorio', v)} />
            <Toggle
              label="Non accetto piu prenotazioni"
              hint="La pagina dell'evento resta online e visibile: sparisce solo il modulo, e al suo posto compare il messaggio qui sotto."
              value={form.prenotazioni_chiuse}
              onChange={v => set('prenotazioni_chiuse', v)} />
            {form.prenotazioni_chiuse && (
              <div>
                <label style={{ display: 'block', fontSize: 12.5, color: '#666', marginBottom: 6 }}>
                  Cosa legge chi arriva
                </label>
                <input
                  value={form.prenotazioni_chiuse_testo}
                  onChange={e => set('prenotazioni_chiuse_testo', e.target.value)}
                  placeholder="Siamo al completo! Scrivici comunque: teniamo una lista d'attesa."
                  style={{ width: '100%', padding: '10px 12px', border: '1px solid #ddd', borderRadius: 8, fontSize: 14, boxSizing: 'border-box' }} />
                <p style={{ margin: '6px 0 0', fontSize: 12, color: '#999', lineHeight: 1.6 }}>
                  Se lo lasci vuoto scriviamo noi una frase neutra. Ma «siamo al completo» e
                  «scrivici, teniamo una lista d'attesa» portano a due cose molto diverse.
                </p>
              </div>
            )}
            {/* Annullare da soli: come la cancellazione gratuita di Booking.
                Il rimborso a chi ha pagato lo fa il titolare da Stripe: lo
                diciamo qui, non lo scopre all'arrivo dell'avviso. */}
            <Toggle
              label="Chi ha prenotato può annullare da solo"
              hint="Nella conferma c'è il link «Annulla la prenotazione», valido fino al termine qui sotto. Oltre il termine il link non annulla più: chi vuole rinunciare ti contatta. Se aveva pagato online, il rimborso lo fai tu da Stripe — ti avvisiamo per email."
              value={form.annullabile}
              onChange={v => set('annullabile', v)} />
            {form.annullabile && (
              <div>
                <label style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', fontSize: 13.5, color: '#444' }}>
                  Fino a
                  <input type="number" min="0" max="720" value={form.annullabile_ore}
                    onChange={e => set('annullabile_ore', e.target.value)}
                    style={{ width: 80, padding: '8px 10px', border: '1px solid #ddd', borderRadius: 8, fontSize: 14, boxSizing: 'border-box' }} />
                  ore prima dell'inizio
                </label>
                <p style={{ margin: '6px 0 0', fontSize: 12, color: '#767676', lineHeight: 1.6 }}>
                  0 = fino all'inizio dell'evento. Se lo lasci vuoto valgono 24 ore.
                </p>
              </div>
            )}
            <Toggle
              label="Quando si libera un posto, offrilo al primo in lista"
              hint="Chi è in lista d'attesa riceve un'email e ha un'ora per prendere il posto (mezz'ora se l'evento è oggi); il posto resta tenuto per lui. Se non lo prende passa al prossimo. Con un pagamento online va alla cassa come tutti. Quando lo prende ti arriva l'avviso di una prenotazione nuova, se gli avvisi sono accesi."
              value={form.lista_automatica}
              onChange={v => set('lista_automatica', v)} />
          </div>
        </div>

        {/* Notifiche email */}
        <div style={cardStyle}>
          <h3 style={sectionTitle}>Notifiche email</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <Toggle label="Avvisami di ogni prenotazione" hint="Ricevi una mail ad ogni nuova prenotazione di questo evento" value={form.notify_owner_on_booking} onChange={v => set('notify_owner_on_booking', v)} />
            <Toggle label="Manda conferma all'ospite" hint="Chi prenota riceve una mail di conferma. Se spento, non gli arriva nulla (e non promettiamo email a schermo)." value={form.send_guest_confirmation} onChange={v => set('send_guest_confirmation', v)} />
          </div>
        </div>

        {error &&<p style={{ color: '#c00', fontSize: 13, marginBottom: 12 }}>{error}</p>}

        <div style={{ display: 'flex', gap: 10 }}>
          <button type="submit" disabled={saving}
            style={{ padding: '11px 28px', background: '#1a1a2e', color: '#fff', border: 'none', borderRadius: 8, fontSize: 14, fontWeight: 600, cursor: 'pointer' }}>
            {saving ? 'Salvataggio…' : isNew ? 'Crea evento' : 'Salva modifiche'}
          </button>
          {!isNew && (
            <button type="button" onClick={handleDelete}
              style={{ padding: '11px 18px', background: 'none', color: '#e53e3e', border: '1px solid #e53e3e', borderRadius: 8, fontSize: 14, fontWeight: 600, cursor: 'pointer' }}>
              Elimina
            </button>
          )}
        </div>
      </form>

      {duplica && (
        <DuplicaEvento evento={{ id, title: form.title, date_start: daCampoDataOra(form.date_start, fuso)?.toISOString() }}
          fuso={fuso} onClose={() => setDuplica(false)} />
      )}

      <PostSocialModal
        isOpen={showPostModal}
        onClose={() => setShowPostModal(false)}
        titolo={form.title}
        sottotitolo={form.date_start ? `📅 ${form.date_start}${form.price ? ` · €${form.price}` : ''}` : form.price ? `€${form.price}` : ''}
        immagine={cover}
        tipo="evento"
        nomeBusiness={azienda?.ragione_sociale || ''}
      />
    </div>
    </>
  )
}

function Toggle({ label, hint, value, onChange }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <button type="button" onClick={() => onChange(!value)} style={{
        width: 44, height: 24, borderRadius: 12, border: 'none', cursor: 'pointer',
        background: value ? '#1a1a2e' : '#ddd', position: 'relative', flexShrink: 0, transition: 'background 0.2s',
      }}>
        <span style={{ position: 'absolute', top: 3, left: value ? 23 : 3, width: 18, height: 18, borderRadius: '50%', background: '#fff', transition: 'left 0.2s', boxShadow: '0 1px 3px rgba(0,0,0,0.2)' }} />
      </button>
      <div>
        <div style={{ fontSize: 14, fontWeight: 600 }}>{label}</div>
        <div style={{ fontSize: 12, color: '#888' }}>{hint}</div>
      </div>
    </div>
  )
}

const cardStyle    = { background: '#fff', borderRadius: 12, padding: 24, boxShadow: '0 1px 4px rgba(0,0,0,0.06)', marginBottom: 16 }
const sectionTitle = { margin: '0 0 16px', fontSize: 14, fontWeight: 700, color: '#444' }
const fieldWrap    = { marginBottom: 16 }
const lbl          = { display: 'block', fontSize: 13, fontWeight: 600, color: '#444', marginBottom: 5 }
const inp          = { width: '100%', padding: '9px 12px', borderRadius: 8, border: '1px solid #ddd', fontSize: 14, boxSizing: 'border-box' }
