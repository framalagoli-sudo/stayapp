'use client'
// «Come funziona»: il riquadro di un evento, sotto il titolo o dopo la descrizione (lo sceglie il locale).
//
// Nasce da Garage 22 (21/12/2026): il «Come funziona?» lo scrivevano a mano in
// fondo alla descrizione, dopo la biografia dell'artista, e lì si perdeva. E ci
// copiavano cose che l'evento sa già — tanto che in cinque serate il testo
// diceva «annullabile fino a 48 ore prima» mentre l'evento era impostato a 24.
//
// Due parti:
//  - le tessere, scritte DAI DATI: prezzo, cosa comprende (o le proposte coi loro
//    prezzi), come si paga, fino a quando si annulla. Non le scrive nessuno,
//    quindi non possono contraddire quello che l'evento fa davvero;
//  - le righe scritte dal locale (`come_funziona`, migration 150) per quello che
//    i dati non sanno: «Il live show è offerto da noi», «Parental advisory».
//
// Niente da dire = il riquadro non c'è. Lo usano la pagina dell'evento e l'app
// del QR, con i loro colori (`colori`); l'accento è il colore del sito.
import { Ticket, CircleCheck, CreditCard, CalendarX, Check } from 'lucide-react'
import { prezzoPersona, cosaComprende } from '@/lib/prezzo-evento'
import { fraseQuota } from '@/lib/opzioni-evento'
import { righeComeFunziona, ordineComeFunziona } from '@/lib/come-funziona'
import { coloreValido, tintaLeggibile } from '@/lib/colore-leggibile'

const TESTI = {
  it: {
    titolo: 'Come funziona', prezzo: 'Prezzo', comprende: 'Cosa comprende', proposte: 'Le proposte',
    paga: 'Come si paga', annulla: 'Se non puoi più venire', gratuito: 'Gratuito', perPersona: 'a persona', da: 'da',
  },
  en: {
    titolo: 'How it works', prezzo: 'Price', comprende: 'What’s included', proposte: 'The options',
    paga: 'How to pay', annulla: 'If you can’t make it', gratuito: 'Free', perPersona: 'per person', da: 'from',
  },
}

const CHIARI = { testo: '#1a1a2e', tenue: '#5f5f6b', superficie: '#ffffff', bordo: '#ececf1' }

