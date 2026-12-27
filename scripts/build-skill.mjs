#!/usr/bin/env node
// Compiles SKILL.md from modules/01–06. Node built-ins only, zero dependencies.
// modules/ is the single source of truth. Never hand-edit SKILL.md.
// Usage: node scripts/build-skill.mjs [--check]
//   (no flag)  regenerate SKILL.md from modules/
//   --check    verify SKILL.md is up to date; write nothing, exit 1 if stale
// Version comes from package.json — bump it there, never here.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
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

const skillPath = join(root, "SKILL.md");
if (checkOnly) {
  if (!existsSync(skillPath)) fail("SKILL.md does not exist — run: node scripts/build-skill.mjs");
  if (readFileSync(skillPath, "utf8") !== out)
    fail("SKILL.md is stale (modules/ or package.json changed since the last build) — run: node scripts/build-skill.mjs");
  console.log(`SKILL.md is up to date (v${VERSION}, ${out.length} chars, ~${Math.round(out.length / 4)} tokens at chars/4).`);
} else {
  try { writeFileSync(skillPath, out); }
  catch (e) { fail(`cannot write SKILL.md (${e.message}).`); }
  console.log(`SKILL.md generated from ${MODULES.length} modules (v${VERSION}, ${out.length} chars, ~${Math.round(out.length / 4)} tokens at chars/4).`);
}
