// Dove porta un modulo dopo l'invio (`form_builder.redirect_url`): una pagina
// web vera (http/https) o un percorso dello stesso sito. Nient'altro.
// Senza dipendenze: la leggono la route che salva e il browser che segue.
//
// ⛔ Il valore lo scrive il titolare e il browser del visitatore lo segue con
// `window.location.href`: un `javascript:` girerebbe nella pagina — anche su
// www.oltrenova.com, dove vive la sessione del pannello.
export function redirectModulo(valore) {
  const u = typeof valore === 'string' ? valore.trim() : ''
  if (!u || u.length > 500) return ''
  if (/^https?:\/\/[^\s<>"']+$/i.test(u)) return u
  if (u.startsWith('/') && !u.startsWith('//') && !u.includes('\\') && !/\s/.test(u)) return u
  return ''
}
