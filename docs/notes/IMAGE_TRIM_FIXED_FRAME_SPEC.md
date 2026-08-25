# SUGUDASU 画像切り出し — 固定枠モード拡張 SSOT（v0.1 DD）

**更新:** 2026-08-25  
**ステータス:** **v0.1 実装**（固定枠モード · 保存枠 · 比例スケール）  
**id:** `image-trim`（**新規 id なし**）· URL `/image-trim`  
**Ledger:** [`PRODUCT_IDEA_JUDGMENT_LEDGER.md`](PRODUCT_IDEA_JUDGMENT_LEDGER.md) **§28-5 GO**  
**起源:** 台帳 §28 役員会 — 独立キャプチャスイートは Reject。客先提出・取説の「同じ画角で残す」Pain は **Workflow A** で trim 拡張  
**関連:** [`CLIPBOARD_TRIM_SPEC.md`](CLIPBOARD_TRIM_SPEC.md) · [`IMAGE_SUBMIT_FIT_DECISION_RECORD.md`](IMAGE_SUBMIT_FIT_DECISION_RECORD.md) · [`2026-08-25_browser_capture_suite.md`](../legal/logs/2026-08-25_browser_capture_suite.md)

> **一言:** Win+Shift+S 等で撮った**同じウィンドウ全体**を貼り付け、**保存した切り出し矩形**を毎回当てはめて PNG を出す。OS 座標の記憶やブラウザ内録画はしない。非送信。

```text
[UIUX_DECISION_BLOCK]
product_id: image-trim
completion_model: Canvas-Copy
product_voice: shared
copy_success_mode: point_confirm
lead_profile: light
continue_later: no
has_file_drop: yes
cta_order: S1 > S2
S1_action: PNGをコピー（L2 青 · 資料貼付）
S2_action: PNGを保存（secondary · 客先提出）
S3_action: —
S4_action: —
mode_extension: fixed-frame（既存 cover-fit モードと sg-segment で切替）
```

---

## 1. 製品境界（Job）

### 1-1. 解く Pain

| 向く | 向かない |
|------|----------|
| マニュアル・客先資料用に、**毎回同じ領域**のスクショを PNG で揃えたい | OS 上の任意座標を記憶して撮り直す（ShareX · Snagit 領域） |
| Win+Shift+S で**同じウィンドウ全体**を撮り、貼付後に枠を当てる | ブラウザ内 `getDisplayMedia` キャプチャ・動画録画 |
| ウィンドウサイズが少し変わっても、**比例スケール＋微調整**で追従 | 提出フォーム向けの長辺・容量適合（→ [`IMAGE_SUBMIT_FIT_DECISION_RECORD.md`](IMAGE_SUBMIT_FIT_DECISION_RECORD.md) · 別 JTBD） |
| 前回枠とのズレを**ガイド線**で目視確認 | 余白の自動除去（→ `clipboard-trim`） |

**ユーザー向け一言:**  
「貼り付けたスクショから、保存した枠で毎回同じ場所を切り出します。ファイルはサーバーに送りません。」

### 1-2. 既存モードとの関係（混線禁止）

`image-trim` には **2 モード**を共存させる。`sg-segment` で切替。デフォルトは既存の **出力サイズ**（cover-fit）のまま。

| モード | 既存/新規 | 主 JTBD | 操作の比喩 |
|--------|-----------|---------|------------|
| **出力サイズ** | 既存 | SNS・資料の**決まった出力解像度**に収める | 出力枠固定 · 画像をドラッグで位置合わせ |
| **固定枠** | **本 DD** | スクショ列の**ソース上の同じ矩形**を繰り返し切る | ソース上に矩形 · 貼付のたびに枠を再適用 |

**IMAGE_SUBMIT_FIT との境界（必須）**

- 長辺上限 · ファイル容量 · 「提出条件プリセット」は **載せない**（2026-08-16 Reject 確定）。
- 固定枠の出口は **切り出しピクセルそのまま**、または任意で既存 SNS プリセットへ **後段 cover-fit**（v0.3 以降）。提出適合を主座にしない。

**clipboard-trim との境界**

- 余白トリム = 周囲を**自動で削る**。固定枠 = ユーザーが決めた **x,y,w,h を繰り返す**。
- 最強ジャーニー例: `clipboard-trim`（余白落とし）→ `image-trim` 固定枠（同じ UI 領域）→ `annotate`（機密消し）。

### 1-3. Workflow A（採用 · 提督確認済）

```text
1. OS 標準キャプチャ（Win+Shift+S 等）で同じウィンドウ全体を撮る
2. SUGUDASU image-trim（固定枠モード）へ Ctrl+V
3. 保存済みプリセットがあれば矩形を自動適用（比例スケール）
4. ガイド線でズレを確認 · 必要なら矢印キー/ドラッグで微調整
5. PNGをコピー / PNGを保存
```

**前提:** 矩形の原点は **貼り付け画像の左上（0,0）**。OS ウィンドウ座標や DPI 絶対値は追跡しない。

