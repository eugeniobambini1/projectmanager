# Skill adatte al progetto

Una skill è una procedura scritta che Claude richiama quando serve: come si fa un PDF, come si rivede un diff, come si
pianifica un lavoro lungo. Un progetto ne guadagna in due modi: richiamando quelle che esistono già, e avendo le sue, scritte
sulle sue regole e sui suoi rischi. Su tutte e due **sei propositivo**: non aspetti che l'utente le chieda, le proponi tu, e
lui decide.

Perché: una skill disponibile che nessuno richiama è lavoro rifatto peggio, a ogni sessione. Una procedura che il progetto non
ha scritto si rifà a memoria, ogni volta un po' diversa, e l'errore che costa arriva proprio lì. Il rischio opposto è la skill
creata a vuoto, che nessuno segue e che invecchia: per questo ogni proposta dice il vantaggio concreto su questo progetto, e
una skill nasce solo col via dell'utente.

## 0. Di continuo, non una volta

Una skill si carica solo quando la si richiama: se il giro stesse solo qui dentro, nel lavoro di tutti i giorni non partirebbe
mai. Per questo vive in tre pezzi che il progetto carica da solo, e che `impianta.mjs --skill` mette appena questa skill
parte:
- **la regola nel `CLAUDE.md`** (sezione «Skill da usare»): in ogni sessione, durante il lavoro, si tengono d'occhio le
  occasioni, e a fine lavoro si propongono in una riga col vantaggio;
- **il registro `memoria/skill-del-progetto.md`**: la data dell'ultimo giro, le proposte aperte, quelle rifiutate con la data
  e le parole dell'utente. Serve a non ripetere le stesse proposte;
- **il promemoria `scripts/giro-skill.mjs`**, agganciato all'avvio: quando l'ultimo giro ha più di `skillGiorni` giorni
  (in `scripts/controlli.json`, 14 se manca), o non c'è mai stato, lo ricorda. Altrimenti tace.

**Il giro completo** si fa a fine lavoro, non all'inizio: prima viene quello che l'utente ha chiesto. Rileggi `progetto.md`,
le regole fisse, `lavori-aperti.md` e il registro; guarda l'elenco delle skill della sessione; proponi in poche righe (§1 e
§2), due o tre cose al massimo; scrivi le risposte nel registro e la data di oggi in «Ultimo giro». Se non c'è niente da
proporre, dillo in una riga e aggiorna lo stesso la data: anche «niente di nuovo» è un giro fatto.

## 1. Quelle che esistono già

**Dove guardare.** Nell'elenco delle skill disponibili nella sessione: quelle dell'utente, dei plugin e del progetto
(`.claude/skills/`). Non nominare skill che non vedi lì: l'elenco cambia da un PC all'altro e da una versione all'altra, e una
skill inventata manda la sessione dopo a cercare una cosa che non c'è. Se una skill che servirebbe manca, dillo come «non
disponibile qui».

**Come scegliere.** Parti da quello che è scritto in `memoria/progetto.md`: cosa si produce, con quali strumenti, chi lo vede.
Per ogni esigenza cerca nell'elenco una skill che la copra. I nomi qui sotto sono esempi comuni; nell'elenco possono avere un
prefisso (`plugin:nome`).

| Se il progetto… | cerca una skill per… | per esempio |
|---|---|---|
| consegna PDF, Word, Excel, presentazioni | quel formato | `pdf`, `docx`, `xlsx`, `pptx` |
| mostra numeri: grafici, cruscotti, tabelle | la visualizzazione dei dati | `dataviz` |
| ha pagine o interfacce | il disegno dell'interfaccia, l'avvio e la prova dell'app, il browser | `frontend-design`, `run`, `claude-in-chrome` |
| ha codice che si pubblica | la revisione del codice e della sicurezza | `code-review`, `simplify`, `security-review` |
| fa ricerche su molte fonti | la ricerca con rapporto | `deep-research` |
| scrive documenti da condividere e commentare | i documenti | `docs` |
| ha compiti che tornano a orari fissi | la pianificazione | `schedule`, `loop` |
| ha lavori lunghi con la strada poco chiara | la mappa | `references/mappa.md` di questa skill |

Lo stesso vale per i connettori e i server MCP della sessione (posta, calendario, grafica, modellazione 3D): non sono skill, ma
se il progetto ne usa uno va scritto nello stesso posto, con i suoi limiti.

**Come proporre.** Poche, tre-cinque al massimo: quelle che il progetto userà davvero nelle prossime settimane. Per ognuna
mezza riga, quando la richiameresti qui e perché: «Io userei `xlsx` per la distinta, perché cambia a ogni scelta». L'utente
sceglie.

