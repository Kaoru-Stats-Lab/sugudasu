# プロダクトアイディア評価台帳 — ジャッジ基準SSOT

**更新**: 2026-08-22  
**リポジトリ**: `C:\asl_dev\sugudasu`  
**起源**: 20〜30代・ITリテラシー高め会社員の「面倒くさい」20選ディスカッション（店長 × ディレクター）

> **使い方:** 新ツール提案時は [`../product/PRODUCT_CONSTITUTION.md`](../product/PRODUCT_CONSTITUTION.md) の判定順・F1〜F7と、本台帳の市場性・判例を突合してから `BACKLOG.md` に載せる。  
> 実装仕様は各ツールの SSOT（例: `LOTTERY_PRIZE_LAW_TOOL_SPEC.md`）へ。  
> **2026-07-22:** `pdf-fill`（SUGUDASU PDF記入）を **§19 GO** として正式登録。  
> **2026-07-27:** `mention`（SUGUDASU Mention）を **§20 条件付き GO**（Extension 先行 · LLM なし）として設計登録。  
> **2026-08-14:** `json-view` 姉妹候補（XML構造 · HTML構造）を **§21 HOLD**（いま作らない · AI文脈で再燃しうる）。  
> **2026-08-14:** 漢字拡大を **§22 Reject**（CASE-2026-009 · 未実装 · Hub Value では覆さない）。  
> **2026-08-15:** PowerToys 一式移植を **§23 Reject**（CASE-2026-011 · 新規 HTML 0 · OCR Reject · Adapt/Crop は仮置きに今すぐ足さない）。  
> **2026-08-15:** TXT-Crypter 型テキスト暗号URLを **§24 Reject**（CASE-2026-012 · コア新規HTMLなし · 仮置き暗号退避なし）。  
> **2026-08-19:** `pdf-pick`（SUGUDASU ページ抜き）を **§25 GO** として正式登録。  
> **2026-08-22:** SVG→PNG 独立ツールを **§26 HOLD**（CASE-2026-014 · 混在 Reject）。

> **「SUGUDASU適合」と「市場で勝てる」は別軸。**  
> **常にマーケットイン。プロダクトアウトを避ける。**

| 軸 | 問い | 外れるとどうなるか |
|----|------|-------------------|
| **SUGUDASU適合** | 登録不要・ローカル完結・爆速完結の陣形に乗るか？ | 思想破綻 · 運用コスト増 · 信頼バッジが嘘になる |
| **市場で勝てる** | 既存無料ツールの海で差別化・SEO・拡散があるか？ | 作っても流入ゼロ · コモディティ埋もれ |

**両方◎** → 最優先（Tier S）  
**適合◎・市場△** → ブランド・横連携用（Tier A）  
**適合△・市場◎** → 原則スコープ外 or 仕様縮小（要判断）  
**両方△以下** → バックログ保留 or 却下（Tier B/C）

### 1-1. マーケットイン（常時心がける）

| | マーケットイン（採る） | プロダクトアウト（避ける） |
|--|------------------------|----------------------------|
| 起点 | 誰の・どの場面の・何分の痛みか | 「作れそう」「デモ映えする技術」 |
| 先に見る | Tsukutta · 検索 · 既存無料の海 · 同型が既に無いか | 自前の完成イメージ |
| 差別化 | 場面が先（景表法×証跡、名簿非送信など） | 技術名が先（P2P · E2EE · WebRTC） |
| AI/Vibe 注意 | 同じプロンプト空間は同型に収束する。先に市場を見る | 「正しそうな正解」をそのまま製品化する |

**判定の順番（固定）:** ペルソナ1つ → 場面の痛み → 市場（M1–M7）→ 適合（F1–F7）→ GO/保留。  
**技術から入った案**（例: 汎用P2P共有）は、既存同型がある前提で **続きの一手**（既存ツールの次の動作）にならない限り GO しない。

### 1-2. 画像変換系 — 判定まとめ（2026-07-18）

主ペルソナ **P-C 資料職人**。勝ち筋は常に **「アップロード型に機密を預けない」× 場面1つ × 1 URL**。  
双方向オールインワン変換サイトは作らない（`DESIGN_GUIDELINE` 1 Pain · Backlog §1-14）。

#### GO（出荷済 or 実装する）

| 対象 | 状態 | 場面（差別化1文） | メモ |
|------|------|-------------------|------|
| `webp-to-jpg` | **出荷済** | WebPを Excel / 旧システムへ。非送信 | 出力 JPG / **PNG（透過残し）** は同一ツール内。別URLにしない |
| `mask` | **出荷済** | スクショ機密消し → 注釈。非送信 | 変換ではなく加工。画像系兄弟 |
| `image-trim` | **出荷済** | SNS・資料の指定サイズ切り出し。Ctrl+V | HEICは読まない（FAQどおり） |
| `pdf-images` | **出荷済** | 仕様書の埋め込み画像だけ抜く | ページ全体PNG化は別議論 |
| `png-to-webp` | **GO · P1** | LP/EC公開前の軽量化。非送信 | Backlog §1-14。透過PNG→透過WebP。WebP入力は webp-to-jpg へ誘導 |

#### NO-GO（やらない）

| 対象 | 理由 |
|------|------|
| **万能フォーマット変換**（1ページで相互変換全部） | 红海 · 1 Pain 違反 · サポート地獄 |
| **WebP→透過PNG の独立URL** | 需要はあるが `webp-to-jpg` の PNG 出力で足りる。発見性は文言で足す |
| **サーバー変換**（sharp POST 等 · ap12 型） | F2/F3 を破る。競合観察には使うが手本にしない |
| **PNG↔WebP の同一URL双方向化** | §1-14 で明示禁止。兄弟2 URL |

#### スコープ外（OUT）

| 対象 | 理由 |
|------|------|
| AIアップスケール · クラウドVision · 写真現像RAW | 外部API / 重いWASM · 別プロダクト |
| 動画変換 · 一括クラウドZIPパイプライン | F3 · 帯域 · 運用 |
| HEIC/AVIF を **サーバー** で変換 | F2 違反（ブラウザPoCは下の保留） |
| `png-to-webp` に必須リサイズ・100MB超・フォルダ階層ZIP | そのツールの Non-goal（§1-14） |

#### 保留（HOLD）

| 対象 | 条件が揃うまで待つ理由 |
|------|------------------------|
| **HEIC→JPG/PNG**（ブラウザ） | 検索は厚いが競合多 · 個人写真寄り · libheif 等の重量。PoC後に再判定 |
| **SVG→PNG/JPG** 独立ツール | 場面はあるが M3 高 · 非送信差別化が弱い。**CASE-2026-014 HOLD**。trim への付帯も混在 Reject |
| **PNG→SVG**（トレース） | 期待値・品質地獄。红海 |
| **AVIF** 入出力 | 需要は後追い。Canvas 対応待ち |
| Contrast / CSS Gen / **svg-opt** | vibe調査 PARK。png-to-webp 後でも優先度低 |
| 画像OCR（印刷文字スクショのみ） | T05。重い·PC専用なら再検討。FAX/手書きは OUT |

