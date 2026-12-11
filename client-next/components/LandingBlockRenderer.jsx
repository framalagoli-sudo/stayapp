'use client'
import { useState, useEffect, useRef, cloneElement, createElement, isValidElement, Fragment } from 'react'
import { flushSync, createPortal } from 'react-dom'
import { prezzoDaMostrare, prezzoPersona } from '@/lib/prezzo-evento'
import { MapPin, Phone, Mail, Star, Heart, Award, Wifi, Car, Waves, Sparkles, Utensils, Activity, Umbrella, Music, Wine, Coffee, Bell, Bus, Clock, Mountain, Wind, ChevronDown, ChevronLeft, ChevronRight, Calendar, Users, Check, CheckCircle, Gift, Home, Zap, Shield, Leaf, Sun, Briefcase, Wrench, Euro, Handshake, Smile, Target, TrendingUp, Globe, Camera, BookOpen, Layers, Tag, Search, X, FileText, Ruler, Gauge } from 'lucide-react'
import { guestFetch } from '@/lib/api'
import { redirectModulo } from '@/lib/redirect-modulo'
import BookingWidget from './BookingWidget'
import ShopBlocco from './ShopBlocco'
import MenuTab from '@/components/MenuTab'
import Turnstile from '@/components/Turnstile'
import FotoGrande, { siIngrandisce } from '@/components/FotoGrande'
import { useEditorNelRiquadro, sezionePerEditor, PuntoScelto, conLaScritturaInCorso } from '@/components/EditorNelRiquadro'
import { applyBlockStyle, blockInverted, textSizeScale, textColorFor, gridTemplate, readableOn, resolveBlockBg } from '@/lib/blockTypes'
// Il colore del sito quando serve a SCRIVERE (un prezzo, un link, un segno).
// Una sezione con uno sfondo suo lo cambia in `--tinta` (applyBlockStyle): sul
// colore del sito diventa bianco, su un fondo scuro una tinta che si legge.
// Senza sfondo scelto la variabile non c'è e resta il colore del sito.
const tinta = p => `var(--tinta, ${p})`

// I numeri di una paginazione: la prima, l'ultima e le vicine a quella aperta,
// con «…» dove si salta (1 … 4 5 6 … 17). Pagine da 1.
function numeriPagine(attuale, totale) {
  const tenute = new Set([1, totale, attuale - 1, attuale, attuale + 1].filter(n => n >= 1 && n <= totale))
  const ordinate = [...tenute].sort((a, b) => a - b)
  return ordinate.flatMap((n, i) => (i > 0 && n - ordinate[i - 1] > 1 ? ['…', n] : [n]))
}
import { ReviewSourceLogo } from '@/lib/reviewLogos'
import { RichText, richIsEmpty } from '@/lib/richText'
import { ricco } from '@/lib/testo-ricco'
import { t as tr } from '@/lib/i18n'
import { focalValido, formaScheda, rapportoOppure } from '@/lib/formati-foto'
import { oraLocale } from '@/lib/fuso'
import { stileTitoli } from '@/lib/fonts'
import { eScuro, variabiliPagina } from '@/lib/superficie'
import { logoForBackground } from '@/lib/color'
import { resolveSiteTheme } from '@/lib/siteTheme'
import { completamentoDi } from '@/lib/campo-trappola'
import { campoVisibile } from '@/lib/form-condizioni'
import { getPreset, fieldOptions, evidenzaDi, etichettaEUnita } from '@/lib/vetrinePresets'

// Sicurezza: accetta solo http(s), mailto:, tel: o path interni; blocca javascript:/data: ecc.
function safeUrl(u) {
  if (typeof u !== 'string') return null
  const t = u.trim()
  return (/^https?:\/\//i.test(t) || /^mailto:/i.test(t) || /^tel:/i.test(t) || t.startsWith('/') || t.startsWith('#')) ? t : null
}

// Carosello responsivo con frecce: mostra `perView` card su desktop; su schermi
// stretti (mobile) le card mantengono una larghezza minima → diventa uno slider
// scorrevole/swipe. Frecce mostrate solo se il contenuto sborda. Una sola card = centrata.
function arrowBtn(side, primary) {
  return { position: 'absolute', top: '50%', [side]: -8, transform: 'translateY(-50%)', width: 40, height: 40, borderRadius: '50%', background: 'var(--sup)', border: '1px solid var(--bordo)', boxShadow: '0 2px 12px rgba(0,0,0,0.15)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: tinta(primary), zIndex: 3 }
}
function ArrowCarousel({ items, perView = 3, gap = 24, minCard = 280, maxCard = 460, primary }) {
  const ref = useRef(null)
  const [st, setSt] = useState({ overflow: false, atStart: true, atEnd: false })
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const update = () => setSt({
      overflow: el.scrollWidth > el.clientWidth + 4,
      atStart: el.scrollLeft <= 2,
      atEnd: el.scrollLeft + el.clientWidth >= el.scrollWidth - 2,
    })
    update()
    const raf = requestAnimationFrame(update)   // ricontrolla dopo il layout definitivo
    el.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    let ro
    if (typeof ResizeObserver !== 'undefined') { ro = new ResizeObserver(update); ro.observe(el) }
    return () => { cancelAnimationFrame(raf); el.removeEventListener('scroll', update); window.removeEventListener('resize', update); ro && ro.disconnect() }
  }, [items.length, perView])
  const scroll = d => { const el = ref.current; if (el) el.scrollBy({ left: d * el.clientWidth * 0.85, behavior: 'smooth' }) }
  if (items.length <= 1) return <div style={{ maxWidth: maxCard, margin: '0 auto' }}>{items[0]?.node}</div>
  return (
    <div style={{ position: 'relative' }}>
      <div ref={ref} className="lbr-carousel" style={{ display: 'flex', gap, overflowX: 'auto', scrollSnapType: 'x mandatory', justifyContent: st.overflow ? 'flex-start' : 'center' }}>
        {items.map(it => (
          <div key={it.key} style={{ flex: `0 0 calc((100% - ${gap * (perView - 1)}px) / ${perView})`, minWidth: minCard, maxWidth: maxCard, scrollSnapAlign: 'start' }}>{it.node}</div>
        ))}
      </div>
      {st.overflow && <>
        <button onClick={() => scroll(-1)} disabled={st.atStart} aria-label="Precedente" style={{ ...arrowBtn('left', primary), opacity: st.atStart ? 0.35 : 1 }}><ChevronLeft size={20} strokeWidth={2} /></button>
        <button onClick={() => scroll(1)} disabled={st.atEnd} aria-label="Successivo" style={{ ...arrowBtn('right', primary), opacity: st.atEnd ? 0.35 : 1 }}><ChevronRight size={20} strokeWidth={2} /></button>
      </>}
    </div>
  )
}

// Formatta un numero (separatore migliaia). I campi currency mostrano il simbolo €.
function fmtVetrina(value, type) {
  if (value === null || value === undefined || value === '') return ''
  const n = Number(value)
  if (Number.isNaN(n)) return String(value)
  const s = n.toLocaleString('it-IT')
  if (type === 'currency') return `€ ${s}`
  if (type === 'percent') return `${s}%`
  return s
}

// ── Le aree in evidenza di un elemento di vetrina ────────────────────────────
// Un elenco di campi tutti uguali non dice niente: chi guarda un progetto
// decide su tre numeri, e quelli devono staccarsi dal resto. QUALI siano lo
// dice il preset (`evidenza`), perché cambiano col mestiere: per un progetto
// immobiliare sono quota minima / ROI / durata, per un'auto prezzo / anno / km.
// Lo stesso blocco serve la scheda nell'elenco e la pagina del dettaglio: due
// misure, una definizione sola.
function datiEvidenza(el, preset) {
  const evid = evidenzaDi(preset)
  const dati = el?.dati || {}
  const campo = k => (preset.campiPubblici || []).find(f => f.key === k)
  const valore = k => {
    const v = dati[k]
    if (v !== undefined && v !== null && v !== '') return v
    return k === preset.valorePrimario ? el?.valore_primario : undefined
  }
  const metriche = (evid.metriche || [])
    .map(k => ({ campo: campo(k), valore: valore(k) }))
    .filter(m => m.campo && m.valore !== undefined && m.valore !== null && m.valore !== '')
    .slice(0, 4)

  let avanzamento = null
  const a = evid.avanzamento
  if (a) {
    const perc = Number(dati[a.percentuale])
    if (Number.isFinite(perc)) {
      const tot = Number(dati[a.totale])
      avanzamento = {
        perc: Math.min(Math.max(perc, 0), 100),
        totale: Number.isFinite(tot) && tot > 0 ? tot : null,
        etichetta: a.etichetta || 'Avanzamento',
      }
    }
  }
  return { avanzamento, metriche, chiavi: metriche.map(m => m.campo.key) }
}

// Sotto il titolo ci va il primo campo di testo compilato — la zona per un
// immobile, la marca per un'auto, la destinazione per un viaggio. Nessun elenco
// per tipo: è sempre il primo che il preset dichiara, e ogni preset mette per
// primo quello che identifica la cosa.
function sottotitoloScheda(el, preset) {
  const f = (preset.campiPubblici || []).find(c => c.type === 'text' && el?.dati?.[c.key])
  return f ? String(el.dati[f.key]) : ''
}

// ⚠️ Lo stacco dal fondo lo fanno il BORDO nel colore del tema e l'icona, non
// uno sfondo semitrasparente: un fondo con trasparenza rende il testo non
// misurabile dalla sonda del contrasto, che smetterebbe di controllarlo in
// silenzio. La superficie resta piena.
function riquadroEvidenza(primary) {
  return {
    background: 'var(--sup-2)',
    border: `1px solid ${/^#[0-9a-fA-F]{6}$/.test(primary || '') ? primary + '4d' : 'var(--bordo)'}`,
    borderRadius: 14,
  }
}

function BarraAvanzamento({ av, primary, sec, grande }) {
  if (!av) return null
  return (
    <div style={{ ...riquadroEvidenza(primary), padding: grande ? '20px 22px' : '15px 16px' }}>
      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap', marginBottom: 10 }}>
        <span style={{ fontSize: grande ? 38 : 28, fontWeight: 800, color: tinta(primary), lineHeight: 1 }}>{av.perc}%</span>
        <span style={{ fontSize: grande ? 13.5 : 12, color: 'var(--txt-medio)' }}>
          {av.etichetta}{av.totale ? ` · di ${fmtVetrina(av.totale, 'currency')}` : ''}
        </span>
      </div>
      <div style={{ height: grande ? 12 : 10, background: 'var(--bordo)', borderRadius: 6, overflow: 'hidden' }}>
        <div style={{ height: '100%', width: `${av.perc}%`, background: `linear-gradient(90deg, ${primary}, ${sec || primary})`, borderRadius: 6 }} />
      </div>
    </div>
  )
}

function TessereMetriche({ metriche, primary, grande }) {
  if (!metriche?.length) return null
  const riq = riquadroEvidenza(primary)
  return (
    // ⚠️ `minmax(0, …)`: senza, una cifra lunga allarga la colonna e sfonda la
    // scheda (nota 23). Con auto-fit su una scheda stretta vanno a capo.
    // ⚠️ 84px di minimo, non 92: con l'icona la tessera cresce, e in una scheda
    // da tre metriche la terza andava a capo da sola. Misurato, non dedotto.
    <div style={{ display: 'grid', gridTemplateColumns: `repeat(auto-fit, minmax(${grande ? 160 : 84}px, 1fr))`, gap: grande ? 12 : 6 }}>
      {metriche.map(({ campo, valore }) => {
        const { etichetta, unita } = etichettaEUnita(campo)
        const Icona = campo.icona ? highlightIcon(campo.icona) : null
        return (
          <div key={campo.key} style={{ ...riq, borderRadius: 12, padding: grande ? '16px 18px' : '12px 8px', display: 'flex', flexDirection: grande ? 'row' : 'column', alignItems: 'center', gap: grande ? 14 : 6, textAlign: grande ? 'left' : 'center', minWidth: 0 }}>
            {Icona && (
              <span style={{ flexShrink: 0, width: grande ? 42 : 26, height: grande ? 42 : 26, borderRadius: '50%', background: `${primary}1f`, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                <Icona size={grande ? 21 : 14} strokeWidth={1.5} color={`var(--icon-color, ${primary})`} />
              </span>
            )}
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: grande ? 22 : 15.5, fontWeight: 700, color: 'var(--txt)', lineHeight: 1.25, overflowWrap: 'anywhere' }}>
                {fmtVetrina(valore, campo.type)}{unita ? ` ${unita}` : ''}
              </div>
              <div style={{ fontSize: grande ? 11.5 : 10, color: 'var(--txt-medio)', textTransform: 'uppercase', letterSpacing: 0.5, marginTop: 4, overflowWrap: 'anywhere' }}>{etichetta}</div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

// Griglia pubblica di una vetrina: carica gli elementi pubblicati (client-side,
// come i blocchi eventi/news), con filtro per stato e link al dettaglio.
function VetrinaGrid({ block, linkBase, primary, sec, heading, id, className, style, children }) {
  const d = block.data || {}
  const [presetKey, setPresetKey] = useState(null)
  const [elementi, setElementi] = useState([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(true)
  const [loaded, setLoaded] = useState(false)
  const [filters, setFilters] = useState({ stato: '', sel: {}, pmin: '', pmax: '', q: '', nums: {} })
  const LIMIT = 12

  function buildParams(offset) {
    const p = new URLSearchParams()
    const stato = d.filtro || filters.stato
    if (stato) p.set('stato', stato)
    Object.entries(filters.sel).forEach(([k, v]) => { if (v) p.set('sel_' + k, v) })
    if (filters.pmin) p.set('prezzo_min', filters.pmin)
    if (filters.pmax) p.set('prezzo_max', filters.pmax)
    Object.entries(filters.nums).forEach(([k, r]) => { if (r?.min) p.set('min_' + k, r.min); if (r?.max) p.set('max_' + k, r.max) })
    if (filters.q.trim()) p.set('q', filters.q.trim())
    p.set('limit', LIMIT); p.set('offset', offset)
    return p.toString()
  }

  // Ricarica (pagina 0) quando cambiano i filtri — debounced per la ricerca.
  useEffect(() => {
    if (!d.vetrina_id) return
    setLoading(true)
    const t = setTimeout(() => {
      guestFetch(`/api/guest/vetrina/${d.vetrina_id}?${buildParams(0)}`)
        .then(r => { const rr = r && !r.error ? r : { elementi: [], total: 0 }; if (rr.preset) setPresetKey(rr.preset); setElementi(rr.elementi || []); setTotal(rr.total || 0) })
        .catch(() => { setElementi([]); setTotal(0) })
        .finally(() => { setLoading(false); setLoaded(true) })
    }, 300)
    return () => clearTimeout(t)
  }, [d.vetrina_id, d.filtro, filters])

  function loadMore() {
    guestFetch(`/api/guest/vetrina/${d.vetrina_id}?${buildParams(elementi.length)}`)
      .then(r => { if (r && !r.error) { setElementi(prev => [...prev, ...(r.elementi || [])]); setTotal(r.total || 0) } }).catch(() => {})
  }

  if (!d.vetrina_id) return null
  const preset = getPreset(presetKey)
  const valoreField = (preset.campiPubblici || []).find(f => f.key === preset.valorePrimario)
  // ⚠️ Predefinita la scheda di sempre: le vetrine già online non cambiano.
  const evidente = d.variant === 'evidenza'
  const cols = Math.min(Math.max(Number(d.colonne) || 3, 1), 4)
  const setF = (patch) => setFilters(f => ({ ...f, ...patch }))
  const setSel = (k, v) => setFilters(f => ({ ...f, sel: { ...f.sel, [k]: v } }))
  const setNum = (k, which, val) => setFilters(f => ({ ...f, nums: { ...f.nums, [k]: { ...f.nums[k], [which]: val } } }))
  const statoField = (preset.campiPubblici || []).find(f => f.type === 'select' && f.key === preset.statoPubblico)
  const showStatoPills = statoField && !d.filtro   // lo stato come pill; se il blocco è pre-filtrato non serve
  const statoKey = preset.statoPubblico
  const selectFacets = (preset.campiPubblici || []).filter(f => f.type === 'select' && f.key !== preset.statoPubblico)
  const rangeFacets = (preset.numColumns || []).slice(0, 2).map(k => (preset.campiPubblici || []).find(f => f.key === k)).filter(Boolean)
  const showPrice = valoreField && (valoreField.type === 'currency' || valoreField.type === 'number')
  const numsActive = Object.values(filters.nums).some(r => r?.min || r?.max)
  const anyFilter = !!(filters.q || filters.pmin || filters.pmax || filters.stato || numsActive || Object.values(filters.sel).some(Boolean))
  if (loaded && total === 0 && !anyFilter && !d.titolo) return null   // vetrina vuota, non filtrata → nascondi il blocco

  const ctrl = { height: 46, padding: '0 16px', border: '1px solid var(--bordo)', borderRadius: 12, fontSize: 14, background: 'var(--sup)', fontFamily: 'inherit', color: 'var(--txt)', outline: 'none', boxSizing: 'border-box', boxShadow: '0 1px 3px rgba(20,20,40,0.05)' }
  const numInp = { width: 56, height: 44, border: 'none', outline: 'none', fontSize: 14, background: 'transparent', fontFamily: 'inherit', color: 'var(--txt)' }
  const pill = (active) => ({ padding: '9px 18px', borderRadius: 50, border: `1.5px solid ${active ? primary : 'var(--bordo)'}`, background: active ? primary : 'var(--sup)', color: active ? readableOn('#ffffff', primary, '#1a1a2e') : 'var(--txt-medio)', fontSize: 13.5, fontWeight: 600, cursor: 'pointer', transition: 'all .15s', boxShadow: active ? `0 4px 14px ${primary}44` : 'none' })
  const onFocusA = (e) => { e.currentTarget.style.borderColor = primary; e.currentTarget.style.boxShadow = `0 0 0 3px ${primary}22` }
  const onBlurA  = (e) => { e.currentTarget.style.borderColor = 'var(--bordo)'; e.currentTarget.style.boxShadow = '0 1px 3px rgba(20,20,40,0.05)' }
  return (
    <section id={id} className={className} style={{ padding: '64px 0', ...style }}>
      {children}
      <div className="lbr-section">
        {d.titolo && <h2 style={{ fontFamily: heading, fontSize: 'clamp(24px,3.5vw,36px)', fontWeight: 700, textAlign: 'center', marginBottom: 28, color: 'var(--txt)' }} {...ricco(d.titolo)} />}
        {d.mostra_filtri !== false && (showStatoPills || selectFacets.length > 0 || showPrice || rangeFacets.length > 0) && (
          <div style={{ marginBottom: 40 }}>
            {showStatoPills && (
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center', marginBottom: 16 }}>
                <button onClick={() => setSel(statoKey, '')} style={pill(!filters.sel[statoKey])}>Tutti</button>
                {fieldOptions(preset, statoField).map(o => (
                  <button key={o.value} onClick={() => setSel(statoKey, o.value)} style={pill(filters.sel[statoKey] === o.value)}>{o.label}</button>
                ))}
              </div>
            )}
            {(selectFacets.length > 0 || showPrice || rangeFacets.length > 0) && (
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center' }}>
                <div style={{ position: 'relative', flex: '0 1 260px', minWidth: 190 }}>
                  <Search size={17} strokeWidth={1.5} style={{ position: 'absolute', left: 15, top: '50%', transform: 'translateY(-50%)', color: 'var(--segni, #a6a6b2)', pointerEvents: 'none' }} />
                  <input value={filters.q} onChange={e => setF({ q: e.target.value })} onFocus={onFocusA} onBlur={onBlurA} placeholder="Cerca…" style={{ ...ctrl, width: '100%', paddingLeft: 44 }} />
                </div>
                {selectFacets.map(f => (
                  <div key={f.key} style={{ position: 'relative' }}>
                    <select value={filters.sel[f.key] || ''} onChange={e => setSel(f.key, e.target.value)} onFocus={onFocusA} onBlur={onBlurA}
                      style={{ ...ctrl, appearance: 'none', WebkitAppearance: 'none', MozAppearance: 'none', paddingRight: 40, cursor: 'pointer', color: filters.sel[f.key] ? 'var(--txt)' : 'var(--txt-tenue)' }}>
                      <option value="" style={{ color: 'var(--txt-tenue)', background: 'var(--sup)' }}>{f.label}</option>
                      {fieldOptions(preset, f).map(o => <option key={o.value} value={o.value} style={{ color: 'var(--txt)', background: 'var(--sup)' }}>{o.label}</option>)}
                    </select>
                    <ChevronDown size={16} strokeWidth={1.5} style={{ position: 'absolute', right: 13, top: '50%', transform: 'translateY(-50%)', color: 'var(--segni, #a6a6b2)', pointerEvents: 'none' }} />
                  </div>
                ))}
                {showPrice && (
                  <div style={{ ...ctrl, display: 'inline-flex', alignItems: 'center', gap: 4, padding: '0 14px', width: 'auto' }}>
                    <Euro size={15} strokeWidth={1.5} style={{ color: 'var(--segni, #a6a6b2)', flexShrink: 0 }} />
                    <input type="number" value={filters.pmin} onChange={e => setF({ pmin: e.target.value })} placeholder="min" style={numInp} />
                    <span style={{ color: '#d4d4dc' }}>–</span>
                    <input type="number" value={filters.pmax} onChange={e => setF({ pmax: e.target.value })} placeholder="max" style={numInp} />
                  </div>
                )}
                {rangeFacets.map(f => (
                  <div key={f.key} style={{ ...ctrl, display: 'inline-flex', alignItems: 'center', gap: 6, padding: '0 14px', width: 'auto' }}>
                    <span style={{ fontSize: 12, color: 'var(--txt-tenue)', whiteSpace: 'nowrap' }} {...ricco(f.label)} />
                    <input type="number" value={filters.nums[f.key]?.min || ''} onChange={e => setNum(f.key, 'min', e.target.value)} placeholder="min" style={numInp} />
                    <span style={{ color: '#d4d4dc' }}>–</span>
                    <input type="number" value={filters.nums[f.key]?.max || ''} onChange={e => setNum(f.key, 'max', e.target.value)} placeholder="max" style={numInp} />
                  </div>
                ))}
              </div>
            )}
            {anyFilter && (
              <div style={{ textAlign: 'center', marginTop: 14 }}>
                <button onClick={() => setFilters({ stato: '', sel: {}, pmin: '', pmax: '', q: '', nums: {} })}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '6px 14px', border: 'none', background: 'none', color: tinta(primary), fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>
                  <X size={15} strokeWidth={1.5} /> Azzera filtri
                </button>
              </div>
            )}
          </div>
        )}
        {loading && elementi.length === 0
          ? <p style={{ textAlign: 'center', color: 'var(--txt-tenue)' }}>Caricamento…</p>
          : elementi.length === 0
          ? <p style={{ textAlign: 'center', color: 'var(--txt-tenue)' }}>Nessun risultato con questi filtri.</p>
          : (<>
        <div style={{ display: 'grid', gridTemplateColumns: `repeat(auto-fill, minmax(${cols >= 4 ? 220 : cols === 3 ? 280 : 340}px, 1fr))`, gap: 24 }}>
          {elementi.map(el => {
            const statoLbl = (preset.stati || []).find(s => s.value === el.stato_pubblico)?.label
            const raccolto = Number(el.dati?.raccolto_perc)
            const roi = el.dati?.roi_atteso
            if (evidente) {
              const { avanzamento, metriche } = datiEvidenza(el, preset)
              return (
                <a key={el.id} href={`${linkBase}/v/${el.slug}`} style={{ background: 'var(--sup)', borderRadius: 18, overflow: 'hidden', border: '1px solid var(--bordo)', boxShadow: 'var(--ombra)', display: 'flex', flexDirection: 'column', textDecoration: 'none', color: 'inherit' }}>
                  <div style={{ position: 'relative' }}>
                    {el.copertina_url
                      ? <img src={el.copertina_url} alt={el.titolo} loading="lazy" style={{ width: '100%', aspectRatio: '16 / 10', objectFit: 'cover', display: 'block' }} />
                      : <div style={{ width: '100%', aspectRatio: '16 / 10', background: `${primary}14` }} />}
                    {statoLbl && (
                      // Sopra la foto, non sotto: la prima cosa da sapere è se
                      // si può ancora entrare. Fondo scuro proprio, così si
                      // legge su qualsiasi immagine.
                      <span style={{ position: 'absolute', top: 14, left: 14, background: 'rgba(12,12,20,0.78)', color: '#ffffff', fontSize: 11, fontWeight: 700, padding: '6px 12px', borderRadius: 20, textTransform: 'uppercase', letterSpacing: 0.6 }}>{statoLbl}</span>
                    )}
                  </div>
                  <div style={{ padding: 22, display: 'flex', flexDirection: 'column', gap: 16, flex: 1 }}>
                    <div>
                      <h3 style={{ fontFamily: heading, fontSize: 21, fontWeight: 700, margin: 0, lineHeight: 1.25, color: 'var(--txt)' }} {...ricco(el.titolo)} />
                      {sottotitoloScheda(el, preset) && <div style={{ fontSize: 13.5, color: 'var(--txt-medio)', marginTop: 6 }}>{sottotitoloScheda(el, preset)}</div>}
                    </div>
                    <BarraAvanzamento av={avanzamento} primary={primary} sec={sec} />
                    <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: 16 }}>
                      <TessereMetriche metriche={metriche} primary={primary} />
                      <span style={{ fontSize: 14, fontWeight: 700, color: 'var(--txt)' }}>Scopri di più <span style={{ color: tinta(primary) }}>→</span></span>
                    </div>
                  </div>
                </a>
              )
            }
            return (
              <a key={el.id} href={`${linkBase}/v/${el.slug}`} style={{ background: 'var(--sup)', borderRadius: 16, overflow: 'hidden', boxShadow: '0 4px 24px rgba(0,0,0,0.08)', display: 'flex', flexDirection: 'column', textDecoration: 'none', color: 'inherit', borderTop: `4px solid ${primary}` }}>
                {el.copertina_url && <img src={el.copertina_url} alt={el.titolo} loading="lazy" style={{ width: '100%', height: 180, objectFit: 'cover' }} />}
                <div style={{ padding: '20px 20px 24px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                  {statoLbl && <span style={{ alignSelf: 'flex-start', background: `${sec}18`, color: sec, fontSize: 11, fontWeight: 700, padding: '4px 10px', borderRadius: 20, textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 10 }}>{statoLbl}</span>}
                  <h3 style={{ fontFamily: heading, fontSize: 20, fontWeight: 700, margin: '0 0 6px', color: 'var(--txt)' }} {...ricco(el.titolo)} />
                  {el.dati?.zona && <div style={{ fontSize: 13, color: 'var(--txt-tenue)', marginBottom: 12 }}>{el.dati.zona}</div>}
                  <div style={{ marginTop: 'auto', display: 'flex', gap: 18, flexWrap: 'wrap', alignItems: 'baseline' }}>
                    {el.valore_primario != null && (
                      <div>
                        <div style={{ fontSize: 11, color: 'var(--txt-fioco)', textTransform: 'uppercase', letterSpacing: 0.5 }}>{valoreField?.label || 'Da'}</div>
                        <div style={{ fontSize: 19, fontWeight: 700, color: 'var(--txt)' }}>{fmtVetrina(el.valore_primario, valoreField?.type || 'currency')}</div>
                      </div>
                    )}
                    {roi != null && roi !== '' && (
                      <div>
                        <div style={{ fontSize: 11, color: 'var(--txt-fioco)', textTransform: 'uppercase', letterSpacing: 0.5 }}>ROI</div>
                        <div style={{ fontSize: 19, fontWeight: 700, color: tinta(primary) }}>{fmtVetrina(roi, 'percent')}</div>
                      </div>
                    )}
                  </div>
                  {!Number.isNaN(raccolto) && el.dati?.raccolto_perc !== undefined && el.dati?.raccolto_perc !== '' && (
                    <div style={{ marginTop: 16 }}>
                      <div style={{ height: 7, background: '#eee', borderRadius: 4, overflow: 'hidden' }}>
                        <div style={{ height: '100%', width: `${Math.min(Math.max(raccolto, 0), 100)}%`, background: primary }} />
                      </div>
                      <div style={{ fontSize: 11, color: 'var(--txt-tenue)', marginTop: 4 }}>Raccolto {Math.min(Math.max(raccolto, 0), 100)}%</div>
                    </div>
                  )}
                </div>
              </a>
            )
          })}
        </div>
        {elementi.length < total && (
          <div style={{ textAlign: 'center', marginTop: 32 }}>
            <button onClick={loadMore} style={{ padding: '12px 28px', background: 'var(--sup)', color: tinta(primary), border: `1.5px solid ${tinta(primary)}`, borderRadius: 50, fontWeight: 700, fontSize: 15, cursor: 'pointer' }}>Carica altri</button>
          </div>
        )}
        </>)}
      </div>
    </section>
  )
}

// Dettaglio pubblico di un elemento di vetrina (renderizzato dentro una pagina
// sintetica via GuestSubPage). Mostra galleria, campi pubblici, stato, CTA lead.
function VetrinaDettaglio({ block, linkBase, primary, sec, heading, entity, entityType, privacyUrl }) {
  const [showForm, setShowForm] = useState(false)
  const d = block.data || {}
  const preset = getPreset(d.preset)
  const cta = preset.cta || {}
  const waNumber = (entity?.whatsapp || entity?.minisito?.social?.whatsapp || '').replace(/\D/g, '')
  const waHref = waNumber ? `https://wa.me/${waNumber}?text=${encodeURIComponent(`Ciao, sono interessato a ${d.titolo || ''} che ho visto sul sito.`)}` : null
  const dati = d.dati || {}
  const immagini = Array.isArray(d.immagini) ? d.immagini : []
  const foto = [d.copertina_url, ...immagini].filter(Boolean)
  const statoLbl = (preset.stati || []).find(s => s.value === d.stato_pubblico)?.label
  const has = (k) => { const x = dati[k]; return x !== undefined && x !== '' && !(Array.isArray(x) && x.length === 0) }
  const cruscotto = datiEvidenza(d, preset)
  const inEvidenza = new Set([...cruscotto.chiavi, ...(cruscotto.avanzamento ? [evidenzaDi(preset).avanzamento?.percentuale, evidenzaDi(preset).avanzamento?.totale] : [])].filter(Boolean))
  const fields = (preset.campiPubblici || []).filter(f => f.key !== 'descrizione' && f.key !== preset.statoPubblico && !inEvidenza.has(f.key) && has(f.key))
  const infoFields = fields.filter(f => ['text', 'number', 'currency', 'percent', 'select', 'date', 'boolean'].includes(f.type))
  const listFields = fields.filter(f => f.type === 'list')
  const geoField   = fields.find(f => f.type === 'geo')
  const videoField = (preset.campiPubblici || []).find(f => f.type === 'video' && has(f.key))
  const videoEmbed = videoField ? getEmbedUrl(dati[videoField.key]) : null
  const fileFields = fields.filter(f => f.type === 'file' && safeUrl(dati[f.key]))
  const cellValue = (f) => f.type === 'select' ? (fieldOptions(preset, f).find(o => o.value === dati[f.key])?.label || dati[f.key])
    : f.type === 'boolean' ? (dati[f.key] ? 'Sì' : 'No')
    : fmtVetrina(dati[f.key], f.type) + (f.unita ? ` ${f.unita}` : '')
  return (
    <section style={{ padding: '48px 0 72px' }}>
      <div className="lbr-section" style={{ maxWidth: 900, margin: '0 auto' }}>
        {statoLbl && <span style={{ display: 'inline-block', background: `${sec}18`, color: sec, fontSize: 12, fontWeight: 700, padding: '5px 12px', borderRadius: 20, textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 14 }}>{statoLbl}</span>}
        <h1 style={{ fontFamily: heading, fontSize: 'clamp(28px,4vw,44px)', fontWeight: 800, margin: '0 0 24px', color: 'var(--txt)' }} {...ricco(d.titolo)} />

        {/* ⚠️ Con UNA sola foto la griglia la lasciava larga due colonne su
            sette: un francobollo in mezzo alla pagina. La copertina da sola
            occupa tutta la larghezza; le altre restano una griglia. */}
        {foto.length === 1 && (
          <img src={foto[0]} alt={d.titolo} style={{ width: '100%', aspectRatio: '16 / 9', objectFit: 'cover', borderRadius: 16, display: 'block', marginBottom: 32 }} />
        )}
        {foto.length > 1 && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: 10, marginBottom: 32 }}>
            {foto.map((url, i) => (
              <img key={i} src={url} alt={d.titolo} loading={i === 0 ? 'eager' : 'lazy'} style={{ width: '100%', aspectRatio: '4/3', objectFit: 'cover', borderRadius: 12, gridColumn: i === 0 ? 'span 2' : 'auto' }} />
            ))}
          </div>
        )}

        {/* Il cruscotto: avanzamento e numeri chiave in alto, prima di tutto
            il resto. Prima erano annegati fra gli altri campi, tutti uguali, e
            la barra della raccolta stava in fondo alla pagina — dove chi
            decide non arriva. I campi che finiscono qui NON si ripetono sotto. */}
        {(cruscotto.avanzamento || cruscotto.metriche.length > 0) && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 28 }}>
            <BarraAvanzamento av={cruscotto.avanzamento} primary={primary} sec={sec} grande />
            <TessereMetriche metriche={cruscotto.metriche} primary={primary} grande />
          </div>
        )}

        {infoFields.length > 0 && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: 18, padding: '24px', background: 'var(--sup-2, #f8f9fb)', borderRadius: 16, marginBottom: 28 }}>
            {infoFields.map(f => (
              <div key={f.key}>
                <div style={{ fontSize: 11, color: 'var(--txt-fioco)', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 3 }} {...ricco(f.label)} />
                <div style={{ fontSize: 17, fontWeight: 700, color: 'var(--txt)' }}>{cellValue(f)}</div>
              </div>
            ))}
          </div>
        )}

        {listFields.map(f => (
          <div key={f.key} style={{ marginBottom: 28 }}>
            <h3 style={{ fontFamily: heading, fontSize: 19, fontWeight: 700, margin: '0 0 10px', color: 'var(--txt)' }} {...ricco(f.label)} />
            <ul style={{ margin: 0, paddingLeft: 20, color: 'var(--txt-medio)', lineHeight: 1.9, fontSize: 15 }}>
              {dati[f.key].map((it, i) => <li key={i}>{it}</li>)}
            </ul>
          </div>
        ))}

        {dati.descrizione &&<p style={{ fontSize: 16, lineHeight: 1.8, color: 'var(--txt-medio)', whiteSpace: 'pre-line', marginBottom: 32 }} {...ricco(dati.descrizione)} />}

        {/* ⚠️ Nell'`src` dell'iframe non finisce mai l'indirizzo scritto dal
            cliente: `getEmbedUrl` riconosce YouTube e Vimeo e ricostruisce
            l'indirizzo dal solo identificativo. Un link qualsiasi non passa. */}
        {videoEmbed && (
          <div style={{ position: 'relative', width: '100%', aspectRatio: '16 / 9', marginBottom: 32, borderRadius: 16, overflow: 'hidden', background: '#000' }}>
            <iframe src={videoEmbed} title={d.titolo || 'Video'} loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0 }} />
          </div>
        )}

        {geoField && (
          <div style={{ marginBottom: 32 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 14, color: 'var(--txt-medio)', fontWeight: 600, marginBottom: 10 }}><MapPin size={16} strokeWidth={1.5} color={`var(--icon-color, ${primary})`} /> {dati[geoField.key]}</div>
            <iframe title="Mappa" src={`https://www.google.com/maps?q=${encodeURIComponent(dati[geoField.key])}&output=embed`} loading="lazy" style={{ width: '100%', height: 320, border: 0, borderRadius: 16 }} />
          </div>
        )}

        {fileFields.length > 0 && (
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 32 }}>
            {fileFields.map(f => (
              <a key={f.key} href={safeUrl(dati[f.key])} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '11px 18px', border: `1.5px solid ${primary}`, color: tinta(primary), borderRadius: 10, fontWeight: 600, fontSize: 14, textDecoration: 'none' }}>
                <FileText size={16} strokeWidth={1.5} /> {f.label}
              </a>
            ))}
          </div>
        )}

        {/* CTA lead → CRM (contatti) via /api/guest/contact, + WhatsApp diretto */}
        <div id="partecipa" style={{ padding: '32px', background: '#1a1a2e', borderRadius: 16 }}>
          <div style={{ color: '#fff', fontSize: 20, fontWeight: 700, marginBottom: 8, fontFamily: heading, textAlign: 'center' }}>Ti interessa?</div>
          <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: 14, marginBottom: 20, textAlign: 'center' }}>{cta.desc || 'Lascia i tuoi dati: ti ricontattiamo al più presto.'}</div>
          {showForm
            ? <VetrinaLeadForm entity={entity} entityType={entityType} projectTitle={d.titolo} primary={primary} privacyUrl={privacyUrl} successText={cta.success} />
            : <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
                <button onClick={() => setShowForm(true)} style={{ padding: '14px 34px', background: primary, color: readableOn('#ffffff', primary, '#1a1a2e'), borderRadius: 50, fontWeight: 700, fontSize: 16, border: 'none', cursor: 'pointer' }}>{cta.text || 'Richiedi informazioni'}</button>
                {waHref && <a href={waHref} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '14px 28px', background: '#25D366', color: '#fff', borderRadius: 50, fontWeight: 700, fontSize: 16, textDecoration: 'none' }}>💬 WhatsApp</a>}
              </div>}
        </div>
      </div>
    </section>
  )
}

