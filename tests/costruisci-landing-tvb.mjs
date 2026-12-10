// Metodo TVB: landing «Richiedi una call» (per le campagne) + pagina /grazie +
// il modulo che raccoglie i contatti (10/12/2026, richiesta di Francesco; testi
// da «Prompt_Oltrenova_MetodoTVB.md» del cliente). Senza intestazione e piede del
// sito: chi arriva da un'inserzione ha una sola cosa da fare.
// Passa dalle route con un super_admin di passaggio (@playwright.internal),
// creato e cancellato qui. Rilanciabile: riscrive modulo e pagine se ci sono già.
//
// Uso: cd tests && node costruisci-landing-tvb.mjs [--senza-notifica] [--pubblica]
//   --senza-notifica  il modulo non scrive a tvbinvestment@gmail.com (per le prove)
//   --pubblica        pubblica le due pagine (altrimenti restano in bozza)
import { createClient } from '@supabase/supabase-js'
import { config } from 'dotenv'
import { randomBytes, randomUUID } from 'crypto'

config({ path: '.env.test', quiet: true })
const { SUPABASE_URL, SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY } = process.env
const BASE = 'https://www.oltrenova.com'
const SITO = 'https://www.metodotvb.it'
const admin = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } })

const AZIENDA = 'c310f465-ab17-4d53-bc25-4aca7de5e54d'
const ENTITA = 'd722468f-0c93-4be2-9882-ac3e8ca156c9'   // Metodo TVB, attività, slug metodotvb
const NOME_MODULO = 'Richiedi una call — landing'
const SLUG = 'richiedi-call'
const SLUG_GRAZIE = 'grazie'
const WHATSAPP = 'https://wa.me/393203531544'
const PUBBLICA = process.argv.includes('--pubblica')
const NOTIFICA = process.argv.includes('--senza-notifica') ? '' : 'tvbinvestment@gmail.com'
const stato = PUBBLICA ? 'pubblicata' : 'bozza'

const id = () => randomUUID()
const t = (text, marks) => ({ type: 'text', text, ...(marks ? { marks } : {}) })
const b = text => t(text, [{ type: 'bold' }])
const a = (text, href) => t(text, [{ type: 'link', attrs: { href, target: null } }])
const p = (...pezzi) => ({ type: 'paragraph', attrs: { textAlign: null }, content: pezzi })
const pc = (...pezzi) => ({ type: 'paragraph', attrs: { textAlign: 'center' }, content: pezzi })
const doc = (...par) => ({ type: 'doc', content: par })
const CTA = '#richiedi-call'