**次に手を出すなら:** `png-to-webp`（P1）。HEIC/SVGは市場再調査まで触らない。憲法判決: [CASE-2026-014](../legal/CASE_LAW.md#case-2026-014) · 台帳 §26。

---

## 2. ジャッジ基準（詳細）

### 2-1. SUGUDASU適合（憲法チェック）

F1〜F7、判定順、Sync分岐、実装制約の正式版は
[`docs/product/PRODUCT_CONSTITUTION.md`](../product/PRODUCT_CONSTITUTION.md) を正本とする。

本台帳には、各アイデアをその基準で評価した結果と市場判定だけを残す。

### 2-2. 市場で勝てる（Go-to-marketチェック）

| # | 基準 | 強い信号 | 弱い信号 |
|---|------|----------|----------|
| M1 | **検索意図の明確さ** | 「社内 抽選 公平」「全角 半角 一括」 | 「便利ツール」 |
| M2 | **差別化1文** | 非送信 · 監査PDF · 日本特化（祝日・景表法） | 海外Converterの焼き直し |
| M3 | **コモディティ度** | 低〜中（ニッチ条文・幹事Pain） | 高（JSON整形・PW生成） |
| M4 | **拡散性** | 宴会・Slack転送 · 幹事Wiki掲載 | 個人だけで完結 |
| M5 | **既存ツールとの導線** | warikan→集金 · present→景品 · label→名札 | 孤立1ページ |
| M6 | **Zenn/被リンク** | 実装エッセイ · コンプラ一次整理 | 説明ネタなし |
| M7 | **収益整合** | AdSense · Amazon（present） | 単価の取れないPVのみ |

**サブスクアプリ市場ベンチマーク（転用）:** `docs/notes/REVENUECAT_SOSA_SUGUDASU_SSOT.md` §2 — Day0初回価値 · 二極化 · ハイブリッド収益。**ネイティブストア課金は採らない** · **Web Pro**（広告非表示 · 高度機能）は将来可。

### 2-3. ペルソナ（3分割 — 同じ「会社員」でも導線が違う）

| ID | 呼称 | 痛み | 拡散チャネル |
|----|------|------|--------------|
| P-A | **幹事オタク** | 研修グループ分け · 集金 · タイムテーブル · 抽選の公平性 | LINE · Slack · 研修会場 |
| P-B | **実務マイクロ修正職人** | 全角半角 · CSV · URL · 表記ゆれ | 検索 · Zenn · 社内Wiki |
| P-C | **資料職人** | 画像変換 · 色 · 印刷 · ラベル | デザインTips · 既存label連携 |

新案は **主ペルソナを1つ** に決めてから優先度を付ける。

---

## 3. 判定マトリクス（記号）

| 記号 | 意味 |
|------|------|
| ◎ | 強く該当 |
| ○ | 該当 |
| △ | 条件付き・縮小すれば可 |
| × | 該当しない |
| **GO** | 実装候補（Tier S/A） |
| **HOLD** | バックログ · 縮小版のみ |
| **OUT** | スコープ外 |

---

## 4. 元ネタ20選 — 一覧評価

**対象像:** 20〜30代 · ITリテラシー高め · 日常業務・会社行事の Micro-frustrations  
**評価日:** 2026-06-17

### 4-1. 日常業務 — テキスト・ドキュメント

| ID | アイディア | 適合 | 市場 | 判定 | Tier | 理由・背景 |
|----|-----------|------|------|------|------|------------|
| T01 | チャット敬語・長文の言い換え／推敲 | △ | ○ | **HOLD** | B | **実質LLM領域**。ルールだけだとテンプレ置換で差別化ゼロ。ローカルLLMは重くF4違反気味。v2以降「貼った定型文を整形」程度なら△→○ |
| T02 | 日報・週報の思い出しと文章化 | △ | ○ | **HOLD** | B | **カレンダー連携はOUT**（F2/F3）。「箇条書き貼付→報告書体裁」に縮小すれば○。AI自動生成と謳わない |
| T03 | 全角半角・表記ゆれ一括正規化 | ◎ | ○ | **GO** | **S** | P-B直撃。**非送信**が差別化。**2026-07-03:** エンジニア向け **リスト整形**（SQL IN · タブ→カンマ）は **同一 id 拡張** — `BACKLOG.md` §1-15-7 · Phase B。SAP/SF級ETLとは別レイヤ |
| T04 | 社内FAQ・マニュアル検索 | × | △ | **OUT** | — | **認証付き社内データ**が前提（F2/F3）。縮小案: Wiki検索結果のコピペ段落抽出のみなら別ID（下記X01） |
| T05 | スクショ/PDFのブラウザ内OCR | ○ | △ | **PARK** | — | Tesseract.jsは**初回重い・スマホ厳しい**。**FAX/手書き注文書は対象外**（AI/Visionが精度で勝つ · 現場ペルソナは複合機OCR・情シス経由で **sugudasu自然流入しない**）。縮小GO候補は**印刷文字の機密スクショ・PC専用のみ**（mask兄弟） |

### 4-2. 日常業務 — 数値・データ

| ID | アイディア | 適合 | 市場 | 判定 | Tier | 理由・背景 |
|----|-----------|------|------|------|------|------------|
| T06 | 超軽量CSVクレンザー（列選択・重複除去） | ◎ | ○ | **GO** | **A** | P-B定番。**T03 normalize**＝1列リスト特化 · **T06**＝多行・列・重複（§1-15-7 役割分担） |
| T07 | 非送信JSONフォーマッター | ◎ | × | **HOLD** | C | 適合◎だが**コモディティ红海**（M3高）。**URL decode と1HTMLバンドル** · `reverse` 不可。Vibe MECE §1-15-8 |
| T08 | 営業日・期日逆算（祝日内蔵） | ◎ | ○ | **GO** | **A** | **日本祝日＝国別ニッチ**（M2）。景表法ツール（lottery）とも親和 |
| T09 | ブラウザ内画像フォーマット変換（WebP⇄PNG等） | ◎ | ○ | **GO** | **S** | Canvas APIでF2クリア。**怪しいアップロードサイト回避**が訴求。資料職人P-C |

### 4-3. 会社・部署行事 — 幹事・イベント

| ID | アイディア | 適合 | 市場 | 判定 | Tier | 理由・背景 |
|----|-----------|------|------|------|------|------------|
| T10 | 全員の空き日程調整 | × | ◎ | **OUT** | — | **回答のサーバー同期・永続化**が必須（F3）。調整さん等に任せる。縮小: 候補日3つ＋回答テンプレ文生成のみ（X02） |
| T11 | グループ分け（研修 · ハッカソン） | ◎ | ◎ | **GO** | **S** | **主=人事·研修**（P-A）。宴会は副。Online Stopwatch と差別化=**非送信·均等·TSV·シード**。制約は Phase B。**SSOT:** `GROUP_SPLIT_TOOL_SPEC.md` |
| T12 | 食べログ等URLから候補店リスト整形 | △ | ○ | **HOLD** | B | **スクレイピングは壊れやすい・ToSリスク**。「URL+店名を1行ずつ貼る→きれいな投票リスト」に縮小すれば○ |
| T13 | イベント進行タイムライン（時間連動再計算） | ◎ | ○ | **GO** | **S** | P-A。「5分ずらすと全部手計算」Pain。**コア=非送信。** SSOT: `TIMELINE_TOOL_SPEC.md` |
| T13-S | 進行 **Sync**（ライブ共有 · 有料） | △※ | ◎ | **GO** | **S** | ※F3緩和。**真のSolution=配信。** 登録·共有·NO広告·Stripe。**SSOT:** `SUGUDASU_SYNC_LINE.md` |
| T14 | PayPay等・送金リンク＋請求文生成 | △ | ○ | **HOLD** | B | **金額プリフィルURLは仕様・端末差で不安定**。幹事向け「請求文テンプレ＋QR表示」までが堅い。`warikan` 連携はM5◎ |

### 4-4. SNS・コミュニケーション・その他

| ID | アイディア | 適合 | 市場 | 判定 | Tier | 理由・背景 |
|----|-----------|------|------|------|------|------------|
| T15 | ビジネススライド用カラーパレット | ◎ | × | **HOLD** | C | 適合◎だが**差別化弱い**（M3）。3色プリセット＋HEXコピーは小機能化向き |
| T16 | 著作権フリーBGM選定・再生 | × | △ | **OUT** | — | **音源ホスティングコスト**（F3）。外部YouTube/Spotify依存。静的「厳選リンク集」はコンテンツでありツール弱い |
| T17 | ブラウザ内ショート画面録画→GIF | ○ | ○ | **HOLD** | B | `getDisplayMedia`は**モバイル・権限・容量**で期待値管理必須。「拡張不要」は半分正しい |
| T18 | URLトラッキングクエリ削除 | ◎ | × | **HOLD** | C | コモディティ（M3）。**Amazon/楽天/ニュース各社パターン辞書**がないと勝てない |
| T19 | ローカルパスワード生成 | ◎ | × | **HOLD** | C | 红海。訴求は「送信しない証明UI」のみ。単体ツール優先度低 |
| T20 | SNS改行・空白調整 | ◎ | △ | **HOLD** | B | 既存 **`sns.html` と統合・拡張**が自然（M5）。単体新規は不要 |
| T21 | Markdown ⇔ Slack/Notion/Backlog **方言コンバーター** | ○ | △ | **PARK** | — | **AIで事足りる**（「〇〇形式に直して」）。非送信だけでは discoverability 弱。**表**は **`table-conv`**（planned）に分離。全文コンバーターは着手しない（`BACKLOG.md` §1-15-6） |
| T22 | テキスト **Diff**（2面・インメモリ） | ◎ | △ | **HOLD** | B | 社外秘比較は非送信◎。IDE/Git · Diffchecker 红海 · hub増。Vibe MECE 調査で Top 下げ（`vibe-coding-mece-gemini-RESULT.md`） |

---

## 5. 追加案10選（ディレクター補足）

既存ツールと被らないもの。2026-06-17時点。

| ID | アイディア | 適合 | 市場 | 判定 | Tier | 理由・背景 |
|----|-----------|------|------|------|------|------------|
| X01 | 名簿クレンジング（姓名分割・ふりがなソート） | ◎ | ○ | **GO** | A | 幹事・総務。Excel不要。`label`・lottery名簿と導線 |
| X02 | 日程調整**テンプレ文**のみ（候補日3つ） | ◎ | △ | **HOLD** | B | T10の縮小版。同期はしない |
| X03 | Slack mrkdwn ⇄ プレーンメール変換 | ◎ | ○ | **GO** | A | T01の現実的代替（AI不要） |
| X04 | 議事録からTODO行だけ抽出 | ◎ | △ | **HOLD** | B | 「要約AI」ではなく行フィルタ。軽い・信頼できる |
| X05 | ローカル抽選＋シャッフル履歴表示 | ◎ | ◎ | **GO** | — | **`lottery.html` に統合**（店長選択） |
| X06 | 名札用CSV→印刷プレビュー | ◎ | ○ | **HOLD** | B | 既存 `label.html` 拡張が筋良い（新規より） |
| X07 | ブラウザ内PDF画像抽出（埋め込み画像） | ◎ | ○ | **GO** | A | **SSOT:** [`PDF_IMAGE_EXTRACT_SPEC.md`](PDF_IMAGE_EXTRACT_SPEC.md) · **TECH:** [`PDF_IMAGE_EXTRACT_TECH.md`](PDF_IMAGE_EXTRACT_TECH.md)。GPT/Claude反映: SSOTとTECH分離 · 上限超過は拒否 · UIは出現ページ併記 · 短辺16px · ファイル名 `*_pNN_imgNN`。ページ全体PNGは v0.2。圧縮は oos。**記入・提出完成は別** — [`§19`](#19-sugudasu-pdf記入pdf-fill--2026-07-22) `pdf-fill` |
| X08 | シード固定シャッフル（再現可能） | ◎ | ○ | **GO** | — | lottery・T11席替えの**共通エンジン**候補 |
| X09 | リッカート5段階の手元集計 | ◎ | △ | **HOLD** | B | サーバーなしアンケートの穴。ニッチ |
| X10 | TSV→折り返し済みテキスト表 | ◎ | △ | **HOLD** | B | 総務向け。SEO弱め |

---

## 6. 店長FIX — 次の一手（2026-06-17）

| 項目 | 決定 |
|------|------|
| **採用案** | **景品チェック（Phase 0）＋公平抽選（Phase 1）** `lottery.html` |
| **なぜT03/T11より先か** | 店長の個人体験（マーケ×監査・Excel RAND）· **ニッチでM3低い** · 証跡PDFでM2◎ · presentと補完 |
| **仕様SSOT** | `docs/notes/LOTTERY_PRIZE_LAW_TOOL_SPEC.md` |
| **PDF** | **景品名・金額を載せる（一択）** — 証跡。大手出版社等の景表ニュース文脈あり |

### lottery が満たす軸

| 軸 | 評価 |
|----|------|
| SUGUDASU適合 | ◎ F1-F7（LLM判定はしない＝F7遵守） |
| 市場 | ○〜◎ 景表一次整理は空白に近い · Excel代替 · 宴会拡散 |
| ペルソナ | P-A幹事 ＋ **マーケ部**（新規） |

**2026-07-03 追記（Gemini ブレスト⑥）:** Connpass CSV · イベント景品抽選 ·「外部に名簿を上げない」— **裏SUGUDASU** として **既存 `fair-draw` と同一GO**。ドラムロール演出は **Out**（`BACKLOG.md` §1-15-6）。拡張は **CSV列ピック** · **イベント幹事向けコピー** のみ · 新 id 不要。

**2026-07-03 追記（Vibe Coding MECE）:** Data Transform 最優先 · 実装順 normalize Phase B → table-conv → fair-draw CSV → T07縮小。`vibe-coding-mece-gemini-RESULT.md` · `BACKLOG.md` §1-15-8

---

## 7. Tier まとめ（実装優先の目安）

| Tier | 意味 | 該当ID |
|------|------|--------|
| **S** | 適合◎・市場○以上 · 次の本命 | T03, T09, T11, T13, **T13-S**, **lottery** |
| **A** | 適合◎ · 流入 or 連携強い | T06, T08, X01, X03 |
| **B** | 縮小・統合・v2 | T01, T02, T05, T12, T14, T17, T20, X02, X04, X06-X10 |
| **C** | コモディティ · ハブ1機能化 | T07, T15, T18, T19 |
| **OUT** | スコープ外 | T04, T10, T16 |

**T03 SSOT:** `docs/notes/NORMALIZE_TEXT_TOOL_SPEC.md`（500行cap · 行数Before/After · 用途プリセット）  
**T11 SSOT:** `docs/notes/GROUP_SPLIT_TOOL_SPEC.md`（Phase A–C 実装済 · `/group-split`）  
**T13 SSOT:** **`docs/notes/TIMELINE_TOOL_SPEC.md`**（コア）· **`docs/notes/SUGUDASU_SYNC_LINE.md`**（Sync · T13-S）— Backlog **§1-12 M01**

**イベント束アイデアログ（未評価・ブレストのみ）:** `docs/notes/EVENT_PRODUCT_BUNDLE_IDEAS_LOG.md`（2026-06-25）

**事務OL軸（採否FIX）:** Backlog **§1-15** · 思想 **§8-12** — Seikei→normalize · Mask P1 · Taimu P2 · Keep OUT

**推奨リリース順（ディレクター案・lottery除く）:**  
1) T03 normalize ✓ → 2) T09 webp ✓ → 3) T11 group-split ✓ → **4) T13 timeline コア（M01 · P0）** → **5) T13-S Sync S1–S2** → 6) group-split モバイル Resilience（M02 · P0）

