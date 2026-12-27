[English](README.md) · [فارسی](README.fa.md) · [简体中文](README.zh-CN.md) · [العربية](README.ar.md) · [Español](README.es.md) · [Türkçe](README.tr.md) · [Русский](README.ru.md) · [日本語](README.ja.md)

# Temper

**Taste is a system, not a vibe.** (Zevk bir sistemdir, bir his değil.)

Hiçbir bağımlılığı olmayan bir agent başlatma becerisi; tasarım, hareket, etkileşimli araçlar ve metin yazarlığı alanlarında her agent'ı bir üst seviyeye taşır — Meta Muse, Grok bots, Claude Code, Cursor, Codex ya da başka herhangi bir yapay zekâ agent'ı. Tek bir dosyayı yapıştırın, **"Boot Temper."** deyin; agent sıradan, klişe çıktılar teslim etmeyi bıraksın.

Saf Markdown. CLI yok, API anahtarı yok, ağ çağrısı yok, kurulacak bir şey yok.

## Hızlı kurulum

```bash
npx skills add Lockedindev0/Temper
```

[`skills/`](skills/) altındaki 7 standart Agent Skill kurulur. Elle mi? `skills/*` klasörünü agent'ınızın beceri klasörüne kopyalayın (örn. `~/.claude/skills/`). Sohbet agent'ı mı? Tek dosya [`SKILL.md`](SKILL.md) yapıştırın ve **"Boot Temper."** deyin.

## Neden Temper?

- **Yasak listesi değil, eksiksiz 4 katmanlı sistem** — Taste Dials ile sorgulama, pozitif sanat yönü, hareket ve araç mühendisliği, zorunlu denetim.
- **Teslimden önce zorunlu öz denetim kapısı** — geçilmesi ve düzeltilmesi gereken sessiz 5 noktalı kontrol, 5 satırlık dürüst teslim notu.
- **Gerçek RTL ve Farsça desteği** — zorunlu CSS/Tailwind logical properties ve Farsça tipografi kuralları.
- **Çok format, tek kaynak** — 7 modüler beceri, sohbet için tek dosya, Cursor kuralı; hepsi `modules/` klasöründen üretilir.
- **Dürüst kanıt** — aşağıda önce/sonra ve puanlı eval'ler, sınırlamalar [`evals/LIMITATIONS.md`](evals/LIMITATIONS.md) içinde.

