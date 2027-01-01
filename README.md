# projectmanager

Skill di Claude Code per portare un progetto dall'inizio alla fine: impianto della cartella, memoria di progetto con i
controlli automatici, regole fisse scelte con l'utente, documento e agente di stile, revisore, skill e sottoagenti adatti al
progetto, ciclo di lavoro, chiusura.

*A Claude Code skill, written in Italian, that sets up and runs a project with a method: project memory with automatic
checks, fixed rules, a style guide and a style agent, an independent reviewer, suggested skills and subagents. Requires
Claude Code, Git and Node.js. Tested on Windows only.*

## Cosa serve

- Claude Code
- Git
- Node.js: gli script della skill sono moduli `.mjs`

La skill è scritta in italiano ed è stata provata solo su Windows.

## Cosa scrive nel progetto

Quando la richiami, la skill lancia `scripts/impianta.mjs` nella cartella del progetto. Lo script aggiunge solo quello che
manca, non sovrascrive mai un file che esiste già e alla fine dice cosa ha fatto e cosa ha trovato:

- `CLAUDE.md`, con i punti da compilare;
- `memoria/`, con l'indice `MEMORY.md` e le prime memorie;
- `scripts/check-memoria.mjs`, `scripts/giro-skill.mjs` e `scripts/controlli.json`: i controlli automatici;
- `.claude/settings.local.json`: fissa la memoria nella cartella del progetto e aggancia i controlli agli hook di Claude
  Code (avvio della sessione, prima della compattazione, dopo ogni modifica di un file);
- le cartelle di lavoro `docs/` e `scambio/`, e in `.gitignore` le righe che mancano (`scambio/`, `archivio/`, `segreti/`,
  i file `.env`, `.claude/settings.local.json` …);
- un repository git locale (`git init`), se non c'è già.

Gli script lavorano solo sui file del progetto e non usano la rete. I controlli agganciati agli hook segnalano e non
bloccano mai la sessione. Prima di installare puoi leggerli: sono tutti in `scripts/`.

## Installare

Windows (PowerShell):

```powershell
git clone https://github.com/eugeniobambini1/projectmanager "$HOME\.claude\skills\projectmanager"
```

macOS o Linux (non provato):

```sh
git clone https://github.com/eugeniobambini1/projectmanager ~/.claude/skills/projectmanager
```

## Aggiornare

```powershell
git -C "$HOME\.claude\skills\projectmanager" pull
```

## Usarla

Apri la sessione di Claude Code dentro la cartella del progetto e scrivi `/projectmanager` (o «prendi la skill
projectmanager»). Va bene sia per un progetto nuovo sia per uno già avviato: nel secondo caso aggiunge solo quello che manca.

## Licenza

MIT: vedi [LICENSE](LICENSE). Il software è fornito così com'è, senza garanzie.