---

## 8. スコープ外（OUT）の理由 — 正本

| ID | 一言 | 詳細背景 |
|----|------|----------|
| **T04** | 社内認証データが要る | Notion/Drive横断検索は**ログイン・API・インデックス**が前提。SUGUDASUの「送らない」と両立しない |
| **T10** | サーバー同期が要る | 日程調整は**回答の集約・更新・リマインド**がコア。静的サイトでは「調整さん」に劣る。**T13-S（進行の一方向配信）とは別** |
| **T16** | ホスティング・外部依存 | 音源の自前配信は帯域・ライセンス・F3コスト。ツールというよりメディア事業 |

---

## 9. HOLDに留める典型パターン（再発防止）

| パターン | 例 | 対処 |
|----------|-----|------|
| **AIっぽいがLLM必須** | T01, T02 | 体裁整形・テンプレに落とす。判定はルールベース |
| **コモディティ红海** | T07, T18, T19 | 単体新規しない。ハブ機能 or セキュリティ訴求1点のみ |
| **外部パース不安定** | T12 | スクレイピング禁止。ユーザー入力の整形のみ |
| **URLスキーム不安定** | T14 | 決済深リンクは避け、文面＋QRに限定 |
| **AI代替で足りる** | T21, T05（FAX手書き案） | PARK。プロンプト1行で方言変換 · 手書きOCRはクラウドAIが精度で勝つ |
| **ペルソナ乖離** | T05 FAX/営業事務 | 複合機OCR・基幹取込・情シス指定。レガシー現場は `sugudasu.com` を自走検索しない |
| **裏SUGUDASU（既存GO）** | lottery · Gemini⑥ | 個人情報名簿×非送信×公平抽選。**`fair-draw` 済** — 新規ツールにしない |
| **裏SUGUDASU（拡張GO）** | T03 · Gemini①リスト整形 | 本番ID/SQL IN。**`normalize` Phase B** — DBがある限りJIT需要。SAP/SF ETLとは別 |
| **重いWASM/初回DL** | T05（縮小案のみ）, X07 | デスクトップ専用明記。モバイルNon-goal · FAX/手書きはNon-goal |
| **既存ツールと重複** | T20, X06 | 新規ファイルを増やさず既存拡張 |

---

## 10. 新案提出テンプレ（Agent・人間共通）

新アイディアを `BACKLOG.md` に載せる前に埋める:

```markdown
### 案名:
- 主ペルソナ: P-A / P-B / P-C
- SUGUDASU適合: F1-F7 の ◎○△×（該当しないFがあれば番号）
- 市場: M1-M7 の一言
- 判定: GO / HOLD / OUT
- Tier: S / A / B / C
- 差別化1文:
- 縮小版（HOLDの場合）:
- 既存ツールとの関係: 新規 / 統合先ファイル名
```

---

## 11. Sync マイクロSaaS比較デューデリ（2026-07-04）

**起源:** 海外マイクロSaaS × 日本ローカル摩擦の比較表 → Gemini / Claude 並列レビュー → 裁定。  
**プロンプト正本:** `docs/prompts/sync-micro-saas-dd-handoff.md`  
**ライン正本:** `docs/notes/SUGUDASU_SYNC_LINE.md`（コア F1–F7 とは別軸。Sync はアカウント・クラウド・有料）

### 11-1. 既存5ドメイン裁定

| 元案 | 判定 | 一言 |
|------|------|------|
| Text 定型文ハブ | **PARK** | AI / コア `report`·`sns` コピーで足りる。課金フック弱い |
| Data API モック | **HOLD→縮小** | 「非送信 API」は信頼分裂。有期限共有ビンのみ残し次々期 |
| Finance 電帳法ストレージ | **条件付き GO** | 「電帳法対応」断定禁止 → **履歴ルーム**へ再定義 |
| Visual アセットドライブ | **PARK** | Drive / LINE WORKS と正面衝突 |
| Crypto 名簿・鍵箱 | **縮小 GO** | PW 管理は **OUT**。当日 Room のみ |

**P0（今）:** Schedule / timeline-sync の製品 E2E。旗艦未完了のまま新ドメイン並列は禁止。

### 11-2. 採択 ID

| ID | 名 | 判定 | Tier | 位置づけ | 実装順メモ |
|----|-----|------|------|----------|------------|
| **T-SYNC-INV-ARCHIVE** | 請求・領収履歴ルーム | **条件付き GO** | A | **旗艦以外の第1楔（第2柱）** | 法務・表現・purge/エクスポートゲート後 |
| **T-SYNC-EVENT-ROOM** | イベント当日ステータス Room | **縮小 GO** | A | **旗艦クラスター拡張（新柱ではない）** | S1 直後の最短実装候補（timeline-sync 同型） |
| **T-SYNC-SECURE-BIN** | 国内・有期限共有ビン | **HOLD** | B | 旧 API モックの矮小化 | S1 後に再判断 |

#### T-SYNC-INV-ARCHIVE

- **一文:** `invoice` / `receipt` で作った帳票を、オプトインで Sync の有期限ルームに保存し、日付・取引先・金額で検索できる（税務・電帳法の専門家確認はユーザー責任。**対応完了とは謳わない**）。
- **適合:** Sync ラインのみ。コア UI は最下部オプトインのみ（人質にしない）。
- **市場:** 小規模事業者の履歴迷子。海外 Invoice SaaS は日本語取引先検索 UX が弱い。
- **リスク:** 「電帳法対応」誤認 · 無期限保存期待 · purge 後の消失クレーム · コア導線の広告視。
- **依存:** Sync S1 E2E · Auth · entitlement · 初回免責同意 · 期限前エクスポート義務。
- **課金:** 月額 ¥780–980 帯（件数上限）。都度のみは検索ジョブと不整合。
- **やらないこと:** TSA 連携 · 独自デザイン帳票ビルダ · 売掛消込・口座連携 · 「電帳法対応」広告。
- **禁止表現:** 「電帳法対応」「完全準拠」「真実性を保証」— LP / UI / メタすべて。

