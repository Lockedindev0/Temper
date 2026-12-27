[English](README.md) · [فارسی](README.fa.md) · [简体中文](README.zh-CN.md) · [العربية](README.ar.md) · [Español](README.es.md) · [Türkçe](README.tr.md) · [Русский](README.ru.md) · [日本語](README.ja.md)

# Temper

**Taste is a system, not a vibe.**（品味是一套系统，而不是一种感觉。）

一个零依赖的智能体启动技能，能全面提升任何智能体的能力——Meta Muse、Grok bots、Claude Code、Cursor、Codex，或任何其他 AI 智能体——涵盖设计、动效、交互工具和文案写作。粘贴一个文件，说一句 **"Boot Temper."**，智能体就不再交付千篇一律的产出。

纯 Markdown。没有 CLI，没有 API 密钥，没有网络请求，无需安装任何东西。

## 快速安装

```bash
npx skills add Lockedindev0/Temper
```

安装 [`skills/`](skills/) 下的 7 个标准 Agent Skills。手动安装：将 `skills/*` 复制到智能体的技能文件夹（如 `~/.claude/skills/`）。聊天智能体：粘贴单文件 [`SKILL.md`](SKILL.md) 并说 **"Boot Temper."**

## 为什么选择 Temper？

- **完整的四层系统，而非禁用清单** — 带 Taste Dials 的需求澄清、正向美术方向、动效与工具工程、强制审计，依次执行。
- **交付前强制自检** — 静默五点通过/失败检查，必须修复后才能交付，并输出诚实的五行交付说明。
- **真正的 RTL 与波斯语支持** — 强制 CSS/Tailwind 逻辑属性与波斯语排版规则。
- **多格式、单一事实源** — 7 个模块化技能、聊天用单文件、Cursor 规则，全部由 `modules/` 生成。
- **诚实的证据** — 下方前后对比与评分评估，局限性见 [`evals/LIMITATIONS.md`](evals/LIMITATIONS.md)。

