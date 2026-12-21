// Il colore del sito, reso leggibile su un fondo — senza perderne la tinta.
//
// `readableOn` (lib/blockTypes.js) quando un colore non si legge lo SOSTITUISCE
// con un altro: giusto per un testo su un pulsante, sbagliato per le icone e i
// prezzi di una pagina che deve sembrare del cliente. Il turchese di un sito su
// bianco (2,4) diventava nero, e la pagina non era più sua.
//
// Qui lo stesso colore si scurisce (su un fondo chiaro) o si schiarisce (su un
// fondo scuro) a piccoli passi, finché non raggiunge la soglia. Un colore che si
// legge già resta identico. Senza dipendenze: lo usano le pagine pubbliche.

const HEX = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i

// Un valore arrivato dai dati del cliente finisce in una proprietà CSS: passa
// solo un esadecimale, il resto torna al ripiego.
export function coloreValido(valore, ripiego) {
  return typeof valore === 'string' && HEX.test(valore.trim()) ? valore.trim() : ripiego
}

function rgb(hex) {
  let h = hex.replace('#', '')
  if (h.length === 3) h = h.split('').map(c => c + c).join('')
  return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16))
}
function hex([r, g, b]) {
  return '#' + [r, g, b].map(v => Math.round(Math.min(255, Math.max(0, v))).toString(16).padStart(2, '0')).join('')
}
function luminanza([r, g, b]) {
  const l = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4 }
  return 0.2126 * l(r) + 0.7152 * l(g) + 0.0722 * l(b)
}
function contrasto(a, b) {
  const [x, y] = [luminanza(a), luminanza(b)].sort((p, q) => q - p)
  return (x + 0.05) / (y + 0.05)
}

export function tintaLeggibile(colore, fondo = '#ffffff', soglia = 4.5) {
  const c = rgb(coloreValido(colore, '#1a1a2e'))
  const f = rgb(coloreValido(fondo, '#ffffff'))
  if (contrasto(c, f) >= soglia) return hex(c)
  const verso = luminanza(f) > 0.4 ? 0 : 255
  for (let t = 0.05; t <= 1.0001; t += 0.05) {
    const m = c.map(v => v + (verso - v) * t)
    if (contrasto(m, f) >= soglia) return hex(m)
  }
  return verso ? '#ffffff' : '#000000'
}

// Il testo da scrivere sopra un fondo pieno del colore del sito (un pulsante).
export function testoSu(fondo) {
  const f = rgb(coloreValido(fondo, '#1a1a2e'))
  return contrasto([255, 255, 255], f) >= 4.5 || contrasto([255, 255, 255], f) >= contrasto([26, 26, 46], f) ? '#ffffff' : '#1a1a2e'
}
