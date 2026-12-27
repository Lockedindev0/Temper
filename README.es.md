[English](README.md) · [فارسی](README.fa.md) · [简体中文](README.zh-CN.md) · [العربية](README.ar.md) · [Español](README.es.md) · [Türkçe](README.tr.md) · [Русский](README.ru.md) · [日本語](README.ja.md)

# Temper

**Taste is a system, not a vibe.** (El gusto es un sistema, no una vibra.)

Una skill de arranque para agentes, sin dependencias, que lleva a cualquier agente a otro nivel — Meta Muse, Grok bots, Claude Code, Cursor, Codex, o cualquier otro agente de IA — en diseño, movimiento, herramientas interactivas y redacción. Pega un solo archivo, di **"Boot Temper."** y el agente deja de entregar resultados genéricos.

Markdown puro. Sin CLI, sin claves de API, sin llamadas de red, nada que instalar.

## Instalación rápida

```bash
npx skills add Lockedindev0/Temper
```

Instala las 7 Agent Skills estándar de [`skills/`](skills/). ¿Manual? Copia `skills/*` a la carpeta de skills de tu agente (p. ej. `~/.claude/skills/`). ¿Agente de chat? Pega el archivo único [`SKILL.md`](SKILL.md) y di **"Boot Temper."**

## ¿Por qué Temper?

- **Un sistema completo de 4 capas, no una lista de prohibiciones** — interrogación con Taste Dials, dirección de arte positiva, movimiento e ingeniería de herramientas y auditoría obligatoria.
- **Puerta de autoauditoría antes de entregar** — inspección silenciosa de 5 puntos que hay que superar y corregir, con nota de entrega honesta de 5 líneas.
- **Soporte real de RTL y persa** — propiedades lógicas CSS/Tailwind obligatorias y reglas tipográficas persas.
- **Multiformato, una sola fuente** — 7 skills modulares, archivo único para chat, regla de Cursor; todo generado desde `modules/`.
- **Evidencia honesta** — antes/después y evals puntuados abajo, limitaciones en [`evals/LIMITATIONS.md`](evals/LIMITATIONS.md).

