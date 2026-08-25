# SUGUDASU Identity / Market Exploration Base

**Status:** 探索・議論整理用。**最終仕様ではない。**  
**更新:** 2026-08-09  
**Purpose:** 「SUGUDASUとはなにか？どう進むのか？」を後日議論するための **議論の地図**。市場ポジション · 発見経路 · メッセージ · コンテンツ方針の変遷を残す。 · §4.5 に Ternlight 見送りを追記。
**Brand Project:** Phase 2〜4 のたたき台（[`../brand-project/BRAND_PROJECT_CHECKLIST.md`](../brand-project/BRAND_PROJECT_CHECKLIST.md)）  
**生ログ（L0）:** [`identity-evolution/`](identity-evolution/README.md)

**重要:** 本書は「現在の正解」を固定しない。ブレはバグではなく前提差。憲法・製品正本を上書きしない。

---

## 0. 既存正本との分離（必読）

| 系統 | 何か | 正本 | 本書との関係 |
|------|------|------|----------------|
| **A. ブランド憲法** | 何者として存在してよいか | [`../brand/BRAND_CONSTITUTION.md`](../brand/BRAND_CONSTITUTION.md) · [`../legal/`](../legal/README.md) | **上書きしない**。衝突は Case 候補 |
| **B. 製品採用基準** | 何を作ってよいか | [`../product/PRODUCT_CONSTITUTION.md`](../product/PRODUCT_CONSTITUTION.md) | 同上 |
| **C. Sync 探索** | Room / P2P / マネタイズ横断 | [`SYNC_EXPLORATION_BASE.md`](SYNC_EXPLORATION_BASE.md) | **溶融しない**。リンクのみ |
| **D. 本探索（Identity / GTM）** | 定義の揺れ · 発見 · 媒体 · 進み方 | **本書** | 仮説・変遷・OPEN の地図 |

### タグ凡例

| タグ | 意味 |
|------|------|
| `[DECIDED]` | 本探索内で明確に採用（**≠ 憲法改正**） |
| `[LEANING]` | 有力だが将来変更可能 |
| `[HYPOTHESIS]` | 仮説・検討案 |
| `[REJECTED]` | 本探索では採用しない方向 |
| `[OPEN]` | 未決定 |
| `[CONSTRAINT]` | 憲法・事業条件からの制約 |

**タグのスコープ:** 特記なき限り **系統 D**。憲法由来は `[CONSTRAINT]` と明示する。

### 文書ルール

- 結論だけの仕様書にしない · 変遷を消さない  
- 思想（identity）と実行タスク（今週の投稿）を混ぜない  
- VC 視点とユーザー視点を混ぜない  
- 実務ガイド / note / Zenn へ流す前に、該当節のタグが `[LEANING]` 以上か確認する  

---

## 1. スナップショット一覧（ブレの索引）

| ID | 日付 | 問い | 当時の前提 | 生ログ |
|----|------|------|------------|--------|
| S-2026-08-a | 2026-08 | 集客フェーズで何者として発見されるか | プロダクト群は揃いつつある · 「何を作るか」より「どう発見されるか」 | [`identity-evolution/2026-08_marketing-identity-wall.md`](identity-evolution/2026-08_marketing-identity-wall.md) |

*追記ルール: 壁打ちのたびに1行だけ足す。全文要約は任意・後追いでよい。*

---

## 2. 「SUGUDASUとは何か」候補定義の変遷

| 時期 | 候補定義 | 状態 | 注 |
|------|----------|------|-----|
| 憲法（常時） | 前工程を黙って片付ける隣の席の同僚 · ブラウザ完結の実務 | `[CONSTRAINT]` | 正本は憲法。本書は言い換えの揺れを扱う |
| S-2026-08-a | **企業PCで安心して使える、ブラウザ完結の実務工具箱** | `[LEANING]` | AI / ノーコード / Vibe / マイクロSaaS ではない、と明示 |
| — | 「30個の便利ツールがあります」で売る | `[REJECTED]` | 誰にも刺さらない（同スナップショット） |

*後続スナップショットで定義が揺れたら行を追加し、旧行は消さずタグだけ更新。*

---

## 3. 誰に刺さるか（Persona / Tier）

| 項目 | 内容 | 状態 | 出典 |
|------|------|------|------|
| 憲法 Persona | 幹事・前工程を片付ける同僚 | `[CONSTRAINT]` | Brand Constitution |
| Tier 仮説 | 壁打ち内の Tier1〜3 | `[OPEN]` | S-2026-08-a 生ログ — L1 への抽出は未着手 |

---

## 4. 発見されるか（GTM / ポジション仮説）

| 仮説 | 状態 | メモ |
|------|------|------|
| 課題は「何を作るか」ではなく「どう発見されるか」 | `[LEANING]` | S-2026-08-a |
| 縦軸: 業務特化 / 横軸: ブラウザ完結↔クラウド依存 で Canva·Notion 等と対比 | `[HYPOTHESIS]` | マップは生ログ |
| SEO · note · Zenn · X 等のチャネル配分 | `[OPEN]` | 実行カレンダーは下節の正本へ |

---

## 4.5 技術候補の見送り（ブラウザで十分完結するか）

壁打ち生ログ（S-2026-08-a）および 2026-08-09 追記。憲法本文の改正ではない。`[REJECTED]` は **本探索・現行コア方針としての非採用**。

