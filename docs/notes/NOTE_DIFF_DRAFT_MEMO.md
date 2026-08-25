# note 差分チェック — 執筆メモ（事実袋）

**更新:** 2026-08-21（Diff の習慣 → SUGUDASU の並べ替えを本文の軸に）  
**媒体:** note「引き算の記録」（1ポスト1プロダクト）  
**キュー:** [`NOTE_PRODUCT_SERIES.md`](NOTE_PRODUCT_SERIES.md) **P06**  
**主ツール:** 差分チェック · `https://sugudasu.com/diff`  
**製品正本:** `tools/diff.html` FAQ · 使い分けガイドは CTA に載せず本文1節まで  
**本文:** [`NOTE_ARTICLE_DIFF_DRAFT.md`](NOTE_ARTICLE_DIFF_DRAFT.md)  
**姉妹:** [`NOTE_ARTICLE_SMART_DIFF_DRAFT.md`](NOTE_ARTICLE_SMART_DIFF_DRAFT.md)（P07 · 同週に出さない）  
**Zenn との軸:** 変更確認の仕組み・VS Code 比較は [`ZENN_ARTICLE_SMART_DIFF_DRAFT.md`](ZENN_ARTICLE_SMART_DIFF_DRAFT.md)。note は非IT向けの習慣説明まで

## パイプライン

```text
本メモ（事実）
  → NOTE_ARTICLE_DIFF_DRAFT.md（Cursor 改稿 · 2026-08-21）
  → 提督: 実体験1行 · 命名突合 · 任意で Grok 味除去
  → note 貼付
```

## 記事の型

> 「AIに直させた文を、また最初から全部読んでいないか」を疑う記事。  
> 途中で **Diff とは何か（誰が、どう見てきたか）** を1節置く。  
> そのあと **SUGUDASUが事務の貼り付け向けに並べ替えた点** を書く。  
> プロダクト紹介は薄く。気づいたところで差分チェックへ。

- Diff は習慣名として初出1回。slug `diff` を主役にしない
- Unix 年号 · Hunt/McIlroy · LCS · Git チュートリアル禁止（Zenn 側）
- 変更確認との差は **1節で止める**
- 隣接 CTA は **変更確認** 1本。同週公開しない（P07）

## 命名（必須）

| 使う | 使わない |
|------|----------|
| 差分チェック · SUGUDASU 差分チェック | slug を本文の主役に |
| Diff（ディフ）· 色で見る習慣 | 「簡易版」「下位版」「Smart Diff の軽量版」 |
| 変更確認（隣接のときだけ） | 「全文読まなくてよい」断定 · AIが正しさを保証 |

## 事実のみ（捏造禁止）

### Diff 側（習慣）

- プログラムを書く人が、直す前と直したあとを並べ、増えた行・消えた行を色で見る
- 全部を最初から読む前に、「どこが変わったか」から入る
- 正しさの判定は人がする。Diff は変わった場所の地図
- 事務のプレーンテキスト（AIの返答など）には、Word の変更履歴が乗らない

### SUGUDASU 側（画面 FAQ と一致）

- 入力はテキスト貼り付け（旧・新）。ファイルドロップ画面ではない
- 一般的な Diff はすべての差分を並べる。差分チェックは **見逃すとまずい変更を優先表示**
- 優先: 数字 · 日付 · URL · メール · 否定の反転 · 「必須」⇄「推奨」。軽微な表記ゆれは優先度を下げる
- 終わり方は、危ない変更に気づくこと。承認判断の地図ではない（それは変更確認）
- 比較時のみ空白ゆれを揃える任意オプション。入力欄の文字は変えない。既定は OFF
- 左右 / 上下の色見は一般的な Diff UI に寄せる（独自表示で学習させない）
- 文書を直さない · 正否を断定しない
- 登録不要 · 非送信 · 保存なし（100%安全断定禁止）
- 長い文章は重くなりうる（FAQ。アルゴリズムの切り替えは本文に書かない）

## 書かないこと

- Unix の年号 · アルゴリズム名 · Git / GitHub 製品の操作説明
- 全文読まなくてよい、という保証
- 変更確認の下位版
- 競合名指し
- レシートそろえ / HEIC
- 製品 next の依頼プロンプト（prompt-handoff）を note CTA にしない

## CTA（固定）

| 役割 | URL |
|------|-----|
| 主 | `https://sugudasu.com/diff?utm_source=note&utm_medium=social&utm_campaign=diff` |
| 隣接（1本） | `https://sugudasu.com/smart-diff?utm_source=note&utm_medium=social&utm_campaign=diff` |
| 約束 | `https://sugudasu.com/statements?utm_source=note&utm_medium=social&utm_campaign=diff` |
| 更新 | `https://sugudasu.com/updates` |

使い分けガイド（`/guides/document-change-review`）は CTA に載せない。本文の変更確認の節で1回まで。

**分岐文（製品と同じ · 1回）:**  
テキストを貼って色で見たい → 差分チェック / Word・PDF の新旧で変更を順に追いたい → 変更確認。

## 公開後

- [ ] note URL を本メモと `NOTE_PRODUCT_SERIES.md` P06 に追記
- [ ] 状態を `公開` にする
- [ ] 変更確認 note（P07）公開後、本文の姉妹リンクを本番 URL に差し替え
