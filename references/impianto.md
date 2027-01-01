# L'impianto della cartella

Cosa crea `scripts/impianta.mjs`, perché, e come si completa a mano. Lo script non sovrascrive mai: su un progetto avviato
aggiunge solo quello che manca e dice cosa ha trovato.

## Le cartelle

| cartella | cosa c'è | in git |
|---|---|---|
| il codice (`src/`, `apps/`, `packages/` …) | lo decide lo strumento del progetto | sì |
| `docs/` | documenti del progetto; lo stile in `docs/stile/DESIGN.md`, quando c'è | sì |
| `memoria/` | la memoria di lavoro: decisioni, regole, trappole. Versionata apposta: backup e storia insieme al codice | sì |
| `scripts/` | controlli automatici e utilità | sì |
| `scambio/` | file scambiati con l'utente, prove da guardare, render; **una sottocartella per tema** | no |
| `archivio/` | materiale vecchio non più attivo | no |
| `segreti/` | chiavi, credenziali, `.env` veri: mai committati né citati in chiaro altrove | no |
| `.claude/` | `agents/`, `skills/` del progetto; `settings.local.json` (della macchina, fuori da git) | in parte |

In radice resta solo quello che gli strumenti cercano lì (`package.json`, `.gitignore`, `CLAUDE.md`, `README.md` …).
Un file messo nel posto sbagliato si sposta subito nella cartella giusta e lo si dice all'utente in una riga. L'elenco di
quello che può stare in radice è in `scripts/controlli.json` (`radice`): il controllo segnala il resto.

## CLAUDE.md

Si carica da solo a ogni sessione: deve dire in poche righe cos'è il progetto, le regole che servono prima ancora di leggere
la memoria, le cartelle, i controlli, come si pubblica e le skill da usare (`skill.md`). Il dettaglio sta in memoria, non qui: un `CLAUDE.md` lungo invecchia
e nessuno se ne accorge (è successo davvero: due `CLAUDE.md` descrivevano ancora uno stack abbandonato da un mese e mezzo).

Lo script lo crea con i punti «da compilare»; `--verifica` dice quanti ne restano. Se il progetto ha più app, ognuna può avere
il suo `CLAUDE.md` nella sua cartella, con le regole che valgono solo lì.

## La memoria

**Il file di una memoria**

```markdown
---
name: nome-del-file-senza-md
description: "una riga: cosa dice, con ⛔/🔴/✅ se serve"
metadata:
  type: user | feedback | project | reference
---

Il fatto, con la data assoluta e le parole dell'utente tra virgolette (corte).

**Why:** perché vale (l'episodio che l'ha fatta nascere).
**How to apply:** cosa si fa in pratica, e quando.

Collegate: [[altra-memoria]].
```

- `user`: chi è l'utente, come lavora. `feedback`: come vuole che si lavori (correzioni e conferme). `project`: lavori,
  obiettivi, vincoli che il codice non dice. `reference`: dove stanno le cose fuori (siti, pannelli, documenti).
- Non si scrive in memoria quello che il repository dice già (struttura del codice, storia dei commit): si scrive quello che
  non è ovvio.
- I rimandi `[[nome]]` collegano le memorie; uno che non trova il file è un avviso, non un errore: segna una memoria che
  manca.

**L'indice (`memoria/MEMORY.md`)**

```markdown
# Memoria di <Progetto>

## Regole fisse — valgono sempre
- [Lavori aperti](lavori-aperti.md) — 🔴 cosa manca, tema per tema.
- [Nome della regola](file.md) — ⛔ la regola in mezza riga.

## Il progetto
- [Il progetto](progetto.md) — chi, cosa, dove arriva.

## <Tema>
- [Titolo](file.md) — l'aggancio in mezza riga.

## Trappole tecniche

## Storico
```

Una riga per memoria, mai il contenuto. Un indice troppo lungo non viene caricato tutto; il limite esatto dipende dalla
versione di Claude Code e non è verificato qui, quindi le soglie dello script sono prudenti: avvisa oltre `indiceRighe` righe
o `indiceKB` KB (in `scripts/controlli.json`). Quando succede: righe più corte, temi raggruppati in una riga con più rimandi,
il superato nello storico.

## I settings del progetto (`.claude/settings.local.json`)

