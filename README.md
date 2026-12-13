# Spesa

Lista della spesa senza pubblicità e senza account. Solo file statici: niente build, niente server.

- Più liste (es. Spesa, Farmacia, Brico): tocca il nome in alto per cambiarla, crearne una nuova, rinominarla o eliminarla (si può annullare). I suggerimenti sono in comune tra tutte le liste.
- Tocca un prodotto per metterlo nel carrello, toccalo di nuovo per toglierlo.
- I prodotti che aggiungi vengono ricordati: li ritrovi sotto "Compri spesso" (i più frequenti per primi) e come suggerimenti mentre scrivi. La ✕ su un suggerimento lo dimentica.
- "Rimuovi" toglie quelli nel carrello; il cestino svuota la lista. Entrambi si possono annullare.
- Il pulsante "condividi" manda la lista (WhatsApp ecc.).
- Funziona anche senza rete.

I dati restano **sul telefono** (localStorage del browser): niente sincronizzazione tra dispositivi.
Se cancelli i dati del browser/sito, la lista si perde.

## Metterla online (gratis)

Serve HTTPS per installarla come app: tutte queste opzioni lo danno.

- **Netlify Drop**: vai su https://app.netlify.com/drop e trascina questa cartella.
- **GitHub Pages**: crea un repo, carica i file, Settings → Pages → branch `main`, cartella `/`.
- **Cloudflare Pages**: crea un progetto "Direct upload" e carica la cartella.

## Installarla sul telefono

- **Android (Chrome)**: apri il link → menu ⋮ → "Installa app" / "Aggiungi a schermata Home".
- **iPhone (Safari)**: apri il link → Condividi → "Aggiungi alla schermata Home".

## Aggiornamenti

Dopo aver caricato una nuova versione, l'app la usa dalla seconda apertura.
Se aggiungi o rinomini file, aggiungili a `FILE` in `sw.js` e cambia `VERSIONE`.
