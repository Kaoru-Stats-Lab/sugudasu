# note 変更確認 — 執筆メモ（事実袋 · パイプライン）

**更新:** 2026-08-09  
**媒体:** note「引き算の記録」（1ポスト1プロダクト）  
**主ツール:** 変更確認 · `https://sugudasu.com/smart-diff`  
**隣接:** 差分チェック（相互リンクのみ · 本論にしない）· 使い分け正本はガイド  
**骨子正本:** [`smart-diff/content/OUTLINE_REVIEW_ChatGPT.md`](smart-diff/content/OUTLINE_REVIEW_ChatGPT.md) §2 note · 少数意見1 **採用**  
**Gemini プロンプト:** [`../prompts/note-smart-diff-gemini-prompt.md`](../prompts/note-smart-diff-gemini-prompt.md)  
**Grok:** [`../prompts/note-deai-grok.md`](../prompts/note-deai-grok.md)

## パイプライン（採用）

```text
本メモ（事実） + Gemini プロンプト
  → Gemini たたき台
  → 保存: NOTE_ARTICLE_SMART_DIFF_DRAFT.md
  → Grok AI味除去（note-deai-grok.md）
  → 提督: 実体験1行 · statements / 命名突合
  → note 貼付
```

**Cursor は本文を書かない**（Zenn と逆。editorial-roles 準拠）。

## 記事の型（採用）

> 「全部読み直す」という仕事のやり方そのものを疑う記事。  
> プロダクト紹介は最後まで薄く。気づいたところで変更確認へ送る。

- Diff との差は **1節で止める**（別 note 予定 · 相互リンク）
- ガイド手順の圧縮転載禁止
- Zenn / SLIR / Matcher 禁止

## 命名（必須）

| 使う | 使わない |
|------|----------|
| 変更確認 · SUGUDASU 変更確認 | Smart Diff を主語にした紹介 |
| 差分チェック（隣接のときだけ） | 「上位版 Diff」「全文読まなくてよい」 |
| | slug `smart-diff` をユーザー向け本文の主役に |

productName: **SUGUDASU 変更確認（Smart Diff）** — 括弧の Smart Diff は補助。初出1回まで可。

## 事実のみ（捏造禁止）

- 入力: 旧・新の **DOCX 同士** または **PDF 同士**（ブラウザ内）
- 終わり方: 変更を一覧から順に追う → 人が承認・共有・改定を判断
- 判断・文書の自動修正はしない（作業を減らし、判断は残す）
- PDF: **テキスト層があるもの**が対象。OCRなし。スキャン・画像のみ PDF は対象外
- 表はセル単位の細かい差分ではなく、「表に変更がある」単位
- 非送信 · サーバに文書を保存しない（statements トーン。100%安全断定禁止）
- 登録不要

## CTA / リンク（固定）

| 種別 | URL |
|------|-----|
| 主 | `https://sugudasu.com/smart-diff?utm_source=note&utm_medium=social&utm_campaign=smart_diff` |
| 約束 | `https://sugudasu.com/statements?utm_source=note&utm_medium=social&utm_campaign=smart_diff` |
| 隣接 | `https://sugudasu.com/diff?utm_source=note&utm_medium=social&utm_campaign=smart_diff` |
| 使い分け | `https://sugudasu.com/guides/document-change-review?utm_source=note&utm_medium=social&utm_campaign=smart_diff` |
| 更新 | `https://sugudasu.com/updates` |

**分岐文（製品と同じ · 1回）:**  
テキストを貼って色で見たい → 差分チェック / Word・PDF の新旧で変更を順に追いたい → 変更確認。

## 書かない

全文読まなくてよい · 上位版 Diff · OCR予定 · AIが判断 · Matcher/SLIR/Candidate · 精度競争 · 競合名指し · 社名・実名 · 未確認統計

## 状態

| 段階 | 状態 |
|------|------|
| ガイド公開 | 済 · `/guides/document-change-review` |
| Gemini プロンプト | 済 |
| Gemini 出力 | 済 |
| Grok deAI | **済** · [`NOTE_ARTICLE_SMART_DIFF_DRAFT.md`](NOTE_ARTICLE_SMART_DIFF_DRAFT.md)（メタ文1箇所 Cursor 除去） |
| note 公開 | 未 · 提督1行任意 → 貼付 |
| 公開後 URL | （追記） |
| 差分チェック note | **次** · [`NOTE_DIFF_DRAFT_MEMO.md`](NOTE_DIFF_DRAFT_MEMO.md) · プロンプト [`../prompts/note-diff-gemini-prompt.md`](../prompts/note-diff-gemini-prompt.md) |
