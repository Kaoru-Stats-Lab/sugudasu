# note 製品紹介順 — 引き算の記録

**更新:** 2026-08-21（第2波は裏紙から。シフト表は後ろへ）  
**媒体:** note マガジン「引き算の記録」（1ポスト1プロダクト）  
**決定:** ブラウザ連載「ブラウザはなにをするものぞ」は製品編 **invoice（#11）まで**。以降は製品を1本ずつ出す。  
**型:** 痛み → 自分で確認 → ツール1つ。紹介は薄く。機能一覧・法令講座にしない。  
**ブラウザ連載正本（凍結範囲あり）:** [`NOTE_BROWSER_SERIES_OUTLINE.md`](NOTE_BROWSER_SERIES_OUTLINE.md)

---

## 0. 方針（2026-08-21）

- カタログ順の全紹介はしない（提案しすぎない · CASE-2026-009）。
- 仕事系列を3本、交互に出す。PDFだけ連続させない。**店の労務だけ連続させない**（シフトの直後に時給を置かない）。
- **note:** 非ITの胃の痛み。**Zenn:** 仕組み。**Tsukutta:** 短い発見欄（本文転記しない）。
- 同じ製品でも軸を分ける（例: 請求書は Zenn＝見積→請求転用、note＝式崩れと下書き）。
- **第1波は P11（テストデータ）まで。** Hub にあるから足さない。第2波は痛みが残るものだけ。

### 凍結（ブラウザ講座としては書かない）

| 旧話数 | 内容 | 扱い |
|--------|------|------|
| #12 | Sync の使い方（連載最終回） | 必要なら timeline の「版がズレる」1本へ。教科書にしない。第2波にも Sync 講座は入れない |
| #13 | スマホブラウザ | 凍結 |
| #14 | HEIC 互換性 | 製品が無い。HEIC→JPG は台帳 HOLD |
| — | レシートそろえ / 電帳法ファイル名 | 製品 HOLD。note に載せない |

---

## 1. すでに note にあるもの（製品紹介でやり直さない）

公開ノートの題核（2026-08-21 時点）。ブラウザ共通編 #1〜#7 は講座であり、本表のキューに入れない。

| 製品 | 公開の核 | 備考 |
|------|----------|------|
| 班分け | ハッカソン直前の班崩れ | 2026-06-22 |
| （進行 / `_final`） | 紙制作の最新版迷子 | timeline（当日イベント）とは別ネタ |
| 抽選 | 景品表示法・法務なし | 公平エンジンは Zenn |
| 赤入れ | 隠したつもりの事故 | ブラウザ #8 |
| WebP変換 | 経費のファイル形式エラー | ブラウザ #9 |
| 全角半角整え | 名簿が登録エラー | ブラウザ #10 |

---

## 2. これから出す順

状態: `next` = 次に書く · `queued` = 順待ち · `draft` = 初稿あり · `skip` = このキューに載せない

### 第1波（P01〜P11）

