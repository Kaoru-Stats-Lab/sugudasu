# Schedule payload schema v1（凍結）

**更新:** 2026-08-04  
**ステータス:** **薄い凍結** — フェーズ 0-4 · PoC / エンジン実装の正本  
**上位:** [`SCHEDULE_V3_MASTER_PLAN.md`](SCHEDULE_V3_MASTER_PLAN.md) §3-2 · §3-2.1  
**実装 typedef:** `tmp/schedule-split-pane-poc/lib/payload-types.mjs`  
**§6 提督回答:** [`schedule-pain-horizon-s6-gemini-RESULT.md`](schedule-pain-horizon-s6-gemini-RESULT.md) §5

> **破壊的変更時のみ** `schemaVersion` を +1。フィールド追加は後方互換なら v1 のまま。

---

## 1. トップレベル

| フィールド | 型 | 必須 | 説明 |
|------------|-----|------|------|
| `schemaVersion` | number | ○ | `1` |
| `mode` | `"day"` \| `"datetime"` | ○ | **v1 既定 `"day"`**。`"datetime"` モード切替は v1.1（T13 役割分担） |
| `workingWeekdays` | number[] | ○ | 1=月 … 7=日。既定 `[1,2,3,4,5]` |
| `extraWorkingDates` | string[] | ○ | ISO 日付 · 手動稼働日 |
| `calendar` | object | — | PoC: `{ holidays: string[], countWeekends?: boolean }` |
| `properties` | PropertyDef[] | ○ | 列定義 |
| `items` | Item[] | ○ | 行 |
| `dependencies` | Dependency[] | ○ | 有向エッジ（空配列可） |
| `viewState` | ViewState | ○ | zoom · presets · filters |
| `ui` | object | — | PoC: `{ theme: "light"\|"dark" }` |

**含めない（Export 層 · v1.1）:** 週間 PDF 設定 · `weekly_sub` 出力キャッシュ。正本は items/properties のみ。

---

## 2. 日付・時刻（Q3=B · 矛盾解消）

| 概念 | 規則 |
|------|------|
| **mode `"day"`** | 連動・稼働日カウントの単位は **日** |
| **start / end 値** | `YYYY-MM-DD` **または** `YYYY-MM-DDTHH:mm`（ローカル想定 · 秒なし） |
| **時刻なし** | 終日扱い。週間表では「終日」 |
| **時刻あり** | 表示・打設届・週間時間帯に使う。**日跨ぎ連動の分単位フル計算は mode=`datetime`（v1.1）** |
| **旧 MASTER 注記** | 「datetime は v1.1」= **モード切替**の話。**任意時刻フィールドは v1（day）でも可** |

システム列 id:

| id | kind | 備考 |
|----|------|------|
| `prop_title` | title | 必須 |
| `prop_start` | date | 必須 · 上記フォーマット |
| `prop_end` | date | 必須 · 上記フォーマット |
| `prop_status` | select | 未着手 / 進行中 / 完了 |
| `prop_assignee` | text | |

---

## 3. PropertyDef

```ts
{
  id: string;
  label: string;
  kind: "title" | "date" | "text" | "number" | "select" | "checkbox";
  system?: boolean;
  tier?: "official" | "ops";  // 省略時 official
  options?: string[];         // select
}
```

### 建設ドメイン・カタログ（追加候補 · 必須ではない）

| id | ラベル | kind | tier |
|----|--------|------|------|
| `prop_scope` | 施工工区・位置 | text | official |
| `prop_subcontractor` | 協力会社 | text | ops |
| `prop_labor` | 配置予定人工数 | number | ops |
| `prop_machine` | 重機・車両 | text | ops |
| `prop_material` | 主要資材 | text | ops |
| `prop_qty` | 数量 | number | ops |
| `prop_progress` | 進捗％ | number | official · **v1 提出列から除外可** |
| `prop_inspection` | 立会種別 | select | official |
| `prop_road` | 道路規制・占用 | checkbox | ops |
| `prop_delay` | 遅延理由 | text | ops |
| `prop_notice` | 届出区分 | text | official |
| `prop_note` | 備考 | text | official |

---

## 4. Item

```ts
{
  id: string;
  parentItemId: string | null;
  sortKey: string;
  visibility?: "submit" | "site" | "both";  // 省略時 both
  collapsed?: boolean;
  values: Record<string, string | number | boolean | null>;
  barColor?: string | null;  // v1 UI ではニュートラル棒 · 保存は可
}
```

- `parentItemId` + **start/end なし** = 集約行（工区ヘッダー）。
- サブアイテムは親直後の `sortKey`。

---

## 5. Dependency

```ts
{
  id: string;
  fromItemId: string;
  toItemId: string;
  shiftMode?: "overlap_shift" | "maintain_gap" | "none";  // 既定 maintain_gap
}
```

UI 既定: `viewState.dependenciesEnabled: false`（opt-in · Q-INS-01 A）。

---

## 6. ViewState

```ts
{
  activePreset: "submit" | "site";
  zoom: "week" | "month";
  dependenciesEnabled?: boolean;
  filters: unknown[];
  hiddenPropertyIds: string[];
  presets: {
    submit: {
      hiddenPropertyIds: string[];
      hideVisibility: ("site")[];
      hidePropertyTiers: ("ops")[];
    };
    site: {
      hiddenPropertyIds: string[];
      hideVisibility: string[];
      hidePropertyTiers: string[];
    };
  };
}
```

**提出 Export / 印刷:** 常に `preset=submit`（ops 行・ops 列除外）。

---

## 7. 最小 JSON 例

```json
{
  "schemaVersion": 1,
  "mode": "day",
  "workingWeekdays": [1, 2, 3, 4, 5],
  "extraWorkingDates": [],
  "properties": [
    { "id": "prop_title", "label": "タスク", "kind": "title", "system": true },
    { "id": "prop_start", "label": "開始", "kind": "date", "system": true },
    { "id": "prop_end", "label": "終了", "kind": "date", "system": true },
    { "id": "prop_status", "label": "ステータス", "kind": "select", "options": ["未着手", "進行中", "完了"], "system": true, "tier": "official" },
    { "id": "prop_assignee", "label": "担当", "kind": "text", "system": true, "tier": "official" }
  ],
  "items": [
    {
      "id": "item_001",
      "parentItemId": null,
      "sortKey": "a0",
      "visibility": "both",
      "values": {
        "prop_title": "掘削",
        "prop_start": "2026-08-05T08:30",
        "prop_end": "2026-08-05T17:00",
        "prop_status": "進行中",
        "prop_assignee": "山田"
      }
    }
  ],
  "dependencies": [],
  "viewState": {
    "activePreset": "site",
    "zoom": "month",
    "dependenciesEnabled": false,
    "filters": [],
    "hiddenPropertyIds": [],
    "presets": {
      "submit": {
        "hiddenPropertyIds": [],
        "hideVisibility": ["site"],
        "hidePropertyTiers": ["ops"]
      },
      "site": {
        "hiddenPropertyIds": [],
        "hideVisibility": [],
        "hidePropertyTiers": []
      }
    }
  }
}
```

---

## 8. 変更履歴

| 日付 | 内容 |
|------|------|
| 2026-08-04 | 初版凍結 · Q3=B 任意時刻 · 週間 Export はスキーマ外 |
