# duo-reader / SUGUDASU 皮 — 二リポ運用

**本家 SSOT:** `C:\asl_dev\pdf-split-viewer\docs\12_本家とSUGUDASU皮の分離.md`  
**更新:** 2026-08-18  
**本家（正しい実装）:** PDF Split Viewer（開発コード `duo-reader`）· `C:\asl_dev\pdf-split-viewer` · 別 Cursor プロジェクト  
**皮クローン:** `C:\asl_dev\sugudasu-pdf-reader`（Cursor はこのフォルダを開く。コア sugudasu では皮を実装しない）  
**皮:** SUGUDASU 見た目のフォーク。コアロジックは本家が正。  
**憲法:** コア Hub / registry / Sync には載せない。[`IMAGE_SUBMIT_FIT_DECISION_RECORD.md`](IMAGE_SUBMIT_FIT_DECISION_RECORD.md) §24 **Outside Scope**。FRACTO 型読書環境は別プロダクト。ブランド皮を着せることは Hub 採用ではない。

---

## 1. 原則

| | 本家 duo-reader | SUGUDASU 皮 |
|--|----------------|-------------|
| 正本 | PDF 描画 · 分割 · 独立スクロール · 自動保存 | 製品名 · 色 · favicon · 本体リンク · Open File を `.sg-file-drop` にする |
| Agent | 別 Cursor プロジェクト | `C:\asl_dev\sugudasu-pdf-reader` を開く。コア `sugudasu` では実装しない |
| コアバグ | ここで恒久修正 | **直さない。報告だけ** |

皮側でコアを独自修正すると、どちらが正しい実装か分からなくなる。禁止。

---

## 2. 流れ

```
皮 Agent（ブランディングのみ）
  → コア不具合は「本家へ」表（または「不具合なし」）
  → 提督が **本家チャット**（pdf-split-viewer）に貼る
  → 本家 Agent がコアを直す（SUGUDASU の名前・配色・Hub は入れない）
  → 皮へ「本家で直した。コピーを取り直す／差分を取り込む」
```

SUGUDASU 側のこのチャットに報告を貼る必要はない。貼る先は本家。

プロンプト:

| 誰が使う | ファイル |
|----------|----------|
| 皮 Agent | [`../prompts/duo-reader-sugudasu-brand-skin-COPYPASTE.md`](../prompts/duo-reader-sugudasu-brand-skin-COPYPASTE.md) |
| 本家 Agent（報告が来たあと） | [`../prompts/duo-reader-home-bugfix-FROM-SKIN-COPYPASTE.md`](../prompts/duo-reader-home-bugfix-FROM-SKIN-COPYPASTE.md) |

---

## 3. 報告スキーマ（皮 → 本家）

皮 Agent の最後の出力は、次のブロックだけでも本家へ渡せる形にする。

```md
## 本家へ（duo-reader）コア不具合報告

- 皮作業日:
- 皮リポ / ブランチ:
- 本家相当コミット（分かれば）:

### 不具合なし

（該当ならこれだけで終了）

### 一覧

| # | 深刻度 | ファイル:行 | 症状 | 再現手順 | 皮での回避 | 本家への依頼 |
|---|--------|-------------|------|----------|------------|--------------|
| 1 | 表示支障 / 軽微 | `apps/web/src/...:NN` | | 1. 2. 3. | した/していない（コア未変更） | |

深刻度: **表示支障** = ブランディングを止めてでも回避した · **軽微** = 作業継続して報告のみ
```
