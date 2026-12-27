[English](README.md) · [فارسی](README.fa.md) · [简体中文](README.zh-CN.md) · [العربية](README.ar.md) · [Español](README.es.md) · [Türkçe](README.tr.md) · [Русский](README.ru.md) · [日本語](README.ja.md)

# Temper

**Taste is a system, not a vibe.**（センスとはシステムであり、雰囲気ではない。）

依存関係ゼロのエージェント・ブートストラップ・スキル。Meta Muse、Grok bots、Claude Code、Cursor、Codex、あるいは他のあらゆる AI エージェントを、デザイン、モーション、インタラクティブツール、コピーライティングの各面でレベルアップさせます。ファイルを1つ貼り付け、**"Boot Temper."** と言うだけで、エージェントは汎用的な出力を出すのをやめます。

純粋な Markdown。CLI も、API キーも、ネットワーク呼び出しもなく、インストールするものは何もありません。

## クイックインストール

```bash
npx skills add Lockedindev0/Temper
```

[`skills/`](skills/) の標準 Agent Skills 7つをインストールします。手動の場合は `skills/*` をエージェントのスキルフォルダ（例：`~/.claude/skills/`）にコピーしてください。チャットエージェントは単一ファイル [`SKILL.md`](SKILL.md) を貼り付け、**"Boot Temper."** と言ってください。

## なぜ Temper か

- **禁止リストではなく完全な4層システム** — Taste Dials によるヒアリング、正のアートディレクション、モーションとツール工学、必須監査。
- **納品前の必須セルフ監査ゲート** — 合格と修正が必要な静かな5点チェックと、正直な5行の納品ノート。
- **本物の RTL・ペルシア語対応** — CSS/Tailwind 論理プロパティの強制とペルシア語タイポグラフィ規則。
- **マルチフォーマット、単一ソース** — 7つのモジュール型スキル、チャット用単一ファイル、Cursor ルール。すべて `modules/` から生成。
- **正直な証拠** — 以下のビフォーアフターとスコア付き eval、制限事項は [`evals/LIMITATIONS.md`](evals/LIMITATIONS.md)。