---

## 2. 固定枠モード — Must / OUT

### Must（v0.1）

| 項目 | 内容 |
|------|------|
| 入力 | 既存と同型 — Ctrl+V · DnD · クリック（PNG / JPEG / WebP / GIF） |
| モード切替 | `sg-segment` — 「出力サイズ」｜「固定枠」。URL クエリ `?mode=fixed` は任意（深リンク用） |
| 矩形定義 | ソース画像上でドラッグして矩形作成。四辺/四隅ハンドルでリサイズ |
| プリセット保存 | 名前付きで **最大 5 件** · `localStorage`（Continue Later なし） |
| 自動適用 | 固定枠モード + プリセット選択中に貼付 → 矩形を即反映 |
| 比例スケール | 基準画像サイズ `(anchorW, anchorH)` と異なる貼付サイズでは §3 の式で変換 |
| 微調整 | 矢印キー 1px · Shift+矢印 10px · 矩形ドラッグ |
| ガイド（v0.1 最小） | 選択矩形の破線オーバーレイ · 矩形外を半透明マスク |
| 出力 | 矩形内を **1:1 ピクセル**で切り出し PNG。「PNGをコピー」主 · 「PNGを保存」副 |
| 非送信 | 既存 `data-sg-privacy-badge` · subject=`画像` |
| 上限 | 既存踏襲 — 長辺 2048 自動縮小 · 25MB/ファイル |

### Must（v0.2 · ガイド強化）

| 項目 | 内容 |
|------|------|
| コーナークロスヘア | 矩形四隅に短い十字線（画角合わせ用） |
| 前回ゴースト | 直前に書き出した PNG の低解像度サムネを半透明重ね（トグル） |
| グリッド | 8px / 16px 切替（トグル · デフォルト OFF） |
| スケール警告 | 基準と縦横比が 2% 超でずれたとき「ウィンドウサイズが変わった可能性」軽警告 |

### OUT

- `getDisplayMedia` · MediaRecorder · GIF/MP4 出力
- OS ウィンドウハンドル追跡 · 拡張機能 · ネイティブ連携
- 提出フォーム向け長辺/容量プリセット · 品質スライダー · 圧縮ラボ
- AI 自動枠検出 · OCR · テンプレマッチング
- サーバー保存 · Sync · Continue Later（JSON エクスポートも v0.1 では不要）
- 動画フレーム抽出 · タイムライン編集
- 新規 product id · 独立 URL

### Non-goal

- 独立の「スクショ＋録画」ブラウザアプリ（台帳 §28 Reject）
- `clipboard-trim` への手動矩形トリム統合（JTBD が異なる）
- 取説動画制作（Outside Scope）

---

## 3. プリセット契約（localStorage）

**キー:** `sg_image_trim_frame_presets_v1`  
**形式:** JSON 配列 · 最大 5 件 · 新規保存時 FIFO 削除（最古）

```typescript
type FramePreset = {
  id: string;           // crypto.randomUUID() または sg-{timestamp}
  name: string;           // ユーザー入力 · 最大 24 文字
  x: number;              // 基準画像上の左上 X（整数 px）
  y: number;
  w: number;              // 幅 · 最小 8px
  h: number;              // 高さ · 最小 8px
  anchorW: number;        // 保存時のソース幅
  anchorH: number;        // 保存時のソース高
  guides?: {
    ghost?: boolean;      // v0.2 · 前回ゴースト表示
    crosshair?: boolean;  // v0.2 · コーナー十字
    grid?: 0 | 8 | 16;    // v0.2 · グリッド間隔
  };
  updatedAt: string;      // ISO8601
};
```

**選択中プリセット ID:** `sg_image_trim_frame_active_v1`（文字列 · 無ければ未選択）

### 比例スケール（貼付時）

基準 `(anchorW, anchorH)`、新画像 `(newW, newH)`:

```text
scaleX = newW / anchorW
scaleY = newH / anchorH
x' = round(x * scaleX)
y' = round(y * scaleY)
w' = round(w * scaleX)
h' = round(h * scaleY)
```

- 矩形は画像境界内にクランプ（はみ出し防止）。
- `scaleX` と `scaleY` の差が **2% 超** → v0.2 で非ブロッキング警告（DPI/ウィンドウリサイズの可能性）。

### 書き出し

```text
exportCanvas: sourceBitmap の (x, y, w, h) をそのまま drawImage → PNG
ファイル名: {stem}-frame-{w}x{h}.png
```

**v0.3（任意）:** 書き出し後に既存 `PRESETS` の出力サイズへ cover-fit する二次 CTA。「SNS 1:1 にも載せる」は副経路。主 CTA は 1:1 切り出しのまま。

---

## 4. UI（固定枠モード）

### 4-1. 画面構成

