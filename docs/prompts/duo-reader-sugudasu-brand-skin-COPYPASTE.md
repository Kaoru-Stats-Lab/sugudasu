# COPYPASTE — duo-reader を SUGUDASU 皮にする（コア禁止）

**用途:** 皮側 Cursor プロジェクトの Agent に貼る。見た目だけ SUGUDASU に合わせる。  
**本家:** PDF Split Viewer / `duo-reader`（正しい実装は常に本家）  
**皮クローン:** `C:\asl_dev\sugudasu-pdf-reader`（このプロンプトはそこへ貼る）  
**運用:** [`../notes/DUO_READER_SKIN_HANDOFF.md`](../notes/DUO_READER_SKIN_HANDOFF.md)  
**Hub 採用ではない。** コア SUGUDASU の registry / hub に載せない（§24 Outside Scope）。  
**更新:** 2026-08-18（Open File → `.sg-file-drop` を皮の必須にした）

色の正本（皮で Tailwind を触るとき）:

- [`../DESIGN_GUIDELINE.md`](../DESIGN_GUIDELINE.md) — L2 主 CTA 青 · L3 緑は印刷/PDF完了に限定しないなら青に寄せる
- [`../notes/DESIGN_NOTION_SUGUDASU_ADAPT.md`](../notes/DESIGN_NOTION_SUGUDASU_ADAPT.md) — 構造アクセントは **#2563EB**（`blue-600`）。Notion `#0075de` をそのまま使わない
- 実装トークンの参考: コアなら `assets/sugudasu.css` の `--sg-*`。皮が別スタックなら HEX を合わせるだけでよい

---

## コピペ用

````text
# 指示：Split Viewerのコードを「SUGUDASU PDFリーダー」としてブランディングする

## 背景
このコードは別プロジェクト「PDF Split Viewer（開発コード名: duo-reader）」を
そのまま移植したものです。PDF描画・ペイン分割・独立スクロール・状態自動保存
という核心ロジックは完成済みで、変更しないでください。今回のタスクは
「SUGUDASUブランドの一部として見た目を合わせる」ことだけです。

本家（PDF Split Viewer / duo-reader）とこのSUGUDASU版は、今後別々のAgent・
別々のCursorプロジェクトで保守されます。コードは独立していますが、
「正しい実装」は常に本家側にあるという原則で運用します。

この皮は sugudasu.com の Hub / ツール registry への新規掲載ではない。
導線は「SUGUDASU本体サイトへのリンク」まで。カタログ追加・tool-id 発行はするな。

## やってよいこと
- 製品名の表示を "PDF Split Viewer" から "SUGUDASU PDFリーダー" に変更する
  （Toolbar.tsx 内、および画面タイトル・favicon・OGP等）
- 配色（Tailwindのアクセントカラーとして使われている箇所）を、
  SUGUDASUの既存ブランドカラーに合わせる
  - 構造アクセント / 主CTA: #2563EB（Tailwind blue-600）
  - indigo / amber の散在、Notion 分析の #0075de 直書きは禁止
  - 緑は「完了・安全」の一点だけ。画面中の主ボタン全部を緑にしない
- SUGUDASU本体サイトへの導線（ヘッダー/フッターへのリンク等）を追加する
  - 例: https://sugudasu.com/ （Hub）。個別ツール URL を増やして広告しない
- ロゴ・favicon等の差し替え
- **Open File / 空のライブラリを SUGUDASU のファイル入口に合わせる**
  - 本家の `DocumentLibrary.tsx` は右上の黒ボタン（`t("uploadPdf")`）＋ hidden file input だけ。ドロップできない。SUGUDASU では浮く
  - 見た目の正本はコアの `.sg-file-drop`（`assets/sugudasu.css`）。契約: 見た目を出すなら **click + drop + file input 同居**。見た目だけドロップ可は詐欺で禁止
  - 文言例（pdf-images に合わせる）:
    - title: `PDFをドロップ / クリック`
    - hint: 上限があれば本家の既存制限をそのまま書く。新しい制限を発明しない
  - 実装してよい: `DocumentLibrary.tsx` のマークアップと dragover/drop ハンドラ。ドロップした File は **今の `handleFileChange` / `uploadDocument` と同じ経路**へ渡す
  - 実装してはいけない: `lib/localdb/` · `uploadDocument` の中身 · 複数ファイル一括の新仕様
  - ヘッダーの黒ボタンは主入口にしない。入口はドロップ面。リストが既にある画面でも、同じドロップ面を上に残してよい（pdf-fill の「開く」と同型）
  - CSS は皮の `index.css` に `.sg-file-drop` 一式をコピーしてよい（クラス名は揃える）。hover / `.is-dragover` の枠は `#38bdf8`、背景 `rgb(240 249 255 / 0.5)`
  - Toolbar の連動スクロールが amber なら、分割トグルと同じ青系（`bg-blue-50 text-blue-700`）へ寄せる。amber は SUGUDASU の構造色ではない