export default function ComeFunziona({ evento, lang = 'it', primary = '#00b5b5', fraseTermine = null, colori = CHIARI, raggio = 18 }) {
  if (!evento) return null
  const t = TESTI[lang === 'en' ? 'en' : 'it']
  const c = { ...CHIARI, ...colori }
  // Il colore del sito entra in proprietà CSS: solo un esadecimale. L'accento è
  // lo stesso colore, scurito o schiarito quanto basta per leggersi sulla
  // superficie (un turchese su bianco resta turchese, più profondo).
  const base = coloreValido(primary, '#00b5b5')
  const superficie = coloreValido(c.superficie, '#ffffff')
  const accento = tintaLeggibile(base, superficie, 4.5)

  const opzioni = Array.isArray(evento.packages) ? evento.packages : []
  const mostraPrezzo = evento.mostra_prezzo_pagina !== false
  const tessere = []

  if (opzioni.length) {
    // Con più proposte, ognuna col suo prezzo e la sua frase di pagamento: è
    // quello che si sceglie sotto, detto prima di arrivarci.
    tessere.push({
      chiave: 'proposte', voce: 'prezzo', icona: Ticket, etichetta: t.proposte, largo: true,
      corpo: (
        <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: 10 }}>
          {opzioni.map(o => (
            <li key={o.id} style={{ minWidth: 0 }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', gap: '2px 10px' }}>
                <span style={{ fontSize: 15, fontWeight: 700, color: c.testo, overflowWrap: 'anywhere' }}>{o.name}</span>
                {mostraPrezzo && <span style={{ fontSize: 15, fontWeight: 700, color: accento }}>{Number(o.price) > 0 ? `€${Number(o.price)}` : t.gratuito}</span>}
              </div>
              {o.description && <div style={{ fontSize: 13.5, color: c.tenue, lineHeight: 1.5, overflowWrap: 'anywhere' }}>{o.description}</div>}
              {Number(o.price) > 0 && <div style={{ fontSize: 12.5, color: c.tenue, marginTop: 2 }}>{fraseQuota(Number(o.quota) || 0, lang)}</div>}
            </li>
          ))}
        </ul>
      ),
    })
  } else {
    const prezzo = mostraPrezzo ? prezzoPersona(evento, null, { gratuito: t.gratuito, perPersona: t.perPersona, da: t.da }) : null
    if (prezzo) tessere.push({ chiave: 'prezzo', voce: 'prezzo', icona: Ticket, etichetta: t.prezzo, valore: prezzo })
    const comprende = cosaComprende(evento)
    if (comprende) tessere.push({ chiave: 'comprende', voce: 'comprende', icona: CircleCheck, etichetta: t.comprende, valore: comprende })
    // Come si paga: dalla quota decisa dal server (0 se il locale non incassa
    // online). Su un evento senza niente da pagare non c'è niente da dire.
    if (Number(evento.price) > 0 && evento.prezzo_modo !== 'gratuito') {
      tessere.push({ chiave: 'paga', voce: 'paga', icona: CreditCard, etichetta: t.paga, valore: fraseQuota(Number(evento.quota) || 0, lang) })
    }
  }
  if (fraseTermine) tessere.push({ chiave: 'annulla', voce: 'annulla', icona: CalendarX, etichetta: t.annulla, valore: fraseTermine })

  const righe = righeComeFunziona(evento.come_funziona)
  if (!tessere.length && !righe.length) return null

  // L'ordine lo sceglie il locale (migration 151). Le tessere che si seguono
  // stanno nella stessa griglia; le righe del locale sono un blocco a sé, nel
  // punto in cui le ha messe.
  const gruppi = []
  for (const voce of ordineComeFunziona(evento.come_funziona_ordine)) {
    if (voce === 'righe') { if (righe.length) gruppi.push({ righe: true }); continue }
    const tessera = tessere.find(x => x.voce === voce)
    if (!tessera) continue
    const ultimo = gruppi[gruppi.length - 1]
    if (ultimo?.tessere) ultimo.tessere.push(tessera)
    else gruppi.push({ tessere: [tessera] })
  }

  const tinta = `color-mix(in srgb, ${base} 7%, ${superficie})`
  const cerchio = `color-mix(in srgb, ${base} 16%, ${superficie})`

  return (
    <section data-come-funziona aria-label={t.titolo}
      style={{ background: c.superficie, border: `1px solid ${c.bordo}`, borderRadius: raggio, padding: 'clamp(16px, 3vw, 22px)', marginBottom: 28, boxShadow: '0 6px 24px -14px rgba(20,20,40,0.25)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
        <span aria-hidden="true" style={{ width: 22, height: 3, borderRadius: 2, background: accento }} />
        <h2 style={{ margin: 0, fontSize: 12.5, fontWeight: 800, letterSpacing: '0.12em', textTransform: 'uppercase', color: accento }}>{t.titolo}</h2>
      </div>

      {gruppi.map((g, gi) => g.righe ? (
        <ul key="righe" data-righe-come-funziona style={{ listStyle: 'none', margin: gi ? '16px 0 0' : 0, padding: 0, display: 'grid', gap: 10 }}>
          {righe.map((r, i) => (
            <li key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', fontSize: 15, color: c.testo, lineHeight: 1.5, overflowWrap: 'anywhere' }}>
              <span aria-hidden="true" style={{ width: 22, height: 22, borderRadius: '50%', background: cerchio, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 1 }}>
                <Check size={13} strokeWidth={2.2} color={accento} />
              </span>
              <span style={{ minWidth: 0 }}>{r}</span>
            </li>
          ))}
        </ul>
      ) : (
        <div key={g.tessere[0].chiave} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 200px), 1fr))', gap: 10, marginTop: gi ? 16 : 0 }}>
          {g.tessere.map(({ chiave, icona: Icona, etichetta, valore, corpo, largo }) => (
            <div key={chiave} data-tessera={chiave}
              style={{ background: tinta, borderRadius: Math.max(8, raggio - 6), padding: 14, display: 'flex', gap: 12, alignItems: 'flex-start', minWidth: 0, gridColumn: largo ? '1 / -1' : undefined }}>
              <span aria-hidden="true" style={{ width: 34, height: 34, borderRadius: '50%', background: cerchio, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Icona size={17} strokeWidth={1.5} color={accento} />
              </span>
              <div style={{ minWidth: 0, flex: 1 }}>
                <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: c.tenue, marginBottom: 4 }}>{etichetta}</div>
                {corpo || <div style={{ fontSize: 15, fontWeight: 600, color: c.testo, lineHeight: 1.45, overflowWrap: 'anywhere' }}>{valore}</div>}
              </div>
            </div>
          ))}
        </div>
      ))}
    </section>
  )
}