// La pagina di una singola offerta.
//
// ⚠️ Nasce da un guasto: il blocco «Offerte» del sito puntava a
// `/{s|r|a}/[slug]/offerte/[id]`, una pagina che **non era mai stata creata**.
// Tutte le offerte pubblicate rispondevano 404 — un pulsante scritto senza mai
// aprire la destinazione.
//
// ⛔ Qui non si prenota: un'offerta si **chiede** o si **acquista**. Le cose
// prenotabili sono le Risorse (Booking) e gli Eventi. Chi clicca lascia i suoi
// dati, che entrano nei contatti del cliente — il lead resta suo anche quando
// la conversazione prosegue su WhatsApp.
function OffertaDettaglio({ block, primary, sec, heading, entity, entityType, privacyUrl }) {
  const [showForm, setShowForm] = useState(false)
  const o = block.data || {}
  const waNumber = (entity?.whatsapp || entity?.minisito?.social?.whatsapp || '').replace(/\D/g, '')
  const waHref = waNumber ? `https://wa.me/${waNumber}?text=${encodeURIComponent(`Ciao, vorrei informazioni su ${o.titolo || ''} che ho visto sul sito.`)}` : null
  const immagini = Array.isArray(o.galleria) ? o.galleria.filter(Boolean) : []
  // Il prezzo lo si mostra solo se c'è: «Gratis» su una cena alla carta è
  // un'informazione falsa, ed è già costato una correzione sugli eventi.
  const prezzo = Number(o.prezzo) > 0 ? Number(o.prezzo) : null
  const barrato = Number(o.prezzo_barrato) > 0 ? Number(o.prezzo_barrato) : null
  const valuta = o.valuta === 'USD' ? '$' : o.valuta === 'GBP' ? '£' : '€'
  const scade = o.data_fine ? new Date(o.data_fine) : null
  const incluso = Array.isArray(o.incluso) ? o.incluso.filter(Boolean) : []
  const acquista = o.impegno === 'acquista'
  return (
    <section style={{ padding: '48px 0 72px' }}>
      <div className="lbr-section" style={{ maxWidth: 900, margin: '0 auto' }}>
        {o.categoria && <span style={{ display: 'inline-block', background: `${sec}18`, color: sec, fontSize: 12, fontWeight: 700, padding: '5px 12px', borderRadius: 20, textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 14 }}>{o.categoria}</span>}
        <h1 style={{ fontFamily: heading, fontSize: 'clamp(28px,4vw,44px)', fontWeight: 800, margin: '0 0 24px', color: 'var(--txt)', overflowWrap: 'anywhere' }} {...ricco(o.titolo)} />

        {(o.cover_url || immagini.length > 0) && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: 10, marginBottom: 32 }}>
            {[o.cover_url, ...immagini].filter(Boolean).map((url, i) => (
              <img key={i} src={url} alt={o.titolo || ''} loading={i === 0 ? 'eager' : 'lazy'} style={{ width: '100%', aspectRatio: '4/3', objectFit: 'cover', borderRadius: 12, gridColumn: i === 0 ? 'span 2' : 'auto' }} />
            ))}
          </div>
        )}

        {(prezzo || o.prezzo_testo || o.luogo || scade) && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 150px), 1fr))', gap: 18, padding: 24, background: 'var(--sup-2, #f8f9fb)', borderRadius: 16, marginBottom: 28 }}>
            {(prezzo || o.prezzo_testo) && (
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 11, color: 'var(--txt-fioco)', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 3 }}>{o.prezzo_etichetta || 'Prezzo'}</div>
                <div style={{ fontSize: 17, fontWeight: 700, color: 'var(--txt)', overflowWrap: 'anywhere' }}>
                  {barrato && <span style={{ textDecoration: 'line-through', color: 'var(--txt-fioco)', fontWeight: 400, marginRight: 8 }}>{valuta}{barrato}</span>}
                  {o.prezzo_testo || `${valuta}${prezzo}`}
                </div>
              </div>
            )}
            {o.luogo && (
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 11, color: 'var(--txt-fioco)', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 3 }}>Dove</div>
                <div style={{ fontSize: 17, fontWeight: 700, color: 'var(--txt)', overflowWrap: 'anywhere' }}>{o.luogo}</div>
              </div>
            )}
            {scade && (
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 11, color: 'var(--txt-fioco)', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 3 }}>Valida fino al</div>
                <div style={{ fontSize: 17, fontWeight: 700, color: 'var(--txt)' }}>{scade.toLocaleDateString('it-IT', { day: '2-digit', month: 'long', year: 'numeric' })}</div>
              </div>
            )}
          </div>
        )}

        {o.descrizione && <p style={{ fontSize: 16, lineHeight: 1.8, color: 'var(--txt-medio)', whiteSpace: 'pre-line', marginBottom: 32 }} {...ricco(o.descrizione)} />}

        {incluso.length > 0 && (
          <div style={{ marginBottom: 32 }}>
            <h3 style={{ fontFamily: heading, fontSize: 19, fontWeight: 700, margin: '0 0 10px', color: 'var(--txt)' }}>Cosa comprende</h3>
            <ul style={{ margin: 0, paddingLeft: 20, color: 'var(--txt-medio)', lineHeight: 1.9, fontSize: 15 }}>
              {incluso.map((x, i) => <li key={i} style={{ overflowWrap: 'anywhere' }}>{x}</li>)}
            </ul>
          </div>
        )}

        <div style={{ padding: 32, background: '#1a1a2e', borderRadius: 16 }}>
          <div style={{ color: '#fff', fontSize: 20, fontWeight: 700, marginBottom: 8, fontFamily: heading, textAlign: 'center' }}>Ti interessa?</div>
          <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: 14, marginBottom: 20, textAlign: 'center' }}>Lascia i tuoi dati: ti ricontattiamo al più presto.</div>
          {showForm
            ? <VetrinaLeadForm entity={entity} entityType={entityType} projectTitle={o.titolo} primary={primary} privacyUrl={privacyUrl}
                source="offerta" etichetta="Interesse offerta" />
            : <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
                {/* Il pulsante di acquisto porta allo shop solo se il cliente ha scritto dove:
                    senza indirizzo resterebbe un pulsante che non porta da nessuna parte. */}
                {acquista && o.cta_url
                  ? <a href={safeUrl(o.cta_url)} target="_blank" rel="noopener noreferrer" style={{ padding: '14px 34px', background: primary, color: readableOn('#ffffff', primary, '#1a1a2e'), borderRadius: 50, fontWeight: 700, fontSize: 16, textDecoration: 'none' }}>{o.cta_label || 'Acquista ora'}</a>
                  : <button onClick={() => setShowForm(true)} style={{ padding: '14px 34px', background: primary, color: readableOn('#ffffff', primary, '#1a1a2e'), borderRadius: 50, fontWeight: 700, fontSize: 16, border: 'none', cursor: 'pointer' }}>{o.cta_label || 'Richiedi informazioni'}</button>}
                {waHref && <a href={waHref} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '14px 28px', background: '#25D366', color: '#fff', borderRadius: 50, fontWeight: 700, fontSize: 16, textDecoration: 'none' }}>💬 WhatsApp</a>}
              </div>}
        </div>

        {o.cta_condizioni && (
          <p style={{ fontSize: 13, color: 'var(--txt-tenue)', lineHeight: 1.7, marginTop: 18, whiteSpace: 'pre-line' }} {...ricco(o.cta_condizioni)} />
        )}
      </div>
    </section>
  )
}

const HIGHLIGHT_LUCIDE = {
  star: Star, heart: Heart, award: Award, wifi: Wifi, parking: Car,
  pool: Waves, spa: Sparkles, restaurant: Utensils, gym: Activity,
  beach: Umbrella, mountain: Mountain, breakfast: Coffee, bar: Wine,
  shuttle: Bus, reception: Bell, ac: Wind, location: MapPin, time: Clock, music: Music,
  // chiavi usate da template/sezioni pronte (prima cadevano sul fallback Star)
  'check-circle': CheckCircle, check: Check, clock: Clock, phone: Phone,
  calendar: Calendar, coffee: Coffee, users: Users, gift: Gift,
  // set completo icone ammesse dall'AI builder (niente più fallback a stella)
  home: Home, mail: Mail, zap: Zap, shield: Shield, 'map-pin': MapPin, utensils: Utensils,
  sparkles: Sparkles, leaf: Leaf, sun: Sun, briefcase: Briefcase, wrench: Wrench, euro: Euro,
  handshake: Handshake, smile: Smile, target: Target, 'trending-up': TrendingUp, globe: Globe,
  camera: Camera, activity: Activity, book: BookOpen, layers: Layers, tag: Tag,
  ruler: Ruler, gauge: Gauge,
}
function highlightIcon(key) { return HIGHLIGHT_LUCIDE[key] || Star }

const SOCIAL_LABELS = { instagram: 'Instagram', facebook: 'Facebook', linkedin: 'LinkedIn', youtube: 'YouTube', twitter: 'X', x: 'X', whatsapp: 'WhatsApp', tripadvisor: 'TripAdvisor', tiktok: 'TikTok' }

const SERVICE_ICONS = {
  pool: Waves, spa: Sparkles, restaurant: Utensils, gym: Activity,
  parking: Car, wifi: Wifi, beach: Umbrella, bar: Wine,
  breakfast: Coffee, reception: Bell, shuttle: Bus, ac: Wind,
  location: MapPin, time: Clock, music: Music, award: Award,
}
function serviceIcon(key) { return SERVICE_ICONS[key] || Star }

function getEmbedUrl(url) {
  if (!url) return null
  const yt = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([a-zA-Z0-9_-]{11})/)
  if (yt) return `https://www.youtube.com/embed/${yt[1]}?rel=0&modestbranding=1`
  const vm = url.match(/vimeo\.com\/(\d+)/)
  if (vm) return `https://player.vimeo.com/video/${vm[1]}?title=0&byline=0&portrait=0`
  return null
}