1. **モード segment** — 出力サイズ｜固定枠  
2. **プリセット行** — ドロップダウンまたはチップ（最大 5）· 「現在の枠を保存…」· 削除  
3. **キャンバス** — ソース全体表示 · 矩形オーバーレイ · マスク  
4. **既存 CTA 行** — PNGをコピー（L2）· PNGを保存（secondary）  
5. **ステータス** — 「矢印で 1px 調整 · 保存枠: {name}」

レイアウト系統: 既存 **B（ワイド）** エディタ踏襲。[`PAGE_LAYOUT_SELECTOR.md`](PAGE_LAYOUT_SELECTOR.md)

### 4-2. 初回フロー（プリセット未保存）

```text
貼付 → 矩形をドラッグで指定 → 「枠を保存」→ 名前入力 → 以降は自動適用
```

### 4-3. 2 回目以降

```text
固定枠モード + プリセット選択 → 貼付 → 自動矩形 → 確認/微調整 → コピー or 保存
```

---

## 5. リレー（画面リンク）

| 方向 | ツール | いつ |
|------|--------|------|
| 前 | **clipboard-trim** | スクショの余白を先に落としたい |
| 前 | **webp-to-jpg** | WebP が貼れないとき |
| 前 | **annotate** | 機密が写っている（切り出し前後どちらでも可） |
| 後 | **annotate** | 切り出し後に赤入れ |
| 後 | **watermark** | 社外配布の透かし |

`data/relations.json` · FAQ · リード文は実装時に同期（新規 id なしのため hub カード追加なし）。

---

## 6. エラー文言（固定）

| 条件 | 文言 |
|------|------|
| 未貼付でコピー/保存 | `画像を貼り付けてください` |
| 矩形未指定 | `切り出す範囲を指定してください` |
| プリセット名空 | `枠の名前を入力してください` |
| プリセット上限 | `保存できる枠は5件までです。不要な枠を削除してください` |
| Clipboard API 非対応 | `このブラウザでは画像コピーに対応していません。PNGを保存をお試しください` |
| PNG Blob 失敗 | `PNGの保存に失敗しました` |

成功（保存）: `ダウンロードを開始しました`（Experience 契約 §4）

---

## 7. FAQ（実装時 · JSON-LD 同期）

- **Win+Shift+S と併用できますか？** — はい。同じウィンドウ全体を撮って貼り付け、保存した枠で切り出します。OS の領域指定機能の代替ではありません。
- **出力サイズモードとの違いは？** — 出力サイズは Instagram 1:1 など**決まった出力解像度**に合わせます。固定枠は**毎回同じ場所**を切り出します。
- **clipboard-trim との違いは？** — 余白トリムは周囲を自動で削ります。固定枠はあなたが決めた範囲を繰り返します。
- **ウィンドウサイズが変わったら？** — 比例で枠を移します。ズレたら矢印キーで微調整してください。
- **送信しますか？** — しません。ブラウザ内だけで処理します。
- **HEIC は？** — 既存 FAQ どおり非対応。

---

## 8. 実装フェーズ

| Phase | 内容 | 受け入れ |
|-------|------|----------|
| **v0.1** | segment · 矩形 UI · プリセット CRUD · 比例スケール · 破線+マスク · コピー/保存 | 同一ウィンドウスクショ 3 枚で同ピクセル領域が再現 · DevTools で POST なし |
| **v0.2** | クロスヘア · ゴースト · グリッド · スケール警告 | リサイズ後も 1 回の微調整以内で画角一致 |
| **v0.3** | （任意）切り出し → 既存 SNS プリセットへ cover-fit 副 CTA | 提出サイズモードと混線しないコピー |

**着手前ゲート:** Architecture Validation（Browser 肥大化 · モード混線 · SUBMIT_FIT 境界）· `npm run validate:tool-naming`（id 不変）

---

## 9. 憲法・判例

| 参照 | 要点 |
|------|------|
| 台帳 §28 | 独立キャプチャ Reject · 固定枠 trim 拡張 GO |
| CASE-2026-009 | コモディティ線 — キャプチャ本体は作らない |
| CASE-2026-011 | カテゴリ一式 Reject — 新規 HTML 0 |
| IMAGE_SUBMIT_FIT §4 | 提出長辺/容量の image-trim 載せ **Reject** — 本拡張は対象外 |

---

## 10. 関連ドキュメント

| パス | 内容 |
|------|------|
| [`assets/image-trim-app.js`](../../assets/image-trim-app.js) | 既存 cover-fit · PRESETS |
| [`docs/notes/CLIPBOARD_TRIM_SPEC.md`](CLIPBOARD_TRIM_SPEC.md) | 余白トリム SSOT |
| [`docs/notes/IMAGE_SUBMIT_FIT_DECISION_RECORD.md`](IMAGE_SUBMIT_FIT_DECISION_RECORD.md) | 提出サイズ境界 |
| [`docs/legal/logs/2026-08-25_browser_capture_suite.md`](../legal/logs/2026-08-25_browser_capture_suite.md) | Reject ログ |
| [`docs/BACKLOG.md`](../BACKLOG.md) §1-18 | 実装タスク |