```json
{
  "autoMemoryDirectory": "C:/…/<progetto>/memoria",
  "hooks": {
    "SessionStart": [
      { "hooks": [{ "type": "command",
        "command": "node \"C:/…/<progetto>/scripts/check-memoria.mjs\" --hook",
        "timeout": 30, "statusMessage": "Controllo la memoria di progetto" }] },
      { "hooks": [{ "type": "command",
        "command": "node \"C:/…/<progetto>/scripts/giro-skill.mjs\" --hook", "timeout": 30 }] }
    ],
    "PreCompact": [{ "hooks": [{ "type": "command",
      "command": "node \"C:/…/<progetto>/scripts/check-memoria.mjs\" --hook-precompact", "timeout": 30 }] }],
    "PostToolUse": [{ "matcher": "Write|Edit", "hooks": [{ "type": "command",
      "command": "node \"C:/…/<progetto>/scripts/check-memoria.mjs\" --hook-post", "timeout": 30 }] }]
  }
}
```

- `autoMemoryDirectory` fissa la memoria nella cartella del progetto. Senza, la memoria prende il nome dalla cartella da cui
  parte la sessione: aprendo da un'altra cartella compare una memoria vuota, senza nessun segnale.
- Gli hook stanno nel progetto, non nei settings dell'utente: così valgono solo per questo progetto.
- Percorsi assoluti con le barre in avanti; tra virgolette perché possono contenere spazi.
- Gli hook di controllo escono **sempre 0**: un controllo che blocca la sessione viene spento dopo due giorni, e allora tanto
  vale non averlo. Si blocca solo quello che fa danni veri (per esempio una cancellazione ricorsiva pericolosa).
- Il file è della macchina: fuori da git. Una copia di lavoro nuova (worktree) senza questo file parte con la memoria vuota:
  va copiato anche lì.

## I controlli automatici (`scripts/check-memoria.mjs`)

Offline e veloce. Controlla quello che una macchina può controllare: file integri (frontmatter, nome, corpo, caratteri
strani), indice completo, rimandi, percorsi citati che esistono, stringhe di cose morte nominate come vive, ordine della radice,
dimensione dell'indice. Non sa se un'informazione è ancora vera: per questo le supposizioni si dichiarano tali.

`scripts/controlli.json`:
- `radice`: cosa può stare nella radice;
- `morti`: nomi di strumenti, servizi o percorsi abbandonati (un servizio dismesso, una cartella vecchia). Se compaiono in
  memoria o in un `CLAUDE.md` senza una parola che li dichiari superati («superato», «non più», «morto», «prima»…), è un ⛔;
- `percorsi`: le cartelle i cui percorsi citati tra backtick devono esistere;
- `indiceRighe`, `indiceKB`: le soglie dell'indice;
- `skillGiorni`: ogni quanti giorni il promemoria ricorda il giro sulle skill (14 se manca).

Lo script è del progetto: quando nasce un controllo nuovo (un bucket che il codice usa, una tabella senza protezione, un
colore scritto a mano), si aggiunge lì o in uno script accanto, e si aggancia agli hook o al build. Ogni controllo nuovo nasce
da un errore vero: scrivi nel commento quale.

## Il promemoria delle skill (`scripts/giro-skill.mjs`)

Agganciato all'avvio, accanto al controllo della memoria. Legge la data «Ultimo giro» in `memoria/skill-del-progetto.md`: se
ha più di `skillGiorni` giorni, o il giro non c'è mai stato, mette in contesto il promemoria; altrimenti tace. È uno script a
parte, e non un pezzo del controllo della memoria, perché si possa aggiungere a ogni progetto senza toccare un controllo che
nel frattempo è cresciuto. Lo mette `impianta.mjs --skill`, che la skill lancia ogni volta che parte. Come si fa il giro:
`skill.md`.

## .gitignore

```
scambio/
archivio/
segreti/
.env
.env.*
!.env.example
.claude/settings.local.json
node_modules/
```

## Trappole di Windows (incontrate davvero)

- **PowerShell 5.1** non ha `&&`: `A; if ($?) { B }`. Per git da fuori cartella: `git -C "<cartella>" …`.
- **Git Bash dimezza le barre rovesciate** negli script passati in linea: uno script con `\` si scrive su file (Write), non
  in un heredoc.
- **Python**: `"C:\nuova"` non è un percorso (`\n` è un a capo, `\f` un salto pagina): stringhe grezze `r"…"` o barre in
  avanti. Lo script di controllo segnala i caratteri di controllo nati così.
- **Node**: `fileURLToPath(import.meta.url)`, non `.pathname`, che lascia gli spazi come `%20`.
- **Fine riga**: i file possono avere `\r\n`; chi legge il frontmatter normalizza prima.
- **Copie di lavoro con collegamenti (junction)**: mai `rm -rf` o `git worktree remove` su una copia che ha collegamenti verso
  cartelle vere (per esempio `node_modules`): si svuotano le cartelle vere. Prima si tolgono i collegamenti (`cmd /c rmdir`).
- **Niente tasti o clic simulati** sullo schermo dell'utente: le prove passano da strumenti senza interfaccia (browser senza
  finestra, script).
