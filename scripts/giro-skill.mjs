#!/usr/bin/env node
/**
 * Promemoria del giro sulle skill (dalla skill `projectmanager`; da qui in poi è del progetto).
 *
 * Agganciato all'avvio della sessione. Se in memoria/skill-del-progetto.md la data «Ultimo giro» ha più di skillGiorni
 * giorni (scripts/controlli.json, 14 se manca), o il giro non è mai stato fatto, lo ricorda. Altrimenti tace.
 * Esce sempre 0: un promemoria non blocca niente.
 *
 *   node scripts/giro-skill.mjs          a mano: dice a che punto è il giro
 *   node scripts/giro-skill.mjs --hook   dall'hook SessionStart
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const MEM = process.env.CLAUDE_MEMORY_DIR ?? path.join(REPO, "memoria");
const REGISTRO = path.join(MEM, "skill-del-progetto.md");
const hook = process.argv.includes("--hook");

const conf = (() => {
  try { return JSON.parse(fs.readFileSync(path.join(REPO, "scripts", "controlli.json"), "utf8")); } catch { return {}; }
})();
const SOGLIA = Number(conf.skillGiorni) > 0 ? Number(conf.skillGiorni) : 14;

let nota = "";
let data = "";
if (!fs.existsSync(MEM)) {
  // senza memoria non c'è un progetto impostato: il promemoria non ha dove scrivere
} else if (!fs.existsSync(REGISTRO)) {
  nota = "manca memoria/skill-del-progetto.md, il registro delle skill del progetto: richiama la skill projectmanager, "
    + "che lo impianta.";
} else {
  data = /Ultimo giro:\**\s*(\d{4}-\d{2}-\d{2})/.exec(fs.readFileSync(REGISTRO, "utf8"))?.[1] ?? "";
  const quando = data ? Date.parse(data) : NaN;
  const giorni = Number.isNaN(quando) ? Infinity : Math.floor((Date.now() - quando) / 86400000);
  if (giorni > SOGLIA)
    nota = `giro sulle skill ${Number.isFinite(giorni) ? `fermo al ${data} (${giorni} giorni, soglia ${SOGLIA})` : "mai fatto"}. `
      + "A fine lavoro guarda il progetto (cosa produce, strumenti, regole fisse, lavori aperti, dove un errore costa caro) "
      + "e proponi all'utente, in poche righe, le skill che servirebbero: quelle disponibili da richiamare e quelle nuove, "
      + "ognuna col vantaggio. Poi scrivi le risposte e la data di oggi in memoria/skill-del-progetto.md. Nessuna skill si "
      + "crea senza il via dell'utente.";
}

if (hook) {
  if (nota)
    process.stdout.write(JSON.stringify({
      systemMessage: "💡 Giro sulle skill da fare",
      hookSpecificOutput: { hookEventName: "SessionStart", additionalContext: `PROMEMORIA DELLE SKILL: ${nota}` },
    }));
  process.exit(0);
}
console.log(nota ? `💡 ${nota}` : data ? `✅ giro sulle skill a posto: l'ultimo è del ${data} (soglia ${SOGLIA} giorni)`
  : "·  nessuna memoria di progetto: niente da ricordare");
process.exit(0);
