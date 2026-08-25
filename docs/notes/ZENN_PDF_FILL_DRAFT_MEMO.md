# Zenn PDF記入 — 執筆メモ

**更新:** 2026-08-09（v3 · ファイル名実装 / 途中再開は設計）  
**媒体:** Zenn  
**本文:** [`ZENN_ARTICLE_PDF_FILL_DRAFT.md`](ZENN_ARTICLE_PDF_FILL_DRAFT.md)  
**製品正本:** [`../products/pdf-fill/`](../products/pdf-fill/) · Continue Later [`CONTINUE_LATER_SPEC.md`](CONTINUE_LATER_SPEC.md)

## 記事の型（v3）

1. 行政 — 配られたフォーマット · 体裁は最低限  
2. SaaS — サーバ送信忌避（名指し禁止）  
3. 注釈事故 → 焼き付け  
4. partial bake · Page unit  
5. **完成PDFファイル名**（実装済）— 焼き付け副作用（Drive OCR等）を名前で吸収  
6. **途中と終点**（設計）— 日付未確定 · 生年月日確認 · 上長待ち · JSON命名は仕様、UIは段階的  

## 事実の切り分け（必須）

| 項目 | 記事での扱い |
|------|----------------|
| `buildSuggestedFileName` → `.pdf` | **実装済**と言ってよい |
| Continue Later / `*_sugudasu.json` | **狙い・契約**。pdf-fill UI未配線なら「段階的」 |
| 100% OCR不可 · 絶対復元不可 | 書かない |

## 書かない

DX本質 · Acrobat代替 · 競合名指し · 「JSON教育」口調 · 内部パス
