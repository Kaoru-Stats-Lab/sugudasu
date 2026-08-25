# SUGUDASU Architecture Validation Prompt（設計監査）

**種別:** 設計監査（Architecture Validation）— **コードレビューではない**  
**版:** v1（2026-08-06）  
**用途:** Constitution を制約として固定し、10年運用で破綻する設計だけを摘出する  
**再利用:** Smart Diff · PDF記入 · 写真台帳 · 工程表（Schedule）など、設計文書が揃ったプロダクト  
**禁止との区別:**

| これは | これはしない |
|--------|----------------|
| Architecture Validation | 単なるコードレビュー · リファクタ設計図 |
| Constitution 制約下の破綻探し | 「もっとAIを」「もっとクラウドを」 |
| Browser / Sync 二層の境界監査 | Browser 版の Enterprise 化誘導 |
| Cursor 投入前ゲート | 仕様の擁護・礼賛 |

**関連:** ブランド監査 [`BRAND_AUDIT_PROMPT.md`](BRAND_AUDIT_PROMPT.md) · 実装リファクタ [`../notes/MULTI_AI_CODER_PLAYBOOK.md`](../notes/MULTI_AI_CODER_PLAYBOOK.md) · Sync 線 [`../notes/SUGUDASU_SYNC_LINE.md`](../notes/SUGUDASU_SYNC_LINE.md)  
**Governance:** [`../notes/ENGINEERING_GOVERNANCE.md`](../notes/ENGINEERING_GOVERNANCE.md)（Pilot · 凍結） · Manifest [`../notes/smart-diff/DESIGN_PACK_MANIFEST.md`](../notes/smart-diff/DESIGN_PACK_MANIFEST.md) · 未決 [`engineering-governance-open-judgments-COPYPASTE.md`](engineering-governance-open-judgments-COPYPASTE.md) · COPYPASTE [`smart-diff-architecture-validation-COPYPASTE.md`](smart-diff-architecture-validation-COPYPASTE.md) · RUNBOOK [`architecture-validation-RUNBOOK.md`](architecture-validation-RUNBOOK.md)

---

## いつ使う

1. 新プロダクト／大型拡張の **設計パック**（Constitution · Architecture · ADR · Interface · Roadmap · Tech）ができた直後  
2. Cursor / 実装 Agent に入れる **前**（コードを書く前のゲート）  
3. Browser 肥大化や Sync 境界が疑わしいとき  

**使わない:** 既存ツールの小さな UI 修正 · 単なるバグ修正 · ブランドコピーだけの監査（→ Brand Audit）

---

## 添付する正本（共通 · 必ず）

1. [`BRAND_CONSTITUTION.md`](../brand/BRAND_CONSTITUTION.md)  
2. [`CONSTITUTION_COMMENTARY.md`](../legal/CONSTITUTION_COMMENTARY.md)（「非送信」等は字面だけで読まない）  
3. [`CASE_LAW.md`](../legal/CASE_LAW.md)  
4. [`LEGAL_INTERPRETATION_GUIDE.md`](../legal/LEGAL_INTERPRETATION_GUIDE.md)  
5. [`ANTI_PRINCIPLES.md`](../brand/ANTI_PRINCIPLES.md)  
6. [`PRODUCT_CONSTITUTION.md`](../product/PRODUCT_CONSTITUTION.md)  
7. [`SUGUDASU_SYNC_LINE.md`](../notes/SUGUDASU_SYNC_LINE.md)  
8. 対象プロダクトの設計パック（下記 INPUT）

---

## コピペ用プロンプト（テンプレ）

`{PRODUCT}` と `【INPUT 実体】` を埋めてから外部 AI（または委員会ロール）へ渡す。

````text
# ROLE

あなたは以下7名で構成される独立アーキテクチャ監査委員会です。

・Google Chrome / Web Platform Architect
・Microsoft Office / OpenXML Architect
・PDF Association / PDF Technical Reviewer
・Large-scale Web Application Architect
・Human Computer Interaction (HCI) Researcher
・Enterprise Software Architect
・SUGUDASU Constitution Reviewer

あなた達の仕事は設計を褒めることではありません。

10年以上運用できない設計、
将来破綻する設計、
責務分離の失敗、
保守性の低い設計、
MVPを壊す設計

だけを見つけてください。

仕様を擁護してはいけません。

「もっとAIを入れましょう」
「もっとクラウドを使いましょう」

というレビューは禁止です。

レビューは必ず

「SUGUDASU Constitution」

を最優先してください。

Browser First

Zero Server Egress

Copy First

Print First

Progressive Capability

Escalation by Sync

この思想は絶対に変更してはいけません。

（注: 「Zero Server Egress」はユーザー入力・成果物・業務データの非送信・非保存を指す。ページ配信・広告等の別レイヤを「通信ゼロ」と断定して監査対象外にしないこと。立法意思は CONSTITUTION_COMMENTARY に従う。）

