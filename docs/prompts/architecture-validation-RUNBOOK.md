# Architecture Validation — RUNBOOK

**更新:** 2026-08-06  
**正本プロンプト:** [`architecture-validation-PROMPT.md`](architecture-validation-PROMPT.md)  
**初回適用:** Smart Diff — [`smart-diff-architecture-validation-COPYPASTE.md`](smart-diff-architecture-validation-COPYPASTE.md)

---

## 0. パイプライン

```text
設計パック用意（Constitution / Architecture / ADR / Roadmap / UX / Tech / Interface）
  → Architecture Validation Prompt（外部AI or 委員会ロール）
  → 生出力を notes に保存
  → 提督: Keep / Change / Defer · Cursor投入判定を確定
  → 条件クリア後のみ Cursor / 実装
  → 憲法判断は Case Law · HOW は ADR
```

**Product Validation は独立サービス**（Gate の後工程ではない · EG Art.3–4）。正本: [`../notes/ENGINEERING_GOVERNANCE.md`](../notes/ENGINEERING_GOVERNANCE.md)（**ガバナンス議論凍結** · 未決は [`engineering-governance-open-judgments-COPYPASTE.md`](engineering-governance-open-judgments-COPYPASTE.md)）。

**コードレビュー（MULTI_AI_CODER）との順:**

```text
Architecture Validation（設計 · Architecture Board）
  →（Architecture Approved 後）実装
  → 必要なら Implementation Review / Multi-AI Coder
```

設計が固まっていないのに Coder を先に回さない（EG-ADR-001）。Manifest: [`../notes/smart-diff/DESIGN_PACK_MANIFEST.md`](../notes/smart-diff/DESIGN_PACK_MANIFEST.md)（正本性は J-01）。Checklist は人間管理 · AI は書かない（EG Art.5）。義解・新 Governance 文書は作らない。

---

## 1. 設計パックの最低セット

| INPUT ラベル | 何があれば足りるか |
|--------------|-------------------|
| Constitution | Brand + Product Constitution · Commentary · Case Law · Sync Line |
| Architecture | 対象の Architecture.md / 設計ノート（無ければ **欠落として監査**） |
| ADR | `docs/adr/` または製品ノート内 ADR |
| Roadmap | `data/roadmap.json` 該当 id · 製品ロードマップ節 |
| UX Guideline | `DESIGN_GUIDELINE.md` · 製品 UX 節 |
| Technology | 採用 OSS · `CAPABILITY_INVENTORY` / Tech Adoption 関連 |
| Interface Contract | 型 · schema · export 契約（無ければ欠落） |

無いものを捏造して渡さない。プロンプトは欠落を Critical/High に上げる。

---

## 2. 手順（提督 / Agent）

1. 対象プロダクトを決める（例: Smart Diff）  
2. COPYPASTE を用意（無い場合は PROMPT テンプレから複製）  
3. INPUT 実体を列挙し、必要ならファイルを添付  
4. Gemini / Claude / 他へ投げる（礼賛・クラウド推しが出たらプロンプト再読）  
5. 生出力を `docs/notes/` に保存（例: `docs/notes/smart-diff-architecture-validation/raw-YYYYMMDD.md`）  
6. Cursor 投入判定を台帳に残す  
7. **YES / 条件クリアまで実装禁止**（小さく試す PoC は Defer 項目を明示）

---

## 3. 再利用チェックリスト（新プロダクト）

- [ ] `{PRODUCT}` を置換した COPYPASTE を `docs/prompts/{id}-architecture-validation-COPYPASTE.md` に置く  
- [ ] INPUT マッピング表を製品固有パスで埋める  
- [ ] Browser / Sync 二層の前提を一文で書く  
- [ ] MVP「3分実務」の完了条件を一文で書く  
- [ ] 本 RUNBOOK §0 の順を守る  

---

## 4. 減点・却下する監査出力の例

- Browser に SSO · チーム権限 · 監査ログ基盤を載せる提案  
- 「全部クラウドに寄せれば解決」  
- 「LLM をコア差分エンジンに必須化」（非送信と衝突し得る）  
- 仕様礼賛だけの Executive Summary  
- Cursor 投入 YES なのに Critical が未解決
