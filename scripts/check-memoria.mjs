#!/usr/bin/env node
/**
 * Controllo della memoria di progetto (dalla skill `projectmanager`; da qui in poi è del progetto e cresce con lui).
 *
 * Controlla solo quello che una macchina può controllare: file integri, indice completo, rimandi, percorsi citati che
 * esistono, cose morte nominate come vive, ordine della radice. Non sa se un'informazione è ancora vera.
 *
 *   node scripts/check-memoria.mjs            a mano: esce 1 se ci sono ⛔
 *   --hook | --hook-post | --hook-precompact  dagli hook: esce SEMPRE 0 (un controllo che blocca viene spento)
 * Soglie e liste in scripts/controlli.json.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const MEM = process.env.CLAUDE_MEMORY_DIR ?? path.join(REPO, "memoria");
const arg = new Set(process.argv.slice(2));
const modoAvvio = arg.has("--hook");
const modoPost = arg.has("--hook-post");
const modoCompatta = arg.has("--hook-precompact");

const scrivi = (o) => process.stdout.write(JSON.stringify(o));

if (modoCompatta) {
  scrivi({
    hookSpecificOutput: {
      hookEventName: "PreCompact",
      additionalContext:
        "⛔ PRIMA DI COMPATTARE, GUARDA LA MEMORIA. La compattazione perde la conversazione: decisioni prese, risposte "
        + "dell'utente e cose aperte che non sono ancora in `memoria/` vanno scritte ADESSO, compresa "
        + "`memoria/lavori-aperti.md`.",
    },
  });
  process.exit(0);
}

if (modoPost) {
  const pezzi = [];
  for await (const c of process.stdin) pezzi.push(c);
  let toccato = "";
  try {
    const j = JSON.parse(Buffer.concat(pezzi).toString("utf8") || "{}");
    toccato = j?.tool_input?.file_path ?? j?.tool_response?.filePath ?? "";
  } catch { /* dati strani dall'hook: meglio tacere che rompere */ }
  const dentro = toccato && path.resolve(toccato).toLowerCase().startsWith(path.resolve(MEM).toLowerCase());
  if (!dentro) process.exit(0);
}

const conf = (() => {
  try { return JSON.parse(fs.readFileSync(path.join(REPO, "scripts", "controlli.json"), "utf8")); } catch { return {}; }
})();
const RADICE = new Set([".git", ".claude", ".gitignore", "CLAUDE.md", "README.md", "node_modules", ...(conf.radice ?? [])]);
const MORTI = conf.morti ?? [];
const PERCORSI = conf.percorsi ?? ["docs", "scripts", "src", "apps", "packages"];
const MAX_RIGHE = conf.indiceRighe ?? 200;
const MAX_KB = conf.indiceKB ?? 24;

const gravi = [];
const avvisi = [];
const ko = (m) => gravi.push(m);
const warn = (m) => avvisi.push(m);
const leggi = (p) => fs.readFileSync(p, "utf8").replace(/\r\n/g, "\n").replace(/^\uFEFF/, "");

if (!fs.existsSync(MEM)) {
  if (modoAvvio || modoPost) process.exit(0);
  console.error(`⛔ cartella memoria non trovata: ${MEM}`);
  process.exit(1);
}

/* 1. i file */
const tutti = fs.readdirSync(MEM);
const avanzi = tutti.filter((f) => /\.(nuovo|bak|tmp)$/i.test(f));
if (avanzi.length) ko(`avanzi nella cartella memoria (scrittura interrotta?): ${avanzi.join(", ")}`);
const file = tutti.filter((f) => f.endsWith(".md") && f !== "MEMORY.md").sort();
const nomi = new Set();
const testi = new Map();
for (const f of file) {
  let s;
  try { s = leggi(path.join(MEM, f)); } catch (e) { ko(`${f}: non leggibile (${e.message})`); continue; }
  testi.set(f, s);
  if (!s.trim()) { ko(`${f}: VUOTO, probabile scrittura troncata`); continue; }
  if (!s.startsWith("---\n")) { ko(`${f}: senza frontmatter`); continue; }
  const fm = s.split("---\n")[1] ?? "";
  const nome = /^name:\s*(\S+)/m.exec(fm)?.[1];
  if (!nome) ko(`${f}: manca il campo name`);
  else {
    nomi.add(nome);
    if (nome !== f.slice(0, -3)) ko(`${f}: name «${nome}» non combacia col nome del file`);
  }
  if (!/^description:\s*\S/m.test(fm)) ko(`${f}: manca la description`);
  const tipo = /^\s*type:\s*(\S+)/m.exec(fm)?.[1];
  if (!tipo) warn(`${f}: manca il type (user, feedback, project, reference)`);
  else if (!["user", "feedback", "project", "reference"].includes(tipo)) warn(`${f}: type «${tipo}» sconosciuto`);
  const corpo = s.split("---\n").slice(2).join("---\n").trim();
  if (corpo.length < 80) ko(`${f}: corpo quasi vuoto (${corpo.length} caratteri)`);
  if (/\\u[dD][89abAB]/.test(s)) ko(`${f}: escape surrogati al posto delle emoji vere`);
  if (s.includes("\uFFFD")) ko(`${f}: caratteri illeggibili`);
  // un carattere di controllo è quasi sempre un percorso Windows scritto in una stringa non grezza («C:\nuova»)
  const c = [...s].find((x) => x < " " && x !== "\n" && x !== "\r" && x !== "\t");
  if (c) ko(`${f}: carattere di controllo 0x${c.charCodeAt(0).toString(16)} (un percorso con \\ in una stringa non grezza?)`);
}

