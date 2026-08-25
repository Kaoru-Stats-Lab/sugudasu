# SUGUDASU Sync / Product & Business Exploration — 作成プロンプト

**更新:** 2026-08-09  
**種別:** 議論整理 · 意思決定ログ兼たたき台の **生成指示**（最終仕様書ではない）  
**成果物:** [`../notes/SYNC_EXPLORATION_BASE.md`](../notes/SYNC_EXPLORATION_BASE.md)  
**絶対分離:** 既存製品ライン [`../notes/SUGUDASU_SYNC_LINE.md`](../notes/SUGUDASU_SYNC_LINE.md)（アカウント + クラウド · Schedule/Timeline）と **混同しない**

---

## 使い方

1. 下のコピペ全文を Cursor（または外部 AI）に渡す  
2. `[FILE_CONNECTOR_REFERENCE]` / `[P2P_DROP_REFERENCE]` は実 URL に置換済みのものを成果物側で使う  
3. 出力は仕様書にせず、タグ付きの議論地図にする  
4. 既存 Sync 正本を上書きしない  

---

## コピペ用

````text
# SUGUDASU Sync / ブランド・マネタイズ・Identity・Storage思想
## 議論整理・将来検討用ベースドキュメント作成指示

ROLE:
あなたはSUGUDASUのプロダクトストラテジスト兼シニアUX/HCI担当である。

目的:
これまでのSUGUDASU Syncに関する「探索議論」を、後日のプロダクト・事業・UX・技術・ブランド議論の「たたき台」として再利用できる文書に整理する。

これは最終仕様書ではない。
また、単なる結論一覧でもない。

重要なのは、

- どのような問題意識から議論が始まったか
- 途中でどのような仮説が出たか
- 何が否定・修正されたか
- 現時点で何が有力なのか
- 何が未決定なのか
- なぜその判断になったのか
- 将来どの前提が変われば判断も変わるのか

を残すことである。

==================================================
## 0. 絶対ルール（既存ラインとの分離）
==================================================

A. 二系統を混同しない

| 系統 | 位置付け | 正本 |
|------|----------|------|
| **既存 Sync 製品ライン** | アカウント必須 · クラウド保存 · Schedule/Timeline · `sync.sugudasu.com` · 有料想定 | `SUGUDASU_SYNC_LINE.md` · `SYNC_AUTH_POLICY.md` · S1 アーキテクチャ群 |
| **本探索（Exploration）** | Identity / Room / Chat / P2P File / Storage思想 / マネタイズ / Brand Recall の横断議論 | 本指示の成果物のみ。既存正本を書き換えない |

既存ラインは「すでに戦略・一部実装がある製品」。
本探索は「別の接続・協調モデルが必要か」を探る地図。
「Sync基盤が無い」と書くときは、**探索対象の Room/P2P 基盤が未構築**という意味に限定し、既存 Timeline/Schedule Sync を否定しない。

B. 以降はユーザー提示の絶対ルール 1〜7 に従う
（変遷を消さない · タグ厳密 · 過去案を消さない · 思想と仕様を混ぜない · VCとユーザー視点分離 · 技術先走り禁止 · Chat/File Dropは実装決定ではない）

タグ: [DECIDED] [LEANING] [HYPOTHESIS] [REJECTED] [OPEN] [CONSTRAINT]

参照実装:
- File Connector / Multi Secure Chat Room: https://senzaiichiguunochance-hub.github.io/mine/File_Connector.html
- P2P Drop: https://p2p-drop-sigma.vercel.app/

（以下、ユーザー提示の §1〜§24 の構成・論点をすべて含め、日本語で議論の地図を作成せよ）
````

> 詳細な §1〜§24 本文は会話ログおよび成果物 [`SYNC_EXPLORATION_BASE.md`](../notes/SYNC_EXPLORATION_BASE.md) を正とする。再生成時は本ファイル + 成果物の Status 節を読む。
