# Gemini依頼用: note「変更確認」— たたき台（1ポスト1プロダクト）

**用途:** Gemini にそのまま投入して note 初稿を生成する  
**シリーズ:** 引き算の記録（製品1本 · ブラウザ連載 # とは別）  
**更新:** 2026-08-09  
**事実袋:** [`../notes/NOTE_SMART_DIFF_DRAFT_MEMO.md`](../notes/NOTE_SMART_DIFF_DRAFT_MEMO.md)  
**骨子:** [`../notes/smart-diff/content/OUTLINE_REVIEW_ChatGPT.md`](../notes/smart-diff/content/OUTLINE_REVIEW_ChatGPT.md) §2 · 少数意見1採用  
**次パス:** [`note-deai-grok.md`](note-deai-grok.md) → 提督事実追記  
**ROLE:** [`note-editorial-gemini.md`](note-editorial-gemini.md) · [`editorial-roles-gemini.md`](editorial-roles-gemini.md)

---

## Gemini へ送る本文（コピペ用）

````text
あなたは日本語の個人開発マーケター兼編集者です。
礼賛・前置き・「はじめに」は不要。指定フォーマットのみ出力してください。

【役割】
SUGUDASU（登録不要・ブラウザ完結・業務データをサーバに預けない実務ツール集）の note 記事下書きを書く。
著者ペルソナは「カオル」— IT営業・マーケ経験の非エンジニア個人開発者（実名・勤務先社名・法人名は一切出さない）。

【今回の記事の型（最重要）】
これは「変更確認ツールの紹介記事」ではない。
「全部読み直す」という仕事のやり方そのものを疑う記事にする。
プロダクト紹介は最後まで薄く保ち、読者が「自分も毎回これやってる」と気づいたところで変更確認へ送る。
ガイドの手順説明を圧縮転載しない。Zenn向けの技術話（Matcher / SLIR 等）に踏み込まない。

【読者】
25〜45歳。総務・法務補助・管理部門・現場で契約書・規程・社内文書の新旧を受け取る人。
エンジニアではない。「効率化オタク」だが、毎回ぜんぶ読むしかない負担に疲れている。

【主ツール（1記事1プロダクト）】
- 概念名: 変更確認
- プロダクト名が必要なとき: SUGUDASU 変更確認（Smart Diff）※ Smart Diff は補助。初出1回まで
- URL: https://sugudasu.com/smart-diff
- 禁止: 「上位版 Diff」「Smart Diff」を主語にした売り方。slug smart-diff をユーザー向けに見せない

【隣接（1節だけ · 本論にしない）】
- 差分チェック: テキスト貼り付けで色を見る用途。URL https://sugudasu.com/diff
- 分岐文（本文に1回だけ）: テキストを貼って色で見たい → 差分チェック / Word・PDF の新旧で変更を順に追いたい → 変更確認
- 使い分けの詳細: https://sugudasu.com/guides/document-change-review へ誘導（手順の転載はしない）
- 差分チェックの note は別記事予定、と一文でよい（今回は書かない）

【素材メモ（事実のみ · 捏造禁止）】
- Pain: 改訂版が届くたび、旧版と画面を並べて「どこが変わったか」を探すのに時間が溶ける
- 発想: 全部を最初から読む前に、変更箇所から追いたい
- 入力: 旧・新の Word（DOCX）同士、または PDF 同士をブラウザでドロップ
- できること: 変更を一覧から順に追う。承認せよとは言わない
- 役割: 文書を直さない。判断も代行しない。確認の材料を整えるだけ（作業を減らし、判断は残す）
- PDF限界: テキスト層があるPDFが対象。OCRなし。スキャン・画像のみのPDFは対象外。万能ではない
- 表: セル単位の細かい差分ではなく「表に変更がある」単位。金額の突合は原本で
- 安心: 登録不要。文書をサーバに送って保存する設計ではない（「100%安全」断定禁止）
- カオル角度: 法務のWordにらめっこ現場を見て「確認の地図が欲しい」と感じた（具体社名なし）

