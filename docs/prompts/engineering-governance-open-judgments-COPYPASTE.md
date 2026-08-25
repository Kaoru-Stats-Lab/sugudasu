# Engineering Governance — 未決判断 COPYPASTE（Board 用）

**更新:** 2026-08-06  
**種別:** 判断依頼（Product / Architecture を混ぜない · 制度増設禁止）  
**前提:** [`../notes/ENGINEERING_GOVERNANCE.md`](../notes/ENGINEERING_GOVERNANCE.md) v0.9 Pilot · **ガバナンス議論凍結**  
**禁止:** 新文書（義解 · Interpretation · Official Commentary）の提案。選択肢は既存ファイルの **1 行訂正** に閉じる。

> Smart Diff 実装開始を優先する。ここは「制度を完成させる」場ではない。矛盾だけを閉じる。  
> 閉じた後はガバナンス議論終了 → Smart Diff 設計・実装へ。制度磨きはしない。

---

## 使い方

1. 下の「コピペ用」を Board（提督 or 外部 AI）に渡す  
2. 各 J-ID に **Adopt A / Adopt B / Adopt C / Defer** を返す  
3. 返ってきた決定だけを `ENGINEERING_GOVERNANCE.md` · Manifest · 必要なら既存ファイルに **最小差分** で反映  
4. 本ファイルの該当 J を `Resolved` にする  

---

## 未決一覧

| ID | 争点 | 衝突している正本 |
|----|------|------------------|
| **J-01** | Manifest は正本か、存在確認の目次か | EG Art.6 / 旧 EG-ADR-004 vs 「Manifest は唯一の正本」指示 |
| **J-02** | Engineering Pilot の判例の置き場 | `docs/legal/CASE_LAW.md` vs `docs/notes/smart-diff/` vs `docs/legal/logs/` |
| **J-03** | **適用範囲**（法体系の分離）— 優先順位の勝負ではない | Brand / Product / Engineering を同一スタックに混ぜない |
| **J-04** | Smart Diff 向け文書の **Identity**（Version 番号は対象外） | Development vs Product vs Architecture Constitution |
| **J-05** | **Pilot 終了条件**（卒業なき Pilot を防ぐ） | EG v0.9 Pilot に卒業条件が未定義 |

---

## コピペ用

````text
# ROLE

あなたは SUGUDASU の判断ボードです。
新しい Governance 文書・義解・Interpretation は提案しないでください。
Smart Diff 実装を止めない範囲で、矛盾だけを閉じます。

# CONTEXT

リポジトリには既に次がある:
- Brand Constitution · Commentary · Case Law（憲法裁判所）
- Product Constitution（F1〜F7 · 採用判定）
- ADR（docs/adr · docs/brand-project/ADR_TEMPLATE.md）
- Architecture Validation / Product Validation プロンプト
- Engineering Governance v0.9 Pilot（docs/notes/ENGINEERING_GOVERNANCE.md）
- Smart Diff Manifest（docs/notes/smart-diff/DESIGN_PACK_MANIFEST.md）
- Smart Diff 作業メモ（docs/notes/smart-diff/DEVELOPMENT_CONSTITUTION.md）

ガバナンス議論は凍結。目的は制度完成ではなく、Smart Diff で制度が耐えるかの検証。

法体系は別物である（混ぜない）:
- Brand Constitution
- Product Constitution
- Engineering Governance

# 判断ルール

- Product 判断と Architecture 判断を混ぜない
- 各 J に Adopt を1つ（A/B/C 等）または Defer
- Defer のときは「誰が・いつ再審するか」を1行
- 決定の Intent（なぜ）を必ず書く
- 新ファイル提案は原則 Reject（既存ファイルの最小差分のみ）
- Version 番号の命名論争（v2 等）は J-04 の対象外

# J-01 Manifest

A: Manifest は存在確認の目次のみ。Version も正本性も持たない。正本は各文書。
B: Manifest は唯一の正本インデックス。README / roadmap / Cursor Rules はリンクのみ。内容複写禁止。
   （Version を Manifest に書くか否かも B の下位で明示）

既存衝突: ENGINEERING_GOVERNANCE Art.6 / EG-ADR-004（A）vs 最新運用指示（B）

# J-02 Engineering 判例の置き場

A: ブランド憲法判断のみ docs/legal/CASE_LAW.md。Engineering 運用知見は docs/notes/smart-diff/ に短い CASE ログ（新ファイル1つまで）。
B: Engineering も docs/legal/CASE_LAW.md または docs/legal/logs/ に積む（種別タグで区別）。
C: Defer — 実装中に最初の1件が出てから決める。

# J-03 適用範囲（優先順位ではない）

争点は「判例 > ADR > Constitution のどちらが上か」ではない。
争点は **どの法体系に何が適用されるか** である。

前提: Brand Constitution / Product Constitution / Engineering Governance は別体系。

A: Engineering Governance の運用規則（Board · Gate · Manifest · Checklist · Pilot）は
   Engineering Governance と Smart Diff 設計運用にのみ適用する。
   Brand Constitution（合憲判断 · LEGAL_INTERPRETATION_GUIDE）には適用しない。
B: Defer — Smart Diff v1 後の Governance v1.0 で適用境界を再確認する。
   （それまでは A 相当で運用し、Brand 合憲手順は触らない）

禁止: Brand の解釈順を本ボードで改正する提案。優先順位の勝負に戻すこと。

# J-04 Identity（Version は対象外）

争点は「v2」ではない。文書の **Identity（何の憲法か）** だけ決める。

既存ファイル docs/notes/smart-diff/DEVELOPMENT_CONSTITUTION.md は作業メモ扱い。

この文書（Smart Diff 向けの確定憲法）の Identity はどれか:

A: Product Constitution（Smart Diff 専用の「何を作るか / 作らないか」）
   — リポジトリ全体の docs/product/PRODUCT_CONSTITUTION.md とは別ファイルのまま
B: Development Constitution（開発プロセス · Gate/Board 運用の製品適用）
C: Architecture Constitution（責務分離 · データフロー · Sync 境界の設計規範）

Version 番号・ファイル名の美観は対象外。Identity 決定後に既存ファイルを最小差分で揃える。
Brand / 全体 Product Constitution への追記は原則しない。

# J-05 Pilot 終了条件

Engineering Governance v0.9 Pilot の **卒業条件** を1つ選ぶ。
条件が無い Pilot は永遠に Pilot になる。

A: Architecture Validation を 3 件通過したら Pilot 終了（Governance v1.0 検討へ）
B: Smart Diff v1 Release をもって Pilot 終了
C: Pilot 期間のみ（終了日時を Board が1行で指定。例: 2026-12-31）

組み合わせが必要なら「主条件 + 副条件」を Intent に書き、Adopt は主条件の文字（A/B/C）とする。

# 出力形式（必須）

## Executive
（3行以内）

## Decisions
| ID | Adopt | Intent（なぜ） | 既存ファイルへの最小差分 |
|----|-------|----------------|--------------------------|
| J-01 | | | |
| J-02 | | | |
| J-03 | | | |
| J-04 | | | |
| J-05 | | | |

## Rejected
（新文書・義解・Brand 解釈順の改正・Version 命名論争など却下したもの）

## Safe to proceed
Identity 確定後の Smart Diff Constitution → Architecture Pack に進んでよいか YES/NO と条件1行
````

---

## Resolved（決定後に追記）

| ID | 決定 | 日付 | 反映先 |
|----|------|------|--------|
| （なし） | | | |
