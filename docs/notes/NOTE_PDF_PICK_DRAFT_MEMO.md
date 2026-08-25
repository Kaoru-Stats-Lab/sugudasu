# note ページ抜き — 執筆メモ（事実袋）

**更新:** 2026-08-21  
**媒体:** note「引き算の記録」（1ポスト1プロダクト）  
**キュー:** [`NOTE_PRODUCT_SERIES.md`](NOTE_PRODUCT_SERIES.md) **P03**  
**主ツール:** ページ抜き · `https://sugudasu.com/pdf-pick`  
**製品正本:** [`PDF_PICK_SPEC.md`](PDF_PICK_SPEC.md) · 画面 FAQ（`tools/pdf-pick.html`）  
**本文:** [`NOTE_ARTICLE_PDF_PICK_DRAFT.md`](NOTE_ARTICLE_PDF_PICK_DRAFT.md)

## パイプライン

```text
本メモ（事実）
  → NOTE_ARTICLE_PDF_PICK_DRAFT.md（Cursor 初稿）
  → 提督: 実体験1行 · 命名突合 · 任意で Grok 味除去
  → note 貼付
```

## 記事の型

> 「まとめてスキャンした束に、渡してはいけないページが混ざっている」を疑う記事。  
> プロダクト紹介は薄く。気づいたところでページ抜きへ。

- Acrobat / PDF Toolbox（結合・回転・圧縮）ではない、と先に言う
- 黒塗りはしない（ページの上を隠す仕事ではない）。赤入れは本論にしない
- PDF記入への手渡しは CTA 1本
- ガイド FAQ の圧縮転載禁止（上限・OCRは短く）

## 命名（必須）

| 使う | 使わない |
|------|----------|
| ページ抜き · SUGUDASU ページ抜き | slug `pdf-pick` を本文の主役に |
| 渡すページ · スキャンの束 | 「PDF分割ツール」「ページ抽出エンジン」を主語に |
| 残す／落とす（ページ単位） | 「編集」「結合」「圧縮」「OCRで読む」 |

## 事実のみ（捏造禁止）

- 複合機などでまとめてスキャンした PDF から、渡していいページだけを選んで 1 つの PDF にする
- 入力は PDF 1ファイル。ドロップまたはクリック
- 既定は未選択。クリックで残す。すべて選ぶ／外すあり
- 選んだページは元の順のまま 1 つの PDF。ページを画像化して作り直さない
- 結合・回転・圧縮・OCR・並べ替え・黒塗りはしない
- 51ページ以上、または目安の容量超過は処理しない。部分切り出しもしない
- パスワード付き・暗号化 PDF は開けない
- ブラウザ内。サーバーへ送らない。タブを閉じると消える（続きを開くは置かない）
- 登録不要。PC推奨（スマホ想定外）
- 「PDF記入で続ける」で、選んだページだけを次の画面へ渡せる（読んだら一時データは消える）
- 残したページの上の個人情報を隠すのは別仕事（本文では CTA にしない）

## 書かないこと

- 電帳法・適法断定
- 競合（ilovepdf 等）の名指し
- エンジン名・容量の数字自慢・ファイル名規則
- 複数 PDF 一括 · AI によるページ判定
- レシートそろえ / HEIC

## CTA（固定）

| 役割 | URL |
|------|-----|
| 主 | `https://sugudasu.com/pdf-pick?utm_source=note&utm_medium=social&utm_campaign=pdf_pick` |
| 隣接（1本） | `https://sugudasu.com/pdf-fill?utm_source=note&utm_medium=social&utm_campaign=pdf_pick` |
| 約束 | `https://sugudasu.com/statements?utm_source=note&utm_medium=social&utm_campaign=pdf_pick` |
| 更新 | `https://sugudasu.com/updates` |

## 公開後

- [ ] note URL を本メモと `NOTE_PRODUCT_SERIES.md` P03 に追記
- [ ] 状態を `公開` にする
