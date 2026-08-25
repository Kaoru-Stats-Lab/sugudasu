# note 裏紙 — 執筆メモ（事実袋）

**更新:** 2026-08-21  
**媒体:** note「引き算の記録」（1ポスト1プロダクト）  
**キュー:** [`NOTE_PRODUCT_SERIES.md`](NOTE_PRODUCT_SERIES.md) **P12**（第2波の入口）  
**主ツール:** 裏紙 · `https://sugudasu.com/uragami`  
**製品正本:** [`../products/uragami/README.md`](../products/uragami/README.md) · [`URAGAMI_SPEC.md`](URAGAMI_SPEC.md) · 画面 FAQ  
**憲法:** CASE-2026-008（説明モード Reject）· ADR-000〜009  
**本文:** [`NOTE_ARTICLE_URAGAMI_DRAFT.md`](NOTE_ARTICLE_URAGAMI_DRAFT.md)

## パイプライン

```text
本メモ（事実）
  → NOTE_ARTICLE_URAGAMI_DRAFT.md（Cursor 初稿）
  → 提督: 実体験1行 · 命名突合 · 任意で Grok 味除去
  → note 貼付
```

## 記事の型

> 「隣席やZoomで、今の考えを一枚に出せない」を疑う記事。  
> 途中で **ホワイトボード / メモ / 裏紙** を1節で分ける。仮置き（素材の卓上）とも分ける。  
> プロダクト紹介は薄く。気づいたところで裏紙へ。

- 競合の実体はコピー機の横の裏紙。壁に残すボードの代替ではない（言いすぎない）
- 描くこと自体がゴールではない。説明が終わるまでの一枚
- テキストボックス · 図形 · 無限キャンバス · ファイル読込 · 名前付き説明モードは無い、と先に言う
- Excalidraw / Miro / FigJam の名指し禁止（製品FAQの検索語に任せ、note本文では「共有ボード」まで）
- 隣接 CTA は **仮置き** 1本（描く一枚 vs 置く卓上）。グラフ（P13）は本論にしない

## 命名（必須）

| 使う | 使わない |
|------|----------|
| 裏紙 · SUGUDASU 裏紙 · 一枚 | slug `uragami` を本文の主役に |
| 説明のために描く · 紙をめくる · PNG · 印刷 | 「ホワイトボード代替」「無限キャンバス」「デジタルノート」 |
| 仮置き（隣接のときだけ） | 「保存できる」「共同編集」「説明モード」 |

## 事実のみ（捏造禁止）

- 16:9 の一枚。黒と赤のペン、消しゴム、Undo
- 手で書く。文字ツールも図形も、画像の読み込みもない
- 紙をめくる（ゴミ箱で消す履歴一覧ではない）。めくると Undo できない
- 意図した持ち出しは PNG と印刷だけ
- タブを閉じると消える。誤って再読み込みしたときだけ、同じタブ内で一時的に戻ることがある（永続保管ではない）
- 登録不要。描いた内容をサーバーへ送らない
- 机の上の一枚。見る距離は変えられる。紙そのものは一枚のまま（無限に広がらない）
- Zoom 専用ではない。隣席 · 電話しながら · 画面共有でも同じ一枚

## 書かないこと

- Excalidraw / Miro 名指し
- SessionStorage / IndexedDB を本文の主役に
- Fit/Zoom の操作カタログ転載
- ホワイトボード完全代替
- レシートそろえ / HEIC
- グラフ（P13）を CTA に足す

## CTA（固定）

| 役割 | URL |
|------|-----|
| 主 | `https://sugudasu.com/uragami?utm_source=note&utm_medium=social&utm_campaign=uragami` |
| 隣接（1本） | `https://sugudasu.com/clip-stash?utm_source=note&utm_medium=social&utm_campaign=uragami` |
| 約束 | `https://sugudasu.com/statements?utm_source=note&utm_medium=social&utm_campaign=uragami` |
| 更新 | `https://sugudasu.com/updates` |

**分岐文（1回）:**  
今の考えを一枚に描く → 裏紙 / コピーした素材を置く → 仮置き。

## 公開後

- [ ] note URL を本メモと `NOTE_PRODUCT_SERIES.md` P12 に追記
- [ ] 状態を `公開` にする
