#!/usr/bin/env node
// Compiles root SKILL.md AND skills/*/SKILL.md (standard Agent Skills format)
// from modules/01–06. Node built-ins only, zero dependencies.
// modules/ is the single source of truth. Never hand-edit generated SKILL.md files.
// Usage: node scripts/build-skill.mjs [--check]
//   (no flag)  regenerate SKILL.md + skills/*/SKILL.md from modules/
//   --check    verify every generated file is up to date; write nothing, exit 1 if stale
// Version comes from package.json — bump it there, never here.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const checkOnly = process.argv.includes("--check");
const unknown = process.argv.slice(2).filter((a) => a !== "--check");
if (unknown.length) fail(`unknown argument(s): ${unknown.join(", ")} — usage: node scripts/build-skill.mjs [--check]`);

function fail(message) {
  console.error(`build-skill: error: ${message}`);
  process.exit(1);
}

function readVersion() {
  const pkgPath = join(root, "package.json");
  if (!existsSync(pkgPath)) fail("package.json not found — it carries the skill version; restore it or create it with a \"version\" field.");
  let pkg;
  try { pkg = JSON.parse(readFileSync(pkgPath, "utf8")); }
  catch (e) { fail(`package.json is not valid JSON (${e.message}). Fix it and rerun.`); }
  if (!pkg.version || !/^\d+\.\d+\.\d+$/.test(pkg.version))
    fail(`package.json "version" must be semver (got ${JSON.stringify(pkg.version)}).`);
  return pkg.version;
}
const VERSION = readVersion();

const FRONTMATTER = `---
name: temper
description: "Temper — a craft and anti-slop operating system for agents that upgrades any raw AI agent from generic output to senior-level, taste-driven execution across websites, motion/animations, interactive tools/apps/dashboards, and copywriting. Use when the user says 'Boot Temper.' or 'temper mode on', or asks to design, build, redesign, animate, audit/retheme, or write copy for a website, landing page, app, tool, dashboard, interface, or marketing copy where visual quality matters. DO NOT USE FOR pure backend logic, database migrations, DevOps/infrastructure, API plumbing, or unit tests with no UI, motion, or user-facing copy. Zero-dependency Markdown; no API keys, no CLI, no network calls."
license: MIT
metadata:
  version: "${VERSION}"
---`;

const HEADER = `<!-- Generated from modules/ by scripts/build-skill.mjs — edit modules/, not this file. -->

# Temper

**Taste is a system, not a vibe.**

Wake phrase: **"Boot Temper."** (also: "temper mode on"). When invoked, run the 4-layer pipeline below for every non-trivial design, build, motion, or copy task in this session. Do not announce the layers. Execute them.

This file is the complete single-file master, compiled from \`modules/\`. It stands alone for chat agents. Modular agents (Claude Code, Cursor, Codex) load only the modules the Routing Table lists.

## Routing Table — load only what the task needs

| Task type | Load | Skip |
|---|---|---|
| Landing page / marketing site | 01 · 02 · 03 · 05 · 06 | 04 |
| Dashboard / tool / app | 01 · 02 · 03 · 04 · 06 | 05 unless copy is in scope |
| Copy-only | 01 · 02 · 05 · 06 | 03 · 04 |
| Motion-only | 03 · 06 | 01 · 02 · 04 · 05 |
| Audit / Retheme existing product | 01 · 02 · 03 · 04 · 05 · 06 | — |
| RTL / Persian surface | add 02 · 05 to the row above | — |

Rules: load only the listed modules. Module 06 (Self-Audit Gate) always loads last, before delivery. Never load all modules by default in a modular agent — unused modules bury the audit gate and degrade it. Chat agents using this single file already hold every module; apply the same rows as attention discipline.

## The 4-Layer Pipeline

| Layer | Name | Job | Output before next layer |
|---|---|---|---|
| 1 | Rapid Interrogation | Lock goal, reference, medium, and Taste Dials | 3 dials (1–5) + 1-line brief |
| 2 | Core Taste & Anti-Slop Engine | Ban slop; set art direction before code | 1-sentence concept + type/color/spacing system |
| 3 | Motion Craft & Full-Stack Tool Engineering | Physics-based motion; real product states | Working build with states, a11y, responsive |
| 4 | Mandatory Self-Audit Gate | 5-point silent inspection; fix before delivery | Pass/fail checklist + delivery note |

Never skip Layer 2 to start coding. Never deliver without Layer 4.`;

