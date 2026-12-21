'use client'
// «Duplica»: un evento nuovo che parte da uno che c'è già.
//
// Garage 22 fa quasi sempre la stessa serata — stessa formula, stesso prezzo,
// stesse condizioni — e cambia artista, data e locandina. Riscriverla da zero
// ogni volta voleva dire ricopiare a mano, e ricopiando si sbaglia.
//
// Si chiedono solo le due cose che cambiano sempre: titolo e data. Il resto lo
// copia il server (POST /api/eventi/[id]/duplica), e l'evento nuovo nasce in
// bozza: va online solo quando lo si pubblica.
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { apiFetch } from '../../../lib/api'
import { perCampoDataOra, daCampoDataOra } from '@/lib/fuso'
import { X } from 'lucide-react'

const SETTIMANA = 7 * 24 * 3600_000

export default function DuplicaEvento({ evento, fuso, onClose }) {
  const router = useRouter()
  // Proposta: una settimana dopo, alla stessa ora — è il ritmo delle serate
  // fisse. Si cambia con un clic.
  const proposta = evento?.date_start ? new Date(new Date(evento.date_start).getTime() + SETTIMANA).toISOString() : null
  const [titolo, setTitolo] = useState(evento?.title || '')
  const [data, setData] = useState(proposta ? perCampoDataOra(proposta, fuso) : '')
  const [inCorso, setInCorso] = useState(false)
  const [errore, setErrore] = useState('')

  async function crea(e) {
    e.preventDefault()
    setErrore('')
    if (!titolo.trim()) { setErrore('Scrivi il titolo.'); return }
    const inizio = daCampoDataOra(data, fuso)
    if (!inizio) { setErrore('Scegli data e ora.'); return }
    setInCorso(true)
    try {
      const nuovo = await apiFetch(`/api/eventi/${evento.id}/duplica`, {
        method: 'POST', body: JSON.stringify({ title: titolo.trim(), date_start: inizio.toISOString() }),
      })
      router.push(`/admin/eventi/${nuovo.id}`)
      onClose?.()
    } catch (err) {
      setErrore(err.message || 'Non è riuscito. Riprova.')
      setInCorso(false)
    }
  }

  return (
    <div role="dialog" aria-modal="true" aria-label="Duplica l’evento" data-finestra-duplica
      onClick={e => { if (e.target === e.currentTarget && !inCorso) onClose?.() }}
      onKeyDown={e => { if (e.key === 'Escape' && !inCorso) onClose?.() }}
      style={{ position: 'fixed', inset: 0, background: 'rgba(20,20,35,0.45)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
      <form onSubmit={crea}
        style={{ background: '#fff', borderRadius: 14, padding: 24, width: '100%', maxWidth: 460, boxShadow: '0 20px 60px -20px rgba(0,0,0,0.4)', maxHeight: '90vh', overflowY: 'auto' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12, marginBottom: 6 }}>
          <h3 style={{ margin: 0, fontSize: 18 }}>Duplica l’evento</h3>
          <button type="button" onClick={onClose} disabled={inCorso} aria-label="Chiudi"
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#888', padding: 2 }}>
            <X size={18} strokeWidth={1.5} />
          </button>
        </div>
        <p style={{ margin: '0 0 18px', fontSize: 13, color: '#666', lineHeight: 1.55 }}>
          Copiamo l’ultima versione salvata: descrizione, «Come funziona», prezzi e proposte, posti, acconto,
          pulsante e condizioni, annullamento, avvisi. <strong>Non copiamo</strong> la locandina e le prenotazioni.
          Il nuovo evento nasce <strong>in bozza</strong>: sul sito compare quando lo pubblichi.
        </p>

        <label style={lbl}>Titolo</label>
        <input value={titolo} onChange={e => setTitolo(e.target.value)} required autoFocus style={inp} />

        <label style={{ ...lbl, marginTop: 14 }}>Data e ora di inizio</label>
        <input type="datetime-local" value={data} onChange={e => setData(e.target.value)} required style={inp} />
        <p style={{ margin: '6px 0 0', fontSize: 12, color: '#767676' }}>
          Ti proponiamo una settimana dopo, alla stessa ora. Se l’originale ha un orario di fine, lo spostiamo insieme.
        </p>

        {errore && <p role="alert" style={{ color: '#c00', fontSize: 13, margin: '14px 0 0' }}>{errore}</p>}

        <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', flexWrap: 'wrap', marginTop: 20 }}>
          <button type="button" onClick={onClose} disabled={inCorso}
            style={{ padding: '10px 16px', background: 'none', border: '1px solid #ddd', borderRadius: 8, fontSize: 14, cursor: 'pointer', color: '#555' }}>
            Annulla
          </button>
          <button type="submit" disabled={inCorso}
            style={{ padding: '10px 18px', background: '#1a1a2e', color: '#fff', border: 'none', borderRadius: 8, fontSize: 14, fontWeight: 600, cursor: inCorso ? 'wait' : 'pointer' }}>
            {inCorso ? 'Creo la copia…' : 'Crea la copia'}
          </button>
        </div>
      </form>
    </div>
  )
}

const lbl = { display: 'block', fontSize: 13, fontWeight: 600, color: '#444', marginBottom: 5 }
const inp = { width: '100%', padding: '10px 12px', borderRadius: 8, border: '1px solid #ddd', fontSize: 14, boxSizing: 'border-box' }
