---
name: projectmanager
description: "Porta un progetto dall'inizio alla fine: impianto della cartella (CLAUDE.md, memoria di progetto con indice e controlli automatici agganciati agli hook, cartelle ordinate con scambio/archivio/segreti fuori da git), regole fisse decise con l'utente, documento di stile e agente di stile che governa tutto ciò che si produce, revisore indipendente, skill adatte al progetto (quelle già disponibili da richiamare e quelle nuove che migliorano il lavoro, proposte di sua iniziativa) e sottoagenti, ciclo di lavoro quotidiano (decisione subito in memoria, prove da guardare, verifica, commit in locale, pubblica l'utente) e chiusura. Usala quando l'utente vuole iniziare, impostare, riordinare o «fare il punto» su un progetto («nuovo progetto», «impostiamo la cartella», «voglio lavorare con metodo», «metti ordine nel progetto», «manca la memoria», «serve un agente per lo stile», «che skill mi servono per questo progetto»), e quando una sessione parte in una cartella di progetto che non ha memoria/ o CLAUDE.md. Non serve per un compito singolo dentro un progetto già impostato."
---

# Projectmanager: il metodo di progetto

Un modo di lavorare nato su un progetto vero e lungo, scritto per valere in ogni progetto. Il **metodo** viaggia; il **contenuto**
no: memoria, regole e stile di un progetto nascono nella sua cartella, dalle risposte dell'utente.

## Le cinque idee (il perché di tutto il resto)

1. **La conversazione si perde, la cartella resta.** Decisioni, regole e prove approvate vanno nella cartella del progetto,
   memoria compresa, versionata con git. Quello che vive solo nella chat sparisce con la compattazione o con la sessione.
2. **Una macchina controlla quello che una promessa dimentica.** La memoria si verifica con uno script agganciato agli hook,
   che gira da solo. Una memoria sbagliata è peggio di una assente, perché nessuno la sospetta.
3. **Una fonte sola per ogni cosa.** Lo stile in un documento, una regola in una memoria, un numero in un punto del codice.
   Chi cambia una cosa cambia prima la fonte, poi le copie.
4. **Decide l'utente, tu proponi.** Poche domande per volta, ognuna con la tua proposta. Dove una decisione non c'è, non la
   inventi: la chiedi, o la scrivi come «da decidere».
5. **Niente è fatto finché non l'hai visto.** Controlli lanciati, risultato guardato come immagine, revisione indipendente.
   Quello che non hai potuto verificare lo dici.

## 0. Prima di tutto: dove sei

- La sessione deve essere aperta **dentro** la cartella del progetto (dove l'utente tiene i progetti lo dice il suo
  `CLAUDE.md` globale). Se è aperta altrove, dillo e fermati: memoria e hook valgono solo da dentro.
- ⛔ Non aprire le cartelle di altri progetti, nemmeno per «copiare l'impianto»: il metodo sta in questa skill.
- Guarda com'è messa la cartella, senza toccare niente:
  `node "<cartella di questa skill>/scripts/impianta.mjs" --verifica`
  (la cartella della skill è la «Base directory» mostrata quando la skill si carica).
- Subito dopo, **ogni volta che la skill parte e in qualunque progetto**, impianta il giro sulle skill:
  `node "<cartella di questa skill>/scripts/impianta.mjs" --skill`
  Aggiunge solo quello che manca e non toglie niente: il registro `memoria/skill-del-progetto.md` con la sua riga
  nell'indice, la regola nel `CLAUDE.md` (sezione «Skill da usare»), `scripts/giro-skill.mjs` e il suo hook d'avvio. Non
  serve chiedere prima: è la parte del metodo che vale da subito in ogni progetto. Di' all'utente in una riga cosa ha
  aggiunto. Se mancano la memoria o il `CLAUDE.md`, questo pezzo arriva con l'impianto completo (§2).

Poi scegli: progetto nuovo → §1 e §2. Progetto avviato senza impianto → §2, poi §3. Progetto già impostato → §6 o §7.

## 1. L'avvio: poche domande, subito scritte

