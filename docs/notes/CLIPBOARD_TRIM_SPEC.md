# SUGUDASU 余白トリム — 仕様 SSOT（v0.2）

**更新:** 2026-08-22  
**ステータス:** v0.2 実装  
**id:** `clipboard-trim` · URL `/clipboard-trim`  
**関連:** image-trim（指定サイズ切出し）· mask · watermark  
**判例:** [CASE-2026-013](../legal/CASE_LAW.md#case-2026-013)

> **一言:** クリップボードに入った画像の余白を落とし、PNG をクリップボードへ戻す。資料貼付が主。提出フォーム向けに PNG 保存もできる。非送信。

```text
[UIUX_DECISION_BLOCK]
product_id: clipboard-trim
completion_model: Canvas-Copy
product_voice: shared
copy_success_mode: point_confirm
lead_profile: light
continue_later: no
has_file_drop: yes
cta_order: S1 > S2
S1_action: PNGをコピー（L2 青 · PPT貼付）
S2_action: PNGを保存（secondary · 提出フォーム）
S3_action: —
S4_action: —
```

## 立ち位置（プロダクト）

| 隣 | 役割 |
|----|------|
| **image-trim** | 指定サイズ（枠）に**収める** |
| **余白トリム** | 周囲の不要余白を**限界まで削る** · コピー主・保存副 |
| **mask** | 貼付前後の**機密消し** |

**最強ジャーニー:** ウェブ右クリックコピー / スクショ → Ctrl+V → PNGコピー → PowerPoint Ctrl+V。ファイルを経由しない。  
**副ジャーニー:** 同じ処理のあと「PNGを保存」→ 提出フォームや他サービスへファイルで渡す。

## リレー（画面リンク）

| 方向 | ツール | いつ |
|------|--------|------|
| 前 | **mask** | 機密・個人情報が写っている |
| 後 | **image-trim** | 余白のあと、指定サイズ（枠）に合わせたい |
| 後 | **watermark** | 社外配布・転載防止の透かし |
| 前 | **webp-to-jpg** | WebP が貼れないとき（変換してから貼る） |

`data/relations.json` · 各ツール `sg-tool-lead` / `sg-tool-lead--meta` と同期。

## Must

| 項目 | 内容 |
|------|------|
| 入力 | `.sg-file-drop`（Ctrl+V · DnD · クリック）— mask / image-trim と同型 |
| 処理 | Canvas · 透明余白 trim。全面不透明なら四隅色で余白除去 |
| 出力 | 「PNGをコピー」主（L2）· 「PNGを保存」副（secondary）· ブラウザ内 Blob |
| 非送信 | `data-sg-privacy-badge` subject=`画像` |
| UI | DnD · プレビュー · コピー/保存 · メッセージ |

## OUT

- 手動トリムハンドル · リサイズ · 回転 · フィルター · 色補正
- AI / OCR / 背景除去 · 設定画面 · Undo · 履歴 · ダークモード
- サーバー保存 · チャネル送信

## Non-goal

指定サイズ切り出しは `/image-trim`。機密消しは `/annotate`（旧 `/mask`）。

## エラー文言（固定）

| 条件 | 文言 |
|------|------|
| 未貼付でコピー/保存 | `画像を貼り付けてください` |
| Clipboard API 非対応 / 失敗 | `このブラウザでは画像コピーに対応していません。PNGを保存をお試しください` |
| PNG Blob 失敗 | `PNGの保存に失敗しました` |

成功（保存）: `ダウンロードを開始しました`（Experience 契約 §4）

## FAQ（画面・JSON-LD 同期）

- 送信なし · image-trim との差 · **コピー主・保存可（提出フォーム向け）** · 単色外周限定 · 1枚ずつ連続可
