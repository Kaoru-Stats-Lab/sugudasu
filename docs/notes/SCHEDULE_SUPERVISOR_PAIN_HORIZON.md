# Schedule — 現場監督の残 Pain と横展開マップ

**更新:** 2026-06-29  
**根拠:** [`schedule-supervisor-workflow-gemini-RESULT.md`](schedule-supervisor-workflow-gemini-RESULT.md)（2026-06-29 調査済）· [`SCHEDULE_SPLIT_PANE_DECISION_LOG.md`](SCHEDULE_SPLIT_PANE_DECISION_LOG.md) · §3-2.1 提督確定  
**対象:** Sync Schedule（`sync.sugudasu.com/schedule`）— 地場土木 · 工期3ヶ月〜1年 · 監督1〜3名/現場  
**ペルソナ前提:** [`SYNC_SCHEDULE_PRODUCT_DECISION.md`](SYNC_SCHEDULE_PRODUCT_DECISION.md) §0-4〜5 — **CAD+Excel 日常** · IT 独学不可 · 汎用ガント選定 fatigue → **業界特化 preset**

> **Gemini 再調査:** §6 追問 **取得・提督回答済** — [`schedule-pain-horizon-s6-gemini-RESULT.md`](schedule-pain-horizon-s6-gemini-RESULT.md)（Q1=A Q2=A Q3=B Q4=B Q5=B）。次キラー **W（協力会社別 PDF）** 確定。

---

## 1. エグゼクティブサマリー

| 問い | 答え |
|------|------|
| **さらなる Pain はあるか？** | **ある。** v1 が解くのは主に「月間提出 × 現場 ops の二重管理」の芯。週間配布・日次朝礼・重機/資材の別 Excel・行政様式・安全台帳は **未着手**。 |
| **横展開で省力化できるか？** | **できる。** 工程表マスタから **転記削減** が効く領域が明確（打設届・占用期間・材料搬入等）。**完全自動化**は様式固定書類で限界。 |
| **v1 のキラーは何か** | 月末 **提出用 A3/PDF Export**（監理への月間工程表）— 既に Q-BAR-01 確定。 |
| **次のキラー候補** | ① **週間 ops リスト Export**（下請配布）— [`SCHEDULE_WEEKLY_LIST_DESIGN.md`](SCHEDULE_WEEKLY_LIST_DESIGN.md) ② 打設届（v2）③ 閲覧 URL |
| **兄弟スタック（将来）** | [`SCHEDULE_CONSTRUCTION_ECOSYSTEM.md`](SCHEDULE_CONSTRUCTION_ECOSYSTEM.md) — **fleet 重機台帳** · **site 現場予実** と `vehicle_key` / `site_external_id` で疎結合 |

---

## 2. いま解決しようとしている Pain（v1 スコープ内）

| Pain | 典型行動 | Schedule の答え | フェーズ |
|------|----------|-----------------|----------|
| 提出用と現場用の **二重入力** | 月次 Excel → ホワイトボードへ書き写し | 1DB · `submit` / `site` preset | PoC→C |
| 重機・資材を提出に載せたくない | 別シート・別ファイル | `visibility: site` 行 · `tier: ops` 列 | PoC |
| 月末の監理提出が面倒 | Excel 整形 · 印刷 | 提出固定 PDF/xlsx Export | E |
| 監督間・他現場の把握 | メール・電話 | 組織内一覧 · 閲覧（編集は割当） | D |
| 下請に現場だけ見せたい | LINE スクショ | ゲスト招待 · 現場単位 | D |
| 日付を勝手に連動される不安 | — | 依存 **既定 OFF** · opt-in | PoC |

---

## 3. まだ解いていない Pain（優先度付き）

Gemini 実態マップ（依頼1）と v1 ギャップの突合。

### 3-1. 高（Schedule データと相性が良い · 横展開候補）

| Pain | 頻度 | なぜ残るか | Schedule で取れる一手 |
|------|------|------------|------------------------|
| **週間工程の再作成・下請配布** | 週次 | 月間表から週を切り出し LINE/紙 | **週ズーム + 週間 Export**（担当・工区フィルタ）· 共有 URL |
| **重機入場の門番・配車連絡** | 日〜週 | 週間表と別 Excel | `site` 行 + `prop_machine` から **一覧 PDF/1枚** |
| **生コン・資材納入の転記** | 日〜週 | 電話/FAX · 天候キャンセル | `prop_material` · 納入 ops 行 · **翌週リスト Export**（通知は v1.1） |
| **打設届の転記** | 都度 | 工程表→届出様式へ手入力 | **v2 テンプレ**（日付·工区·数量を payload から） |
| **道路占用と工程の期間ズレ** | 里程碑 | 申請書と全体表を手で合わせる | `prop_road` + ops 行期間の **期間テキスト Export** |