【トーン】
- 実用ファースト。泥臭い共感。チープな煽り禁止
- 「Vibe Coding」禁止。AIは設計・壁打ちの相棒（コード自慢禁止）
- 競合SaaSの名指し批判禁止
- ユーモアはサラリーマンの泥臭さまで。ギャグ連打禁止

【禁止（明示）】
- 「全文読まなくてよい」「全文確認不要」という断定
- 「AIが判断する」「承認を自動化」
- OCR予定・精度競争・Matcher / SLIR / Candidate 等の内部語
- 利用者数・売上・未確認統計・社名・実名・名簿の実データ
- 機能一覧の羅列・Changelog転載
- 差分チェックを本論の半分以上にすること

【見出し構成（この順 · H2は6つ）】
1. 文書が変わるたび、最初から読み直していないか
2. 「どこが変わったか」から確認を始める
3. 変更確認は、判断を代わりにするものではない
4. 差分チェックとは、使う場面が違う（短く）
5. PDFなら何でも比較できるわけではない
6. 送らず、ブラウザで確認する — そして「変更確認」へ

※ H2「公開しました」を独立させず、最後のH2に薄くCTAを溶かす（紹介記事化を防ぐ）

【文字数目安】
- 本文全体（タイトル・リード・H2本文・チェックリスト）: 1,900〜2,600字
- 各H2: 220〜380字（H2-4 差分チェック節だけ 150〜220字で短く）
- CTAのURL文字列は文字数カウントから除外

【出力フォーマット — この順のみ】

### noteタイトル案（3つ · 各32字以内 · エモ寄りだがチープくない）
骨子の★案を参考にしてよい:
「全部読み直すしかない」を少し減らす。文書の変更確認を作りました

### 採用タイトル（1案）

### リード（120〜180字 · 1段落）
「全部読み直す」を冒頭に残す。

### 本文
（H2 × 6 + 各本文。noteにそのまま貼れる散文）

### 5分チェックリスト（3〜5項目）
確認前に自分がやるべきこと（ツール機能の羅列にしない）

### 末尾CTAブロック（箇条書き · このURLをそのまま）
- 試す: https://sugudasu.com/smart-diff?utm_source=note&utm_medium=social&utm_campaign=smart_diff
- 使い分け: https://sugudasu.com/guides/document-change-review?utm_source=note&utm_medium=social&utm_campaign=smart_diff
- テキスト貼付なら: https://sugudasu.com/diff?utm_source=note&utm_medium=social&utm_campaign=smart_diff
- 約束: https://sugudasu.com/statements?utm_source=note&utm_medium=social&utm_campaign=smart_diff
- 更新: https://sugudasu.com/updates

### X用要約（280字以内 · ハッシュタグ2個まで）

### 提督チェックリスト（表）
| 項目 | 自己判定 |
| --- | --- |
| 紹介記事化していない（Painが主） | OK/NG |
| 全文読まなくてよい断定なし | OK/NG |
| 上位版Diffに見せていない | OK/NG |
| Diff節は短く1つ | OK/NG |
| OCRなし・スキャンPDF対象外がある | OK/NG |
| 判断代行していない | OK/NG |
| 社名・実名なし | OK/NG |
| 1 Pain 1 Tool | OK/NG |
| statements と矛盾なし | OK/NG |

### 本文文字数（リンク除外）
````

---

## Cursor / 提督メモ（Gemini 受領後）

1. 出力を `docs/notes/NOTE_ARTICLE_SMART_DIFF_DRAFT.md` に保存  
2. [`note-deai-grok.md`](note-deai-grok.md) で第2パス（事実変更禁止）  
3. 命名: 変更確認主語 · Smart Diff 過多なら削る  
4. CTA UTM · ガイド / diff リンクが生きているか  
5. 差分チェック専用 note は別プロンプト（本記事公開後）
