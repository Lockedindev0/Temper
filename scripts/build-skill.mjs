#!/usr/bin/env node
// Compiles SKILL.md from modules/01–06. Node built-ins only, zero dependencies.
// modules/ is the single source of truth. Never hand-edit SKILL.md.
// Usage: node scripts/build-skill.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const VERSION = "1.3.0";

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
  const lines = readFileSync(join(root, relPath), "utf8").split("\n");
  let i = 0;
  while (i < lines.length && (lines[i].startsWith("# ") || lines[i].startsWith(">") || lines[i].trim() === "")) i++;
  return lines.slice(i).join("\n").trim();
}

const sections = MODULES.map(([rel, heading]) => `## ${heading}\n\n${moduleBody(rel)}`);
const out = FRONTMATTER + "\n\n" + [HEADER, ...sections].join("\n\n---\n\n") + "\n";

writeFileSync(join(root, "SKILL.md"), out);
console.log(`SKILL.md generated from ${MODULES.length} modules (${out.length} chars, ~${Math.round(out.length / 4)} tokens at chars/4).`);
