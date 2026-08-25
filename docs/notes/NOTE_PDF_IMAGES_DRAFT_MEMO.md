# note PDF画像抽出 — 執筆メモ（事実袋）

**更新:** 2026-08-21  
**媒体:** note「引き算の記録」（1ポスト1プロダクト）  
**キュー:** [`NOTE_PRODUCT_SERIES.md`](NOTE_PRODUCT_SERIES.md) **P09**  
**主ツール:** PDF画像抽出 · `https://sugudasu.com/pdf-images`  
**製品正本:** [`PDF_IMAGE_EXTRACT_SPEC.md`](PDF_IMAGE_EXTRACT_SPEC.md) · 画面 FAQ（`tools/pdf-images.html`）  
**本文:** [`NOTE_ARTICLE_PDF_IMAGES_DRAFT.md`](NOTE_ARTICLE_PDF_IMAGES_DRAFT.md)  
**Zenn との軸:** [`ZENN_ARTICLE_PDF_IMAGES_DRAFT.md`](ZENN_ARTICLE_PDF_IMAGES_DRAFT.md) は論文・白書のエビデンスと抜き方の仕組み。note は仕様書の図を画面キャプチャで潰す痛み

## パイプライン

```text
本メモ（事実）
  → NOTE_ARTICLE_PDF_IMAGES_DRAFT.md（Cursor 初稿）
  → 提督: 実体験1行 · 命名突合 · 任意で Grok 味除去
  → note 貼付
```

## 記事の型

> 「仕様書の図だけスライドに欲しいのに、画面を切り取って潰していないか」を疑う記事。  
> プロダクト紹介は薄く。気づいたところで PDF画像抽出へ。

- ページ全体の PNG 化・OCR・圧縮・結合ではない、と先に言う
- 見た目が図でも、線や図形だけの PDF は **0件になりうる**（失敗ではなく境界）
- 著作権・転載してよいかはツール外。1文で止める
- Zenn（エビデンス・pdf.js）の焼き直し禁止
- 隣接 CTA は製品導線どおり **透かし** 1本。ページ抜き / PDF記入は本論にしない（Jobが違う · PDF連続を避ける）
- ガイド FAQ の圧縮転載禁止（50ページ・40MBは短く）

## 命名（必須）

| 使う | 使わない |
|------|----------|
| PDF画像抽出 · SUGUDASU PDF画像抽出 | slug `pdf-images` を本文の主役に |
| 埋め込み画像 · 図だけ抜く | 「ページスクショ」「PDFを画像化」「画質100%」 |
| 透かし（隣接のときだけ） | 「ベクトル図も必ず抜ける」 |

## 事実のみ（捏造禁止）

- 仕様書・提案書など、PDFに埋め込まれた画像だけを取り出す。ページ全体の見た目コピーではない
- 入力は PDF 1ファイル。ドロップまたはクリック
- 出力は JPEG（元を維持できるとき）または PNG。形式は自動。単枚保存と ZIP
- 一覧に件数と、同じ画像がどのページに出たかを併記
- ごく小さい画像（装飾ドット等）は除外
- 線や図形として描かれているだけの図は抜けない。0件と明示する
- 51ページ以上は、開始ページを指定した幅だけ（目安50ページ）。自動で先頭だけ処理しない。厚い文書は複数回
- 目安 40MB。超過は処理しない（部分成功なし）
- 一部は色がずれることがある（印刷向けの色など）
- 登録不要。ブラウザ内。PDFはサーバーへ送らない。PC推奨
- 抽出と同時の透かし焼き込みはしない。抜いたあと透かしへ
- OCR・結合・分割・墨消し・複数PDF一括はしない

## 書かないこと

- pdf.js / operatorList / フィンガープリント（Zenn 側）
- ファイル名規則の羅列
- 競合（iLovePDF 等）の名指し
- 転載・引用してよい、という保証
- ページ抜き・PDF記入を同じ道具に見せること
- レシートそろえ / HEIC

## CTA（固定）

| 役割 | URL |
|------|-----|
| 主 | `https://sugudasu.com/pdf-images?utm_source=note&utm_medium=social&utm_campaign=pdf_images` |
| 隣接（1本） | `https://sugudasu.com/watermark?utm_source=note&utm_medium=social&utm_campaign=pdf_images` |
| 約束 | `https://sugudasu.com/statements?utm_source=note&utm_medium=social&utm_campaign=pdf_images` |
| 更新 | `https://sugudasu.com/updates` |

**分岐文（1回）:**  
埋め込みの図だけ抜く → PDF画像抽出 / 抜いた画像に社外秘の印を足す → 透かし。

## 公開後

- [ ] note URL を本メモと `NOTE_PRODUCT_SERIES.md` P09 に追記
- [ ] 状態を `公開` にする
