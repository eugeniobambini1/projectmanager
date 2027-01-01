# Skill adatte al progetto

Una skill è una procedura scritta che Claude richiama quando serve: come si fa un PDF, come si rivede un diff, come si
pianifica un lavoro lungo. Un progetto ne guadagna in due modi: richiamando quelle che esistono già, e scrivendo le sue
quando una procedura sua si ripete. Tutte e due le cose si **propongono**: decide l'utente.

Perché pensarci: una skill disponibile che nessuno richiama è lavoro rifatto peggio, a ogni sessione. Una skill creata a
vuoto è il contrario: una procedura che nessuno segue, che invecchia e che confonde. Quindi prima quelle che ci sono, poi
quelle nuove, e le nuove solo da una procedura vista davvero.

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

**Quando proporla.** Quando una procedura del progetto si è ripetuta (la seconda o la terza volta che si fanno gli stessi
passi), ha passi fissi e un modo di sbagliare che costa: il controllo prima di mandare un pezzo in produzione, l'aggiornamento
di una distinta, la preparazione di un pacchetto da consegnare. Oppure quando l'utente la chiede.

**Quando no.**
- È successa una volta sola: si aspetta che torni.
- È una regola, non una procedura: va in memoria o nel `CLAUDE.md`.
- Lo fa già una skill che esiste: si richiama quella, e la parte del progetto diventa una riga in «Skill da usare».
- Serve uno sguardo indipendente, o un lavoro con un contesto tutto suo: è un agente (`references/agenti.md`), non una skill.

In breve: la memoria tiene un fatto o una regola, la skill una procedura che la sessione segue, l'agente un lavoro che si
delega.

**Come proporla.** Nome, cosa fa in una riga, quando parte, perché adesso (quante volte si è ripetuta, con le date): «Io la
farei, perché…». Se l'utente dice di no, scrivilo in memoria con la data, così non torna fuori a ogni «fare il punto».

**Come si crea, col via dell'utente.**
- Con `skill-creator`, se la sessione ce l'ha: scrive la descrizione che la fa partire al momento giusto e la prova su casi
  veri.
- In `.claude/skills/<nome>/` del progetto, versionata con git, in italiano.
- Legge le fonti del progetto (memoria, `DESIGN.md`, `docs/`) invece di ricopiarle: una regola copiata nella skill invecchia per
  conto suo.
- Poi una riga in «Skill da usare» del `CLAUDE.md` e una in memoria, con la data.

Una skill che servirebbe anche ad altri progetti non si copia da una cartella all'altra: può diventare una skill dell'utente,
generica, senza niente del progetto dentro. Lo decide l'utente.

## 3. Al «fare il punto»

- Le skill nominate nel `CLAUDE.md` ci sono ancora nell'elenco, con lo stesso nome?
- Quelle del progetto si usano? Una che non si richiama da mesi si propone di toglierla.
- Procedure che si sono ripetute senza una skill: proposta.
- Skill nuove nell'elenco che servirebbero al progetto: proposta.