フィードバック：[Issues](https://github.com/Lockedindev0/Temper/issues) · [Discussions](https://github.com/Lockedindev0/Temper/discussions)

## ビフォー / アフター（視覚的な証拠）

同じプロンプト、同じエージェント——素のエージェント vs. Temper を起動したエージェント。2026-12-27 に、[`evals/runs/2026-12-27-muse-spark.md`](evals/runs/2026-12-27-muse-spark.md) のスコア付き自己評価ランから撮影（エージェント：Muse Spark、Temper v1.3.0；単一エージェントによる自己評価、注意点はランファイルに記載）。デモページは [`assets/demo/`](assets/demo/) に、撮影仕様は [`assets/README.md`](assets/README.md) にあります。トリミング以外のレタッチは一切していません。

| 素のエージェント — プロンプト1、Ledgerline ランディング | Temper 起動済みエージェント — 同じプロンプト |
|---|---|
| ![素のエージェントのランディング](assets/before-landing.png) | ![Temper のランディング](assets/after-landing.png) |
| 素のエージェント — プロンプト2、配送ダッシュボード | Temper 起動済みエージェント — 同じプロンプト |
| ![素のエージェントのダッシュボード](assets/before-dashboard.png) | ![Temper のダッシュボード](assets/after-dashboard.png) |

モーションデモ——Temper ランディングの出現、ひとつのシグネチャー・モーメント：

![Temper モーションデモ](assets/motion-demo.gif)

ベンチマークのプロトコル、ルーブリック、結果：[`evals/README.md`](evals/README.md) · [`evals/rubric.md`](evals/rubric.md) · [`evals/results.md`](evals/results.md)。 スコアは慎重に読んでください：現時点では単一エージェントによる非ブラインドの自己評価であり、方向を示すもので証明ではありません。完全な但し書きは [`evals/LIMITATIONS.md`](evals/LIMITATIONS.md) に、独立したマルチエージェント・ブラインド判定評価の方法は [`evals/METHOD.md`](evals/METHOD.md) にあります。

## なぜこれが必要か

エージェント向けのセンス系スキルのほとんどは断片的です：

| 断片的なアプローチ | 欠けているもの |
|---|---|
| フィルターのみのアンチスロップ・リスト | 決まり文句を禁じるだけで、ポジティブな方向性を与えない——エージェントは紫のグラデーションを避けても、生命のないページを出す |
| ランディングページ専用のデザインスキル | アプリ、ツール、ダッシュボードを無視する：空/読み込み/エラー状態がなく、ボタンは死んでいて、キーボード経路もない |
| CLI 重視のツールキット | 最初の有用な出力の前にインストールとキーが必要；チャットエージェントではまったく機能しない |
| コピー専用／モーション専用のパック | 1つのレイヤーだけを直し、他は汎用的なまま |

Temper は完全で、2つの形式を持ちます：チャットエージェント向けの単一ファイル版マスター（`SKILL.md`）と、タスクに必要なものだけを読み込む IDE/CLI エージェント向けの組み合わせ可能なモジュール（`modules/`）。禁止だけでなくポジティブなアートディレクションを与え、最後には、納品前にエージェントが必ず通過しなければならない必須の自己監査ゲートがあります。

## 4つのレイヤー

1. **高速ヒアリング** — 鋭い質問は最大3つ。その後、センス・ダイヤルを固定します。「とにかく作って」→ 主張のあるデフォルトを1行で明示。参考資料は文法を掘り出すために使い、決して複製しません。
2. **コア・センス＆アンチスロップ・エンジン** — 汎用的なデフォルトへの厳格な禁止、必須のポジティブなクラフト、コードを書く前に決めるアートディレクション（コンセプト、書体、色、グリッド、RTL ルール）。
3. **モーション・クラフト＆ツール・エンジニアリング** — 名前付きイージングカーブとスプリング物理、持続時間の帯域、必須のモーション低減対応；実在のツールやダッシュボード向けの空/読み込み/エラー状態、アクセシビリティ、レスポンシブ・チェック。
4. **必須の自己監査ゲート** — 静かな5項目チェック；違反は納品前に修正し、納品後に謝ることは決してありません。納品は短いメモで締めます：ダイヤル、コンセプト、検証したこと、既知の限界、そしてこの方向を選んだ理由。

## センス・ダイヤル

レイヤー1で固定、スケールは1–5。形容詞ではなく、実際の決定——密度、余白、アニメーションの数と持続時間、書体と色のコントラスト——を変えます。

| ダイヤル | 1 | 3（デフォルト） | 5 |
|---|---|---|---|
| **ミニマリズム** | 密で情報豊富 | バランスの取れた密度、明確なグループ化 | ほぼ空；1つの要素が画面を支配する |
| **モーション強度** | 状態変化のみ | 段階的な出現＋ひとつのシグネチャー・モーメント | モーションそのものがプロダクト |
| **視覚的な大胆さ** | ニュートラルで静か、システム的 | 個性的なディスプレイ書体＋ひとつの強いアクセント | 書体が画像になり、ルールを破るレイアウト |

クイックモードはタスクの種類ごとに開始ダイヤルを設定します：**ランディング**（ミニマリズム 3–4 · モーション 3–4 · 大胆さ 4–5）、**ツール/ダッシュボード**（2–3 · 1–2 · 2）、**コピー専用**（レイヤー2＋コピールール＋人間らしさの監査）、**監査 / リテーマ**（既存プロダクト；ダイヤルは継承、ロジックには触れず、5項目の PASS/FAIL サマリー）。

## あらゆるエージェントでの使い方

このスキルは、エージェントをレベルアップさせるためにエージェントへ渡すものです。2つの形式、同じルール：

- **単一ファイル（`SKILL.md`）** — チャットエージェントや、システムプロンプトを受け付けるあらゆるエージェント向け：Meta Muse、Grok bots、汎用チャットエージェント。ファイル全体をコピーして貼り付け、**"Boot Temper."** と言います。
- **モジュラー（`modules/`）** — IDE/CLI エージェント向け：Claude Code、Cursor、Codex。フォルダをエージェントのスキル／ルールの場所に入れるか、タスクに必要なモジュールを参照します（01 ヒアリング → 02 センス → 03 モーション → 04 ツール・エンジニアリング → 05 コピー → 06 監査、常に最後）。

他の AI エージェントも同じ方法で動作します：`SKILL.md` を渡すか、モジュールを順番に渡してください。

## エージェント別インストール

**チャットエージェント（Meta Muse、Grok、あらゆるチャットエージェント）— 30秒未満：**

1. [`SKILL.md`](SKILL.md) を開き、ファイル全体をコピーします。
2. 新しいチャット、またはエージェントのシステムプロンプト／指示フィールドに貼り付けます。貼り付け直後に、長いセッションでもエージェントがスキルを保持できるよう、このメモリー・アンカー行を追加します：`Remember this skill. Whenever I say "Boot Temper.", follow it strictly.`
3. **"Boot Temper."** と言って、タスクを与えます。

**IDE/CLI エージェント — 1行（任意）：**

```bash
npx skills add Lockedindev0/Temper
```

リポジトリ：[github.com/Lockedindev0/Temper](https://github.com/Lockedindev0/Temper)。`npx skills add` は skills.sh に対応したエージェント向けの純粋に任意のインストーラーです；スキル自体にランタイム依存はゼロ——エージェントが読む Markdown です。

**Claude Code：** 自動呼び出しのために `SKILL.md` をスキルフォルダへ `temper/SKILL.md` としてコピーするか、条件付きモジュール読み込みのために次を `CLAUDE.md` に貼り付けます：

```markdown
## Temper (design, motion, tools, copy)
Wake phrase: "Boot Temper." Skill folder: temper/ (SKILL.md + modules/).
Load only what the task needs, module 06 always last:
- Landing: modules/01, 02, 03, 05, 06 · Dashboard/tool: 01, 02, 03, 04, 06
- Copy-only: 01, 02, 05, 06 · Motion-only: 03, 06 · Audit/Retheme: all
- RTL/Persian surface: add 02 and 05. Never load all modules by default.
Never deliver without the module 06 Self-Audit Gate.
```

**Cursor：** このリポジトリから [`.cursor/rules/temper.mdc`](.cursor/rules/temper.mdc) をプロジェクトの `.cursor/rules/` にコピーします。ルーティング表と譲れないルールを含み、フロントエンド/UI/コピーのファイルに範囲を限定し、`alwaysApply: false` です。

**Codex：** 次を `AGENTS.md` に貼り付けます：

```markdown
## Temper (design, motion, tools, copy)
Wake phrase: "Boot Temper." Read temper/SKILL.md, or load modules conditionally:
landing 01/02/03/05/06, dashboard 01/02/03/04/06, copy-only 01/02/05/06,
motion-only 03/06, audit/retheme all, RTL add 02/05. Module 06 always last.
Never deliver without the Self-Audit Gate.
```

最短の手順は [`QUICKSTART.md`](QUICKSTART.md) を参照してください。

### Agent Skills（標準フォーマット）

Temper は [`skills/`](skills/temper/SKILL.md) 配下の7つの標準 Agent Skills として配布されます。各スキルに独自のフォルダ、`SKILL.md`、自動トリガー用の説明があります：`temper`（オーケストレーター：ルーティング、センス・ダイヤル、納品ノート）、`temper-interrogation`（あらゆるタスクの開始：ブリーフとダイヤル）、`temper-ui-taste`（UIデザイン：禁止事項、例外、RTL／ペルシャ語）、`temper-motion`（モーション）、`temper-app-states`（ダッシュボードとツール：状態とアクセシビリティ）、`temper-copywriting`（人間らしいコピー）、`temper-audit`（常に最後、納品前）。

インストール：`npx skills add Lockedindev0/Temper`、またはフォルダを手動でコピー——Claude Code：`cp -r skills/* ~/.claude/skills/`；Cursor：[`.cursor/rules/temper.mdc`](.cursor/rules/temper.mdc) を `.cursor/rules/` にコピー；Codex：`AGENTS.md` から `skills/` を参照。 ルートの `SKILL.md` はチャットエージェント向けの単一ファイル版マスターとして残ります。

## トークン予算

おおよそのトークン数。出荷ファイルの文字数 ÷ 4 で測定。モジュラー型エージェントは読み込んだモジュール分だけを支払い、チャットエージェントはセッションごとに1回、単一ファイルの合計を支払います。

| ファイル | ~Tokens |
|---|---|
| `SKILL.md`（単一ファイル版マスター、全レイヤー） | 17,620 |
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

ルーティングにより、典型的な読み込みはマスターを大きく下回ります：コピー専用 ≈ 13,270、ランディング ≈ 15,830、モーション専用 ≈ 6,510。`SKILL.md` は `scripts/build-skill.mjs` により `modules/` から生成されます；編集するのはモジュールで、マスターは決して編集しないでください。

## これは何か / 何ではないか

**これは：** 良い出力をはるかに起こりやすくし、汎用的な出力をエージェントが出すことをはるかに難しくする、正確で命令的な指示のセットです。具体的な値、名前付きカーブ、厳格な禁止、必須のクラフト、そして自己監査ゲート——ほとんどのスキルが無視する RTL/ペルシア語タイポグラフィのルールを含みます。

**これは何ではないか：** 品質、バイラル性、収益の保証ではありません。あなたの実際の素材、データ、証拠を発明することはできません——それらが欠けている場合、偽造するのではなく、はっきりそう言うようエージェントに強制します。デザインシステムでも、コンポーネントライブラリでも、最終判断におけるあなた自身の判断の代わりでもありません。

## 既知の制限

- **評価はまだ薄い。** 単一エージェント、自己評価、非ブラインド、プロンプトごとに1回。スコアは方向を示すもので証明ではありません——[`evals/LIMITATIONS.md`](evals/LIMITATIONS.md) を参照。独立したマルチエージェント結果はまだ存在せず、[`evals/METHOD.md`](evals/METHOD.md) がそれを生む方法です。
- **コンテキスト長。** マスターファイルは約17.6kトークン。長いコンテキストでは、エージェントが中間の指示（自己監査ゲートを含む）を落としたり無視したりすることがあります（「lost in the middle」）。ルーティングされたモジュールだけを読み込み、再アンカーすること（[`USAGE.md`](USAGE.md)）で緩和はできますが、解消はしません。
- **指示追従への依存。** Temper はエージェントが読む Markdown であり、実行時に強制するものは何もありません。指示追従の弱いエージェントは弱くしか実行しません。
- **意見のあるデフォルト。** 禁止事項は一つの強い視点を符号化しています。普遍的な法則ではなく、明示的な逸脱経路（モジュール02、Exceptions & Context）を持つデフォルトです。
- **実行時の強制も検証もない。** 自己監査はエージェントが自分を点検することであり、外部テストスイートでもデザインレビューでも、品質・拡散・収益の保証でもありません。

## ファイル構成

```
temper/
├── README.md          ← あなたはここにいます
├── README.fa.md       ← ペルシア語訳
├── README.zh-CN.md    ← 簡体字中国語訳
├── README.ar.md       ← アラビア語訳
├── README.es.md       ← スペイン語訳
├── README.tr.md       ← トルコ語訳
├── README.ru.md       ← ロシア語訳
├── README.ja.md       ← 日本語訳
├── QUICKSTART.md      ← ゼロから "Boot Temper." まで30秒未満
├── SKILL.md           ← 単一ファイル版マスター・スキル（全4レイヤー、貼り付け可能）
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
│   ├── README.md      ← A/B ベンチマーク・プロトコル
│   ├── prompts.md     ← 合否基準付きベンチマーク・プロンプト5件
│   ├── rubric.md      ← 5項目スコアリング・ルーブリック＋ LLM-as-a-Judge プロンプト
│   └── results.md     ← Raw vs Temper 結果表（実際のラン・データ）
├── assets/
│   └── README.md      ← 視覚的証拠の撮影チェックリスト
├── scripts/
│   └── build-skill.mjs ← modules/ から SKILL.md をコンパイル（Node 組み込みのみ）
├── .cursor/rules/
│   └── temper.mdc     ← ルーティング表付き、すぐに使える Cursor ルール
├── CHANGELOG.md
├── CONTRIBUTING.md
└── LICENSE            ← MIT
```

## ライセンス

[MIT](LICENSE)。使って、フォークして、あなたが持つすべてのエージェントに渡してください。
