# SUGUDASU Engineering Governance v0.9（Pilot）

**更新:** 2026-08-06  
**成熟度:** Pilot（Stable ではない） · **ガバナンス議論は凍結**  
**実証プロジェクト:** Smart Diff（[`smart-diff/DESIGN_PACK_MANIFEST.md`](smart-diff/DESIGN_PACK_MANIFEST.md)）  
**未決判断:** [`../prompts/engineering-governance-open-judgments-COPYPASTE.md`](../prompts/engineering-governance-open-judgments-COPYPASTE.md)（J-01〜J-05）

> **凍結:** ここから先、Governance 文書・義解・Interpretation・Official Commentary を **新設しない**。  
> 目的は「正しい制度を完成させること」ではない。**Smart Diff 実装で制度が耐えるかを検証すること**である。  
> 制度の欠陥は実装中の **判例** で直し、実装を制度に無理曲げしない。

---

## 位置付け

既存の SUGUDASU 三層（Constitution · ADR · 憲法裁判所＝判例）と同じ思想で運用する。

```text
Constitution（本ファイル · Pilot）
  ↓
ADR（Intent 必須 · HOW）
  ↓
Architecture Validation / Product Validation（実運用）
  ↓
判例（運用結果 · 最優先で積む）
```

**作らないもの:** Engineering Constitution Commentary · Engineering Interpretation · Official Commentary · 開発憲法義解 · その他 Governance 増設。

Smart Diff は制度を証明するために作るのではない。**Smart Diff を作ることで制度を改善する**（EG 自身が Pilot）。

---

## 目的

実装品質より設計品質を重視する。コードレビューでは間違った設計は直せない。

分離: Product · Architecture · Implementation · Performance · Release

---

## Constitution（Articles）

### Article 1 — Product と Architecture を混ぜない

「何を作るか」と「どう作るか」は別問題。Architecture Validation が MVP 判断をしてはならない。

### Article 2 — Architecture Validation は設計のみ

採用する／しない（例: OCR）は Product Board。Architecture は **採用前提で設計が壊れないか** だけを見る。

### Article 3 — Product Validation は独立サービス

Architecture の前・中・後、いつでも呼べる。Workflow 上の並びと概念上の独立性を混同しない（Gate ≠ Board）。

### Article 4 — Gate と Board を混同しない

Gate = 状態遷移。Board = 審査（必要時のみ）。

### Article 5 — Checklist は人間が Version 管理する

AI は Checklist を生成しない（読むだけ）。ライフサイクル:

```text
Draft → Review → Approved → Pilot Feedback → Revision
```

### Article 6 — Manifest（**未決 · 判断待ち**）

過去案 A: Manifest は存在確認のみ · 正本ではない（旧 EG-ADR-004）。  
過去案 B: Manifest は唯一の正本インデックス · 他はリンクのみ · 複写禁止。

→ **どちらも単独で確定しない。** [`engineering-governance-open-judgments-COPYPASTE.md`](../prompts/engineering-governance-open-judgments-COPYPASTE.md) **J-01** を先に通す。

### Article 7 — Governance 自身も Pilot · 全体適用しない

Smart Diff で実証 → 改善 → 初めて Governance v1.0。いきなり SUGUDASU 全体へ適用しない。  
**卒業条件は J-05 で決める**（未定義のまま永遠 Pilot にしない）。

---

## Board（要約）

| Board | 責務 | 見ない |
|-------|------|--------|
| Product | MVP · Browser · Sync · Enterprise | 設計 · 実装 |
| Architecture | Architecture · Interface · ADR · Perf · Security | MVP · 営業 · 価格 |
| Implementation Review | コード品質 · 保守性 · 命名 | — |
| Performance Validation | CPU · Memory · Bundle · Cold Start | — |
| Release Review | Constitution/ADR 違反 · Document 更新 | — |

---

## State Machine（Gate）

```text
Idea → Architecture Draft → Architecture Approved → Implementation → Release Candidate → Released
```

逆流可（早く戻ることを推奨）。

---

## ADR（Intent 必須）

ADR に What だけ書いてはならない。最低限:

| 項目 | 必須 |
|------|------|
| Purpose | 必須 |
| Context | 必須 |
| Decision | 必須 |
| **Intent（なぜ）** | **最重要 · 必須** |
| Trade-offs | 必須 |
| Rejected Alternatives | 必須 |
| Future Revisit Conditions | 必須 |

テンプレ正本: [`../brand-project/ADR_TEMPLATE.md`](../brand-project/ADR_TEMPLATE.md)（Intent 欄を使用）。  
合憲判決は ADR に書かず [`../legal/CASE_LAW.md`](../legal/CASE_LAW.md)（ブランド憲法）へ。Engineering Pilot の運用判例の置き場は **J-02**。

EG-ADR（本 Pilot 内 · 番号は製品 ADR と分離）:

| ID | 題 | 状態 |
|----|-----|------|
| EG-ADR-001 | Design Before Code | Pilot |
| EG-ADR-002 | Board Separation | Pilot |
| EG-ADR-003 | Pilot First | Pilot |
| EG-ADR-004 | Manifest の正本性 | **J-01 待ち · 凍結** |

---

## 判例の扱い（Engineering Pilot）

運用で得た結果を判例として積む。制度より実装を曲げない。

**法体系は分離する（未決 J-03 = 適用範囲 · 優先順位の勝負ではない）:**

| 体系 | 手順の正本 |
|------|------------|
| Brand Constitution | [`LEGAL_INTERPRETATION_GUIDE.md`](../legal/LEGAL_INTERPRETATION_GUIDE.md) · [`CASE_LAW.md`](../legal/CASE_LAW.md) |
| Product Constitution | [`PRODUCT_CONSTITUTION.md`](../product/PRODUCT_CONSTITUTION.md) |
| Engineering Governance | 本ファイル（Pilot · Smart Diff 実証） |

J-03 確定まで: Brand 合憲手順は触らない。Engineering 運用の手戻りは Smart Diff 側の判例ログ候補（置き場は J-02）。

---

## AI Rules

- Architecture / Constitution / ADR を勝手に書き換えない
- Checklist を生成しない
- Governance 文書・義解を新設しない
- 曖昧なら Board / 判断プロンプトへ戻す
- 迷ったら機能追加より Constitution。Constitution に反する案は技術的に良くても Reject

---

## 凍結後の作業順（これだけ）

1. **J-01〜J-05** を Board で閉じる（矛盾だけ）
2. **Smart Diff Constitution**（Identity は J-04 · Version 論争しない）
3. **Architecture Pack v0.9**（Architecture / Interface / ADR · Intent 付き）
4. **Architecture Validation を 1 回通す**
5. Critical を修正
6. **Cursor 実装開始**
7. 実装中の問題だけを判例として追加
8. **J-05 の卒業条件** を満たしたら初めて Governance v1.0 を検討

索引の入口: [`smart-diff/DESIGN_PACK_MANIFEST.md`](smart-diff/DESIGN_PACK_MANIFEST.md)
