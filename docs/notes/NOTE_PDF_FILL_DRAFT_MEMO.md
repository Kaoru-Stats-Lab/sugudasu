# note PDF記入 — 執筆メモ（事実袋）

**更新:** 2026-08-21  
**媒体:** note「引き算の記録」（1ポスト1プロダクト）  
**キュー:** [`NOTE_PRODUCT_SERIES.md`](NOTE_PRODUCT_SERIES.md) **P04**  
**主ツール:** PDF記入 · `https://sugudasu.com/pdf-fill`  
**製品正本:** [`../products/pdf-fill/`](../products/pdf-fill/)（overview · philosophy · faq）· 画面 FAQ  
**Zenn 対:** [`ZENN_PDF_FILL_DRAFT_MEMO.md`](ZENN_PDF_FILL_DRAFT_MEMO.md) — 焼き付け・ファイル名は Zenn。note は印刷→手書き→スキャンの痛み  
**本文:** [`NOTE_ARTICLE_PDF_FILL_DRAFT.md`](NOTE_ARTICLE_PDF_FILL_DRAFT.md)

## パイプライン

```text
本メモ（事実）
  → NOTE_ARTICLE_PDF_FILL_DRAFT.md（Cursor 初稿）
  → 提督: 実体験1行 · 命名突合 · 任意で Grok 味除去
  → note 貼付
```

## 記事の型

> 「提出用PDFなのに、印刷して書いて、またスキャンしている」を疑う記事。  
> プロダクト紹介は薄く。気づいたところで PDF記入へ。

- Acrobat 代替ではない、と先に言う（機能競争に行かない）
- 元の文章は編集しない。足して完成させる
- 電子印鑑への手渡しは CTA 1本。ページ抜き・赤入れは本論にしない
- Paper First / Input Strip / 内部パスは出さない
- ガイド FAQ の圧縮転載禁止

## 命名（必須）

| 使う | 使わない |
|------|----------|
| PDF記入 · SUGUDASU PDF記入 | slug `pdf-fill` を本文の主役に |
| 提出用PDF · 書いて出す | 「PDF編集」「Acrobat無料版」 |
| 見たまま固定する | 「ラスタ焼き付け」「partial bake」を主語に |

## 事実のみ（捏造禁止）

- 提出用PDFに、文字・印鑑・画像・黒塗り・白塗りを足して完成させる
- 目的は印刷→手書き→再スキャンを省くこと。PDF編集ソフトではない
- 元PDFの既存テキストは編集しない。結合・分割・並べ替えもしない
- OCR・欄の自動検出はしない。見える場所に書いて置ける
- 保存すると、書いたページは見たまま固定される。あとから文字だけ消したり黒塗りだけ外したりはできない。元のPDFは消えない（提出用を新規作成）
- 触っていないページは元のまま残る。書いたページだけ固定する
- ブラウザ内。サーバーへ送らない。登録・インストール不要
- 提出書類向け。目安は 50ページ程度・40MB まで
- 電子印鑑で作った認印はコピーして貼れる
- 続きを開く UI は本ツールに未配線（書かない）

## 書かないこと

- Acrobat / Foxit 名指しの機能比較（「代替ではない」以上に深入りしない）
- 電帳法・適法・「安心して行政へ」断定
- 絶対復元不可・100%隠せない、などの過大／過少の両断定
- エンジン名・ADR・Input Strip・記号パレット操作手順
- レシートそろえ / HEIC

## CTA（固定）

| 役割 | URL |
|------|-----|
| 主 | `https://sugudasu.com/pdf-fill?utm_source=note&utm_medium=social&utm_campaign=pdf_fill` |
| 隣接（1本） | `https://sugudasu.com/stamp?utm_source=note&utm_medium=social&utm_campaign=pdf_fill` |
| 約束 | `https://sugudasu.com/statements?utm_source=note&utm_medium=social&utm_campaign=pdf_fill` |
| 更新 | `https://sugudasu.com/updates` |

## 公開後

- [ ] note URL を本メモと `NOTE_PRODUCT_SERIES.md` P04 に追記
- [ ] 状態を `公開` にする
- [ ] ページ抜き note（P03）の「PDF記入 note 公開済みなら」チェックを更新
