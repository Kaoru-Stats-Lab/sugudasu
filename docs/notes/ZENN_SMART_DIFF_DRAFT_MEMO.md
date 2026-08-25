# Zenn 変更確認 — 執筆メモ

**更新:** 2026-08-09（v2 ドラフト反映）  
**媒体:** Zenn（技術 · 設計判断）  
**主ツール:** 変更確認 · `/smart-diff`  
**本文:** [`ZENN_ARTICLE_SMART_DIFF_DRAFT.md`](ZENN_ARTICLE_SMART_DIFF_DRAFT.md)（**v2 · 対比×エンジン×載せないAI**）  
**媒体分担:** note = 仕事の感覚 · ガイド = 使い分け · Zenn = なぜこの境界か / 何を積んだか  
**DXの本質:** 本記事には入れない（[`SUGUDASU_IDENTITY_EXPLORATION_BASE.md`](SUGUDASU_IDENTITY_EXPLORATION_BASE.md) §6.1）

## 執筆ロール

**提督 / Cursor が本文**（Gemini 長文禁止 · editorial-roles）。

## 記事の型（v2 採用）

1. VS Code Diff / 拡張と何が違うか（入口）  
2. 限界＝ブラウザで十分完結 · 枯れた技術を土台  
3. 積んでいるエンジン（JSZip / pdf.js · Parser → SLIR → Matcher → Delta）  
4. Candidate≠Change · 表 Atomic  
5. 載せないもの — OCR · サーバAI · Ternlight（検討→非採用）  
6. Renderer 分離 · 承認判断の近くまで  

## 技術見送り（記事に書いた事実）

| 候補 | 結果 | 正本 |
|------|------|------|
| Ternlight | 検討→非採用 | Identity §4.5 · MVP Non Goals |
| OCR | MVP 非採用（Loss Aware） | 製品境界 · 採用予定とは書かない |
| EasyOCR | 正式ログなし | 記事では名指ししない |

## 書かない

DXの本質 · 全文読まなくてよい · 上位版 Diff · OCR/AI採用予定 · 内部パス · note/ガイド焼き直し

## CTA

`utm_source=zenn&utm_medium=social&utm_campaign=smart_diff`

## 状態

| 段階 | 状態 |
|------|------|
| v2 ドラフト | 済 · `ZENN_ARTICLE_SMART_DIFF_DRAFT.md` |
| 提督レビュー | 未 |
| Zenn 公開 | 未 |
