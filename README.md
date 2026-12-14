# Spesa

Lista della spesa senza pubblicità e senza account. Solo file statici: niente build, niente server.

- **Home "Le mie liste"**: una card per lista con quanto manca e un'anteprima. Tocca per aprirla; ⋮ per rinominare, condividere, svuotare o eliminare.
- **Dettaglio lista**: i prodotti sono raggruppati per reparto, nell'ordine del giro al supermercato. Se scrivi un prodotto che non è nel catalogo, il reparto proposto è quello del primo risultato della ricerca. Tocca il **cerchio** per metterlo nel carrello: resta nel suo reparto, in fondo, con la spunta e il nome barrato ("Togli i presi" li toglie tutti); tocca il resto della riga per quantità, nota e reparto; **trascinalo verso sinistra** per toglierlo (si può annullare). In cima ci sono i **chip dei reparti**: restano in alto mentre scorri, toccandone uno vai a quel reparto e si illumina quello che stai guardando.
- **Ricerca**: la barra in basso cerca in un catalogo di ~2200 prodotti in 21 reparti: generici più le marche principali dove contano (merendine, snack, bevande, detersivi, cura della persona…) (in [catalogo.js](catalogo.js)) e in quelli che hai già usato. Se il prodotto non c'è, lo aggiungi con il nome che hai scritto e l'app prova a indovinare il reparto. A ricerca vuota trovi i reparti da sfogliare. I prodotti che compri più spesso compaiono per primi nei risultati.
- **Quantità e misura mentre aggiungi**: scrivi "2 latte", "latte x2", "mozzarella 500 g" o "acqua 6x 1,5 l" e tocca il prodotto. Toccare un risultato lo aggiunge e lo lascia lì con − quantità + (toccalo di nuovo per la nota). "Aggiungi" aggiunge esattamente il testo scritto; la ✕ svuota il campo; "Fine" (a campo vuoto) chiude la ricerca.
- Il reparto che scegli per un prodotto viene ricordato per le volte successive.
- **Importa da testo** (menu ⋮ della lista): incolla una lista o scegli un file .txt, un prodotto per riga, con o senza puntini ("- latte", "2 pane"). Arrivano tutti da prendere; quelli già in lista non si doppiano (se erano spuntati tornano da prendere). Le righe che iniziano con # sono titoli e si saltano. Si può annullare.
- **Conferme** prima di eliminare una lista, svuotarla o togliere i prodotti nel carrello; dopo, si può comunque annullare. Il singolo prodotto si toglie con "Annulla".
- Il pulsante "condividi" manda la lista (WhatsApp ecc.).
- Tema **chiaro, scuro o automatico** (segue il telefono): pulsante in alto nella home.
- Funziona anche senza rete. Il tasto indietro del telefono funziona.

I dati restano **sul telefono** (localStorage del browser): niente sincronizzazione tra dispositivi.
Se cancelli i dati del browser/sito, le liste si perdono: per questo c'è il **backup** (⋮ in alto nella home):

- **Scarica backup**: salva un file `spesa-backup-AAAA-MM-GG.json` con tutte le liste e i reparti scelti.
- **Invia backup…**: lo manda su Drive, WhatsApp, email… (se il telefono lo permette).
- **Importa backup**: carica un file di backup; prima mostra cosa contiene e chiede conferma, poi si può annullare. Sostituisce le liste attuali.

Serve anche per passare le liste su un altro telefono.

## Metterla online (gratis)

Serve HTTPS per installarla come app: tutte queste opzioni lo danno.

- **Netlify Drop**: vai su https://app.netlify.com/drop e trascina questa cartella.
- **GitHub Pages**: crea un repo, carica i file, Settings → Pages → branch `main`, cartella `/`.
- **Cloudflare Pages**: crea un progetto "Direct upload" e carica la cartella.

Il catalogo si modifica in `catalogo.js` (`CATALOGO` per i generici, `MARCHE` per i prodotti di marca): un elenco di prodotti per reparto, ognuno con un'emoji facoltativa in fondo (es. `'Mele 🍎'`). Non cambiare gli id dei reparti: le liste salvate li usano.

## Installarla sul telefono

- **Android (Chrome)**: apri il link → menu ⋮ → "Installa app" / "Aggiungi a schermata Home".
- **iPhone (Safari)**: apri il link → Condividi → "Aggiungi alla schermata Home".

## Aggiornamenti

A ogni pubblicazione cambia `VERSIONE` in `sw.js`: l'app aperta scarica la nuova versione e si ricarica da sola.
Se aggiungi o rinomini file, aggiungili anche a `FILE` in `sw.js`.