### 3-2. 中（データは一部使えるが様式・法規が重い）

| Pain | 障壁 | 横展開 |
|------|------|--------|
| **施工計画書添付の工程表** | Word 構成指定 | 提出 preset の A3/xlsx を **添付そのまま**（自動化3/5） |
| **材料搬入・確認書** | 製造所名等は別マスタ | 工程日 + `prop_material` から **下書き** |
| **自主検査チェック** | 社内様式ばらつき | 検査工区名·予定日を **行タイトル+日付から転記** |
| **中間・完了検査申請** | 法定様式 · 出来高％ | v1 は進捗％なし → **v1.1 以降** |

### 3-3. 低 / Schedule 単体では弱い（スコープ外または v2+）

| Pain | 理由 |
|------|------|
| **日次朝礼・当日看板** | 解像度が **日次・人員単位** — §6 現実性 **2/5**。v1 捨て · v1.1 は「当日リスト（参考）」のみ · **朝礼代替とは名乗らない** |
| **施工打合せ簿** | 様式固定 · 協議文面 — ドキュメント製品の領域 |
| **特自検・グリーンサイト** | 安全台帳は **3年保管** · 別法規 — 連携はメモ程度 |
| **電子納品 XML** | 竣工時一括 · スキーマ固定 — v2 以降（Q-SUB-01） |
| **設備サブコン別 Excel** | 組織間 · 元請以外の編集権 — ゲストでは不足の可能性 |
| **天候直前の一斉連絡** | リアルタイム通知 · LINE 文化 — WebSocket/通知 v2 |

---

## 4. 横展開マトリクス（工程表データ → 出力）

**原則:** 正本は `payload.items[]` + `properties[]`。**提出 Export は `submit` 固定**（DECISION_LOG D-03）。

| 出力 | 使うデータ | 自動化余地 (Gemini) | 推奨フェーズ | v1? |
|------|------------|---------------------|--------------|-----|
| 月間工程表 PDF/xlsx | 提出行 · 開始/終了 | 5 | E | **キラー** |
| 週間工程（下請向け） | site 行 · 協力会社別 · PDF | 4 | v1.1 | **次キラー（§6確定）** |
| 重機・車両入場一覧 | ops 行 · `prop_machine` | 4 | v1.1 | 条件付き |
| 資材納入予定一覧 | ops 行 · `prop_material` · `prop_qty` | 4 | v2寄り | 打設/材料と重複 |
| コンクリート打設届 | 打設工種 · 日時 · 数量 | 5 | v2 | **#1 · 印刷提出レベル（Q4=B）** |
| 道路占用期間明細 | `prop_road` · 占有 ops 行 | 3–4 | v2 | **#2 · 期間明細のみ** |
| 施工計画添付工程表 | submit Export そのまま | 3 | E | 同時 |
| 材料搬入確認書 | 日付 · 資材 · 協力会社 | 4 | v2 | **様式調査後（Q5=B）** |
| 検査申請（希望日） | 立会 `prop_inspection` · 里程碑 | 4 | v2 | 進捗％後 |
| 電子納品成果品 | 全工期イベント | 4 | v2+ | × |
| 閲覧 URL | 週間リスト同型 | 3 | W の後 | 副産物 |
| 当日リスト（参考） | 日付フィルタ | 3 | v1.1 任意 | 朝礼代替ではない |

---

## 5. プロパティ設計との対応（既に PoC カタログにあるもの）

| プロパティ | 横展開先 |
|------------|----------|
| `prop_subcontractor` | 週間配布 · 担当フィルタ |
| `prop_machine` | 重機入場一覧 · 門番シート |
| `prop_material` / `prop_qty` | 納入予定 · 打設届数量 |
| `prop_road` | 道路占用申請期間 |
| `prop_inspection` | 立会・検査申請日 |
| `prop_notice` | 届出区分メモ（打設届の種別） |
| `prop_delay` | 監理説明用メモ（提出には載せない） |

**足りない可能性があるプロパティ（v2）:** `prop_concrete_spec` · `prop_structure` · `prop_supplier` · `prop_traffic_control`（§6 RESULT）。  
**時刻:** `start`/`end` に datetime 可（提督 Q3=B）— 別 prop は原則不要。

---

## 5b. 提督確定（§6 · 2026-08-04）

