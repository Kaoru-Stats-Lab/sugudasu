# note 仮置き — 執筆メモ（事実袋）

**更新:** 2026-08-21  
**媒体:** note「引き算の記録」（1ポスト1プロダクト）  
**キュー:** [`NOTE_PRODUCT_SERIES.md`](NOTE_PRODUCT_SERIES.md) **P10**  
**主ツール:** 仮置き · `https://sugudasu.com/clip-stash`  
**製品正本:** [`../products/clip-stash/philosophy.md`](../products/clip-stash/philosophy.md) · [`../products/clip-stash/specification.md`](../products/clip-stash/specification.md) · 画面 FAQ  
**憲法:** CASE-2026-002 · CASE-2026-010（管理 Reject · 出口 DnD GO）  
**本文:** [`NOTE_ARTICLE_CLIP_STASH_DRAFT.md`](NOTE_ARTICLE_CLIP_STASH_DRAFT.md)

## パイプライン

```text
本メモ（事実）
  → NOTE_ARTICLE_CLIP_STASH_DRAFT.md（Cursor 初稿）
  → 提督: 実体験1行 · 命名突合 · 任意で Grok 味除去
  → note 貼付
```

## 記事の型

> 「タブやパワポを往復しているあいだに、さっきコピーした素材が上書きされて消えていないか」を疑う記事。  
> 途中で **クリップボード / メモアプリ / 仮置き** の三者を1節で分ける。ポジションをぼかさない。  
> プロダクト紹介は薄く。気づいたところで仮置きへ。

- クリップボード = だいたい一つの箱。次のコピーで上書き。パイプであり卓上ではない
- メモアプリ = 書いて残し、あとで探す保管。今すぐ貼る途中の道具ではない
- 仮置き = 今使う素材を並べて、次の貼る先へ渡す卓上。第二のクリップボードでもメモ帳でもない
- 保存（あとで取り出す）ではなく、**今、次へ渡す**
- タグ · フォルダ · 検索 · 編集はしない（管理を足さない）
- Edge Drop / PureRef / PowerToys の名指し禁止（非IT · CASE-010）
- 出口 DnD は「持っていく」。すべてのアプリで成功するとは書かない。ダメならダブルクリックでコピー
- 隣接 CTA は表の形式出口 **表変換** 1本（仮置きに変換ボタンは足さない）
- IndexedDB をユーザー向け本文の主役にしない

## 命名（必須）

| 使う | 使わない |
|------|----------|
| 仮置き · SUGUDASU 仮置き · 卓上 | slug `clip-stash` を本文の主役に |
| 置く · 確認する · 持っていく | 「クリップボード管理」「第二のメモ帳」「クラウド同期」 |
| 表変換（隣接のときだけ） | 「アップロード」「永久保存」「整理できる」 |

## 事実のみ（捏造禁止）

- 仕事中のコピーを一旦置く。Ctrl+V または画像・PDF をドラッグ
- 置けるもの: 文字 · 表（セルのコピー）· URL · 画像 · 色 · PDF。Excel/Word ファイルそのもの、ZIP、フォルダ、動画は置けない
- ダブルクリックでコピーして戻す。Space で確認（編集しない）。窓の外へドラッグして渡せる（カードは残る。切り取りではない）
- 外へドラッグできないときはダブルクリック。成功を製品保証しない
- 画像・PDF は置いたバイトを変えない（再エンコードしない）
- 編集しない。直したいときは貼り直す
- タグ · フォルダ · 名前 · 検索なし
- 登録不要。サーバーへ送らない。このブラウザの中に残ることがある。保管庫ではない。終わったら消す
- チャネルへ「送りました」は出さない

## 書かないこと

- PureRef · Edge ドロップ · PowerToys · Ditto 等の名指し
- OCR · 圧縮 · クロップ · 形式ボタンの増殖
- Sync · 端末間 · 自分への送信
- 続きを開く（帳票の下書き）との同一視
- レシートそろえ / HEIC
- 操作キーのカタログ転載（チェックリストに最短だけ）

## CTA（固定）

| 役割 | URL |
|------|-----|
| 主 | `https://sugudasu.com/clip-stash?utm_source=note&utm_medium=social&utm_campaign=clip_stash` |
| 隣接（1本） | `https://sugudasu.com/table-conv?utm_source=note&utm_medium=social&utm_campaign=clip_stash` |
| 約束 | `https://sugudasu.com/statements?utm_source=note&utm_medium=social&utm_campaign=clip_stash` |
| 更新 | `https://sugudasu.com/updates` |

**分岐文（1回）:**  
往復の途中で素材を置く → 仮置き / 置いた表を貼る先の形式にする → 表変換。

## 公開後

- [ ] note URL を本メモと `NOTE_PRODUCT_SERIES.md` P10 に追記
- [ ] 状態を `公開` にする
