// Catalogo dei prodotti generici del supermercato, per reparto.
// Ordine delle categorie = ordine con cui appaiono nella lista (giro tipico del negozio).
// Formato prodotti: "Nome emoji" separati da "|"; l'emoji è facoltativa
// (senza, si usa quella della categoria).
'use strict';

const CATEGORIE = [
  ['frutta', 'Frutta', '🍎'],
  ['verdura', 'Verdura', '🥦'],
  ['pane', 'Pane e forno', '🥖'],
  ['carne', 'Carne', '🥩'],
  ['salumi', 'Salumi', '🥓'],
  ['pesce', 'Pesce', '🐟'],
  ['latticini', 'Latte, formaggi e uova', '🧀'],
  ['pasta', 'Pasta, riso e farine', '🍝'],
  ['dispensa', 'Dispensa e condimenti', '🥫'],
  ['colazione', 'Colazione', '☕'],
  ['dolci', 'Dolci e snack', '🍫'],
  ['surgelati', 'Surgelati', '🧊'],
  ['bevande', 'Bevande', '🥤'],
  ['alcolici', 'Vino, birra e alcolici', '🍷'],
  ['bambini', 'Infanzia', '🍼'],
  ['igiene', 'Igiene e cura', '🧴'],
  ['casa', 'Casa e pulizia', '🧽'],
  ['animali', 'Animali', '🐾'],
  ['altro', 'Altro', '🛒'],
];

