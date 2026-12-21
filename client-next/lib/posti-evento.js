// Quanti posti restano, e per chi.
//
// ⛔ La formula `seats_total - seats_booked` era scritta a mano in undici punti
// (sito, app del QR, pannello, tre route). Con i posti riservati le risposte
// diventano DUE — quella per il pubblico e quella per il titolare — e undici
// copie da tenere allineate sono undici occasioni di sbagliarne una.
//
//   liberiOnline → quello che il sito può ancora vendere (al netto dei riservati)
//   liberi       → quello che resta davvero in sala (per il pannello)
//
// I posti riservati esistono perché un canale — il telefono — non scrive nel
// sistema: gli si tiene una quota, e il sito non può sovravvendere nemmeno se
// nessuno segna niente. Chi prende una prenotazione a mano può usarli: sono suoi.
//
// ⚠️ Nessuna dipendenza (le opzioni sono a loro volta senza): lo importano sia
// i componenti del browser sia le route.
import { opzioniPubbliche } from './opzioni-evento'
import { postiVisibili } from './mostra-posti'

export function postiEvento(evento) {
  const capienza = Number(evento?.seats_total) || 0
  const prenotati = Math.max(0, Number(evento?.seats_booked) || 0)
  // Capienza non impostata = posti illimitati: è la convenzione di sempre.
  if (!capienza) {
    return { illimitato: true, capienza: 0, riservati: 0, prenotati, liberi: null, liberiOnline: null, limiteOnline: 0 }
  }
  // Riservare più della capienza vorrebbe dire non vendere niente online: si
  // accetta, ma non si va sotto zero né sopra la capienza.
  const riservati = Math.min(Math.max(Number(evento?.posti_riservati) || 0, 0), capienza)
  const limiteOnline = capienza - riservati
  return {
    illimitato: false,
    capienza,
    riservati,
    prenotati,
    liberi: Math.max(0, capienza - prenotati),
    liberiOnline: Math.max(0, limiteOnline - prenotati),
    limiteOnline,
  }
}

// Quello che il pubblico sa dei posti: quanti se ne possono ancora prenotare
// online (`posti_online`, null = senza limite), e basta. Capienza, prenotati e
// riservati non escono: con due di loro e i posti online il terzo si ricava per
// sottrazione, e i riservati dicono quanti posti il locale tiene per il
// telefono — un dato suo, non dei visitatori (segnalato il 30/09/2026 dalla
// sonda delle colonne pubbliche). Le route pubbliche passano tutte da qui.
// `incassa` = il locale ha un conto che incassa: serve a dire la quota vera
// delle opzioni (senza conto si paga tutto sul posto).
export function postiPubblici(evento, { incassa = false } = {}) {
  const { seats_total, seats_booked, posti_riservati, opzioni_prenotate, packages, acconto_percentuale, mostra_posti, mostra_posti_soglia, ...resto } = evento || {}
  const p = postiEvento({ seats_total, seats_booked, posti_riservati })
  // Se il numero si scrive lo decide il locale (lib/mostra-posti.js): esce solo
  // il sì/no, mai la regola né la soglia.
  const visibilita = { mostra_posti, mostra_posti_soglia }
  // Le opzioni hanno posti e posti per il telefono loro: escono solo come
  // «quanti se ne possono ancora prenotare», con la stessa regola.
  const opzioni = opzioniPubbliche({ packages, opzioni_prenotate, acconto_percentuale, ...visibilita }, { incassa })
  return {
    ...resto,
    packages: opzioni,
    posti_online: p.illimitato ? null : p.liberiOnline,
    posti_visibili: postiVisibili(p, visibilita),
    // Quanto si paga prenotando, per un evento a prezzo unico: la stessa regola
    // delle opzioni (0 senza un conto che incassa, o se non c'è niente da
    // pagare). Il riquadro «Come funziona» ne fa la frase. Con le opzioni la
    // quota sta in ognuna, e questa resta 0.
    quota: !opzioni.length && incassa && Number(resto.price) > 0
      ? Math.min(100, Math.max(0, parseInt(acconto_percentuale) || 0)) : 0,
  }
}

// Sotto questa soglia si avvisa chi organizza: è il momento in cui deve
// smettere di dire sì al telefono. Non è una preferenza da configurare — una
// tendina in più su un pannello che nessuno apre non salva nessun evento.
export const SOGLIA_AVVISO = 5