#### T-SYNC-EVENT-ROOM

- **一文:** `fair-draw` / `group-split` / `timeline` の当日データを Room で複数端末同期（名簿ステータス・受付・進行）。
- **適合:** timeline-sync と同型。パスワード管理は **OUT**。
- **市場:** イベント当日の紙と口頭の摩擦。Wheel of Names 等は受付オペ連動がない。
- **課金:** イベント都度（Sync 帯 ¥980 前後を基準。極端な低単価は LTV 検証後に改定）。
- **やらないこと:** QR チケット発券 · メール一斉送信 · 資格情報の永続保管 · 名簿の恒久 DB 化。

#### T-SYNC-SECURE-BIN（HOLD）

- **一文:** `normalize` / `table-conv` 等の出力を、ユーザーが能動選択した場合のみ有期限・日本リージョン明示の共有 URL にする。
- **やらないこと:** 「非送信」ブランドの流用 · 永続 API · Mockaroo 互換。

### 11-3. 戦略楔 vs 実装キュー（両立）

| 問い | 答え |
|------|------|
| 旗艦以外の楔として台帳に載せる第1案は？ | **T-SYNC-INV-ARCHIVE** |
| S1 直後に実装コスト最小で切る1本は？ | **T-SYNC-EVENT-ROOM**（旗艦同型拡張） |
| 今四半期の本命リソースは？ | **P0 旗艦 E2E のみ** |

### 11-4. 反証メモ（INV-ARCHIVE）

1. 電帳法完全準拠と誤認 → 免責固定文 + 初回必須同意（F7）。
2. 有期限 purge でデータ消失クレーム → 残日数表示 · 期限前通知 · 一括エクスポート義務。
3. コア最下部導線がスルーされる → JTBD 直結のオプトイン訴求（広告っぽい汎用リンク禁止）。

---

## 12. 跳ねた案の出し方 — A×B×C 組み合わせ探索

**問題:** 「海外マイクロSaaS × 日本摩擦」比較は、既知カテゴリの**上澄み（Mass の内挿）**になりやすい。履歴ルーム型は正しいが跳ねない。跳ねる案は **直交する3変数の積**から出す。

### 12-1. 変数定義

| 変数 | 何を入れるか | 例（SUGUDASU 文脈） |
|------|--------------|---------------------|
| **A** | **既存アセット**（既に持っている能力・画面・データ形） | `invoice` · `fair-draw` · `timeline` · `normalize` · Schedule DB · Room/Push-Pull · PDF/印刷 · CSV 列ピック |
| **B** | **制約・摩擦の種類**（制度に限らない。現場オペ・信頼・時間・言語・提出様式） | 電帳法**検索**迷子 · 監理提出の様式分岐 · 当日の版ズレ · 「名簿を外に上げない」 · 日本語取引先名 · Shift-JIS · 有期限で消したい · IT低リテ監督 |
| **C** | **相互作用の型**（誰が・いつ・何台で・どう終わるか） | 1人ブラウザ完結 · オプトインクラウド · 当日多端末 Room · 有期限共有 URL · Export 一発提出 · 都度課金イベント · 月額現場 |

**プロダクト仮説 = A × B × C の1セル。**  
「海外ツール名」は変数に入れない（入れると Mass 上澄みに戻る）。

### 12-2. ローカライズ / プロダクト化の手順

1. **格子を埋める（発散）** — A を既存 registry / Sync primitive から列挙。B を制度・現場・信頼・時間から列挙。C をコア完結 / Sync Room / Export / 共有ビンから列挙。日本固有でなくてよい（B は「現場の版ズレ」でも可）。
2. **セルを1文ピッチにする** — 「A の出力を、B の摩擦に対し、C の型で渡す」。海外 SaaS 名が文中に必要ならそのセルは棄却候補。
3. **跳ね度フィルタ** — 次のどれか1つ以上が無いセルは「上澄み」として PARK 寄り:
   - 既存カテゴリ名（Pastebin / Drive / 1Password…）で説明しきれない
   - A が2つ以上噛み合う（例: fair-draw × timeline × 受付ステータス）
   - B が「保存場所が欲しい」以外（例: 提出様式・当日同期・非送信のまま証跡）
4. **ライン振り分け** — F2/F3 を破るなら **Sync のみ**。コアを人質にしない。無期限保存・電帳法断定・PW マネージャは即 OUT。
5. **本台帳 §2–3 で採点** — GO / HOLD / PARK / OUT。跳ねていても適合×なら OUT。

### 12-3. セル例（未採点・探索用）

| A | B | C | 仮説1文 | 跳ね度メモ |
|---|---|---|---------|------------|
| invoice + receipt | 取引先横断の「いくらだっけ」 | Sync 有期限ルーム + インデックス | = **T-SYNC-INV-ARCHIVE**（採択済・上澄み寄りだが摩擦本物） | 低〜中 |
| fair-draw + timeline | 受付とステージの名簿ズレ | 当日 Room | = **T-SYNC-EVENT-ROOM**（採択済） | 中（組み合わせ） |
| Schedule DB | 提出/現場/週間で様式が分岐 | Export preset のみ（正本は1つ） | 旗艦 Schedule の芯 | 中（既方針） |
| normalize + table-conv | 情シスが海外 Pastebin 禁止 | 有期限・国内明示共有ビン | = SECURE-BIN（HOLD） | 低 |
| lottery + fair-draw | 景表証跡を当日まで持ち歩く | コア PDF + 当日だけ Sync 閲覧 | 証跡は非送信、進行だけ同期 | **中〜高（未採点）** |
| group-split + timeline | 班と進行時刻が別ファイル | 同一 Room に班ラベルを載せる | 衛星統合 | **中（未採点）** |
| stamp / 帳票 PDF | 現場監督がスマホで「押した版」だけ共有 | 有期限・閲覧のみ Room | 画像ドライブではなく**版付き証跡** | **中〜高（未採点）** |
| timeline | 紙進行表＋口頭インカムの「何分押し？」 | 整数パルスだけ当日 Room | = **T-SYNC-SHIFT-METER**（§14 採択） | **高** |
| label/stamp | 役所・元請け指定の現物紙枠 | コア完結・位置合わせ印刷 | = **CORE-FRAME-PRINT**（§14） | **高** |
| fair-draw | 名簿を外に出さず結果だけ伝える | 本人番号照会・有期限 URL | = **T-SYNC-DRAW-LOOKUP**（§14） | **中〜高** |

探索セッションでは §12-3 を増やし、跳ね度「中以上」だけを §10 テンプレで本採点する。本採点結果は **§14**。

### 12-4. Agent への指示（ブレスト時）

- **禁止:** 海外マイクロSaaS一覧の日本版焼き直しだけを返すこと。
- **必須:** 組み合わせ表を先に出し、その後にピッチ化する（軸は2〜4で可）。
- **必須:** 各案に「このセルが既存カテゴリ名で説明しきれるか？ Y/N」を付ける。Y なら PARK 候補。
- **出力後:** 本台帳 §2 で採点。Sync 案は `SUGUDASU_SYNC_LINE.md` と矛盾しないこと。
- **Gemini コピー用プロンプト:** [`docs/prompts/sync-product-combo-jump-prompt.md`](../prompts/sync-product-combo-jump-prompt.md)

---

## 14. 組み合わせ探索 本採点（2026-07-04 · Gemini / Claude / ChatGPT）

**プロンプト:** `docs/prompts/sync-product-combo-jump-prompt.md`  
**入力:** 3モデル並列。**裁定:** 旗艦正本（手動反映・Export preset）との重複を先に落とす。

### 14-1. 「旗艦そのもの」で棄却（新IDにしない）

| 案（出典） | 棄却理由 |
|------------|----------|
| 現場直報ビューワ（Gemini） | = Schedule **K2**（編集1・閲覧多・手動反映バナー）。旗艦仕様の言い換え |
| 工程表マルチフォーマット / 提出替え（Claude·ChatGPT） | = Schedule **Export preset**（提出/現場/週間）。旗艦の芯 |
| 名寄せブラウザ（ChatGPT） | = コア `normalize`（既存 GO · Phase B）。新規楔ではない |
| 現場大部屋デジタル黒板 / 資材表版一元化 等 | サイネージ・Sheets で説明しきれる（Part2 で捨て済み） |

→ これらは **旗艦・既存GOの正しさの追認**。跳ねた新案ではない。

### 14-2. 本採点（跳ね候補のみ）

