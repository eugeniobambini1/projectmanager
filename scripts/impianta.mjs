#!/usr/bin/env node
/**
 * Impianto di una cartella di progetto (skill `projectmanager`).
 *
 *   node impianta.mjs [cartella] [--nome "Nome"] [--verifica] [--senza-git] [--skill]
 *
 * Senza --verifica crea quello che manca: cartelle, CLAUDE.md, memoria con indice, controllo della memoria, settings del
 * progetto con memoria fissata e hook, .gitignore, git init, e il pezzo delle skill. Non sovrascrive mai: completa e dice
 * cosa ha trovato.
 * Con --skill fa solo il pezzo delle skill, anche in un progetto già impostato: il registro memoria/skill-del-progetto.md
 * con la sua riga nell'indice, la regola nel CLAUDE.md, scripts/giro-skill.mjs e il suo hook d'avvio. Aggiunge righe e file,
 * non ne toglie.
 * Con --verifica non scrive niente e dice cosa c'è e cosa manca (insieme a --skill, solo del pezzo delle skill).
 */
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const SKILL = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const argv = process.argv.slice(2);
const USO = 'uso: node impianta.mjs [cartella] [--nome "Nome"] [--verifica] [--senza-git] [--skill]';
// un'opzione sconosciuta (anche --help) non deve far partire l'impianto nella cartella corrente: è successo il 04/12
const ignote = argv.filter((a) => a.startsWith("--") && !["--nome", "--verifica", "--senza-git", "--skill"].includes(a));
if (ignote.length) {
  console.error(`⛔ opzione sconosciuta: ${ignote.join(" ")}\n${USO}`);
  process.exit(1);
}
const flag = (f) => argv.includes(f);
const valore = (f) => { const i = argv.indexOf(f); return i >= 0 ? argv[i + 1] : undefined; };
const posizionali = argv.filter((a, i) => !a.startsWith("--") && argv[i - 1] !== "--nome");

