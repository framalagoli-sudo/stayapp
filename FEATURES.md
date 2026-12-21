# FEATURES — Roadmap prodotto StayApp

Documento vivo. Aggiornato sessione per sessione.

> ⚠️ **Nota di lettura (11/08/2026).** Questo file contiene anche la **cronaca storica** del prodotto: alcune sezioni raccontano fasi già superate. In particolare **Railway è dismesso** — il backend Express in `server/` non esiste più (rimosso il 13/07/2026), le API sono le route Next in `client-next/app/api/`. Ovunque si legga "env var su Railway", **oggi vanno su Vercel**. Le sezioni che descrivono la migrazione Railway→Vercel sono storia, non lavoro da fare: quella migrazione è **completa**. Per lo stato attuale fai fede a `CLAUDE.md`.

Ultima revisione: **2026-12-21** — 🧾 **Eventi, chiesto da Garage 22**: (1) **«Come funziona»** — un riquadro subito sotto il titolo, su tutti gli eventi (pagina e app del QR), con prezzo, cosa comprende, come si paga e fino a quando si annulla scritti dalle impostazioni, più fino a cinque righe del locale (migration `150`); (2) **«Duplica»** — una serata nuova da una che c'è, chiede solo titolo e data, copia tutto tranne locandina e prenotazioni, nasce in bozza; (3) **la pagina dell'evento nei colori del sito** di ogni cliente (prima turchese per tutti), con il colore reso leggibile senza cambiarne la tinta; (4) il riquadro si mette **sotto il titolo o dopo la descrizione**, con **le voci nell'ordine scelto** (migration `151`), e sotto il titolo c'è **«Prenota subito»**, che porta al modulo. Il modulo continua a riassumere cosa si prenota («Il prezzo comprende» o le opzioni). `CLAUDE.md` nota 97.