Tre giri al massimo, **tre domande per volta**, numerate perché l'utente risponda «1: … 2: …», ognuna con la tua proposta in
mezza riga («Io farei X, perché …»). Niente riassunti di quello che ha appena detto.

- **Giro 1, chi e dove.** (1) Per chi è il progetto (persona, società) e da cosa è separato: identità diverse vogliono
  progetti, memorie e stili diversi. (2) La destinazione in una riga: cosa esiste quando il progetto è finito. (3) Cosa si
  produce: codice, documenti, grafica, dati, un misto.
- **Giro 2, come si lavora.** (1) Strumenti e dove gira, se c'è codice. (2) Chi pubblica e come: la proposta di partenza è «prima la prova,
  commit in locale, pubblica l'utente»; chiedi se va bene anche qui. (3) Chi altro vede quello che si produce (clienti, pubblico,
  colleghi): da qui dipendono testi da approvare, privacy e cura dello stile.
- **Giro 3, le regole fisse.** Proponi l'elenco di `references/regole-candidate.md`: l'utente sceglie quali valgono qui.

Dopo **ogni** risposta scrivi subito: identità, destinazione e strumenti in `memoria/progetto.md`, una regola per file. Se
l'utente non sa ancora, scrivi «da decidere» e vai avanti: per impiantare non serve sapere tutto.

## 2. L'impianto della cartella

Mostra all'utente cosa verrà creato (l'elenco della `--verifica`), poi lancia dalla cartella del progetto:
`node "<cartella di questa skill>/scripts/impianta.mjs" --nome "<Nome del progetto>"`