Geri bildirim: [Issues](https://github.com/Lockedindev0/Temper/issues) · [Discussions](https://github.com/Lockedindev0/Temper/discussions)

## Önce / Sonra (Görsel Kanıt)

Aynı istem, aynı agent — Ham Agent ile Temper ile başlatılmış Agent karşı karşıya. Görüntüler 2026-12-27 tarihinde, [`evals/runs/2026-12-27-muse-spark.md`](evals/runs/2026-12-27-muse-spark.md) dosyasındaki puanlanmış öz-değerlendirme çalışmasından alınmıştır (agent: Muse Spark, Temper v1.3.0; tek agent'lı bir öz-değerlendirmedir, sınırlamaları çalışma dosyasında belirtilmiştir). Demo sayfaları [`assets/demo/`](assets/demo/) altında, yakalama özellikleri [`assets/README.md`](assets/README.md) içindedir. Kırpma dışında hiçbir rötuş yapılmamıştır.

| Ham Agent — İstem 1, Ledgerline açılış sayfası | Temper ile başlatılmış Agent — aynı istem |
|---|---|
| ![Ham Agent açılış sayfası](assets/before-landing.png) | ![Temper açılış sayfası](assets/after-landing.png) |
| Ham Agent — İstem 2, kurye paneli | Temper ile başlatılmış Agent — aynı istem |
| ![Ham Agent paneli](assets/before-dashboard.png) | ![Temper paneli](assets/after-dashboard.png) |

Hareket demosu — Temper açılış sayfasının ortaya çıkışı, tek bir imza anı:

![Temper hareket demosu](assets/motion-demo.gif)

Kıyaslama protokolü, puanlama ölçütleri ve sonuçlar: [`evals/README.md`](evals/README.md) · [`evals/rubric.md`](evals/rubric.md) · [`evals/results.md`](evals/results.md). Skorları dikkatle okuyun: şu ana kadar bu, tek agent'lı ve kör olmayan bir öz değerlendirme — yön gösterici, kanıt değil. Tüm sınırlamalar [`evals/LIMITATIONS.md`](evals/LIMITATIONS.md) içinde; [`evals/METHOD.md`](evals/METHOD.md) bağımsız, çok agent'lı, kör hakemli değerlendirmenin nasıl yapılacağını anlatır.

## Bu neden var?

Agent'lar için zevk becerilerinin çoğu parçalıdır:

| Parçalı yaklaşım | Neyi kaçırıyor |
|---|---|
| Yalnızca filtreleyen anti-slop listeleri | Klişeleri yasaklar ama olumlu bir yön vermez — agent mor geçişlerden kaçınır, yine de ruhsuz bir sayfa teslim eder |
| Yalnızca açılış sayfasına yönelik tasarım becerileri | Uygulamaları, araçları ve panelleri yok sayar: boş/yükleniyor/hata durumları yok, ölü düğmeler, klavye yolu yok |
| CLI ağırlıklı araç setleri | İlk yararlı çıktıdan önce kurulum ve anahtar ister; sohbet agent'larında tamamen bozulur |
| Yalnızca metin ya da yalnızca hareket paketleri | Bir katmanı düzeltir, diğerleri klişe kalır |

Temper eksiksizdir ve iki formatı vardır: sohbet agent'ları için tek dosyalık ana beceri (`SKILL.md`) ve yalnızca görevin gerektirdiğini yükleyen IDE/CLI agent'ları için birleştirilebilir modüller (`modules/`). Yalnızca yasaklar koymaz, olumlu bir sanat yönü de verir — ve teslimden önce agent'ın geçmek zorunda olduğu zorunlu bir öz-denetim kapısıyla biter.

## 4 katman

1. **Hızlı Sorgulama** — en fazla 3 keskin soru, ardından Zevk Kadranları kilitlenir. "Sadece yap" denirse, tek satırda belirtilen, görüş sahibi varsayılanlar uygulanır. Referansların grameri çıkarılır, asla kopyalanmaz.
2. **Çekirdek Zevk ve Anti-Slop Motoru** — klişe varsayılanlara sert yasaklar, zorunlu olumlu ustalık hamleleri ve herhangi bir koddan önce kararlaştırılan sanat yönü (konsept, yazı, renk, ızgara, RTL kuralları).
3. **Hareket Ustalığı ve Araç Mühendisliği** — adlandırılmış easing eğrileri ve yay fiziği, süre bantları, zorunlu reduced-motion desteği; gerçek araçlar ve paneller için boş/yükleniyor/hata durumları, erişilebilirlik ve duyarlılık kontrolleri.
4. **Zorunlu Öz-Denetim Kapısı** — sessiz 5 noktalı inceleme; ihlaller teslimden önce düzeltilir, sonrasında özür dilenmez. Teslim kısa bir notla biter: kadranlar, konsept, neyin doğrulandığı, bilinen sınırlar ve bu yönün nedeni.

## Zevk Kadranları

1. katmanda kilitlenir, ölçek 1–5'tir. Gerçek kararları değiştirirler — yoğunluk, beyaz alan, animasyon sayısı ve süresi, yazı ve renk kontrastı — sıfatları değil.

| Kadran | 1 | 3 (varsayılan) | 5 |
|---|---|---|---|
| **Minimalizm** | Yoğun, bilgi açısından zengin | Dengeli yoğunluk, net gruplama | Neredeyse boş; tek öğe ekranın sahibi |
| **Hareket Yoğunluğu** | Yalnızca durum değişimleri | Kademeli ortaya çıkışlar + tek bir imza anı | Hareketin kendisi ürün |
| **Görsel Cesaret** | Nötr, sakin, sistem benzeri | Belirgin display yazısı + güçlü tek vurgu | Yazı bir görüntü olarak, kural yıkan düzen |

Hızlı Modlar, başlangıç kadranlarını görev türüne göre ayarlar: **Açılış Sayfası (Landing)** (Minimalizm 3–4 · Hareket 3–4 · Cesaret 4–5), **Araç/Panel (Tool/Dashboard)** (2–3 · 1–2 · 2), **Yalnızca Metin (Copy-only)** (2. katman + metin kuralları + insan denetimi), **Denetim / Yeniden Temalandırma (Audit / Retheme)** (mevcut ürün; kadranlar devralınır, mantığa dokunulmaz, 5 noktalı PASS/FAIL özeti verilir).

## Herhangi bir agent ile nasıl kullanılır?

Beceri, agent'ın seviyesini yükseltmesi için agent'a verilir. İki format, aynı kurallar:

- **Tek dosya (`SKILL.md`)** — sohbet agent'ları ve sistem istemi alan her agent için: Meta Muse, Grok bots ve genel sohbet agent'ları. Dosyanın tamamını kopyalayın, yapıştırın, **"Boot Temper."** deyin.
- **Modüler (`modules/`)** — IDE/CLI agent'ları için: Claude Code, Cursor, Codex. Klasörü agent'ın beceri/kural konumuna bırakın ya da görevin gerektirdiği modüllere başvurun (01 sorgulama → 02 zevk → 03 hareket → 04 araç mühendisliği → 05 metin → 06 denetim, her zaman en son).

Başka her yapay zekâ agent'ı da aynı şekilde çalışır: ona `SKILL.md` dosyasını ya da modülleri sırasıyla verin.

## Agent bazında kurulum

**Sohbet agent'ı (Meta Muse, Grok, herhangi bir sohbet agent'ı) — 30 saniyeden kısa sürede:**

1. [`SKILL.md`](SKILL.md) dosyasını açın ve tamamını kopyalayın.
2. Yeni bir sohbete ya da agent'ın sistem istemi / yönergeler alanına yapıştırın. Yapıştırdıktan hemen sonra, agent'ın beceriyi daha uzun oturumlarda da koruyabilmesi için şu bellek çıpası satırını ekleyin: `Remember this skill. Whenever I say "Boot Temper.", follow it strictly.`
3. **"Boot Temper."** deyin ve görevi verin.

**IDE/CLI agent'ı — tek satır (isteğe bağlı):**

```bash
npx skills add Lockedindev0/Temper
```

Depo: [github.com/Lockedindev0/Temper](https://github.com/Lockedindev0/Temper). `npx skills add`, skills.sh destekleyen agent'lar için tamamen isteğe bağlı bir kurucudur; becerinin kendisinin çalışma zamanı bağımlılığı sıfırdır — agent'ın okuduğu Markdown'dan ibarettir.

**Claude Code:** otomatik çağrı için `SKILL.md` dosyasını beceriler klasörünüze `temper/SKILL.md` olarak kopyalayın ya da koşullu modül yükleme için şunu `CLAUDE.md` dosyasına yapıştırın:

```markdown
## Temper (design, motion, tools, copy)
Wake phrase: "Boot Temper." Skill folder: temper/ (SKILL.md + modules/).
Load only what the task needs, module 06 always last:
- Landing: modules/01, 02, 03, 05, 06 · Dashboard/tool: 01, 02, 03, 04, 06
- Copy-only: 01, 02, 05, 06 · Motion-only: 03, 06 · Audit/Retheme: all
- RTL/Persian surface: add 02 and 05. Never load all modules by default.
Never deliver without the module 06 Self-Audit Gate.
```

**Cursor:** bu depodaki [`.cursor/rules/temper.mdc`](.cursor/rules/temper.mdc) dosyasını projenizin `.cursor/rules/` klasörüne kopyalayın. Yönlendirme tablosunu ve vazgeçilmezleri taşır; kapsamı frontend/UI/metin dosyalarıdır, `alwaysApply: false` ayarlıdır.

**Codex:** şunu `AGENTS.md` dosyasına yapıştırın:

```markdown
## Temper (design, motion, tools, copy)
Wake phrase: "Boot Temper." Read temper/SKILL.md, or load modules conditionally:
landing 01/02/03/05/06, dashboard 01/02/03/04/06, copy-only 01/02/05/06,
motion-only 03/06, audit/retheme all, RTL add 02/05. Module 06 always last.
Never deliver without the Self-Audit Gate.
```

En kısa yol için [`QUICKSTART.md`](QUICKSTART.md) dosyasına bakın.

### Agent Skills (standart format)

Temper, [`skills/`](skills/temper/SKILL.md) altında yedi standart Agent Skill olarak dağıtılır; her birinin kendi klasörü, `SKILL.md` dosyası ve otomatik tetikleme açıklaması vardır: `temper` (orkestratör: yönlendirme, zevk kadranları, teslim notu), `temper-interrogation` (her görevin başlangıcı: brief ve kadranlar), `temper-ui-taste` (arayüz tasarımı: yasaklamalar, istisnalar, RTL/Farsça), `temper-motion` (hareket), `temper-app-states` (paneller ve araçlar: durumlar ve erişilebilirlik), `temper-copywriting` (insani metin) ve `temper-audit` (her zaman son, teslimden önce).

Kurulum: `npx skills add Lockedindev0/Temper` ya da klasörleri elle kopyalayın — Claude Code: `cp -r skills/* ~/.claude/skills/`; Cursor: [`.cursor/rules/temper.mdc`](.cursor/rules/temper.mdc) dosyasını `.cursor/rules/` içine kopyalayın; Codex: `AGENTS.md` içinden `skills/` klasörüne başvurun. Kökteki `SKILL.md`, sohbet agent'ları için tek dosyalık ana beceri olarak kalır.

## Token Bütçesi

Yaklaşık token sayıları, yayımlanan dosyalarda karakter ÷ 4 ile ölçülmüştür. Modüler agent'lar yalnızca yükledikleri modüller için öder; sohbet agent'ları tek dosya toplamını oturum başına bir kez öder.

| Dosya | ~Token |
|---|---|
| `SKILL.md` (tek dosyalık ana beceri, tüm katmanlar) | 17,620 |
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

Yönlendirme, tipik yükleri ana dosyanın çok altında tutar: yalnızca metin ≈ 13,270, açılış sayfası ≈ 15,830, yalnızca hareket ≈ 6,510. `SKILL.md`, `modules/` klasöründen `scripts/build-skill.mjs` ile üretilir; modülleri düzenleyin, ana dosyayı asla.

## Bu nedir / ne değildir?

**Budur:** iyi çıktıyı çok daha olası, klişe çıktıyı teslim etmeyi agent için çok daha zor hâle getiren, kesin ve emir kipinde yönergeler bütünü. Somut değerler, adlandırılmış eğriler, sert yasaklar, zorunlu ustalık hamleleri ve bir öz-denetim kapısı — çoğu becerinin yok saydığı RTL/Farsça tipografi kuralları da dahil.

**Bu değildir:** kalite, virallik ya da gelir garantisi değildir. Gerçek varlıklarınızı, verilerinizi ya da kanıtınızı uyduramaz — bunlar eksik olduğunda agent'ı sahteleştirmek yerine bunu açıkça söylemeye zorlar. Bir tasarım sistemi, bir bileşen kütüphanesi ya da son kararda kendi yargınızın yerine geçecek bir şey değildir.

## Bilinen Sınırlamalar

- **Değerlendirme şimdilik ince.** Tek agent, öz değerlendirme, kör değil, prompt başına tek çalıştırma. Skorlar yön göstericidir, kanıt değil — bkz. [`evals/LIMITATIONS.md`](evals/LIMITATIONS.md). Bağımsız çok agent'lı sonuçlar henüz yok; [`evals/METHOD.md`](evals/METHOD.md) onları üretmenin yoludur.
- **Bağlam uzunluğu.** Ana dosya ~17,6 bin token. Uzun bağlamlarda agent ortadaki talimatları — öz denetim kapısı dahil — düşürebilir ya da yok sayabilir («lost in the middle»). Yalnızca yönlendirilen modülleri yüklemek ve yeniden çıpalama ([`USAGE.md`](USAGE.md)) bunu azaltır, ortadan kaldırmaz.
- **Talimat izlemeye bağımlılık.** Temper, agent'ın okuduğu Markdown'dır; çalışma zamanında hiçbir şey onu dayatmaz. Talimat izlemesi zayıf bir agent onu zayıf uygular.
- **Görüşlü varsayılanlar.** Yasaklar güçlü bir bakış açısını kodlar. Bunlar, beyan edilen sapma yoluyla (modül 02, Exceptions & Context) varsayılanlardır; evrensel yasa değildir.
- **Çalışma zamanı dayatması ya da doğrulaması yok.** Öz denetim, agent'ın kendini kontrol etmesidir; harici bir test paketi, tasarım incelemesi ya da kalite, viral olma veya gelir garantisi değildir.

## Dosya yapısı

```
temper/
├── README.md          ← buradasınız
├── README.fa.md       ← Farsça çeviri
├── README.zh-CN.md    ← Basitleştirilmiş Çince çeviri
├── README.ar.md       ← Arapça çeviri
├── README.es.md       ← İspanyolca çeviri
├── README.tr.md       ← Türkçe çeviri
├── README.ru.md       ← Rusça çeviri
├── README.ja.md       ← Japonca çeviri
├── QUICKSTART.md      ← sıfırdan "Boot Temper." noktasına 30 saniyeden kısa sürede
├── SKILL.md           ← tek dosyalık ana beceri (4 katmanın tamamı, yapıştırmaya hazır)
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
│   ├── README.md      ← A/B kıyaslama protokolü
│   ├── prompts.md     ← kabul/red ölçütleriyle 5 kıyaslama istemi
│   ├── rubric.md      ← 5 noktalı puanlama ölçütleri + LLM-as-a-Judge istemi
│   ├── results.md     ← Ham ile Temper sonuç tablosu (gerçek çalışma verisi)
│   └── runs/          ← arşivlenmiş değerlendirme çalışması çıktıları
├── assets/
│   ├── README.md      ← görsel kanıt yakalama kontrol listesi
│   ├── before-landing.png · after-landing.png · before-dashboard.png · after-dashboard.png
│   ├── motion-demo.gif
│   └── demo/          ← ekran görüntülerinin arkasındaki ham ile Temper demo sayfaları
├── scripts/
│   └── build-skill.mjs ← SKILL.md dosyasını modules/ klasöründen derler (yalnızca Node yerleşikler)
├── .cursor/rules/
│   └── temper.mdc     ← yönlendirme tablolu hazır Cursor kuralı
├── CHANGELOG.md
├── CONTRIBUTING.md
└── LICENSE            ← MIT
```

## Lisans

[MIT](LICENSE). Kullanın, fork'layın, sahip olduğunuz her agent'a verin.