const API_BASE_FB = (process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001').trim()

// Hero a tutto schermo con più slide a scorrimento (crossfade), frecce, puntini,
// swipe su mobile e autoplay con pausa al passaggio del mouse. Componente a sé
// (usa hook) renderizzato dal case 'hero_slider'.
// ⛔ `siteHref` vive dentro il componente principale, questo sta fuori: senza
// riceverlo, ogni slide CON un pulsante mandava la pagina in **500**. Non era
// mai emerso perché fino al 22/09/2026 tutti gli slider avevano il link vuoto,
// quindi il ramo non veniva mai eseguito. Il build non vede un identificatore
// fuori scope (nota 32): si è visto aprendo la pagina.
//
// `id`, `className` e `style` sono lo «Stile sezione» (`applyBlockStyle`): sui
// blocchi che sono componenti arrivano come props, e se il componente non li
// mette sulla sua <section> sfondo, spaziatura, àncora e «nascondi su telefono»
// non fanno niente (successo a Carosello, Conto alla rovescia e Prima/Dopo fino
// al 15/10/2026). `children` è l'etichetta sopra il titolo.
function HeroSlider({ block, primary, heading, siteHref = (u) => u || '#', id, className, style, children }) {
  const d = block.data || {}
  const slides = (d.slides || []).filter(s => s.image_url || s.title || s.subtitle)
  const n = slides.length
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const touchX = useRef(null)

  const heightMap = { full: '100vh', large: '85vh', medium: '65vh', compatta: '46vh' }
  const h = heightMap[d.height || 'full'] || '100vh'
  const align = d.text_align === 'left' ? 'left' : 'center'
  const overlay = d.overlay_opacity ?? 0.45
  const autoplay = d.autoplay !== false && n > 1
  const interval = Math.max(2, d.interval || 6) * 1000

  useEffect(() => {
    if (i >= n && n > 0) setI(0)
  }, [n, i])
  useEffect(() => {
    if (!autoplay || paused || n < 2) return
    const t = setTimeout(() => setI(p => (p + 1) % n), interval)
    return () => clearTimeout(t)
  }, [autoplay, paused, i, n, interval])

  if (n === 0) return null
  const go = idx => setI((idx % n + n) % n)
  const onTouchStart = e => { touchX.current = e.touches[0].clientX }
  const onTouchEnd = e => {
    if (touchX.current == null) return
    const dx = e.changedTouches[0].clientX - touchX.current
    if (Math.abs(dx) > 45) go(i + (dx < 0 ? 1 : -1))
    touchX.current = null
  }

  const arrowStyle = side => ({
    position: 'absolute', top: '50%', [side]: 'clamp(8px,2vw,24px)', transform: 'translateY(-50%)',
    zIndex: 4, width: 46, height: 46, borderRadius: '50%', border: '1px solid rgba(255,255,255,0.5)',
    background: 'rgba(0,0,0,0.25)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
    cursor: 'pointer', backdropFilter: 'blur(4px)',
  })

  return (
    <section id={id} className={className} style={{ position: 'relative', height: h, minHeight: 440, overflow: 'hidden', ...style, background: '#1a1a2e' }}
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
      {slides.map((s, idx) => (
        <div key={s.id || idx} aria-hidden={idx !== i}
          style={{ position: 'absolute', inset: 0, opacity: idx === i ? 1 : 0, transition: 'opacity 0.9s ease', pointerEvents: idx === i ? 'auto' : 'none' }}>
          {s.image_url && <img src={s.image_url} alt={s.title || ''} loading={idx === 0 ? 'eager' : 'lazy'}
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: s.focal || 'center' }} />}
          <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(to bottom, rgba(0,0,0,${overlay * 0.6}), rgba(0,0,0,${overlay}))` }} />
          <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: align === 'left' ? 'flex-start' : 'center' }}>
            <div style={{ textAlign: align, padding: '90px clamp(24px,6vw,90px)', maxWidth: align === 'left' ? 780 : 920, width: '100%' }}>
              {/* L'etichetta dello Stile sopra il titolo, in ogni diapositiva. */}
              {children}
              {s.title && (() => {
                // ⚠️ L'H1 è il titolo della pagina: **uno solo**. Con quattro
                // diapositive ne uscivano quattro, e un motore di ricerca non
                // sa più qual è l'argomento della pagina. Le altre sono H2:
                // stesso aspetto, ruolo diverso.
                const Titolo = idx === 0 ? 'h1' : 'h2'
                return <Titolo style={{ fontFamily: heading, fontSize: 'clamp(34px,6vw,72px)', fontWeight: 700, color: '#fff', lineHeight: 1.08, margin: 0, textShadow: '0 2px 24px rgba(0,0,0,0.35)' }} {...ricco(s.title)} />
              })()}
              {s.subtitle && <p style={{ fontFamily: heading, fontStyle: 'italic', fontSize: 'clamp(18px,2.6vw,28px)', color: 'rgba(255,255,255,0.92)', lineHeight: 1.4, margin: '18px 0 0', maxWidth: align === 'left' ? 620 : 760, marginLeft: align === 'center' ? 'auto' : 0, marginRight: align === 'center' ? 'auto' : 0, textShadow: '0 2px 18px rgba(0,0,0,0.35)' }} {...ricco(s.subtitle)} />}
              {((s.cta1_text && s.cta1_url) || (s.cta2_text && s.cta2_url)) && (
                <div style={{ display: 'flex', gap: 14, marginTop: 34, flexWrap: 'wrap', justifyContent: align === 'left' ? 'flex-start' : 'center' }}>
                  {s.cta1_text && s.cta1_url && (
                    <a href={siteHref(s.cta1_url)} style={{ display: 'inline-block', padding: '15px 34px', background: primary, color: readableOn('#ffffff', primary, '#1a1a2e'), borderRadius: 50, fontWeight: 700, fontSize: 16, textDecoration: 'none', boxShadow: '0 8px 28px rgba(0,0,0,0.25)' }}>{s.cta1_text}</a>
                  )}
                  {s.cta2_text && s.cta2_url && (
                    <a href={siteHref(s.cta2_url)} style={{ display: 'inline-block', padding: '15px 34px', background: 'rgba(255,255,255,0.12)', color: '#fff', borderRadius: 50, fontWeight: 600, fontSize: 16, textDecoration: 'none', border: '2px solid rgba(255,255,255,0.65)', backdropFilter: 'blur(8px)' }}>{s.cta2_text}</a>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      ))}

      {n > 1 && (
        <>
          <button aria-label="Precedente" onClick={() => go(i - 1)} style={arrowStyle('left')}><ChevronLeft size={22} strokeWidth={1.5} /></button>
          <button aria-label="Successiva" onClick={() => go(i + 1)} style={arrowStyle('right')}><ChevronRight size={22} strokeWidth={1.5} /></button>
          <div style={{ position: 'absolute', bottom: 22, left: 0, right: 0, zIndex: 4, display: 'flex', gap: 9, justifyContent: 'center' }}>
            {slides.map((_, idx) => (
              <button key={idx} aria-label={`Slide ${idx + 1}`} onClick={() => go(idx)}
                style={{ width: idx === i ? 26 : 9, height: 9, borderRadius: 50, border: 'none', cursor: 'pointer', padding: 0, background: idx === i ? '#fff' : 'rgba(255,255,255,0.5)', transition: 'width 0.3s, background 0.3s' }} />
            ))}
          </div>
        </>
      )}
    </section>
  )
}

// Carosello scorrevole di card (immagine + titolo + testo + pulsante). Più card
// visibili per volta (responsive: 1 su mobile), frecce, puntini, swipe, autoplay.
// ⚠️ Stesso difetto dello slider: il pulsante di una scheda usa siteHref, che
// qui fuori non esiste. Nessun carosello ne aveva ancora uno.
// Una fila di schede che scorre: frecce, puntini, dito sul telefono, e da sola
// ogni tot secondi. Lo usano il carosello (schede scritte a mano) e lo slider
// degli eventi. `visibili` = quante schede per volta su telefono, tablet e
// computer; `centra` raccoglie al centro le schede quando sono meno di quelle.
//
// ⚠️ La larghezza delle schede la decide il CSS (`--pv`, per larghezza dello
// schermo), non lo stato: le schede arrivano già nell'HTML, e finché il
// browser non ha finito di caricare si vedrebbe una locandina sola, enorme.
// Frecce e puntini invece aspettano (`pronto`): dipendono da un conto che
// prima di allora non si può fare.
const CSS_SCORRIMENTO = [1, 2, 3, 4].map(n => `.scorr[data-t="${n}"]{--pv:${n}}`).join('')
  + '@media(min-width:640px){' + [1, 2, 3, 4].map(n => `.scorr[data-b="${n}"]{--pv:${n}}`).join('') + '}'
  + '@media(min-width:960px){' + [1, 2, 3, 4].map(n => `.scorr[data-c="${n}"]{--pv:${n}}`).join('') + '}'
  // Lo scorrimento è quello del browser, con l'aggancio alla scheda: sul
  // telefono la fila segue il dito mentre si trascina, invece di scattare
  // quando lo si alza. La barra non si disegna.
  + '.scorr{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;-webkit-overflow-scrolling:touch;overscroll-behavior-x:contain}'
  + '.scorr::-webkit-scrollbar{display:none}'
  + '.scorr>div{flex:0 0 calc(100% / var(--pv));scroll-snap-align:start;padding:0 10px;box-sizing:border-box}'
  // Sul telefono si scorre col dito: le frecce coprirebbero solo la foto.
  + '@media(max-width:639px){.scorr-freccia{display:none!important}}'

function Scorrimento({ schede, visibili, autoplay = true, intervallo = 5, frecce = true, puntini = true, centra = false, primary }) {
  const { telefono, tablet, computer } = visibili
  const [pv, setPv] = useState(telefono)
  const [pronto, setPronto] = useState(false)
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const pista = useRef(null)

  useEffect(() => {
    const calc = () => {
      const w = window.innerWidth
      setPv(w < 640 ? telefono : w < 960 ? tablet : computer)
    }
    calc(); setPronto(true); window.addEventListener('resize', calc)
    return () => window.removeEventListener('resize', calc)
  }, [telefono, tablet, computer])

  const maxI = Math.max(0, schede.length - pv)
  // A che scheda siamo lo dice la posizione della fila: vale per il dito, per
  // le frecce e per l'avanzamento da solo, senza tenere due conti.
  const leggiPosizione = () => {
    const el = pista.current; if (!el || !el.clientWidth) return
    setI(Math.max(0, Math.min(Math.round(el.scrollLeft / (el.clientWidth / pv)), maxI)))
  }
  const go = idx => {
    const el = pista.current; if (!el) return
    el.scrollTo({ left: Math.max(0, Math.min(idx, maxI)) * (el.clientWidth / pv), behavior: 'smooth' })
  }
  const daSolo = autoplay && schede.length > pv
  const interval = Math.max(2, intervallo || 5) * 1000
  useEffect(() => {
    if (!daSolo || paused) return
    const t = setTimeout(() => go(i >= maxI ? 0 : i + 1), interval)
    return () => clearTimeout(t)
  }, [daSolo, paused, i, maxI, interval])

  const showArrows = pronto && frecce && schede.length > pv
  const showDots = pronto && puntini && maxI > 0
  const arrow = (side, disabled) => ({
    position: 'absolute', top: '50%', [side]: -8, transform: 'translateY(-50%)', zIndex: 3,
    width: 44, height: 44, borderRadius: '50%', border: '1px solid #e5e5ea', background: 'var(--sup)', color: 'var(--segni, var(--txt))',
    display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: disabled ? 'default' : 'pointer',
    boxShadow: '0 4px 14px rgba(0,0,0,0.12)', opacity: disabled ? 0.35 : 1,
  })

  return (
    <>
      <div style={{ position: 'relative' }} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onTouchStart={() => setPaused(true)} onTouchEnd={() => setPaused(false)}>
        <style dangerouslySetInnerHTML={{ __html: CSS_SCORRIMENTO }} />
        <div ref={pista} onScroll={leggiPosizione} data-scorrimento={pronto ? 'pronto' : ''} className="scorr" data-t={telefono} data-b={tablet} data-c={computer}
          style={{ justifyContent: centra && pronto && schede.length < pv ? 'center' : undefined }}>
          {schede.map(s => <div key={s.key}>{s.nodo}</div>)}
        </div>
        {showArrows && (
          <>
            <button className="scorr-freccia" onClick={() => go(i - 1)} disabled={i <= 0} aria-label="Precedente" style={arrow('left', i <= 0)}><ChevronLeft size={22} strokeWidth={1.5} /></button>
            <button className="scorr-freccia" onClick={() => go(i + 1)} disabled={i >= maxI} aria-label="Successiva" style={arrow('right', i >= maxI)}><ChevronRight size={22} strokeWidth={1.5} /></button>
          </>
        )}
      </div>
      {showDots && (
        <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginTop: 26 }}>
          {Array.from({ length: maxI + 1 }).map((_, idx) => (
            <button key={idx} onClick={() => go(idx)} aria-label={`Vai a ${idx + 1}`}
              style={{ width: idx === i ? 24 : 8, height: 8, borderRadius: 50, border: 'none', cursor: 'pointer', padding: 0, background: idx === i ? primary : '#d5d5dd', transition: 'width 0.3s, background 0.3s' }} />
          ))}
        </div>
      )}
    </>
  )
}

// Un riquadro che compare sopra la pagina dopo qualche secondo. Sul sito non
// occupa posto: aspetta il suo tempo, aspetta che il banner dei cookie abbia
// avuto risposta (due riquadri insieme sono un muro) e a chi l'ha già visto
// non si ripresenta per i giorni scelti. Dentro l'editor visuale sta fermo
// nella pagina, così si vede e ci si scrive.
//
// Tempi e giorni sono cataloghi chiusi: un valore diverso torna al predefinito.
const POPUP_DOPO = [0, 3, 5, 10, 20, 30, 60]
const POPUP_GIORNI = [0, 1, 7, 30]
function improntaTesto(s) {
  let h = 5381
  for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0
  return h.toString(36)
}
function Popup({ block, primary, heading, siteHref, nellEditor, lang }) {
  const d = block.data || {}
  const [aperto, setAperto] = useState(false)
  const pulsanteChiudi = useRef(null)
  const dopo = POPUP_DOPO.includes(d.dopo) ? d.dopo : 5
  const giorni = POPUP_GIORNI.includes(d.giorni) ? d.giorni : 7
  // Un messaggio nuovo è un popup nuovo: chi aveva visto quello di prima lo rivede.
  const chiave = `popup_visto_${block.id}_${improntaTesto(`${d.title || ''}|${d.text || ''}|${d.button_url || ''}`)}`

  useEffect(() => {
    if (nellEditor) return
    // Nell'anteprima del pannello compare ogni volta: lì serve a guardarlo.
    const anteprima = window.parent !== window
    if (!anteprima) {
      try {
        if (giorni === 0 ? sessionStorage.getItem(chiave) === '1' : Date.now() - (Number(localStorage.getItem(chiave)) || 0) < giorni * 86400000) return
      } catch {}
    }
    let timer
    const prova = () => {
      // Non sopra il banner dei cookie, né sopra una foto aperta o un altro popup.
      if (document.querySelector('[data-cookie-banner], [data-foto-aperta], [data-popup-aperto]')) { timer = setTimeout(prova, 1000); return }
      if (!anteprima) { try { giorni === 0 ? sessionStorage.setItem(chiave, '1') : localStorage.setItem(chiave, String(Date.now())) } catch {} }
      setAperto(true)
    }
    timer = setTimeout(prova, dopo * 1000)
    return () => clearTimeout(timer)
  }, [nellEditor, chiave, dopo, giorni])

  useEffect(() => {
    if (!aperto) return
    const tasti = e => { if (e.key === 'Escape') setAperto(false) }
    const prima = document.activeElement
    const scorrimento = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', tasti)
    pulsanteChiudi.current?.focus()
    return () => { window.removeEventListener('keydown', tasti); document.body.style.overflow = scorrimento; prima?.focus?.({ preventScroll: true }) }
  }, [aperto])

  // Il riquadro ha colori suoi, fissi: deve leggersi su qualunque sito, chiaro o scuro.
  const riquadro = (
    <div data-popup style={{ background: '#ffffff', borderRadius: 18, overflow: 'hidden', width: '100%', maxWidth: 460, boxShadow: '0 24px 80px rgba(0,0,0,0.35)', textAlign: 'center' }}>
      {d.image_url && <img src={d.image_url} alt="" style={{ width: '100%', aspectRatio: '16 / 9', objectFit: 'cover', display: 'block' }} />}
      {(d.title || d.text || (d.button_text && d.button_url)) && (
        <div style={{ padding: '28px 26px 30px' }}>
          {d.title && <div style={{ fontFamily: heading, fontSize: 'clamp(22px,4vw,28px)', fontWeight: 700, lineHeight: 1.2, color: '#1a1a2e', overflowWrap: 'anywhere' }} {...ricco(d.title)} />}
          {d.text && <p style={{ margin: d.title ? '12px 0 0' : 0, fontSize: 15.5, lineHeight: 1.65, color: '#4a4a57', whiteSpace: 'pre-line', overflowWrap: 'anywhere' }} {...ricco(d.text)} />}
          {d.button_text && d.button_url && (
            <a href={siteHref(d.button_url)} style={{ display: 'inline-block', marginTop: 22, padding: '13px 30px', borderRadius: 50, background: primary, color: readableOn('#ffffff', primary, '#1a1a2e'), fontWeight: 700, fontSize: 15, textDecoration: 'none' }}>{d.button_text}</a>
          )}
        </div>
      )}
    </div>
  )

  if (nellEditor) return (
    <section style={{ padding: '36px 0', background: 'var(--sup-2)' }}>
      <div className="lbr-section" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
        <div style={{ fontSize: 12.5, color: 'var(--txt-tenue)', textAlign: 'center', lineHeight: 1.5 }}>
          Sul sito questo riquadro non sta qui: compare sopra la pagina {dopo ? `dopo ${dopo} secondi` : 'appena si apre'}.
        </div>
        {riquadro}
      </div>
    </section>
  )
  if (!aperto) return null
  return createPortal(
    <div data-popup-aperto role="dialog" aria-modal="true" aria-label={String(d.title || '').replace(/<[^>]*>/g, '').slice(0, 120) || (lang === 'en' ? 'Notice' : 'Avviso')}
      onClick={() => setAperto(false)}
      style={{ position: 'fixed', inset: 0, zIndex: 99990, background: 'rgba(10,10,20,0.6)', display: 'flex', padding: 16, overflowY: 'auto' }}>
      <div onClick={e => e.stopPropagation()} style={{ position: 'relative', width: '100%', maxWidth: 460, margin: 'auto' }}>
        {riquadro}
        <button ref={pulsanteChiudi} type="button" aria-label={lang === 'en' ? 'Close' : 'Chiudi'} onClick={() => setAperto(false)}
          style={{ position: 'absolute', top: 10, right: 10, width: 36, height: 36, borderRadius: '50%', border: 'none', background: 'rgba(255,255,255,0.94)', color: '#1a1a2e', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0, boxShadow: '0 1px 6px rgba(0,0,0,0.25)' }}>
          <X size={18} strokeWidth={1.5} />
        </button>
      </div>
    </div>,
    document.body
  )
}

// Una pagina senza copertina non ha un titolo principale: i blocchi scrivono i
// loro titoli come H2. Il primo titolo di sezione che si incontra diventa
// allora l'H1 — stesso aspetto (lo stile è scritto sull'elemento), ruolo
// diverso: è quello che dice a un motore di ricerca di cosa parla la pagina.
// Si guarda solo dentro gli elementi semplici: un componente è una scatola chiusa.
function promuoviPrimoTitolo(el) {
  if (!isValidElement(el)) return { el, fatto: false }
  if (el.type === 'h2') return { el: createElement('h1', { ...el.props, key: el.key }), fatto: true }
  if (typeof el.type !== 'string' && el.type !== Fragment) return { el, fatto: false }
  const figli = el.props.children
  if (figli == null || typeof figli === 'string') return { el, fatto: false }
  const lista = Array.isArray(figli) ? figli : [figli]
  let fatto = false
  const nuovi = lista.map(figlio => {
    if (fatto) return figlio
    if (Array.isArray(figlio)) return figlio.map(x => { if (fatto) return x; const r = promuoviPrimoTitolo(x); fatto = r.fatto; return r.el })
    const r = promuoviPrimoTitolo(figlio); fatto = r.fatto; return r.el
  })
  return fatto ? { el: cloneElement(el, undefined, ...nuovi), fatto } : { el, fatto }
}

function Carousel({ block, primary, heading, siteHref = (u) => u || '#', id, className, style, children }) {
  const d = block.data || {}
  const items = (d.items || []).filter(it => it.image_url || it.title || it.text)
  const cfgPv = Math.min(Math.max(parseInt(d.per_view) || 3, 1), 4)
  if (!items.length) return null

  return (
    <section id={id} className={className} style={{ padding: '72px 0', background: 'var(--sup)', ...style }}>
      {children}
      <div className="lbr-section">
        {d.titolo && <h2 style={{ fontFamily: heading, fontSize: 'clamp(26px,4vw,40px)', fontWeight: 700, textAlign: 'center', color: 'var(--txt)', marginBottom: 44 }} {...ricco(d.titolo)} />}
        <Scorrimento
          visibili={{ telefono: 1, tablet: Math.min(2, cfgPv), computer: cfgPv }}
          autoplay={d.autoplay !== false} intervallo={d.interval}
          frecce={d.show_arrows !== false} puntini={d.show_dots !== false} primary={primary}
          schede={items.map(it => ({ key: it.id, nodo: (
            <div style={{ background: 'var(--sup-2)', border: '1px solid var(--bordo)', borderRadius: 16, overflow: 'hidden', height: '100%' }}>
              {it.image_url && <img src={it.image_url} alt={it.title || ''} loading="lazy" style={{ width: '100%', aspectRatio: rapportoOppure(d.formato, '4 / 3'), objectFit: 'cover', objectPosition: focalValido(it.image_focal) || 'center', display: 'block' }} />}
              {(it.title || it.text || (it.button_label && it.button_url)) && (
                <div style={{ padding: 22 }}>
                  {it.title && <h3 style={{ fontFamily: heading, fontSize: 19, fontWeight: 700, color: 'var(--txt)', margin: '0 0 8px' }} {...ricco(it.title)} />}
                  {it.text && <p style={{ fontSize: 14, color: 'var(--txt-tenue)', lineHeight: 1.6, margin: 0 }} {...ricco(it.text)} />}
                  {it.button_label && it.button_url && <a href={siteHref(it.button_url)} style={{ display: 'inline-block', marginTop: 14, color: tinta(primary), fontWeight: 700, fontSize: 14, textDecoration: 'none' }}>{it.button_label} →</a>}
                </div>
              )}
            </div>
          ) }))}
        />
      </div>
    </section>
  )
}

// Numero animato 0→valore quando entra in viewport. SSR-safe: parte dal valore
// reale, anima solo lato client; a fine animazione ripristina la stringa esatta.
function CountUp({ value, style }) {
  const ref = useRef(null)
  const [disp, setDisp] = useState(value)
  useEffect(() => {
    const el = ref.current; if (!el) return
    const m = String(value).trim().match(/^(\D*?)([\d.,]+)(\D*)$/)
    if (!m) { setDisp(value); return }
    const [, prefix, core, suffix] = m
    let target, decimals = 0, decSep = '.', thousands = false
    if (/^\d{1,3}([.,]\d{3})+$/.test(core)) { thousands = true; target = parseInt(core.replace(/[.,]/g, ''), 10) }
    else if (/^\d+[.,]\d+$/.test(core)) { decSep = core.includes(',') ? ',' : '.'; decimals = core.split(/[.,]/)[1].length; target = parseFloat(core.replace(',', '.')) }
    else { target = parseInt(core.replace(/\D/g, ''), 10) }
    if (!isFinite(target)) { setDisp(value); return }
    const fmt = n => {
      const body = decimals ? n.toFixed(decimals).replace('.', decSep) : thousands ? Math.round(n).toLocaleString('it-IT') : String(Math.round(n))
      return prefix + body + suffix
    }
    let raf, io, done = false
    setDisp(fmt(0))
    const run = () => {
      const dur = 1200, t0 = performance.now()
      const step = now => {
        const p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 3)
        if (p < 1) { setDisp(fmt(target * e)); raf = requestAnimationFrame(step) } else setDisp(value)
      }
      raf = requestAnimationFrame(step)
    }
    if (!('IntersectionObserver' in window)) { setDisp(value); return }
    io = new IntersectionObserver(ents => { if (ents[0].isIntersecting && !done) { done = true; run(); io.disconnect() } }, { threshold: 0.3 })
    io.observe(el)
    return () => { if (io) io.disconnect(); if (raf) cancelAnimationFrame(raf) }
  }, [value])
  return <div ref={ref} style={style}>{disp}</div>
}

// Confronto prima/dopo con maniglia trascinabile (clip-path).
function BeforeAfter({ block, primary, heading, id, className, style, children }) {
  const d = block.data || {}
  const [pos, setPos] = useState(50)
  const ref = useRef(null)
  if (!d.before_url || !d.after_url) return null
  const move = x => { const r = ref.current?.getBoundingClientRect(); if (r) setPos(Math.max(0, Math.min(100, ((x - r.left) / r.width) * 100))) }
  return (
    <section id={id} className={className} style={{ padding: '72px 0', background: 'var(--sup)', ...style }}>
      {children}
      <div className="lbr-section">
        {/* Titolo e testo stanno nel blocco, non in un blocco a parte: compaiono solo
            insieme alle due foto, invece di restare un titolo con niente sotto. */}
        {d.titolo && <h2 style={{ fontFamily: heading, fontSize: 'clamp(26px,4vw,42px)', fontWeight: 700, textAlign: 'center', color: 'var(--txt)', margin: '0 auto', maxWidth: 860, marginBottom: d.sottotitolo ? 14 : 36 }} {...ricco(d.titolo)} />}
        {d.sottotitolo && <p style={{ textAlign: 'center', color: 'var(--txt-medio)', fontSize: 17, lineHeight: 1.6, maxWidth: 680, margin: '0 auto 36px' }} {...ricco(d.sottotitolo)} />}
        <div ref={ref} style={{ position: 'relative', width: '100%', aspectRatio: '16/9', overflow: 'hidden', borderRadius: 16, userSelect: 'none', touchAction: 'none', cursor: 'ew-resize' }}
          onMouseDown={e => move(e.clientX)} onMouseMove={e => e.buttons === 1 && move(e.clientX)}
          onTouchStart={e => move(e.touches[0].clientX)} onTouchMove={e => move(e.touches[0].clientX)}>
          <img src={d.after_url} alt={d.after_label || ''} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
          <img src={d.before_url} alt={d.before_label || ''} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', clipPath: `inset(0 ${100 - pos}% 0 0)` }} />
          {d.before_label && <span style={{ position: 'absolute', top: 12, left: 12, background: 'rgba(0,0,0,0.6)', color: '#fff', fontSize: 12, padding: '4px 10px', borderRadius: 20 }} {...ricco(d.before_label)} />}
          {d.after_label && <span style={{ position: 'absolute', top: 12, right: 12, background: 'rgba(0,0,0,0.6)', color: '#fff', fontSize: 12, padding: '4px 10px', borderRadius: 20 }} {...ricco(d.after_label)} />}
          <div style={{ position: 'absolute', top: 0, bottom: 0, left: `${pos}%`, width: 2, background: 'var(--sup)', transform: 'translateX(-1px)', boxShadow: '0 0 8px rgba(0,0,0,0.4)' }}>
            <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 38, height: 38, borderRadius: '50%', background: 'var(--sup)', boxShadow: '0 2px 8px rgba(0,0,0,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: `var(--segni, ${tinta(primary)})` }}>
              <ChevronLeft size={14} strokeWidth={2} style={{ marginRight: -4 }} /><ChevronRight size={14} strokeWidth={2} style={{ marginLeft: -4 }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// Conto alla rovescia. Gate su mount per evitare mismatch di idratazione (ora server≠client).
function Countdown({ block, primary, heading, inverted, id, className, style, children }) {
  const d = block.data || {}
  const [mounted, setMounted] = useState(false)
  const [now, setNow] = useState(0)
  useEffect(() => {
    setMounted(true); setNow(Date.now())
    const t = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(t)
  }, [])
  if (!d.target) return null
  const diff = new Date(d.target).getTime() - now
  const done = mounted && diff <= 0
  const s = Math.max(0, Math.floor(diff / 1000))
  const dd = Math.floor(s / 86400), hh = Math.floor((s % 86400) / 3600), mm = Math.floor((s % 3600) / 60), ss = s % 60
  // Su una sezione scura o del colore del sito le cifre nel colore del sito sparirebbero.
  const cifra = inverted ? '#ffffff' : primary
  const cell = (n, l) => (
    <div style={{ textAlign: 'center', minWidth: 70 }}>
      <div style={{ fontFamily: heading, fontSize: 'clamp(32px,5vw,52px)', fontWeight: 700, color: cifra, lineHeight: 1 }}>{mounted ? String(n).padStart(2, '0') : '—'}</div>
      <div style={{ fontSize: 12, color: 'var(--txt-tenue)', textTransform: 'uppercase', letterSpacing: 1, marginTop: 6 }}>{l}</div>
    </div>
  )
  return (
    <section id={id} className={className} style={{ padding: '72px 0', background: 'var(--sup)', ...style }}>
      {children}
      <div className="lbr-section" style={{ textAlign: 'center' }}>
        {d.titolo && <h2 style={{ fontFamily: heading, fontSize: 'clamp(24px,3.5vw,38px)', fontWeight: 700, color: 'var(--txt)', marginBottom: d.sottotitolo ? 8 : 32 }} {...ricco(d.titolo)} />}
        {d.sottotitolo && <p style={{ color: 'var(--txt-tenue)', marginBottom: 32, fontSize: 15 }} {...ricco(d.sottotitolo)} />}
        {done
          ? <p style={{ fontSize: 20, fontWeight: 700, color: cifra }}>È arrivato il momento!</p>
          : <div style={{ display: 'flex', gap: 24, justifyContent: 'center', flexWrap: 'wrap' }}>{cell(dd, 'giorni')}{cell(hh, 'ore')}{cell(mm, 'min')}{cell(ss, 'sec')}</div>}
      </div>
    </section>
  )
}

// Form lead del dettaglio vetrina → CRM contatti via /api/guest/contact
// (stesso percorso dei contatti del sito: upsert in `contatti`, tag 'vetrina',
// notifica al titolare, automazione nuovo_contatto). Il progetto finisce nella nota.
// Un solo modulo per le richieste che arrivano dal sito: il dettaglio di un
// prodotto in vetrina e quello di un'offerta chiedono la stessa cosa — chi sei,
// come ti richiamo — e la portano nello stesso posto, i contatti del cliente.
// `source` ed `etichetta` sono l'unica differenza, e restano parametri.
function VetrinaLeadForm({ entity, entityType, projectTitle, primary, privacyUrl, successText, source = 'vetrina', etichetta = 'Interesse progetto' }) {
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [messaggio, setMessaggio] = useState('')
  const [privacy, setPrivacy] = useState(false)
  const [state, setState] = useState('idle')
  const [turnstileToken, setTurnstileToken] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    if (!privacy) return
    setState('loading')
    const message = `[${etichetta}: ${projectTitle || ''}]${messaggio.trim() ? `\n${messaggio.trim()}` : ''}`
    try {
      const r = await guestFetch('/api/guest/contact', {
        method: 'POST',
        body: JSON.stringify({ entity_tipo: entityType, entity_id: entity?.id, source, source_name: projectTitle, name: nome, email, message, turnstileToken }),
      })
      if (r?.error) throw new Error(r.error)
      setState('done')
    } catch { setState('error') }
  }

  if (state === 'done') return <p style={{ color: '#7ee787', fontWeight: 600, textAlign: 'center', margin: 0 }}>{successText || 'Richiesta inviata ✓ Ti ricontattiamo a breve.'}</p>

  const inp = { width: '100%', padding: '12px 16px', borderRadius: 10, border: 'none', fontSize: 15, outline: 'none', boxSizing: 'border-box' }
  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 10, maxWidth: 460, margin: '0 auto' }}>
      <input required value={nome} onChange={e => setNome(e.target.value)} placeholder="Nome e cognome" style={inp} />
      <input type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" style={inp} />
      <textarea value={messaggio} onChange={e => setMessaggio(e.target.value)} placeholder="Messaggio (opzionale)" rows={2} style={{ ...inp, resize: 'vertical' }} />
      <label style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: 12, color: 'rgba(255,255,255,0.7)', cursor: 'pointer' }}>
        <input type="checkbox" checked={privacy} onChange={e => setPrivacy(e.target.checked)} style={{ marginTop: 2, flexShrink: 0 }} />
        <span>Acconsento al trattamento dei dati secondo la <a href={privacyUrl} style={{ color: tinta(primary) }}>privacy policy</a></span>
      </label>
      <Turnstile onToken={setTurnstileToken} />
      <button type="submit" disabled={!privacy || state === 'loading'}
        style={{ padding: '13px', borderRadius: 50, background: privacy ? primary : '#555', color: '#fff', border: 'none', cursor: privacy ? 'pointer' : 'not-allowed', fontWeight: 700, fontSize: 15 }}>
        {state === 'loading' ? 'Invio...' : 'Invia richiesta'}
      </button>
      {state === 'error' && <p style={{ color: '#ff9b9b', fontSize: 13, textAlign: 'center', margin: 0 }}>Errore nell'invio. Riprova.</p>}
    </form>
  )
}

export default function LandingBlockRenderer({ blocks: blocchiSalvati, entity, entityType, mini, primary, secondary, heading, body, slug, privacyUrl, aziendaId, lang = 'it', base, eventiIniziali = null }) {
  // Dentro il riquadro dell'editor la pagina mostra i blocchi come sono in
  // quel momento, prima di «Salva». Li accetta SOLO dal pannello che la
  // incornicia (stessa origine, finestra madre) e solo se sono per questa
  // pagina: aperta da sola, o da chiunque altro, non ascolta nessuno.
  const [blocchiAnteprima, setBlocchiAnteprima] = useState(null)
  // L'editor visuale del pannello: quale sezione è scelta e a che scala è
  // mostrato il riquadro. Arriva con lo stesso messaggio, dalle stesse mani.
  const [editor, setEditor] = useState(null)
  // La foto di una galleria aperta a tutto schermo: l'elenco a cui appartiene e a quale siamo.
  const [fotoGrande, setFotoGrande] = useState(null)
  // Dentro l'editor un clic su una foto la sceglie: lì non si ingrandisce.
  const ingrandisci = (foto, i) => editor ? {} : siIngrandisce(() => setFotoGrande({ foto, i }))
  useEffect(() => {
    if (window.parent === window) return
    const ascolta = e => {
      if (e.origin !== window.location.origin || e.source !== window.parent) return
      const m = e.data
      if (m?.tipo !== 'oltrenova:anteprima-blocchi' || !Array.isArray(m.blocks)) return
      if (m.percorso !== window.location.pathname.replace(/\/$/, '')) return
      if (m.visuale !== true) { setBlocchiAnteprima(m.blocks); setEditor(null); return }
      // Nell'editor visuale si disegna SUBITO, dentro questo stesso istante: nel
      // campo in cui si scrive vale il testo che c'è sulla pagina adesso, e se
      // il disegno arrivasse un attimo dopo le lettere battute nel frattempo
      // verrebbero riscritte con quelle di prima.
      flushSync(() => {
        setBlocchiAnteprima(conLaScritturaInCorso(m.blocks))
        setEditor({
          selezionato: typeof m.selezionato === 'string' ? m.selezionato : null, scala: Number(m.scala) > 0.1 && Number(m.scala) <= 1 ? Number(m.scala) : 1,
          // Il punto scelto col «+» (prima di quale sezione; null = in fondo) e a che punto è la richiesta all'AI.
          punto: m.punto && typeof m.punto === 'object' ? { prima: typeof m.punto.prima === 'string' ? m.punto.prima : null } : null,
          // Da telefono la pagina serve solo a scegliere: si modifica dalla scheda del pannello.
          telefono: m.telefono === true,
          ai: m.ai?.lavora === true ? { lavora: true } : typeof m.ai?.errore === 'string' ? { errore: m.ai.errore.slice(0, 300) } : null,
        })
      })
    }
    window.addEventListener('message', ascolta)
    // Dice al pannello che ora può mandarli (la pagina ha finito di caricarsi).
    try { window.parent.postMessage({ tipo: 'oltrenova:anteprima-pronta' }, window.location.origin) } catch {}
    return () => window.removeEventListener('message', ascolta)
  }, [])
  const blocks = blocchiAnteprima || blocchiSalvati
  useEditorNelRiquadro(editor, blocks, setBlocchiAnteprima)

  const [faqOpen, setFaqOpen] = useState({})
  // Quale linguetta è aperta, blocco per blocco (senza scelta: la prima).
  const [linguetta, setLinguetta] = useState({})
  // Arrivano già dal server quando la pagina ha un blocco che li mostra
  // (`eventiIniziali`); il browser li richiede comunque, per averli freschi.
  const [eventi, setEventi] = useState(eventiIniziali?.prossimi || [])
  const [eventiPassati, setEventiPassati] = useState(eventiIniziali?.passati || [])
  // La pagina aperta degli eventi passati, blocco per blocco (senza scelta: la prima).
  const [paginaPassati, setPaginaPassati] = useState({})
  const [articoli, setArticoli] = useState([])
  const [prodottiShop, setProdottiShop] = useState([])
  // I prodotti si chiedono solo se sulla pagina c'è un blocco Shop.
  const vuoleShop = (blocks || []).some(b => b?.type === 'shop')
  // Gli eventi conclusi si chiedono solo se un blocco eventi li mostra: è il
  // predefinito, e si spengono dal blocco.
  const vuolePassati = (blocks || []).some(b => b?.type === 'eventi' && (b.data?.solo_passati === true || b.data?.mostra_passati !== false))

  const sec = secondary || primary   // colore accento; default = primario
  const sitoScuro = eScuro(resolveSiteTheme(entity).bgColor)
  const sections = mini.sections || {}
  const animRef = useRef(null)

  // Reveal soft allo scroll. SSR-safe: la classe .lbr-anim (che nasconde) la aggiunge
  // il JS → senza JS tutto resta visibile. I blocchi già a schermo si mostrano subito
  // (niente flash); gli altri sfumano quando entrano in viewport.
  useEffect(() => {
    const root = animRef.current
    if (!root) return
    root.classList.add('lbr-anim')
    const els = [...root.querySelectorAll('.lbr-reveal')]
    const vh = window.innerHeight || 800
    els.forEach(e => { if (e.getBoundingClientRect().top < vh * 0.9) e.classList.add('in') })
    if (!('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('in')); return }
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target) } })
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.05 })
    els.forEach(e => { if (!e.classList.contains('in')) io.observe(e) })
    return () => io.disconnect()
    // eventi/articoli si caricano async: quando arrivano, i loro blocchi compaiono
    // DOPO il primo setup → vanno ri-scansionati o restano invisibili (opacity:0).
  }, [blocks, eventi.length, eventiPassati.length, articoli.length, prodottiShop.length])
  // Base dei link interni, lingua/dominio-aware (dal chiamante via entityBasePath).
  // Fallback all'URL canonico se non fornita (es. anteprima template in admin).
  const linkBase = base != null ? base : (entityType === 'struttura' ? `/s/${slug}` : entityType === 'ristorante' ? `/r/${slug}` : `/a/${slug}`)
  const homeUrl = linkBase || '/'
  // Riscrive un URL salvato in un blocco sulla base corrente: solo i link interni
  // all'entità (path assoluto /s|/r|/a/…, anche con prefisso /en) vengono rimappati,
  // così restano coerenti su /en e domini custom. Esterni e altri path invariati.
  function siteHref(u) {
    if (typeof u !== 'string' || !u) return u
    const m = u.match(/^(?:\/en)?\/(?:s|r|a)\/[^/?#]+(.*)$/)
    if (m) return (linkBase + m[1]) || '/'
    // Esterni/altri: sanitizza (blocca javascript:/data: → XSS stored da URL salvati nei blocchi).
    return safeUrl(u) || '#'
  }

  useEffect(() => {
    if (!entity?.id) return
    guestFetch(`/api/guest/eventi?entity_tipo=${entityType}&entity_id=${entity.id}&lang=${lang}`)
      // Tutti: quanti mostrarne lo decide il blocco («Quanti elementi»), e il
      // sottotitolo li conta — tagliati qui, diceva «6 in programma» con sette.
      .then(d => Array.isArray(d) && setEventi(d)).catch(() => {})
    guestFetch(`/api/blog/public?azienda_id=${aziendaId}&entity_tipo=${entityType}&entity_id=${entity.id}&limit=6`)
      .then(d => Array.isArray(d) && setArticoli(d)).catch(() => {})
  }, [entity?.id, lang])

  useEffect(() => {
    if (!aziendaId || !vuoleShop) { setProdottiShop([]); return }
    guestFetch(`/api/shop/public/${aziendaId}/prodotti`)
      .then(d => Array.isArray(d) && setProdottiShop(d)).catch(() => {})
  }, [aziendaId, vuoleShop])

  useEffect(() => {
    if (!entity?.id || !vuolePassati) { setEventiPassati([]); return }
    guestFetch(`/api/guest/eventi?entity_tipo=${entityType}&entity_id=${entity.id}&quando=passati&lang=${lang}`)
      .then(d => Array.isArray(d) && setEventiPassati(d)).catch(() => {})
  }, [entity?.id, lang, vuolePassati])

  // La scheda di un evento, in programma o concluso. Funzione normale e non
  // componente: definito qui dentro, un componente si rimonterebbe a ogni render.
  // `rapporto` = la forma della locandina quando la decide il blocco; senza,
  // la fascia di sempre dell'elenco. `soloLocandina` = niente testi sotto: per
  // le locandine che hanno già tutto scritto sopra (senza foto resta la scheda intera).
  function renderEventoCard(ev, concluso, { rapporto = null, soloLocandina = false } = {}) {
    // Il giorno nel fuso dell'evento: una serata che comincia a mezzanotte
    // cambierebbe data a seconda di dove si trova chi guarda.
    const dateStr = oraLocale(ev.date_start, ev.fuso, {
      day: '2-digit', month: 'long', year: 'numeric', hour: undefined, minute: undefined,
      locale: lang === 'en' ? 'en-GB' : 'it-IT',
    })
    const prezzo = concluso ? null : prezzoDaMostrare(ev, { gratuito: tr('free', lang), da: lang === 'en' ? 'from' : 'da' })
    // L'indirizzo parlante quando c'è: è quello che finisce nei risultati di
    // ricerca e nei link condivisi. L'id resta come ripiego.
    if (soloLocandina && ev.cover_url) return (
      <a key={ev.id} href={`/eventi/${ev.slug || ev.id}?back=${encodeURIComponent(homeUrl)}`} aria-label={`${ev.title} — ${dateStr}`} style={{ display: 'block', borderRadius: 14, overflow: 'hidden', boxShadow: '0 2px 12px rgba(0,0,0,0.08)', border: '1px solid var(--bordo)' }}>
        <img src={ev.cover_url} alt={`${ev.title} — ${dateStr}`} draggable={false} style={{ width: '100%', aspectRatio: rapporto || '4 / 5', objectFit: 'cover', objectPosition: ev.cover_focal || 'center', display: 'block' }} />
      </a>
    )
    return (
      <a key={ev.id} href={`/eventi/${ev.slug || ev.id}?back=${encodeURIComponent(homeUrl)}`} style={{ background: 'var(--sup-2)', borderRadius: 14, overflow: 'hidden', boxShadow: '0 2px 12px rgba(0,0,0,0.06)', display: 'block', textDecoration: 'none', color: 'inherit', border: '1px solid var(--bordo)', height: rapporto ? '100%' : undefined, boxSizing: 'border-box' }}>
        {ev.cover_url
          ? <img src={ev.cover_url} alt={ev.title} draggable={rapporto ? false : undefined} style={{ width: '100%', height: rapporto ? undefined : 180, aspectRatio: rapporto || undefined, objectFit: 'cover', objectPosition: ev.cover_focal || 'center', display: 'block', filter: concluso ? 'grayscale(0.4)' : undefined }} />
          : <div style={{ height: rapporto ? undefined : 100, aspectRatio: rapporto || undefined, background: `${primary}18`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Calendar size={36} strokeWidth={1.5} color={`var(--icon-color, ${primary})`} /></div>
        }
        <div style={{ padding: '16px 18px' }}>
          <div style={{ fontWeight: 700, fontSize: 15, color: 'var(--txt)', marginBottom: 8 }} {...ricco(ev.title)} />
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 8 }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, color: 'var(--txt-tenue)' }}><Calendar size={12} strokeWidth={1.5} color={`var(--icon-color, ${primary})`} />{dateStr}</span>
            {ev.location && <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, color: 'var(--txt-tenue)' }}><MapPin size={12} strokeWidth={1.5} color={`var(--icon-color, ${primary})`} />{ev.location}</span>}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 8 }}>
            {concluso
              ? <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--txt-tenue)', background: '#eee', borderRadius: 20, padding: '3px 10px' }}>{tr('event_ended', lang)}</span>
              : prezzo && <span style={{ fontSize: 18, fontWeight: 800, color: tinta(primary) }}>{prezzo}</span>}
            <span style={{ fontSize: 13, fontWeight: 700, color: concluso ? 'var(--txt-tenue)' : tinta(primary) }}>{tr(concluso ? 'details_arrow' : 'book_arrow', lang)}</span>
          </div>
        </div>
      </a>
    )
  }

  // `prossimo` = il blocco che viene dopo. Serve al separatore a forma, che è
  // il bordo superiore della sezione seguente e ne prende il colore.
  function renderBlock(block, inverted = false, prossimo = null) {
    const d = block.data || {}
    // Colori adattivi allo sfondo di sezione (scuro/immagine → testo chiaro).
    // `inverted` = questo blocco ha uno sfondo scuro suo. Senza, il colore lo
    // dà la superficie della pagina: su un sito con fondo scuro un titolo
    // «#1a1a2e» spariva dentro il fondo (visto sul template Notte).
    const cTitle = inverted ? '#ffffff' : 'var(--txt)'
    const cBody  = inverted ? 'var(--txt-medio)' : null   // null = usa il colore nativo del blocco; con sfondo, quello della sezione (variabiliSezione)
    switch (block.type) {

      case 'hero': {
        const heightMap = { full: '100vh', large: '85vh', medium: '65vh', compatta: '46vh' }
        const h = heightMap[d.height || 'large'] || '85vh'
        const bgImg = d.bg_image_url || entity.cover_url
        const focal = d.focal || 'center'
        // Due impaginazioni oltre a quella di sempre (la foto a tutto schermo).
        // Senza `layout` la copertina resta com'è: i siti online non cambiano.
        const pulsanti = (chiaro, riga) => (
          <div className={riga ? 'lbr-riga' : undefined} style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginTop: 34 }}>
            {d.cta1_text && d.cta1_url && (
              <a href={siteHref(d.cta1_url)} style={{ display: 'inline-block', padding: '16px 34px', background: primary, color: readableOn('#ffffff', primary, '#1a1a2e'), borderRadius: 50, fontWeight: 700, fontSize: 16, textDecoration: 'none', boxShadow: `0 10px 30px ${primary}55` }}>{d.cta1_text}</a>
            )}
            {d.cta2_text && d.cta2_url && (
              <a href={siteHref(d.cta2_url)} style={{ display: 'inline-block', padding: '16px 30px', borderRadius: 50, fontWeight: 600, fontSize: 16, textDecoration: 'none', color: chiaro ? '#fff' : 'var(--txt)', border: `1.5px solid ${chiaro ? 'rgba(255,255,255,0.35)' : 'var(--bordo)'}` }}>{d.cta2_text}</a>
            )}
          </div>
        )
        const occhiello = (chiaro) => d.occhiello ? (
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 9, padding: '7px 15px 7px 12px', borderRadius: 50, fontSize: 12.5, fontWeight: 600, letterSpacing: 0.4, marginBottom: 26, color: chiaro ? 'rgba(255,255,255,0.9)' : 'var(--txt-medio)', border: `1px solid ${chiaro ? 'rgba(255,255,255,0.22)' : 'var(--bordo)'}`, background: chiaro ? 'rgba(255,255,255,0.06)' : 'var(--sup-2)' }}>
            <span aria-hidden="true" style={{ width: 7, height: 7, borderRadius: '50%', background: chiaro ? sec : primary, boxShadow: `0 0 0 4px ${chiaro ? sec : primary}33` }} />
            <span>{d.occhiello}</span>
          </div>
        ) : null
        // Il logo in cima alla copertina (`d.logo`), per le pagine senza intestazione
        // (le landing): su fondo scuro la versione per i fondi scuri, se c'è.
        const logoCopertina = (scuro, centro) => {
          const src = d.logo ? logoForBackground(entity, scuro) : null
          return src ? <img src={src} alt={entity?.name || ''} style={{ display: 'block', height: 'clamp(44px,6vw,64px)', width: 'auto', maxWidth: 260, objectFit: 'contain', marginBottom: 28, ...(centro ? { marginLeft: 'auto', marginRight: 'auto' } : {}) }} /> : null
        }

        // «Solo titolo»: parole enormi su un fondo scuro con due luci del colore del sito.
        if (d.layout === 'tipo') return (
          <section key={block.id} style={{ position: 'relative', minHeight: h, display: 'flex', alignItems: 'center', background: '#0a0a12', overflow: 'hidden' }}>
            <div aria-hidden="true" style={{ position: 'absolute', inset: 0, background: `radial-gradient(48% 60% at 12% 18%, ${primary}66 0%, ${primary}00 70%), radial-gradient(42% 55% at 92% 88%, ${sec}55 0%, ${sec}00 70%)` }} />
            <div aria-hidden="true" style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)', backgroundSize: '72px 72px', WebkitMaskImage: 'radial-gradient(75% 75% at 50% 40%, #000 0%, transparent 100%)', maskImage: 'radial-gradient(75% 75% at 50% 40%, #000 0%, transparent 100%)' }} />
            <div className="lbr-section lbr-hero-tipo" style={{ position: 'relative', zIndex: 1, width: '100%', padding: '120px 24px 96px', boxSizing: 'border-box' }}>
              {logoCopertina(true, block.style?.align === 'center')}
              {occhiello(true)}
              {d.title && <h1 style={{ fontFamily: heading, fontSize: 'clamp(42px,8.2vw,118px)', fontWeight: 700, color: '#fff', lineHeight: 0.98, letterSpacing: '-0.03em', margin: 0, maxWidth: 1000, overflowWrap: 'anywhere' }} {...ricco(d.title)} />}
              {d.tagline && <p style={{ fontSize: 'clamp(17px,2vw,22px)', color: 'rgba(255,255,255,0.74)', lineHeight: 1.55, maxWidth: 600, margin: '30px 0 0' }} {...ricco(d.tagline)} />}
              {pulsanti(true, true)}
            </div>
          </section>
        )

        // «Divisa»: il testo da una parte, la foto dall'altra, su un fondo chiaro
        // (o scuro, se il sito è scuro). Senza foto resta un riquadro del colore del sito.
        if (d.layout === 'split') return (
          <section key={block.id} style={{ position: 'relative', background: 'var(--sup)', overflow: 'hidden', padding: 'clamp(104px,14vh,160px) 0 clamp(56px,9vh,110px)' }}>
            <div aria-hidden="true" style={{ position: 'absolute', width: 680, height: 680, right: '-10%', top: '-22%', borderRadius: '50%', background: `radial-gradient(circle, ${primary}30 0%, ${primary}00 68%)`, pointerEvents: 'none' }} />
            <div className="lbr-section lbr-hero-split" style={{ position: 'relative' }}>
              <div style={{ minWidth: 0 }}>
                {logoCopertina(sitoScuro, false)}
                {occhiello(false)}
                {d.title && <h1 style={{ fontFamily: heading, fontSize: 'clamp(38px,5.4vw,72px)', fontWeight: 700, color: 'var(--txt)', lineHeight: 1.04, letterSpacing: '-0.02em', margin: 0, overflowWrap: 'anywhere' }} {...ricco(d.title)} />}
                {d.tagline && <p style={{ fontSize: 'clamp(16px,1.7vw,20px)', color: 'var(--txt-medio)', lineHeight: 1.6, maxWidth: 520, margin: '24px 0 0' }} {...ricco(d.tagline)} />}
                {pulsanti(false)}
              </div>
              <div style={{ position: 'relative', minWidth: 0 }}>
                <div aria-hidden="true" style={{ position: 'absolute', inset: '7% -5% -5% 9%', borderRadius: 34, background: `linear-gradient(135deg, ${primary} 0%, ${sec} 100%)`, opacity: 0.18, transform: 'rotate(3deg)' }} />
                {bgImg
                  ? <img src={bgImg} alt="" className="lbr-hero-split-foto" style={{ position: 'relative', width: '100%', objectFit: 'cover', objectPosition: focal, borderRadius: 28, boxShadow: '0 30px 80px rgba(0,0,0,0.2)', display: 'block' }} />
                  : <div aria-hidden="true" className="lbr-hero-split-foto" style={{ position: 'relative', width: '100%', borderRadius: 28, background: `linear-gradient(150deg, ${primary} 0%, ${sec} 100%)`, boxShadow: '0 30px 80px rgba(0,0,0,0.2)' }} />}
              </div>
            </div>
          </section>
        )
        return (
          <section key={block.id} style={{ position: 'relative', minHeight: h, display: 'flex', alignItems: 'center', justifyContent: 'center', background: (bgImg || d.bg_video) ? 'transparent' : `linear-gradient(135deg, #1a1a2e 0%, #0d1a2a 100%)`, overflow: 'hidden' }}>
            {d.bg_video
              ? <video src={d.bg_video} autoPlay muted loop playsInline poster={bgImg || undefined} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: focal }} />
              : bgImg && <img src={bgImg} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: focal }} />}
            <div style={{ position: 'absolute', inset: 0, background: `rgba(0,0,0,${d.overlay_opacity ?? 0.5})` }} />
            <div className="lbr-allinea" style={{ position: 'relative', zIndex: 1, textAlign: 'center', padding: '80px 24px', maxWidth: 860, margin: '0 auto', width: '100%' }}>
              {logoCopertina(true, true)}
              {d.title && <h1 style={{ fontFamily: heading, fontSize: 'clamp(36px,6vw,72px)', fontWeight: 700, color: '#fff', lineHeight: 1.1, marginBottom: 20 }} {...ricco(d.title)} />}
              {d.tagline && <p style={{ fontSize: 'clamp(16px,2.5vw,22px)', color: 'rgba(255,255,255,0.82)', lineHeight: 1.5, maxWidth: 640, margin: '0 auto 40px' }} {...ricco(d.tagline)} />}
              <div className="lbr-riga" style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap', marginTop: 8 }}>
                {d.cta1_text && d.cta1_url && (
                  <a href={siteHref(d.cta1_url)} style={{ display: 'inline-block', padding: '16px 36px', background: primary, color: readableOn('#ffffff', primary, '#1a1a2e'), borderRadius: 50, fontWeight: 700, fontSize: 17, textDecoration: 'none', boxShadow: '0 8px 32px rgba(0,0,0,0.2)' }}>{d.cta1_text}</a>
                )}
                {d.cta2_text && d.cta2_url && (
                  <a href={siteHref(d.cta2_url)} style={{ display: 'inline-block', padding: '16px 36px', background: 'rgba(255,255,255,0.15)', color: '#fff', borderRadius: 50, fontWeight: 600, fontSize: 17, textDecoration: 'none', border: '2px solid rgba(255,255,255,0.4)', backdropFilter: 'blur(10px)' }}>{d.cta2_text}</a>
                )}
              </div>
            </div>
          </section>
        )
      }

      case 'hero_slider':
        return <HeroSlider key={block.id} block={block} primary={primary} heading={heading} siteHref={siteHref} />

      case 'carosello':
        return <Carousel key={block.id} block={block} primary={primary} heading={heading} siteHref={siteHref} />

      case 'annuncio': {
        if (!d.text) return null
        const abg = d.bg === 'dark' ? '#14141f' : d.bg === 'secondary' ? sec : primary
        const atxt = readableOn('#ffffff', abg, '#1a1a2e')
        return (
          <section key={block.id} style={{ background: abg, color: atxt, padding: '11px 20px', textAlign: 'center', fontSize: 14 }}>
            <span {...ricco(d.text)} />
            {d.link_text && d.link_url && <a href={siteHref(d.link_url)} style={{ color: atxt, fontWeight: 700, marginLeft: 10, textDecoration: 'underline' }}>{d.link_text}</a>}
          </section>
        )
      }

      case 'divisore': {
        const sizeMap = { small: 32, medium: 64, large: 120 }
        const dh = sizeMap[d.size] || 64
        if (d.variant === 'line') return (
          <section key={block.id} style={{ padding: `${Math.round(dh / 2)}px 0` }}>
            <div className="lbr-section"><hr style={{ border: 0, borderTop: '1px solid var(--bordo)' }} /></div>
          </section>
        )
        if (d.variant === 'wave' || d.variant === 'diagonal') {
          // Un separatore a forma è il **bordo superiore della sezione che
          // viene dopo**: con un colore suo diventa un rettangolo capitato lì
          // per caso. ⛔ Il grigio era `#f4f4f7` fisso, pensato per una pagina
          // bianca: su un sito scuro Francesco si è trovato una **fascia
          // bianca** in mezzo alla pagina (metodotvb, 21/09/2026).
          const sotto = prossimo ? resolveBlockBg(prossimo.style, primary, sec).background : null
          const sottoSolido = typeof sotto === 'string' && sotto.startsWith('#') ? sotto : null
          const fill = d.color === 'dark' ? '#14141f'
            : d.color === 'primary' ? primary
            : d.color === 'secondary' ? sec
            : d.color === 'muted' ? 'var(--sup-2)'
            : sottoSolido || 'var(--sup-2)'
          const forma = d.variant === 'wave'
            ? 'M0,40 C300,120 900,-20 1200,60 L1200,120 L0,120 Z'
            : 'M0,120 L1200,0 L1200,120 Z'
          return (
            <div key={block.id} aria-hidden style={{ lineHeight: 0 }}>
              <svg viewBox="0 0 1200 120" preserveAspectRatio="none" style={{ display: 'block', width: '100%', height: dh }}>
                {/* ⚠️ `fill` come ATTRIBUTO non risolve `var(--…)`: deve essere
                    la proprietà CSS, altrimenti la forma resta nera. */}
                <path d={forma} style={{ fill }} />
              </svg>
            </div>
          )
        }
        return <div key={block.id} style={{ height: dh }} />
      }

      case 'accordion': {
        const items = (d.items || []).filter(i => i.title)
        if (!items.length) return null
        return (
          <section key={block.id} style={{ padding: '72px 0', background: 'var(--sup)' }}>
            <div className="lbr-section" style={{ maxWidth: 760 }}>
              {d.titolo && <h2 style={{ fontFamily: heading, fontSize: 'clamp(26px,4vw,42px)', fontWeight: 700, textAlign: 'center', color: cTitle, marginBottom: 40 }} {...ricco(d.titolo)} />}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {items.map(it => {
                  const open = faqOpen[block.id + it.id]
                  return (
                    <div key={it.id} style={{ background: 'var(--sup-2)', borderRadius: 12, overflow: 'hidden', border: '1px solid var(--bordo)' }}>
                      <button onClick={() => setFaqOpen(p => ({ ...p, [block.id + it.id]: !open }))}
                        style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '18px 20px', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left' }}>
                        <span style={{ fontWeight: 600, fontSize: 16, color: 'var(--txt)' }} {...ricco(it.title)} />
                        <ChevronDown size={18} strokeWidth={1.5} color="var(--segni, #888)" style={{ transform: open ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s', flexShrink: 0 }} />
                      </button>
                      {open && <div style={{ padding: '0 20px 18px', fontSize: 15, color: 'var(--txt-medio)', lineHeight: 1.7, whiteSpace: 'pre-line' }} {...ricco(it.text)} />}
                    </div>
                  )
                })}
              </div>
            </div>
          </section>
        )
      }

      // Un titolo da solo: apre un gruppo di sezioni. È un H2 come gli altri
      // titoli di sezione, e il primo della pagina diventa l'H1.
      case 'titolo': {
        if (!d.title) return null
        const grande = { small: 'clamp(22px,3vw,30px)', medium: 'clamp(28px,4vw,44px)', large: 'clamp(34px,6vw,64px)' }
        return (
          <section key={block.id} style={{ padding: '72px 0 8px', background: 'var(--sup)' }}>
            <div className="lbr-section" style={{ textAlign: 'center' }}>
              <h2 style={{ fontFamily: heading, fontSize: grande[d.size] || grande.medium, fontWeight: 700, lineHeight: 1.15, color: cTitle, margin: 0, overflowWrap: 'anywhere' }} {...ricco(d.title)} />
              {d.subtitle && <p style={{ fontSize: 17, lineHeight: 1.6, color: cBody || 'var(--txt-medio)', margin: '14px auto 0', maxWidth: 640, whiteSpace: 'pre-line' }} {...ricco(d.subtitle)} />}
            </div>
          </section>
        )
      }

      // Una frase in grande. Chi l'ha detta è facoltativo: un motto non ha autore.
      case 'citazione': {
        if (!d.text) return null
        return (
          <section key={block.id} style={{ padding: '72px 0', background: 'var(--sup)' }}>
            <figure className="lbr-section" style={{ maxWidth: 820, textAlign: 'center' }}>
              <div aria-hidden="true" style={{ fontFamily: heading, fontSize: 76, lineHeight: 0.6, color: inverted ? 'rgba(255,255,255,0.5)' : primary, marginBottom: 14 }}>“</div>
              <blockquote style={{ margin: 0, fontFamily: heading, fontSize: 'clamp(21px,3.2vw,32px)', lineHeight: 1.45, fontStyle: 'italic', color: cTitle, whiteSpace: 'pre-line', overflowWrap: 'anywhere' }}>{d.text}</blockquote>
              {(d.author || d.role) && (
                <figcaption style={{ marginTop: 22, fontSize: 15, color: cBody || 'var(--txt-medio)' }}>
                  {d.author && <span style={{ fontWeight: 700, color: cTitle }}>{d.author}</span>}
                  {d.author && d.role && ' · '}
                  {d.role && <span>{d.role}</span>}
                </figcaption>
              )}
            </figure>
          </section>
        )
      }

      // Schede a linguette: i contenuti ci sono tutti nell'HTML (un motore di
      // ricerca li legge), a schermo se ne vede uno per volta.
      case 'linguette': {
        const voci = (Array.isArray(d.items) ? d.items : []).filter(v => v && typeof v.title === 'string' && v.title)
        if (!voci.length) return null
        const quale = Math.min(Number.isInteger(linguetta[block.id]) ? linguetta[block.id] : 0, voci.length - 1)
        const cTenue = 'var(--txt-tenue)'   // la sezione con sfondo porta il suo (variabiliSezione)
        const cBordo = 'var(--bordo)'
        const apri = i => setLinguetta(p => ({ ...p, [block.id]: i }))
        return (
          <section key={block.id} style={{ padding: '72px 0', background: 'var(--sup)' }}>
            <div className="lbr-section" style={{ maxWidth: 880 }}>
              {d.titolo && <h2 style={{ fontFamily: heading, fontSize: 'clamp(26px,4vw,42px)', fontWeight: 700, textAlign: 'center', color: cTitle, marginBottom: 32 }} {...ricco(d.titolo)} />}
              <div role="tablist" className="lbr-linguette" style={{ borderBottom: `1px solid ${cBordo}` }}>
                {voci.map((v, i) => (
                  <button key={v.id || i} type="button" role="tab" id={`${block.id}-l${i}`} aria-selected={i === quale} aria-controls={`${block.id}-p${i}`} tabIndex={i === quale ? 0 : -1}
                    onClick={() => apri(i)}
                    onKeyDown={e => {
                      const j = e.key === 'ArrowRight' ? (i + 1) % voci.length : e.key === 'ArrowLeft' ? (i - 1 + voci.length) % voci.length : -1
                      if (j < 0) return
                      e.preventDefault(); apri(j); e.currentTarget.parentElement.children[j]?.focus()
                    }}
                    style={{ flexShrink: 0, whiteSpace: 'nowrap', padding: '12px 18px', background: 'none', border: 'none', borderBottom: `3px solid ${i === quale ? (inverted ? '#ffffff' : primary) : 'transparent'}`, marginBottom: -1, cursor: 'pointer', fontSize: 15, fontWeight: 600, fontFamily: 'inherit', color: i === quale ? cTitle : cTenue }}>
                    <span {...ricco(v.title)} />
                  </button>
                ))}
              </div>
              {voci.map((v, i) => (
                <div key={v.id || i} role="tabpanel" id={`${block.id}-p${i}`} aria-labelledby={`${block.id}-l${i}`} hidden={i !== quale}
                  style={{ padding: '28px 4px 0', fontSize: 16, lineHeight: 1.75, color: cBody || 'var(--txt-medio)', whiteSpace: 'pre-line', overflowWrap: 'anywhere' }} {...ricco(typeof v.text === 'string' ? v.text : '')} />
              ))}
            </div>
          </section>
        )
      }

      // Tabella: la prima cella di ogni riga è la sua etichetta. Una colonna
      // può essere messa in risalto (il confronto fra proposte). Su telefono
      // scorre di lato dentro il suo riquadro, la pagina no.
      case 'tabella': {
        const COLONNE_MAX = 6
        const teste = (Array.isArray(d.intestazioni) ? d.intestazioni : []).slice(0, COLONNE_MAX).map(x => typeof x === 'string' ? x : '')
        const righe = (Array.isArray(d.items) ? d.items : []).filter(r => r && Array.isArray(r.celle) && r.celle.some(c => typeof c === 'string' && c.trim())).slice(0, 60)
        if (!righe.length) return null
        const n = Math.min(COLONNE_MAX, Math.max(1, teste.length, ...righe.map(r => r.celle.length)))
        const conTeste = teste.some(x => x.trim())
        const evid = Number.isInteger(d.evidenzia) && d.evidenzia >= 1 && d.evidenzia < n ? d.evidenzia : 0
        const cTenue = 'var(--txt-tenue)'   // la sezione con sfondo porta il suo (variabiliSezione)
        const cBordo = 'var(--bordo)'
        const risalto = j => evid && j === evid ? { background: inverted ? 'rgba(0,0,0,0.14)' : `${primary}14` } : null
        const colonne = Array.from({ length: n }, (_, j) => j)
        // «✓» e «✗» scritti in una cella diventano il segno.
        // `break-word` e non `anywhere`: in una tabella `anywhere` abbassa la larghezza
        // minima delle colonne e il browser spezza le parole a metà («Affitt-o») pur di
        // allargarne un'altra. Così una parola resta intera e, se non ci sta, la tabella scorre.
        const cella = v => /^[✓✔]$/.test(v) ? <Check size={18} strokeWidth={1.5} color={inverted ? '#ffffff' : `var(--icon-color, ${primary})`} aria-label={lang === 'en' ? 'Yes' : 'Sì'} />
          : /^[✗✕×]$/.test(v) ? <X size={18} strokeWidth={1.5} color={`var(--segni, ${cTenue})`} aria-label="No" /> : v
        return (
          <section key={block.id} style={{ padding: '72px 0', background: 'var(--sup)' }}>
            <div className="lbr-section" style={{ maxWidth: 980 }}>
              {d.titolo && <h2 style={{ fontFamily: heading, fontSize: 'clamp(26px,4vw,42px)', fontWeight: 700, textAlign: 'center', color: cTitle, marginBottom: 36 }} {...ricco(d.titolo)} />}
              <div className="lbr-tabella" style={{ overflowX: 'auto', border: `1px solid ${cBordo}`, borderRadius: 14 }}>
                <table style={{ width: '100%', minWidth: n > 3 ? n * 128 : undefined, borderCollapse: 'collapse', fontSize: 15 }}>
                  {conTeste && (
                    <thead>
                      <tr>
                        {colonne.map(j => (
                          <th key={j} scope="col" style={{ padding: '14px 16px', textAlign: j ? 'center' : 'left', fontFamily: heading, fontSize: 16, fontWeight: 700, color: cTitle, borderBottom: `2px solid ${cBordo}`, overflowWrap: 'break-word', ...risalto(j) }}>{teste[j] || ''}</th>
                        ))}
                      </tr>
                    </thead>
                  )}
                  <tbody>
                    {righe.map((r, i) => (
                      <tr key={r.id || i}>
                        {colonne.map(j => {
                          const v = typeof r.celle[j] === 'string' ? r.celle[j] : ''
                          const base = { padding: '13px 16px', borderTop: i ? `1px solid ${cBordo}` : undefined, overflowWrap: 'break-word' }
                          return j === 0
                            ? <th key={j} scope="row" style={{ ...base, textAlign: 'left', fontWeight: 600, color: cTitle }}>{v}</th>
                            : <td key={j} style={{ ...base, textAlign: 'center', color: cBody || 'var(--txt-medio)', fontWeight: evid === j ? 600 : 400, ...risalto(j) }}>{cella(v)}</td>
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {d.nota && <p style={{ margin: '16px 0 0', fontSize: 13, color: cTenue, textAlign: 'center' }}>{d.nota}</p>}
            </div>
          </section>
        )
      }

      // Mosaico: riquadri di misure diverse nella stessa griglia. Ognuno può
      // essere una foto, un numero grande, una frase su fondo scuro o del colore
      // del sito. Misura e tono vengono da due cataloghi chiusi: un valore
      // diverso è un riquadro normale, chiaro.
      case 'mosaico': {
        const tessere = (Array.isArray(d.items) ? d.items : []).filter(x => x && (x.title || x.text || x.image_url || x.value)).slice(0, 12)
        if (!tessere.length) return null
        const MISURE = { big: ' grande', wide: ' larga', tall: ' alta' }
        return (
          <section key={block.id} style={{ padding: '84px 0', background: 'var(--sup)' }}>
            <div className="lbr-section">
              {d.titolo && <h2 style={{ fontFamily: heading, fontSize: 'clamp(28px,4.4vw,52px)', fontWeight: 700, lineHeight: 1.1, letterSpacing: '-0.015em', color: cTitle, margin: '0 0 14px', maxWidth: 760 }} {...ricco(d.titolo)} />}
              {d.sottotitolo && <p style={{ fontSize: 17, lineHeight: 1.6, color: cBody || 'var(--txt-medio)', margin: 0, maxWidth: 620 }} {...ricco(d.sottotitolo)} />}
              <div className="lbr-mosaico" style={{ marginTop: d.titolo || d.sottotitolo ? 44 : 0 }}>
                {tessere.map((x, i) => {
                  const foto = typeof x.image_url === 'string' && !!x.image_url
                  const tono = foto ? 'foto' : x.style === 'dark' ? 'scuro' : x.style === 'color' ? 'colore' : 'chiaro'
                  const suColore = readableOn('#ffffff', primary, '#1a1a2e')
                  const fg = tono === 'chiaro' ? 'var(--txt)' : tono === 'colore' ? suColore : '#ffffff'
                  const fgTenue = tono === 'chiaro' ? 'var(--txt-medio)' : tono === 'colore' ? suColore : 'rgba(255,255,255,0.78)'
                  const Icon = x.icon ? highlightIcon(x.icon) : null
                  return (
                    <div key={x.id || i} className={'lbr-tessera' + (MISURE[x.size] || '')} style={{
                      background: tono === 'scuro' ? '#11111a' : tono === 'colore' ? `linear-gradient(140deg, ${primary} 0%, ${sec} 100%)` : tono === 'foto' ? '#11111a' : 'var(--sup-2)',
                      border: tono === 'chiaro' ? '1px solid var(--bordo)' : 'none',
                      justifyContent: foto || x.value || !Icon ? 'flex-end' : 'space-between',
                    }}>
                      {foto && <img src={x.image_url} alt="" loading="lazy" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: focalValido(x.image_focal) || 'center' }} />}
                      {foto && (x.title || x.text || x.value) && <div aria-hidden="true" style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.78) 0%, rgba(0,0,0,0.1) 62%, rgba(0,0,0,0) 100%)' }} />}
                      {tono === 'scuro' && <div aria-hidden="true" style={{ position: 'absolute', inset: 0, background: `radial-gradient(80% 90% at 100% 0%, ${primary}55 0%, ${primary}00 70%)` }} />}
                      {!foto && Icon && (
                        <div style={{ position: 'relative', width: 46, height: 46, borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', background: tono === 'chiaro' ? `${primary}14` : 'rgba(255,255,255,0.14)' }}>
                          <Icon size={22} strokeWidth={1.5} color={tono === 'chiaro' ? `var(--icon-color, ${primary})` : fg} />
                        </div>
                      )}
                      <div style={{ position: 'relative', minWidth: 0 }}>
                        {x.value && <div style={{ fontFamily: heading, fontSize: 'clamp(40px,5vw,76px)', fontWeight: 700, lineHeight: 1, letterSpacing: '-0.02em', color: tono === 'chiaro' ? tinta(primary) : fg, marginBottom: x.title || x.text ? 12 : 0, overflowWrap: 'anywhere' }}>{x.value}</div>}
                        {x.title && <h3 style={{ fontFamily: heading, fontSize: 'clamp(19px,2vw,26px)', fontWeight: 700, lineHeight: 1.2, color: fg, margin: 0, overflowWrap: 'anywhere' }} {...ricco(x.title)} />}
                        {x.text && <p style={{ fontSize: 14.5, lineHeight: 1.55, color: fgTenue, margin: x.title ? '8px 0 0' : 0, overflowWrap: 'anywhere' }} {...ricco(x.text)} />}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </section>
        )
      }

      // Parole che scorrono: una fascia di parole grandi, piene e a contorno,
      // che passa da sola. Chi ha chiesto meno movimento le vede ferme.
      case 'scorrevole': {
        const parole = (Array.isArray(d.items) ? d.items : []).map(x => typeof x?.text === 'string' ? x.text.trim() : '').filter(Boolean).slice(0, 12)
        if (!parole.length) return null
        // Abbastanza ripetizioni da riempire anche uno schermo largo, poi due metà uguali: la fascia torna su sé stessa senza salto.
        const meta = Array.from({ length: Math.max(2, Math.ceil(8 / parole.length)) }, () => parole).flat()
        const tinta = inverted ? '#ffffff' : 'var(--txt)'
        return (
          <section key={block.id} aria-label={parole.join(' · ')} style={{ padding: '40px 0', background: 'var(--sup)', overflow: 'hidden' }}>
            <div className="lbr-scorre" style={{ animationDuration: `${Math.max(24, meta.join('').length * 0.55)}s` }}>
              {[0, 1].map(k => (
                <div key={k} aria-hidden={k === 1 ? 'true' : undefined} style={{ display: 'flex', alignItems: 'center', flexShrink: 0 }}>
                  {meta.map((p, i) => (
                    <Fragment key={i}>
                      <span style={{ fontFamily: heading, fontSize: 'clamp(38px,7vw,96px)', fontWeight: 700, lineHeight: 1.15, letterSpacing: '-0.02em', whiteSpace: 'nowrap', padding: '0 0.32em', color: i % 2 ? 'transparent' : tinta, WebkitTextStroke: i % 2 ? `1.5px ${tinta}` : undefined }}>{p}</span>
                      <span aria-hidden="true" style={{ fontSize: 'clamp(18px,2.6vw,34px)', color: inverted ? '#ffffff' : primary }}>✦</span>
                    </Fragment>
                  ))}
                </div>
              ))}
            </div>
          </section>
        )
      }

      case 'popup':
        if (!d.title && !d.text && !d.image_url) return null
        return <Popup key={block.id} block={block} primary={primary} heading={heading} siteHref={siteHref} nellEditor={!!editor} lang={lang} />

      case 'social': {
        const items = (d.items || []).filter(i => i.url)
        if (!items.length) return null
        return (
          <section key={block.id} style={{ padding: '48px 0', background: 'var(--sup)' }}>
            <div className="lbr-section" style={{ textAlign: 'center' }}>
              {d.titolo && <h2 style={{ fontFamily: heading, fontSize: 22, fontWeight: 700, color: cTitle, marginBottom: 20 }} {...ricco(d.titolo)} />}
              <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
                {items.map(it => {
                  const label = SOCIAL_LABELS[(it.network || '').toLowerCase()] || it.network || 'Link'
                  return <a key={it.id} href={siteHref(it.url)} target="_blank" rel="noopener noreferrer" style={{ padding: '9px 20px', borderRadius: 50, border: `1.5px solid ${tinta(primary)}`, color: tinta(primary), fontSize: 14, fontWeight: 600, textDecoration: 'none' }}>{label}</a>
                })}
              </div>
            </div>
          </section>
        )
      }

      case 'before_after':
        return <BeforeAfter key={block.id} block={block} primary={primary} heading={heading} />

      case 'countdown':
        return <Countdown key={block.id} block={block} primary={primary} heading={heading} inverted={inverted} />

      case 'embed': {
        if (!d.html) return null
        return (
          <section key={block.id} style={{ padding: '40px 0', background: 'var(--sup)' }}>
            <div className="lbr-section">
              <iframe srcDoc={d.html} title="Contenuto incorporato" sandbox="allow-scripts allow-popups allow-forms allow-presentation"
                style={{ width: '100%', height: Number(d.height) || 400, border: 0, borderRadius: 12 }} />
            </div>
          </section>
        )
      }

      case 'colonne': {
        const cols = (d.items || []).filter(c => c.title || c.text)
        if (!cols.length) return null
        const n = Math.min(Math.max(parseInt(d.columns) || 2, 1), 3)
        return (
          <section key={block.id} style={{ padding: '72px 0', background: 'var(--sup)' }}>
            <div className="lbr-section">
              {d.titolo && <h2 style={{ fontFamily: heading, fontSize: 'clamp(26px,4vw,40px)', fontWeight: 700, textAlign: 'center', color: cTitle, marginBottom: 44 }} {...ricco(d.titolo)} />}
              <div style={{ display: 'grid', gridTemplateColumns: gridTemplate(n), gap: 32 }}>
                {cols.map(c => (
                  <div key={c.id}>
                    {c.title && <h3 style={{ fontFamily: heading, fontSize: 20, fontWeight: 700, color: cTitle, marginBottom: 10 }} {...ricco(c.title)} />}
                    {c.text && <p style={{ fontSize: 15, lineHeight: 1.7, color: cBody || 'var(--txt-medio)', whiteSpace: 'pre-line' }} {...ricco(c.text)} />}
                  </div>
                ))}
              </div>
            </div>
          </section>
        )
      }

      case 'about':
        if (!d.title && richIsEmpty(d.text)) return null
        return (
          <section key={block.id} style={{ padding: '84px 0', background: 'var(--sup)' }}>
            <div className="lbr-section">
              {d.title && <h2 style={{ fontFamily: heading, fontSize: 'clamp(28px,4vw,46px)', fontWeight: 700, color: 'var(--txt)', marginBottom: 18 }} {...ricco(d.title)} />}
              {d.title && <div style={{ width: 54, height: 3, background: sec, borderRadius: 2, marginBottom: 28 }} />}
              <RichText value={d.text} primary={primary} style={{ fontSize: Math.round(18 * textSizeScale(block.style?.textSize)), lineHeight: 1.8, color: cBody || textColorFor(block.style?.textColor, primary) || 'var(--txt-medio)', maxWidth: 720 }} />
            </div>
          </section>
        )

      case 'foto_testo':
        if (!d.title && richIsEmpty(d.text) && !d.image_url) return null
        return (
          <section key={block.id} style={{ padding: '72px 0', background: 'var(--sup-2)' }}>
            <div className="lbr-section">
              <div className={`lbr-ft${d.inverti ? ' inv' : ''}`}>
                {d.image_url && (
                  <div className="lbr-ft-img">
                    {/* La forma la sceglie il cliente; senza scelta resta il
                        4/3 che questo blocco ha sempre avuto. Punto focale e
                        rapporto passano entrambi da un catalogo chiuso. */}
                    <img src={d.image_url} alt={d.title || ''} style={{ width: '100%', borderRadius: 16, objectFit: 'cover', aspectRatio: rapportoOppure(d.formato, '4 / 3'), objectPosition: focalValido(d.focal) || 'center' }} />
                  </div>
                )}
                <div className="lbr-ft-txt">
                  {d.title && <h2 style={{ fontFamily: heading, fontSize: 'clamp(24px,3vw,38px)', fontWeight: 700, color: 'var(--txt)', marginBottom: 16 }} {...ricco(d.title)} />}
                  <RichText value={d.text} primary={primary} style={{ fontSize: Math.round(16 * textSizeScale(block.style?.textSize)), lineHeight: 1.75, color: cBody || textColorFor(block.style?.textColor, primary) || 'var(--txt-medio)', marginBottom: 24 }} />
                  {d.button_label && d.button_url && (
                    <a href={siteHref(d.button_url)} style={{ display: 'inline-block', padding: '12px 28px', background: primary, color: readableOn('#ffffff', primary, '#1a1a2e'), borderRadius: 50, fontWeight: 700, fontSize: 15, textDecoration: 'none' }}>{d.button_label}</a>
                  )}
                </div>
              </div>
            </div>
          </section>
        )

      case 'highlights': {
        const items = (d.items || []).filter(h => h.text)
        if (!items.length) return null
        const hlPlain = d.variant === 'plain'
        const cardStyle = hlPlain
          ? { display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 16 }
          : { display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 16, padding: '32px 22px', background: 'var(--sup-2)', border: '1px solid var(--bordo)', borderRadius: 16 }
        return (
          <section key={block.id} style={{ padding: '72px 0', background: 'var(--sup)', borderBottom: '1px solid var(--bordo)' }}>
            <div className="lbr-section">
              {d.titolo && <h2 style={{ fontFamily: heading, fontSize: 'clamp(26px,4vw,40px)', fontWeight: 700, textAlign: 'center', marginBottom: 48, color: cTitle }} {...ricco(d.titolo)} />}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 24 }}>
                {items.map(h => {
                  const Icon = highlightIcon(h.icon)
                  return (
                    <div key={h.id} style={cardStyle}>
                      <div style={{ width: 60, height: 60, borderRadius: '50%', background: `${primary}15`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Icon size={26} strokeWidth={1.5} color={`var(--icon-color, ${primary})`} />
                      </div>
                      <p style={{ margin: 0, fontSize: 16, fontWeight: 600, color: hlPlain ? cTitle : 'var(--txt)', lineHeight: 1.5 }} {...ricco(h.text)} />
                    </div>
                  )
                })}
              </div>
            </div>
          </section>
        )
      }

      case 'stats': {
        const items = (d.items || []).filter(s => s.value && s.label)
        if (!items.length) return null
        const plain = d.variant === 'plain'
        // Il fondo scuro della variante «a fascia» vale finché nello Stile non se
        // ne sceglie un altro: da lì i colori li porta la sezione (`--txt`, `--tinta`).
        const scelto = !!resolveBlockBg(block.style, primary, sec).background
        const fascia = !plain && !scelto
        return (
          <section key={block.id} style={{ padding: '64px 0', background: plain ? 'var(--sup)' : 'linear-gradient(135deg, #1a1a2e 0%, #0f1a1a 100%)' }}>
            <div className="lbr-section">
              {d.titolo && <h2 style={{ fontFamily: heading, fontSize: 28, fontWeight: 700, textAlign: 'center', marginBottom: 48, color: fascia ? '#fff' : 'var(--txt)' }} {...ricco(d.titolo)} />}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))' }}>
                {items.map((s, i) => (
                  <div key={s.id} style={{ textAlign: 'center', padding: '8px 24px', borderRight: i < items.length - 1 ? `1px solid ${fascia ? 'rgba(255,255,255,0.1)' : scelto ? 'var(--bordo)' : '#eee'}` : 'none' }}>
                    <CountUp value={s.value} style={{ fontFamily: heading, fontSize: 'clamp(40px,5vw,64px)', fontWeight: 700, color: fascia ? readableOn(primary, '#1a1a2e') : tinta(primary), lineHeight: 1, marginBottom: 10 }} />
                    <div style={{ fontSize: 13, fontWeight: 600, color: fascia ? 'rgba(255,255,255,0.55)' : 'var(--txt-tenue)', textTransform: 'uppercase', letterSpacing: 1.5 }} {...ricco(s.label)} />
                  </div>
                ))}
              </div>
            </div>
          </section>
        )
      }

      case 'pulsante': {
        if (!d.text || !d.url) return null
        const padMap = { small: '10px 22px', medium: '14px 32px', large: '17px 44px' }
        const fsMap = { small: 14, medium: 16, large: 18 }
        const outline = d.style === 'outline'
        // L'alone fa «accendere» il pulsante: sui fondi scuri è quello che lo
        // stacca dalla pagina. Il colore è quello del tema, mai una stringa
        // che arriva dal cliente.
        const alone = d.style === 'alone' && /^#[0-9a-fA-F]{6}$/.test(primary || '')
          ? `0 0 34px ${primary}66, 0 8px 22px ${primary}44` : undefined
        // Su una sezione scura o del colore del sito il pulsante nel colore del
        // sito spariva (bordato: scritta invisibile; pieno: si confondeva col fondo).
        // Lì diventa bianco, con la scritta nel colore del sito se si legge.
        const pieno = inverted ? '#ffffff' : primary
        const bordato = inverted ? '#ffffff' : tinta(primary)
        const scritta = outline ? bordato : inverted ? readableOn(primary, '#ffffff', '#1a1a2e', 4.5) : readableOn('#ffffff', primary, '#1a1a2e')
        return (
          <section key={block.id} style={{ padding: '40px 0', background: 'var(--sup)' }}>
            <div className="lbr-section" style={{ textAlign: d.align || 'center' }}>
              <a href={siteHref(d.url)} style={{ display: 'inline-block', padding: padMap[d.size || 'medium'], borderRadius: 50, fontWeight: 700, fontSize: fsMap[d.size || 'medium'], textDecoration: 'none', background: outline ? 'transparent' : pieno, color: scritta, border: `2px solid ${outline ? bordato : pieno}`, boxShadow: alone }}>{d.text}</a>
            </div>
          </section>
        )
      }

      case 'cta_banner': {
        if (!d.title) return null
        const split = d.variant === 'split'
        // Senza uno sfondo scelto nello Stile il banner tiene il suo sfumato, con
        // la scritta bianca. Con uno sfondo scelto i testi prendono i colori della
        // sezione (`--txt`, `--txt-medio`); su uno chiaro il pulsante prende il
        // colore del sito (bianco su bianco non si vedrebbe).
        const scelto = !!resolveBlockBg(block.style, primary, sec).background
        const suChiaro = scelto && !inverted
        const ctaBtn = d.button_text && d.button_url
          ? <a href={siteHref(d.button_url)} style={{ display: 'inline-block', padding: '15px 36px', background: suChiaro ? primary : 'var(--sup)', color: suChiaro ? readableOn('#ffffff', primary, '#1a1a2e') : tinta(primary), borderRadius: 50, fontWeight: 700, fontSize: 16, textDecoration: 'none', boxShadow: '0 8px 32px rgba(0,0,0,0.15)', whiteSpace: 'nowrap' }}>{d.button_text}</a>
          : null
        return (
          <section key={block.id} style={{ padding: '72px 24px', background: `linear-gradient(135deg, ${primary} 0%, ${primary}cc 100%)`, textAlign: split ? 'left' : 'center' }}>
            <div className="lbr-section" style={split ? { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 32, flexWrap: 'wrap' } : undefined}>
              <div style={split ? { flex: 1, minWidth: 260 } : undefined}>
                <h2 style={{ fontFamily: heading, fontSize: 'clamp(26px,4vw,42px)', fontWeight: 700, color: scelto ? 'var(--txt)' : '#fff', marginBottom: 12 }} {...ricco(d.title)} />
                {d.subtitle && <p style={{ fontSize: 18, color: scelto ? 'var(--txt-medio)' : 'rgba(255,255,255,0.88)', maxWidth: 600, margin: split ? 0 : '0 auto', marginBottom: split ? 0 : 32 }} {...ricco(d.subtitle)} />}
                {!split && ctaBtn}
              </div>
              {split && ctaBtn}
            </div>
          </section>
        )
      }

      case 'paragrafi': {
        const items = (d.items || []).filter(i => i.title || i.text)
        if (!items.length) return null
        return (
          <section key={block.id} style={{ padding: '72px 0', background: 'var(--sup)' }}>
            <div className="lbr-section">
              {d.titolo && <h2 style={{ fontFamily: heading, fontSize: 'clamp(26px,4vw,42px)', fontWeight: 700, textAlign: 'center', color: 'var(--txt)', marginBottom: 48 }} {...ricco(d.titolo)} />}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 28 }}>
                {items.map(it => {
                  const Icon = highlightIcon(it.icon)
                  return (
                    <div key={it.id} style={{ background: 'var(--sup-2)', borderRadius: 16, overflow: 'hidden', border: '1px solid var(--bordo)' }}>
                      {it.image_url && <img src={it.image_url} alt={it.title} style={{ width: '100%', aspectRatio: rapportoOppure(d.formato, '16 / 9'), objectFit: 'cover', objectPosition: focalValido(it.image_focal) || 'center' }} />}
                      <div style={{ padding: 24 }}>
                        <div style={{ width: 44, height: 44, borderRadius: '50%', background: `${primary}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 14 }}>
                          <Icon size={20} strokeWidth={1.5} color={`var(--icon-color, ${primary})`} />
                        </div>
                        {it.title && <h3 style={{ fontFamily: heading, fontSize: 18, fontWeight: 700, color: 'var(--txt)', marginBottom: 8 }} {...ricco(it.title)} />}
                        {it.text && <p style={{ fontSize: 14, color: 'var(--txt-tenue)', lineHeight: 1.6 }} {...ricco(it.text)} />}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </section>
        )
      }

      case 'team': {
        const items = (d.items || []).filter(i => i.nome)
        if (!items.length) return null
        // La forma la sceglie il cliente. ⚠️ Senza scelta resta il cerchio: i
        // blocchi già online sono tondi. E la chiave non arriva mai grezza al
        // CSS — passa da `formaScheda`, che cerca in un catalogo chiuso.
        const forma = formaScheda(d.formato)
        const tonda = forma.chiave === 'cerchio'
        // ⚠️ Predefinita `griglia` = esattamente il blocco di prima: i siti
        // online non cambiano faccia. Le altre due si scelgono nell'editor.
        const variante = d.variant === 'ritratti' || d.variant === 'editoriale' ? d.variant : 'griglia'
        // Il ruolo è scritto nel colore del sito: su una sezione scura o di quel
        // colore sparirebbe, e lì si schiarisce.
        const cRuolo = inverted ? 'var(--txt-tenue)' : tinta(primary)
        // Nelle due varianti nuove il cerchio non ha senso — sono nate per
        // togliere proprio quello. Chi l'aveva scelto ricade sul verticale.
        const rapportoRitratto = tonda ? '4 / 5' : forma.rapporto
        const titoloSezione = d.titolo && (
          <h2 style={{ fontFamily: heading, fontSize: 'clamp(26px,4vw,42px)', fontWeight: 700, textAlign: variante === 'editoriale' ? 'left' : 'center', color: 'var(--txt)', marginBottom: variante === 'griglia' ? 48 : 56 }} {...ricco(d.titolo)} />
        )
        // La foto di una persona: o la sua, o un segnaposto della stessa forma.
        // ⚠️ Il punto focale finisce in una proprietà CSS: passa dal controllo,
        // mai grezzo. In mancanza, il centro come prima.
        const ritratto = (m, stile) => m.photo_url
          ? <img src={m.photo_url} alt={m.nome} style={{ ...stile, objectFit: 'cover', objectPosition: focalValido(m.photo_focal) || 'center', display: 'block' }} />
          : <div style={{ ...stile, background: `${primary}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 34 }}>👤</div>

        if (variante === 'editoriale') {
          return (
            <section key={block.id} style={{ padding: '80px 0', background: 'var(--sup-2)' }}>
              <div className="lbr-section">
                {titoloSezione}
                <div style={{ display: 'grid', gap: 64 }}>
                  {items.map((m, i) => (
                    <div key={m.id} className={`lbr-team-ed${i % 2 ? ' inv' : ''}`}
                      style={i ? { borderTop: '1px solid var(--bordo)', paddingTop: 64 } : undefined}>
                      <div className="lbr-team-foto">
                        {ritratto(m, { width: '100%', aspectRatio: rapportoRitratto, borderRadius: 18 })}
                      </div>
                      <div className="lbr-team-txt">
                        {m.ruolo && <div style={{ fontSize: 12, color: cRuolo, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1.6, lineHeight: 1.6, marginBottom: 12 }}>{m.ruolo}</div>}
                        <div style={{ fontFamily: heading, fontWeight: 700, fontSize: 'clamp(24px,3.2vw,34px)', lineHeight: 1.15, color: cTitle, marginBottom: 16 }} {...ricco(m.nome)} />
                        {m.bio && <p style={{ fontSize: 16, color: cBody || 'var(--txt-medio)', lineHeight: 1.75, maxWidth: '60ch' }}>{m.bio}</p>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )
        }

        if (variante === 'ritratti') {
          return (
            <section key={block.id} style={{ padding: '80px 0', background: 'var(--sup-2)' }}>
              <div className="lbr-section">
                {titoloSezione}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 44 }}>
                  {items.map(m => (
                    <div key={m.id}>
                      {ritratto(m, { width: '100%', aspectRatio: rapportoRitratto, borderRadius: 14, marginBottom: 20 })}
                      {m.ruolo && <div style={{ fontSize: 11.5, color: cRuolo, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1.4, lineHeight: 1.6, marginBottom: 8 }}>{m.ruolo}</div>}
                      <div style={{ fontFamily: heading, fontWeight: 700, fontSize: 22, lineHeight: 1.2, color: cTitle, marginBottom: 12 }} {...ricco(m.nome)} />
                      {m.bio && <p style={{ fontSize: 14.5, color: cBody || 'var(--txt-medio)', lineHeight: 1.7 }}>{m.bio}</p>}
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )
        }

        // Tonda = come prima, 96px fissi. Le altre forme riempiono la colonna,
        // altrimenti una scheda verticale in 96px non si vedrebbe.
        const foto = tonda
          ? { width: 96, height: 96, borderRadius: '50%', margin: '0 auto 14px' }
          : { width: '100%', aspectRatio: forma.rapporto, borderRadius: 12, marginBottom: 14 }
        return (
          <section key={block.id} style={{ padding: '72px 0', background: 'var(--sup-2)' }}>
            <div className="lbr-section">
              {titoloSezione}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 32 }}>
                {items.map(m => (
                  <div key={m.id} style={{ textAlign: 'center' }}>
                    {m.photo_url
                      ? <img src={m.photo_url} alt={m.nome} style={{ ...foto, objectFit: 'cover', objectPosition: focalValido(m.photo_focal) || 'center', display: 'block', border: `3px solid ${primary}30`, boxSizing: 'border-box' }} />
                      : <div style={{ ...foto, background: `${primary}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 32 }}>👤</div>
                    }
                    <div style={{ fontFamily: heading, fontWeight: 700, fontSize: 16, color: cTitle, marginBottom: 4 }} {...ricco(m.nome)} />
                    {m.ruolo && <div style={{ fontSize: 12, color: cRuolo, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 10 }}>{m.ruolo}</div>}
                    {m.bio && <p style={{ fontSize: 13, color: cBody || 'var(--txt-tenue)', lineHeight: 1.6 }}>{m.bio}</p>}
                  </div>
                ))}
              </div>
            </div>
          </section>
        )
      }

      case 'steps': {
        const items = (d.items || []).filter(i => i.title || i.text)
        if (!items.length) return null
        return (
          <section key={block.id} style={{ padding: '72px 0', background: 'var(--sup)' }}>
            <div className="lbr-section">
              {d.titolo && <h2 style={{ fontFamily: heading, fontSize: 'clamp(26px,4vw,42px)', fontWeight: 700, textAlign: 'center', color: 'var(--txt)', marginBottom: 48 }} {...ricco(d.titolo)} />}
              <div className="lbr-steps">
                {items.map((step, idx) => {
                  const Icon = highlightIcon(step.icon)
                  return (
                    <div key={step.id} style={{ textAlign: 'center', padding: '0 8px' }}>
                      <div style={{ position: 'relative', display: 'inline-flex', marginBottom: 20 }}>
                        <div style={{ width: 64, height: 64, borderRadius: '50%', background: `${primary}15`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <Icon size={28} strokeWidth={1.5} color={`var(--icon-color, ${primary})`} />
                        </div>
                        <div style={{ position: 'absolute', top: -6, right: -6, width: 22, height: 22, borderRadius: '50%', background: primary, color: readableOn('#ffffff', primary, '#1a1a2e'), fontSize: 11, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{idx + 1}</div>
                      </div>
                      {step.title && <h3 style={{ fontFamily: heading, fontSize: 17, fontWeight: 700, color: cTitle, marginBottom: 8 }} {...ricco(step.title)} />}
                      {step.text && <p style={{ fontSize: 14, color: cBody || 'var(--txt-tenue)', lineHeight: 1.6 }} {...ricco(step.text)} />}
                    </div>
                  )
                })}
              </div>
            </div>
          </section>
        )
      }

      case 'video': {
        const embedUrl = getEmbedUrl(d.url)
        if (!embedUrl) return null
        return (
          <section key={block.id} style={{ padding: '72px 0', background: '#000' }}>
            <div className="lbr-section">
              {d.titolo && <h2 style={{ fontFamily: heading, fontSize: 'clamp(24px,3.5vw,38px)', fontWeight: 700, textAlign: 'center', color: '#fff', margin: `0 auto ${d.testo ? 12 : 32}px` }} {...ricco(d.titolo)} />}
              {d.testo && <p style={{ textAlign: 'center', color: 'rgba(255,255,255,0.72)', fontSize: 16, lineHeight: 1.6, maxWidth: 720, margin: '0 auto 32px', whiteSpace: 'pre-wrap' }} {...ricco(d.testo)} />}
              <div style={{ position: 'relative', paddingBottom: '56.25%', borderRadius: 16, overflow: 'hidden' }}>
                <iframe src={embedUrl} title="video" frameBorder="0" allowFullScreen style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} />
              </div>
            </div>
          </section>
        )
      }

      // Il voto vero, preso da Google.
      //
      // ⛔ Prima l'unico modo di mostrarlo era **scriverlo a mano** in un blocco
      // di testo: «4,8 su Google» è vero il giorno che lo scrivi e falso il mese
      // dopo, e chi legge non ha modo di saperlo. Qui il numero arriva dalla
      // fonte e porta con sé la data in cui è stato letto.
      //
      // ⚠️ Se il collegamento non c'è, il blocco **non si vede**: meglio niente
      // che un riquadro vuoto o un numero inventato. E per la stessa ragione non
      // esiste un campo dove digitare il voto — se ci fosse, tornerebbe il
      // problema da cui siamo partiti.
      case 'punteggio': {
        const g = entity?.recensioni_esterne?.google
        if (!g || typeof g.rating !== 'number' || !g.aggiornato) return null
        const letto = new Date(g.aggiornato)
        const quando = letto.toLocaleDateString(lang === 'en' ? 'en-GB' : 'it-IT', { day: 'numeric', month: 'long', year: 'numeric' })
        const stelle = Math.round(g.rating)
        return (
          <section key={block.id} style={{ padding: '64px 0' }}>
            <div className="lbr-section" style={{ textAlign: 'center' }}>
              {d.titolo && <h2 style={{ fontFamily: heading, fontSize: 'clamp(26px,4vw,42px)', fontWeight: 700, color: cTitle, marginBottom: 10 }} {...ricco(d.titolo)} />}
              {d.sottotitolo && <p style={{ fontSize: 16, color: cBody || 'var(--txt-tenue)', marginBottom: 26, lineHeight: 1.6 }} {...ricco(d.sottotitolo)} />}
              <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', gap: 7, padding: '26px 38px', borderRadius: 18, background: 'var(--sup)', boxShadow: '0 2px 14px rgba(0,0,0,0.07)', maxWidth: '100%', boxSizing: 'border-box' }}>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 9 }}>
                  <span style={{ fontSize: 48, fontWeight: 800, lineHeight: 1, color: 'var(--txt)' }}>{g.rating.toFixed(1)}</span>
                  <span style={{ fontSize: 15, color: 'var(--txt-tenue)' }}>/ 5</span>
                </div>
                <div style={{ display: 'flex', gap: 3 }} aria-label={`${g.rating} su 5`}>
                  {[1, 2, 3, 4, 5].map(n => (
                    <Star key={n} size={18} fill={n <= stelle ? '#FBBC04' : '#e4e4e7'} color={n <= stelle ? '#FBBC04' : '#e4e4e7'} strokeWidth={0} />
                  ))}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 14, color: 'var(--txt-medio)' }}>
                  <ReviewSourceLogo source="google" size={16} />
                  {g.totale != null && (
                    <span>{g.totale} {lang === 'en' ? 'reviews' : g.totale === 1 ? 'recensione' : 'recensioni'}</span>
                  )}
                </div>
                {/* ⚠️ La data è la differenza fra un dato e un'affermazione. */}
                {d.mostra_data !== false && (
                  <div style={{ fontSize: 11.5, color: 'var(--txt-tenue)' }}>
                    {lang === 'en' ? 'Read from Google on' : 'Letto da Google il'} {quando}
                  </div>
                )}
                {g.url && (
                  <a href={safeUrl(g.url)} target="_blank" rel="noopener noreferrer nofollow"
                    style={{ marginTop: 6, fontSize: 13.5, fontWeight: 600, color: sec, textDecoration: 'none' }}>
                    {lang === 'en' ? 'Read the reviews →' : 'Leggi le recensioni →'}
                  </a>
                )}
              </div>
            </div>
          </section>
        )
      }

      case 'testimonianze': {
        const items = (d.items || []).filter(t => t.text && t.author)
        if (!items.length) return null
        const quote = d.variant === 'quote'
        const carousel = d.variant === 'carousel'
        const starsRow = (n, size) => (
          <div style={{ display: 'flex', gap: 2 }}>
            {Array.from({ length: n || 5 }).map((_, i) => <Star key={i} size={size} fill="currentColor" color={`var(--icon-color, ${primary})`} strokeWidth={0} />)}
          </div>
        )
        const card = (t) => (
          <div style={{ background: 'var(--sup)', borderRadius: 16, padding: 28, boxShadow: '0 2px 12px rgba(0,0,0,0.06)', height: '100%', boxSizing: 'border-box' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
              {starsRow(t.rating ?? t.stars, 14)}
              <ReviewSourceLogo source={t.source} size={22} />
            </div>
            <p style={{ fontSize: 15, color: 'var(--txt-medio)', lineHeight: 1.65, marginBottom: 16, fontStyle: 'italic' }}>"{t.text}"</p>
            <div style={{ fontWeight: 600, fontSize: 14, color: 'var(--txt)' }}>{t.author}</div>
            {(t.location || t.role) && <div style={{ fontSize: 12, color: 'var(--txt-tenue)', marginTop: 2 }}>{t.location || t.role}</div>}
          </div>
        )
        return (
          <section key={block.id} style={{ padding: '72px 0', background: quote ? 'var(--sup)' : 'var(--sup-2)' }}>
            <div className="lbr-section" style={quote ? { maxWidth: 780 } : undefined}>
              {d.titolo && <h2 style={{ fontFamily: heading, fontSize: 'clamp(26px,4vw,42px)', fontWeight: 700, textAlign: 'center', color: cTitle, marginBottom: 48 }} {...ricco(d.titolo)} />}
              {quote ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 52 }}>
                  {items.map(t => (
                    <div key={t.id} style={{ textAlign: 'center' }}>
                      <p style={{ fontFamily: heading, fontSize: 'clamp(20px,3vw,30px)', color: cTitle, lineHeight: 1.5, fontStyle: 'italic', marginBottom: 18 }}>“{t.text}”</p>
                      <div style={{ display: 'flex', gap: 2, marginBottom: 10, justifyContent: 'center' }}>{starsRow(t.rating ?? t.stars, 16)}</div>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                        <span style={{ fontWeight: 700, fontSize: 15, color: cTitle }}>{t.author}</span>
                        <ReviewSourceLogo source={t.source} size={18} />
                      </div>
                      {(t.location || t.role) && <div style={{ fontSize: 13, color: cBody || 'var(--txt-tenue)', marginTop: 2 }}>{t.location || t.role}</div>}
                    </div>
                  ))}
                </div>
              ) : carousel ? (
                <ArrowCarousel primary={primary} perView={3} gap={20} minCard={300} maxCard={400}
                  items={items.map(t => ({ key: t.id, node: card(t) }))} />
              ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24 }}>
                  {items.map(t => <div key={t.id}>{card(t)}</div>)}
                </div>
              )}
            </div>
          </section>
        )
      }

      // Listino prezzi: voci una sotto l'altra, col prezzo a destra. Il prezzo è
      // un testo e si stampa com'è scritto («25 €», «da 30 €», «su richiesta»).
      case 'listino': {
        const voci = (d.items || []).filter(v => v && v.name)
        if (!voci.length) return null
        const cTenue = 'var(--txt-tenue)'   // la sezione con sfondo porta il suo (variabiliSezione)
        const cBordo = 'var(--bordo)'
        return (
          <section key={block.id} style={{ padding: '72px 0', background: 'var(--sup)' }}>
            <div className="lbr-section" style={{ maxWidth: d.due_colonne ? 1040 : 720 }}>
              {d.titolo && <h2 style={{ fontFamily: heading, fontSize: 'clamp(26px,4vw,42px)', fontWeight: 700, textAlign: 'center', color: 'var(--txt)', marginBottom: d.sottotitolo ? 12 : 40 }} {...ricco(d.titolo)} />}
              {d.sottotitolo && <p style={{ fontSize: 16, color: cTenue, textAlign: 'center', margin: '0 auto 40px', maxWidth: 620, lineHeight: 1.6 }} {...ricco(d.sottotitolo)} />}
              <div className={d.due_colonne ? 'lbr-listino due' : 'lbr-listino'}>
                {voci.map((v, i) => (
                  <div key={v.id || i} style={{ padding: '14px 0', borderBottom: `1px solid ${cBordo}`, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: 12 }}>
                      <span style={{ fontWeight: 600, fontSize: 16, color: cTitle, overflowWrap: 'anywhere' }}>{v.name}</span>
                      <span aria-hidden="true" style={{ flex: 1, minWidth: 16, borderBottom: `1px dotted ${cTenue}`, opacity: 0.5, transform: 'translateY(-4px)' }} />
                      {v.price && <span style={{ fontWeight: 700, fontSize: 16, color: cTitle, whiteSpace: 'nowrap' }}>{v.price}</span>}
                    </div>
                    {v.description && <p style={{ margin: '4px 0 0', fontSize: 14, color: cBody || 'var(--txt-medio)', lineHeight: 1.55, whiteSpace: 'pre-line' }}>{v.description}</p>}
                  </div>
                ))}
              </div>
              {d.nota && <p style={{ margin: '20px 0 0', fontSize: 13, color: cTenue, textAlign: 'center' }}>{d.nota}</p>}
            </div>
          </section>
        )
      }

      case 'faq': {
        const items = (d.items || []).filter(f => f.question && f.answer)
        if (!items.length) return null
        return (
          <section key={block.id} style={{ padding: '72px 0', background: 'var(--sup)' }}>
            <div className="lbr-section" style={{ maxWidth: 720 }}>
              {d.titolo && <h2 style={{ fontFamily: heading, fontSize: 'clamp(26px,4vw,42px)', fontWeight: 700, textAlign: 'center', color: 'var(--txt)', marginBottom: 48 }} {...ricco(d.titolo)} />}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                {items.map(f => {
                  const open = faqOpen[block.id + f.id]
                  return (
                    <div key={f.id} style={{ background: 'var(--sup-2)', borderRadius: 12, overflow: 'hidden', border: '1px solid var(--bordo)' }}>
                      <button onClick={() => setFaqOpen(prev => ({ ...prev, [block.id + f.id]: !open }))}
                        style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '18px 20px', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left' }}>
                        <span style={{ fontWeight: 600, fontSize: 15, color: 'var(--txt)' }}>{f.question}</span>
                        <ChevronDown size={18} strokeWidth={1.5} color='var(--segni, var(--txt-tenue))' style={{ transform: open ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s', flexShrink: 0 }} />
                      </button>
                      {open && <div style={{ padding: '0 20px 18px', fontSize: 14, color: 'var(--txt-medio)', lineHeight: 1.65 }}>{f.answer}</div>}
                    </div>
                  )
                })}
              </div>
            </div>
          </section>
        )
      }

      case 'newsletter':
        if (sections?.newsletter === false) return null
        return (
          <section key={block.id} style={{ padding: '72px 24px', background: `linear-gradient(135deg, ${primary}15 0%, #fff 100%)`, textAlign: 'center' }}>
            <div className="lbr-section" style={{ maxWidth: 560 }}>
              {d.title && <h2 style={{ fontFamily: heading, fontSize: 'clamp(24px,3vw,38px)', fontWeight: 700, color: 'var(--txt)', marginBottom: 12 }} {...ricco(d.title)} />}
              {d.subtitle && <p style={{ fontSize: 16, color: 'var(--txt-tenue)', marginBottom: 28 }} {...ricco(d.subtitle)} />}
              <NewsletterForm aziendaId={aziendaId} primary={primary} privacyUrl={privacyUrl} lang={lang} inverted={inverted} />
            </div>
          </section>
        )

      case 'contatti':
        return null

      // Contatti e orari: non ha dati suoi, legge quelli dell'entità (le
      // Informazioni), così c'è un posto solo dove si scrivono. Una riga compare
      // solo se il dato c'è; senza nessun dato il blocco non si disegna.
      case 'recapiti': {
        const via = Array.isArray(d.nascondi) ? d.nascondi : []
        const pulito = (chiave, v) => via.includes(chiave) || typeof v !== 'string' ? '' : v.trim()
        const indirizzo = pulito('indirizzo', entity.address)
        const telefono = pulito('telefono', entity.phone)
        const posta = pulito('email', entity.email)
        const email = /^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']+$/.test(posta) ? posta : ''
        const wa = pulito('whatsapp', entity.whatsapp || mini?.social?.whatsapp || '').replace(/\D/g, '')
        const orari = pulito('orari', entity.schedule)
        if (!indirizzo && !telefono && !email && !wa && !orari) return null
        const mappa = d.mostra_mappa !== false && typeof entity.address === 'string' && !!entity.address.trim()
        const en = lang === 'en'
        // Su una sezione scura (o con una foto dietro) testi, bordi e icone si schiariscono.
        const cTenue = 'var(--txt-tenue)'   // la sezione con sfondo porta il suo (variabiliSezione)
        const cBordo = 'var(--bordo)'
        const riga = (Icona, etichetta, contenuto) => (
          <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
            <div style={{ width: 40, height: 40, borderRadius: 10, background: inverted ? 'rgba(255,255,255,0.1)' : 'var(--sup-2)', border: `1px solid ${cBordo}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Icona size={18} strokeWidth={1.5} color={inverted ? '#ffffff' : `var(--icon-color, ${primary})`} />
            </div>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: 0.6, textTransform: 'uppercase', color: cTenue, marginBottom: 3 }}>{etichetta}</div>
              <div style={{ fontSize: 16, lineHeight: 1.55, color: cTitle, overflowWrap: 'anywhere' }}>{contenuto}</div>
            </div>
          </div>
        )
        const collegamento = { color: cTitle, textDecoration: 'underline', textUnderlineOffset: 3 }
        return (
          <section key={block.id} style={{ padding: '72px 0', background: 'var(--sup)' }}>
            <div className="lbr-section">
              {d.titolo && <h2 style={{ fontFamily: heading, fontSize: 'clamp(26px,4vw,42px)', fontWeight: 700, textAlign: 'center', color: 'var(--txt)', marginBottom: d.sottotitolo ? 12 : 40 }} {...ricco(d.titolo)} />}
              {d.sottotitolo && <p style={{ fontSize: 16, color: cTenue, textAlign: 'center', margin: '0 auto 40px', maxWidth: 620, lineHeight: 1.6 }} {...ricco(d.sottotitolo)} />}
              <div className={mappa ? 'lbr-recapiti' : 'lbr-recapiti soli'}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
                  {indirizzo && riga(MapPin, en ? 'Address' : 'Indirizzo', <>
                    {indirizzo}
                    <div><a href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(indirizzo)}`} target="_blank" rel="noopener noreferrer" style={{ ...collegamento, fontSize: 14 }}>{en ? 'Get directions' : 'Come arrivare'}</a></div>
                  </>)}
                  {telefono && riga(Phone, en ? 'Phone' : 'Telefono', <a href={`tel:${telefono.replace(/[^\d+]/g, '')}`} style={collegamento}>{telefono}</a>)}
                  {wa && riga(Phone, 'WhatsApp', <a href={`https://wa.me/${wa}`} target="_blank" rel="noopener noreferrer" style={collegamento}>{en ? 'Message us on WhatsApp' : 'Scrivici su WhatsApp'}</a>)}
                  {email && riga(Mail, 'Email', <a href={`mailto:${email}`} style={collegamento}>{email}</a>)}
                  {orari && riga(Clock, en ? 'Opening hours' : 'Orari', <span style={{ whiteSpace: 'pre-line' }}>{orari}</span>)}
                </div>
                {mappa && (
                  <div style={{ borderRadius: 16, overflow: 'hidden', minHeight: 340, height: '100%', border: `1px solid ${cBordo}` }}>
                    <iframe title={en ? 'Map' : 'Mappa'} width="100%" height="100%" frameBorder="0" loading="lazy" style={{ border: 0, display: 'block', minHeight: 340 }}
                      src={`https://www.google.com/maps?q=${encodeURIComponent(entity.address.trim())}&output=embed`} allowFullScreen />
                  </div>
                )}
              </div>
            </div>
          </section>
        )
      }

      case 'show_map':
        if (!entity.address) return null
        return (
          <section key={block.id} style={{ padding: '72px 0', background: 'var(--sup)' }}>
            <div className="lbr-section">
              <div style={{ borderRadius: 16, overflow: 'hidden', height: 400 }}>
                <iframe
                  title="Mappa"
                  width="100%" height="100%" frameBorder="0" style={{ border: 0 }}
                  src={`https://www.google.com/maps?q=${encodeURIComponent(entity.address)}&output=embed`}
                  allowFullScreen
                />
              </div>
            </div>
          </section>
        )

      case 'galleria_immagini': {
        const imgs = (d.images || []).filter(im => im.url)
        if (!imgs.length) return null
        const cols = d.columns || 3
        const ratio = { square: '1 / 1', card: '1080 / 1920', classic: '1920 / 1080' }[d.format] || '4 / 3'
        const imgStyle = { width: '100%', aspectRatio: ratio, objectFit: 'cover', borderRadius: 8, display: 'block', cursor: 'zoom-in' }
        const grandi = imgs.map(im => ({ url: im.url, alt: im.alt || '' }))
        const isCarousel = d.layout === 'carousel'
        return (
          <section key={block.id} style={{ padding: '64px 0', background: 'var(--sup)' }}>
            <div className="lbr-section">
              {d.titolo && <h2 style={{ fontFamily: heading, fontSize: 'clamp(26px,4vw,42px)', fontWeight: 700, textAlign: 'center', color: 'var(--txt)', marginBottom: 40 }} {...ricco(d.titolo)} />}
              {isCarousel ? (
                <ArrowCarousel primary={primary} gap={12}
                  perView={d.format === 'card' ? 4 : d.format === 'square' ? 3 : 2}
                  minCard={d.format === 'card' ? 220 : d.format === 'square' ? 300 : 380}
                  maxCard={d.format === 'card' ? 300 : d.format === 'square' ? 440 : 620}
                  items={imgs.map((im, i) => ({ key: im.id || i, node: <img src={im.url} alt={im.alt || ''} loading="lazy" style={imgStyle} {...ingrandisci(grandi, i)} /> }))} />
              ) : (
                <div style={{ display: 'grid', gridTemplateColumns: gridTemplate(cols, 320), gap: 10 }}>
                  {imgs.map((im, i) => <img key={im.id || i} src={im.url} alt={im.alt || ''} loading="lazy" style={imgStyle} {...ingrandisci(grandi, i)} />)}
                </div>
              )}
            </div>
          </section>
        )
      }

      case 'immagine': {
        if (!d.image_url) return null
        const wMap = { full: '100%', large: 860, medium: 600, small: 380 }
        const mw = wMap[d.width || 'large'] || 860
        const img = <img src={d.image_url} alt={d.alt || ''} loading="lazy" style={{ width: '100%', height: 'auto', borderRadius: 12, display: 'block' }} />
        return (
          <section key={block.id} style={{ padding: '48px 0', background: 'var(--sup)' }}>
            <div className="lbr-section">
              <figure style={{ margin: 0, maxWidth: mw === '100%' ? '100%' : mw, marginLeft: 'auto', marginRight: 'auto' }}>
                {d.link_url ? <a href={siteHref(d.link_url)} target="_blank" rel="noopener noreferrer">{img}</a> : img}
                {d.caption && <figcaption style={{ fontSize: 13, color: 'var(--txt-tenue)', marginTop: 8, textAlign: 'center' }}>{d.caption}</figcaption>}
              </figure>
            </div>
          </section>
        )
      }

      case 'gallery': {
        const gallery = (entity.gallery || []).slice(0, d.limit || 9)
        if (!gallery.length) return null
        const grandi = gallery.map(url => ({ url, alt: '' }))
        return (
          <section key={block.id} style={{ padding: '72px 0', background: 'var(--sup)' }}>
            <div className="lbr-section">
              {d.titolo && <h2 style={{ fontFamily: heading, fontSize: 'clamp(24px,3.5vw,38px)', fontWeight: 700, marginBottom: d.sottotitolo ? 12 : 40, textAlign: 'center', color: 'var(--txt)' }} {...ricco(d.titolo)} />}
              {d.sottotitolo && <p style={{ textAlign: 'center', color: 'var(--txt-tenue)', marginBottom: 40, fontSize: 15 }} {...ricco(d.sottotitolo)} />}
              <div style={{ display: 'grid', gridTemplateColumns: gridTemplate(d.columns, 320), gap: 8 }}>
                {gallery.map((url, i) => (
                  <img key={i} src={url} alt="" loading="lazy" style={{ width: '100%', aspectRatio: '4/3', objectFit: 'cover', borderRadius: 4, cursor: 'zoom-in' }} {...ingrandisci(grandi, i)} />
                ))}
              </div>
            </div>
          </section>
        )
      }

      case 'booking':
        return (
          <section key={block.id} style={{ padding: '72px 0', background: 'var(--sup-2)' }}>
            <div className="lbr-section">
              {/* Il widget vuole `primaryColor`: passandogli `primary` restava
                  sul turchese predefinito e ignorava il tema del cliente. */}
              <BookingWidget entityId={entity.id} entityTipo={entityType} primaryColor={primary} privacyUrl={privacyUrl} />
            </div>
          </section>
        )

      case 'menu': {
        const menus = entity?.menu
        if (!Array.isArray(menus) || !menus.length) return null
        return (
          <section key={block.id} style={{ padding: '72px 0', background: 'var(--sup)' }}>
            <div className="lbr-section">
              {d.titolo && <h2 style={{ fontFamily: heading, fontSize: 'clamp(26px,4vw,42px)', fontWeight: 700, textAlign: 'center', color: 'var(--txt)', marginBottom: 40 }} {...ricco(d.titolo)} />}
              {/* Su un sito scuro il menù usa la sua versione scura (quella delle app del
                  QR) con i colori del sito: le scritte dei filtri stanno sul fondo
                  della pagina, e in grigio su nero non si leggevano. */}
              {sitoScuro
                ? <MenuTab menu={menus} primary={readableOn(primary, '#161622', '#ffffff', 4.5)} textColor="var(--txt)" subText="var(--txt-tenue)" isDark radius={12} headingFamily={heading} cardBg="var(--sup-2)" surfaceBg="var(--sup)" borderColor="var(--bordo)" showAllergens lang={lang} />
                : <MenuTab menu={menus} primary={primary} textColor="#1a1a2e" subText="#6b6b76" isDark={false} radius={12} headingFamily={heading} cardBg="#fff" surfaceBg="#f7f7f9" borderColor="#efefef" showAllergens lang={lang} />}
            </div>
          </section>
        )
      }

      case 'services': {
        const services = (entity.services || []).filter(s => s.name)
        if (!services.length) return null
        return (
          <section key={block.id} style={{ padding: '72px 0', background: 'var(--sup-2)' }}>
            <div className="lbr-section">
              <h2 style={{ fontFamily: heading, fontSize: 'clamp(24px,3.5vw,38px)', fontWeight: 700, marginBottom: d.sottotitolo ? 12 : 48, textAlign: 'center', color: 'var(--txt)' }}>{d.titolo || tr('our_services', lang)}</h2>
              {d.sottotitolo && <p style={{ textAlign: 'center', color: 'var(--txt-tenue)', marginBottom: 48, fontSize: 15 }} {...ricco(d.sottotitolo)} />}
              <div style={{ display: 'grid', gridTemplateColumns: gridTemplate(d.columns, 160), gap: 20 }}>
                {services.slice(0, d.limit || services.length).map(s => {
                  const Icon = serviceIcon(s.icon)
                  return (
                    <div key={s.id} style={{ background: 'var(--sup)', borderRadius: 16, padding: '24px 16px', textAlign: 'center', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
                      <Icon size={28} strokeWidth={1.5} color={`var(--icon-color, ${primary})`} style={{ marginBottom: 10 }} />
                      <div style={{ fontWeight: 700, fontSize: 14, color: 'var(--txt)', marginBottom: 4 }} {...ricco(s.name)} />
                      {s.hours && <div style={{ fontSize: 12, color: 'var(--txt-tenue)' }}>{s.hours}</div>}
                    </div>
                  )
                })}
              </div>
            </div>
          </section>
        )
      }

      case 'activities': {
        const actItems = (entity.activities || [])
          .flatMap(cat => (cat.items || []).filter(i => i.active !== false).map(i => ({ ...i, category: cat.category })))
        if (!actItems.length) return null
        return (
          <section key={block.id} style={{ padding: '72px 0', background: 'var(--sup)' }}>
            <div className="lbr-section">
              <h2 style={{ fontFamily: heading, fontSize: 'clamp(24px,3.5vw,38px)', fontWeight: 700, marginBottom: 12, textAlign: 'center', color: 'var(--txt)' }}>{d.titolo || tr('activities_title', lang)}</h2>
              <p style={{ textAlign: 'center', color: 'var(--txt-tenue)', marginBottom: 48, fontSize: 15 }}>{d.sottotitolo || `${actItems.length} ${tr(actItems.length === 1 ? 'activity_available' : 'activities_available', lang)}`}</p>
              <div style={{ display: 'grid', gridTemplateColumns: gridTemplate(d.columns, 280), gap: 20 }}>
                {actItems.slice(0, d.limit || actItems.length).map(item => (
                  <div key={item.id} style={{ background: 'var(--sup-2)', borderRadius: 14, overflow: 'hidden', boxShadow: '0 2px 12px rgba(0,0,0,0.06)', border: '1px solid var(--bordo)' }}>
                    {item.photo_url && <img src={item.photo_url} alt={item.name} style={{ width: '100%', height: 160, objectFit: 'cover', display: 'block' }} />}
                    <div style={{ padding: '16px 18px' }}>
                      {item.category && <div style={{ fontSize: 11, fontWeight: 700, color: tinta(primary), textTransform: 'uppercase', letterSpacing: 1, marginBottom: 6 }}>{item.category}</div>}
                      <div style={{ fontWeight: 700, fontSize: 15, color: 'var(--txt)', marginBottom: 6 }} {...ricco(item.name)} />
                      {item.description && <p style={{ fontSize: 13, color: 'var(--txt-tenue)', lineHeight: 1.5, margin: 0 }} {...ricco(item.description)} />}
                      {item.location && <div style={{ fontSize: 12, color: 'var(--txt-tenue)', marginTop: 8, display: 'flex', alignItems: 'center', gap: 4 }}><MapPin size={12} strokeWidth={1.5} color={`var(--icon-color, ${primary})`} />{item.location}</div>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )
      }

      case 'excursions': {
        const excItems = (entity.excursions || []).filter(e => e.active !== false && e.name)
        if (!excItems.length) return null
        return (
          <section key={block.id} style={{ padding: '72px 0', background: 'var(--sup-2)' }}>
            <div className="lbr-section">
              <h2 style={{ fontFamily: heading, fontSize: 'clamp(24px,3.5vw,38px)', fontWeight: 700, marginBottom: 12, textAlign: 'center', color: 'var(--txt)' }}>{d.titolo || tr('excursions_title', lang)}</h2>
              <p style={{ textAlign: 'center', color: 'var(--txt-tenue)', marginBottom: 48, fontSize: 15 }}>{d.sottotitolo || `${excItems.length} ${tr(excItems.length === 1 ? 'excursion_available' : 'excursions_available', lang)}`}</p>
              <div style={{ display: 'grid', gridTemplateColumns: gridTemplate(d.columns, 280), gap: 20 }}>
                {excItems.slice(0, d.limit || excItems.length).map(exc => (
                  <div key={exc.id} style={{ background: 'var(--sup)', borderRadius: 14, overflow: 'hidden', boxShadow: '0 2px 12px rgba(0,0,0,0.06)', border: '1px solid var(--bordo)' }}>
                    {exc.photo_url && <img src={exc.photo_url} alt={exc.name} style={{ width: '100%', height: 160, objectFit: 'cover', display: 'block' }} />}
                    <div style={{ padding: '16px 18px' }}>
                      <div style={{ fontWeight: 700, fontSize: 15, color: 'var(--txt)', marginBottom: 6 }} {...ricco(exc.name)} />
                      {exc.description && <p style={{ fontSize: 13, color: 'var(--txt-tenue)', lineHeight: 1.5, margin: '0 0 10px' }} {...ricco(exc.description)} />}
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, fontSize: 12, color: 'var(--txt-tenue)' }}>
                        {exc.duration && <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Clock size={12} strokeWidth={1.5} color={`var(--icon-color, ${primary})`} />{exc.duration}</span>}
                        {exc.price > 0 && <span style={{ fontWeight: 700, color: tinta(primary), fontSize: 14 }}>€{exc.price}</span>}
                        {exc.seats && <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Users size={12} strokeWidth={1.5} color={`var(--icon-color, ${primary})`} />Max {exc.seats}</span>}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )
      }

      // Quello che il cliente crea in Offerte, sul suo sito.
      //
      // Prima non c'era: un'offerta compariva solo travestita da attività o da
      // escursione, secondo l'origine — ed è il motivo per cui la sezione
      // dell'app dell'ospite si chiama ancora «Escursioni».
      case 'offerte': {
        const tutte = entity.offerte || []
        // Il filtro per categoria permette due blocchi diversi sulla stessa
        // pagina: «I nostri corsi» e «Le escursioni», dalla stessa lista.
        const cat = (d.categoria || '').trim().toLowerCase()
        const items = cat ? tutte.filter(o => (o.categoria || '').toLowerCase() === cat) : tutte
        if (!items.length) return null
        return (
          <section key={block.id} style={{ padding: '72px 0', background: 'var(--sup)' }}>
            <div className="lbr-section">
              {d.titolo_sezione && (
                <h2 style={{ fontFamily: heading, fontSize: 'clamp(24px,3.5vw,38px)', fontWeight: 700, marginBottom: 40, textAlign: 'center', color: 'var(--txt)' }}
                  {...ricco(d.titolo_sezione)} />
              )}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: 20 }}>
                {items.map(o => {
                  // `rimasti` arriva già calcolato dal server: null vuol dire
                  // senza limite, che è diverso da zero.
                  const esaurita = o.rimasti !== null && o.rimasti <= 0
                  return (
                    <div key={o.id} style={{ background: 'var(--sup)', borderRadius: 16, overflow: 'hidden', boxShadow: '0 2px 16px rgba(0,0,0,0.07)', minWidth: 0, opacity: esaurita ? 0.6 : 1 }}>
                      {o.cover_url && <img src={o.cover_url} alt="" style={{ width: '100%', height: 170, objectFit: 'cover', display: 'block' }} />}
                      <div style={{ padding: '16px 18px' }}>
                        {o.categoria && (
                          <div style={{ fontSize: 11, fontWeight: 700, color: tinta(primary), textTransform: 'uppercase', letterSpacing: 0.6, marginBottom: 6, overflowWrap: 'anywhere' }}>{o.categoria}</div>
                        )}
                        <div style={{ fontWeight: 700, fontSize: 16, color: 'var(--txt)', marginBottom: 6, overflowWrap: 'anywhere' }} {...ricco(o.titolo)} />
                        {o.descrizione && <p style={{ fontSize: 13, color: 'var(--txt-tenue)', lineHeight: 1.5, margin: '0 0 12px' }} {...ricco(o.descrizione)} />}
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center', fontSize: 12, color: 'var(--txt-tenue)' }}>
                          {o.luogo && <span style={{ display: 'flex', alignItems: 'center', gap: 4, overflowWrap: 'anywhere' }}><MapPin size={12} strokeWidth={1.5} color={`var(--icon-color, ${primary})`} />{o.luogo}</span>}
                          {/* Il prezzo può essere nascosto o scritto a parole:
                              una cena alla carta non è «Gratis». */}
                          {o.mostra_prezzo !== false && (o.prezzo_testo
                            ? <span style={{ fontWeight: 700, color: tinta(primary), fontSize: 14, overflowWrap: 'anywhere' }}>{o.prezzo_testo}</span>
                            : o.prezzo > 0 ? <span style={{ fontWeight: 700, color: tinta(primary), fontSize: 14 }}>€{o.prezzo}</span> : null)}
                          {esaurita
                            ? <span style={{ fontWeight: 700, color: '#c53030' }}>Esaurito</span>
                            : o.rimasti !== null && o.rimasti <= 5 && <span>Restano {o.rimasti}</span>}
                        </div>
                        {o.cta_condizioni && (
                          <p style={{ fontSize: 11, color: 'var(--txt-fioco)', margin: '10px 0 0', lineHeight: 1.5 }} {...ricco(o.cta_condizioni)} />
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </section>
        )
      }

      case 'shop': {
        // La <section> e il titolo stanno qui, come in ogni blocco: è su questo
        // elemento che `applyBlockStyle` applica sfondo, spaziatura e
        // animazioni scelte nell'editor. Il catalogo, che ha bisogno del
        // browser (carrello, ordine), è un componente a parte.
        // Senza niente in vendita il blocco sparisce, come le Offerte: un titolo
        // con sotto il vuoto è peggio di nessun blocco. Per questo i prodotti
        // si caricano qui (come eventi e articoli) e non dentro ShopBlocco.
        const catShop = (d.categoria || '').trim().toLowerCase()
        const inVendita = catShop ? prodottiShop.filter(p => (p.categoria || '').trim().toLowerCase() === catShop) : prodottiShop
        if (!aziendaId || !inVendita.length) return null
        return (
          <section key={block.id} style={{ padding: '72px 0', background: 'var(--sup)' }}>
            <div className="lbr-section">
              {d.titolo_sezione && (
                <h2 style={{ fontFamily: heading, fontSize: 'clamp(24px,3.5vw,38px)', fontWeight: 700, marginBottom: 40, textAlign: 'center', color: cTitle }}
                  {...ricco(d.titolo_sezione)} />
              )}
              <ShopBlocco aziendaId={aziendaId} prodotti={prodottiShop} primary={primary} heading={heading}
                categoria={d.categoria || ''} formato={d.formato || ''} privacyUrl={privacyUrl} />
            </div>
          </section>
        )
      }

      case 'promozioni': {
        const now = new Date()
        const promo = (mini.promozioni?.length ? mini.promozioni : (d.items || [])).filter(p => p.title && (!p.expires_at || new Date(p.expires_at) >= now))
        if (!promo.length) return null
        const ctaHref = mini.booking_url || homeUrl
        const offerteBase = entityType === 'struttura' ? `/s/${slug}/offerte/` : entityType === 'ristorante' ? `/r/${slug}/offerte/` : `/a/${slug}/offerte/`
        return (
          <section key={block.id} style={{ padding: '72px 0', background: 'var(--sup)' }}>
            <div className="lbr-section">
              <h2 style={{ fontFamily: heading, fontSize: 'clamp(24px,3.5vw,38px)', fontWeight: 700, marginBottom: 12, textAlign: 'center', color: 'var(--txt)' }}>{tr('offers_title', lang)}</h2>
              <p style={{ textAlign: 'center', color: 'var(--txt-tenue)', marginBottom: 48, fontSize: 15 }}>{tr('offers_subtitle', lang)}</p>
              <ArrowCarousel primary={primary} perView={Math.min(promo.length, d.per_view || 3)} minCard={280} items={promo.map(p => {
                  const promoUrl = siteHref(p.cta_url?.trim() && p.cta_url !== '#' ? p.cta_url.trim() : ctaHref)
                  const isExternal = promoUrl?.startsWith('http') || promoUrl?.startsWith('tel:') || promoUrl?.startsWith('mailto:')
                  const hasDetail = p.description_full || (p.gallery || []).length > 0
                  return { key: p.id, node: (
                    <div style={{ background: 'var(--sup)', borderRadius: 16, overflow: 'hidden', boxShadow: '0 4px 24px rgba(0,0,0,0.08)', borderTop: `4px solid ${primary}`, display: 'flex', flexDirection: 'column', height: '100%', boxSizing: 'border-box' }}>
                      {p.cover_url && <img src={p.cover_url} alt={p.title} style={{ width: '100%', height: 180, objectFit: 'cover' }} />}
                      <div style={{ padding: '28px 24px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8, marginBottom: 14 }}>
                          {p.badge && <span style={{ display: 'inline-block', background: `${sec}18`, color: sitoScuro && resolveBlockBg(block.style, primary, sec).tono !== 'chiaro' ? readableOn(sec, '#161622', '#ffffff', 4.5) : sec, fontSize: 11, fontWeight: 700, padding: '4px 10px', borderRadius: 20, letterSpacing: 0.5, textTransform: 'uppercase' }}>{p.badge}</span>}
                        </div>
                        <h3 style={{ fontFamily: heading, fontSize: 22, fontWeight: 700, marginBottom: 12, color: 'var(--txt)' }} {...ricco(p.title)} />
                        {p.text && <p style={{ fontSize: 15, color: 'var(--txt-medio)', lineHeight: 1.7, marginBottom: 16, flex: 1 }} {...ricco(p.text)} />}
                        {p.expires_at && <div style={{ fontSize: 12, color: 'var(--txt-fioco)', marginBottom: 20 }}>Valida fino al {new Date(p.expires_at).toLocaleDateString('it-IT', { day: '2-digit', month: 'long', year: 'numeric' })}</div>}
                        <div style={{ marginTop: 'auto' }}>
                          {hasDetail ? (
                            <a href={`${offerteBase}${p.id}`} style={{ display: 'block', textAlign: 'center', padding: '13px 20px', background: primary, color: readableOn('#ffffff', primary, '#1a1a2e'), borderRadius: 10, fontSize: 14, fontWeight: 700, textDecoration: 'none' }}>
                              {p.cta_label || 'Scopri di più'}
                            </a>
                          ) : (p.cta_label && p.cta_url) ? (
                            <a href={promoUrl} {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})} style={{ display: 'block', textAlign: 'center', padding: '13px 20px', background: primary, color: readableOn('#ffffff', primary, '#1a1a2e'), borderRadius: 10, fontSize: 14, fontWeight: 700, textDecoration: 'none' }}>
                              {p.cta_label}
                            </a>
                          ) : null}
                        </div>
                      </div>
                    </div>
                  ) }
                })} />
            </div>
          </section>
        )
      }

      case 'pacchetti': {
        const packs = (mini.pacchetti?.length ? mini.pacchetti : (d.items || [])).filter(p => p.name)
        if (!packs.length) return null
        const pacchettiBase = entityType === 'struttura' ? `/s/${slug}/pacchetti/` : entityType === 'ristorante' ? `/r/${slug}/pacchetti/` : `/a/${slug}/pacchetti/`
        return (
          <section key={block.id} style={{ padding: '72px 0', background: 'var(--sup-2)' }}>
            <div className="lbr-section">
              <h2 style={{ fontFamily: heading, fontSize: 'clamp(24px,3.5vw,38px)', fontWeight: 700, marginBottom: 12, textAlign: 'center', color: cTitle }}>{d.titolo || tr('packages_title', lang)}</h2>
              <p style={{ textAlign: 'center', color: cBody || 'var(--txt-tenue)', marginBottom: 48, fontSize: 15 }}>{d.sottotitolo || tr('packages_subtitle', lang)}</p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 24 }}>
                {packs.map(p => {
                  const hasDetail = p.description_full || (p.gallery || []).length > 0
                  return (
                    <div key={p.id} style={{ background: 'var(--sup)', borderRadius: 20, overflow: 'hidden', boxShadow: '0 4px 24px rgba(0,0,0,0.08)', display: 'flex', flexDirection: 'column' }}>
                      {p.cover_url && <img src={p.cover_url} alt={p.name} style={{ width: '100%', height: 180, objectFit: 'cover' }} />}
                      <div style={{ padding: '28px 28px 0' }}>
                        {p.badge && <span style={{ display: 'inline-block', background: sec, color: readableOn('#ffffff', sec, '#1a1a2e'), fontSize: 11, fontWeight: 700, padding: '4px 12px', borderRadius: 20, letterSpacing: 0.5, textTransform: 'uppercase', marginBottom: 16 }}>{p.badge}</span>}
                        <h3 style={{ fontFamily: heading, fontSize: 22, fontWeight: 700, marginBottom: 6, color: 'var(--txt)' }} {...ricco(p.name)} />
                        {p.tagline && <p style={{ fontSize: 14, color: 'var(--txt-tenue)', marginBottom: 20, lineHeight: 1.5 }} {...ricco(p.tagline)} />}
                        {p.price && (
                          <div style={{ marginBottom: 24, borderTop: '1px solid var(--bordo)', paddingTop: 20 }}>
                            <span style={{ fontFamily: heading, fontSize: 40, fontWeight: 800, color: tinta(primary) }}>{p.price}</span>
                            {p.price_label && <span style={{ fontSize: 14, color: 'var(--txt-fioco)', marginLeft: 6 }}>/ {p.price_label}</span>}
                          </div>
                        )}
                      </div>
                      {(p.includes || []).filter(Boolean).length > 0 && (
                        <div style={{ padding: '0 28px 24px', flex: 1 }}>
                          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
                            {(p.includes || []).filter(Boolean).map((item, i) => (
                              <li key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', fontSize: 14, color: 'var(--txt-medio)' }}>
                                <span style={{ color: tinta(primary), fontWeight: 700, fontSize: 15, lineHeight: 1.3, flexShrink: 0 }}>✓</span>
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                      <div style={{ padding: '0 28px 28px', display: 'flex', flexDirection: 'column', gap: 10, marginTop: 'auto' }}>
                        {hasDetail && (
                          <a href={`${pacchettiBase}${p.id}`} style={{ display: 'block', textAlign: 'center', padding: '12px', background: 'transparent', color: tinta(primary), border: `2px solid ${tinta(primary)}`, borderRadius: 12, fontSize: 14, fontWeight: 700, textDecoration: 'none' }}>Scopri di più</a>
                        )}
                        {p.cta_label && p.cta_url && (
                          <a href={siteHref(p.cta_url)} target="_blank" rel="noopener noreferrer" style={{ display: 'block', textAlign: 'center', padding: '13px', background: primary, color: readableOn('#ffffff', primary, '#1a1a2e'), borderRadius: 12, fontSize: 15, fontWeight: 700, textDecoration: 'none' }}>{p.cta_label}</a>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </section>
        )
      }

      case 'eventi': {
        // Sotto quelli in programma, gli ultimi conclusi: per chi guarda il sito
        // sono la prova che le serate si fanno davvero. Si spengono dal blocco.
        // Gli eventi conclusi si sfogliano a pagine di «Quanti elementi» (vuoto = 6):
        // l'archivio resta intero e la pagina del sito non si allunga.
        // Con «solo passati» il blocco è l'archivio (una pagina «Eventi passati»):
        // niente programma sopra, e il titolo dice cos'è.
        const soloPassati = d.solo_passati === true
        const programma = soloPassati ? [] : eventi
        const perPagina = d.limit || 6
        const tuttiPassati = soloPassati || d.mostra_passati !== false ? eventiPassati : []
        const totPagine = Math.max(1, Math.ceil(tuttiPassati.length / perPagina))
        const pagina = Math.min(paginaPassati[block.id] || 1, totPagine)
        const passati = tuttiPassati.slice((pagina - 1) * perPagina, pagina * perPagina)
        const vaiAPagina = n => {
          setPaginaPassati(p => ({ ...p, [block.id]: n }))
          document.getElementById(`passati-${block.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
        const bottonePagina = attivo => ({ minWidth: 40, height: 40, padding: '0 10px', borderRadius: 20, border: `1px solid ${attivo ? tinta(primary) : 'var(--bordo)'}`, background: attivo ? tinta(primary) : 'transparent', color: attivo ? 'var(--sup)' : 'var(--txt)', fontWeight: 700, fontSize: 14, cursor: attivo ? 'default' : 'pointer', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' })
        if (!programma.length && !passati.length) return null
        // La forma delle locandine, se scelta: senza, la fascia di sempre.
        const forma = { rapporto: rapportoOppure(d.formato, null) }
        return (
          <section key={block.id} style={{ padding: '72px 0', background: 'var(--sup)' }}>
            <div className="lbr-section">
              {/* «Prossimi eventi» sopra un elenco di soli eventi conclusi
                  direbbe il falso: senza programma il titolo è solo «Eventi». */}
              <h2 id={soloPassati ? `passati-${block.id}` : undefined} style={{ fontFamily: heading, fontSize: 'clamp(24px,3.5vw,38px)', fontWeight: 700, marginBottom: soloPassati && !d.sottotitolo ? 36 : 12, textAlign: 'center', color: 'var(--txt)', scrollMarginTop: 96 }}>{d.titolo || tr(soloPassati ? 'past_events' : programma.length ? 'events_title' : 'events_title_all', lang)}</h2>
              {(d.sottotitolo || programma.length > 0) && (
                <p style={{ textAlign: 'center', color: 'var(--txt-tenue)', marginBottom: programma.length || soloPassati ? 48 : 0, fontSize: 15 }}>{d.sottotitolo || `${programma.length} ${tr(programma.length === 1 ? 'event_scheduled' : 'events_scheduled', lang)}`}</p>
              )}
              {programma.length > 0 && (
                <div style={{ display: 'grid', gridTemplateColumns: gridTemplate(d.columns, 280), gap: 16 }}>
                  {programma.slice(0, d.limit || programma.length).map(ev => renderEventoCard(ev, false, forma))}
                </div>
              )}
              {passati.length > 0 && <>
                {!soloPassati && <h3 style={{ fontFamily: heading, fontSize: 'clamp(18px,2.4vw,24px)', fontWeight: 700, textAlign: 'center', color: 'var(--txt)', margin: programma.length ? '56px 0 24px' : '28px 0 24px', scrollMarginTop: 96 }} id={`passati-${block.id}`}>{tr('past_events', lang)}</h3>}
                <div style={{ display: 'grid', gridTemplateColumns: gridTemplate(d.columns, 280), gap: 16 }}>
                  {passati.map(ev => renderEventoCard(ev, true, forma))}
                </div>
                {totPagine > 1 && (
                  <nav data-pagine-passati aria-label={tr('past_events', lang)} style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 6, flexWrap: 'wrap', marginTop: 32 }}>
                    <button type="button" aria-label={tr('page_prev', lang)} disabled={pagina === 1} onClick={() => vaiAPagina(pagina - 1)} style={{ ...bottonePagina(false), opacity: pagina === 1 ? 0.35 : 1, cursor: pagina === 1 ? 'default' : 'pointer' }}><ChevronLeft size={18} strokeWidth={2} /></button>
                    {numeriPagine(pagina, totPagine).map((n, i) => n === '…'
                      ? <span key={`s${i}`} style={{ color: 'var(--txt-tenue)', padding: '0 2px' }}>…</span>
                      : <button key={n} type="button" data-pagina={n} aria-current={n === pagina ? 'page' : undefined} aria-label={`${tr('page_n', lang)} ${n}`} onClick={() => n !== pagina && vaiAPagina(n)} style={bottonePagina(n === pagina)}>{n}</button>)}
                    <button type="button" aria-label={tr('page_next', lang)} disabled={pagina === totPagine} onClick={() => vaiAPagina(pagina + 1)} style={{ ...bottonePagina(false), opacity: pagina === totPagine ? 0.35 : 1, cursor: pagina === totPagine ? 'default' : 'pointer' }}><ChevronRight size={18} strokeWidth={2} /></button>
                  </nav>
                )}
              </>}
            </div>
          </section>
        )
      }

      case 'eventi_slider': {
        // Solo gli eventi in programma: le stesse schede dell'elenco, con la
        // locandina nella forma scelta qui (tutte uguali, o la fila si storce).
        const mostrati = eventi.slice(0, d.limit || eventi.length)
        if (!mostrati.length) return null
        const rapporto = rapportoOppure(d.formato, '4 / 5')
        const telefono = Math.min(Math.max(parseInt(d.per_view_mobile) || 1, 1), 2)
        const computer = Math.min(Math.max(parseInt(d.per_view_desktop) || 3, 2), 4)
        return (
          <section key={block.id} style={{ padding: '72px 0', background: 'var(--sup)' }}>
            <div className="lbr-section">
              <h2 style={{ fontFamily: heading, fontSize: 'clamp(24px,3.5vw,38px)', fontWeight: 700, marginBottom: d.sottotitolo ? 12 : 40, textAlign: 'center', color: 'var(--txt)' }}>{d.titolo || tr('events_title', lang)}</h2>
              {d.sottotitolo && <p style={{ textAlign: 'center', color: 'var(--txt-tenue)', marginBottom: 40, fontSize: 15 }}>{d.sottotitolo}</p>}
              <Scorrimento
                visibili={{ telefono, tablet: Math.max(telefono, 2), computer }} centra
                autoplay={d.autoplay !== false} intervallo={d.interval} primary={primary}
                schede={mostrati.map(ev => ({ key: ev.id, nodo: renderEventoCard(ev, false, { rapporto, soloLocandina: d.scheda === 'locandina' }) }))}
              />
              {/* Senza destinazione niente pulsante: un pulsante che non porta
                  da nessuna parte è peggio di un pulsante assente. */}
              {d.cta_url && (
                <div style={{ textAlign: 'center', marginTop: 36 }}>
                  <a href={siteHref(d.cta_url)} style={{ display: 'inline-block', padding: '14px 32px', background: primary, color: readableOn('#ffffff', primary, '#1a1a2e'), borderRadius: 50, fontWeight: 700, fontSize: 15, textDecoration: 'none' }}>{d.cta_label || tr('all_events', lang)}</a>
                </div>
              )}
            </div>
          </section>
        )
      }

      case 'news': {
        if (!articoli.length) return null
        return (
          <section key={block.id} style={{ padding: '72px 0', background: 'var(--sup-2)' }}>
            <div className="lbr-section">
              <h2 style={{ fontFamily: heading, fontSize: 'clamp(24px,3.5vw,38px)', fontWeight: 700, marginBottom: 12, textAlign: 'center', color: 'var(--txt)' }}>{d.titolo || tr('news_title', lang)}</h2>
              <p style={{ textAlign: 'center', color: 'var(--txt-tenue)', marginBottom: 48, fontSize: 15 }}>{d.sottotitolo || tr('news_subtitle', lang)}</p>
              <div style={{ display: 'grid', gridTemplateColumns: gridTemplate(d.columns, 280), gap: 20 }}>
                {articoli.slice(0, d.limit || articoli.length).map(art => (
                  <a key={art.id} href={`/blog/${art.slug}?back=${encodeURIComponent(homeUrl)}`}
                    style={{ background: 'var(--sup)', borderRadius: 14, overflow: 'hidden', display: 'block', textDecoration: 'none', color: 'inherit', boxShadow: '0 2px 8px rgba(0,0,0,0.05)', border: '1px solid var(--bordo)' }}>
                    {art.cover_url && <img src={art.cover_url} alt={art.title} style={{ width: '100%', height: 160, objectFit: 'cover', objectPosition: focalValido(art.cover_focal) || 'center', display: 'block' }} />}
                    <div style={{ padding: '16px 18px' }}>
                      {art.published_at && <div style={{ fontSize: 11, color: 'var(--txt-fioco)', marginBottom: 6 }}>{new Date(art.published_at).toLocaleDateString('it-IT', { day: '2-digit', month: 'long', year: 'numeric' })}</div>}
                      <div style={{ fontWeight: 700, fontSize: 15, color: 'var(--txt)', marginBottom: 8 }} {...ricco(art.title)} />
                      {art.excerpt && <div style={{ fontSize: 13, color: 'var(--txt-tenue)', lineHeight: 1.5 }}>{art.excerpt}</div>}
                      <div style={{ marginTop: 12, fontSize: 13, fontWeight: 700, color: tinta(primary) }}>{tr('read_arrow', lang)}</div>
                    </div>
                  </a>
                ))}
              </div>
              {articoli.length >= 6 && (
                <div style={{ textAlign: 'center', marginTop: 40 }}>
                  <a href={`/blog?azienda_id=${entity.azienda_id}`} style={{ display: 'inline-block', padding: '12px 32px', borderRadius: 50, border: `2px solid ${tinta(primary)}`, color: tinta(primary), fontWeight: 700, fontSize: 14, textDecoration: 'none' }}>
                    {tr('view_all_articles', lang)}
                  </a>
                </div>
              )}
            </div>
          </section>
        )
      }

      case 'form_builder':
        if (!d.form_token) return null
        return (
          <section key={block.id} style={{ padding: '72px 0', background: 'var(--sup-2)' }}>
            <div className="lbr-section" style={{ maxWidth: 620 }}>
              {d.titolo_sezione && (
                <h2 style={{ fontFamily: heading, fontSize: 'clamp(24px,3vw,38px)', fontWeight: 700, textAlign: 'center', color: 'var(--txt)', marginBottom: 40 }}>
                  {d.titolo_sezione}
                </h2>
              )}
              <FormBuilderBlock token={d.form_token} primary={primary} inverted={inverted} lang={lang} testoPulsante={d.testo_pulsante} />
            </div>
          </section>
        )

      case 'clienti': {
        const items = (d.items || []).filter(it => it.logo_url)
        if (!items.length) return null
        const doubled = [...items, ...items]
        const dur = `${Math.max(15, items.length * 3)}s`
        return (
          <section key={block.id} style={{ padding: '64px 0', background: 'var(--sup)', overflow: 'hidden' }}>
            {d.titolo && (
              <div className="lbr-section" style={{ marginBottom: 40 }}>
                <h2 style={{ fontFamily: heading, fontSize: 'clamp(24px,3vw,36px)', fontWeight: 700, textAlign: 'center', color: 'var(--txt)' }} {...ricco(d.titolo)} />
              </div>
            )}
            <div style={{ position: 'relative', overflow: 'hidden', WebkitMaskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)', maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)' }}>
              <div className="lbr-logo-track" style={{ animationDuration: dur }}>
                {doubled.map((it, i) => (
                  <div key={i} className="lbr-logo-item">
                    {it.link_url
                      ? <a href={siteHref(it.link_url)} target="_blank" rel="noopener noreferrer"><img src={it.logo_url} alt="" /></a>
                      : <img src={it.logo_url} alt="" />
                    }
                  </div>
                ))}
              </div>
            </div>
          </section>
        )
      }

      case 'vetrina':
        return <VetrinaGrid key={block.id} block={block} linkBase={linkBase} primary={primary} sec={sec} heading={heading} />

      case 'vetrina_dettaglio':
        return <VetrinaDettaglio key={block.id} block={block} linkBase={linkBase} primary={primary} sec={sec} heading={heading} entity={entity} entityType={entityType} privacyUrl={privacyUrl} />

      case 'offerta_dettaglio':
        return <OffertaDettaglio key={block.id} block={block} primary={primary} sec={sec} heading={heading} entity={entity} entityType={entityType} privacyUrl={privacyUrl} />

      default:
        return null
    }
  }

  // Senza una copertina col suo titolo la pagina non ha un H1: lo diventa il
  // primo titolo di sezione (vedi promuoviPrimoTitolo).
  // Come si compongono i titoli col carattere scelto (peso, spazio fra le
  // lettere, maiuscolo). Solo per i caratteri che lo dichiarano: con quelli di
  // sempre non esce nessuna regola. Serve `!important` perché ogni blocco
  // scrive il peso del suo titolo sull'elemento.
  const comeTitoli = stileTitoli(heading)
  // Su un sito col fondo scuro il colore del sito usato per scrivere (prezzi,
  // «Prenota →», social) può non leggersi: lì diventa una tinta che si legge.
  // Sui siti chiari la variabile non si dichiara e non cambia niente.
  const tintaSito = sitoScuro && primary ? readableOn(primary, '#161622', '#ffffff', 4.5) : null
  let mancaH1 = !blocks.flatMap(b => b?.type === 'sezione' && Array.isArray(b._blocchi) ? b._blocchi : [b]).some(b => (b?.type === 'hero' && b.data?.title) || (b?.type === 'hero_slider' && b.data?.slides?.[0]?.title))

  return (
    <>
      <style>{`
        .lbr-section { max-width: 1100px; margin: 0 auto; padding: 0 24px; }
        .lbr-carousel { scrollbar-width: none; -ms-overflow-style: none; }
        .lbr-carousel::-webkit-scrollbar { display: none; }
        .lbr-al-left,   .lbr-al-left *   { text-align: left   !important; }
        .lbr-al-center, .lbr-al-center * { text-align: center !important; }
        .lbr-al-right,  .lbr-al-right *  { text-align: right  !important; }
        /* Sezione scura o colorata (applyBlockStyle → .lbr-sez-inv): il testo sul
           fondo si schiarisce, ma le SCHEDE restano quelle della pagina — dentro
           tornano i colori della pagina, copiati in --p-… sulla radice. Una scheda
           si riconosce dal fondo var(--sup) / var(--sup-2). */
        .lbr-sez-inv [style*="var(--sup"] { --txt: var(--p-txt); --txt-medio: var(--p-txt-medio); --txt-tenue: var(--p-txt-tenue); --txt-fioco: var(--p-txt-fioco); --bordo: var(--p-bordo); --bordo-tenue: var(--p-bordo-tenue); --tinta: var(--p-tinta); --icon-color: var(--p-icon); }
        /* gli elementi a larghezza fissa/limitata (barrette, colonne maxWidth) seguono l'allineamento */
        .lbr-al-left   > .lbr-section > * { margin-left: 0    !important; margin-right: auto !important; }
        .lbr-al-center > .lbr-section > * { margin-left: auto !important; margin-right: auto !important; }
        .lbr-al-right  > .lbr-section > * { margin-left: auto !important; margin-right: 0    !important; }
        /* Blocchi che non usano .lbr-section (la copertina): il riquadro del testo
           e la fila dei pulsanti si dichiarano con .lbr-allinea e .lbr-riga. */
        .lbr-al-left  .lbr-allinea, .lbr-al-left  .lbr-allinea > * { margin-left: 0 !important; margin-right: auto !important; }
        .lbr-al-right .lbr-allinea, .lbr-al-right .lbr-allinea > * { margin-left: auto !important; margin-right: 0 !important; }
        .lbr-al-left  .lbr-riga { justify-content: flex-start !important; }
        .lbr-al-right .lbr-riga { justify-content: flex-end !important; }
        .lbr-al-center .lbr-hero-tipo { text-align: center; }
        .lbr-al-center .lbr-riga { justify-content: center !important; }
        .lbr-gallery { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
        .lbr-ft { display: grid; grid-template-columns: 1fr 1fr; gap: 48px; align-items: center; }
        .lbr-recapiti { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr); gap: 48px; align-items: stretch; }
        .lbr-recapiti.soli { grid-template-columns: minmax(0, 1fr); max-width: 560px; margin: 0 auto; }
        .lbr-listino { display: grid; grid-template-columns: minmax(0, 1fr); column-gap: 56px; }
        .lbr-listino.due { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); }
        /* Le linguette stanno al centro finché ci stanno; quando sono troppe
           scorrono di lato (i due margini automatici fanno tutte e due le cose). */
        .lbr-linguette { display: flex; gap: 4px; overflow-x: auto; scrollbar-width: none; }
        .lbr-linguette::-webkit-scrollbar { display: none; }
        .lbr-linguette::before, .lbr-linguette::after { content: ''; margin: auto; }
        .lbr-hero-split { display: grid; grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr); gap: clamp(32px, 5vw, 76px); align-items: center; }
        .lbr-hero-split-foto { aspect-ratio: 4 / 5; max-height: 640px; }
        /* Mosaico: quattro colonne, righe uguali; le tessere grandi ne prendono
           due. Il riempimento «denso» chiude i buchi che lascerebbero. */
        .lbr-mosaico { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); grid-auto-rows: 210px; grid-auto-flow: dense; gap: 16px; }
        .lbr-tessera { position: relative; display: flex; flex-direction: column; min-width: 0; padding: 26px; border-radius: 24px; overflow: hidden; box-sizing: border-box; transition: transform 0.35s ease, box-shadow 0.35s ease; }
        .lbr-tessera:hover { transform: translateY(-4px); box-shadow: 0 18px 44px rgba(0,0,0,0.14); }
        .lbr-tessera.grande { grid-column: span 2; grid-row: span 2; }
        .lbr-tessera.larga { grid-column: span 2; }
        .lbr-tessera.alta { grid-row: span 2; }
        @keyframes lbr-scorre { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        .lbr-scorre { display: flex; width: max-content; animation: lbr-scorre linear infinite; }
        @media (prefers-reduced-motion: reduce) { .lbr-scorre { animation: none; } .lbr-tessera { transition: none; } }
        @media (max-width: 980px) {
          .lbr-mosaico { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        }
        @media (max-width: 768px) {
          .lbr-hero-split { grid-template-columns: minmax(0, 1fr); }
          .lbr-hero-split-foto { aspect-ratio: 4 / 3; }
        }
        @media (max-width: 560px) {
          .lbr-mosaico { grid-template-columns: minmax(0, 1fr); grid-auto-rows: auto; }
          .lbr-tessera { min-height: 190px; grid-column: auto !important; grid-row: auto !important; }
          .lbr-tessera.grande, .lbr-tessera.alta { min-height: 320px; }
        }
        .lbr-ft-img { order: 0; }
        .lbr-ft-txt { order: 1; }
        .lbr-ft.inv .lbr-ft-img { order: 1; }
        .lbr-ft.inv .lbr-ft-txt { order: 0; }
        .lbr-steps { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 32px; }
        /* Team «editoriale»: una persona per riga, il ritratto cambia lato. */
        /* ⚠️ order sposta l'elemento ANCHE di colonna: nella riga invertita il
           ritratto finiva nella traccia larga e diventava enorme. Per questo a
           invertirsi sono le colonne, non solo l'ordine. */
        .lbr-team-ed { display: grid; grid-template-columns: 400px 1fr; gap: 64px; align-items: center; }
        .lbr-team-ed.inv { grid-template-columns: 1fr 400px; }
        .lbr-team-ed .lbr-team-foto { order: 0; }
        .lbr-team-ed .lbr-team-txt { order: 1; }
        .lbr-team-ed.inv .lbr-team-foto { order: 1; }
        .lbr-team-ed.inv .lbr-team-txt { order: 0; }
        @media (max-width: 768px) {
          .lbr-gallery { grid-template-columns: repeat(2, 1fr); }
          .lbr-section { padding: 0 16px; }
          .lbr-ft { grid-template-columns: 1fr !important; gap: 24px !important; }
          .lbr-recapiti { grid-template-columns: minmax(0, 1fr) !important; gap: 28px !important; }
          .lbr-listino.due { grid-template-columns: minmax(0, 1fr) !important; }
          .lbr-ft-img { order: 0 !important; }
          .lbr-ft-txt { order: 1 !important; }
          .lbr-team-ed { grid-template-columns: 1fr !important; gap: 24px !important; }
          .lbr-team-ed .lbr-team-foto { order: 0 !important; }
          .lbr-team-ed .lbr-team-txt { order: 1 !important; }
        }
        @keyframes lbr-logo-scroll { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        .lbr-logo-track { display: flex; gap: 48px; width: max-content; animation: lbr-logo-scroll linear infinite; align-items: center; padding: 16px 24px; }
        .lbr-logo-item img { height: 48px; max-width: 140px; object-fit: contain; filter: grayscale(100%) opacity(0.5); transition: filter 0.35s ease; display: block; }
        .lbr-logo-item img:hover { filter: grayscale(0%) opacity(1); }
        .lbr-logo-item a { display: block; }
        ${comeTitoli ? `.lbr-radice h1, .lbr-radice h2 { font-weight: ${comeTitoli.peso} !important; letter-spacing: ${comeTitoli.spazio} !important;${comeTitoli.maiuscolo ? ' text-transform: uppercase !important;' : ''} }${comeTitoli.unPeso ? ' .lbr-radice { font-synthesis-weight: none; }' : ''}` : ''}
      `}</style>
      <div ref={animRef} className="lbr-radice" style={{ '--icon-color': (entity?.theme?.iconColor || primary), ...(tintaSito ? { '--tinta': tintaSito } : {}), ...variabiliPagina(sitoScuro), '--p-tinta': tintaSito || primary, '--p-icon': (entity?.theme?.iconColor || primary) }}>
        {blocks.map((b, i) => {
          const disegna = (x, prossimo, primo) => {
            let el = applyBlockStyle(renderBlock(x, blockInverted(x, primary, sec), prossimo), x, { primary, secondary: sec })
            if (mancaH1 && el) { const r = promuoviPrimoTitolo(el); if (r.fatto) { el = r.el; mancaH1 = false } }
            if (el && !primo) el = cloneElement(el, { className: ((el.props.className || '') + ' lbr-reveal').trim() })
            return el
          }
          let el
          if (b?.type === 'sezione') {
            // Una sezione condivisa arriva qui solo dall'editor, che manda il suo
            // contenuto insieme al blocco (`_blocchi`): sul sito il server l'ha
            // già aperta in blocchi normali, e questo ramo non si incontra.
            const dentro = Array.isArray(b._blocchi) ? b._blocchi.filter(x => x && x.type !== 'sezione') : []
            const els = dentro.map((x, j) => disegna({ ...x, id: `${b.id}:${x.id}` }, dentro[j + 1] || blocks[i + 1], i === 0 && j === 0))
            el = els.some(Boolean) ? <div key={b.id}>{els}</div> : null
          } else el = disegna(b, blocks[i + 1], i === 0)
          if (!editor) return el
          return (
            <Fragment key={b.id}>
              {editor.punto?.prima === b.id && <PuntoScelto ai={editor.ai} telefono={editor.telefono} />}
              {sezionePerEditor(el, b, editor, { primo: i === 0, ultimo: i === blocks.length - 1, dopo: blocks[i + 1]?.id ?? null })}
            </Fragment>
          )
        })}
        {editor?.punto && blocks.length > 0 && !blocks.some(b => b?.id === editor.punto.prima) && <PuntoScelto ai={editor.ai} telefono={editor.telefono} />}
        {editor && !blocks.length && <PuntoScelto ai={editor.ai} primo telefono={editor.telefono} />}
      </div>
      {fotoGrande && <FotoGrande foto={fotoGrande.foto} indice={fotoGrande.i} lang={lang} onVai={i => setFotoGrande(f => f && { ...f, i })} onChiudi={() => setFotoGrande(null)} />}
    </>
  )
}

// `inverted`: la sezione è scura o del colore del sito — pulsante e link nel
// colore del sito lì sparirebbero, e diventano bianchi.
function NewsletterForm({ aziendaId, primary, privacyUrl, lang = 'it', inverted = false }) {
  const [email, setEmail] = useState('')
  const [privacy, setPrivacy] = useState(false)
  const [state, setState] = useState('idle')
  const [turnstileToken, setTurnstileToken] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    if (!privacy) return
    setState('loading')
    try {
      await guestFetch('/api/contatti/subscribe', {
        method: 'POST',
        body: JSON.stringify({ azienda_id: aziendaId, email, fonte: 'minisito', turnstileToken }),
      })
      setState('done')
    } catch { setState('error') }
  }

  if (state === 'done') return <p style={{ color: '#2d7a2d', fontWeight: 600 }}>{tr('newsletter_confirm', lang)}</p>
  return (
    <form onSubmit={handleSubmit}>
      <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
        <input type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder={tr('newsletter_email', lang)}
          style={{ flex: 1, padding: '12px 16px', borderRadius: 50, border: '1px solid var(--bordo)', fontSize: 15, outline: 'none' }} />
        <button type="submit" disabled={!privacy || state === 'loading'}
          style={{ padding: '12px 24px', borderRadius: 50, background: inverted ? '#ffffff' : primary, color: inverted ? readableOn(primary, '#ffffff', '#1a1a2e', 4.5) : readableOn('#ffffff', primary, '#1a1a2e'), opacity: privacy ? 1 : 0.55, border: 'none', cursor: privacy ? 'pointer' : 'not-allowed', fontWeight: 700, fontSize: 15 }}>
          {state === 'loading' ? '...' : tr('subscribe', lang)}
        </button>
      </div>
      <label style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: 12, color: 'var(--txt-tenue)', cursor: 'pointer' }}>
        <input type="checkbox" checked={privacy} onChange={e => setPrivacy(e.target.checked)} style={{ marginTop: 1, flexShrink: 0 }} />
        <span>{tr('consent_privacy', lang)} <a href={privacyUrl} style={{ color: tinta(primary) }}>{tr('privacy_policy', lang)}</a></span>
      </label>
      <Turnstile onToken={setTurnstileToken} />
    </form>
  )
}

// `inverted`: la sezione ha un fondo scuro o del colore del sito. Le etichette
// usano le variabili della sezione; i pulsanti lì diventano bianchi, come nel
// blocco Pulsante, perché nel colore del sito sparirebbero nel fondo.
function FormBuilderBlock({ token, primary, inverted = false, lang = 'it', testoPulsante = '' }) {
  const [form, setForm]               = useState(null)
  const [loading, setLoading]         = useState(true)
  const [dati, setDati]               = useState({})
  const [hp, setHp]                   = useState('')
  // Da quando il modulo è aperto: il server distingue così una persona col
  // completamento automatico da un robot (lib/campo-trappola.js).
  const apertoIl = useRef(Date.now())
  const [currentStep, setCurrentStep] = useState(0)
  const [submitting, setSubmitting]   = useState(false)
  const [success, setSuccess]         = useState(false)
  const [error, setError]             = useState('')

  useEffect(() => {
    fetch(`${API_BASE_FB}/api/form-builder/public/${token}?lang=${lang}`)
      .then(r => r.json())
      .then(d => { if (d.error) throw new Error(d.error); setForm(d) })
      .catch(e => setError(e.message))
      .finally(() => setLoading(false))
  }, [token, lang])

  function setField(id, value) { setDati(d => ({ ...d, [id]: value })) }

  const allStepNumbers = form
    ? [...new Set((form.campi || []).map(c => c.step ?? 0))].sort((a, b) => a - b)
    : [0]
  const totalSteps = Math.max(allStepNumbers.length, 1)
  const isMultiStep = !!(form?.multi_step && totalSteps > 1)
  const currentStepNumber = allStepNumbers[currentStep] ?? 0

  const visibleCampi = (form?.campi || []).filter(c => {
    if (isMultiStep && (c.step ?? 0) !== currentStepNumber) return false
    return campoVisibile(c, dati)
  })

  function handleNext() {
    const mancanti = visibleCampi.filter(c => {
      if (c.tipo === 'consenso' || c.required) {
        const val = dati[c.id]
        return typeof val === 'boolean' ? !val : !String(val ?? '').trim()
      }
      return false
    })
    if (mancanti.length) { setError(`${tr('required_prefix', lang)} ${mancanti.map(c => c.label).join(', ')}`); return }
    setError('')
    setCurrentStep(s => s + 1)
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    if (isMultiStep && currentStep < totalSteps - 1) { handleNext(); return }

    const datiPuliti = {}
    for (const c of (form?.campi || [])) {
      if (campoVisibile(c, dati)) datiPuliti[c.id] = dati[c.id]
    }
    const mancanti = (form?.campi || []).filter(c => {
      if (!campoVisibile(c, dati)) return false
      if (c.tipo === 'consenso' || c.required) {
        const val = datiPuliti[c.id]
        return typeof val === 'boolean' ? !val : !String(val ?? '').trim()
      }
      return false
    })
    if (mancanti.length) { setError(`${tr('required_prefix', lang)} ${mancanti.map(c => c.label).join(', ')}`); return }

    setSubmitting(true)
    try {
      const res = await fetch(`${API_BASE_FB}/api/form-builder/public/${token}/submit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...datiPuliti, _hp: hp, _t: Date.now() - apertoIl.current }),
      })
      const body = await res.json()
      if (!res.ok) throw new Error(body.error || tr('send_error', lang))
      if (redirectModulo(body.redirect_url)) window.location.href = redirectModulo(body.redirect_url)
      else setSuccess(true)
    } catch (e) { setError(e.message) }
    setSubmitting(false)
  }

  const inp = { padding: '11px 14px', border: '1px solid var(--bordo)', borderRadius: 10, fontSize: 15, outline: 'none', width: '100%', display: 'block', fontFamily: 'inherit', boxSizing: 'border-box' }
  const pulsanteFondo = inverted ? '#ffffff' : (primary || '#1a1a2e')
  const pulsanteScritta = inverted ? readableOn(primary || '#1a1a2e', '#ffffff', '#1a1a2e', 4.5) : readableOn('#ffffff', primary || '#1a1a2e', '#1a1a2e')
  const link = 'var(--tinta, #2b6cb0)'

  if (loading) return <p style={{ color: 'var(--txt-tenue)', textAlign: 'center' }}>{tr('loading_form', lang)}</p>
  if (error && !form) return <p style={{ color: '#c53030', textAlign: 'center' }}>{error}</p>
  if (success) return <p style={{ color: '#2d7a2d', fontWeight: 600, textAlign: 'center', padding: '32px 0' }}>{tr('form_sent', lang)}</p>

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>

      {isMultiStep && (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
            <span style={{ fontSize: 13, color: 'var(--txt-tenue)' }}>{tr('form_step', lang)} {currentStep + 1}/{totalSteps}</span>
            <span style={{ fontSize: 12, color: 'var(--txt-fioco)' }}>{Math.round(((currentStep + 1) / totalSteps) * 100)}%</span>
          </div>
          <div style={{ height: 4, background: '#eee', borderRadius: 2 }}>
            <div style={{ height: '100%', background: primary || '#1a1a2e', borderRadius: 2, width: `${((currentStep + 1) / totalSteps) * 100}%`, transition: 'width 0.3s ease' }} />
          </div>
        </div>
      )}

      {form?.descrizione && <p style={{ fontSize: 14, color: 'var(--txt-tenue)', margin: '0 0 8px' }} {...ricco(form.descrizione)} />}
      {visibleCampi.map(c => (
        <div key={c.id}>
          {c.tipo === 'consenso' ? (
            <label style={{ display: 'flex', alignItems: 'flex-start', gap: 8, cursor: 'pointer', fontSize: 14, color: 'var(--txt-medio)' }}>
              <input type="checkbox" checked={!!dati[c.id]} onChange={e => setField(c.id, e.target.checked)} required style={{ width: 16, height: 16, marginTop: 2, flexShrink: 0 }} />
              <span>
                {c.privacy_url ? (
                  <a href={safeUrl(c.privacy_url) || '#'} target="_blank" rel="noopener noreferrer" style={{ color: link }}>
                    {c.label || 'Accetto il trattamento dei dati personali'}
                  </a>
                ) : (
                  c.label || 'Accetto il trattamento dei dati personali'
                )}
                <span style={{ color: '#c53030' }}> *</span>
              </span>
            </label>
          ) : c.tipo === 'consenso_marketing' ? (
            <label style={{ display: 'flex', alignItems: 'flex-start', gap: 8, cursor: 'pointer', fontSize: 14, color: 'var(--txt-medio)' }}>
              <input type="checkbox" checked={!!dati[c.id]} onChange={e => setField(c.id, e.target.checked)} style={{ width: 16, height: 16, marginTop: 2, flexShrink: 0 }} />
              <span>
                {c.privacy_url ? (
                  <a href={safeUrl(c.privacy_url) || '#'} target="_blank" rel="noopener noreferrer" style={{ color: link }}>
                    {c.label || 'Acconsento a ricevere comunicazioni commerciali'}
                  </a>
                ) : (
                  c.label || 'Acconsento a ricevere comunicazioni commerciali'
                )}
              </span>
            </label>
          ) : (
            <>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: 'var(--txt)', marginBottom: 5 }}>
                {c.label}{c.required && <span style={{ color: '#c53030' }}> *</span>}
              </label>
              {c.tipo === 'textarea' ? (
                <textarea value={dati[c.id] || ''} onChange={e => setField(c.id, e.target.value)} placeholder={c.placeholder} rows={4} style={{ ...inp, resize: 'vertical' }} />
              ) : c.tipo === 'select' ? (
                <select value={dati[c.id] || ''} onChange={e => setField(c.id, e.target.value)} style={inp}>
                  <option value="">{tr('select_ph', lang)}</option>
                  {(c.opzioni || []).map((op, i) => <option key={i} value={op}>{op}</option>)}
                </select>
              ) : c.tipo === 'checkbox' ? (
                <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontSize: 14, color: 'var(--txt-medio)' }}>
                  <input type="checkbox" checked={!!dati[c.id]} onChange={e => setField(c.id, e.target.checked)} style={{ width: 16, height: 16 }} />
                  {c.placeholder || tr('yes', lang)}
                </label>
              ) : (
                <input type={c.tipo} autoComplete={completamentoDi(c)} value={dati[c.id] || ''} onChange={e => setField(c.id, e.target.value)} placeholder={c.placeholder} style={inp} />
              )}
            </>
          )}
        </div>
      ))}
      {/* Campo trappola anti-robot: IN FONDO, lontano dai campi che il browser
          compila da solo (lib/campo-trappola.js). */}
      <div style={{ position: 'absolute', left: '-9999px', opacity: 0, height: 0, overflow: 'hidden' }} aria-hidden="true">
        <input tabIndex={-1} autoComplete="off" value={hp} onChange={e => setHp(e.target.value)} name="_controllo" />
      </div>
      {error && <p style={{ color: '#c53030', fontSize: 13, margin: 0 }}>{error}</p>}
      <div style={{ display: 'flex', gap: 8 }}>
        {isMultiStep && currentStep > 0 && (
          <button type="button" onClick={() => { setError(''); setCurrentStep(s => s - 1) }}
            style={{ flex: 1, padding: '13px', background: 'var(--sup-2)', color: 'var(--txt-medio)', border: 'none', borderRadius: 10, fontWeight: 600, fontSize: 15, cursor: 'pointer' }}>
            ← {tr('back', lang)}
          </button>
        )}
        {isMultiStep && currentStep < totalSteps - 1 ? (
          <button type="button" onClick={handleNext}
            style={{ flex: 1, padding: '13px', background: pulsanteFondo, color: pulsanteScritta, border: 'none', borderRadius: 10, fontWeight: 700, fontSize: 16, cursor: 'pointer' }}>
            {tr('next', lang)} →
          </button>
        ) : (
          <button type="submit" disabled={submitting}
            style={{ flex: 1, padding: '13px', background: pulsanteFondo, color: pulsanteScritta, border: 'none', borderRadius: 10, fontWeight: 700, fontSize: 16, cursor: submitting ? 'not-allowed' : 'pointer' }}>
            {submitting ? tr('sending', lang) : (String(testoPulsante || '').trim() || tr('send', lang))}
          </button>
        )}
      </div>
    </form>
  )
}
