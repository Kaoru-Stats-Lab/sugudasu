# 判例候補 — ブラウザ内スクショ／画面録画スイート（2026-08-25）

**提案:** ブラウザで任意サイズ・任意場所のスクショと動画レコード。取説動画 · 客先提出の同一画角。

**判定順:** WHY → Persona → Anti → Constitution → Commentary → Case → Product → （ADRなし）

## 結論

**Reject** — 独立の「ブラウザ内キャプチャ＋録画」アプリとしては採用しない。

## 理由（要約）

1. **Pain の主座の取り違え** — 欲しいのは「撮る装置」より「同じ枠で残す」。後者は既存 trim / annotate 系。前者は OS・ShareX・Loom の筋肉記憶領域。
2. **市場（CASE-2026-009）** — 競合が既に F1〜F5 相当を満たす。非送信は差別化にならない。
3. **技術期待値** — `getDisplayMedia` の権限・共有インジケータ・領域選択は Open.Use.Close. と相性が悪い。任意場所は拡張/ネイティブ寄り。
4. **Domain** — 取説動画は制作本体に踏み込みやすい。前工程ツールの存在様式と対立。
5. **先例** — 台帳 T17（録画→GIF）は既に HOLD。カテゴリ一式は CASE-011 型。

## 縮小

- 固定枠への揃え直しのみ → 新規 id は出さず、trim 拡張として再 DD 可（HOLD）。
- 取説動画編集 → Outside Scope。

## 正本への反映

- `docs/notes/PRODUCT_IDEA_JUDGMENT_LEDGER.md` §28（独立スイート Reject）· **§28-5 GO**（固定枠 trim 拡張）
- `docs/notes/IMAGE_TRIM_FIXED_FRAME_SPEC.md` — Workflow A DD
- 憲法本文は改正しない。Case Law 昇格は提督判断。

## 追記（2026-08-25 · 固定枠 GO）

**縮小案の確定:** クリップボード画像に保存矩形を当てはめる **Workflow A** を `image-trim` 固定枠モードとして GO。OS キャプチャ代替ではなく「撮ったあとの同じ枠」に限定。新規 id · `getDisplayMedia` · 録画は引き続き OUT。