反馈：[Issues](https://github.com/Lockedindev0/Temper/issues) · [Discussions](https://github.com/Lockedindev0/Temper/discussions)

## 前后对比（视觉证据）

相同的提示词，同一个智能体——原始智能体 vs. 已启动 Temper 的智能体。截取于 2026-12-27，来自 [`evals/runs/2026-12-27-muse-spark.md`](evals/runs/2026-12-27-muse-spark.md) 中的评分自评运行（智能体：Muse Spark，Temper v1.3.0；单智能体自评，注意事项见运行文件）。演示页面位于 [`assets/demo/`](assets/demo/)；截图规范见 [`assets/README.md`](assets/README.md)。除裁剪外未做任何修饰。

| 原始智能体 — 提示词 1，Ledgerline 落地页 | 已启动 Temper 的智能体 — 相同提示词 |
|---|---|
| ![原始智能体落地页](assets/before-landing.png) | ![Temper 落地页](assets/after-landing.png) |
| 原始智能体 — 提示词 2，快递仪表盘 | 已启动 Temper 的智能体 — 相同提示词 |
| ![原始智能体仪表盘](assets/before-dashboard.png) | ![Temper 仪表盘](assets/after-dashboard.png) |

动效演示——Temper 落地页的呈现效果，一个标志性时刻：

![Temper 动效演示](assets/motion-demo.gif)

基准测试协议、评分标准和结果：[`evals/README.md`](evals/README.md) · [`evals/rubric.md`](evals/rubric.md) · [`evals/results.md`](evals/results.md)。 请谨慎看待分数：目前这只是一次单智能体、非盲测的自我评估——只能指示方向，不能作为证明。完整说明见 [`evals/LIMITATIONS.md`](evals/LIMITATIONS.md)；[`evals/METHOD.md`](evals/METHOD.md) 说明如何做独立、多智能体、盲判的评估。

## 为什么做这个

大多数面向智能体的品味技能都是碎片化的：

| 碎片化做法 | 缺失了什么 |
|---|---|
| 仅靠过滤的反平庸清单 | 禁止俗套，却不给出正向方向——智能体避开了紫色渐变，交付的页面依然毫无生气 |
| 只做落地页的设计技能 | 忽略应用、工具和仪表盘：没有空状态/加载/错误状态，按钮点了没反应，没有键盘操作路径 |
| 重 CLI 的工具包 | 在产出第一个有用结果之前就要安装和配置密钥；在聊天智能体中完全无法使用 |
| 只做文案或只做动效的包 | 修好一层，其他层依然千篇一律 |

Temper 是完整且双格式的：一个单文件主技能（`SKILL.md`）供聊天智能体使用，一套可组合的模块（`modules/`）供 IDE/CLI 智能体只加载任务所需的部分。它给出正向的艺术指导，而不只是禁令——并以一道强制性的自审关卡收尾，智能体必须通过后才能交付。

## 4 个层级

1. **快速追问** — 最多 3 个犀利的问题，然后锁定品味旋钮。“直接做吧”→ 采用有主见的默认值，并用一句话说明。参考资料是用来提炼其语法规则的，绝不照搬克隆。
2. **核心品味与反平庸引擎** — 对千篇一律的默认做法下达硬性禁令，要求正向的工艺动作，并在写任何代码之前就定好艺术指导（概念、字体、色彩、网格、RTL 规则）。
3. **动效工艺与工具工程** — 命名的缓动曲线和弹簧物理、时长区间、强制的减少动效支持；为真实的工具和仪表盘准备空状态/加载/错误状态、无障碍和响应式检查。
4. **强制自审关卡** — 静默的 5 点检查；违规在交付前修复，绝不在交付后道歉。交付以一则简短说明收尾：旋钮设置、概念、已验证的内容、已知限制，以及选择这一方向的理由。

## 品味旋钮

在第 1 层锁定，刻度 1–5。它们改变的是真实决策——密度、留白、动画的数量和时长、字体与色彩对比度——而不是形容词。

| 旋钮 | 1 | 3（默认） | 5 |
|---|---|---|---|
| **极简主义** | 密集、信息丰富 | 密度均衡、分组清晰 | 近乎空白；一个元素占据整个屏幕 |
| **动效强度** | 仅状态变化 | 交错呈现 + 一个标志性时刻 | 动效本身就是产品 |
| **视觉大胆度** | 中性、安静、系统化 | 独特的展示字体 + 一个强烈的强调色 | 字体即图像、打破规则的布局 |

快速模式按任务类型设定起始旋钮：**落地页**（极简主义 3–4 · 动效 3–4 · 大胆度 4–5）、**工具/仪表盘**（2–3 · 1–2 · 2）、**纯文案**（第 2 层 + 文案规则 + 人工化审查）、**审查 / 换肤**（针对现有产品；继承旋钮、不动逻辑、给出 5 点 PASS/FAIL 摘要）。

## 如何与任何智能体配合使用

这个技能是交给智能体的，目的是让智能体升级。两种格式，同一套规则：

- **单文件（`SKILL.md`）** — 适用于聊天智能体和任何接受系统提示词的智能体：Meta Muse、Grok bots 以及通用聊天智能体。复制整个文件，粘贴进去，说一句 **"Boot Temper."**
- **模块化（`modules/`）** — 适用于 IDE/CLI 智能体：Claude Code、Cursor、Codex。把文件夹放入智能体的技能/规则位置，或引用任务所需的模块（01 追问 → 02 品味 → 03 动效 → 04 工具工程 → 05 文案 → 06 审查，永远最后）。

任何其他 AI 智能体都以同样方式工作：把 `SKILL.md` 交给它，或按顺序给出各模块。

## 按智能体安装

**聊天智能体（Meta Muse、Grok、任何聊天智能体）— 30 秒以内：**

1. 打开 [`SKILL.md`](SKILL.md) 并复制整个文件。
2. 将其粘贴到一个新聊天中，或粘贴到智能体的系统提示词 / 指令字段中。粘贴后立即加上这行记忆锚点，让智能体在更长的会话中保留该技能：`Remember this skill. Whenever I say "Boot Temper.", follow it strictly.`
3. 说一句 **"Boot Temper."**，然后给出任务。

**IDE/CLI 智能体 — 一行命令（可选）：**

```bash
npx skills add Lockedindev0/Temper
```

仓库：[github.com/Lockedindev0/Temper](https://github.com/Lockedindev0/Temper)。`npx skills add` 纯粹是为支持 skills.sh 的智能体提供的可选安装器；技能本身零运行时依赖——它就是一份供智能体阅读的 Markdown。

**Claude Code：** 将 `SKILL.md` 复制到你的技能文件夹中，命名为 `temper/SKILL.md` 以实现自动调用；或将以下内容粘贴到 `CLAUDE.md` 中，以实现条件式模块加载：

```markdown
## Temper (design, motion, tools, copy)
Wake phrase: "Boot Temper." Skill folder: temper/ (SKILL.md + modules/).
Load only what the task needs, module 06 always last:
- Landing: modules/01, 02, 03, 05, 06 · Dashboard/tool: 01, 02, 03, 04, 06
- Copy-only: 01, 02, 05, 06 · Motion-only: 03, 06 · Audit/Retheme: all
- RTL/Persian surface: add 02 and 05. Never load all modules by default.
Never deliver without the module 06 Self-Audit Gate.
```

**Cursor：** 将本仓库中的 [`.cursor/rules/temper.mdc`](.cursor/rules/temper.mdc) 复制到你项目的 `.cursor/rules/` 中。它包含路由表和不可妥协的规则，作用范围限于前端/UI/文案文件，`alwaysApply: false`。

**Codex：** 将以下内容粘贴到 `AGENTS.md` 中：

```markdown
## Temper (design, motion, tools, copy)
Wake phrase: "Boot Temper." Read temper/SKILL.md, or load modules conditionally:
landing 01/02/03/05/06, dashboard 01/02/03/04/06, copy-only 01/02/05/06,
motion-only 03/06, audit/retheme all, RTL add 02/05. Module 06 always last.
Never deliver without the Self-Audit Gate.
```

最短路径见 [`QUICKSTART.md`](QUICKSTART.md)。

### Agent Skills（标准格式）

Temper 以七个标准 Agent Skills 的形式发布在 [`skills/`](skills/temper/SKILL.md) 下，每个技能都有自己的文件夹、`SKILL.md` 和自动触发描述：`temper`（协调器：路由、品味旋钮、交付说明）、`temper-interrogation`（每个任务的开始：简报与旋钮）、`temper-ui-taste`（界面设计：硬性禁令、例外、RTL/波斯语）、`temper-motion`（动效）、`temper-app-states`（仪表盘与工具：状态与无障碍）、`temper-copywriting`（人性化文案）、`temper-audit`（始终最后，交付前）。

安装：`npx skills add Lockedindev0/Temper`，或手动复制文件夹——Claude Code：`cp -r skills/* ~/.claude/skills/`；Cursor：将 [`.cursor/rules/temper.mdc`](.cursor/rules/temper.mdc) 复制到 `.cursor/rules/`；Codex：在 `AGENTS.md` 中引用 `skills/`。 根目录的 `SKILL.md` 仍是供聊天智能体使用的单文件主技能。

## Token 预算

近似 token 数，按已发布文件的字符数 ÷ 4 测算。模块化智能体只为其加载的模块付费；聊天智能体每个会话只需支付一次单文件总量。

| 文件 | ~Tokens |
|---|---|
| `SKILL.md`（单文件主技能，包含所有层级） | 17,620 |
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

路由让典型加载量远低于主文件：纯文案 ≈ 13,270，落地页 ≈ 15,830，纯动效 ≈ 6,510。`SKILL.md` 由 `scripts/build-skill.mjs` 从 `modules/` 生成；请编辑模块，永远不要编辑主文件。

## 这是什么 / 这不是什么

**这是什么：** 一套精确、命令式的指令，让智能体产出好结果的可能性大幅提升，交付平庸之作则难得多。具体数值、命名的曲线、硬性禁令、必需的工艺动作，以及一道自审关卡——包括大多数技能都会忽略的 RTL/波斯语排版规则。

**这不是什么：** 对质量、病毒式传播或收入的保证。它无法凭空创造你真实的素材、数据或证据——当这些缺失时，它会迫使智能体坦率说明，而不是造假。它不是设计系统，不是组件库，也不能替代你对最终决策的判断。

## 已知局限

- **评估目前还很薄弱。** 单个智能体、自我评估、非盲测、每个提示词只跑一次。分数只能指示方向，不能作为证明——见 [`evals/LIMITATIONS.md`](evals/LIMITATIONS.md)。独立的多智能体结果尚不存在；[`evals/METHOD.md`](evals/METHOD.md) 是产出这类结果的方法。
- **上下文长度。** 主文件约 17.6k tokens。在长上下文中，智能体可能丢弃或忽略中间的指令（“lost in the middle”），包括自审计门。只加载路由所需的模块并重新锚定（[`USAGE.md`](USAGE.md)）可以缓解，但不能消除。
- **依赖指令遵循能力。** Temper 是智能体阅读的 Markdown，运行时没有任何机制强制执行。指令遵循弱的智能体，执行效果也弱。
- **带立场的默认值。** 禁令编码了一种强烈的观点。它们是默认值，带有明示偏离的路径（模块 02 的 Exceptions & Context），不是普世定律。
- **没有运行时强制或验证。** 自审计是智能体检查自己；它不是外部测试套件、设计评审，也不保证质量、传播或收入。

## 文件结构

```
temper/
├── README.md          ← 你在这里
├── README.fa.md       ← 波斯语翻译
├── README.zh-CN.md    ← 简体中文翻译
├── README.ar.md       ← 阿拉伯语翻译
├── README.es.md       ← 西班牙语翻译
├── README.tr.md       ← 土耳其语翻译
├── README.ru.md       ← 俄语翻译
├── README.ja.md       ← 日语翻译
├── QUICKSTART.md      ← 30 秒内从零到 "Boot Temper."
├── SKILL.md           ← 单文件主技能（全部 4 个层级，可直接粘贴）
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
│   ├── README.md      ← A/B 基准测试协议
│   ├── prompts.md     ← 5 个带通过/失败标准的基准提示词
│   ├── rubric.md      ← 5 点评分标准 + LLM-as-a-Judge 提示词
│   └── results.md     ← 原始 vs Temper 结果表（真实运行数据）
├── assets/
│   └── README.md      ← 视觉证据截图清单
├── scripts/
│   └── build-skill.mjs ← 从 modules/ 编译 SKILL.md（仅用 Node 内置功能）
├── .cursor/rules/
│   └── temper.mdc     ← 现成的 Cursor 规则，含路由表
├── CHANGELOG.md
├── CONTRIBUTING.md
└── LICENSE            ← MIT
```

## 许可证

[MIT](LICENSE)。使用它，复刻它，把它交给你拥有的每一个智能体。
