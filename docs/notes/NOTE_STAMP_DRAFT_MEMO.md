# note 電子印鑑 — 執筆メモ（事実袋）

**更新:** 2026-08-21  
**媒体:** note「引き算の記録」（1ポスト1プロダクト）  
**キュー:** [`NOTE_PRODUCT_SERIES.md`](NOTE_PRODUCT_SERIES.md) **P02**  
**主ツール:** 電子印鑑 · `https://sugudasu.com/stamp`  
**製品正本:** [`STAMP_TOOL_SPEC.md`](STAMP_TOOL_SPEC.md) · 画面 FAQ（`tools/stamp.html`）  
**本文:** [`NOTE_ARTICLE_STAMP_DRAFT.md`](NOTE_ARTICLE_STAMP_DRAFT.md)

## パイプライン

```text
本メモ（事実）
  → NOTE_ARTICLE_STAMP_DRAFT.md（Cursor 初稿）
  → 提督: 実体験1行 · 命名突合 · 任意で Grok 味除去
  → note 貼付
```

## 記事の型

> 「請求書の直前に、認印の画像だけ無い」を疑う記事。  
> プロダクト紹介は薄く。気づいたところで電子印鑑へ。

- 電子署名・電子契約との同一視は **1節で否定して止める**
- 角印は作らない、と先に言う（期待値）
- 請求書への手渡しは CTA 1本。領収書・PDF記入は本論にしない
- ガイド FAQ の圧縮転載禁止（黄旗は短く）

## 命名（必須）

| 使う | 使わない |
|------|----------|
| 印鑑・認印 · SUGUDASU 電子印鑑 | slug `stamp` を本文の主役に |
| 認印（丸）· 担当者印 · 画像型 | 「電子署名」「契約が有効になる印」 |
| 角印は対象外（請求書の社印欄へ画像） | 「社印も作れる」「デジタルハンコ完全版」 |

## 事実のみ（捏造禁止）

- 画像型の認印（丸）。最大4文字。透過 PNG
- 書体: 明朝（端末） / 行書風（選んだときだけ書体ファイルを取得。名前は送らない）
- 傾きは手押し感の範囲（±5°）。機能自慢にしない
- 出力: 請求書の担当者印向け / 高解像度 PNG。クリップボードコピー可
- 主CTA: 同じブラウザのまま、担当者印として請求書へ渡せる（端末内の一時データ）
- 角印・社印の自動生成はしない。手持ちの透過 PNG を請求書の社印欄へ
- 電子署名・押印履歴・本人証明ではない（F7）
- 印影の生成はブラウザ内。名前・画像のアップロード機能はない
- 登録不要
- 領収書の「受領」印用途は本ツールの主対象外（本文では深追いしない）

## 書かないこと

- 電帳法・適法・「押してよい」断定
- 競合印鑑メーカーの名指し
- 古印体・フォント技術名・Canvas
- 機能一覧（色・サイズ値・キー名）
- レシートそろえ / HEIC

## CTA（固定）

| 役割 | URL |
|------|-----|
| 主 | `https://sugudasu.com/stamp?utm_source=note&utm_medium=social&utm_campaign=stamp` |
| 隣接（1本） | `https://sugudasu.com/invoice?utm_source=note&utm_medium=social&utm_campaign=stamp` |
| 約束 | `https://sugudasu.com/statements?utm_source=note&utm_medium=social&utm_campaign=stamp` |
| 更新 | `https://sugudasu.com/updates` |

## 公開後

- [ ] note URL を本メモと `NOTE_PRODUCT_SERIES.md` P02 に追記
- [ ] 状態を `公開` にする