| ID | 名 | 出典Top | 跳ね度 | 判定 | Tier | 位置づけ |
|----|-----|---------|--------|------|------|----------|
| **T-SYNC-SHIFT-METER** | タイムライン押し引きメーター | Gemini #1 | **高** | **GO（縮小）** | A | **旗艦クラスターの尖り楔**（payload=分数整数のみ） |
| **CORE-FRAME-PRINT** | 現物枠ピタ印刷 | Gemini #2 | **高** | **HOLD→コアGO候補** | A/B | コアのみ。印刷物理リスクあり。Sync と競合しない |
| **T-SYNC-DRAW-LOOKUP** | 抽選結果本人照会リンク | Claude #2 | 中〜高 | **GO（縮小）** | A | fair-draw クラスター。名簿非公開 |
| **T-SYNC-ROLE-VIEW** | 役割別タイムライン表示 | ChatGPT #2 | 中 | **HOLD** | B | timeline 拡張。権限肥大化に注意 |
| **T-SYNC-MASK-SHARE** | 名簿マスク共有リンク | Claude | 中〜高 | **HOLD** | B | EVENT-ROOM / DRAW-LOOKUP と統合検討 |
| カチンコSync | ビューポート強制スクロール | Gemini | 中 | **HOLD** | B | SHIFT-METER とジョブ近接。後追い |
| 朝礼配置板ライブ | group-split 当日配信 | Gemini | 中 | **PARK→EVENT-ROOM に吸収** | — | 新ID不要 |
| 当日席替えライブ | 自動再配分 | Gemini | 中 | **HOLD** | C | 自動ロジックが重い |
| 使い捨て証跡パス | lottery 監査URL | Gemini | 中 | **HOLD** | B | purge 厳密検証後 |
| 当日ログ自動報告書 | Room→report | Claude #1 | 中 | **PARK→EVENT-ROOM アドオン** | — | 楔ではなく機能。Room 後 |
| 検収確認ルーム | 有期限確認 | Claude | 中 | **HOLD** | B | 電子契約誤認リスク |
| 承認スタンプルーム | stamp 回覧 | Claude | 中 | **HOLD** | C | 法的効力誤認 |
| 差分証跡 / 匿名CSV | normalize 拡張 | ChatGPT | 中 | **PARK→normalize 拡張** | — | 新ID不要 |

### 14-3. 採択詳細

#### T-SYNC-SHIFT-METER（押し引きメーター）— **今回の本命楔**

- **一文:** 紙の進行表はそのまま。司令塔が「+5分押し」等の**時間差分整数だけ**を当日 Room で全スタッフ画面に点滅同期する。
- **なぜ跳ねるか:** フル timeline-sync（表全体の版同期）でも、PM SaaS のリアルタイム共同編集でもない。**紙＋口頭の隙間**のジョブ。通信は整数パルスのみ。
- **適合:** timeline-sync インフラ流用。閲覧 URL・都度課金・retain/purge そのまま。
- **課金:** イベント都度（¥980–1,500 帯）。
- **やらないこと:** チャット/音声 · 進行テキストの全文同期 · 詳細閲覧ログ。
- **旗艦関係:** **拡張（尖り）**。timeline-sync E2E の上に載せる最小機能。INV-ARCHIVE（第2柱）とは別軸。
- **反証:** 電波不通 → 最終同期時刻表示・オフライン警告。誤タップ大変更 → 閾値超え確認 UI。

#### CORE-FRAME-PRINT（現物枠ピタ印刷）

- **一文:** 指定紙・複写紙を撮影し、枠内にブラウザで文字を位置合わせして1発印字（非送信）。
- **なぜ跳ねるか:** Drive/帳票SaaS ではなく**現物アナログ差分**。日本の役所・元請け指定紙に直撃。
- **適合:** コアのみ · F1–F7 ◎。OCR しない（やらないこと）。
- **リスク:** 撮影パース歪み · プリンタ給紙誤差（mm）。レクティファイ＋印字オフセット必須。
- **判定:** **HOLD**（PoC: 1様式で印刷成功率を見てからコア GO）。Sync リソースを食わないので旗艦と並列研究可。

#### T-SYNC-DRAW-LOOKUP（抽選結果本人照会）

- **一文:** 名簿を配らず、当選者本人が番号等で結果だけ照会する有期限リンク。
- **適合:** fair-draw オプトイン。名簿本体はクラウドに載せない（ハッシュ/番号のみ）。
- **課金:** イベント都度（低単価）。
- **判定:** **GO（縮小）** — EVENT-ROOM / fair-draw クラスターの衛星。SHIFT-METER より後。

### 14-4. 戦略マップ更新（§11 との関係）

| 層 | ID | 役割 |
|----|-----|------|
| P0 | Schedule / timeline-sync E2E | 旗艦完了 |
| **尖り楔（旗艦クラスター）** | **T-SYNC-SHIFT-METER** | 紙運用を壊さず「分数だけ」同期。**組み合わせ探索の本命** |
| 旗艦拡張（実装キュー） | T-SYNC-EVENT-ROOM | 名簿・受付ステータス |
| 第2柱（法務ゲート後） | T-SYNC-INV-ARCHIVE | 帳票履歴ルーム（Mass上澄みだが摩擦本物） |
| コア研究（Syncと独立） | CORE-FRAME-PRINT | 現物枠印刷 PoC |
| fair-draw 衛星 | T-SYNC-DRAW-LOOKUP | 本人照会 |

**今、旗艦E2E以外に楔を1つ置くなら:**  
**T-SYNC-SHIFT-METER**（Gemini 支持を採用）。Claude の「当日ログ報告書」は Room のアドオンであり楔ではない。ChatGPT の「名寄せ」は既存 normalize。

**INV-ARCHIVE との使い分け:**  
INV-ARCHIVE = 第2柱（別ジョブ・法務重い）。SHIFT-METER = 旗艦を最速で「お金になる尖り」にする楔。P0 完了後は **SHIFT-METER を先に出荷**し、INV-ARCHIVE は表現ゲートと並行でよい。

---

## 16. 別プロダクト — ZoneBoard（戦術ボード · 2026-07-04）

**判定:** **PARK（本線外）** — SUGUDASU / SUGUDASU Sports には載せない。  
**ブランド:** ZoneBoard · **ドメイン:** `zoneboard.app`（`zoneboard.com` はプレミアム約64万で不取得）

