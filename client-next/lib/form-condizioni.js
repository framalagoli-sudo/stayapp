// «Mostra solo se…» dei moduli: una domanda si vede solo quando un'altra ha
// una certa risposta (es. «Di dove sei?» solo se «Sei di Terni?» = No).
//
// Senza dipendenze: la usano il blocco Modulo dei siti, la pagina /form e la
// route che riceve le risposte. Una regola sola, perché se il browser nasconde
// una domanda e il server la pretende comunque, chi compila non riesce mai a
// inviare (era così fino al 04/12/2026 per le domande obbligatorie nascoste).
export function campoVisibile(campo, dati = {}) {
  if (!campo?.condizione?.campo_id) return true
  const rawVal = dati[campo.condizione.campo_id]
  const val = typeof rawVal === 'boolean' ? String(rawVal) : String(rawVal ?? '').toLowerCase()
  const target = String(campo.condizione.valore ?? '').toLowerCase()
  switch (campo.condizione.operatore) {
    case 'eq':       return val === target
    case 'neq':      return val !== target
    case 'contains': return val.includes(target)
    default:         return true
  }
}

// Le risposte delle sole domande visibili: quelle nascoste non si salvano
// (una risposta data e poi nascosta cambiando idea non è più vera).
export function soloVisibili(campi = [], dati = {}) {
  const fuori = {}
  for (const c of campi) if (campoVisibile(c, dati) && c.id in dati) fuori[c.id] = dati[c.id]
  return fuori
}