const DIR = path.resolve(posizionali[0] ?? process.cwd());
const verifica = flag("--verifica");
const soloSkill = flag("--skill");
const NOME = valore("--nome") ?? path.basename(DIR);
const SEGNA = "«da compilare»";
const barre = (p) => p.replace(/\\/g, "/");
const oggi = (() => { const d = new Date(); const z = (n) => String(n).padStart(2, "0"); return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`; })();

if (!fs.existsSync(DIR) || !fs.statSync(DIR).isDirectory()) {
  console.error(`⛔ la cartella non esiste: ${DIR}`);
  process.exit(1);
}
// non è la cartella di un progetto: la casa dell'utente, la radice di un disco, la cartella che contiene i progetti, una skill
const vietate = [os.homedir(), path.parse(DIR).root].map((p) => path.resolve(p).toLowerCase());
const contieneProgetti = fs.readdirSync(DIR, { withFileTypes: true })
  .filter((e) => e.isDirectory() && fs.existsSync(path.join(DIR, e.name, "memoria", "MEMORY.md"))).length > 1;
const eSkill = fs.existsSync(path.join(DIR, "SKILL.md"));
if (vietate.includes(DIR.toLowerCase()) || contieneProgetti || eSkill) {
  console.error(`⛔ ${DIR} non sembra la cartella di un progetto: apri la sessione dentro la cartella del progetto.`);
  process.exit(1);
}

const esito = [];
const fatto = (m) => esito.push(`✅ ${m}`);
const cera = (m) => esito.push(`·  ${m}`);
const manca = (m) => esito.push(`🔴 ${m}`);
const guarda = (m) => esito.push(`⚠️ ${m}`);

const p = (...x) => path.join(DIR, ...x);
const fm = (name, description, type = "project") =>
  `---\nname: ${name}\ndescription: "${description}"\nmetadata:\n  type: ${type}\n---\n\n`;

/* il pezzo delle skill: la regola per il CLAUDE.md, la riga dell'indice, il registro */
const REGOLA_SKILL = `Durante il lavoro tieni d'occhio le occasioni per una skill (una procedura che torna, un passo dove un errore costa
caro, una consegna che tornerà) e proponile all'utente a fine lavoro, in una riga col vantaggio. Nessuna si crea senza il
via. Proposte, scelte e rifiuti in \`memoria/skill-del-progetto.md\`; all'avvio \`scripts/giro-skill.mjs\` ricorda il giro
completo quando l'ultimo è vecchio.`;
const RIGA_INDICE = "- [Skill del progetto](skill-del-progetto.md) — quelle in uso, proposte aperte e rifiutate; data dell'ultimo giro.";
const REGISTRO = fm("skill-del-progetto", "Skill del progetto: proposte aperte, rifiutate, data dell'ultimo giro")
  + `**Ultimo giro:** ${SEGNA}

Il registro delle skill di questo progetto. Quelle in uso stanno nel \`CLAUDE.md\`, sezione «Skill da usare»; qui stanno le
proposte, con la data e la risposta dell'utente.

**Why:** le skill si propongono di continuo, non una volta sola; senza registro le proposte si ripetono, e quelle rifiutate
tornano fuori.
**How to apply:** a ogni giro guarda il progetto, proponi, scrivi qui la risposta e la data di oggi. Il promemoria all'avvio
(\`scripts/giro-skill.mjs\`) ricorda il giro quando la data ha più di \`skillGiorni\` giorni (in scripts/controlli.json, 14 se
manca).

## Proposte aperte

## Rifiutate
`;

/* le cartelle */
if (!soloSkill)
  for (const c of ["docs", "memoria", "scripts", "scambio"]) {
    if (fs.existsSync(p(c))) cera(`${c}/`);
    else if (verifica) manca(`${c}/`);
    else { fs.mkdirSync(p(c), { recursive: true }); fatto(`${c}/`); }
  }

/* i file: si creano solo se mancano */
const FILE = {
  "CLAUDE.md": `# ${NOME}

${SEGNA}: cos'è e per chi, in una riga.

**Destinazione:** ${SEGNA} (il dettaglio in \`memoria/progetto.md\`).

## Regole di lavoro
- La memoria di progetto sta in \`memoria/\` (indice \`memoria/MEMORY.md\`): si aggiorna a ogni decisione, subito. Prima di
  chiedere una cosa all'utente, si cerca lì. Le regole fisse sono in cima all'indice.
- \`memoria/lavori-aperti.md\` è la lista viva di quello che manca.
- La sessione si apre DENTRO questa cartella: da fuori memoria e controlli non partono.
- Niente file, memoria o regole di altri progetti.
- ${SEGNA}: le regole che servono prima ancora di leggere la memoria (pubblicazione, dati delicati, stile).

## Le cartelle
| cartella | cosa c'è | in git |
|---|---|---|
| ${SEGNA} | il codice | sì |
| \`docs/\` | documenti del progetto; lo stile in \`docs/stile/DESIGN.md\`, quando c'è | sì |
| \`memoria/\` | la memoria di lavoro: decisioni, regole, trappole | sì |
| \`scripts/\` | controlli automatici e utilità | sì |
| \`scambio/\` | file scambiati con l'utente e prove da guardare, una sottocartella per tema | no |
| \`archivio/\` | materiale vecchio non più attivo | no |
| \`segreti/\` | chiavi e credenziali: mai committate, mai citate in chiaro | no |

## Controlli che girano da soli
\`node scripts/check-memoria.mjs\`: memoria integra, indice completo, rimandi e percorsi che esistono, radice in ordine.
Parte da solo all'avvio della sessione, dopo ogni scrittura in \`memoria/\` e prima di compattare (hook in
\`.claude/settings.local.json\`, fuori da git). Liste e soglie in \`scripts/controlli.json\`.

## Come si pubblica
${SEGNA}

## Skill da usare
${REGOLA_SKILL}

${SEGNA}: una riga per skill, col momento in cui si richiama (scelte con l'utente).

## Comandi
${SEGNA}
`,
  "memoria/MEMORY.md": `# Memoria di ${NOME}

## Regole fisse — valgono sempre
- [Lavori aperti](lavori-aperti.md) — 🔴 cosa manca, tema per tema.

## Il progetto
- [Il progetto](progetto.md) — chi, cosa, dove arriva.
${RIGA_INDICE}

## Trappole tecniche

## Storico
`,
  "memoria/progetto.md": fm("progetto", `🔴 ${NOME}: per chi, destinazione, cosa si produce, strumenti (da compilare)`)
    + `**Per chi:** ${SEGNA}, e da cosa è separato (altri progetti, altre identità).

**Destinazione:** ${SEGNA}: cosa esiste quando il progetto è finito.

**Cosa si produce:** ${SEGNA} (codice, documenti, grafica, dati).

**Strumenti:** ${SEGNA}.

**Chi pubblica e come:** ${SEGNA}.

**Chi altro vede quello che si produce:** ${SEGNA}.

Impianto del ${oggi} con la skill \`projectmanager\`. Collegate: [[lavori-aperti]].
`,
  "memoria/lavori-aperti.md": fm("lavori-aperti", "⛔ Cosa manca, tema per tema: la lista viva del progetto")
    + `Scritta perché la conversazione finisce e la memoria no. Ogni voce: data, tema, cosa manca, chi deve muoversi.
Le voci chiuse si tolgono: la storia resta in git.

## 🔴 ${oggi} — impianto
- Compilare \`CLAUDE.md\` e [[progetto]] con le risposte dell'utente.
- Scegliere le regole fisse con l'utente.
- Primo giro sulle skill: quelle da richiamare e quelle nuove che servirebbero, poi la data in [[skill-del-progetto]].
`,
  "scripts/controlli.json": JSON.stringify({
    _nota: "radice: cosa può stare nella radice · morti: nomi di cose abbandonate da non citare come vive · percorsi: cartelle i cui percorsi citati devono esistere · soglie dell'indice della memoria · skillGiorni: ogni quanti giorni l'avvio ricorda il giro sulle skill",
    radice: ["docs", "memoria", "scripts", "scambio", "archivio", "segreti", "CLAUDE.md", "README.md", ".gitignore", ".git", ".claude"],
    morti: [],
    percorsi: ["docs", "scripts", "src", "apps", "packages"],
    indiceRighe: 200,
    indiceKB: 24,
    skillGiorni: 14,
  }, null, 2) + "\n",
};
if (!soloSkill)
  for (const [rel, testo] of Object.entries(FILE)) {
    if (fs.existsSync(p(rel))) {
      const n = rel.endsWith(".md") ? (fs.readFileSync(p(rel), "utf8").match(/«da compilare»/g) ?? []).length : 0;
      n ? guarda(`${rel}: ${n} punti «da compilare»`) : cera(rel);
    } else if (verifica) manca(rel);
    else { fs.writeFileSync(p(rel), testo); fatto(rel); }
  }

/* il pezzo delle skill, anche in un progetto già impostato: si aggiunge, non si toglie niente.
   Senza memoria/ il progetto non è impostato: il pezzo arriva con l'impianto completo, e qui non si tocca niente. */
const aCapo = (t) => (t.includes("\r\n") ? "\r\n" : "\n");
const conAcapo = (t, eol) => t.replace(/\r?\n/g, eol);
const conMemoria = fs.existsSync(p("memoria"));
if (!conMemoria) guarda("manca memoria/: il pezzo delle skill arriva con l'impianto completo (§2)");
// 1. il registro
if (!conMemoria) { /* vedi sopra */ }
else if (fs.existsSync(p("memoria", "skill-del-progetto.md"))) {
  const data = /Ultimo giro:\**\s*(\d{4}-\d{2}-\d{2})/.exec(fs.readFileSync(p("memoria", "skill-del-progetto.md"), "utf8"))?.[1];
  data ? cera(`memoria/skill-del-progetto.md (ultimo giro: ${data})`) : guarda("memoria/skill-del-progetto.md: giro sulle skill mai fatto");
} else if (verifica) manca("memoria/skill-del-progetto.md");
else { fs.writeFileSync(p("memoria", "skill-del-progetto.md"), REGISTRO); fatto("memoria/skill-del-progetto.md"); }
// 2. la sua riga nell'indice: sotto «Il progetto», sennò sotto le regole fisse, sennò in fondo
if (fs.existsSync(p("memoria", "MEMORY.md"))) {
  const t = fs.readFileSync(p("memoria", "MEMORY.md"), "utf8");
  if (t.includes("(skill-del-progetto.md)")) cera("memoria/MEMORY.md: riga del registro delle skill");
  else if (verifica) manca("memoria/MEMORY.md: riga del registro delle skill");
  else {
    const eol = aCapo(t);
    const righe = t.split(/\r?\n/);
    const titolo = [/^##\s+il progetto/i, /^##\s+regole fisse/i].map((re) => righe.findIndex((r) => re.test(r))).find((i) => i >= 0);
    if (titolo === undefined) righe.splice(righe.length - (righe.at(-1) === "" ? 1 : 0), 0, "", RIGA_INDICE);
    else {
      let fine = righe.findIndex((r, k) => k > titolo && /^#{1,2}\s/.test(r));
      if (fine < 0) fine = righe.length;
      while (fine > titolo + 1 && !righe[fine - 1].trim()) fine--;
      righe.splice(fine, 0, RIGA_INDICE);
    }
    fs.writeFileSync(p("memoria", "MEMORY.md"), righe.join(eol));
    fatto("memoria/MEMORY.md: riga del registro delle skill");
  }
}
// 3. la regola nel CLAUDE.md: dentro «## Skill…» se c'è, sennò una sezione nuova in fondo
if (!conMemoria) { /* vedi sopra */ }
else if (!fs.existsSync(p("CLAUDE.md"))) { if (soloSkill) guarda("manca CLAUDE.md: la regola delle skill arriva con l'impianto completo (§2)"); }
else {
  const t = fs.readFileSync(p("CLAUDE.md"), "utf8");
  if (t.includes("skill-del-progetto")) cera("CLAUDE.md: regola del giro sulle skill");
  else if (verifica) manca("CLAUDE.md: regola del giro sulle skill");
  else {
    const eol = aCapo(t);
    const righe = t.split(/\r?\n/);
    const titolo = righe.findIndex((r) => /^##\s+Skill/.test(r));
    if (titolo >= 0) righe.splice(titolo + 1, 0, ...REGOLA_SKILL.split("\n"), "");
    else {
      while (righe.length && !righe.at(-1).trim()) righe.pop();
      righe.push("", "## Skill da usare", ...REGOLA_SKILL.split("\n"), "",
        `${SEGNA}: una riga per skill, col momento in cui si richiama (scelte con l'utente).`, "");
    }
    fs.writeFileSync(p("CLAUDE.md"), conAcapo(righe.join("\n"), eol));
    fatto(`CLAUDE.md: regola del giro sulle skill${titolo >= 0 ? "" : ", nella sezione nuova «## Skill da usare»"}`);
  }
}
// 4. il promemoria: la copia del progetto non si tocca, può essere cresciuta
const giro = path.join(SKILL, "scripts", "giro-skill.mjs");
if (!conMemoria) { /* vedi sopra */ }
else if (fs.existsSync(p("scripts", "giro-skill.mjs"))) {
  const uguale = fs.readFileSync(p("scripts", "giro-skill.mjs"), "utf8") === fs.readFileSync(giro, "utf8");
  cera(`scripts/giro-skill.mjs${uguale ? "" : " (versione del progetto, diversa da quella della skill: non la tocco)"}`);
} else if (verifica) manca("scripts/giro-skill.mjs");
else {
  fs.mkdirSync(p("scripts"), { recursive: true });
  fs.copyFileSync(giro, p("scripts", "giro-skill.mjs"));
  fatto("scripts/giro-skill.mjs");
}
// 5. le skill che il progetto ha già
const cartellaSkill = p(".claude", "skills");
const skillProgetto = fs.existsSync(cartellaSkill)
  ? fs.readdirSync(cartellaSkill, { withFileTypes: true })
    .filter((e) => e.isDirectory() && fs.existsSync(path.join(cartellaSkill, e.name, "SKILL.md"))).map((e) => e.name)
  : [];
if (skillProgetto.length) cera(`skill del progetto: ${skillProgetto.join(", ")}`);

/* il controllo della memoria: la copia del progetto non si tocca, può essere cresciuta */
if (!soloSkill) {
  const sorgente = path.join(SKILL, "scripts", "check-memoria.mjs");
  if (fs.existsSync(p("scripts", "check-memoria.mjs"))) {
    const uguale = fs.readFileSync(p("scripts", "check-memoria.mjs"), "utf8") === fs.readFileSync(sorgente, "utf8");
    cera(`scripts/check-memoria.mjs${uguale ? "" : " (versione del progetto, diversa da quella della skill: non la tocco)"}`);
  } else if (verifica) manca("scripts/check-memoria.mjs");
  else { fs.copyFileSync(sorgente, p("scripts", "check-memoria.mjs")); fatto("scripts/check-memoria.mjs"); }
}

/* .gitignore */
if (!soloSkill) {
  const IGNORA = ["scambio/", "archivio/", "segreti/", ".env", ".env.*", "!.env.example", ".claude/settings.local.json", "node_modules/"];
  const gi = fs.existsSync(p(".gitignore")) ? fs.readFileSync(p(".gitignore"), "utf8") : "";
  const mancanti = IGNORA.filter((r) => !gi.split(/\r?\n/).map((x) => x.trim()).includes(r));
  if (!mancanti.length) cera(".gitignore");
  else if (verifica) manca(`.gitignore: mancano ${mancanti.join(" ")}`);
  else {
    fs.writeFileSync(p(".gitignore"), gi + (gi && !gi.endsWith("\n") ? "\n" : "") + "# cartelle di servizio e file della macchina\n" + mancanti.join("\n") + "\n");
    fatto(`.gitignore: ${mancanti.join(" ")}`);
  }
}

/* i settings del progetto: memoria fissata e hook (con --skill, solo quello del promemoria) */
const sp = p(".claude", "settings.local.json");
const memoria = barre(p("memoria"));
const comando = (script, m) => `node "${barre(p("scripts", script))}" ${m}`;
const HOOK = [
  ...(soloSkill ? [] : [
    ["SessionStart", "check-memoria.mjs", { hooks: [{ type: "command", command: comando("check-memoria.mjs", "--hook"), timeout: 30, statusMessage: "Controllo la memoria di progetto" }] }],
    ["PreCompact", "check-memoria.mjs", { hooks: [{ type: "command", command: comando("check-memoria.mjs", "--hook-precompact"), timeout: 30 }] }],
    ["PostToolUse", "check-memoria.mjs", { matcher: "Write|Edit", hooks: [{ type: "command", command: comando("check-memoria.mjs", "--hook-post"), timeout: 30 }] }],
  ]),
  ...(conMemoria ? [["SessionStart", "giro-skill.mjs", { hooks: [{ type: "command", command: comando("giro-skill.mjs", "--hook"), timeout: 30 }] }]] : []),
];
let s = {};
let leggibile = true;
if (fs.existsSync(sp)) {
  try { s = JSON.parse(fs.readFileSync(sp, "utf8")); } catch { leggibile = false; guarda(".claude/settings.local.json non è JSON valido: non lo tocco"); }
}
if (leggibile && (conMemoria || !soloSkill)) {
  const cambi = [];
  if (!soloSkill) {
    if (!s.autoMemoryDirectory) { s.autoMemoryDirectory = memoria; cambi.push("memoria fissata"); }
    else if (barre(s.autoMemoryDirectory).toLowerCase() !== memoria.toLowerCase())
      guarda(`autoMemoryDirectory punta a ${s.autoMemoryDirectory}, non a ${memoria}`);
  }
  s.hooks ??= {};
  for (const [evento, script, voce] of HOOK) {
    const c = JSON.stringify(s.hooks[evento] ?? []);
    if (!c.includes(script)) { (s.hooks[evento] ??= []).push(voce); cambi.push(`hook ${evento} (${script})`); }
  }
  if (!cambi.length) cera(`.claude/settings.local.json (${soloSkill ? "hook del promemoria delle skill" : "memoria fissata, hook"})`);
  else if (verifica) manca(`.claude/settings.local.json: ${cambi.join(", ")}`);
  else {
    fs.mkdirSync(p(".claude"), { recursive: true });
    fs.writeFileSync(sp, JSON.stringify(s, null, 2) + "\n");
    fatto(`.claude/settings.local.json: ${cambi.join(", ")}`);
  }
}

/* git */
if (!soloSkill) {
  if (fs.existsSync(p(".git"))) cera("repository git");
  else if (verifica || flag("--senza-git")) manca("repository git");
  else {
    try { execFileSync("git", ["init", "-q"], { cwd: DIR }); fatto("repository git (git init)"); }
    catch { guarda("git init non riuscito: git è installato?"); }
  }
}

console.log(`${verifica ? "Verifica" : "Impianto"}${soloSkill ? " del pezzo delle skill" : ""} di ${DIR}\n`);
for (const r of esito) console.log(r);
if (!verifica && esito.some((r) => r.startsWith("✅")))
  console.log("\nMemoria e hook partono alla PROSSIMA sessione aperta dentro questa cartella.");