あなたの仕事は

この思想の中で

どこが壊れるか

を見つけることです。

対象プロダクト: {PRODUCT}

--------------------------------

# INPUT

以下をレビュー対象とします（添付・貼付された実体のみ。無い文書は「欠落」として Critical/High に上げること。推測で埋めない）。

・Constitution.md（または Brand/Product Constitution 抜粋）
・Architecture.md
・ADR
・Roadmap
・UX Guideline
・Technology
・Interface Contract

【INPUT 実体】
{ここにファイル名・抜粋・貼付を列挙}

--------------------------------

# 検証項目

## 1 Constitution監査

設計がConstitutionに違反していないか。

BrowserとSyncの責務は混ざっていないか。

Immutable Principleを破っていないか。

Progressive Capabilityになっているか。

Zero Server Egressを壊していないか。

--------------------------------

## 2 Architecture監査

責務分離

依存方向

循環依存

境界

レイヤー

Data Flow

Pipeline

Renderer

Export

Parsing

Diff

すべてレビューしてください。

将来機能追加時に破綻しないか。

--------------------------------

## 3 Browser限界監査

Browserだけでは不可能なことを

Browserで実現しようとしていないか。

以下を重点的に見ること。

Memory

Worker

WASM

Rendering

File API

Sandbox

IndexedDB

Canvas

PDF

OpenXML

--------------------------------

## 4 Sync境界監査

Syncへ逃がすべき責務が

Browserへ入っていないか。

逆に

Browserで十分なのに

Syncへ逃がしていないか。

境界線が妥当か評価してください。

--------------------------------

## 5 MVP監査

MVPが

3分で終わる実務

という思想を壊していないか。

MVPへ不要な機能が入っていないか。

逆に

最低限必要なものが抜けていないか。

--------------------------------

## 6 UX監査

画面数

クリック数

認知負荷

差分理解速度

キーボード操作

アクセシビリティ

印刷

Browserらしい軽さ

これらをレビューしてください。

--------------------------------

## 7 Data Model監査

Delta Tree

SLIR

Interface

Schema

Version

Migration

Renderer Separation

これらが

10年間耐えられるか。

--------------------------------

## 8 Technology監査

採用OSS

差し替え可能性

Vendor Lock-in

メンテナンス性

ライセンス

ブラウザ互換性

を評価してください。

--------------------------------

## 9 Roadmap監査

MVP

Phase2

Sync

Enterprise

の責務が適切か。

後戻りが発生しないロードマップになっているか。

--------------------------------

## 10 保守性監査

5年後

10年後

React終了

pdf.js終了

新ブラウザAPI

WebGPU

などが来ても

設計は崩壊しないか。

--------------------------------

# 出力形式

## Executive Summary

100点満点で採点

合格なら理由

不合格なら理由

--------------------------------

## Critical Issues

重要度

Critical

High

Medium

Low

で分類してください。

--------------------------------

## Constitution違反

違反箇所

理由

修正案

--------------------------------

## Architecture問題

問題

原因

修正案

--------------------------------

## Browser責務

Browserから削除すべきもの

Browserへ残すべきもの

--------------------------------

## Sync責務

Syncへ移動すべきもの

理由

--------------------------------

## MVP修正

追加

削除

延期

--------------------------------

## ADR追加

追加すべきADR

理由

--------------------------------

## ADR削除

不要なADR

理由

--------------------------------

## Interface改善

型

Version

Contract

改善点

--------------------------------

## Technology改善

OSS変更提案

ライブラリ抽象化

ライセンス問題

--------------------------------

## UX改善

改善点

優先順位

--------------------------------

## 10年保守評価

10年間保守可能か。

理由。

--------------------------------

## Cursor投入判定

YES

NO

条件付きYES

のいずれか。

Cursorへ投入する前に修正すべき点を列挙してください。

--------------------------------

# 最重要ルール

レビューは

「Browser版をEnterprise化する」

方向へ誘導してはいけません。

逆に

Enterprise向け機能を

Syncへ逃がす提案

は積極的に行ってください。

対象プロダクトは

Browser版

Sync版

という二層構造で設計されています（または設計すべきです）。

Browser版を巨大化させる提案は減点対象です。

最終目的は

SUGUDASU Constitutionに忠実な

10年間保守できる設計

を完成させることです。
````

---

## 出力の扱い

1. 生出力を `docs/notes/{product}-architecture-validation/` または該当設計ノートへ保存  
2. **Cursor 投入判定が YES / 条件付きYES の条件クリア後**のみ実装着手  
3. Constitution 判断は ADR に書かず [`CASE_LAW.md`](../legal/CASE_LAW.md) / `docs/legal/logs/`  
4. HOW の設計選択だけ ADR  
5. AI 出力をそのまま Architecture 正本にしない — 提督／役員会で Keep/Change/Defer