Precedente: **2026-11-25** — 👁️ **«Mostra quanti posti restano», evento per evento**: Sempre (com'era) · Quando stanno finendo (il numero compare da una percentuale di posti occupati scelta dal locale, proposta 80%; i posti tenuti per il telefono contano come occupati) · Mai. «Esaurito» si vede sempre; con le opzioni vale per ognuna. Vale per la pagina dell'evento, l'app del QR e la scelta delle opzioni; decide il server e al sito esce solo un sì/no (migration `149`). Stesso giorno: ✉️ **«Come arriva nella casella»** nell'editor della newsletter — consigli che si aggiornano mentre si scrive (oggetto tutto maiuscolo, esclamativi, parole da volantino, emoji, lunghezza, testo d'anteprima vuoto, troppi link, tante foto e poche parole) e il perché della scheda «Promozioni» di Gmail; suggerimenti, non fermano l'invio. `CLAUDE.md` note 56, 95.

Precedente: **2026-11-24** — 🍽️ **le opzioni di un evento** (chiesto da Garage 22): la stessa serata si vende in più modi, ognuno con nome, prezzo, posti, posti tenuti per il telefono e quota online propri (es. «Cena e spettacolo · 30 € · 40 posti · 20% alla prenotazione» e «Drink e spettacolo · 15 € · si paga sul posto»). Una prenotazione può prendere quantità di più opzioni; il totale dell'evento e il prezzo «da» si calcolano; la lista d'attesa è per opzione. Con le opzioni «cosa comprende» sta solo dentro l'opzione, e sotto ogni prezzo la pagina scrive da sola come si paga, dalla quota vera. Usate dal 23/11 sulla serata del 26/11. Stesso giorno: 🗄️ **il backup notturno aveva superato il suo tempo** (60 s): il 24/11 non è stato scritto e dal 19/11 le foto nuove non venivano copiate. Ora ha 300 s, le foto lasciano sempre un minuto al caricamento, e un allarme dice se restano indietro; archivio del 24/11 rifatto a mano con le 34 foto mancanti. In mezzo, già in `CLAUDE.md`: «cosa comprende il prezzo» sugli eventi (13/11), esportazione GDPR completa e spam dei moduli marcato invece di buttato (18–19/11), intestazione a pillola (21/11). `CLAUDE.md` note 34, 43, 51, 94.

Precedente: **2026-11-11** — ✏️ **il titolare modifica una prenotazione** (chiesto da Automax): «Modifica» in Prenotazioni, nel calendario e in «Tutte le prenotazioni». Si cambiano date (risorse a giornate), nome, email, telefono, note e totale; il totale nuovo si legge col listino prima di salvare, o si scrive a mano. Un periodo occupato, chiuso o non vendibile viene rifiutato e la prenotazione resta com'era; minimo, massimo e giorni senza ritiro valgono per il sito, non per il titolare. Già pagata: date sì, totale no. Il cliente riceve un'email solo se si spunta «Avvisa il cliente». **Un furgone si noleggia anche per un giorno solo** (ritiro e riconsegna lo stesso giorno). 📖 **La guida del pannello**: «Come funziona» in cima alle pagine, una scheda per voce del menu, e la pagina Aiuto che le raccoglie — scritte Prenotazioni e Calendario e risorse, le altre a gruppi. Il deploy si ferma se una pagina cambia e la sua scheda no (`tests/verifica-guida.mjs`). Note 92–93 di CLAUDE.md.

Precedente: **2026-11-10** — 📆 **il calendario dei prezzi delle risorse a giornate** (chiesto da Automax): ogni giorno può avere il suo prezzo e le sue regole, come nei gestionali degli alberghi — minimo e massimo di giorni dal giorno di inizio, giorni in cui non si ritira o non si riconsegna («weekend intero»), giorni non vendibili. Si scrive un periodo alla volta (dal–al, giorni della settimana), si copia sull'anno dopo, si prova un noleggio prima di salvarlo; il visitatore vede il prezzo nel giorno e il conto giorno per giorno. Senza prezzi speciali la risorsa costa come prima. **Offerte nuove**: sconto in percentuale o di un importo, solo per chi prenota in anticipo o all'ultimo momento, e **pacchetti che si ripetono** («venerdì → lunedì 300 €» ogni settimana). Non si sommano: vince la più conveniente per chi prenota. 🔒 Chiusi due buchi: un'offerta si poteva creare sulla risorsa di un'altra azienda; negli slot un'offerta nominata dal browser non veniva ricontrollata. Migration 144–145, nota 92 di CLAUDE.md.

Precedente: **2026-11-01** — 🛰️ **la sentinella dei fornitori**: ogni mattina OltreNova prova davvero i collegamenti con Stripe (chiave, i due webhook attivi e attraversati da un evento firmato), Resend (webhook dei rimbalzi, un invio al pozzo e la conferma di consegna che torna), i certificati dei domini (avviso sotto i 14 giorni) e la chiave dell'AI. Scrive al proprietario solo se qualcosa non va; da Diagnostica si fa girare a mano. Stessa sessione, **2026-10-31** — 🗓️ **l'archivio degli eventi passati**: il blocco «Prossimi eventi» può mostrare solo i passati (una pagina «Eventi passati»), e i passati si sfogliano a pagine numerate invece di «Mostra altri». `CLAUDE.md` note 90–91.

Precedente: **2026-10-28** — 🚫 **una newsletter può escludere delle liste**: «a tutti gli iscritti tranne chi ha già prenotato la serata» (chiesto da Garage 22). Sotto i destinatari, «Escludi chi è in…» con una o più liste dei Contatti; il conto dice quanti restano e quanti sono stati tolti, e chi entra in una lista esclusa prima dell'invio viene escluso lo stesso. Se una lista esclusa non esiste più, la newsletter non parte. Stessa sessione: ✍️ **il testo della newsletter si formatta** — grassetto, corsivo, titoletti, elenchi e link, con lo stesso editor delle pagine del sito, e l'email arriva così (le bozze già scritte non cambiano). E i pulsanti che mandano un'email (prova della newsletter, reinvio dell'invito, sondaggio, segnalazione) dicono se il servizio di posta l'ha rifiutata, invece di rispondere «inviata». Migration `142`, `CLAUDE.md` nota 56.
Precedente: **2026-10-26** — ↩️ **l'ospite annulla da solo e la lista d'attesa si muove da sola.** Nella conferma di un evento c'è «Annulla la prenotazione», valido fino a un termine che il titolare sceglie evento per evento (24 ore prima, se non dice altro), come la cancellazione gratuita di un albergo; oltre il termine si contatta il locale. Chi aveva pagato va rimborsato dal titolare su Stripe, e glielo diciamo. Quando un posto si libera, il primo in lista riceve un'email e ha un'ora per prenderlo (mezz'ora se l'evento è oggi), col posto tenuto per lui; interruttore per evento. Stessa sessione: chiusa una porta pubblica che permetteva di riempire di email la casella di un titolare, e altre tre senza limite. `CLAUDE.md` note 88–89, migration `141`.
Precedente: **2026-10-16** — 🎨 **Stile sezione, secondo giro**: provati **52 blocchi** (anche menù, servizi, offerte, negozio, vetrina, articoli, prenotazione, voto Google, modulo) con ogni opzione, su sito chiaro e scuro. Il **Banner CTA** e i **Numeri** accettano sfondo e alone; l'alone si somma al fondo del banner; frecce di FAQ/accordion/Prima-Dopo/Carosello e la «✗» della tabella seguono «Colore icone» quando è scelto. Sistemati Vetrina (ignorava lo stile), Modulo, Negozio, Menù e Prenotazione sui fondi e siti scuri, grigi illeggibili in Voto Google e Prenotazione, etichetta nell'Hero slider. Gli sfondi salvati e mai mostrati di 15 banner sono stati riallineati all'aspetto di oggi. Nota 79. — **2026-10-15** — 🎨 **Lo «Stile sezione» funziona allo stesso modo su tutti i blocchi**: sfondo (scuro, colore del sito, sfumato, immagine, grigi, bianco), alone, etichetta, spaziatura, allineamento e colore delle icone sono stati provati su 38 blocchi, su un sito chiaro e su uno scuro. Carosello, Conto alla rovescia, Prima/Dopo e Hero slider prima ignoravano lo stile; sottotitoli, note, pulsanti bordati e social sparivano sui fondi scuri o colorati; su un sito scuro una sezione grigia o bianca diventava illeggibile. Le schede dentro le sezioni restano come sono. Nota 79 di CLAUDE.md. · 🎙️ **«Dimmi cosa cambiare»**: nell'editor visuale, da computer e da telefono, una riga dove si scrive o si dice al microfono cosa cambiare («sposta le recensioni sopra i prezzi», «il titolo della copertina è…», «togli i numeri e metti lo sfondo scuro al listino»). Si vede subito sulla pagina, un «Annulla» rimette tutto, niente va sul sito finché non si salva. Foto, link e colori del sito si cambiano ancora dalla scheda, che si apre da sola. Conta nel credito AI. Nota 77 di CLAUDE.md. · 💬 La **chat con la reception** è stata tolta (la voce portava a una pagina vuota e nell'app del QR non si raggiungeva): il canale con gli ospiti sarà WhatsApp. · 📬 **Il resoconto per email ai titolari**: il lunedì com'è andata la settimana, oppure il 1° del mese com'è andato il mese — visite, contatti nuovi, prenotazioni, incassi, recensioni confrontati col periodo prima, e il prossimo evento. Ogni quanto lo riceve un cliente lo sceglie OltreNova dalla sua Dashboard (predefinito: ogni mese). Nasce **spento**: lo accende Francesco da Impostazioni, dove vede l'anteprima, se lo manda alla propria casella e chi lo riceverebbe. Migration 139–140, nota 76 di CLAUDE.md. · Il backup notturno ora salva anche i contenuti del Club. · 🚀 **«Che attività hai?»**: chi si registra da solo parte da qui — il nome e una delle nostre categorie, e nasce la sua attività con gli strumenti giusti; poi «Inizia qui» come per tutti. · 💳 Il sito promette il pagamento online solo se il conto Stripe del cliente incassa davvero (un collegamento lasciato a metà non mostra più «Conferma e paga»). · **2026-10-14 (notte)** — 🏠 **Dashboard riordinata**: nell'ordine delle domande di chi apre il pannello — testata con le scorciatoie, «Cosa succede» (ora anche la recensione media), cosa fare (Inizia qui, consigli, Club), «Oggi» accanto a «In programma» con la barra dei posti di ogni evento, i propri siti, i contatti recenti. Ogni numero compare in un posto solo: la vecchia riga di sette numeri è stata tolta. · 🔒 Caricamento immagini più sicuro: alla compressione arrivano solo file con la firma di un formato ammesso (`sharp` 0.35.5, nota 30 di CLAUDE.md). · 💡 **I consigli personali si creano dalla regia del Club**: si sceglie quando scatta (evento quasi pieno o poco prenotato, iscritti a cui non si scrive, calendario vuoto, visite in calo, nessun contatto nuovo) con le sue soglie, l'AI propone titolo e perché coi numeri del cliente, «Su chi scatterebbe oggi?» mostra i clienti veri prima di attivarlo. Migration 138. · 🧭 **Club OltreNova**: occasioni («fra 10 giorni è Halloween»), focus e strategie di marketing scritte da OltreNova e lette da tutti i clienti, o solo da chi fa un certo mestiere. In Dashboard la carta «Oggi per te, dal Club», con il pulsante che porta dove si mette in pratica; la pagina Club raccoglie l'archivio. I clienti leggono e basta. Francesco ha la regia: le occasioni del calendario pronte da preparare, la bozza scritta dall'AI da un'idea in due righe, la vetrina con date di inizio e fine, quante aziende hanno letto e agito. Migration 137, nota 75 di CLAUDE.md. · **2026-10-14 (sera)** — 📊 **«Cosa succede» e «Cosa fare adesso» in cima alla Dashboard** (la visione del 14/10, `STRATEGIA.md` §6.4). Il **cruscotto**: visite ai siti, contatti nuovi (e quanti possono ricevere promozioni), prenotazioni ricevute, incassato online e il prossimo evento con i posti, negli ultimi 7 o 30 giorni confrontati col periodo prima; un clic porta alla pagina da cui viene il numero, e prenotazioni e incassi compaiono solo a chi li usa. I **consigli**: scattano dai dati dell'attività («23 persone vogliono tue notizie e non hai ancora mai scritto loro») con un pulsante che porta dove si agisce, «Ne parliamo?» e «Non ora». Per ora sono **bozze che vede solo Francesco**: al cliente arrivano quando lui li approva. Nota 74 di CLAUDE.md. · **2026-10-14** — 📱 **«Modifica sulla pagina» da telefono**: il sito si cambia anche dal telefono, sulla pagina vera. Si tocca una sezione e dal basso sale la sua scheda (con «Riscrivi i testi con l'AI»); il «+» sopra e sotto la sezione scelta aggiunge lì un blocco, una sezione pronta o una chiesta all'AI; «Stile» per logo, colori e caratteri; Salva e Pubblica in alto. Niente trascinamento né scrittura sulla pagina: col dito si confonderebbero con lo scorrere. Nota 73 di CLAUDE.md. · **2026-10-13** — 🎨 **«Marchio e stile»**: logo, foto di copertina, colori e caratteri del sito in un posto solo (prima erano sparsi fra «Dati dell'attività», «Galleria» e «Aspetto»), che si apre anche dall'editor visuale col pulsante «Stile»: si sceglie e la pagina accanto cambia. **Caratteri rifatti**: 18 accoppiate curate, viste col nome della propria attività, con famiglie che mancavano (titoli editoriali, da locandina, testo con le grazie). In «Sito web» i social stanno con intestazione e piede. Nota 72 di CLAUDE.md. · Stesso giorno — 🖼️ **Galleria delle sezioni pronte**: «Inserisci sezione pronta» apre una galleria per categoria (copertine, chi siamo, servizi, numeri e recensioni, prezzi, domande, inviti e contatti) dove ogni sezione si vede com'è, nei colori del proprio sito; un clic la mette nella pagina già composta. Ventisette sezioni, fra cui quelle costruite su tre pezzi di design nuovi: la **copertina divisa** (testo e foto affiancati) e quella **tipografica** (parole enormi su fondo scuro), il **Mosaico** (riquadri di misure diverse: foto, numeri grandi, fondi scuri o del colore del sito) e le **Parole che scorrono** — nota 71 di CLAUDE.md. · Stesso giorno — 🧩 **Cinque blocchi nuovi per le pagine**: **Titolo** (un titolo da solo, tre misure), **Citazione** (una frase in grande, con chi l'ha detta), **Schede a linguette** (più contenuti nello stesso spazio), **Tabella** (confronti, orari settimanali, tariffe: da 2 a 6 colonne, una colonna in risalto, ✓ e ✗) e **Popup** (un riquadro sopra la pagina dopo qualche secondo: aspetta il banner dei cookie e non si ripresenta a chi l'ha già visto). Nota 70 di CLAUDE.md. · Stesso giorno — ✍️ **«Riscrivi i testi con l'AI»**: in cima alla scheda di ogni sezione (editor visuale ed elenco) e nel tasto destro — più corto, più caldo, più formale, più semplice, correggi gli errori, o un'istruzione a parole. Cambia solo le parole: foto, link, prezzi e numeri restano; un numero nuovo non entra; recensioni e nomi delle persone non si riscrivono; i testi formattati si riscrivono paragrafo per paragrafo (titoli, elenchi e link restano). Un «Annulla» rimette tutto. Nota 69 di CLAUDE.md. · **2026-10-12** — ✨ **«Chiedi all'AI» dentro la pagina**: nell'editor visuale, premendo «+» fra due sezioni compare sulla pagina il riquadro «Trascina qui il tuo blocco» con «Chiedi all'AI». Si scrive che sezione serve («le domande frequenti sulle prenotazioni») e l'AI sceglie il blocco più adatto e lo scrive con i dati dell'attività, nel punto scelto. Non inventa prezzi, numeri, nomi né recensioni: li lascia da completare e lo dice. Conta nel credito AI dell'azienda (circa 0,003 $ a richiesta) — nota 68 in `CLAUDE.md`.
Stessa sessione, **2026-10-12** — 🔍 **Le foto delle gallerie si aprono in grande**: un clic (o un tocco) su una foto di una galleria del sito la apre a tutto schermo, con frecce, tasti e dito per passare alle altre — nota 67. ♻️ **Sezioni condivise**: una sezione (un pulsante, un banner, un invito) si scrive una volta e si mette su più pagine; cambiandola da una, cambia in tutte. «Rendi condivisa» su qualunque blocco, blocco «Sezione condivisa» per metterla altrove, «Stacca» per tornare a una copia normale; non si elimina finché una pagina la usa — nota 66. 📍 **Due blocchi nuovi**: «Contatti e orari» (indirizzo, telefono, email, WhatsApp, orari e mappa presi dalle Informazioni) e «Listino prezzi» (voci col prezzo, una o due colonne) — nota 65. 🖱️ **Editor visuale: si vede mentre lo si crea** — un blocco trascinato nella pagina compare già scritto, e i testi si cambiano cliccandoli e scrivendo direttamente sulla pagina (nota 64). 11/10 — **Editor visuale delle pagine**: la pagina vera a tutto schermo, i blocchi si trascinano dentro nel punto voluto, un clic su una sezione apre la sua scheda, e sulla sezione ci sono sposta/duplica/elimina. 🍪 su telefono **il banner dei cookie non copre più WhatsApp, assistente e carrello**: finché il banner è aperto i pulsanti stanno sopra di lui, poi tornano al loro posto. 📱 L'editor dell'assistente si usa anche da telefono (era tagliato a metà). 🌐 Il pannello «Indirizzo web» dice «Online» solo quando a rispondere siamo noi, non il vecchio hosting del cliente. Dettaglio → note 62–63 in `CLAUDE.md`.
Precedente: **2026-10-10** — 🏨 **primo sito portato da WordPress alla piattaforma** (Guru Management, con dominio proprio) e posta di `oltrenova.com` fuori da SiteGround: nessuna funzione nuova, dettaglio e un difetto aperto del pannello Domini → nota 62 in `CLAUDE.md`. Stesso giorno: ✋ **l'editor del sito mostra le modifiche mentre le fai** (l'anteprima non aspetta più «Salva»), una bozza dice che sul sito e nel menu non compare e **«Pubblica» pubblica con un clic**. Sul sito: slider e caroselli **seguono il dito** su telefono, lo slider eventi può mostrare **solo la locandina**, l'elenco eventi può tenere le locandine **intere** invece che a fascia, e ogni pagina ha il suo titolo principale anche senza copertina. Dettaglio → nota 61 in `CLAUDE.md`. Stesso giorno: 🎟️ **blocco «Slider eventi»**: le locandine degli eventi in programma che scorrono, con frecce su computer e dito su telefono, tempo a scelta, quante schede per volta (telefono 1–2, computer 2–4), forma delle locandine e un pulsante «Scopri tutti gli eventi» con testo e pagina di destinazione a scelta. Gli eventi di un sito ora sono **scritti nella pagina** anche per i motori di ricerca (prima arrivavano dopo, dal browser), e il blocco «Prossimi eventi» li mostra tutti, non i primi sei. Dettaglio → nota 60 in `CLAUDE.md`.
Precedente: **2026-10-09** — 🙈 **un menù intero o una sua sezione si possono nascondere**, come già i singoli piatti: stesso occhio nell'editor, per i menù stagionali (il Light Lunch d'inverno) o una sezione che per un periodo non si serve. Nel pannello resta tutto; dal sito e dall'app del QR sparisce, e non viaggia nemmeno verso il browser di chi guarda (prima un piatto nascosto arrivava lo stesso). 📱 **Il pannello da telefono ripassato pagina per pagina** (42 pagine a 390px): titoli che si leggevano in verticale, schede e pulsanti fuori dallo schermo, l'ombra del menu sul bordo. Dettaglio → note 58–59 in `CLAUDE.md`.
Stessa sessione, **2026-10-08** — 🔗 **link di pagamento per le prenotazioni prese a voce** (copia link, WhatsApp, email; vale 24 ore e la prenotazione resta) e 🚐 **risorse che si pagano online come gli eventi** (cassa a 31 minuti, «in attesa» finché non paga), più l'avviso al titolare quando arriva una prenotazione di una risorsa. Dettaglio → note 44 e 57 in `CLAUDE.md`.
Precedente: **2026-10-05** — ✉️ **newsletter che si capiscono, e a chi si può scrivere.** L'editor è nell'ordine in cui si ragiona (a chi → modello → oggetto → contenuto → quando), con l'**anteprima dell'email vera sempre accesa** (stesso costruttore dell'invio, riga «nella casella di posta», vista computer/telefono), **quattro modelli in miniatura** e i **destinatari scelti fra le liste dei Contatti** con il conto sempre a vista («12 su 40»); il campo «Filtra per tag» è stato tolto. Le email ora si adattano al telefono (erano larghe 600px fissi). **Disiscrizione**: pulsante «Annulla iscrizione» dei programmi di posta (`List-Unsubscribe`, visto da Francesco in Gmail) e traccia di quando e come una persona si toglie (migration `133`). **Consenso**: casella facoltativa «Avvisatemi delle prossime serate» / «Avvisatemi di novità e offerte» in ogni modulo di prenotazione e nel carrello del negozio, salvata con la sua prova; «Scrivi a questa lista» dalla pagina Contatti (migration `131`–`132`). `CLAUDE.md` nota 56.
Stessa sessione, **2026-10-04/05** — 👥 **i contatti rifatti dalle fondamenta** (Francesco: «devono entrare tutti in contatti: la forza di OltreNova deve essere questa»). Una porta sola (`registraContatto`: riconosce la persona da email **o** telefono), un registro di quello che ognuno ha fatto (`contatti_attivita`, migration `130`), **liste calcolate** (una per evento, lista d'attesa, risorsa, modulo, etichetta), tabella ordinabile, scheda con storia e recapiti, **Trattative** al posto di «Pipeline» (ci sta solo chi chiede qualcosa), unire due schede, «anonimo» che pulisce ovunque, azioni su più persone, pagina usabile da telefono. I collaboratori senza permesso non leggono più i contatti. `/api/guest/book` rimossa.
Stessa sessione, **2026-10-03/04** — 🗂️ **prenotazioni degli eventi in ordine.** Riepilogo prima della cassa (cosa stai prenotando, quanto paghi, «la prenotazione è valida solo dopo il pagamento»), campo «numero di persone» che si può cancellare e riscrivere (chi voleva 5 posti ne prenotava 15), pagina evento in inglese; nel pannello l'elenco dentro l'evento è diviso in gruppi (Confermate · Attendono il pagamento · Da confermare · Lista d'attesa · Non andate a buon fine), gli eventi compaiono nella pagina «Prenotazioni», i pulsanti dicono cosa fanno e se l'ospite viene avvisato. `CLAUDE.md` note 44 e 55.
Precedente: **2026-10-01** — 💳 **eventi a pagamento: chi non paga non è prenotato.** La prenotazione resta «Attende il pagamento» finché Stripe non conferma; dopo 30 minuti senza pagamento la cassa si chiude, il posto torna libero e la persona viene avvisata. Avviso al titolare e promemoria partono solo per le prenotazioni vere. Garage 22: da 20 posti «occupati» a 3, tutti pagati. Dettaglio → nota 44 in `CLAUDE.md`.
Precedente: **2026-09-30** — **«Inizia qui»**: in cima alla Dashboard il titolare vede i passi che gli mancano (dati, sito, pubblicato e visibile su Google, dominio, primo contatto), calcolati dai dati veri, con un clic verso la pagina giusta; sparisce quando è tutto fatto. `/admin/onboarding` non dà più 404. Garage 22 e TVB non vedono niente: hanno già tutto. Dettaglio → nota 54 in `CLAUDE.md`. 🔒 Chiuso nello stesso giro: le pagine pubbliche degli eventi mostravano, nei dati, quanti posti il locale tiene per il telefono — ora ricevono solo i posti prenotabili online (nota 44). WhatsApp: collegamento solo al super_admin durante la prova, poi solo all'admin d'azienda.
Stessa sessione, **2026-09-29/30** — **l'app del QR ha un aspetto suo.** In «App del QR» → «Aspetto dell'app»: quattro stili pronti (Come il sito · Scuro elegante · Caldo · Minimal), anteprima dal vivo e personalizzazione di sfondo, colori, caratteri, schede, angoli, intestazione e allergeni — **senza che il sito cambi**. Nessuna scelta rende l'app illeggibile: un colore che non si legge viene sostituito e il pannello lo dice. Garage 22 ha l'app scura. Nelle app il verde WhatsApp e il grigio secondario sono stati scuriti per leggersi. Dettaglio → nota 53 in `CLAUDE.md`.
Precedente: **2026-09-24/25** — **il pannello si organizza per categoria, con il sito in cima.** Menu nuovo (Il tuo sito · Contenuti · Clienti · Promozione · Impostazioni; «Sito web» era la voce 27 di 43, ora è la prima). **Categorie per entità** decise da OltreNova (8 profili di mestiere, pagina «Funzioni e profili»: uso reale, editor con anteprima, assegnazione), applicate a tutti i clienti e obbligatorie alla nascita: un titolare vede 21–30 voci invece di 41, e niente con contenuti o già usato viene nascosto. **Cancellare un'azienda porta via tutto**, account compresi. 🔴 Chiuso un buco: un'azienda poteva staccare i domini di un'altra. Dettaglio → note 49–52 in `CLAUDE.md`, migration 127–129.
Precedente: **2026-09-23 (pomeriggio)** — **sessione di strategia, nessun codice.** Nasce `STRATEGIA.md`, il documento cardine: B+C adesso (servizio «fatto con te» + verticale locali/eventi), fondamenta self-serve in parallelo; **preconfiguratori per mestiere approvati** (progetto in §6.1); aggregatore locale **sì come direzione, no come prossimo passo**, con sei vincoli da rispettare da subito (§6.2). ⚠️ La sezione «Go-to-market: modello ibrido» del 16/05 qui sotto è **superata** da `STRATEGIA.md` (il white-label è ora fra le cose da non fare).
Precedente: **2026-09-23** — **pagine in inglese coerenti**: evento, elenco del blog e articolo, aperti con un browser in inglese, mostravano contenuto inglese ed etichette italiane (errore #418) — la lingua ora la dice il server; i **pulsanti di condivisione** degli articoli condividevano un indirizzo vuoto; `?back=` accetta solo percorsi del sito. **Domini**: il giro notturno di riparazione creava tre sottodomini per entità (due in 404); corretto, e tolti i due di Ristorante Borgo del Lago. Dettaglio → note 47 e 48 in `CLAUDE.md`.
Precedente: **2026-09-22** — **i blocchi crescono per varianti** (team: griglia/ritratti/editoriale · vetrina: «numeri in evidenza» con barra, tessere e icone decise dal preset · video e mappa nel dettaglio di un elemento), **eventi**: note nel modulo, telefono obbligatorio a scelta (migr. 125) e **posti riservati al telefono** con avviso a soglia (migr. 126, nato dal sold out di Garage 22). **Leggibilità**: grigi chiari, soglia di `readableOn` e pulsanti del menu corretti per tutti i siti; la sonda del contrasto ora **prova sé stessa**. Restyling completo di **inlingua Terni** da brief. Dettaglio → note 44 e 45 in `CLAUDE.md`.
Precedente: **2026-08-22** — **WhatsApp fasi 1-2 in produzione** (numero, template, campagne, esiti) in attesa delle credenziali Meta; **`params` asincroni** su 94 file: pronti per Next 16.
Precedente: **2026-08-21** — **WhatsApp**: decisioni prese (strada autonoma Meta, catalogo template nostro, paga il cliente) e **fase 0 in produzione** — import contatti CSV, liste e consensi. Il canale dipende dalla verifica Meta. Vedi `WHATSAPP.md`.
Precedente: **2026-08-18** — **Next 15.5.23 + React 19 in produzione** e **zero vulnerabilità** (erano 21, più `sharp` chiuso con override).
Stessa giornata: — **identità**: secondo fattore obbligatorio su tutte le aziende (e predefinito per le nuove) + **passkey** attive, riconosciute come accesso completo. **Audit log** di nuovo attivo e `.single()` di AuthContext risolto. Vedi la sessione 2026-08-18 e la nota 25 in `CLAUDE.md`.
Precedente: **2026-08-17** — **sistema domini rifatto**: il collegamento di un dominio del cliente ora funziona davvero (istruzioni DNS chieste a Vercel invece che hardcodate, sottodomini registrati con certificato, stato misurato con una GET HTTPS reale, apex+www in coppia, rinomina che non rompe i QR, UI in tre passi con diagnosi in chiaro). Vedi la sessione 2026-08-17 più sotto e la nota 24 in `CLAUDE.md`.
Precedente: **2026-07-06** — Site-builder maturo (8 template, 39 blocchi, undo/redo, anteprima live); **AI Site Builder unificato** (un flusso; import da documento con incolla-ChatGPT, una/più pagine, Sonnet per fedeltà); editor sito unico in SitoPage (ritirata MiniSitoPage, tracking migrato); **multilingua IT/EN completo** (sito+PWA, toggle inline nell'header); landing OltreNova ridisegnata; **header pubblico** (logo in cima, hamburger mobile, logo negativo `logo_dark_url` per sfondi scuri). Infra: Supabase Pro + Vercel Pro + oltrenova.com live.
Storico: 2026-06-11 (Next.js migration + cutover oltrenova.com, PWA unificata, allergeni EU, AI Site Builder v2, RistoranteMenu refactor, fix QR code, CI/CD smoke test).

---

## Come leggere questo file

- `[ ]` — da fare
- `[~]` — parzialmente implementato / fondamenta presenti
- `[x]` — completato
- Priorità: 🔴 Alta · 🟡 Media · 🟢 Bassa

---

## Visione prodotto

**StayApp = "business in a box" worldwide** per qualsiasi business di servizi.
Hotel, ristoranti, attività, ma anche freelancer, agenzie, studi, palestre, coach, negozi.

Competitor: GoHighLevel · HubSpot · WordPress · Wix · Webflow
Vantaggio unico: **PWA installabile via QR** — nessun competitor lo fa integrato.

### Go-to-market: modello ibrido (concordato 2026-05-16)

> ⚠️ **Superato il 23/09/2026 da `STRATEGIA.md`**, che fa fede. Resta qui come storia.

**Fase 1 — Diretto** *(ora)*
Primi 20-30 clienti paganti con self-signup. Servono per validare il prodotto,
raccogliere testimonial e avere social proof da mostrare alle agenzie.
Richiede: self-signup + Stripe subscription billing.

**Fase 2 — Ibrido leggero** *(quando ci sono i primi clienti)*
- Piano "Agency" a prezzo più alto con white-label incluso
- Programma referral: l'agenzia porta clienti → prende 20-30% ricorrente
- L'agenzia gestisce il cliente, StayApp gestisce il prodotto
- Non serve infrastruttura complessa: basta un piano diverso e white-label base

**Fase 3 — Canale agenzia pieno** *(se il modello funziona)*
- Sub-account (ogni agenzia gestisce N clienti indipendenti)
- Dashboard rivenditore con fatturazione
- Prezzi custom per cliente finale
- Qui si compete direttamente con GoHighLevel sul mercato europeo

**Vantaggio vs GHL per agenzie europee:**
GHL è in inglese, complesso, senza GDPR nativo, senza PWA.
StayApp è più semplice da rivendere a PMI italiane/europee.

**Insight architetturale (2026-05-15):** le entità "struttura / ristorante / attività" sono
strutturalmente quasi identiche — stesse tabelle, stesse colonne, stessi pattern.
Le differenze sono solo di terminologia e sezioni disponibili. Il refactor per renderle
generiche ("Business") è meno complesso di quanto sembri — pianificato come v2.

---

## Target verticali

| Vertical | Stato |
|---|---|
| Hotel / B&B / Agriturismo | ✅ struttura |
| Ristorante / Bar | ✅ ristorante |
| Attività / Esperienza / Tour | ✅ attivita |
| Centro sportivo / Palestra | estendibile da attivita |
| Freelancer / Studio professionale | v2 — entità generica "Business" |
| Agenzia marketing | v2 — white-label + sub-account |
| Negozio / E-commerce | v2 — modulo prodotti |

---

## Stato implementazione ✅ (aggiornato 2026-05-16)

### UX Admin (questa sessione)
- [x] Sidebar con icone, raggruppamento visivo, booking sub-menu collassabile
- [x] Breadcrumb navigazione su tutte le pagine admin
- [x] Dashboard completa: greeting, entity cards, 4 KPI, richieste+prenotazioni+contatti con icone

### CRM (questa sessione)
- [x] **Pipeline Kanban** — 5 colonne (Lead → Contattato → In trattativa → Chiuso ✓ → Perso), drag & drop, badge lista, stage select rapido, ottimistic update. Migration: `ALTER TABLE contatti ADD COLUMN IF NOT EXISTS pipeline_stage text DEFAULT 'lead';` ✅ eseguita

### Tracking & Analytics (questa sessione)
- [x] **Meta Pixel / GA4 / GTM** — card "Tracking & Analytics" nel tab SEO di struttura/ristorante/attività. Script iniettati dinamicamente nell'`<head>` della landing. `client/src/lib/tracking.js`

### Admin panel (sessioni precedenti)
- [x] Login + 2FA TOTP
- [x] Password reset via email
- [x] Analytics con grafici SVG (range 7/30/90gg)
- [x] Gestione aziende, strutture, ristoranti, attività (CRUD)
- [x] Site-builder maturo: 8 template per verticale + page builder CMS (39 blocchi), sfondi sezione (scuro/gradiente/immagine, testo adattivo), colore primario+secondario, varianti blocco, hero slider/carosello/menù/countdown/before-after/accordion/embed/social, animazioni scroll, anteprima live Desktop/Mobile, undo/redo, copia/incolla blocchi, header/footer per-pagina, immagini AI (Unsplash), SEO
- [x] Chatbot visual builder (decision tree, preview live)
- [x] Booking risorse (slot/coperti, calendario, promozioni, cancellazione self-service)
- [x] Newsletter (4 template, double opt-in, schedulazione, test, archivio)
- [x] Contatti CRM base (filtri, tag, add/edit)
- [x] Blog & News (Tiptap, categorie)
- [x] Eventi (CRUD, prenotazioni, export CSV)
- [x] Richieste ospiti + Prenotazioni
- [x] Audit log
- [x] Gestione staff (invito email, permessi granulari, selezione entità)
- [x] QR Code generatore
- [x] Sicurezza: helmet, rate limiting, CORS, zod, 2FA, backup R2

### Guest PWA + Minisito
- [x] PWA struttura/ristorante/attività + ChatbotWidget + BookingWidget
- [x] Privacy/GDPR auto-generate + CookieBanner

---

## ROADMAP — Prossimi sprint

### Sprint 4 — Webhooks / API outbound ✅ 2026-05-16
- [x] `server/lib/webhook.js` — sendWebhooks() fire-and-forget, Promise.allSettled, timeout 6s
- [x] `/api/webhooks` CRUD + `POST /:id/test` — invia payload di test all'URL
- [x] Agganciato su: nuovo_contatto, nuova_prenotazione, nuova_richiesta, cambio_stage_pipeline
- [x] UI admin: `/admin/integrazioni` — lista webhook, toggle attivo, add/delete, test con risposta HTTP
- [x] Fix bug: pipeline_stage ora persiste correttamente nel PATCH /api/contatti/:id
- **Migration da eseguire su Supabase** (vedi sotto in "Azioni manuali")

### Sprint 5 — Email automation sequences ✅ 2026-05-16
- [x] Trigger: **nuova_prenotazione** → email conferma personalizzata (delay configurabile)
- [x] Trigger: **pre_visita** → reminder N ore prima dell'appuntamento
- [x] Trigger: **post_visita** → follow-up N ore dopo la visita
- [x] Trigger: **nuovo_contatto** → sequenza benvenuto a nuovi lead dal form minisito
- [x] UI admin: `/admin/automazioni` — CRUD, toggle attiva/disattiva, editor steps con variabili, log esecuzioni, test email
- [x] DB: `automazioni` + `automazioni_log` — scheduler ogni 60s, variabili `{{nome}} {{data}} {{ora}} {{servizio}} {{n_persone}}`
- [x] Runner asincrono `runAutomazioniScheduler()` — invia via Resend, retry-safe (status pending→sent/failed)
- **Migration da eseguire su Supabase:** `029_automazioni.sql`

### Sprint 6 — Reviews & Reputation ✅ 2026-05-16
- [x] Form raccolta recensione pubblica `/recensione?token=...` — stelle + commento, universale (non legato al booking)
- [x] Smart redirect: ≥4 stelle → URL configurabile (Google/TripAdvisor/qualsiasi); <4 → privata + notifica admin
- [x] Import manuale da qualsiasi fonte (Google, TripAdvisor, Booking.com, ecc.) con badge fonte
- [x] Admin page `/admin/recensioni` — media KPI, toggle pubblica/nascosta, risposta pubblica, elimina
- [x] Sezione `recensioni` nelle tre landing page (dinamica, separata da `testimonianze` curate)
- [x] Generazione link token per singolo cliente (con nome pre-compilato)
- [x] Bottone "Richiedi recensione" in BookingPrenotazioniPage (per ogni prenotazione)
- [x] Bottone "Richiedi recensione" in ContattiPage — picker entità se più di una
- [x] Variabile `{{link_recensione}}` nelle automazioni post_visita (token auto-generato al momento della prenotazione)
- **Migration eseguita:** `030_recensioni.sql` ✅

### Sprint 7 — Self-signup + Trial ✅ 2026-05-16
- [x] Toggle signup on/off dal super_admin (`/admin/impostazioni`) — default OFF
- [x] Pagina pubblica `/signup` — registrazione azienda (nome, email, password); se chiuse → schermata lockout
- [x] Onboarding wizard 3 step: scegli tipo entità → carica logo → completamento
- [x] Trial gratuito 14 giorni — `trial_ends_at` + `subscription_status` su aziende, banner countdown in admin
- [x] Email benvenuto automatica post-registrazione (via Resend)
- [x] Upload logo supporta `property_id` query param (fix per admin_azienda senza property_id nel profilo)
- **Migration eseguita:** `031_signup.sql` ✅
- **Stripe Billing** (piani mensili) → Sprint 8

### Sprint 8 — Security audit + Domini custom ✅ 2026-05-16

**Security — Multi-tenant isolation:**
- [x] Audit sistematico su 18 route file — identificati 11 problemi (2 critici, 9 importanti)
- [x] Fix `properties.js` GET/PATCH/DELETE `/:id` — filtro `azienda_id` aggiunto
- [x] Fix `ristoranti.js` GET/PATCH/DELETE `/:id` — filtro `azienda_id` aggiunto
- [x] Fix `attivita.js` GET/PATCH/DELETE `/:id` — filtro `azienda_id` aggiunto
- [x] Fix `contatti.js` PATCH/DELETE `/:id` — filtro `azienda_id` aggiunto
- [x] Fix `newsletter.js` GET/PATCH/DELETE `/:id` — filtro `azienda_id` aggiunto
- [x] Fix `pagine.js` GET/PATCH/DELETE `/:id` — verifica ownership via `entity_tipo/entity_id`
- [x] Fix `booking.js` GET `/risorse/:id` — filtro `azienda_id` aggiunto

**Domini:**
- [x] **Opzione A — Sottodominio incluso**: ogni entità creata riceve automaticamente `slug.stayapp.it`; zero configurazione
- [x] **Opzione B — Dominio custom autonomo**: il cliente inserisce il proprio dominio nell'admin → Vercel API lo aggiunge → istruzioni DNS inline (CNAME/A con copia rapida) → bottone "Verifica" → tutto senza toccare il codice
- [x] CORS wildcard `*.stayapp.it` + cache custom domains in memoria (refresh 5 min)
- [x] `DomainDetector` in App.jsx: rileva sottodominio/dominio custom → risolve entità → redirect trasparente
- [x] Pagina admin `Domini` disponibile per struttura / ristorante / attività
- [x] `GET /api/public/resolve-domain?d=` — endpoint pubblico per la risoluzione
- [x] Auto-creazione record sottodominio alla creazione di ogni entità
- **Migration da eseguire:** `035_domini.sql`
- **Env vars da aggiungere su Vercel:** `STAYAPP_DOMAIN=stayapp.it`, `VERCEL_TOKEN`, `VERCEL_PROJECT_ID`

### Sprint 9-mini — Responsive mobile audit ✅ 2026-05-16
- [x] 23 pagine admin — tutti `gridTemplateColumns: '1fr 1fr'` e `'1fr 1fr 1fr'` → `repeat(auto-fit, minmax(Xpx, 1fr))` (stacking automatico su mobile)
- [x] Calendario piano editoriale — `overflowX: auto` su wrapper (scroll orizzontale su mobile)
- [x] Emoji picker newsletter — `width: 320` → `maxWidth: 320` (non rompe layout stretto)
- [x] DominiPage — fix hook condizionale + destructuring errato (`data` → `property`)
- [x] Node.js su Vercel — cambiato da `24.x` a `20.x` LTS (build funzionante)

### Sprint 5B — E-commerce / Shop ✅ 2026-05-17
- [x] Migration `036_shop.sql`: tabelle `prodotti` + `ordini` (voci JSONB snapshot, stock null=illimitato, stato a 6 valori, stripe_session_id/payment_intent, tracking_url)
- [x] Backend `shop.js`: CRUD prodotti admin, gestione ordini (lista + dettaglio + PATCH stato/note/tracking), endpoint pubblici con **price revalidation server-side** per sicurezza
- [x] Stripe checkout opzionale: import dinamico, se `STRIPE_SECRET_KEY` non configurata → ordine COD senza redirect. Se configurata → Stripe Session
- [x] Email conferma ordine via Resend
- [x] `CarrelloContext`: carrello persistente localStorage (`stayapp_cart`), aggiungi/rimuovi/aggiorna/svuota, totale/count
- [x] `ShopWidget`: componente pubblico con filtri categoria, griglia prodotti, qty +/−, carrello drawer, checkout form + indirizzo, conferma ordine
- [x] Admin `ShopPage`: tab Prodotti (thumbnail, prezzo, toggle Eye, Trash2) + tab Ordini (filtro stato, badge colorati)
- [x] Admin `ProdottoEditorPage`: nome, descrizione + AI, prezzo, scontato (% auto), stock, categoria, attivo, upload immagini multi
- [x] Admin `OrdineDetailPage`: cliente + indirizzo, voci snapshot con subtotali, gestione stato/tracking/note_admin
- [x] Sidebar AdminLayout: link "Shop" con icona ShoppingBag
- [x] Landing pages Struttura/Ristorante/Attività: case 'shop' → `<ShopWidget aziendaId primaryColor />`
- [x] MiniSito admin: 'shop' in DEFAULT_SECTION_ORDER + labels in tutte e 3 le pagine
- **Migration da eseguire su Supabase:** `036_shop.sql` ⚠️
- **Stripe opzionale:** aggiungere `STRIPE_SECRET_KEY` + `STRIPE_WEBHOOK_SECRET` su Vercel quando pronto

### Content Studio ✅ 2026-05-17
- [x] **Strategia editoriale AI** — wizard 4 domande → 5 content pillar, tono di voce, frequenza/canale, hashtag base
- [x] **Piano mensile AI** — genera 12-16 post distribuiti nel mese con contesto reale (eventi, prodotti, recensioni); "Crea bozze" → inserisce in piano_editoriale
- [x] **Caption Studio** — 3 varianti per piattaforma (Instagram/Facebook/LinkedIn/TikTok/Google Business) con guida per-canale
- [x] **Gap Analyzer (Opportunità)** — scansiona eventi prossimi, prodotti attivi, articoli recenti non promossi; bottone "Crea post" → PostSocialModal precompilato
- [x] **PostSocialModal** — canvas grafico browser-side (4 formati: 1:1 / 4:5 / 9:16 / 16:9), caption AI, aggiungi al piano editoriale; integrato in blog/eventi/prodotti editor
- **Migration da eseguire:** `037_content_studio.sql` (`ALTER TABLE aziende ADD COLUMN IF NOT EXISTS content_strategy jsonb DEFAULT '{}';`) ⚠️
- **Richiede:** `ANTHROPIC_API_KEY` su Vercel

### Survey & NPS ✅ 2026-05-17
- [x] **Invio survey via email** — admin invia link token al cliente (nome + email)
- [x] **Pagina pubblica `/survey?token=`** — scala NPS 0-10 con colori graduali (rosso→verde), commento opzionale, stato "già compilata"
- [x] **Admin `/admin/survey`** — KPI: NPS score (-100/+100), % promotori (9-10), % neutri (7-8), % detrattori (0-6), totale risposte; lista con chip colorato + commento + timeago
- [x] Voce sidebar "Survey & NPS"
- **Migration da eseguire su Supabase:** `038_survey.sql` ✅ eseguita 2026-05-17

### Dashboard migliorata ✅ 2026-05-17
- [x] +3 KPI card: Recensione media (⭐ media + conteggio), Prossimi eventi (30gg), Bozze piano editoriale
- [x] Nuova sezione "Prossimi eventi" — lista con visualizzazione data (giorno/mese numerale) + ora + prezzo, click → editor evento

### Google Calendar Sync ✅ 2026-05-17
- [x] OAuth2 per account Google del cliente — un Google Cloud project per StayApp, ogni cliente connette il proprio account
- [x] `/api/google-calendar/auth` + `/callback` + `/disconnect` + `/status`
- [x] Token OAuth salvato per azienda in `aziende.google_calendar_token jsonb`; refresh automatico se scaduto
- [x] Sync automatica alla creazione prenotazione pubblica (fire-and-forget)
- [x] Sync su cambio stato: `confermata` → crea evento; `cancellata` → elimina evento
- [x] `google_event_id` salvato su prenotazione per aggiornamenti/cancellazioni
- [x] UI admin `/admin/integrazioni` — sezione Google Calendar: Connetti / Disconnetti, email account collegato
- **Migration da eseguire:** `039_google_calendar.sql` ⚠️
- **Setup manuale richiesto:** Google Cloud Console (API Calendar, OAuth 2.0, redirect URI) + env `GOOGLE_CLIENT_ID` + `GOOGLE_CLIENT_SECRET` su Vercel
- **Test mode:** in "test mode" Google, aggiungere email clienti manualmente come utenti di test

### Loyalty & Gift Card ✅ 2026-05-17
- [x] Migration `040_loyalty.sql`: `loyalty_programs` + `loyalty_points` + `gift_cards` + colonne extra su `ordini`
- [x] Admin `/admin/loyalty` — tab "Programma punti": configura nome, punti/€, valore punto, soglia riscatto + formula preview + classifica top 50 clienti per saldo
- [x] Admin `/admin/loyalty` — tab "Gift Card": CRUD (crea con codice auto/manuale, valore, intestatario, scadenza; toggle attiva/disattiva; elimina)
- [x] Shop integration: `applicaLoyaltyOrdine` calcola sconti punti + gift card prima del totale finale; `registraRiscatto` registra il riscatto; `assegnaPuntiOrdine` assegna punti post-ordine (tutti fire-and-forget)
- [x] ShopWidget pubblico: lookup saldo punti by email (debounced 600ms), checkbox "usa punti" con sconto live, campo gift card con verifica inline, breakdown sconti nel footer checkout
- [x] Endpoint pubblici: `GET /api/loyalty/public/:id/saldo?email=` + `GET /api/loyalty/public/:id/gift-card?codice=`
- [x] API admin: `GET/PUT /api/loyalty/program`, `GET /api/loyalty/contatto/:id`, `POST /api/loyalty/assegna`, `GET /api/loyalty/classifica`, CRUD gift-cards
- **Migration da eseguire:** `040_loyalty.sql` ⚠️

### GEO — Generative Engine Optimization ✅ 2026-05-21
- [x] `client/src/lib/geoSchema.js` — utility `injectJsonLd`, `buildEntitySchema`, `buildFaqSchema`, `buildProductsSchema`
- [x] **JSON-LD Schema.org** iniettato nelle 3 landing (LodgingBusiness / Restaurant / TouristAttraction) con address, logo, image, telephone, email
- [x] **AggregateRating** — media stelle + conteggio da `recensioni` (già fetched) → Google rich results con stelle
- [x] **Review schema** — prime 5 recensioni pubbliche incluse nello schema
- [x] **Event schema** — eventi futuri embedded nel LocalBusiness schema
- [x] **FAQPage schema** — iniettato quando `mini.faq` ha elementi (domande/risposte del minisito)
- [x] **Product schema** — iniettato da ShopWidget dopo il fetch prodotti (`ld-products`)
- [x] **Sitemap XML per entità** — `GET /api/guest/sitemap/:tipo/:slug` → XML con landing + pagine CMS pubblicate; referenziata via `<link rel="sitemap">` nell'head
- [x] **llms.txt per entità** — `GET /api/guest/llms/:tipo/:slug` → plain text (nome, descrizione, servizi, FAQ, contatti) per Perplexity/ChatGPT
- [x] **`client/public/robots.txt`** — permette esplicitamente GPTBot, ClaudeBot, PerplexityBot, Google-Extended, Amazonbot
- [x] **`client/public/llms.txt`** — descrizione StayApp per AI crawlers sul dominio principale
- *Nessuna migration necessaria — tutto usa dati esistenti*

### Sprint 9 — Collaboratori, Canali, Piano editoriale avanzato ✅ 2026-05-28

- [x] **Permessi staff granulari** — 3 gruppi (Operativo / Marketing / Account), toggle per ogni modulo
- [x] **2FA obbligatorio per azienda** — toggle `require_2fa` su aziende; ProtectedRoute forza enrollment se attivo
- [x] **Canali distribuzione** — toggle PWA + Sito Web per struttura/ristorante/attività (JSONB esistenti)
- [x] **Piano editoriale — tab Idee** — backlog idee con pillar/canali, "Pianifica →" converte in post con data
- [x] **Piano editoriale — firma autore** — chi ha creato/modificato il post visibile in preview e editor
- [x] **Reinvia invito collaboratori** — bottone sempre visibile in StaffPage per reinviare link
- [x] **Fix SPA routing Vercel** — `client/vercel.json` con rewrites → index.html (fix 404 su URL diretti)
- [x] **Fix favicon** — `client/public/favicon.svg` con logo OltreNova (ON su sfondo petrolio)
- [x] **Fix link invito email scanner** — pagina intermedia `/admin/accept-invite` evita che Outlook/antivirus consumino il token OTP pre-fetch
- [x] **Fix ResetPasswordPage** — gestione race condition INITIAL_SESSION + rilevamento immediato errore hash
- [x] **Piano editoriale — Design URL** — campo link Canva/Figma/Adobe con anteprima iframe popup (embed automatico Canva)
- [x] **Piano editoriale — Tipo contenuto** — 10 tipi (Post, Reel, Story, Carosello, Video, Blog Post, Newsletter, Evento, Ads, Collab.) con badge colorati su calendario e lista; label/placeholder/titolo contestuali per tipo; label immagine dinamica (Thumbnail/Cover/Creative…); sezione Canali con badge distribuzione fisso per Blog/Newsletter/Evento; confirm elimina dinamico; collegamento interno opzionale ad articoli/newsletter/eventi
- **Migration eseguite:** `045_idee_editoriali.sql` ✅ · `046_piano_editoriale_v2.sql` ✅ · `047_piano_editoriale_autore.sql` ✅

### Sessioni 2026-06-01 — Sistema Domini + PWA unificata + Block Editor ✅

- [x] **Sistema domini end-to-end** — subdomain auto (`slug.oltrenova.com`), dominio custom con istruzioni DNS inline, bottone Verifica, URL puliti su domini custom ✅
- [x] **Chatbot bottom nav fix** — bottom nav correttamente attiva sul tab Chat ✅
- [x] **Multi-menu ristorante** — cataloghi multipli con shared_from, accordion, toggle visibilità ✅
- [x] **Homepage block editor** — `LandingBlockRenderer`, hero block, migrazione automatica da vecchio sistema landing ✅
- [x] **PWA unificata ristorante + attività** — Home/Esplora/Richiesta/Info/Chat su tutte le PWA ✅
- [x] **AttivitaModuliPage** — moduli configurabili nella PWA attività ✅
- [x] **Chatbot `active_app`** — chatbot ora disponibile per tutte e tre le entità ✅
- [x] **Rename UI** — "App ospiti" → "App Clienti", "Minisito" → "Sito web" ✅
- [x] **document.title dinamico** — titolo browser aggiornato su tutte e tre le PWA ✅

### Sessione 2026-06-02 — Allergeni EU ✅

- [x] **Sistema allergeni strutturato** — 14 allergeni EU obbligatori + dietary (vegan, vegetariano, senza lattosio, senza glutine) ✅
- [x] **Icone Lucide per allergeni** — icona dedicata per ogni allergene, visualizzate su piatto in PWA e sito ✅
- [x] **MenuTab condiviso PWA + sito** — unico componente `MenuTab.jsx` usato sia nella PWA ospite che nel minisito ✅

### Sessioni 2026-06-03/04 — AI Site Builder v2 ✅

- [x] **AI Site Builder v2** — wizard 5 step con obiettivi business, template wireframe, preset settore ✅
- [x] **Icone Lucide flat** — sostituiti tutti gli emoji con icone Lucide nel sito generato dall'AI ✅
- [x] **Attività in EntitySelector** — AI Site Builder ora supporta tutte e tre le entità ✅
- [x] **Rate limit + timeout AI** — protezione endpoint generazione sito ✅
- [x] **Fix salvataggio menu ristorante** — `menuRef` + reset ottimistico ✅
- [x] **Fix EntityLogo PWA** — fallback immagine corretto ✅
- [x] **PWA icons** — `icon-192.png`, `icon-512.png`, `apple-touch-icon.png` ✅

### Sessione 2026-06-04b — Fix QR code ✅

- [x] **Fix critico QR code** — `guestFetch` (senza auth) su tutte le 12 pagine guest; le pagine caricano al primo scan senza refresh ✅
  - Causa: `apiFetch` chiamava `supabase.auth.getSession()` che bloccava il caricamento iniziale se la sessione admin era scaduta nel browser

### Sessione 2026-06-04c — Reset password ✅

- [x] **Supabase Redirect URLs** configurati correttamente su Supabase Dashboard ✅
- [x] **Reset password end-to-end** — flusso risolto completamente ✅

### Sessione 2026-06-05 — CI/CD smoke test automatico ✅

- [x] **Utente CI effimero** — creato via Supabase Admin API in `globalSetup`, eliminato in `globalTeardown`; non lascia utenti stale ✅
- [x] **Pre-cleanup in globalSetup** — rimozione utenti `@playwright.internal` precedenti prima di ogni run ✅
- [x] **Smoke test 37/37 verde** su oltrenova.com ✅
- [x] **Hook PostToolUse auto post-deploy** — smoke test girano automaticamente dopo ogni deploy ✅

### Sessioni 2026-06-06/07/08 — Migrazione Next.js + Cutover ✅

- [x] **Migrazione Next.js** — `client-next/` buildato e deployato su `oltrenova-next.vercel.app` ✅
- [x] **MFA fix completo** — 3 bug risolti: bypass guard, router crash, AdminLayout ✅
- [x] **SSR fix `window.*`** — 6 file corretti (LandingRistorante, LandingStruttura, LandingBlockRenderer, PaginaPage, ArticoloPage, PolicyPage) ✅
- [x] **Fix 500 `/r/fondaco-narni`** — `openGraph.type: 'restaurant'` → `'website'` ✅
- [x] **Fix smoke test 406** — `.maybeSingle()` in AuthContext + auth middleware ✅
- [x] **Cutover `oltrenova.com` → Next.js** ✅ 2026-06-08
- [x] **`NEXT_INTERNAL_API_URL`** — bypass Cloudflare da edge Next.js per chiamate API server-side ✅
- [x] **Middleware domini custom** — funzionante su Next.js ✅

### Sessione 2026-06-08b — Fix SW + Sito web unificato ✅

- [x] **Fix Service Worker stale** — `public/sw.js` sostituito con script deregistrante; risolve deploy invisibili (utente vedeva vecchio codice) ✅
- [x] **`PaginaEditorPage` fix** — loading bloccato + `router.back()` + try/catch su save ✅
- [x] **Sito web unificato 4 tab** — per struttura, ristorante e attività: Pagine / Menu & Aspetto / Impostazioni / SEO & Social ✅
  - Tab Pagine: CRUD pagine CMS, pubblica/bozza, homepage blocchi
  - Tab Menu & Aspetto: DnD menu navigazione, header, footer
  - Tab Impostazioni: link prenotazione esterno, toggle App ospiti, favicon
  - Tab SEO & Social: SEO, Google Search Console, social links, tracking (Meta Pixel/GA4/GTM/TikTok), GEO

### Sessione 2026-06-09 — RistoranteMenuPage refactor ✅

- [x] **Collapse / accordion cataloghi** — cataloghi collassati di default, accordion categorie ✅
- [x] **Drag & drop 3 livelli** — DnD cataloghi + DnD categorie dentro catalogo + DnD piatti dentro categoria ✅
- [x] **Copia categoria in altro catalogo** — bottone "Copia in…" per duplicare categoria completa con tutti i piatti ✅
- [x] **25 icone Lucide selezionabili per catalogo** — griglia picker in admin, icona visualizzata in PWA cliente ✅
- [x] **Fix icone catalogo in PWA (`MenuTab.jsx`)** — era hardcodata `Utensils`, ora usa `CATALOG_ICON_MAP` ✅

### Sessione 2026-06-09b — CI fix + footer ✅

- [x] **Fix CI users stale** — 21 utenti `@playwright.internal` rimossi, cleanup pre-run + post-run robusto ✅
- [x] **Footer responsive** — `repeat(auto-fit, minmax(200px, 1fr))` + media query per mobile ✅

### Sessione 2026-06-10 — Fix super_admin + deploy.ps1 ✅

- [x] **Fix team PE filtrato per azienda** — `/api/users?azienda_id=` per super_admin, vede solo staff dell'azienda corrente ✅
- [x] **`deploy.ps1` include `git push`** — Railway si aggiornava solo con git push, non con il deploy Vercel ✅

### Sessione 2026-06-10b — Fix AttivitaApp + analisi Fase 1 ✅

- [x] **Fix `AttivitaApp.jsx`** — `useSearchParams()` array destructuring errata in Next.js → corretto ✅
- [x] **Analisi statica Fase 1** — routing simmetrico, useEffect dipendenze, DominiPage error handling: tutto OK ✅

### Sessione 2026-08-17 — Sistema domini rifatto (collegamento autonomo davvero funzionante) ✅

Lo Sprint 8 aveva costruito il flusso "dominio custom autonomo", ma alla prova dei fatti un cliente non riusciva ad arrivare online. Quattro difetti verificati dal vivo e chiusi:

- [x] **Istruzioni DNS dinamiche** — l'IP hardcodato `76.76.19.19` **non risponde più**: chi seguiva le istruzioni per un dominio radice restava offline. Ora i record si chiedono a Vercel per quel dominio (`/v6/domains/{d}/config` → `recommendedIPv4`/`recommendedCNAME`), mai scritti nel codice
- [x] **Sottodomini registrati davvero su Vercel** — il wildcard `*.oltrenova.com` non fa emettere il certificato: 4 sottodomini su 11 erano irraggiungibili (525) pur segnati "attivo"
- [x] **Slug letto dall'entità viva** — `domini.entity_slug` era una copia che si disallineava alla rinomina: 5 domini puntavano a pagine inesistenti (404)
- [x] **Stato misurato, non dichiarato** — ogni controllo fa una GET HTTPS reale: Vercel riportava `verified: true` su domini che nessuno poteva aprire
- [x] **Apex e www in coppia** + avviso quando l'altra forma dell'indirizzo è spenta (riguardava 2 clienti veri, DNS su SiteGround)
- [x] **Rinomina non distruttiva** — il vecchio indirizzo resta come alias con redirect 308 (path e query conservati): i QR stampati continuano a funzionare
- [x] **UI rifatta** — tre passi, diagnosi in chiaro ("adesso punta a X, deve puntare a Y"), provider riconosciuto dai nameserver con link al suo pannello, ricontrollo automatico ogni 45s
- [x] **Manutenzione automatica** — cron ogni 15 min (`/api/cron/domini`) + `/api/domini/manutenzione` per super_admin; sonde `tests/probe-domini.mjs`, `probe-rinomina.mjs`
- Migration `070` + `071`. Dettaglio tecnico: nota 24 in `CLAUDE.md`
- Esito misurato: **14 domini, 0 irraggiungibili, 0 disallineati**

### Sessione 2026-08-18 — Identità: 2FA obbligatorio + passkey ✅

Check di sicurezza sull'MFA (spunto: articolo sui bypass — AiTM, percorsi laterali, "l'MFA è un passaggio, non una fortezza"), verificato con test avversariali su utenti e aziende effimeri invece che leggendo il codice.

**Ha retto alla prova** (`tests/probe-mfa-bypass.mjs`): una sessione con la sola password non disattiva il TOTP (Supabase pretende AAL2), non spegne `require_2fa` (403), non legge dati (403 su properties/contatti/aziende); la revoca di sessione invalida il token **subito**, non a scadenza.

**Non reggeva:**
- [x] **2FA volontario e quasi inutilizzato** — 3 utenti su 12, nessuna azienda lo imponeva. Ora `require_2fa` è **attivo su tutte le aziende** e il default della colonna è `true` (migration `072`): ogni azienda nuova nasce protetta, da tutti e tre i percorsi di creazione. Prima di attivarlo, `probe-onboarding-2fa.mjs` ha verificato che chi se lo trova imposto riesca davvero ad attivarlo e tornare operativo
- [x] **Passkey** (`registerPasskey` / `signInWithPasskey`, abilitate sul progetto Supabase): registrazione ed eliminazione in Sicurezza, "Entra con impronta o volto" nel login. Sono la sola difesa strutturale contro il phishing adversary-in-the-middle, perché la credenziale è legata al dominio e non è rigiocabile da un sito civetta
- [x] **Riconosciute come autenticazione completa** — producono una sessione `aal1` con `amr:[{method:'passkey'}]` e venivano respinte con 403: chiedere un codice a chi ha usato il metodo più forte era un controsenso. `enforceMfa` ora legge `amr`
- [x] *(verificato il 18/11/2026: `requireAuth` scrive con `registraAudit`, ultima riga del giorno stesso)* **Audit log fermo dal 9 giugno** — 965 righe e nessuno che ci scriva più (il pezzo che lo popolava non è stato riportato nella migrazione a Next). È il monitoraggio post-autenticazione che manca proprio dove servirebbe dopo un furto di sessione → **da fare alla prossima rassegna**
- [x] *(verificato il 18/11/2026: ora usa `.maybeSingle()`)* **`AuthContext` usa `.single()`** su profiles/aziende: 0 righe da RLS danno 406 e lasciano l'admin in "Caricamento…" infinito (intermittente) → da fare alla prossima rassegna

Percorso completo provato in un browser reale con autenticatore virtuale (`probe-login-passkey.mjs`): accesso con password → registrazione passkey → logout → rientro con la sola passkey → dentro, senza codice. Dettaglio tecnico: nota 25 in `CLAUDE.md`.
### Sessione 2026-08-19/21 — WhatsApp: decisioni e fase 0 (liste e consensi) ✅

Modulo **incluso nel prodotto**, chiesto da due clienti (Garage 22, Debora Resinart). Piano completo in `WHATSAPP.md`.

**Decisioni**: strada autonoma (Meta Tech Provider + Embedded Signup, il WABA è del cliente che paga Meta direttamente — stesso modello di Spoki); **catalogo template nostro** creato via API sul WABA di ogni cliente, così il cliente non scrive mai un template; la stima di costo si mostra sempre prima dell'invio.

- [x] **Import contatti CSV** — l'unica porta d'ingresso possibile: WhatsApp non ha una rubrica propria, si esporta da Google/iCloud/gestionale. Anteprima che non scrive nulla, poi conferma; chi c'è già non viene sovrascritto; stesso file due volte non crea doppioni
- [x] **Consenso WhatsApp** come dato a sé (migration 073/074): raccolto dai form pubblici, dall'inserimento manuale (con nota bene al clic) e mai presunto dagli import
- [ ] **Fase 1-2** (collegamento numero, template, campagne su lista) — dipendono dalla **verifica Meta**, parte lunga a carico di Francesco. Meta fornisce un numero di test: si può sviluppare prima dell'approvazione
### Sessione 2026-08-22 — WhatsApp fasi 1-2 + params asincroni ✅

- [x] **Modulo WhatsApp completo** (migration `075`): collegamento numero con token cifrato, catalogo di 5 messaggi creati via API sull'account del cliente, campagne su lista con **stima costi prima dell'invio**, webhook esiti con firma verificata, cron ogni 5 min per programmate e approvazioni. Pagina `/admin/whatsapp`
- [x] **`params` e `searchParams` asincroni** su 94 file (codemod ufficiale + riparazione a mano): l'app è pronta per **Next 16**
- [ ] **Manca solo l'attivazione**: `META_APP_ID` e `META_APP_SECRET` da Meta for Developers. Il modulo è in produzione ma dorme: la pagina dice "Stiamo completando l'attivazione" finché non arrivano

⚠️ Il codemod ha rotto 10 pagine pubbliche (500 su tutti i siti clienti) **senza che il build se ne accorgesse**: trovato provando il server prima del deploy. Dettaglio in memoria.
### Sprint 10 — Stripe Subscription Billing (prossimo) 🔴
- [ ] Piani mensili (base/standard/premium) con prezzi
- [ ] Checkout Stripe per subscription dalla pagina signup/trial
- [ ] Banner scadenza trial → upgrade
- [ ] Webhook Stripe → aggiorna subscription_status su aziende
- [ ] Gestione rinnovo, cancellazione, downgrade
- [ ] Dashboard admin super: lista abbonamenti attivi + MRR
- *Prerequisito per monetizzare la piattaforma*

### Sprint 11 — Stripe payments ✅ **LIVE dal 31/08/2026, primo incasso vero il 22/09**
- [x] Checkout booking risorse (deposito o totale) — l'acconto è un numero: 0 = sul posto, 100 = tutto, 30 = acconto
- [x] Checkout eventi
- [x] Webhook Stripe → aggiorna stato prenotazione automaticamente
- [x] **Cosa succede DOPO il pagamento** (22/09): pagina di ritorno che dice cosa hai pagato, di chi è l'attività e **come tornare al suo sito** (`lib/esito-pagamento.js`); pastiglia «Pagato / Da pagare / Paga sul posto» sulle righe del pannello (`components/admin/StatoPagamento.jsx`); lista degli incassi in *Account → Pagamenti* (`GET /api/stripe/incassi`)
- [ ] Link pagamento rapido (admin genera link "paga €X" → cliente paga) — **l'unico pezzo rimasto**
- *È **Connect**: ogni cliente collega il proprio conto e incassa lui, noi non tratteniamo commissioni e non tocchiamo dati di carta. La lista incassi legge le **nostre** righe, non chiama Stripe: ricevute, rimborsi e saldo stanno sulla dashboard del cliente.*
- 🟢 **Primo incasso reale**: Garage 22, 22/09/2026, un posto a un evento. Cassa → webhook → riga pagata → email, tutto al primo colpo.

---

## ROADMAP — Tier 2: Marketing & Growth 🟡

### Tracking social (✅ Pixel/GA4/GTM/TikTok fatto — da completare)
- [x] **TikTok Pixel** — stesso pattern Meta Pixel ✅ 2026-05-16
- [ ] **WhatsApp Business API** — messaggi automatici conferma/reminder (Meta Cloud API, 1000 conv/mese gratis)
- [ ] **Social embed blocks** — blocchi oEmbed Instagram/TikTok nel page builder
- [ ] **Facebook Lead Ads → CRM** — webhook Meta → contatto automatico in StayApp (banale con webhooks)
- [ ] **Social posting scheduler** — richiede Meta App Review (settimane)
- [ ] **Google Business Profile** — post aggiornamenti, leggi/rispondi recensioni

### Piano editoriale social ✅ 2026-05-16
- [x] Calendario mensile interattivo — clic su giorno → crea post con data pre-selezionata
- [x] Lista alternativa con filtro mese
- [x] Editor post: titolo interno, testo (con contatore caratteri), URL immagine, multi-canale, data/ora, stato
- [x] Canali: Instagram, Facebook, LinkedIn, TikTok, X, Google Business
- [x] Stato workflow: bozza → pianificato → pubblicato (senza Meta API — pubblicazione manuale)
- [x] Note interne non pubblicate
- [x] **AI social post generator** — bottone "✨ Genera con AI" nell'editor post; modal con tema/brief + tono (4 opzioni); genera testo ottimizzato per canale via Claude Haiku; anteprima + "Usa testo" o "Rigenera"; consuma il credito AI mensile dell'azienda (tetto in dollari, `lib/ai-consumi.js` — dal 15/09/2026; il vecchio «20 gen/mese» stava in memoria del server e non limitava niente). Richiede `ANTHROPIC_API_KEY` su Vercel.
- **Migration da eseguire su Supabase:** `034_piano_editoriale.sql`

### Form builder ✅ 2026-05-16
- [x] Lista form con toggle attivo/disattivo
- [x] Editor campi: testo, email, tel, numero, textarea, select (con opzioni), checkbox, data
- [x] Ogni campo: label, placeholder, obbligatorio, riordina su/giù
- [x] Ogni invio → lead automatico in CRM se campo email presente
- [x] Email notifica admin configurabile
- [x] URL redirect post-invio configurabile
- [x] Embed via iframe (`/form?token=...`) + codice copiabile
- [x] Tabella risposte con export CSV
- [x] Antispam che non perde persone (18–19/11/2026): il campo trappola sta in fondo al modulo e da solo non scarta (`lib/campo-trappola.js`); le risposte sospette si **salvano** in «Possibile spam» col motivo (parole tipiche, 2+ link, inviata in meno di 2 s, Turnstile rifiutato — `lib/spam-moduli.js`, migration 147), senza contatto, risposta automatica né webhook; linguette «Richieste / Possibile spam» con «Segna come spam» / «Non è spam». Tolte le regole su alfabeti non latini e «casino». Sonda `tests/probe-campo-trappola.mjs` (pannello compreso)
- **Migration da eseguire su Supabase:** `033_form_builder.sql`

### Proposals / Preventivi digitali ✅ 2026-05-16
- [x] Builder preventivo brandizzato (voci, prezzi, IVA, scadenza)
- [x] Link condivisibile → cliente vede + accetta online con firma nome
- [x] Admin: lista filtrata per stato, editor voci con totali live
- [x] Stato workflow: bozza → inviato → accettato / rifiutato / scaduto
- [x] Webhook `preventivo_accettato` agganciato all'accettazione
- **Migration da eseguire su Supabase:** `032_preventivi.sql`
- [ ] Firma digitale + collegamento Stripe (futuro)

---

## ROADMAP — Tier 3: Platform 🟢

### Generalizzazione entità (v2 — meno complessa del previsto)
Le entità struttura/ristorante/attività sono quasi identiche strutturalmente.
Il refactor verso "Business" generico richiede principalmente:
- Rinominare label nell'UI (non nel DB — retrocompatibile)
- Aggiungere "tipo business" configurabile all'onboarding
- Request types configurabili (non hardcoded reception/pulizie/manutenzione)
- Terminologia: "ospite" → "cliente" ovunque

### Terminologia da aggiornare (bassa priorità, alto impatto per worldwide)
- [ ] "Ospite" → "Cliente" nei testi visibili
- [ ] Request types: reception/manutenzione/pulizie → configurabili per business type
- [ ] "Struttura" → label configurabile ("Studio", "Sede", "Negozio", ecc.)

### White-label
- [ ] Custom branding (logo, colori, dominio) per rivenditori
- [ ] Sub-account: agenzia gestisce N clienti
- [ ] Reseller dashboard

### Client portal
- [ ] Login cliente → vede prenotazioni, fatture, documenti

### E-commerce base ✅ 2026-05-17
- [x] Catalogo prodotti + carrello + checkout (Stripe opzionale, COD fallback)
- [x] Loyalty & Gift Card integrate nel checkout

### Two-way inbox
- [ ] Inbox unificata (form contatti + chatbot + WhatsApp) in admin

---

## Azioni manuali da fare (Francesco)

### Aperte (aggiornate 2026-08-24)

- [ ] 🔴 **Provare un RIPRISTINO del backup** — gira ogni notte su R2 e i file ci sono (ultimo: 24/08), ma non è mai stato provato un recupero. Un backup mai ripristinato è una speranza, non un backup. È il rischio più grosso rimasto.
- [ ] 🟡 **URL dei webhook su Stripe e Meta**: devono essere su `https://www.oltrenova.com/...`, mai sull'apex (nota 27). Il webhook Stripe è il punto che conferma i pagamenti e finalizza i punti fedeltà.
- [x] **Migration 076+077+078** eseguite ✅ 24/08 — un solo super_admin (garantito dal DB) e battito dei processi automatici
- [x] **Avvisi verificati** ✅ 24/08 — arrivano a `fra.malagoli@gmail.com` via `DEMO_NOTIFY_EMAIL`. Aggiungere `ERROR_ALERT_EMAIL` solo se si vogliono separare gli allarmi tecnici dalle notifiche demo (poi `.\deploy.ps1`, perché una variabile nuova non entra senza redeploy)
- [x] **Immagini ricompresse** ✅ 24/08 — 23,3 MB → 5,4 MB sulle 23 già online, e le nuove si comprimono al caricamento

### Aperte (aggiornate 2026-08-23)

- [ ] 🟡 **Verificare gli URL dei webhook registrati presso Stripe e Meta** — devono essere su `https://www.oltrenova.com/...`, **mai sull'apex**: `oltrenova.com` risponde 308 e per Svix un 3xx è una consegna fallita. È così che il webhook rimbalzi di Resend è rimasto muto dal 9/7 al 23/8 (nota 27 in `CLAUDE.md`). Ora conta di più: il webhook Stripe è il punto che conferma i pagamenti e finalizza i punti fedeltà
- [x] **Webhook Resend riparato** ✅ 23/08 — URL corretto su `www` + endpoint riabilitato; verificato end-to-end con `tests/probe-webhook-resend.mjs` (contatto marcato in 5 s)
- [ ] 🟡 **Decidere su Stripe per lo shop** — `STRIPE_SECRET_KEY` **non è configurata** in produzione: il codice è integrato ma lo shop **non incassa**. Da accendere quando serve a un cliente vero (serve anche `STRIPE_WEBHOOK_SECRET`)
- [ ] 📌 **Loyalty, pezzo mancante per quando verrà acceso** — mostrare il saldo punti solo a chi dimostra di possedere quell'email (link o codice inviato per posta). Oggi il modulo è a zero utilizzo, quindi non urge; nota nel codice e in `SECURITY-CHECK.md` §A2

- [ ] 🔴 **Creare l'app su Meta for Developers** → `META_APP_ID` + `META_APP_SECRET` su Vercel: è l'unica cosa che separa il modulo WhatsApp dal funzionare. ⚠️ **Bloccato dal blocco antifrode di Meta** ("dispositivo che non usi abitualmente"): provare dall'app del telefono, o far creare l'app a un altro account anziano. Dettagli e piano B in `WHATSAPP.md` §12
- [ ] **Business Verification** su Meta: serve per collegare i clienti veri (col numero di test si può provare prima)
- [x] `WHATSAPP_TOKEN_KEY` su Vercel ✅ 22/08

- [ ] 🔴 **Avviare Business Verification e App Review su Meta** — è la parte lunga e blocca le fasi 1-2 di WhatsApp. Serve accompagnamento: al momento buono, farsi scrivere i passaggi uno per uno
- [ ] **Decidere il pilota WhatsApp**: Garage 22 (l'ha chiesto, acquisti ripetuti, dominio collegato)

- [x] **Audit log ripristinato** ✅ 18/08 — scrive di nuovo da `lib/audit.js` agganciato a `requireAuth`: mutazioni e tentativi respinti, segreti redatti, ~20 ms di costo
- [x] **`.single()` in AuthContext** ✅ 18/08 — `.maybeSingle()` + messaggio con Riprova/Esci al posto dello spinner eterno
- [x] **2FA obbligatorio** su tutte le aziende + default per le nuove ✅ 18/08 — migration `072` eseguita
- [x] **Passkey attivate** su Supabase (RP ID `oltrenova.com`, origins con e senza `www`) ✅ 18/08 — ⚠️ da rifare se cambia il dominio del pannello, altrimenti le passkey registrate smettono di funzionare

- [ ] **Record DNS per Fondaco Narni** — `fondaconarni.com` senza `www` non risolve ancora (DNS su **SiteGround**): serve un record `A` con nome `@` verso gli IP mostrati nella pagina Domini della sua scheda (leggerli da lì: Vercel li cambia). Da noi è già tutto agganciato
- [x] **Editor visuale delle pagine** ✅ 11/10 — pulsante «Editor visuale» nell'editor di una pagina: blocchi a sinistra da trascinare nella pagina, sezioni sceglibili con un clic, comandi sulla sezione, vista computer/telefono. Dal 12/10 il blocco trascinato nasce già scritto e i testi si scrivono sul posto; dalla pagina si cambiano anche le foto e si copiano/tolgono/spostano gli elementi delle liste; «+» fra le sezioni, tasto destro, scorciatoie da tastiera, struttura della pagina, scheda in Contenuto/Stile, vista tablet, «Pubblica»; grassetto, corsivo, link e a-capo direttamente nei paragrafi; «Aggiungi la foto» dove manca; intestazione e piede che portano a «Sito web»; avviso se si esce con modifiche non salvate. L'elenco di sempre resta il predefinito. Non fa colonne libere annidate
- [x] **Pannello Domini: «Online» falso** ✅ 11/10 (trovato il 10/10 su `gurumanagement.it`) — lo stato passava ad «attivo» quando l'indirizzo rispondeva, anche dal vecchio server del cliente. Ora conta solo una risposta nostra; chi collega un dominio già in uso legge «risponde, ma dal vecchio hosting» con i record da correggere
- [x] **`garage22terni.it` senza www** ✅ 18/08 — record aggiunto su SiteGround da Francesco, verificato: risponde e reindirizza a `www`
- [ ] **Struttura orfana** — `futura-club-spiagge-bianche` ("Hotel di prova due", creata 23/04/2026) ha `azienda_id` **NULL**, unica nel DB: non può avere un indirizzo incluso e compare nei problemi della manutenzione domini. Assegnarla a un'azienda o cancellarla
- [ ] **`fondaconarni.com` apex nel pannello** — valutare se aggiungerlo come dominio collegato nella scheda del ristorante, così lo stato è visibile e la pagina dice da sola quando è a posto

### Migration SQL (eseguire su Supabase Dashboard → SQL Editor)

- [x] **073_whatsapp_optin.sql** + **074_form_whatsapp_optin.sql** — consenso WhatsApp su contatti e form ✅ 2026-08-21
- [x] **070_domini_stato_reale.sql** — `updated_at`, `ultima_verifica`, `verifica_dettaglio`, `variante_dominio` + indice unico sul sottodominio ✅ 2026-08-17
- [x] **071_domini_alias_redirect.sql** — `tipo='alias'` + `redirect_a` (il vecchio indirizzo reindirizza al nuovo) ✅ 2026-08-17

- [x] Migration pipeline kanban: `ALTER TABLE contatti ADD COLUMN IF NOT EXISTS pipeline_stage text DEFAULT 'lead';`
- [x] **Migration webhooks** (`028_webhooks`) — eseguita 2026-05-16
- [x] **029_automazioni.sql** — tabelle `automazioni` + `automazioni_log` ✅ 2026-05-16
- [x] **030_recensioni.sql** — tabella `recensioni` + colonne token su prenotazioni ✅ 2026-05-16
- [x] **031_signup.sql** — colonne `trial_ends_at`, `subscription_status`, `signup_enabled` su aziende ✅ 2026-05-16
- [x] **032_preventivi.sql** — tabella `preventivi` ✅ 2026-05-16
- [x] **033_form_builder.sql** — tabelle `form_builder` + `form_submissions` ✅ 2026-05-16
- [x] **034_piano_editoriale.sql** — tabella `piano_editoriale` ✅ 2026-05-16
- [x] **035_domini.sql** — tabella `domini` (sottodomini + domini custom) ✅ 2026-06-01
- [x] **036_shop.sql** — tabelle `prodotti` + `ordini` ✅ eseguita 2026-05-17
- [x] **037_content_studio.sql** — colonna `content_strategy` su aziende ✅ eseguita 2026-05-17
- [x] **038_survey.sql** — tabella `survey_risposte` ✅ eseguita 2026-05-17
- [x] **039_google_calendar.sql** — colonna `google_calendar_token` su aziende + `google_event_id` su prenotazioni ✅ 2026-05-27
- [x] **040_loyalty.sql** — tabelle `loyalty_programs`, `loyalty_points`, `gift_cards` + colonne su ordini ✅ 2026-05-27
- [x] **044_require_2fa.sql** — colonna `require_2fa` su aziende ✅
- [x] **045_idee_editoriali.sql** — tabella `idee_editoriali` ✅ 2026-05-31
- [x] **046_piano_editoriale_v2.sql** — colonne `labels`, `pillar`, `note`, `created_by_name` ecc. su piano_editoriale ✅ 2026-05-31
- [x] **047_piano_editoriale_autore.sql** — colonne `created_by`, `created_by_name`, `updated_by`, `updated_by_name` su piano_editoriale ✅ 2026-05-31
- [x] **048_piano_editoriale_design_url.sql** — colonna `design_url` su piano_editoriale ✅ 2026-05-28
- [x] **049_piano_editoriale_tipo.sql** — colonne `tipo_contenuto`, `ref_id`, `ref_tipo` su piano_editoriale ✅ 2026-05-28
- [x] **054_ristoranti_modules.sql** — colonna `modules` su ristoranti (fix Borgo del Lago) ✅ 2026-05-31

### Infrastruttura

- [x] Upgrade Supabase Pro ($25/mese) ✅ 2026-06-22
- [x] Upgrade Vercel Pro ($20/mese) ✅
- [x] Acquisto dominio + configurazione — **oltrenova.com live** (cutover 2026-06-08), SSL Cloudflare Full-strict ✅
- [ ] Creare account Stripe (quando si vuole sbloccare i pagamenti booking/eventi — lo Stripe dello **shop** è già integrato)
- ~~Collegare GitHub → Vercel per auto-deploy~~ — **deciso di NO** (17/7): il deploy resta manuale via `deploy.ps1` così gira sempre lo smoke test integrato

---

*Aggiornare questo file a inizio sessione quando si completano feature o cambia la priorità.*

---

## PIANO TECNICO — Stabilità → Migrazione → Sicurezza → Automazione
*(aggiunto 2026-06-10 — IN CORSO da 2026-06-10b)*

---

### FASE 1 — Debug funzionale completo 🔴 (prima di tutto)

Smoke test = le pagine caricano. Debug = le funzioni funzionano davvero.
Metodologia: voce per voce, spunta quando confermato ok in produzione.

#### Operativo
- [ ] Dashboard — KPI corretti, link entità funzionanti
- [ ] Richieste — lista, filtri, cambio stato, note
- [ ] Prenotazioni — lista, filtri, cambio stato, email conferma
- [ ] Booking — Calendario disponibilità corretto
- [ ] Booking — Risorse CRUD, slot/coperti, promozioni
- [ ] Booking — Lista prenotazioni con filtri
- [ ] Richieste demo — lista, segna letto
- [ ] Recensioni — import manuale, toggle pubblica, risposta, richiesta via email, smart redirect ≥4 stelle
- [ ] Survey & NPS — invio, form pubblico, KPI score
- [ ] Contatti — lista, filtri, tag, pipeline Kanban, import, newsletter opt-in
- [ ] Newsletter — crea, template, test email, invio batch, schedulazione, archivio pubblico
- [ ] Automazioni — crea trigger, steps, log esecuzioni, test email
- [ ] Blog & News — editor, categorie, pubblica, SEO
- [ ] Piano editoriale — calendario, crea post, tipi contenuto, AI generate, team, campagne, idee, hashtag
- [ ] Content Studio — strategia AI, piano mensile, caption studio, gap analyzer
- [ ] AI Site Builder — wizard 5 step, genera blocchi, salva
- [ ] Preventivi — crea, invia link, accettazione cliente con firma, webhook
- [ ] Form Builder — crea form, embed iframe, risposte, export CSV, lead auto in CRM
- [ ] Shop — prodotti CRUD, ordini, loyalty/gift card nel checkout
- [ ] Loyalty — programma punti, gift card, classifica
- [ ] Eventi — CRUD, prenotazione pubblica, export CSV

#### Account & Configurazione
- [ ] Analytics — pageviews, richieste, prenotazioni, newsletter (range 7/30/90gg)
- [ ] QR Code — genera per struttura/ristorante/attività, download
- [ ] Collaboratori — invito email, accetta invito, permessi granulari, ban/unban, reinvia invito
- [ ] Integrazioni — Google Calendar connect/disconnect, Webhook CRUD + test
- [ ] SEO & GEO — meta tags, JSON-LD, llms.txt, robots.txt, tracking pixel
- [ ] Audit log — lista azioni, filtri
- [ ] Impostazioni — profilo azienda, moduli on/off, require_2fa, signup toggle
- [ ] Sicurezza — cambio password, 2FA enrollment/disattiva

#### Piattaforma (super_admin)
- [ ] Aziende — CRUD, trial/subscription, moduli
- [ ] Strutture — CRUD, assegna azienda
- [ ] Ristoranti — CRUD, assegna azienda
- [ ] Attività — CRUD, assegna azienda
- [ ] Utenti interni — crea/modifica/ban, ruoli (super_admin/admin/editor)

#### Sito & App (per ogni entità: struttura, ristorante, attività)
- [x] **Fix `AttivitaApp.jsx`** — useSearchParams array destructuring corretta ✅ 2026-06-10b
- [ ] Struttura Info — dati base, logo, cover, galleria, tema colori
- [ ] Struttura PWA — chatbot, bottom nav, sezioni
- [ ] Struttura Sito web — page builder, menu, impostazioni, SEO
- [ ] Ristorante Info — dati, logo, cover, galleria
- [ ] Ristorante Menu — multi-catalogo, DnD, icone, categorie, piatti, allergeni
- [ ] Ristorante PWA — menu PWA, chatbot
- [ ] Ristorante Sito web — page builder, SEO
- [ ] Attività Info — dati, logo, cover, galleria
- [ ] Attività PWA — chatbot, moduli
- [ ] Attività Sito web — page builder, SEO
- [ ] Domini — subdomain auto, dominio custom, DNS instructions, verifica

#### Pubblico (guest)
- [ ] PWA struttura — carica senza auth, chatbot, booking widget, QR diretto
- [ ] PWA ristorante — menu, allergeni, chatbot
- [ ] PWA attività — moduli, chatbot
- [ ] Landing struttura — hero, sezioni, footer, SEO, Schema.org
- [ ] Landing ristorante — menu tab, sezioni, footer, SEO
- [ ] Landing attività — sezioni, footer, SEO
- [ ] Privacy/Cookie policy — genera da dati azienda
- [ ] Form contatto pubblico → lead in CRM
- [ ] Booking widget pubblico — slot, coperti, email conferma, cancellazione token
- [ ] Shop widget pubblico — prodotti, carrello, checkout, loyalty/gift card

---

### FASE 2 — Migrazione Railway → Vercel API Routes ✅ COMPLETATA

> Sezione **storica**: la migrazione è finita. Railway è spento e il backend Express in
> `server/` è stato **rimosso dal repo** il 13/07/2026 (commit `9b0e484`). Tutte le
> route vivono in `client-next/app/api/` (~196 `route.js`). Non c'è più niente da migrare.

- [x] Middleware auth condiviso → `lib/server-auth.js` (`requireAuth`, `requireEntityAccess`, `requireRecordAccess`)
- [x] Route auth, CRUD (`properties`, `ristoranti`, `attivita`, `contatti`) e complesse (`booking`, `newsletter`, `eventi`)
- [x] Upload → `/api/upload/*` su Supabase Storage (`lib/upload-helper.js`, allowlist immagini)
- [x] Scheduler → **Vercel Cron** (`app/api/cron/*`, definiti in `client-next/vercel.json`, protetti da `CRON_SECRET`)
- [x] Backup → cron notturno `/api/cron/backup`
- [x] Railway dismesso, env var tutte su Vercel

**Lezioni rimaste valide:**
- Vercel serverless = stateless, niente `setInterval` → gli scheduler sono Cron
- Timeout max 60s (Pro) — stretto per le generazioni AI lunghe (`maxDuration` alzato dove serve)

---

### FASE 3 — Sicurezza 🔴

#### Rate limiting (mancante sulle route pubbliche)
- [ ] `/api/guest/contact` — max 5 req/IP/ora
- [x] `/api/guest/book` — **route rimossa il 04/10/2026**: raccoglieva dati senza consenso e nessuna pagina la chiamava più (le app usano `/api/guest/prenota`)
- [ ] `/api/contatti/subscribe` — max 3 req/IP/ora
- [ ] `/api/auth/forgot-password` — max 3 req/IP/ora (già ha qualcosa?)
- [ ] `/api/ai/*` — già limitato per azienda, aggiungere anche IP rate limit

#### Headers di sicurezza (Next.js `next.config.js`)
- [ ] `Content-Security-Policy` — whitelist domini (Supabase, Resend, Stripe, Google)
- [ ] `X-Frame-Options: DENY`
- [ ] `Referrer-Policy: strict-origin-when-cross-origin`
- [ ] `Permissions-Policy` — disabilita camera/mic/geolocation non usati

#### Input validation
- [ ] Audit campi liberi nelle route pubbliche (XSS, injection)
- [ ] Validazione zod già presente in alcune route — estendere a tutte

#### Audit accessi
- [ ] Rotazione periodica `SUPABASE_SERVICE_ROLE_KEY` (reminder ogni 90gg)
- [ ] Alert automatico su N login falliti per stesso account
- [ ] Verifica RLS attiva su tutte le tabelle pubbliche

---

### FASE 4 — Backup 🟡

#### Backup Supabase Pro (già incluso)
Supabase Pro fa backup giornalieri automatici con PITR (Point-in-Time Recovery) 7 giorni.
È un backup dell'**intero database** — restore = ripristina tutto, non una singola azienda.

#### Backup Vercel Pro
Non gestisce dati — il codice è già su git. Nessun backup necessario.

#### Backup per singola azienda (da implementare) 🟡
Utile per: azienda che vuole i propri dati (GDPR portabilità), ripristino dopo errore utente, offboarding.

**Piano:**
- [ ] Endpoint `POST /api/admin/backup/azienda/:id` (solo super_admin)
- [ ] Esporta tutte le tabelle filtrate per `azienda_id`: azienda, properties, ristoranti, attivita, contatti, newsletter, prenotazioni, richieste, eventi, articoli, recensioni, preventivi, ordini, form_builder, piano_editoriale, pagine
- [ ] Formato: ZIP con un JSON per tabella (`contatti.json`, `prenotazioni.json`, ecc.)
- [ ] Opzione: upload automatico su R2 (già configurato per backup notturno) con path `backups/aziende/{azienda_id}/{timestamp}.zip`
- [ ] UI super_admin: pulsante "Esporta dati" nella pagina dettaglio azienda
- [ ] Retention: mantieni ultimi 30 backup per azienda, elimina i più vecchi

**Backup notturno R2 già attivo** (`server/lib/backup.js`) — esporta tutto il DB in JSON → R2. Estendibile.

---

### FASE 5 — CI/CD e Automazioni di routine 🟡

#### GitHub Actions (sostituisce smoke test manuali)
- [ ] Workflow `ci.yml`: su ogni push → build Next.js → deploy preview Vercel → smoke test
- [ ] Badge stato CI nel README
- [ ] Alert email/Telegram se smoke test fallisce su main

#### Monitoring uptime
- [ ] Betteruptime o UptimeRobot (free) — check ogni 5 min su `oltrenova.com`, alert immediato
- [ ] Check anche su `api.oltrenova.com/api/health`

#### ~~Sentry~~ → sostituito da monitoring IN CASA ✅
Sentry è stato **rimosso** il 23/07/2026: su Next 14.2 non si inizializzava mai (restava
inerte) e portava 3 vulnerabilità. Al suo posto, zero vendor nuovi:
- [x] `lib/observability.js` → `logError(source, err, { alert })`: logga sempre sui Runtime Logs di Vercel e, con `alert: true`, manda **una** mail via Resend deduplicata (max 1/ora per source)
- [x] `app/error.js` — error boundary globale + invio crash client a `/api/client-error`
- [ ] Agganciare `logError` ai catch critici rimasti (register, eventi/book, form submit)
> Riconsiderare Sentry semmai **dopo** l'upgrade di Next (con `instrumentationHook` stabile funziona nativo).

#### AI agent per verifiche di routine
- [ ] Cron giornaliero: verifica che tutte le landing pubbliche rispondano 200 (struttura/ristorante/attività)
- [ ] Cron settimanale: controlla che nessun utente `super_admin` non autorizzato sia presente
- [ ] Cron mensile: report performance AI-generato (KPI + anomalie) → email Francesco
- [ ] Alert automatico se una prenotazione non ha ricevuto email di conferma entro 5 min

---

### FASE 6 — "Cosa fanno i grandi" 🟢

| Pratica | Tool | Stato |
|---|---|---|
| Error tracking | Sentry | codice pronto, manca DSN |
| Uptime monitoring | Betteruptime/UptimeRobot | da configurare |
| Structured logging | `lib/observability.js` → Runtime Logs Vercel + alert Resend | ✅ in casa |
| CI/CD automatico | GitHub Actions | da configurare |
| Feature flags | growthbook.io (free) | futuro |
| Backup verificati | test restore mensile | da automatizzare |
| Security scanning | Snyk (free tier) | da configurare su GitHub |
| Dependency audit | `npm audit` in CI | da aggiungere |
| Performance | Vercel Analytics (già incluso in Pro) | da attivare |
| Alerting | Telegram bot o email | da configurare |