| 候補 | 何をしたか | 状態 | 理由（要約） |
|------|------------|------|----------------|
| **Ternlight**（軽量 WASM embedding · 通信なし on-device） | 通信なしブラウザ内 AI として検討 | `[REJECTED]` | 「ブラウザでできる」ではなく「**ブラウザで十分できる**」問題だけを扱う。embedding / 巨大モデル系はブラウザ制約を壊しうる。性能単独の見送りではない。参照: [ternlight](https://github.com/soycaporal/ternlight) · 生ログ「ternlightを見送った話」 |
| 巨大 LLM · サーバ推論 · 法律 DB 等 | 同議論で列挙 | `[REJECTED]` | 同上（前工程・判断残しとも衝突しやすい） |

**変更確認（Smart Diff）への含意:** マッチングに端末内 embedding / OCR-AI を載せる案も、偽の確定（Candidate→Change）と資源・品質の両面で現行 MVP には混ぜない。Zenn では「検討したが採用しなかった」として書いてよい（採用予定と読める書き方は禁止）。

**EasyOCR 等:** 口頭検討の記憶はありうるが、本リポに正式検討ログは未整備。断定して書かない。OCR 非採用自体は製品境界（Loss Aware）として別途固定済み。

---

## 5. コンテンツチャネルへの使い方（ガイド · note · Zenn）

本書は **ネタと禁止の地図**。記事本文の正本ではない。

| チャネル | 正本（実行） | 本書から借りてよいもの | 借りてはいけないもの |
|----------|--------------|------------------------|----------------------|
| **実務ガイド** `/guides` | [`GUIDES_CONTENT_STRATEGY.md`](GUIDES_CONTENT_STRATEGY.md) | Problem 起点の切り口 · 「工具箱」言い換え · 直さない／判断は残す系の思想 | `[HYPOTHESIS]` のままのポジション図をガイド本文に固定すること |
| **note** | [`NOTE_BROWSER_SERIES_OUTLINE.md`](NOTE_BROWSER_SERIES_OUTLINE.md) ほか | Story / 習慣・発見の仮説 | 未タグの壁打ち全文のコピペ |
| **Zenn** | [`ZENN_EDITORIAL_PLAN.md`](ZENN_EDITORIAL_PLAN.md) | Build / 設計意図 · 非送信・ブラウザ完結の説明軸 | マーケ用スローガンを技術記事の結論にすること |
| **Hub / LP** | Brand Phase 3 · 命名 Playbook | `[LEANING]` 以上の一文だけ | `[OPEN]` / 生ログの長い議論 |

**昇格ルール（コンテンツへ）**

1. L1 で `[LEANING]` または `[DECIDED]`  
2. 憲法 `[CONSTRAINT]` と衝突しない  
3. 該当チャネル正本の型（Problem / Story / Build 等）に載せる  
4. ユーザー向けに `docs/` パスを出さない（[`USER_FACING_COPY_VISIBILITY.md`](USER_FACING_COPY_VISIBILITY.md)）

---

## 6. OPEN（次回「どう進むか」セッション用）

- [ ] S-2026-08-a 生ログから Tier・チャネル仮説・捨て候補をタグ付きで本ファイルへ抽出する  
- [ ] Phase 2（市場戦略）の成果物タイトルと本書の章の対応を決める  
- [ ] 「今の一文定義」を Hub に載せるか — Case / DECISION が要るか判断する  
- [ ] Sync Exploration（系統 C）とメッセージが衝突しないか四半期で突合する  
- [ ] **「DXの本質」ネタ** — 未議論。変更確認 Zenn には無理に入れない。別ポスト候補（下記 §6.1）

### 6.1 コンテンツ種火 — 「DXの本質」（未議論 · `[OPEN]`）

**置き場:** 変更確認 / Diff の技術稿とは分離。note「引き算の記録」またはブランド横断の1本が候補。  
**触発:** 非送信・ブラウザ完結 → 限界＝ブラウザの限界 · 枯れた技術優先 · Ternlight 見送り、など「何をやらないか」の議論の延長。  
**まだ決めていないこと:** DX をどう定義するか · SUGUDASU の一文との関係 · 媒体（note / Zenn / ガイド）  
**仮の問い（議論用 · 結論ではない）:**

- 現場の DX は「新しいシステムを入れること」か、「前工程の操作を減らして判断に戻すこと」か  
- ツールが増えるほど DX が進む、という見方を疑う余地はあるか  
- ブラウザで十分完結する範囲に閉じることが、かえって DX の実務速度になるか  

**書かない（現時点）:** 未議論のまま憲法・Case・Hub コピーへ昇格すること。

---

## 7. 関連リンク

- Brand Checklist: [`../brand-project/BRAND_PROJECT_CHECKLIST.md`](../brand-project/BRAND_PROJECT_CHECKLIST.md)  
- Decision Log: [`../brand-project/DECISION_LOG.md`](../brand-project/DECISION_LOG.md)  
- Sync Exploration: [`SYNC_EXPLORATION_BASE.md`](SYNC_EXPLORATION_BASE.md)  
- Guides: [`GUIDES_CONTENT_STRATEGY.md`](GUIDES_CONTENT_STRATEGY.md)  
- Zenn: [`ZENN_EDITORIAL_PLAN.md`](ZENN_EDITORIAL_PLAN.md)  
- note 系列: [`NOTE_BROWSER_SERIES_OUTLINE.md`](NOTE_BROWSER_SERIES_OUTLINE.md)  
