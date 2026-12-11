// Toglie quello che un giro di sonde interrotto ha lasciato in produzione.
//
// Una sonda pulisce da sé nel suo `finally`, ma se il processo viene fermato da
// fuori (memoria del PC, finestra chiusa) il `finally` non gira: il 18/11 e
// l'11/12 `probe-enumerazione` si è fermata a metà dentro il deploy, senza un
// errore, e le aziende «ZZ-ENUM-…» sono rimaste visibili nel pannello.
//
// Tocca solo ciò che porta i nostri segni di prova, ed è più vecchio di
// TRE_ORE (così non porta via i dati di una sonda che sta girando adesso):
//   - aziende la cui ragione sociale comincia con «ZZ-» o «ZZ » (convenzione
//     delle sonde, CLAUDE.md nota 48), cancellate con `cancellaAziendaDiProva`,
//     che passa dalla route e stacca anche gli indirizzi da Vercel;
//   - account `@playwright.internal`, dominio finto che nessun cliente può avere
//     (fra questi l'utente super_admin degli smoke: lasciarlo vivo è un rischio).
//
// Gira in deploy.ps1 prima delle sonde. `--simula` dice cosa toglierebbe.
import { admin, cancellaAziendaDiProva } from './probe-auth.mjs'

const TRE_ORE = 3 * 60 * 60 * 1000
const SIMULA = process.argv.includes('--simula')
const limite = new Date(Date.now() - TRE_ORE).toISOString()

const { data: aziende, error } = await admin.from('aziende')
  .select('id, ragione_sociale, created_at')
  .or('ragione_sociale.like.ZZ-*,ragione_sociale.like."ZZ *"')
  .lt('created_at', limite)
if (error) { console.error('lettura aziende:', error.message); process.exit(1) }

const account = []
for (let pagina = 1; ; pagina++) {
  const { data, error: e } = await admin.auth.admin.listUsers({ page: pagina, perPage: 1000 })
  if (e) { console.error('lettura account:', e.message); process.exit(1) }
  account.push(...data.users.filter(u => (u.email || '').toLowerCase().endsWith('@playwright.internal') && u.created_at < limite))
  if (data.users.length < 1000) break
}

if (!aziende.length && !account.length) { console.log('nessun resto di sonde da togliere'); process.exit(0) }

for (const a of aziende) {
  console.log(`${SIMULA ? 'toglierei' : 'tolgo'} l'azienda di prova «${a.ragione_sociale}» (${a.created_at.slice(0, 10)})`)
  if (!SIMULA) await cancellaAziendaDiProva(a.id)
}
for (const u of account) {
  console.log(`${SIMULA ? 'toglierei' : 'tolgo'} l'account di prova ${u.email} (${u.created_at.slice(0, 10)})`)
  if (!SIMULA) {
    const { error: e } = await admin.auth.admin.deleteUser(u.id)
    if (e) console.error('  non riuscito:', e.message)
  }
}