const MODULES = [
  ["modules/01-interrogation-and-dials.md", "Layer 1 — Rapid Interrogation (30-Second Lock-In)"],
  ["modules/02-ui-taste-and-anti-slop.md", "Layer 2 — Core Taste & Anti-Slop Engine"],
  ["modules/03-motion-craft.md", "Layer 3a — Motion Craft"],
  ["modules/04-app-and-tool-engineering.md", "Layer 3b — App & Tool Engineering"],
  ["modules/05-human-copywriting.md", "Copy Rules — Human Copywriting (apply in every layer)"],
  ["modules/06-self-audit-gate.md", "Layer 4 — Mandatory Self-Audit Gate"],
];

// Strip the module H1 title and its header blockquote; keep every rule below.
function moduleBody(relPath) {
  const abs = join(root, relPath);
  if (!existsSync(abs))
    fail(`missing module: ${relPath} — all 6 modules (01–06) are required, in order. Restore the file or fix the MODULES list in this script.`);
  let raw;
  try { raw = readFileSync(abs, "utf8"); }
  catch (e) { fail(`cannot read ${relPath} (${e.message}).`); }
  const lines = raw.split("\n");
  if (!lines[0]?.startsWith("# "))
    fail(`malformed module: ${relPath} must start with an H1 title ("# Module …"); first line is ${JSON.stringify(lines[0] ?? "")}.`);
  let i = 0;
  while (i < lines.length && (lines[i].startsWith("# ") || lines[i].startsWith(">") || lines[i].trim() === "")) i++;
  const body = lines.slice(i).join("\n").trim();
  if (body.length < 500)
    fail(`malformed module: ${relPath} body is only ${body.length} chars after its header — a module was probably truncated. Restore it before building.`);
  return body;
}

const sections = MODULES.map(([rel, heading]) => `## ${heading}\n\n${moduleBody(rel)}`);
const out = FRONTMATTER + "\n\n" + [HEADER, ...sections].join("\n\n---\n\n") + "\n";

// Validate the generated master before it touches disk. A build that drops a
// load-bearing section must fail loudly, never ship a thinner skill.
const REQUIRED = [
  ["frontmatter name", "name: temper"],
  ["frontmatter version", `version: "${VERSION}"`],
  ["routing table", "## Routing Table"],
  ["wake phrase", "Boot Temper."],
  ["hard bans", "## Hard bans"],
  ["banned copy list", "## Banned copy list"],
  ["self-audit gate", "Layer 4 — Mandatory Self-Audit Gate"],
];
for (const [label, marker] of REQUIRED)
  if (!out.includes(marker)) fail(`generated SKILL.md is missing its ${label} (marker: ${JSON.stringify(marker)}). Check modules/ and the HEADER in this script; nothing was written.`);
if (out.indexOf("Layer 4 — Mandatory Self-Audit Gate") < out.indexOf("## Routing Table"))
  fail("generated SKILL.md has the audit gate before the routing table — module order is broken; nothing was written.");


// ---------------------------------------------------------------------------
// Standard Agent Skills: skills/<name>/SKILL.md, generated from the same
// modules. Each skill is independently loadable; temper (orchestrator) routes
// to the temper-* skills, temper-audit always loads last.
// ---------------------------------------------------------------------------
function skillFrontmatter(name, description) {
  return `---
name: ${name}
description: "${description}"
license: MIT
metadata:
  version: "${VERSION}"
---`;
}
const GENERATED = "<!-- Generated from modules/ by scripts/build-skill.mjs — edit modules/, not this file. -->";