| Q | 回答 | 反映先 |
|---|------|--------|
| Q1=A | 協力会社別1ファイル | WEEKLY_LIST |
| Q2=A | PDF 優先 | WEEKLY_LIST W-3 |
| Q3=B | 開始終了に時刻 | payload · PRODUCT §2-1 注記 |
| Q4=B | 印刷提出可能レベル | v2 書類（自治体別テンプレはしない） |
| Q5=B | 材料は様式調査後 | §4 マトリクス |
---

## 6. Gemini をいつ再投入するか

| 状況 | 判断 |
|------|------|
| **今（PoC〜v1 設計）** | **不要** — [`schedule-supervisor-workflow-gemini-RESULT.md`](schedule-supervisor-workflow-gemini-RESULT.md) で H1–H5 検証済み |
| **ゲート C 前（dogfood）** | 推奨 — **週間 vs 日次** どちらを先に Export するか、監督3名の優先順位 |
| **v2 書類着手前** | 推奨 — **打設届・占用届** の様式サンプル収集 · フィールドマッピング表 |
| **建築 vs 土木分岐** | 任意 — 現状は **地場土木第一**（Gemini 依頼1 より） |

### 追問プロンプト（§6 限定 · 実行用）

**正本:** [`docs/prompts/schedule-pain-horizon-s6-gemini-prompt.md`](../prompts/schedule-pain-horizon-s6-gemini-prompt.md)  
**出力:** [`schedule-pain-horizon-s6-gemini-RESULT.md`](schedule-pain-horizon-s6-gemini-RESULT.md)（**2026-08-04 取得 · 突合済**）

| ID | 結論（3AI 合意） |
|----|------------------|
| **S6-A** | 次キラー **W** · LINE top は日付×工種×工区 · PDF/PNG 先 · URL 後 |
| **S6-B** | 朝礼代替 **2/5** · v1 捨て · v1.1 当日リストのみ |
| **S6-C** | 打設届 → 道路期間明細 → 材料（調査後）· 様式本体 PDF は出さない |

週間の深掘り（W1–W6 全検証）は別: [`schedule-weekly-list-gemini-prompt.md`](../prompts/schedule-weekly-list-gemini-prompt.md) — **W 確定後は任意**（列は RESULT でほぼ足りる）

---

## 7. 製品判断（提督向け · 推奨ロードマップ）

```
v1 キラー     月間提出 Export（済み方針）+ 1DB 二重管理解消
     ↓
v1.1 時短     **週間リスト PDF · 協力会社別（W · 提督確定）** · 重機一覧(条件付き) · URLはWの後
     ↓          ※ 当日リスト（参考）可 · 朝礼看板代替は名乗らない · start/end に時刻可
v2 書類       打設届（印刷提出レベル）→ 道路期間明細 → 材料（様式調査後）
     ↓
v2+           通知 · 日次粒度本格 · 電子納品連携
```

**やらない（維持）:** ERP · リソース平準化 · 施工打合せ簿の完全代替 · Notion 式ドキュメント統合（v1）· 警察様式 PDF 本体 · KY/協議文自動生成 · **自治体別テンプレ網羅（Q4≠C）**
---

## 8. 関連リンク

| 文書 | 役割 |
|------|------|
| [`schedule-supervisor-workflow-gemini-RESULT.md`](schedule-supervisor-workflow-gemini-RESULT.md) | 一次調査（実態マップ · H4 上位3書類） |
| [`SCHEDULE_SPLIT_PANE_DECISION_LOG.md`](SCHEDULE_SPLIT_PANE_DECISION_LOG.md) | PoC 議論 · 1DB 思想 |
| [`SCHEDULE_V3_MASTER_PLAN.md`](SCHEDULE_V3_MASTER_PLAN.md) §3-2.1 | 提督5問 |
| [`SYNC_SCHEDULE_PRODUCT_DECISION.md`](SYNC_SCHEDULE_PRODUCT_DECISION.md) | 製品境界 |

---

## 9. 変更履歴

| 日付 | 内容 |
|------|------|
| 2026-06-29 | 初版 — Gemini 結果突合 · 残 Pain 優先度 · 横展開マトリクス · Gemini 再調査要否 |
| 2026-08-04 | §6 追問プロンプトを独立ファイル化 · 実行手順を明記 |
| 2026-08-04 | §6 RESULT（3AI）突合 · 次キラー W 確定 · §7 ロードマップ更新 |
| 2026-08-04 | 提督 Q1=A Q2=A Q3=B Q4=B Q5=B 反映 · §4·§5b·§7 更新 |