let uid = null
try {
  const email = `probe-landing-tvb-${Date.now()}@playwright.internal`, password = randomBytes(24).toString('base64url') + 'Aa1!'
  const { data: u, error: eu } = await admin.auth.admin.createUser({ email, password, email_confirm: true }); if (eu) throw eu
  uid = u.user.id
  await admin.from('profiles').upsert({ id: uid, role: 'super_admin', full_name: 'Landing Metodo TVB' }, { onConflict: 'id' })
  const { data: s, error: es } = await createClient(SUPABASE_URL, SUPABASE_ANON_KEY, { auth: { persistSession: false } }).auth.signInWithPassword({ email, password }); if (es) throw es
  const api = async (metodo, percorso, corpo) => {
    const r = await fetch(BASE + percorso, { method: metodo, headers: { Authorization: `Bearer ${s.session.access_token}`, 'content-type': 'application/json' }, body: corpo ? JSON.stringify(corpo) : undefined })
    const txt = await r.text(); let j; try { j = JSON.parse(txt) } catch { j = txt }
    if (!r.ok) throw new Error(`${metodo} ${percorso} → ${r.status} ${txt.slice(0, 200)}`)
    return j
  }

  // ── il modulo ──
  const { data: esistente } = await admin.from('form_builder').select('id, campi').eq('azienda_id', AZIENDA).eq('nome', NOME_MODULO).maybeSingle()
  const modulo = esistente || await api('POST', '/api/form-builder', { azienda_id: AZIENDA, nome: NOME_MODULO })
  // Gli id delle domande restano quelli di prima: le risposte già arrivate li usano.
  const idc = label => esistente?.campi?.find(c => c.label === label)?.id || randomUUID()
  const campi = [
    { id: idc('Nome e cognome'), tipo: 'text', label: 'Nome e cognome', required: true, placeholder: '', opzioni: [] },
    { id: idc('Telefono'), tipo: 'tel', label: 'Telefono', required: true, placeholder: '', opzioni: [] },
    { id: idc('Email'), tipo: 'email', label: 'Email', required: true, placeholder: '', opzioni: [] },
    { id: idc('Capitale che valuti di investire'), tipo: 'select', label: 'Capitale che valuti di investire', required: false, placeholder: '',
      opzioni: ['Fino a 50.000 €', '50.000–100.000 €', '100.000–250.000 €', 'Oltre 250.000 €', 'Preferisco parlarne in call'] },
    { id: idc('Quando preferisci essere ricontattato?'), tipo: 'select', label: 'Quando preferisci essere ricontattato?', required: false, placeholder: '',
      opzioni: ['Mattina', 'Pomeriggio', 'Sera'] },
    { id: idc('Ho letto e accetto la Privacy Policy'), tipo: 'consenso', label: 'Ho letto e accetto la Privacy Policy', required: true, placeholder: '', opzioni: [], privacy_url: `${SITO}/privacy` },
    { id: idc('Acconsento a ricevere comunicazioni su nuove opportunità'), tipo: 'consenso_marketing', label: 'Acconsento a ricevere comunicazioni su nuove opportunità', required: false, placeholder: '', opzioni: [], privacy_url: '' },
  ]
  await api('PATCH', `/api/form-builder/${modulo.id}`, {
    campi, attivo: true, email_notifica: NOTIFICA,
    descrizione: 'Ti ricontattiamo entro 24 ore lavorative.',
    redirect_url: `${SITO}/p/${SLUG_GRAZIE}`,
    tag_auto: ['Landing richiedi call'],
  })
  const { data: m } = await admin.from('form_builder').select('token').eq('id', modulo.id).single()
  console.log('modulo', modulo.id, esistente ? '(riscritto)' : '(creato)', NOTIFICA ? `→ avvisi a ${NOTIFICA}` : '(senza avvisi)')

  // La foto della copertina: per ora la prima della home (un immobile loro),
  // al posto del segnaposto [FOTO HERO]. Si cambia con un clic dall'editor.
  const { data: home } = await admin.from('pagine').select('blocks').eq('entity_id', ENTITA).eq('slug', '__home__').single()
  const fotoHero = home.blocks.find(x => x.type === 'hero_slider')?.data?.slides?.[0]?.image_url || ''

  const CHIARO = { bg: 'white' }
  const SCURO = { bg: 'dark' }
  const blocks = [
    // 3.2 Hero (fondo scuro del sito)
    { id: id(), type: 'hero', data: {
      layout: 'split', occhiello: 'SVILUPPO E INVESTIMENTI IMMOBILIARI IN UMBRIA',
      title: 'Tuffati anche tu nel vero business immobiliare.',
      tagline: 'Acquistiamo, valorizziamo e rivendiamo immobili ad alto potenziale. Tu partecipi agli utili, noi ci occupiamo di tutto il resto.<br><br><small>Call conoscitiva gratuita, telefonica o online, con un socio fondatore.</small>',
      bg_image_url: fotoHero, cta1_text: 'Richiedi una call', cta1_url: CTA, cta2_text: '', cta2_url: '',
    } },
    // riquadro di fiducia
    { id: id(), type: 'citazione', data: { text: 'Non proponiamo investimenti che non faremmo noi stessi. In ogni operazione investiamo per primi il nostro capitale.', author: '', role: '' }, style: { paddingY: 'compact' } },
    // 3.3 Fascia numeri
    { id: id(), type: 'stats', data: { titolo: '', items: [
      { id: id(), value: '+100', label: 'operazioni immobiliari concluse dai soci fondatori' },
      { id: id(), value: '+70', label: 'immobili a reddito nel patrimonio dei soci' },
      { id: id(), value: '+25', label: 'anni di esperienza tra imprenditoria e professione tecnica' },
      { id: id(), value: '28–37%', label: 'ROI delle precedenti operazioni concluse*' },
    ] }, style: { glow: 'secondary' } },
    { id: id(), type: 'about', data: { title: '', text: doc(pc(t('*Dato indicativo relativo a operazioni private già concluse. I dettagli vengono illustrati durante la call. I risultati passati non sono garanzia di risultati futuri.'))) }, style: { paddingY: 'compact', align: 'center' } },
    // 3.4 Il problema / l'opportunità
    { id: id(), type: 'about', data: { title: 'Il mattone rende. Gestirlo, molto meno.', text: doc(
      p(t('Investire nel mercato immobiliare può dare risultati importanti. Però trovare l\'immobile giusto, progettarlo, gestire il cantiere, i permessi e la vendita richiede tempo, competenze e una rete di professionisti che pochi hanno.')),
      p(t('Con MetodoTVB® entri in operazioni già selezionate e analizzate, e le segue dall\'inizio alla fine un team che le fa di mestiere.')),
    ) }, style: CHIARO },
    // 3.5 Come funziona
    { id: id(), type: 'steps', data: { titolo: 'Come funziona', items: [
      { id: id(), icon: 'phone', title: 'Richiedi una call', text: 'Ci racconti i tuoi obiettivi e ti spieghiamo come lavoriamo e come valutiamo le opportunità.' },
      { id: id(), icon: 'briefcase', title: 'Valuti l\'operazione', text: 'Ti presentiamo l\'operazione in corso: immobile, progetto, costi, tempi e scenario di vendita. Decidi tu, con tutti i numeri in mano.' },
      { id: id(), icon: 'euro', title: 'Partecipi agli utili', text: 'Noi gestiamo acquisto, progettazione, cantiere e vendita. Tu partecipi ai profitti senza oneri burocratici, tecnici o commerciali.' },
    ] }, style: CHIARO },
    { id: id(), type: 'pulsante', data: { text: 'Richiedi una call', url: CTA, size: 'large', align: 'center', style: 'filled' }, style: { ...CHIARO, paddingY: 'compact' } },
    // 3.6 Il Metodo TVB
    { id: id(), type: 'titolo', data: { size: 'medium', title: 'Tre fasi. Nove passaggi. Niente lasciato al caso.',
      subtitle: 'Ogni operazione segue lo stesso processo strutturato: dalla scelta dell\'immobile fino alla vendita.' }, style: { etichetta: 'IL METODO' } },
    { id: id(), type: 'paragrafi', data: { titolo: '', items: [
      { id: id(), icon: 'target', title: 'T — TARGET', text: '<b>Individuiamo l\'opportunità giusta</b><br><br>1. Analisi del mercato e delle zone ad alto potenziale<br>2. Selezione dell\'immobile e studio dei comparabili<br>3. Due diligence tecnica, urbanistica e analisi del rischio' },
      { id: id(), icon: 'wrench', title: 'V — VALORIZZAZIONE', text: '<b>Trasformiamo l\'immobile</b><br><br>4. Progetto architettonico e piano dei costi<br>5. Gestione del cantiere con imprese di fiducia<br>6. Controllo di tempi, qualità e budget' },
      { id: id(), icon: 'trending-up', title: 'B — BUSINESS', text: '<b>Realizziamo il valore</b><br><br>7. Strategia di commercializzazione<br>8. Vendita dell\'immobile valorizzato<br>9. Rendicontazione e ripartizione degli utili tra i partner' },
    ] } },
    // 3.7 Perché sceglierci (mosaico 2×2: con le card a griglia sarebbero 3+1)
    { id: id(), type: 'mosaico', data: { titolo: 'Perché scegliere MetodoTVB®', items: [
      { id: id(), size: 'wide', icon: 'handshake', title: 'Interessi allineati', text: 'I soci investono per primi in ogni operazione. Se guadagni tu, guadagniamo noi.' },
      { id: id(), size: 'wide', icon: 'layers', title: 'Competenze integrate', text: 'Analisi finanziaria, progettazione architettonica, gestione del cantiere e commercializzazione in un\'unica struttura.' },
      { id: id(), size: 'wide', icon: 'shield', title: 'Approccio non speculativo', text: 'Ogni operazione parte da analisi del rischio e studio dei comparabili di mercato. Decidiamo con i numeri, non con le sensazioni.' },
      { id: id(), size: 'wide', icon: 'check-circle', title: 'Chiavi in mano', text: 'Partecipi ai profitti senza occuparti di burocrazia, tecnici o vendita.' },
    ] }, style: CHIARO },
    // 3.8 Chi siamo
    { id: id(), type: 'about', data: { title: 'Tre professionisti, un unico metodo.', text: doc(
      p(t('TVB Investment nasce dall\'unione di tre professionisti con competenze complementari: mercato immobiliare, edilizia e progettazione tecnica. Non siamo semplici intermediari: individuiamo, acquisiamo e sviluppiamo le opportunità, e le condividiamo con una rete selezionata di investitori partner.')),
    ) } },
    { id: id(), type: 'team', data: { titolo: '', variant: 'ritratti', items: [
      { id: id(), nome: 'Gianluca Boccacci', ruolo: '[RUOLO]', bio: '', photo_url: '' },
      { id: id(), nome: 'Marco Trombetti', ruolo: '[RUOLO]', bio: '', photo_url: '' },
      { id: id(), nome: '[NOME TERZO SOCIO]', ruolo: '[RUOLO]', bio: '', photo_url: '' },
    ] } },
    // 3.9 Progetti: tenuta fuori finché non arrivano le foto prima/dopo.
    // 3.10 FAQ
    { id: id(), type: 'faq', data: { titolo: 'Domande frequenti', items: [
      { id: id(), question: 'Chi può diventare partner?', answer: 'Chi vuole investire nel mercato immobiliare senza occuparsi della gestione. In call valutiamo insieme se le nostre operazioni sono in linea con i tuoi obiettivi.' },
      { id: id(), question: 'Quanto capitale serve per partecipare?', answer: 'Dipende dall\'operazione. L\'importo e le modalità di partecipazione li definiamo durante la call. [OPPURE: a partire da € X]' },
      { id: id(), question: 'Quanto dura un\'operazione?', answer: 'Dipende dal tipo di immobile e dall\'intervento. Per ogni operazione presentiamo un cronoprogramma con i tempi previsti di acquisto, lavori e vendita.' },
      { id: id(), question: 'Che rendimenti hanno avuto le operazioni precedenti?', answer: 'Le precedenti operazioni di MetodoTVB® hanno generato un ROI tra il 28% e il 37%. Sono operazioni private già concluse, e i dettagli li illustriamo durante la call. I risultati passati non sono garanzia di risultati futuri.' },
      { id: id(), question: 'Quali sono i rischi?', answer: 'Come ogni investimento, anche quello immobiliare comporta dei rischi. Per questo ogni operazione parte da un\'analisi del rischio e dei comparabili di mercato, e i soci investono per primi il proprio capitale.' },
      { id: id(), question: 'Come vengono divisi gli utili?', answer: 'Secondo condizioni documentate e firmate da tutti i soci prima dell\'avvio dell\'operazione. Nessuna sorpresa.' },
      { id: id(), question: 'Cosa succede durante la call?', answer: 'Parli direttamente con un socio fondatore. Ti spiega il metodo, come valutiamo le opportunità e le operazioni disponibili. Nessun impegno.' },
    ] }, style: CHIARO },
    // 3.11 CTA finale + modulo (l'àncora è sul titolo: chi preme un pulsante vede titolo e modulo)
    { id: id(), type: 'titolo', data: { size: 'medium', title: 'Scopri le nostre opportunità.',
      subtitle: 'Richiedi una call conoscitiva con un socio fondatore. Gratuita e senza impegno.' }, style: { ...SCURO, anchor: 'richiedi-call', glow: 'secondary' } },
    { id: id(), type: 'form_builder', data: { form_token: m.token, titolo_sezione: '', testo_pulsante: 'Richiedi una call' }, style: { ...SCURO, paddingY: 'compact' } },
    { id: id(), type: 'pulsante', data: { text: 'Preferisci WhatsApp? Scrivici', url: WHATSAPP, size: 'medium', align: 'center', style: 'outline' }, style: { ...SCURO, paddingY: 'compact' } },
    // 3.13 Piede della landing (quello del sito porterebbe alle altre pagine)
    { id: id(), type: 'about', data: { title: '', text: doc(
      pc(b('TVB Investment srl'), t(' · P.IVA 01753240553')),
      pc(t('Via Galvani 14, 05100 Terni (TR)')),
      pc(a('tvbinvestment@gmail.com', 'mailto:tvbinvestment@gmail.com'), t(' · '), a('320 353 1544', 'tel:+393203531544'), t(' · '), a('347 117 3499', 'tel:+393471173499')),
      pc(a('metodotvb.it', `${SITO}/`), t(' · '), a('Privacy Policy', `${SITO}/privacy`), t(' · '), a('Cookie Policy', `${SITO}/cookie`)),
      pc(t('Le informazioni presenti in questa pagina hanno carattere informativo e non costituiscono offerta al pubblico di prodotti finanziari né sollecitazione all\'investimento. I rendimenti indicati si riferiscono a operazioni passate e non sono garanzia di risultati futuri.')),
    ) }, style: { paddingY: 'compact', align: 'center' } },
  ]

  const salvaPagina = async (slug, titolo, blocchi, seo) => {
    const { data: gia } = await admin.from('pagine').select('id').eq('entity_id', ENTITA).eq('slug', slug).maybeSingle()
    const pg = gia || await api('POST', '/api/pagine', { entity_tipo: 'attivita', entity_id: ENTITA, titolo, slug, status: 'bozza', nel_menu: false })
    await api('PATCH', `/api/pagine/${pg.id}`, { titolo, blocks: blocchi, nel_menu: false, status: stato, hide_header: true, hide_footer: true, ...seo })
    console.log('pagina', slug, pg.id, gia ? '(riscritta)' : '(creata)', stato, `→ ${SITO}/p/${slug}`)
  }

  await salvaPagina(SLUG, 'Richiedi una call', blocks, {
    seo_title: 'Investimenti immobiliari in Umbria — Richiedi una call | MetodoTVB®',
    seo_description: 'Acquistiamo, valorizziamo e rivendiamo immobili ad alto potenziale. Tu partecipi agli utili, noi ci occupiamo di tutto il resto. Call conoscitiva gratuita con un socio fondatore.',
  })

  // 3.12 Pagina di ringraziamento
  await salvaPagina(SLUG_GRAZIE, 'Richiesta ricevuta', [
    { id: id(), type: 'titolo', data: { size: 'large', title: 'Richiesta ricevuta!',
      subtitle: 'Un socio fondatore ti contatterà a breve per fissare la call. Nel frattempo, se vuoi, scrivici su WhatsApp.' }, style: { bg: 'dark', paddingY: 'spacious', glow: 'secondary' } },
    { id: id(), type: 'pulsante', data: { text: 'Scrivici su WhatsApp', url: WHATSAPP, size: 'large', align: 'center', style: 'filled' }, style: { bg: 'dark', paddingY: 'none' } },
    { id: id(), type: 'pulsante', data: { text: 'Torna al sito', url: `${SITO}/`, size: 'medium', align: 'center', style: 'outline' }, style: { bg: 'dark', paddingY: 'spacious' } },
  ], { seo_title: 'Richiesta ricevuta | MetodoTVB®', seo_description: 'Grazie: un socio fondatore ti contatterà a breve per fissare la call.' })
} catch (e) {
  console.log('ERRORE: ' + e.message); process.exitCode = 1
} finally {
  if (uid) { try { await admin.auth.admin.deleteUser(uid) } catch {} }
}