const CATALOGO = {
  frutta: 'Mele 🍎|Mele verdi 🍏|Banane 🍌|Pere 🍐|Arance 🍊|Mandarini 🍊|Clementine 🍊|Limoni 🍋|Lime 🍋|'
    + 'Pompelmo|Kiwi 🥝|Uva 🍇|Fragole 🍓|Mirtilli 🫐|Lamponi|More|Ciliegie 🍒|Pesche 🍑|Albicocche|'
    + 'Prugne|Nettarine 🍑|Ananas 🍍|Mango 🥭|Melone 🍈|Anguria 🍉|Cocco 🥥|Fichi|Cachi|Melograno|'
    + 'Avocado 🥑|Frutti di bosco 🫐|Datteri|Castagne 🌰|Frutta secca 🥜|Noci 🌰|Mandorle|Nocciole 🌰|'
    + 'Pistacchi|Arachidi 🥜|Uvetta|Prugne secche|Macedonia',
  verdura: 'Pomodori 🍅|Pomodorini 🍅|Insalata 🥬|Lattuga 🥬|Rucola 🥬|Valeriana 🥬|Spinaci 🥬|Bietole 🥬|'
    + 'Cavolo|Cavolfiore|Broccoli 🥦|Cavolini di Bruxelles|Verza 🥬|Cavolo nero 🥬|Carote 🥕|Patate 🥔|'
    + 'Patate dolci 🍠|Cipolle 🧅|Cipolle rosse 🧅|Cipollotti|Aglio 🧄|Porri|Scalogno 🧅|Zucchine 🥒|'
    + 'Melanzane 🍆|Peperoni 🫑|Peperoncino 🌶️|Cetrioli 🥒|Sedano|Finocchi|Carciofi|Asparagi|Funghi 🍄|'
    + 'Champignon 🍄|Zucca 🎃|Pannocchie 🌽|Fagiolini|Ravanelli|Barbabietole|Radicchio 🥬|Indivia 🥬|'
    + 'Cicoria 🥬|Basilico 🌿|Prezzemolo 🌿|Rosmarino 🌿|Salvia 🌿|Menta 🌿|Erbe aromatiche 🌿|Zenzero|'
    + 'Germogli|Insalata in busta 🥗|Verdure per minestrone|Verdure grigliate',
  pane: 'Pane 🍞|Pane integrale 🍞|Pane in cassetta 🍞|Baguette 🥖|Panini 🥖|Piadine 🫓|Focaccia|Pizza 🍕|'
    + 'Base per pizza 🍕|Pasta sfoglia|Pasta brisée|Grissini 🥖|Crackers|Fette biscottate|Pangrattato|'
    + 'Taralli|Cornetti 🥐|Brioche 🥐|Torta 🍰|Crostata 🥧|Tortillas 🌮',
  carne: 'Petto di pollo 🍗|Cosce di pollo 🍗|Ali di pollo 🍗|Pollo intero 🐔|Fesa di tacchino|'
    + 'Macinato 🥩|Macinato misto 🥩|Bistecche 🥩|Fettine di manzo 🥩|Spezzatino 🥩|Arrosto 🥩|'
    + 'Hamburger 🍔|Salsiccia 🌭|Würstel 🌭|Braciole di maiale 🥩|Costine 🍖|Filetto 🥩|Lonza|Vitello|'
    + 'Agnello 🍖|Coniglio|Polpette|Cotolette|Spiedini 🍢',
  salumi: 'Prosciutto crudo|Prosciutto cotto|Salame|Mortadella|Bresaola|Speck|Pancetta 🥓|Guanciale 🥓|'
    + 'Bacon 🥓|Coppa|Affettato di tacchino|Lardo|Nduja',
  pesce: 'Salmone 🐟|Salmone affumicato 🐟|Tonno fresco 🐟|Merluzzo 🐟|Orata 🐟|Branzino 🐟|'
    + 'Pesce spada 🐟|Baccalà 🐟|Sogliola 🐟|Platessa 🐟|Gamberi 🦐|Gamberetti 🦐|Calamari 🦑|Seppie 🦑|'
    + 'Polpo 🐙|Cozze|Vongole|Alici 🐟|Sardine 🐟|Surimi',
  latticini: 'Latte 🥛|Latte intero 🥛|Latte parzialmente scremato 🥛|Latte senza lattosio 🥛|'
    + 'Latte di soia 🥛|Latte di avena 🥛|Latte di mandorla 🥛|Panna|Panna da cucina|Burro 🧈|Yogurt|'
    + 'Yogurt greco|Uova 🥚|Mozzarella|Mozzarella di bufala|Burrata|Parmigiano 🧀|Grana Padano 🧀|'
    + 'Pecorino 🧀|Ricotta|Mascarpone|Stracchino|Scamorza 🧀|Provola 🧀|Gorgonzola 🧀|Fontina 🧀|'
    + 'Emmental 🧀|Asiago 🧀|Feta 🧀|Formaggio spalmabile|Sottilette 🧀|Formaggio grattugiato 🧀|'
    + 'Kefir|Budino 🍮|Tofu',
  pasta: 'Pasta 🍝|Spaghetti 🍝|Penne 🍝|Fusilli 🍝|Rigatoni 🍝|Farfalle 🍝|Linguine 🍝|Tagliatelle 🍝|'
    + 'Lasagne|Pasta integrale 🍝|Pasta fresca 🍝|Gnocchi|Tortellini 🥟|Ravioli 🥟|Noodles 🍜|Riso 🍚|'
    + 'Riso basmati 🍚|Riso per risotti 🍚|Farro|Orzo|Quinoa|Cous cous|Polenta|Farina|Farina 00|'
    + 'Farina integrale|Lievito di birra|Lenticchie|Ceci|Fagioli',
  dispensa: "Olio extravergine d'oliva 🫒|Olio di semi|Aceto|Aceto balsamico|Sale 🧂|Pepe|Zucchero|"
    + 'Zucchero di canna|Passata di pomodoro 🥫|Polpa di pomodoro 🥫|Pelati 🥫|Concentrato di pomodoro 🥫|'
    + 'Sugo pronto 🥫|Pesto 🌿|Tonno in scatola 🥫|Sgombro in scatola 🥫|Fagioli in scatola 🥫|'
    + 'Ceci in scatola 🥫|Lenticchie in scatola 🥫|Mais in scatola 🌽|Piselli in scatola 🥫|Olive 🫒|'
    + "Capperi|Sottaceti|Funghi sott'olio|Carciofini|Maionese|Ketchup|Senape|Salsa di soia|Dado|Brodo|"
    + 'Spezie|Origano 🌿|Curry|Paprika|Cannella|Noce moscata|Zafferano|Bicarbonato|Amido di mais|'
    + 'Minestre pronte 🥣|Zuppe pronte 🥣',
  colazione: 'Caffè ☕|Caffè macinato ☕|Caffè in capsule ☕|Caffè in grani ☕|Caffè solubile ☕|'
    + 'Orzo solubile|Tè 🍵|Tisane 🍵|Camomilla 🍵|Cereali 🥣|Corn flakes 🥣|Muesli 🥣|'
    + "Fiocchi d'avena 🥣|Biscotti 🍪|Merendine|Marmellata|Confettura|Miele 🍯|Crema spalmabile|"
    + 'Crema alle nocciole|Cacao|Gallette di riso|Gallette di mais',
  dolci: 'Cioccolato 🍫|Cioccolato fondente 🍫|Cioccolato al latte 🍫|Caramelle 🍬|Gomme da masticare|'
    + 'Patatine 🍟|Popcorn 🍿|Salatini|Wafer|Barrette|Savoiardi|Pan di Spagna|Panna spray|'
    + 'Lievito per dolci|Zucchero a velo|Gocce di cioccolato 🍫|Panettone|Pandoro|Colomba|Torrone|'
    + 'Frutta candita',
  surgelati: 'Gelato 🍨|Ghiaccioli 🍧|Pizza surgelata 🍕|Bastoncini di pesce 🐟|Verdure surgelate|'
    + 'Spinaci surgelati|Piselli surgelati|Minestrone surgelato|Patatine surgelate 🍟|'
    + 'Cotolette surgelate|Frutti di mare surgelati 🦐|Gamberi surgelati 🦐|Lasagne surgelate|'
    + 'Croissant surgelati 🥐|Ghiaccio 🧊',
  bevande: 'Acqua 💧|Acqua naturale 💧|Acqua frizzante 💧|Succo di frutta 🧃|Spremuta 🍊|Cola 🥤|'
    + 'Aranciata 🥤|Limonata 🍋|Tè freddo 🧋|Gassosa 🥤|Acqua tonica|Bevande energetiche|Sciroppo|'
    + 'Bevande vegetali',
  alcolici: 'Vino rosso 🍷|Vino bianco 🥂|Vino rosé 🍷|Prosecco 🍾|Spumante 🍾|Birra 🍺|'
    + 'Birra analcolica 🍺|Aperitivo 🍹|Amaro 🥃|Limoncello|Grappa 🥃|Gin 🍸|Vodka|Rum 🥃|Whisky 🥃',
  bambini: 'Pannolini|Salviette umidificate|Omogeneizzati|Latte in polvere 🍼|Pappe|'
    + 'Biscotti per bambini 🍪|Crema per il cambio|Bagnetto per bambini',
  igiene: 'Carta igienica 🧻|Dentifricio 🪥|Spazzolino 🪥|Filo interdentale|Collutorio|Shampoo|Balsamo|'
    + 'Bagnoschiuma|Sapone 🧼|Sapone liquido 🧼|Deodorante|Rasoi 🪒|Schiuma da barba|Crema idratante|'
    + 'Crema solare 🧴|Assorbenti|Salvaslip|Fazzoletti|Cotton fioc|Dischetti struccanti|Cerotti 🩹|'
    + 'Gel per capelli|Lacca|Tinta per capelli',
  casa: 'Detersivo per piatti|Pastiglie lavastoviglie|Brillantante|Sale per lavastoviglie|'
    + 'Detersivo lavatrice|Ammorbidente|Candeggina|Sgrassatore|Anticalcare|Detergente pavimenti|'
    + 'Detergente vetri|Spugne 🧽|Panno in microfibra|Carta da cucina 🧻|Sacchi della spazzatura 🗑️|'
    + 'Sacchetti per alimenti|Pellicola trasparente|Carta forno|Carta stagnola|Tovaglioli|'
    + 'Piatti usa e getta|Bicchieri usa e getta|Guanti 🧤|Insetticida|Deodorante per ambienti|Pile 🔋|'
    + 'Lampadine 💡|Fiammiferi|Accendino|Candele 🕯️|Stuzzicadenti',
  animali: 'Cibo per cani 🐶|Cibo per gatti 🐱|Crocchette 🐾|Scatolette per gatti 🐱|Snack per cani 🐶|'
    + 'Lettiera 🐱',
};