| 正本（移行先） | パス |
|----------------|------|
| リポジトリ | `C:\asl_dev\zoneboard` |
| プロダクトメモ | `C:\asl_dev\zoneboard\docs\PRODUCT_NOTE.md` |
| **Agent 引き継ぎ** | `C:\asl_dev\zoneboard\docs\AGENT_HANDOFF.md` |
| Token 経済圏 | `C:\asl_dev\zoneboard\docs\TOKEN_ECONOMY.md`（[RTK](https://github.com/rtk-ai/rtk) · [CodeGraph](https://github.com/colbymchenry/codegraph)） |
| ポインタ（本リポ） | [`TACTICS_BOARD_PRODUCT_NOTE.md`](TACTICS_BOARD_PRODUCT_NOTE.md) |

### 16-1. 一文

コート俯瞰の戦術ボード。Googleスライド代替。**長時間セッション**（Privnote型と単位経済が違う）。差別化は配信時キャンバス最大化 + ユーザーロゴ透かし。

### 16-2. 要約のみ（詳細は zoneboard リポ）

| 項目 | 内容 |
|------|------|
| ペルソナ | 解説 YouTuber · 部活監督（SUGUDASUの会社員・工事監督とは別） |
| UX芯 | ピッチ ≥80% · 配信モード · 自分のロゴ透かし · WebcamはOBS側 |
| 次の作業 | **SPEC.md**（実装は仕様後）· 別 Agent は `AGENT_HANDOFF.md` から |

---

## 18. 希望順位割当（ドラフト会議型 · 2026-07-09）

**判定:** **GO（実装開始）** — 独立 `match-board`。`group-split` は初期案生成として連携。

| 項目 | 内容 |
|------|------|
| **一文** | 第1〜3希望と定員枠から配属案を作り、会議で手直しする非送信シミュレーションボード |
| **実装先** | `match-board`（独立プロダクト） |
| **なぜ跳ねるか** | 新卒配属 · **ゼミ配属** · **マーケ棚割（人気SKU枯れ/不人気余り）** · 研修分科会 · 商談会など |
| **fair-draw との境界** | 抽選・証跡 vs 希望マッチング・合意形成 — **別ジョブ** |
| **必須要件** | JSON エクスポート/インポート（長時間会議 · 案A/B · 中断再開） |
| **正本** | [`DRAFT_ASSIGNMENT_PRODUCT_NOTE.md`](DRAFT_ASSIGNMENT_PRODUCT_NOTE.md) |
| **起源** | ルート `Draft会議.md` · `draft_meeting.md` |

---

## 19. SUGUDASU PDF記入（`pdf-fill` · 2026-07-22）

**判定:** **GO（コア採用）**  
**Tier:** **A**  
**仮 id:** `pdf-fill` · **productName:** SUGUDASU PDF記入  
**設計正本:** [`../products/pdf-fill/`](../products/pdf-fill/)  
**Backlog:** [`../BACKLOG.md`](../BACKLOG.md) §1-16

憲法 [`PRODUCT_CONSTITUTION.md`](../product/PRODUCT_CONSTITUTION.md) の判定順に従い採点した。

### 19-1. テンプレ記入（§10）

### 案名: SUGUDASU PDF記入（提出用PDF完成）

- 主ペルソナ: **P-B**（実務マイクロ修正職人）— 行政・保険・契約など年数回の提出書類。副: P-C（帳票・印・黒塗り文脈）
- SUGUDASU適合: **F1◎ F2◎ F3◎ F4◎ F5◎ F6◎ F7○**（印影・契約の法的効力は断定しない）
- 市場: M1○〜◎（PDF記入・印鑑・黒塗り）· M2◎（非送信×提出専用×印刷WF置換）· M3○（編集ソフト土俵は红海・提出土俵は空白）· M4△〜○ · M5◎（`stamp`·`mask`·帳票）· M6○ · M7○
- 判定: **GO**
- Tier: **A**
- 差別化1文: **Acrobat代替ではなく、「印刷→手書き→スキャン」をブラウザ内・非送信で終わらせる提出用ツール**
- 縮小版（HOLDの場合）: —（GOのため不要）
- 既存ツールとの関係: **新規**（`mask`=画像秘匿 · `stamp`=印影生成 · `pdf-images`=抽出。いずれも記入・提出完成ではない）

### 19-2. Persona → Pain → 市場 → F → ラベル

| 段階 | 結論 |
|------|------|
| **Persona** | P-B 主。年数回だけ PDF に書いて提出する人 |
| **Pain** | 提出のために印刷・手書き・スキャン（または重い編集ソフト）が必要になる |
| **市場** | 適合◎・市場○〜◎ → コア GO・Tier A（編集ソフト競争に乗ると埋もれるため枠を固定） |
| **F1〜F7** | 下表。Sync 分岐不要（共有・クラウド保存が本質ではない） |
| **ラベル** | **GO**（コア） |

#### F1〜F7

| # | 判定 | 根拠 |
|---|------|------|
| F1 登録不要 | ◎ | URL を開いて即利用 |
| F2 データ非送信 | ◎ | pdf.js / pdf-lib / Canvas のみ・端末内 |
| F3 静的配信 | ◎ | Pages Free 想定 |
| F4 1ファイル完結寄り | ◎ | `tools/pdf-fill.html` + 共有アセット想定 |
| F5 実務3分課題 | ◎ | 開く→書く→押す→塗る→提出用PDF |
| F6 印刷/PDF価値 | ◎ | 成果物そのものが提出用PDF |
| F7 過剰断定回避 | ○ | 印影・契約・行政の適法性は断定しない（FAQ・免責） |

### 19-3. 境界（再提案防止）

| やる | やらない（Reject / 別判定） |
|------|------------------------------|
| テキスト追加・印鑑/画像貼付・黒白塗り・焼き付けDL | Acrobat/Foxit 型の総合編集 |
| 提出完了体験（ファイル名提案含む） | 既存文字編集・ページ結合分割・フォーム設計 |
| OCR喪失の受け入れ | サーバー変換・クラウド下書き（Sync 候補なら別IDで再判定） |

**競合定義:** Acrobat ではない。**印刷→手書き→スキャン**。

### 19-4. 実装メモ（台帳上の位置）

- 設計ドキュメント作成済（2026-07-22）。**コード未着手**。
- 次: 技術スパイク（1ページ表示→オーバーレイ→ラスタ→DL）→ MVP。詳細順は [`../products/pdf-fill/README.md`](../products/pdf-fill/README.md)。
- `png-to-webp`（§1-2 · P1）や Sync 旗艦とは別レーン。PDF/画像兄弟として `stamp`·`mask` 導線を後で足す。

---

## 17. file-transfer（ファイル送信）— 2026-07-25

| 項目 | 内容 |
|------|------|
| **id** | `file-transfer` |
| **判定** | **Outside Scope / Secret Product**（コア GO 不可 · Sync 非適合＝アカウント必須と衝突） |
| **理由** | F3（静的Pages）を破る常時シグナリングが本質。公開カタログ・Hub 非掲載。 |
| **置き場** | `secret/file-transfer/` · Cloudflare Workers + Durable Objects |
| **URL** | パス型 `/s/{token}` · 使い捨て · noindex |
| **正本** | [`secret/file-transfer/README.md`](../../secret/file-transfer/README.md) |

---

## 18. uragami（裏紙）— 説明モード — 2026-07-26

| 項目 | 内容 |
|------|------|
| **id** | `uragami` |
| **争点** | 名前付き「説明モード」（画面いっぱい · モード切替） |
| **判定** | **Reject（モード）** · Fit/Zoom・境界強化は合憲 |
| **判例** | [`CASE-2026-008`](../legal/CASE_LAW.md#case-2026-008) |
| **正本** | [`../products/uragami/`](../products/uragami/README.md) |

---

## 20. mention（SUGUDASU Mention）— 2026-07-27

| 項目 | 内容 |
|------|------|
| **id** | `mention` |
| **判定** | **条件付き GO**（コア思想 · Chrome Extension Side Panel 先行）· Sync 不要 |
| **届け方** | Extension 本命 · `/mention` は LP · インストール導線のみ |
| **Action Engine** | ルール + 編集可能テンプレ + `{{変数}}` · **LLM なし** |
| **Mission** | Find it. Done. · Mention → Done |
| **憲法境界** | 感情分析 Reject · 返信断定 Reject · 監視/通知/BI Reject · Webhook はユーザー明示のみ |
| **判例候補** | [`../legal/logs/2026-07-27_mention_constitution_review.md`](../legal/logs/2026-07-27_mention_constitution_review.md)（Case Law 未昇格） |
| **正本** | [`../products/mention/`](../products/mention/README.md) |
| **実装** | **α v0.1.0** · `extensions/mention/` · LP `/mention` · Hub 未掲載 · BACKLOG §1-17 |

### 20-1. Persona · Pain

- **Persona:** 自社言及を見つけた瞬間の広報 · 店舗 · CS · 経営
- **Pain:** 見つけたあとの往復（返信文起こし · Slack · メモ帳 · 元ページ）。分析したいのではない。終わらせたい。

### 20-2. F1〜F7（要約）

| # | 判定 | メモ |
|---|------|------|
| F1 | ◎ | 登録不要 |
| F2 | ◎ | IndexedDB 端末内 · SUGUDASU 管理下へ業務データ非保存。Webhook はユーザー設定 URL への明示送信のみ（C-05） |
| F3 | △→レーン分離 | 作業 UI は Extension。Pages は静的 LP |
| F4 | △→レーン分離 | `tools/*.html` 単体ではない。`extensions/mention/` |
| F5 | ◎ | Side Panel で Find → Action → Done |
| F6 | △ | 帳票PDFは主価値ではない（共有テキストが成果物） |
| F7 | ◎ | 低星の返信断定禁止 · 注意付き Action |

### 20-3. 境界（再提案防止）

| やる | やらない |
|------|----------|
| 構造シグナル → Action ボタン → 定型展開 → Done | 感情分析 · LLM 文案生成 · 監視 · 通知 · BI |
| Current Tab / DOM の端末内読取 | サーバー収集 · 自動クロール |
| ユーザー編集テンプレ | 「生成」「AIが書きました」 |

---

## 21. 構造ビュー姉妹 — XML / HTML（HOLD · 2026-08-14）

**きっかけ:** `json-view`（[JSON構造](https://sugudasu.com/json-view)）出荷後の議論。XML 同様のニーズはあるか · HTML は AI 文脈で増えるか。  
**決定:** **いまは作らない（HOLD）**。需要ログ・再燃条件が揃うまで実装しない。  
**関連 SSOT:** `docs/notes/JSON_VIEW_SPEC.md` §7b

### 21-1. 判定

| 案 | SUGUDASU適合 | 市場・Pain（P-B） | 判定 | メモ |
|----|--------------|-------------------|------|------|
| **XML構造**（json-view 同型） | ◎（貼る・見る・パス・非送信） | △ | **HOLD** | SOAP/基幹連携には痛いが母数は JSON より狭い。表変換でも XML は恒久対象外（`TABLE_CONV_TOOL_SPEC`） |
| **HTML構造**（木表示 · パス） | ○ | △→○の芽 | **HOLD** | AI が吐く HTML の確認・箇所コピー需要は増えうる。ただし「編集器」「ブラウザ再現」に膨らむと F5/境界割れ |

### 21-2. 再燃条件（どれか満たしたら再ジャッジ）

1. Hub 検索・定性FB・Issues で「XML」「HTMLツリー」「AIのHTMLを確認」が **繰り返し**来る  
2. `json-view` 利用ログで「似たジョブの欠落」が明確（推測だけは不可）  
3. 仕様を **貼る・見る・探す・パス/値コピー** に閉じられ、編集・プレビュー・修復を OUT にできる  

### 21-3. いまやらないこと（再提案防止）

| やる（将来の最小） | やらない |
|--------------------|----------|
| json-view と同ジョブの縮小版 | 万能フォーマットビューア1ページ |
| 非送信 · 登録不要 | HTML ライブプレビューを主価値にする |
| AI文脈は「確認・持ち帰り」まで | 「AIが直したHTML」生成・修復保証 |

### 21-4. 縮小版（HOLD 時の置き場）

- 実装チケットは切らない  
- Backlog 必須化しない  
- 本節 + `JSON_VIEW_SPEC` §7b が正本  

---

## 22. 漢字拡大（Reject · 2026-08-14 · CASE-2026-009）

**きっかけ:** 紙に書く直前の漢字巨大表示。DD と、Hub Value / 端末を採用軸にするかの線引き。  
**決定:** **Reject**（未実装。Hub / registry 追加なし）。同一 JTBD の無料 Web が既にある。  
**判例:** [`docs/legal/CASE_LAW.md`](../legal/CASE_LAW.md#case-2026-009)  
**原料:** [`docs/legal/logs/2026-08-14_kanji-magnifier_source.md`](../legal/logs/2026-08-14_kanji-magnifier_source.md)

### 22-1. 判定

| 軸 | 判定 | メモ |
|----|------|------|
| SUGUDASU適合 | ○（F1〜F5 には乗る） | 学習・辞典・なぞりは持たない極小案でも |
| 市場・差別化 | × | 同一 UX の無料 Web が複数。憲法適合は競合も満たす |
| Hub Value | 採用理由にしない | Direct はインフラ。習慣化は存在様式と衝突 |
| Adjacent | × | 帳票・名簿・画像・整形・会議の隣に来ない |
| 端末 | 主軸にしない | 落ちた理由は Tool Value と隣接。スマホだからではない |

### 22-2. 再提案防止

- 「SUGUDASUっぽい」だけでは GO にしない。競合が F1〜F5 を満たすなら、未解決 JTBD か競合では解きにくい制約を特定できなければ Reject
- Hub にあること・ブックマーク再訪をカタログ拡大の理由にしない
- 生活・学習・汎用変換を横連携と呼ばない

---

## 23. PowerToys 一式（Reject · 2026-08-15 · CASE-2026-011）

**きっかけ:** Microsoft PowerToys の摩擦構造分析に基づく戦略監査。ネイティブ特権ユーティリティを SUGUDASU へ翻訳できるか。  
**決定:** **Reject**（一式移植 · 本件新規 HTML 0 · OCR · OS 常駐 · 仮置き Adapt ボタン）。Peek / 出口は CASE-2026-010 のまま Keep。テキスト全画面 Peek · Crop は **着手不可**。一括リサイズ · Normalize 自動判別 · PowerRename は範囲付き PARK（トリガー前は実装しない。Normalize に一括改名を足さない）。  
**判例:** [`docs/legal/CASE_LAW.md`](../legal/CASE_LAW.md#case-2026-011)  
**原料:** [`docs/legal/logs/2026-08-15_powertoys_friction_source.md`](../legal/logs/2026-08-15_powertoys_friction_source.md)  
**レビュー:** [`docs/legal/logs/2026-08-15_powertoys_friction.md`](../legal/logs/2026-08-15_powertoys_friction.md)

### 23-1. 判定

| 軸 | 判定 | メモ |
|----|------|------|
| SUGUDASU適合 | ×（一式） | OS 責務・常駐・設定・学習。ブラウザ完結の Domain 外 |
| 形式変換 JTBD | ○（価値はある） | 主座は既出荷の `table-conv`。仮置きフッター増殖は Reject。Normalize は1テキストの整え |
| 確認 Peek | 出荷済 | CASE-2026-010。画像/PDF。テキスト全画面は着手不可（UT 待ち） |
| 市場・差別化 | 一式では × | PowerToys の簡易 Web 版に見える |
| 新規 HTML | 本件 0 | カタログ全体の凍結ではない。Hub Value では足さない |
| OCR | ×（仮置き） | 90% 精度 = 100% 目視校正。到来しても仮置きには入れない |

### 23-2. 再提案防止

- PowerToys / ランチャー / ウィンドウマネージャ / 画面 OCR のカタログをコアに足さない
- 「摩擦がある」だけでは新規ツールにしない。既存の入口/出口へ翻訳できるなら HTML を足さない
- HOLD を着手可と読まない。PARK はスコープと再開トリガー無しでは書かない
- 仮置きへの形式コピー常時ボタン・矩形クロップ・タブ閉じ破棄は、便利さでは CASE-2026-010 を覆さない
- PowerRename の一括改名を Normalize のトグルに足さない（1つを整える識別を揺らさない）
- 外向けに「機能を増やさない」と宣言しない

### 23-3. PARK 再開（トリガー前は実装しない）

正本は [`docs/legal/logs/2026-08-15_powertoys_friction.md`](../legal/logs/2026-08-15_powertoys_friction.md) の判定表。要約:

- 一括リサイズ · 提出容量: ゲート順は **① 2026-11-15 HOW レビュー → ② その後 Hub/GSC**。Hub/GSC 単独で 11/15 前に製品コードを解禁しない。仮置き・新規圧縮 HTML・既存出口への容量追加には入れない。正本 [`IMAGE_SUBMIT_FIT_DECISION_RECORD.md`](IMAGE_SUBMIT_FIT_DECISION_RECORD.md) · 議論 [`../legal/logs/2026-08-15_image_compress_submit_pain.md`](../legal/logs/2026-08-15_image_compress_submit_pain.md) · 草案 [`IMAGE_BATCH_RESIZE_SUBMIT_HOW_20261115.md`](IMAGE_BATCH_RESIZE_SUBMIT_HOW_20261115.md)。**公開 roadmap には今載せない**（11/15 GO 後に `considering` を再審）
- リサイズ→赤入れ一括注入: **Reject**（HOW §11.6）。赤入れ画像キュー切替: **PARK（annotate HOW）** · **公開 roadmap 載せない** · 再開は annotate 単体 HOW 草案のあと（提出リサイズの 11/15 ゲートとは別）
- Normalize 自動判別: 貼り先プリセットの取り違えが主摩擦になったとき。ソース推定でプリセット切替は再開条件にしない
- Crop: **製品外**プロトタイプでユーザーに聞いたあと。会議室だけでは再開しない。ラボ `docs/products/clip-stash/lab/`

---

## 24. TXT-Crypter 型テキスト暗号URL（Reject · 2026-08-15 · CASE-2026-012）

**きっかけ:** [TXT-Crypter](https://tc.chigusa-web.com/) 観測と「F2/F3一致だから SUGUDASU に載せる」提案（Secret Copy Link · 仮置き暗号ロック · Wiki埋め込み）。  
**決定:** **Reject**（コア新規暗号URL HTML · Vault · 仮置き暗号退避 · Wiki埋め込み主座 · チャット Secret Link のコア掲載）。技法（クライアント暗号＋URLペイロード）は製品 GO の根拠にしない。  
**判例:** [`docs/legal/CASE_LAW.md`](../legal/CASE_LAW.md#case-2026-012)  
**ログ:** [`docs/legal/logs/2026-08-15_txt_crypter_url_crypto.md`](../legal/logs/2026-08-15_txt_crypter_url_crypto.md)

### 24-1. 判定

| 軸 | 判定 | メモ |
|----|------|------|
| F1〜F4 技法 | ○（相似） | 登録不要 · ブラウザ完結 · 静的 · サーバ非保存データ |
| Persona / Pain | ×（コア製品） | 保管・パスフレーズ運用。Copy-First 持ち帰りと別 |
| 市場 | × | 同型無料が既にある（CASE-009） |
| C-10 | × | テキスト暗号ユーティリティカテゴリ |
| 仮置き連携 | × | CASE-010/011 · 変質・加工しない |

### 24-2. 再提案防止

- 「非送信・ステートレスだから GO」で始めない
- Vault UI を削っただけでは Wiki 埋め込みは Reject のまま
- 仮置きに暗号ボタンを足さない
- Secret / 別置きの再審は立法事実必須（コア Hub 化しない）

---

## 25. SUGUDASU ページ抜き（`pdf-pick` · 2026-08-19）

**判定:** **GO（コア採用）**  
**Tier:** **A**  
**id:** `pdf-pick` · **productName:** SUGUDASU ページ抜き  
**設計正本:** [`PDF_PICK_SPEC.md`](PDF_PICK_SPEC.md)

憲法 [`PRODUCT_CONSTITUTION.md`](../product/PRODUCT_CONSTITUTION.md) の判定順に従い採点した。

### 25-1. テンプレ記入（§10）

### 案名: SUGUDASU ページ抜き（渡していいページだけ PDF）

- 主ペルソナ: **P-B**（実務マイクロ修正）— 複合機で一括スキャンした束を相手に渡す直前。副: 現場事務
- SUGUDASU適合: **F1◎ F2◎ F3◎ F4◎ F5◎ F6◎ F7○**
- 市場: M1◎（PDF分割・ページ抽出の検索は厚い）· M2◎（非送信 × 混入ページを渡さない）· M3○（ilovepdf 等は红海・アップロードが楔）· M4△〜○ · M5◎（赤入れの直前）· M6○ · M7○
- 判定: **GO**
- Tier: **A**
- 差別化1文: **Acrobat/Toolbox ではなく、「渡してはいけないページが混ざったスキャン」を端末内で束から外す**
- 既存ツールとの関係: **新規**（赤入れ=ページ上を隠す · PDF記入=書類全体を完成 · PDF画像抽出=埋め込み画像。いずれもページ単位の残す／落とすではない）

### 25-2. Persona → Pain → 市場 → F → ラベル

| 段階 | 結論 |
|------|------|
| **Persona** | P-B 主。スキャン束を相手へ渡す人 |
| **Pain** | 他案件・個人情報ページが混ざり、渡すのは一部だけにしたい |
| **市場** | 適合◎・市場○〜◎ → コア GO。アップロード型が解けない制約（混入 PII）が楔 |
| **F1〜F7** | 下表。Sync 分岐不要 |
| **ラベル** | **GO**（コア） |

#### F1〜F7

| # | 判定 | 根拠 |
|---|------|------|
| F1 登録不要 | ◎ | URL を開いて即利用 |
| F2 データ非送信 | ◎ | pdf.js / pdf-lib のみ・端末内。元 PDF はメモリのみ |
| F3 静的配信 | ◎ | Pages Free |
| F4 1ファイル完結寄り | ◎ | `tools/pdf-pick.html` + 共有アセット |
| F5 実務3分課題 | ◎ | ドロップ → 選ぶ → DL |
| F6 印刷/PDF価値 | ◎ | 成果物が渡す用 PDF |
| F7 過剰断定回避 | ○ | 「渡してよい」の判定はユーザー。AI判定しない |

### 25-3. 境界（再提案防止）

| やる | やらない |
|------|----------|
| 選んだページを文書順で 1 PDF にする | PDF Toolbox（結合・回転・圧縮の箱） |
| オプトインで残すページを選ぶ | `pdf-fill` / `annotate` に分割を足す |
| 残ページ上の秘匿は赤入れへ渡す | 読書の分割表示（duo-reader / FRACTO · Outside Scope） |
| Document 上限 40MB/50p を共有 | 上限を独断で上げる · 51p の自動スライス |

CASE-2026-009: 「PDF 操作が無いから足す」では GO しない。独立 JTBD（渡す直前に混入ページを外す）があるから GO。

### 25-4. 実装メモ

- 仕様: [`PDF_PICK_SPEC.md`](PDF_PICK_SPEC.md)
- 技術: `sg-pdf-vendor` · `sg-pdf-limits` · pdf-lib `copyPages`（ラスタ化しない）
- Next path: 完了後の次の1本は **赤入れ**（残したページ上にまだ隠すものがある）

---

## 26. SVG→PNG 独立ツール — 2026-08-22

| 項目 | 内容 |
|------|------|
| **id** | 未発行（`svg-to-png` 等を今切らない） |
| **判定** | **HOLD**（独立 HTML）· **Reject**（既存変換/トリムへ混在 · オールインワン） |
| **判例** | [`CASE-2026-014`](../legal/CASE_LAW.md#case-2026-014) |
| **ログ** | [`../legal/logs/2026-08-22_svg_to_png.md`](../legal/logs/2026-08-22_svg_to_png.md) |
| **市場** | 適合○ · M3 高 · Web 職の便宜 ≠ P-C の反復 |
| **次手** | `png-to-webp`（P1）が先。再審は Convertio に預けられない反復の証明 |

### 26-1. 営業・事務の遭遇（立法事実）

Web 職は否応なく SVG に当たる。営業・事務は拡張子名では探さない。(1) 広報のロゴキット (2) サイトのマーク保存 (3) 印刷入稿 (4) たまに Office の図を SVG 保存。日常の「貼れない画像」の主犯は WebP。検索語は「ロゴ パワポ 貼れない」。

---

## 28. ブラウザ内スクショ／画面録画（固定画角・取説動画）— 2026-08-25

**提案:** ブラウザアプリで任意サイズ・任意場所のスクショと動画レコード。取説の動画版、客先提出用に同じ大きさ・同じ画角で残したい。

### 28-1. 役員会（要約）

| 役 | 評決 | 要点 |
|----|------|------|
| **CPO** | No-GO | Pain は本物だが、仕事の本体は「撮る」ではなく「同じ枠で残す」。後者は既存 `image-trim` / `clipboard-trim` / `annotate` の延長。前者は OS キャプチャ製品カテゴリ |
| **CTO** | No-GO | `getDisplayMedia` + MediaRecorder は技術的に可能だが、権限ダイアログ・共有インジケータ・タブ/ウィンドウ選択・長尺メモリは F5 と期待値を壊す。任意場所は拡張/ネイティブ領域 |
| **CMO** | No-GO | M3 高い。Win+Shift+S · Cmd+Shift+5 · ShareX · Loom · Snagit · 拡張が筋肉記憶。非送信は競合も満たす（CASE-009） |
| **Senior UI/UX** | No-GO | 「任意サイズで任意場所」は設定地獄になりやすい。固定プリセットだけに削ると製品名が死ぬ |
| **HCI / Cognitive** | No-GO | 取説動画は制作フロー（台本・編集・音声）。SUGUDASU の「開く→使う→閉じる」滞在様式と対立 |
| **憲法監査** | Reject（一式） | Domain 前工程逸脱リスク · Anti「複雑にしない」· T17 HOLD 先例 · CASE-009 コモディティ線 |

### 28-2. Persona → Pain → 市場 → F → ラベル

| 層 | 判定 |
|----|------|
| **Persona** | 総務・サポート・営業の「客先資料用スクショ」はペルソナ内。取説動画クリエイターは外縁 |
| **Pain** | 画角・サイズのばらつきは実在。ただし解決手段は「キャプチャアプリ新設」より「撮ったあと固定枠に揃える」が主 |
| **市場** | M1○ · M2×（非送信が楔にならない）· **M3◎高** · M4×（OS標準が先）· M5△（annotate 直前だが弱い） |
| **F1–F4** | 短尺ローカルなら適合可 |
| **F5** | 権限・領域選択・録画編集で 3 分課題を超えやすい |
| **F6** | 静止画は弱く可。動画マニュアルは印刷/PDF価値が主座にならない |
| **ラベル** | **Reject**（独立のスクショ＋録画ブラウザアプリ） |

### 28-3. 縮小案の扱い

| 縮小案 | 判定 |
|--------|------|
| クリップボード画像 → **保存矩形**で同じ画角を繰り返し切り出し（Workflow A） | **GO** — `image-trim` 固定枠モード拡張 · 新規 id なし · SSOT: [`IMAGE_TRIM_FIXED_FRAME_SPEC.md`](IMAGE_TRIM_FIXED_FRAME_SPEC.md) |
| クリップボード画像 → 固定**出力**サイズ／アスペクトのみ（cover-fit 既存） | **出荷済** — 既存 `image-trim` 出力サイズモードで充足 |
| ブラウザ内ショート録画→GIF（T17） | **HOLD 維持**（着手しない） |
| 取説動画の編集・音声・タイムライン | **Outside Scope** |

### 28-4. 決定（独立スイート）

| 項目 | 値 |
|------|-----|
| **判定** | **Reject**（提案どおりの一式） |
| **先例** | T17 HOLD · CASE-2026-009 · CASE-2026-011（カテゴリ一式） |
| **ログ** | [`../legal/logs/2026-08-25_browser_capture_suite.md`](../legal/logs/2026-08-25_browser_capture_suite.md) |
| **次手** | 固定枠は §28-5 へ。録画スイートは作らない |

### 28-5. 固定枠モード（`image-trim` 拡張）— 2026-08-25

**Pain:** Win+Shift+S は領域座標を保存できない。客先提出・取説用に**同じ矩形**で切り出したい。

**Workflow A（採用）:** OS で同じウィンドウ全体を撮る → 貼付 → 保存矩形 `{x,y,w,h}` を適用（比例スケール可）→ ガイド確認 → PNG コピー/保存。

| 項目 | 値 |
|------|-----|
| **判定** | **GO**（DD 確定 · 実装は Backlog §1-18） |
| **載せ先** | 既存 `image-trim` · `sg-segment` で「出力サイズ｜固定枠」 |
| **新規 id** | **なし** |
| **境界** | 提出長辺/容量（IMAGE_SUBMIT_FIT Reject）· ブラウザ内キャプチャ/録画 · 新規 HTML 禁止 |
| **SSOT** | [`IMAGE_TRIM_FIXED_FRAME_SPEC.md`](IMAGE_TRIM_FIXED_FRAME_SPEC.md) |
| **実装** | **v0.1 出荷済**（v0.2 ガイド強化は未） |

---

## 29. 関連ドキュメント

| パス | 内容 |
|------|------|
| `secret/file-transfer/README.md` | **Secret ファイル送信** · Workers シグナリング |
| `docs/products/mention/` | **Mention** 設計正本（README · philosophy · specification） |
| `docs/notes/PDF_PICK_SPEC.md` | ページ抜き · 台帳 §25 GO |
| `docs/notes/IMAGE_TRIM_FIXED_FRAME_SPEC.md` | image-trim 固定枠モード · 台帳 §28-5 GO |
| `docs/products/pdf-fill/` | **PDF記入** 設計正本（README · philosophy · specification · ui-ux · technical-design · decisions） |
| `docs/notes/DRAFT_ASSIGNMENT_PRODUCT_NOTE.md` | 希望順位割当 · ユースケース · 境界 |
| `docs/notes/LOTTERY_PRIZE_LAW_TOOL_SPEC.md` | lottery 実装SSOT |
| `docs/notes/JSON_VIEW_SPEC.md` | json-view · **§7b XML/HTML HOLD** |
| `docs/legal/CASE_LAW.md` CASE-2026-009 | 漢字拡大 Reject · カタログ線引き |
| `docs/legal/CASE_LAW.md` CASE-2026-011 | PowerToys 一式 Reject · 新規 HTML 0 · OCR |
| `docs/legal/CASE_LAW.md` CASE-2026-014 | SVG→PNG HOLD · 混在 Reject |
| `docs/notes/REVENUECAT_SOSA_SUGUDASU_SSOT.md` | SOSA調査ログ + GTM/UX転用SSOT |
| `docs/notes/SUGUDASU_SYNC_LINE.md` | Sync ライン正本 · 旗艦 Schedule |
| `docs/notes/TACTICS_BOARD_PRODUCT_NOTE.md` | ZoneBoard へのポインタ（正本: `C:\asl_dev\zoneboard`） |
| `docs/prompts/sync-micro-saas-dd-handoff.md` | マイクロSaaS DD 引き継ぎ · プロンプト |
| `docs/prompts/sync-product-combo-jump-prompt.md` | 組み合わせ探索プロンプト |
| `docs/BACKLOG.md` §15 | lottery タスク |
| `docs/BACKLOG.md` §1-16 | pdf-fill タスク |
| `docs/BACKLOG.md` §1-17 | mention（Extension）タスク |
| `docs/DESIGN_GUIDELINE.md` §1 | ペルソナ・トーン |
| `docs/BACKLOG.md` §0 | SUGUDASU前提（静的・非送信） |
| `docs/product/PRODUCT_CONSTITUTION.md` | 採用基準 F1〜F7（憲法正本） |
