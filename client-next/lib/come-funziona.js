// «Come funziona» di un evento (migration 150): le righe scritte dal locale.
//
// Un posto solo per la regola, perché la leggono in tre: le route che salvano
// (pannello e duplicazione) e il riquadro della pagina, che deve mostrare
// esattamente quello che il server ha accettato.
//
// Prezzo, quota, cosa comprende e annullamento NON stanno qui: li scrive la
// pagina dai dati dell'evento. Copiati a mano in una riga, al primo cambio
// d'impostazione direbbero una cosa e l'evento ne farebbe un'altra — è successo
// (Garage 22: «48 ore» scritto, 24 impostato).
//
// Nessuna dipendenza: lo legge anche il browser.

export const RIGHE_MASSIME = 5
export const LUNGHEZZA_RIGA = 140

// Quello che arriva (dal pannello, dal database, da chiunque) diventa un elenco
// di righe di testo, senza vuoti, nei limiti. Qualsiasi altra forma → [].
export function righeComeFunziona(valore) {
  if (!Array.isArray(valore)) return []
  return valore
    .filter(r => typeof r === 'string')
    .map(r => r.replace(/\s+/g, ' ').trim().slice(0, LUNGHEZZA_RIGA))
    .filter(Boolean)
    .slice(0, RIGHE_MASSIME)
}
