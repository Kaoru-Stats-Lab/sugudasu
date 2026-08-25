# note イベント進行 — 執筆メモ（事実袋）

**更新:** 2026-08-21  
**媒体:** note「引き算の記録」（1ポスト1プロダクト）  
**キュー:** [`NOTE_PRODUCT_SERIES.md`](NOTE_PRODUCT_SERIES.md) **P08**  
**主ツール:** イベント進行 · `https://sugudasu.com/timeline`  
**製品正本:** [`TIMELINE_TOOL_SPEC.md`](TIMELINE_TOOL_SPEC.md) · 画面 FAQ（`tools/timeline.html`）  
**本文:** [`NOTE_ARTICLE_TIMELINE_DRAFT.md`](NOTE_ARTICLE_TIMELINE_DRAFT.md)

## パイプライン

```text
本メモ（事実）
  → NOTE_ARTICLE_TIMELINE_DRAFT.md（Cursor 初稿）
  → 提督: 実体験1行 · 命名突合 · 任意で Grok 味除去
  → note 貼付
```

## 記事の型

> 「5分押したあと、以降の開始時刻を全部手で直していないか」を疑う記事。  
> プロダクト紹介は薄く。気づいたところでイベント進行へ。

- **紙制作の `_final` 迷子**（すでに note にある進行ネタ）と軸を分ける。こちらは当日イベントのコマ時刻
- **週次シフト**（シフト表）と分ける。こちらは当日1本の進行表
- **Sync 講座にしない**（ブラウザ連載 #12 凍結）。複数端末の同時編集は「この記事の範囲外・進行係1台」で止める。未掲載の Sync を CTA にしない
- 隣接 CTA は事前の **班分け** 1本（製品 next と同じ向き。逆は書かない）
- ガイド3本の圧縮転載禁止
- AI が「何分削れ」と提案する、とは書かない（F7）

## 命名（必須）

| 使う | 使わない |
|------|----------|
| イベント進行 · SUGUDASU イベント進行 · 進行表 | slug `timeline` を本文の主役に |
| コマ · 所要分 · +5 · コピーして渡す | 「タイムラインSaaS」「Gantt」「RUN OF SHOW」を主語に |
| 班分け（隣接のときだけ） | 「共同編集できる」「クラウドで同期」 |

Hub / registry の概念名は **イベント進行**。ナビは「進行」。本文の仕事語は **進行表**。

## 事実のみ（捏造禁止）

- 入力: 開始日時 · コマ行（所要分 · タイトル · 運営メモ）。目安 80行
- 1コマの所要を変えると、それより後ろの開始・終了が連動して再計算される。前のコマは原則動かない
- よくある操作: 行を選ぶ → +5分 → コピー
- 差し込みは行追加。以降の時刻がずれる
- 動かせない時刻（昼食・バスなど）は固定開始の行。前のコマと重なると赤で知らせる。**自動では短縮しない**。手前の所要を人が直す
- 目標終了時刻を置くと、予定より早いか遅いかが見える
- プレビューに現在時刻・進行中コマの残り
- 出力: プレーンテキスト（時刻 — タイトル）· TSV · A4印刷。コピーが正攻法
- 登録不要。進行表はサーバーへ送らない。ブラウザ内
- 永続保存なし。タブを閉じると入力は消える（下書き保存は未実装）
- コアは進行係1人・1端末。音響や司会へはコピーして渡す
- Gantt · カレンダー招待 · 秒単位タイマー · テレプロではない
- シフト表（週次の勤務）とは別

## 書かないこと

- Sync の URL · Push/Pull · CRDT · 共同編集ができる、という断定
- `_final` / 校了 / イラレ正本（紙制作進行）
- Excel / 進行表SaaS の名指し批判の羅列
- `timeline-engine` · 累積分数モデルの実装語
- ガイド手順の転載
- レシートそろえ / HEIC

## CTA（固定）

| 役割 | URL |
|------|-----|
| 主 | `https://sugudasu.com/timeline?utm_source=note&utm_medium=social&utm_campaign=timeline` |
| 隣接（1本） | `https://sugudasu.com/group-split?utm_source=note&utm_medium=social&utm_campaign=timeline` |
| 約束 | `https://sugudasu.com/statements?utm_source=note&utm_medium=social&utm_campaign=timeline` |
| 更新 | `https://sugudasu.com/updates` |

**分岐文（1回）:**  
当日の進行が押した・差し込んだ → イベント進行 / 事前に班を組む → 班分け。

## 公開後

- [ ] note URL を本メモと `NOTE_PRODUCT_SERIES.md` P08 に追記
- [ ] 状態を `公開` にする