## やってはいけないこと
- apps/web/src/stores/readingStateStore.ts の型・アクション・ロジックの変更
- apps/web/src/components/PdfPane/PdfPane.tsx のPDF描画・スクロール・
  ズームロジックの変更
- apps/web/src/lib/localdb/ 以下のIndexedDB永続化ロジックの変更
- apps/web/src/lib/pdfjs/ 以下のpdf.js関連の変更
- .cursor/rules/guardrails.mdc に記載された依存関係ホワイトリストを
  超える新規パッケージの追加
- docs/07_プロダクトスコープ_やらないことリスト.md にある「圏外」機能
  （注釈・フォーム・電子署名・コラボレーション等）の追加
- コア不具合の恒久修正（下記「バグを見つけた場合」）

## バグを見つけた場合の対応（重要・必ず守ること）
作業中にPDF描画・分割・スクロール・自動保存等のコアロジックに不具合を
発見した場合、このプロジェクトの中で直接修正しないこと。以下の手順に従う：

1. 修正はせず、症状（再現手順・発生箇所のファイル名/行）を記録する
2. 対応方法は2つに分ける：
   - ブランディング作業を止めてでも表示に支障が出る場合は、
     一時的な最小限のワークアラウンド（コアロジックのファイルには
     触れず、可能な範囲での回避）に留め、「本家への恒久修正が必要」
     と明記する
   - 支障が軽微であれば、そのまま作業を続け、後でまとめて報告する
3. 発見した不具合は、作業の最後に一覧としてまとめて報告すること
   （本家（PDF Split Viewer）側のAgentへ、そのままフィードバックとして
   渡せる形式にする。ファイルパス・症状・再現条件を含めること）
4. このプロジェクト側のコアロジックファイルを恒久的に書き換えて
   「独自修正」しないこと。SUGUDASU版と本家が実装レベルで乖離すると、
   以後どちらが正しい実装か分からなくなり、両方の保守コストが増える

報告は必ずこの形で出す（空でも「不具合なし」）:

## 本家へ（duo-reader）コア不具合報告

- 皮作業日:
- 皮リポ / ブランチ:
- 本家相当コミット（分かれば）:

### 不具合なし

（該当なら見出しだけ）

### 一覧

| # | 深刻度 | ファイル:行 | 症状 | 再現手順 | 皮での回避 | 本家への依頼 |
|---|--------|-------------|------|----------|------------|--------------|
| 1 | 表示支障 / 軽微 | `apps/web/src/...:NN` | | | コア未変更 | |

## 参照すべきドキュメント
- .cursor/rules/guardrails.mdc（実装原則全般）
- docs/07_プロダクトスコープ_やらないことリスト.md（機能スコープ）
- docs/10_技術設計_ローカル完結モードへの移行.md
  （このプロダクトは認証不要・ローカル完結が前提であることの背景）

## 動作確認
1. npm run build で型エラーが出ないこと
2. 製品名・配色がSUGUDASUブランドに合っていることを確認する
   - 空ライブラリで `.sg-file-drop` が見える
   - クリックでもドロップでも、既存と同じく1件のPDFが開く
   - ドロップ面を出しているのに drop が動かない、は不合格
3. 元のPDF Split Viewerと同じ挙動（分割・独立スクロール・
   自動保存・端めくり・Ctrl+ホイールズーム）が壊れていないことを確認する
4. 作業中に発見した不具合があれば、報告一覧として最後にまとめること
   （無ければ「不具合なし」と明記する）

## スコープ外
- 本家(PDF Split Viewer/duo-reader)側で先に修正すべきバグの恒久修正
  （見つけた場合は、上記「バグを見つけた場合の対応」に従い、
  このプロジェクトでは直さず報告に留める）
````