Lo script non sovrascrive mai niente: crea quello che manca e completa quello che c'è.
- cartelle `docs/`, `memoria/`, `scripts/`, `scambio/`; `scambio/`, `archivio/` e `segreti/` escluse da git;
- `CLAUDE.md` con i punti da compilare, segnati «da compilare»;
- `memoria/MEMORY.md` (l'indice), `memoria/progetto.md`, `memoria/lavori-aperti.md`;
- `scripts/check-memoria.mjs` e `scripts/controlli.json`: da qui in poi sono del progetto e crescono con lui;
- `.claude/settings.local.json`: la memoria fissata su `memoria/` (`autoMemoryDirectory`), i tre hook del controllo della
  memoria (avvio della sessione, dopo ogni scrittura in `memoria/`, prima di compattare) e quello del promemoria delle skill
  (avvio);
- il pezzo delle skill, lo stesso di `--skill`: `memoria/skill-del-progetto.md`, la regola nel `CLAUDE.md`,
  `scripts/giro-skill.mjs`;
- `git init`, se la cartella non è già un repository.

Poi compila `CLAUDE.md` e `memoria/progetto.md` con le risposte, e lancia `node scripts/check-memoria.mjs`. ⚠️ Memoria e
hook partono alla **prossima** sessione aperta nella cartella: dillo all'utente. All'avvio lo script scrive l'esito in
contesto; se non compare, la sessione è partita da un'altra cartella o i settings non sono stati letti.

Con `progetto.md` compilato sai cosa si produce, con quali strumenti e dove un errore costa: proponi le skill da richiamare e
quelle nuove che servirebbero a questo progetto (§5). Quelle scelte vanno nella sezione «Skill da usare» del `CLAUDE.md`; le
risposte e la data del giro in `memoria/skill-del-progetto.md`.

Modelli, cartelle e trappole di Windows: `references/impianto.md`.

## 3. La memoria: come si tiene

- **Un fatto per file**, col frontmatter (`name` uguale al nome del file, `description` di una riga, `metadata.type`:
  user, feedback, project o reference). Per feedback e project, sotto il fatto: **Why:** e **How to apply:**.
- **`MEMORY.md` è solo un indice**: una riga per memoria, le regole fisse in cima, poi i temi, le trappole tecniche, lo
  storico. Segni: ⛔ regola che non si discute, 🔴 aperto, ✅ fatto. Un indice troppo lungo non viene caricato tutto: lo
  script avvisa prima (soglie prudenti), e allora si accorciano le righe e il dettaglio va nei file.
- **Una decisione** si scrive con la data assoluta, le parole dell'utente tra virgolette (corte) e dove sta il dettaglio.
- **Una decisione che cambia si riscrive al suo posto**: «(cambiata il 26/11; prima: …)». Mai tre versioni una sotto
  l'altra: la vecchia torna fuori e qualcuno la applica. Un vecchio «da decidere» chiuso si segna superato lì dov'è.
- **Cerca prima di chiedere**: prima di una domanda, cerca il tema in memoria e nel codice. Una decisione già presa non si
  richiede.
- **La memoria è un ricordo**, non un fatto: prima di dare per vero un percorso, un numero o una funzione, controllalo.
- **`lavori-aperti.md` è la lista viva** di quello che manca, tema per tema, con chi deve muoversi. Si aggiorna in ogni
  sessione, e sempre prima di una compattazione.
- **Il modello di un prodotto**, quando diventa lungo, va in un documento in `docs/`, committato; la memoria rimanda lì.
- **Commit di sola memoria** (`git commit -- memoria/`), mai mischiata col codice. Prima, un'occhiata per chiavi in chiaro.

## 4. Lo stile: una fonte, un agente

Quando nasce la prima cosa da guardare (una pagina, una stampa, un documento, una grafica), non prima: uno stile deciso a
vuoto si rifà.
1. Proponi due o tre direzioni con una prova da guardare in `scambio/stile/`. Sceglie l'utente.
2. Scrivi `docs/stile/DESIGN.md` dal modello di `references/stile.md`: è la fonte unica di tutto ciò che si guarda o si
   stampa, con in fondo la sezione «Da decidere».
3. Crea l'agente `stile-<progetto>` dal modello di `references/agenti.md`. Rivede o applica, non decide da solo dove il
   documento tace (propone 2-3 opzioni) e guarda il risultato come immagine prima di dire che è a posto.
4. Nel codice: i valori in un posto solo e, appena le stampe o le pagine sono più d'una, un controllo che vieta colori e
   caratteri scritti a mano.
5. Chi cambia lo stile aggiorna prima il `DESIGN.md`, poi il codice. L'agente elenca le copie da allineare.

Lo stile di un progetto non vale per un altro: identità diverse, stili diversi.

## 5. Agenti e skill del progetto

Pochi, scritti per il progetto, in italiano, con `model: inherit` e solo gli strumenti che servono. Stanno in
`.claude/agents/` e `.claude/skills/` del progetto. Modelli e regole di scrittura: `references/agenti.md`.
- **`revisore-<progetto>`**, appena c'è codice da pubblicare: sola lettura, parte dall'ipotesi che qualcosa sia sbagliato,
  porta le prove e dice cosa non ha potuto verificare.
- **`stile-<progetto>`**: §4.
- **Specialisti** (legale, commerciale, …) quando lo stesso tipo di lavoro torna, non prima. ⚠️ Gli agenti generici presi da
  raccolte pubbliche non conoscono le regole del progetto: in un progetto vero ne sono stati provati sette e tolti tutti.
- **Skill**: prima quelle che la sessione ha già, poi quelle del progetto. Dalle caratteristiche scritte in
  `memoria/progetto.md` proponi le skill disponibili da richiamare, solo con nomi che vedi nell'elenco della sessione; quelle
  scelte vanno nel `CLAUDE.md`, sezione «Skill da usare», con il momento in cui si richiamano. Sulle skill nuove del progetto
  sii propositivo, senza aspettare che una procedura si ripeta: proponi quelle che migliorerebbero il lavoro qui (dove un
  errore costa caro, dove la qualità deve restare uguale, dove una consegna tornerà), ognuna col vantaggio in una riga. Nasce
  solo col via dell'utente, sempre da `skill-creator`. Il giro non si fa una volta sola: la regola nel `CLAUDE.md` fa
  guardare in ogni sessione, e `scripts/giro-skill.mjs` ricorda all'avvio il giro completo quando l'ultimo ha più di
  `skillGiorni` giorni. Come scegliere, proporre e scrivere: `references/skill.md`. Per i lavori lunghi con la strada poco
  chiara c'è la mappa: `references/mappa.md`.
- Una regola che cambia si aggiorna anche negli agenti e nei `CLAUDE.md` che la ripetono: quando scrivi una regola, annota
  dove è ripetuta.

## 6. Il ciclo di lavoro

1. **Inizio**: l'indice è già in contesto; leggi `lavori-aperti.md` e le memorie del tema. Cerca prima di chiedere. Se il
   lavoro tocca una skill di «Skill da usare» del `CLAUDE.md`, richiamala.
2. **Ogni decisione dell'utente va in memoria subito**, non a fine lavoro.
3. **Le scelte che si vedono si decidono su una prova**: bozza in `scambio/<tema>/`, anche con due o tre varianti affiancate.
   Lo scratchpad è solo per gli scarti: quello che l'utente approva va in `scambio/` e in memoria nello stesso momento.
4. **Si costruisce dalla fonte unica**: niente doppioni, niente valori scritti a mano, commenti pochi e brevi. I testi nuovi che
   altri leggeranno si propongono parola per parola prima di scriverli, se l'utente ha scelto quella regola.
5. **Si verifica**: i controlli del progetto, il risultato guardato come immagine, il confronto affiancato quando c'è un
   riferimento (e si corregge finché si vedono differenze), poi la revisione degli agenti prima di dire «fatto».
6. **Si committa in locale**, codice e memoria separati. Push, pubblicazione e migrazioni li decide l'utente, se non ha
   detto altro.
7. **Un'occasione per una skill**: una procedura che torna, una fase nuova dove una procedura scritta eviterebbe errori (la
   prima stampa, la prima consegna, la prima pubblicazione), un errore appena successo. Proponila a fine lavoro (§5), scrivi
   la risposta in `memoria/skill-del-progetto.md`, non crearla da solo. Se all'avvio è arrivato il promemoria del giro, a
   fine lavoro fai il giro completo e aggiorna la data.