/* 2. l'indice */
const pIndice = path.join(MEM, "MEMORY.md");
if (!fs.existsSync(pIndice)) ko("manca memoria/MEMORY.md, l'indice");
else {
  const indice = leggi(pIndice);
  const citati = new Set([...indice.matchAll(/\]\(([^)]+\.md)\)/g)].map((m) => m[1]));
  for (const x of citati) if (!file.includes(x)) ko(`MEMORY.md rimanda a un file che non c'è: ${x}`);
  for (const f of file) if (!citati.has(f)) ko(`${f} non è nell'indice MEMORY.md`);
  const righe = indice.split("\n").length;
  const kb = Buffer.byteLength(indice, "utf8") / 1024;
  if (righe > MAX_RIGHE || kb > MAX_KB)
    warn(`l'indice è ${righe} righe e ${kb.toFixed(1)} KB (soglie ${MAX_RIGHE} righe, ${MAX_KB} KB): oltre il limite di `
      + "caricamento si taglia; accorcia le righe e sposta il dettaglio nei file");
}
if (!file.includes("lavori-aperti.md")) warn("manca memoria/lavori-aperti.md, la lista di quello che resta da fare");

/* 3. i rimandi [[…]] */
for (const [f, s] of testi)
  for (const r of new Set([...s.matchAll(/\[\[([^\]]+)\]\]/g)].map((m) => m[1])))
    if (!nomi.has(r)) warn(`${f}: il rimando [[${r}]] non trova nessuna memoria`);

/* 4. cose morte nominate come vive (memoria e CLAUDE.md) */
const STORICO = /superat|non più|non esiste|morto|morta|mai più|niente |prima:|prima era|vecchi|storico|archivio|~~|tolt|rimoss|cancellat|dismess/i;
const claudeMd = [];
const cerca = (dir, prof) => {
  if (prof > 3) return;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (["node_modules", ".git", "scambio", "archivio", "segreti"].includes(e.name)) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) cerca(p, prof + 1);
    else if (e.name === "CLAUDE.md") claudeMd.push(p);
  }
};
if (MORTI.length) {
  cerca(REPO, 0);
  const daGuardare = [...[...testi].map(([f, s]) => [`memoria/${f}`, s]),
    ...claudeMd.map((p) => [path.relative(REPO, p).replace(/\\/g, "/"), leggi(p)])];
  for (const [nome, s] of daGuardare)
    s.split("\n").forEach((riga, i) => {
      const morto = MORTI.find((m) => riga.includes(m));
      // il segno «superato» si cerca nel resto della riga: il nome stesso può contenerlo («VecchioCloud»)
      if (morto && !STORICO.test(riga.split(morto).join(" "))) ko(`${nome}:${i + 1} nomina «${morto}», che è morto, come se fosse vivo`);
    });
}

/* 5. i percorsi citati esistono */
const TOLTO = /tolt|rimoss|cancellat|eliminat|superat|non esiste/i;
const PERCORSO = new RegExp("`((?:" + PERCORSI.map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|") + ")/[A-Za-z0-9._/-]+)`", "g");
for (const [f, s] of testi)
  s.split("\n").forEach((riga) => {
    if (TOLTO.test(riga)) return;
    for (const m of riga.matchAll(PERCORSO)) {
      const p = path.join(REPO, m[1]);
      if (!["", ".ts", ".tsx", ".js", ".mjs", ".md"].some((e) => fs.existsSync(p + e)))
        warn(`${f}: cita \`${m[1]}\`, che non esiste (se è stato tolto, dillo nella riga)`);
    }
  });

/* 6. la radice in ordine */
const doveVa = (nome) => {
  const e = path.extname(nome).toLowerCase();
  if (/^\.env|credenzial|secret|token|password|chiave/i.test(nome)) return "segreti/";
  if (e === ".md") return "docs/";
  if ([".mjs", ".cjs", ".py", ".ps1", ".sh"].includes(e)) return "scripts/";
  return "scambio/";
};
for (const nome of fs.readdirSync(REPO))
  if (!RADICE.has(nome)) warn(`radice: «${nome}» è fuori posto → andrebbe in ${doveVa(nome)} (o in «radice» di scripts/controlli.json)`);

/* esito */
const righe = [...gravi.map((g) => `⛔ ${g}`), ...avvisi.map((a) => `⚠️ ${a}`)];
if (modoAvvio || modoPost) {
  if (modoPost && !righe.length) process.exit(0);
  scrivi({
    ...(righe.length ? { systemMessage: gravi.length
      ? `⛔ Memoria di progetto: ${gravi.length} problemi da sistemare`
      : `⚠️ Memoria di progetto: ${avvisi.length} cose da guardare` } : {}),
    hookSpecificOutput: {
      hookEventName: modoAvvio ? "SessionStart" : "PostToolUse",
      additionalContext: righe.length
        ? `CONTROLLO AUTOMATICO DELLA MEMORIA: ${gravi.length} problemi, ${avvisi.length} avvisi.\n${righe.join("\n")}\n`
          + "(scripts/check-memoria.mjs; i ⛔ vanno sistemati, non ignorati)"
        : `CONTROLLO AUTOMATICO DELLA MEMORIA: a posto (${file.length} memorie, indice completo).`,
    },
  });
  process.exit(0);
}
for (const r of righe) console.log(r);
if (!righe.length) console.log(`✅ memoria a posto: ${file.length} memorie, indice completo`);
process.exit(gravi.length ? 1 : 0);