| # | 製品 | id | 1行の痛み | 状態 | 原稿 |
|---|------|-----|-----------|------|------|
| **P01** | 請求書 | `invoice` | Excelの式が提出直前に崩れる | **next** | 未。Zenn #1（転用）の焼き直し禁止。電帳法にしない |
| **P02** | 電子印鑑 | `stamp` | 認印画像だけ欲しいのに、別サイトへ名前を上げる | **draft** | [`NOTE_STAMP_DRAFT_MEMO.md`](NOTE_STAMP_DRAFT_MEMO.md) · [`NOTE_ARTICLE_STAMP_DRAFT.md`](NOTE_ARTICLE_STAMP_DRAFT.md) |
| **P03** | ページ抜き | `pdf-pick` | スキャン束に、渡してはいけないページが混ざる | **draft** | [`NOTE_PDF_PICK_DRAFT_MEMO.md`](NOTE_PDF_PICK_DRAFT_MEMO.md) · [`NOTE_ARTICLE_PDF_PICK_DRAFT.md`](NOTE_ARTICLE_PDF_PICK_DRAFT.md) |
| **P04** | PDF記入 | `pdf-fill` | 印刷→手書き→再スキャン | **draft** | [`NOTE_PDF_FILL_DRAFT_MEMO.md`](NOTE_PDF_FILL_DRAFT_MEMO.md) · [`NOTE_ARTICLE_PDF_FILL_DRAFT.md`](NOTE_ARTICLE_PDF_FILL_DRAFT.md) · Acrobat代替と言わない。Zenn（焼き付け）と軸を分ける |
| **P05** | 表変換 | `table-conv` | Excelを貼る先の形式に通らない | **draft** | [`NOTE_TABLE_CONV_DRAFT_MEMO.md`](NOTE_TABLE_CONV_DRAFT_MEMO.md) · [`NOTE_ARTICLE_TABLE_CONV_DRAFT.md`](NOTE_ARTICLE_TABLE_CONV_DRAFT.md) · 1列は全角半角整え（#10）と軸分け。説明プロンプトは note CTA にしない |
| **P06** | 差分チェック | `diff` | AIに直させた文を、また最初から読む | **draft** | [`NOTE_DIFF_DRAFT_MEMO.md`](NOTE_DIFF_DRAFT_MEMO.md) · [`NOTE_ARTICLE_DIFF_DRAFT.md`](NOTE_ARTICLE_DIFF_DRAFT.md) · Diffの習慣→貼付向けの並べ替え。変更確認（P07）と同週に出さない。在庫消化で P02 の前に出してよい |
| **P07** | 変更確認 | `smart-diff` | Word/PDFの変更を一覧から追いたい | draft · P06の翌々 | [`NOTE_SMART_DIFF_DRAFT_MEMO.md`](NOTE_SMART_DIFF_DRAFT_MEMO.md)。diff と同週に出さない |
| **P08** | イベント進行 | `timeline` | 5分押すと、以降を全部手で直す | **draft** | [`NOTE_TIMELINE_DRAFT_MEMO.md`](NOTE_TIMELINE_DRAFT_MEMO.md) · [`NOTE_ARTICLE_TIMELINE_DRAFT.md`](NOTE_ARTICLE_TIMELINE_DRAFT.md) · `_final`（紙制作）と重複させない。Sync講座にしない |
| **P09** | PDF画像抽出 | `pdf-images` | 仕様書の図をスクショして潰す | **draft** | [`NOTE_PDF_IMAGES_DRAFT_MEMO.md`](NOTE_PDF_IMAGES_DRAFT_MEMO.md) · [`NOTE_ARTICLE_PDF_IMAGES_DRAFT.md`](NOTE_ARTICLE_PDF_IMAGES_DRAFT.md) · Zenn（論文・仕組み）と軸分け。ページ全体PNG化と言わない |
| **P10** | 仮置き | `clip-stash` | タブ往復の途中で素材が消える | **draft** | [`NOTE_CLIP_STASH_DRAFT_MEMO.md`](NOTE_CLIP_STASH_DRAFT_MEMO.md) · [`NOTE_ARTICLE_CLIP_STASH_DRAFT.md`](NOTE_ARTICLE_CLIP_STASH_DRAFT.md) · クリップボード≠メモ≠卓上。管理機能は書かない |
| **P11** | テストデータ | `test-data` | 実名簿を検証に使うのが怖い（事務・稟議） | **draft** | [`NOTE_TEST_DATA_DRAFT_MEMO.md`](NOTE_TEST_DATA_DRAFT_MEMO.md) · [`NOTE_ARTICLE_TEST_DATA_DRAFT.md`](NOTE_ARTICLE_TEST_DATA_DRAFT.md) · 仕組みは Zenn #19。note は痛み編。TDM代替と言わない。**第1波ここまで** |

P01 の次回予告は Sync 講座ではなく **P02（認印）**。  
P11 の次回予告は Sync 講座ではなく **P12（裏紙）**。