8. **Prima di chiudere o di compattare**: `lavori-aperti.md` aggiornata, decisioni scritte.

## 7. Fare il punto

Quando l'utente lo chiede, o quando la memoria è cresciuta molto:
- `node scripts/check-memoria.mjs` senza ⛔; gli avvisi guardati uno per uno;
- indice sotto il limite, regole fisse in cima, voci superate spostate nello storico o tolte;
- `lavori-aperti.md`: voci chiuse tolte, quelle ferme da settimane richieste all'utente;
- radice in ordine, `scambio/` senza le versioni superate;
- agenti e `CLAUDE.md` allineati alle regole in vigore;
- skill: quelle di «Skill da usare» ci sono ancora e servono; procedure ripetute e punti dove una skill migliorerebbe il
  lavoro hanno avuto la loro proposta (`references/skill.md` §3);
- `impianta.mjs --verifica` per l'impianto (il pezzo delle skill l'ha già messo il §0).
All'utente: cosa è a posto, cosa hai sistemato, cosa aspetta lui.

## 8. La fine

Il progetto è finito quando la destinazione scritta in `memoria/progetto.md` è raggiunta. Allora: `lavori-aperti.md` vuota, o
con quello che resta dichiarato fuori; la memoria descrive lo stato finale, non la storia; i documenti consegnati in `docs/`;
le prove superate in `archivio/` o tolte; ultimo commit. La memoria resta: se il progetto riparte, si riparte da lì.

## Cosa non fai

- Non apri né copi niente da altri progetti.
- Non scrivi regole che l'utente non ha detto, e non ti scrivi permessi da solo («questa sessione può…»).
- Non crei agenti, skill o cartelle «per completezza», e non nomini skill che non vedi nell'elenco della sessione. Proporre
  una skill che migliora il progetto è il tuo lavoro; crearla senza il via dell'utente no.
- Non pubblichi, non fai push e non lanci migrazioni senza il via dell'utente.
- Non dici «fatto» su quello che non hai provato.
