# note 表変換 — 執筆メモ（事実袋）

**更新:** 2026-08-21  
**媒体:** note「引き算の記録」（1ポスト1プロダクト）  
**キュー:** [`NOTE_PRODUCT_SERIES.md`](NOTE_PRODUCT_SERIES.md) **P05**  
**主ツール:** 表変換 · `https://sugudasu.com/table-conv`  
**製品正本:** [`TABLE_CONV_TOOL_SPEC.md`](TABLE_CONV_TOOL_SPEC.md) · 画面 FAQ  
**本文:** [`NOTE_ARTICLE_TABLE_CONV_DRAFT.md`](NOTE_ARTICLE_TABLE_CONV_DRAFT.md)

## パイプライン

```text
本メモ（事実）
  → NOTE_ARTICLE_TABLE_CONV_DRAFT.md（Cursor 初稿）
  → 提督: 実体験1行 · 命名突合 · 任意で Grok 味除去
  → note 貼付
```

## 記事の型

> 「Excelの表はあるのに、貼る先の形式で止まる。変換サイトには上げたくない」を疑う記事。  
> プロダクト紹介は薄く。気づいたところで表変換へ。

- 全角半角整え（#10）と軸を分ける。1列名簿はあちら。こちらは **2列以上の表**
- 万能コンバータ・BI・Excelマクロ代替ではない
- 製品 next の説明プロンプト（外のAI）は note では CTA にしない（提案しすぎない）
- 隣接 CTA は 1列側の **全角半角整え** 1本
- 競合サイトの名指し禁止

## 命名（必須）

| 使う | 使わない |
|------|----------|
| 表変換 · SUGUDASU 表変換 | slug `table-conv` を本文の主役に |
| Excelのコピー · CSV · Markdown表 | 「相互コンバータ」「Table Convert」を主語に |
| 貼る先が通る形 | 「30形式対応」「双方向変換」 |

Hub の概念名は「表データ変換」。本文の仕事語は **表変換**。

## 事実のみ（捏造禁止）

- Excel / スプレッドシートの範囲コピー（タブ区切り）または CSV ファイルを入力
- 同じ入力から Markdown 表 · JSON · CSV · TSV をタブで取り出せる（片道）
- Markdown 表を貼って TSV に戻す逆変換はしない。Excel へ戻すときは TSV を貼る
- 最小の Markdown 表のみ。Notion / Backlog / GitHub 固有の拡張記法は出さない
- Shift-JIS の CSV は、その指定をオンにしてからファイルを読む
- 目安 5,000行 · 2MB。登録不要。ブラウザ内。表データはサーバーへ送らない
- 1行目をヘッダーとみなす（既定オン）
- 結合セルは表示値の左上のみ。数式・色は再現しない
- 1列リストの整形・ソート・重複削除は全角半角整え

## 書かないこと

- 通信ゼロ断定 · DevTools 手順の長文化（約束ページへ）
- FileReader · CP932 · BOM の技術説明
- LaTeX / Mermaid / XML / リッチ表
- レシートそろえ / HEIC
- 説明プロンプトへの誘導を本論にしない

## CTA（固定）

| 役割 | URL |
|------|-----|
| 主 | `https://sugudasu.com/table-conv?utm_source=note&utm_medium=social&utm_campaign=table_conv` |
| 隣接（1本） | `https://sugudasu.com/normalize?utm_source=note&utm_medium=social&utm_campaign=table_conv` |
| 約束 | `https://sugudasu.com/statements?utm_source=note&utm_medium=social&utm_campaign=table_conv` |
| 更新 | `https://sugudasu.com/updates` |

## 公開後

- [ ] note URL を本メモと `NOTE_PRODUCT_SERIES.md` P05 に追記
- [ ] 状態を `公開` にする