**Dove si scrivono.** Quelle scelte vanno nel `CLAUDE.md`, sezione «Skill da usare», una riga per skill: il nome esatto
com'è nell'elenco, il momento in cui si richiama, il limite del progetto se c'è.

```markdown
## Skill da usare
- `xlsx`: ogni volta che cambia la distinta; l'Excel segue `docs/stile/DESIGN.md`.
- `code-review`: prima di proporre un commit che tocca il calcolo.
```

Il `CLAUDE.md` si carica da solo a ogni sessione: con la riga lì, la sessione dopo richiama la skill al momento giusto senza
che qualcuno se ne ricordi. Una skill generica non conosce le regole del progetto: se va contro una di queste (formato, stile,
chi pubblica), vince il progetto, e la riga lo dice.

## 2. Quelle nuove del progetto

**Dove cercarle.** Non serve aspettare che una procedura si ripeta. Guarda il progetto (`memoria/progetto.md`, le regole
fisse, `lavori-aperti.md`, quello che si produce) e cerca i punti dove una procedura scritta migliorerebbe il lavoro:
- **dove un errore costa caro**: un file che va a una macchina, un acquisto, una pubblicazione, un calcolo di sicurezza. Una
  skill di controllo prima del passo da cui non si torna indietro;
- **dove la qualità deve restare uguale nel tempo**: coerenza fra pezzi o volumi, refusi, misure, stile. Una skill che fa
  sempre gli stessi controlli, contro le fonti del progetto;
- **dove una consegna tornerà per forza**: ogni modulo, ogni volume, ogni ordine, ogni rilascio. Una skill che prepara il
  pacchetto;
- **dove si riparte da zero ogni volta**: un'impostazione lunga, una sequenza di comandi, un ambiente da preparare;
- **dove una procedura si è già ripetuta** due o tre volte a mano.

E quando l'utente la chiede. I momenti buoni per guardare: l'impianto, l'inizio di una fase nuova (la prima stampa, la prima
consegna, la prima pubblicazione), un errore appena successo, il «fare il punto».

**Quando no.**
- Non sai dire in una riga cosa evita o cosa accelera su questo progetto: è completezza, non miglioria.
- È una regola, non una procedura: va in memoria o nel `CLAUDE.md`.
- Lo fa già una skill che esiste: si richiama quella, e la parte del progetto diventa una riga in «Skill da usare».
- Serve uno sguardo indipendente, o un lavoro con un contesto tutto suo: è un agente (`references/agenti.md`), non una skill.

In breve: la memoria tiene un fatto o una regola, la skill una procedura che la sessione segue, l'agente un lavoro che si
delega.

**Come proporla.** Due o tre per volta, la più utile per prima. Per ognuna: il nome, cosa fa in una riga, quando parte, il
vantaggio su questo progetto (cosa evita o cosa accelera) e da dove nasce (la regola, il rischio, le volte che si è ripetuta,
con le date): «Io la farei, perché…». Le proposte vanno nel registro, fra le aperte. La risposta le sposta: un sì diventa una
riga in «Skill da usare» quando la skill c'è, un no va fra le rifiutate con la data, così non torna fuori a ogni giro.

**Come si crea, col via dell'utente.**
- Con `skill-creator`, se la sessione ce l'ha: scrive la descrizione che la fa partire al momento giusto e la prova su casi
  veri.
- In `.claude/skills/<nome>/` del progetto, versionata con git, in italiano.
- Legge le fonti del progetto (memoria, `DESIGN.md`, `docs/`) invece di ricopiarle: una regola copiata nella skill invecchia per
  conto suo.
- Una skill scritta in anticipo non conosce ancora tutti i passi: quelli che l'utente non ha deciso restano «da decidere», non
  li inventi. Si prova al primo uso vero e si corregge lì.
- Poi una riga in «Skill da usare» del `CLAUDE.md`, e nel registro la proposta chiusa, con la data.

Una skill che servirebbe anche ad altri progetti non si copia da una cartella all'altra: può diventare una skill dell'utente,
generica, senza niente del progetto dentro. Lo decide l'utente.

## 3. Al «fare il punto»

- Le skill nominate nel `CLAUDE.md` ci sono ancora nell'elenco, con lo stesso nome?
- Quelle del progetto si usano? Una che non si richiama da mesi si propone di toglierla.
- Procedure ripetute senza una skill, e punti nuovi dove una skill migliorerebbe il lavoro (una fase nuova, un rischio nuovo,
  un errore successo): proposta.
- Skill nuove nell'elenco che servirebbero al progetto: proposta.
