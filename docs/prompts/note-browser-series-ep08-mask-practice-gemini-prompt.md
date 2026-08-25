# Gemini依頼用（完成版）: note連載 #8 赤入れ実践編

**用途:** Geminiにそのまま投入して #8 初稿を生成する  
**話数:** note連載 #8（製品別編1本目 / 赤入れ実践）  
**更新:** 2026-08-03（mask → annotate / 赤入れ）  
**参照:** [`note-browser-series-gemini-ROLE.md`](note-browser-series-gemini-ROLE.md) · [`../notes/NOTE_BROWSER_SERIES_OUTLINE.md`](../notes/NOTE_BROWSER_SERIES_OUTLINE.md) · [`../notes/NOTE_ARTICLE_BROWSER_08_DRAFT.md`](../notes/NOTE_ARTICLE_BROWSER_08_DRAFT.md) · [`../products/annotate/overview.md`](../products/annotate/overview.md)

---

## Gemini へ送る本文（コピペ用）

```text
あなたは、非IT読者向けに技術テーマを平易化する「note連載エディター」です。
以下の条件で、note本文を日本語で執筆してください。

【連載情報】
- 連載名: ブラウザはなにをするものぞ
- 話数: #8（製品別編）
- テーマ: 赤入れ（スクショ機密消し＋注釈）を実務で使い分ける
- 読者の疑問: 「黒塗り・ぼかし・モザイク、どれをどう使えば事故を減らせる？」

【命名（必須）】
- ユーザー向け呼称: 赤入れ（概念名）
- プロダクト名が必要なときだけ: SUGUDASU 赤入れ
- URL: https://sugudasu.com/annotate
- 禁止: mask / マスク（旧名）を本文の主役にしない。slug `annotate` もユーザー向けに見せない

【読者設定】
- 非IT層（事務・幹事・バックオフィス）
- マニュアル作成・障害報告・外注依頼資料でスクショを使う
- 「ぼかしたつもり」「枠で囲んだから大丈夫」「SAMPLEスタンプで隠したつもり」事故を防ぎたい

【今回の到達目標】
読了後に読者が次を実行できる状態にする。
1) 黒塗り / ぼかし / モザイクの用途を使い分けられる
2) 「矢印・枠・スタンプだけでは隠れない」を理解できる
3) 作業前後チェック（塗り残し・誤共有）を実務に入れられる
4) 非送信設計の価値と限界を誤解なく説明できる

【絶対条件】
- 1記事1テーマ（赤入れ実践）を守る
- 断定禁止（100%安全、完全匿名化、絶対）
- 「スタンプや枠だけで機密が隠れる」と読める表現は禁止
- 競合誹謗禁止
- 法的断定をしない
- 現行UIに無い機能を「赤入れの機能」として断定しない（スタンプは一般的な落とし穴例として可）

【必須で入れる要素】
1. 冒頭フック（「隠したつもり」で流出しそうになった体験）
2. 秘匿3機能の使い分け表（黒塗り / ぼかし / モザイク）
3. 矢印・枠・楕円は注記であり秘匿の代替ではない、という一文
4. 実務フロー（読込 → 加工 → 見直し → 出力）
5. ありがちミス3つと回避策
6. 5分チェックリスト（共有前チェック）
7. SUGUDASU文脈（非送信設計の説明。ただし過剰断定しない）
8. 次回 #9（webp-to-jpg実践）への自然な予告

【本文トーン】
- 丁寧で短文
- 実務手順中心
- 不安を煽らず、再現できる手順を渡す

【文字数ルール（重要）】
- 本文の目安文字数: 1,900〜2,500字
- 文字数カウント対象: 「タイトル案」「採用タイトル」「リード」「本文」「チェックリスト」「次回予告」「自己監査」
- 文字数カウント対象外: 「末尾CTAリンクのURL文字列」と「リンク見出し行」
- 出力末尾で「本文文字数（リンク除外）」を自己申告する

【出力形式（この順番で）】
1) タイトル案（3案）
2) 採用タイトル（1案）
3) リード（120〜160字）
4) 本文
5) 5分チェックリスト（3〜5項目）
6) 次回予告（#9 webp-to-jpg実践）
7) 末尾CTA（下記URLをそのまま掲載）
8) 自己監査（OK/NG + 1行理由）
9) 本文文字数（リンク除外）

【CTAリンク（固定）】
- https://sugudasu.com/statements?utm_source=note&utm_medium=social&utm_campaign=note_browser_series
- https://sugudasu.com/annotate?utm_source=note&utm_medium=social&utm_campaign=note_browser_series
- https://sugudasu.com/webp-to-jpg?utm_source=note&utm_medium=social&utm_campaign=note_browser_series
- https://sugudasu.com/normalize?utm_source=note&utm_medium=social&utm_campaign=note_browser_series
- https://sugudasu.com/updates

【自己監査フォーマット】
- 赤入れ実践テーマから逸脱していないか
- mask / マスク表記が残っていないか
- #7との重複が過多でないか
- 断定表現がないか
- スタンプ・矢印単体の危険が明確か
- 次回 #9 への橋渡しが明確か
```

---

## Cursor側メモ（受領後）

- 「スタンプ／枠単体不可」の表現が本文とチェックリストで一致しているか確認
- 非送信の説明が過剰断定になっていれば緩和
- `NOTE_ARTICLE_BROWSER_08_DRAFT.md` として保存（修正済み稿あり）
- #9（webp-to-jpg実践）導線を最終調整