### 第2波（P12〜 · テストデータの次）

決定: 2026-08-21（同日改訂: **先頭は裏紙。シフト表は P17 へ**）。Hub 全紹介はしない。マガジン上の「テストデータの次」はこの順。第1波の在庫消化と並行して事実袋を書いてよい。

交互の型: **説明の一枚 → 資料の図 → 予算の引き算 → 店の時給 → 人の希望 → 店のシフト（後ろ）→ 冬の領収書**。

| # | 製品 | id | 1行の痛み | 状態 | 原稿 |
|---|------|-----|-----------|------|------|
| **P12** | 裏紙 | `uragami` | 隣席やZoomで、今の考えを一枚に出せない | **draft** | [`NOTE_URAGAMI_DRAFT_MEMO.md`](NOTE_URAGAMI_DRAFT_MEMO.md) · [`NOTE_ARTICLE_URAGAMI_DRAFT.md`](NOTE_ARTICLE_URAGAMI_DRAFT.md) · 仮置きと分ける。ホワイトボード代替と言いすぎない。**第2波の入口** |
| **P13** | グラフ | `graph` | Excelの表はあるのに、資料用の形にならない | queued | 表変換（P05）と分ける。こちらは数値の見せ方。Zennは仕組み。Editor禁止・SVGをOfficeで編集できると言わない |
| **P14** | 引き算パレット | `budget-trim` | 上限は決まっているのに、どこを削るかで会議が止まる | queued | 割り勘（飲み会）とは別。自動配分できると言わない |
| **P15** | 時給計算 | `time-calc` | コロンなしの勤務時間を、電卓で時給に直している | queued | シフト（P17）の直前に出さない。残業代・法定の判定はしない |
| **P16** | ドラフト会議 | `match-board` | 希望調査のあと、割り当てを口頭で決めてもめる | queued | 班分け（ハッカソン直前）と分ける。こちらは希望順の配属・委員会。枠取りパレットは今波に載せない。時給とシフトのあいだに挟む |
| **P17** | シフト表 | `shift` | 月のマスを埋めたあと、労働時間が後から合わない | queued | 第2波の後ろ。イベント進行（P08・当日コマ）と分ける。こちらは週次・月次の勤務格子 |
| **P18** | 領収書 | `receipt` | 確定申告前に、但し書き付きの一枚が無い | queued · **12月解禁** | 請求書（P01）の焼き直し禁止。電帳法にしない。12月より前に出さない。冬が来たら P15〜P17 の前に挿んでよい |

---

## 3. このキューに載せない

| 対象 | 理由 |
|------|------|
| trim / 透かし / コマ抜き / SNS / QR | 痛みが薄い、または红海。透かしは PDF画像抽出の CTA 1本で足りる |
| json-view / 壊れ入力 / 依頼プロンプト / 検索式 / AIコピペ整形 | IT寄り、または提案しすぎ。Zenn か CTA に留め、本マガジンの主役にしない |
| 枠取りパレット | 人の配置はドラフト会議（P16）とシフト（P17）で足りる（CASE-2026-009） |
| 見積会議 | 撒き餌外 |
| 割り勘 | 撒き餌外。Zenn 待ち。終わったら幹事編として再審（引き算パレット P14 の直後には置かない） |
| レシートそろえ · HEIC→JPG | 製品 HOLD |
| Sync 講座 | #12 凍結のまま。教科書にしない |

---

## 4. 運用

1. 1ポスト1プロダクト。隣接ツールは CTA 1本まで（stamp → 請求書）。
2. 公開後、本表の状態を `公開` にし URL をメモ欄へ。
3. Cursor は事実袋（`NOTE_*_DRAFT_MEMO.md`）を正にする。本文はマガジン型に合わせ、slug をユーザー向け本文の主役にしない。
4. 第2波は **1本ずつ事実袋を作ってから** 本文。カタログ順の先食い禁止。
5. 12月になったら P18（領収書）を優先して挿む。そのとき P15〜P17 を飛ばしてよい。
