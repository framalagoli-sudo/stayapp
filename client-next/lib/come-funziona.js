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

// Dove sta il riquadro (migration 151): sotto il titolo, com'era, o dopo la
// descrizione. Qualunque altro valore → sotto il titolo.
export const POSIZIONI = ['inizio', 'fine']
export function posizioneComeFunziona(valore) {
  return POSIZIONI.includes(valore) ? valore : 'inizio'
}

// Le voci del riquadro, nell'ordine di sempre. «prezzo» vale anche per le
// proposte di un evento con le opzioni (sono il suo prezzo); «righe» sono le
// righe scritte dal locale, che restano un blocco unico.
export const VOCI = ['prezzo', 'comprende', 'paga', 'annulla', 'righe']
export const NOMI_VOCI = {
  prezzo: 'Prezzo', comprende: 'Cosa comprende', paga: 'Come si paga', annulla: 'Annullamento', righe: 'Le tue righe',
}

// L'ordine scelto, sempre completo: le chiavi del catalogo nell'ordine dato
// (senza doppioni, le sconosciute via), poi quelle mancanti nell'ordine di
// sempre. Così una voce nuova aggiunta al catalogo compare anche dove l'ordine
// era già stato scelto.
export function ordineComeFunziona(valore) {
  const scelte = Array.isArray(valore) ? valore.filter((v, i) => VOCI.includes(v) && valore.indexOf(v) === i) : []
  return [...scelte, ...VOCI.filter(v => !scelte.includes(v))]
}