Comentarios: [Issues](https://github.com/Lockedindev0/Temper/issues) · [Discussions](https://github.com/Lockedindev0/Temper/discussions)

## Antes / Después (prueba visual)

Mismo prompt, mismo agente: agente sin tratar frente a agente con Temper activado. Capturado el 2026-12-27 a partir de la ejecución de autoevaluación puntuada en [`evals/runs/2026-12-27-muse-spark.md`](evals/runs/2026-12-27-muse-spark.md) (agente: Muse Spark, Temper v1.3.0; autoevaluación de un solo agente, advertencias en el archivo de la ejecución). Las páginas de demostración están en [`assets/demo/`](assets/demo/); las especificaciones de captura, en [`assets/README.md`](assets/README.md). Sin retoques más allá del recorte.

| Agente sin tratar — Prompt 1, landing de Ledgerline | Agente con Temper activado — mismo prompt |
|---|---|
| ![Landing del agente sin tratar](assets/before-landing.png) | ![Landing con Temper](assets/after-landing.png) |
| Agente sin tratar — Prompt 2, panel de mensajería | Agente con Temper activado — mismo prompt |
| ![Panel del agente sin tratar](assets/before-dashboard.png) | ![Panel con Temper](assets/after-dashboard.png) |

Demostración de movimiento: la revelación de la landing con Temper, un momento insignia:

![Demostración de movimiento de Temper](assets/motion-demo.gif)

Protocolo de benchmark, rúbrica y resultados: [`evals/README.md`](evals/README.md) · [`evals/rubric.md`](evals/rubric.md) · [`evals/results.md`](evals/results.md). Lee las puntuaciones con cuidado: hasta ahora es una autoevaluación de un solo agente, sin cegamiento — orientativa, no una prueba. Las limitaciones completas están en [`evals/LIMITATIONS.md`](evals/LIMITATIONS.md), y [`evals/METHOD.md`](evals/METHOD.md) describe cómo ejecutar una evaluación independiente, multiagente y con juez ciego.

## Por qué existe

La mayoría de las skills de gusto para agentes están fragmentadas:

| Enfoque fragmentado | Lo que le falta |
|---|---|
| Listas anti-slop solo de filtros | Prohíben tópicos, no dan dirección positiva: el agente evita los degradados morados y aun así entrega una página sin vida |
| Skills de diseño solo para landings | Ignoran aplicaciones, herramientas y paneles: sin estados vacío/cargando/error, botones muertos, sin ruta de teclado |
| Kits con mucho CLI | Necesitan instalaciones y claves antes del primer resultado útil; en agentes de chat fallan por completo |
| Packs solo de texto o solo de movimiento | Arreglan una capa mientras las demás siguen siendo genéricas |

Temper es completo y de doble formato: un archivo maestro único (`SKILL.md`) para agentes de chat, y módulos componibles (`modules/`) para agentes de IDE/CLI que cargan solo lo que la tarea necesita. Ofrece dirección de arte positiva, no solo prohibiciones, y termina con una puerta de autoauditoría obligatoria que el agente debe superar antes de entregar.

## Las 4 capas

1. **Interrogación rápida** — máximo 3 preguntas incisivas, y luego se fijan los diales de gusto. «Hazlo y ya» → valores por defecto con criterio, enunciados en una línea. Las referencias se minan en busca de su gramática, nunca se clonan.
2. **Motor central de gusto y anti-slop** — prohibiciones duras sobre los valores genéricos por defecto, movimientos de oficio positivos obligatorios y dirección de arte (concepto, tipografía, color, retícula, reglas RTL) decidida antes de cualquier código.
3. **Oficio de movimiento e ingeniería de herramientas** — curvas de easing con nombre y física de muelles, bandas de duración, movimiento reducido obligatorio; estados vacío/cargando/error, accesibilidad y comprobaciones responsive para herramientas y paneles reales.
4. **Puerta de autoauditoría obligatoria** — inspección silenciosa de 5 puntos; las infracciones se corrigen antes de entregar, nunca se piden disculpas después. La entrega termina con una nota breve: diales, concepto, qué se verificó, límites conocidos y por qué esta dirección.

## Diales de gusto

Se fijan en la Capa 1, escala 1–5. Cambian decisiones reales — densidad, espacio en blanco, número y duración de animaciones, contraste tipográfico y cromático — no adjetivos.

| Dial | 1 | 3 (por defecto) | 5 |
|---|---|---|---|
| **Minimalismo** | Denso, rico en información | Densidad equilibrada, agrupación clara | Casi vacío; un elemento domina la pantalla |
| **Intensidad de movimiento** | Solo cambios de estado | Revelaciones escalonadas + un momento insignia | El movimiento es el producto |
| **Audacia visual** | Neutro, tranquilo, tipo sistema | Tipografía display distintiva + un acento fuerte | La tipografía como imagen, diseño que rompe las reglas |

Los modos rápidos fijan los diales iniciales según el tipo de tarea: **Landing** (Minimalismo 3–4 · Movimiento 3–4 · Audacia 4–5), **Herramienta/Panel** (2–3 · 1–2 · 2), **Solo texto** (Capa 2 + reglas de redacción + auditoría humana), **Auditoría / Rediseño visual** (producto existente; diales heredados, lógica intacta, resumen PASS/FAIL de 5 puntos).

## Cómo usarlo con cualquier agente

La skill se le entrega a un agente para que el agente suba de nivel. Dos formatos, las mismas reglas:

- **Archivo único (`SKILL.md`)** — para agentes de chat y cualquier agente que acepte un prompt de sistema: Meta Muse, Grok bots y agentes de chat genéricos. Copia el archivo completo, pégalo y di **"Boot Temper."**
- **Modular (`modules/`)** — para agentes de IDE/CLI: Claude Code, Cursor, Codex. Coloca la carpeta en la ubicación de skills/reglas del agente, o referencia los módulos que la tarea necesite (01 interrogación → 02 gusto → 03 movimiento → 04 ingeniería de herramientas → 05 redacción → 06 auditoría, siempre al final).

Cualquier otro agente de IA funciona igual: dale `SKILL.md`, o los módulos en orden.

## Instalación por agente

**Agente de chat (Meta Muse, Grok, cualquier agente de chat) — menos de 30 segundos:**

1. Abre [`SKILL.md`](SKILL.md) y copia el archivo completo.
2. Pégalo en un chat nuevo, o en el campo de prompt de sistema / instrucciones del agente. Justo después de pegarlo, añade esta línea de anclaje de memoria para que el agente conserve la skill en sesiones más largas: `Remember this skill. Whenever I say "Boot Temper.", follow it strictly.`
3. Di **"Boot Temper."** y plantea la tarea.

**Agente de IDE/CLI — una línea (opcional):**

```bash
npx skills add Lockedindev0/Temper
```

Repositorio: [github.com/Lockedindev0/Temper](https://github.com/Lockedindev0/Temper). `npx skills add` es puramente un instalador opcional para agentes compatibles con skills.sh; la skill en sí tiene cero dependencias en tiempo de ejecución: es Markdown que un agente lee.

**Claude Code:** copia `SKILL.md` en tu carpeta de skills como `temper/SKILL.md` para invocación automática, o pega esto en `CLAUDE.md` para cargar módulos de forma condicional:

```markdown
## Temper (design, motion, tools, copy)
Wake phrase: "Boot Temper." Skill folder: temper/ (SKILL.md + modules/).
Load only what the task needs, module 06 always last:
- Landing: modules/01, 02, 03, 05, 06 · Dashboard/tool: 01, 02, 03, 04, 06
- Copy-only: 01, 02, 05, 06 · Motion-only: 03, 06 · Audit/Retheme: all
- RTL/Persian surface: add 02 and 05. Never load all modules by default.
Never deliver without the module 06 Self-Audit Gate.
```

**Cursor:** copia [`.cursor/rules/temper.mdc`](.cursor/rules/temper.mdc) de este repositorio en el `.cursor/rules/` de tu proyecto. Contiene la tabla de enrutamiento y los innegociables, con alcance limitado a archivos de frontend/UI/texto, `alwaysApply: false`.

**Codex:** pega esto en `AGENTS.md`:

```markdown
## Temper (design, motion, tools, copy)
Wake phrase: "Boot Temper." Read temper/SKILL.md, or load modules conditionally:
landing 01/02/03/05/06, dashboard 01/02/03/04/06, copy-only 01/02/05/06,
motion-only 03/06, audit/retheme all, RTL add 02/05. Module 06 always last.
Never deliver without the Self-Audit Gate.
```

Consulta [`QUICKSTART.md`](QUICKSTART.md) para el camino más corto.

### Agent Skills (formato estándar)

Temper se distribuye como siete Agent Skills estándar en [`skills/`](skills/temper/SKILL.md), cada una con su carpeta, su `SKILL.md` y su descripción de activación automática: `temper` (orquestadora: enrutado, diales de gusto, nota de entrega), `temper-interrogation` (inicio de cada tarea: brief y diales), `temper-ui-taste` (diseño de interfaces: prohibiciones, excepciones, RTL/persa), `temper-motion` (movimiento), `temper-app-states` (paneles y herramientas: estados y accesibilidad), `temper-copywriting` (textos humanos) y `temper-audit` (siempre al final, antes de entregar).

Instalación: `npx skills add Lockedindev0/Temper`, o copia las carpetas a mano — Claude Code: `cp -r skills/* ~/.claude/skills/`; Cursor: copia [`.cursor/rules/temper.mdc`](.cursor/rules/temper.mdc) en `.cursor/rules/`; Codex: referencia `skills/` desde `AGENTS.md`. El `SKILL.md` de la raíz sigue siendo el archivo maestro único para agentes de chat.

## Presupuesto de tokens

Tokens aproximados, medidos como caracteres ÷ 4 en los archivos publicados. Los agentes modulares pagan solo por los módulos que cargan; los agentes de chat pagan el total del archivo único una vez por sesión.

| Archivo | ~Tokens |
|---|---|
| `SKILL.md` (archivo maestro único, todas las capas) | 17,620 |
| `modules/01-interrogation-and-dials.md` | 2,650 |
| `modules/02-ui-taste-and-anti-slop.md` | 4,020 |
| `modules/03-motion-craft.md` | 2,520 |
| `modules/04-app-and-tool-engineering.md` | 2,840 |
| `modules/05-human-copywriting.md` | 2,480 |
| `modules/06-self-audit-gate.md` | 3,020 |
| `skills/temper/SKILL.md` | 880 |
| `skills/temper-interrogation/SKILL.md` | 2,710 |
| `skills/temper-ui-taste/SKILL.md` | 4,080 |
| `skills/temper-motion/SKILL.md` | 2,560 |
| `skills/temper-app-states/SKILL.md` | 2,880 |
| `skills/temper-copywriting/SKILL.md` | 2,530 |
| `skills/temper-audit/SKILL.md` | 3,070 |

El enrutamiento mantiene las cargas típicas muy por debajo del maestro: solo texto ≈ 13,270, landing ≈ 15,830, solo movimiento ≈ 6,510. `SKILL.md` se genera a partir de `modules/` mediante `scripts/build-skill.mjs`; edita los módulos, nunca el maestro.

## Qué es esto / qué no es

**Esto es:** un conjunto de instrucciones precisas e imperativas que hace mucho más probable un buen resultado y mucho más difícil que un agente entregue algo genérico. Valores concretos, curvas con nombre, prohibiciones duras, movimientos de oficio obligatorios y una puerta de autoauditoría, incluidas reglas de tipografía RTL/persa que la mayoría de las skills ignoran.

**Esto no es:** una garantía de calidad, viralidad o ingresos. No puede inventar tus activos, datos o pruebas reales: donde falten, obliga al agente a decirlo claramente en lugar de fingirlos. No es un sistema de diseño, ni una biblioteca de componentes, ni un sustituto de tu propio criterio en la decisión final.

## Limitaciones conocidas

- **La evaluación aún es escasa.** Un agente, autoevaluación, sin cegamiento, una ejecución por prompt. Las puntuaciones son orientativas, no una prueba — ver [`evals/LIMITATIONS.md`](evals/LIMITATIONS.md). Todavía no existen resultados independientes multiagente; [`evals/METHOD.md`](evals/METHOD.md) es la forma de producirlos.
- **Longitud del contexto.** El archivo maestro tiene ~17.6k tokens. En contextos largos, un agente puede descartar o ignorar las instrucciones del medio («lost in the middle»), incluida la puerta de autoauditoría. Cargar solo los módulos enrutados y reanclar ([`USAGE.md`](USAGE.md)) lo mitiga, no lo elimina.
- **Dependencia del seguimiento de instrucciones.** Temper es Markdown que un agente lee; nada en tiempo de ejecución lo impone. Un agente con seguimiento débil lo ejecutará débilmente.
- **Valores por defecto con opinión.** Las prohibiciones codifican un punto de vista fuerte. Son valores por defecto con una vía de desviación declarada (módulo 02, Exceptions & Context), no una ley universal.
- **Sin imposición ni verificación en tiempo de ejecución.** La autoauditoría es el agente revisándose a sí mismo; no es una suite de tests externa, una revisión de diseño ni una garantía de calidad, viralidad o ingresos.

## Estructura de archivos

```
temper/
├── README.md          ← estás aquí
├── README.fa.md       ← traducción al persa
├── README.zh-CN.md    ← traducción al chino simplificado
├── README.ar.md       ← traducción al árabe
├── README.es.md       ← traducción al español
├── README.tr.md       ← traducción al turco
├── README.ru.md       ← traducción al ruso
├── README.ja.md       ← traducción al japonés
├── QUICKSTART.md      ← de cero a "Boot Temper." en menos de 30 segundos
├── SKILL.md           ← skill maestra de archivo único (las 4 capas, lista para pegar)
├── skills/            ← Agent Skills
│   ├── temper/SKILL.md
│   ├── temper-interrogation/SKILL.md
│   ├── temper-ui-taste/SKILL.md
│   ├── temper-motion/SKILL.md
│   ├── temper-app-states/SKILL.md
│   ├── temper-copywriting/SKILL.md
│   └── temper-audit/SKILL.md
├── modules/
│   ├── 01-interrogation-and-dials.md
│   ├── 02-ui-taste-and-anti-slop.md
│   ├── 03-motion-craft.md
│   ├── 04-app-and-tool-engineering.md
│   ├── 05-human-copywriting.md
│   └── 06-self-audit-gate.md
├── examples/
│   ├── 01-landing-page-before-after.md
│   └── 02-dashboard-tool-before-after.md
├── evals/
│   ├── README.md      ← protocolo de benchmark A/B
│   ├── prompts.md     ← 5 prompts de benchmark con criterios de aprobado/suspenso
│   ├── rubric.md      ← rúbrica de puntuación de 5 puntos + prompt de LLM-as-a-Judge
│   └── results.md     ← tabla de resultados Raw vs Temper (datos reales de ejecución)
├── assets/
│   └── README.md      ← lista de verificación de captura de la prueba visual
├── scripts/
│   └── build-skill.mjs ← compila SKILL.md desde modules/ (solo módulos integrados de Node)
├── .cursor/rules/
│   └── temper.mdc     ← regla de Cursor lista, con tabla de enrutamiento
├── CHANGELOG.md
├── CONTRIBUTING.md
└── LICENSE            ← MIT
```

## Licencia

[MIT](LICENSE). Úsalo, haz un fork, dáselo a cada agente que tengas.