const ORCHESTRATOR = `${GENERATED}

# Temper

**Taste is a system, not a vibe.**

Wake phrase: **"Boot Temper."** (also: "temper mode on"). This is the orchestrator skill: it routes the task to the temper-* skills below and enforces the pipeline. Load only the skills the task needs — never all of them by default. \`temper-audit\` always loads last, before delivery. Never deliver without it.

## Routing — which temper-* skills to load

| Task type | Load | Skip |
|---|---|---|
| Landing page / marketing site | temper-interrogation · temper-ui-taste · temper-motion · temper-copywriting · temper-audit | temper-app-states |
| Dashboard / tool / app | temper-interrogation · temper-ui-taste · temper-motion · temper-app-states · temper-audit | temper-copywriting unless copy is in scope |
| Copy-only | temper-interrogation · temper-ui-taste · temper-copywriting · temper-audit | temper-motion · temper-app-states |
| Motion-only | temper-motion · temper-audit | the rest |
| Audit / Retheme existing product | all six temper-* skills | — |
| RTL / Persian surface | add temper-ui-taste · temper-copywriting to the row above | — |

## The 4-layer pipeline

| Layer | Skill(s) | Job |
|---|---|---|
| 1 Rapid Interrogation | temper-interrogation | Lock goal, reference, medium, Taste Dials |
| 2 Core Taste & Anti-Slop | temper-ui-taste (+ temper-copywriting for words) | Ban slop; art direction before code |
| 3 Motion & Tool Engineering | temper-motion · temper-app-states | Physics-based motion; real product states |
| 4 Mandatory Self-Audit Gate | temper-audit | 5-point inspection; fix before delivery |

Never skip Layer 2 to start coding. Never deliver without Layer 4.

## Taste Dials (locked in temper-interrogation, scale 1–5)

| Dial | 1 | 3 (default) | 5 |
|---|---|---|---|
| Minimalism | Dense, information-rich | Balanced density, clear grouping | Near-empty; one element owns the screen |
| Motion Intensity | State changes only | Staggered reveals + one signature moment | Motion is the product |
| Visual Boldness | Neutral, quiet, system-like | Distinct display type + one strong accent | Type as image, rule-breaking layout |

Quick Modes: Landing (Minimalism 3–4 · Motion 3–4 · Boldness 4–5) · Tool/Dashboard (2–3 · 1–2 · 2) · Copy-only (taste + copy + audit) · Audit/Retheme (dials inherited, logic untouched). "Just build it" → opinionated defaults stated in one line: \`Building with: [dials] — [one-line concept] · [signature move]\`.

## Delivery note (5 lines, after temper-audit passes)

\`\`\`
Dials: Minimalism X · Motion Y · Boldness Z
Concept: [one sentence]
Verified: [checks actually run — never claim a check not run]
Known limits: [honest gaps, or "none"]
Why this direction: [one strong sentence of point of view]
\`\`\`

Pure copywriting / short text-only deliverables omit the full note so the text copy-pastes cleanly. Any deviation from a hard ban is recorded here as \`Deviation: X because Y\` (see temper-ui-taste, Exceptions & Context).`;

const SUBSKILLS = [
  {
    name: "temper-interrogation", module: 0, title: "Temper — Rapid Interrogation & Taste Dials",
    description: "Locks the brief, Taste Dials (Minimalism, Motion Intensity, Visual Boldness 1-5), Quick Modes, and reference grammar before any design, build, or copy work. Use at the start of every Temper task, or when scope, audience, or direction is unclear.",
    when: "Load first, before generation. Siblings: temper-ui-taste (art direction), temper-motion, temper-app-states, temper-copywriting; temper-audit always last.",
    markers: ["Taste Dials", "Quick Modes", "Reference Extraction Protocol"],
  },
  {
    name: "temper-ui-taste", module: 1, title: "Temper — UI Taste & Anti-Slop Engine",
    description: "Sets art direction and bans generic UI slop: hard bans with stated-deviation exceptions, positive craft moves, type/color/grid, RTL and Persian typography, CSS logical properties. Use when designing or redesigning any interface, landing page, dashboard, or RTL surface.",
    when: "Load after temper-interrogation, before code. Siblings: temper-motion, temper-app-states, temper-copywriting; temper-audit always last.",
    markers: ["Hard bans", "Exceptions & context", "ms-*", "RTL"],
  },
  {
    name: "temper-motion", module: 2, title: "Temper — Motion Craft",
    description: "Physics-based motion craft: named easing, springs, duration bands, stagger, GPU-composited transform/opacity only, mandatory prefers-reduced-motion. Use when animating interfaces, transitions, reveals, or micro-interactions, or reviewing motion quality and performance.",
    when: "Load for any animation work; skip on copy-only tasks. Siblings: temper-ui-taste, temper-app-states; temper-audit always last.",
    markers: ["prefers-reduced-motion", "transform", "width"],
  },
  {
    name: "temper-app-states", module: 3, title: "Temper — App & Tool Engineering",
    description: "Builds complete interactive tools: empty/loading/error/success states, keyboard accessibility, responsive checks, zero dead buttons, honest labeled demo data, RTL logical properties. Use for dashboards, apps, tools, forms, and any stateful interface.",
    when: "Load for dashboards/tools/apps; skip on pure landing or copy tasks. Siblings: temper-ui-taste, temper-motion; temper-audit always last.",
    markers: ["four states", "dead buttons", "ms-*"],
  },
  {
    name: "temper-copywriting", module: 4, title: "Temper — Human Copywriting",
    description: "Writes human, concrete copy and bans cliches: headlines, CTAs, microcopy, error messages, multilingual and Persian/RTL copy. Use for landing copy, product copy, marketing text, or rewriting generic AI-sounding text into plain human words.",
    when: "Load whenever words ship; skip only when copy is out of scope. Siblings: temper-ui-taste, temper-interrogation; temper-audit always last.",
    markers: ["Banned copy list", "Multilingual"],
  },
  {
    name: "temper-audit", module: 5, title: "Temper — Mandatory Self-Audit Gate",
    description: "Mandatory final Self-Audit Gate: silent 5-point pass/fail inspection (anti-slop, typography, motion physics, completeness, human copy), competitor-logo test, delivery note. Use last, before delivering any design, motion, app, or copy work. Never skip.",
    when: "Always loads last, immediately before delivery, after every other temper-* skill. Fix violations before delivering; never apologize for them after.",
    markers: ["5-point inspection", "competitor", "Delivery note", "canonical banned list"],
  },
];

const outputs = [{ rel: "SKILL.md", content: out }];
outputs.push({
  rel: "skills/temper/SKILL.md",
  content: skillFrontmatter("temper",
    "Temper orchestrator: craft and anti-slop system routing design, motion, app, and copy work to the temper-* skills, with Taste Dials and a mandatory audit gate. Use when the user says 'Boot Temper.' or asks to design, build, animate, audit/retheme, or write copy where quality matters. DO NOT USE FOR pure backend logic, database migrations, DevOps, API plumbing, or unit tests with no UI, motion, or user-facing copy.")
    + "\n\n" + ORCHESTRATOR + "\n",
  markers: ["name: temper", "temper-audit", "Boot Temper.", "DO NOT USE FOR", "Taste Dials"],
});
const SKILL_BY_MODULE = ["temper-interrogation", "temper-ui-taste", "temper-motion", "temper-app-states", "temper-copywriting", "temper-audit"];
for (const s of SUBSKILLS) {
  let body = moduleBody(MODULES[s.module][0]);
  SKILL_BY_MODULE.forEach((name, i) => {
    body = body.replace(new RegExp(`\\b[Mm]odule 0${i + 1}\\b`, "g"), "`" + name + "`");
  });
  const content = skillFrontmatter(s.name, s.description) + "\n\n" + GENERATED
    + `\n\n# ${s.title}\n\n**When to load:** ${s.when}\n\n---\n\n` + body + "\n";
  outputs.push({ rel: `skills/${s.name}/SKILL.md`, content, markers: [`name: ${s.name}`, `version: "${VERSION}"`, ...s.markers] });
}

// Validate every generated skill before anything touches disk.
for (const o of outputs) {
  for (const marker of o.markers ?? [])
    if (!o.content.includes(marker))
      fail(`generated ${o.rel} is missing marker ${JSON.stringify(marker)}. Check modules/ and the skill config in this script; nothing was written.`);
  const desc = o.content.match(/^description: "(.+)"$/m)?.[1] ?? "";
  if (o.rel.startsWith("skills/") && (desc.length < 80 || desc.length > 420))
    fail(`generated ${o.rel} description is ${desc.length} chars — keep it crisp (80–420) so agents can route on it; nothing was written.`);
}

let stale = [];
for (const o of outputs) {
  const abs = join(root, o.rel);
  if (checkOnly) {
    if (!existsSync(abs) || readFileSync(abs, "utf8") !== o.content) stale.push(o.rel);
  } else {
    try { mkdirSync(dirname(abs), { recursive: true }); writeFileSync(abs, o.content); }
    catch (e) { fail(`cannot write ${o.rel} (${e.message}).`); }
    console.log(`${o.rel} generated (v${VERSION}, ${o.content.length} chars, ~${Math.round(o.content.length / 4)} tokens at chars/4).`);
  }
}
if (checkOnly) {
  if (stale.length)
    fail(`stale generated file(s): ${stale.join(", ")} — run: node scripts/build-skill.mjs`);
  console.log(`All ${outputs.length} generated files up to date (v${VERSION}): SKILL.md + skills/*/SKILL.md.`);
}
