# SUGUDASU Sync Exploration — 役員会コメント（ROLE別）

**開催:** 2026-08-09（文書レビュー · 実装決定会ではない）  
**対象:** [`SYNC_EXPLORATION_BASE.md`](SYNC_EXPLORATION_BASE.md)  
**位置付け:** 系統 B（探索地図）への役員コメント。**系統 A（`SUGUDASU_SYNC_LINE`）の正本は変更しない。**  
**出力の扱い:** Keep / Flag / Defer のみ。`[LEANING]` を製品仕様に昇格させない。憲法判断が必要なら Case Law 候補へ。

---

## 0. 役員席（ROLE）

| # | ROLE | 見る軸（§21 対応） |
|---|------|-------------------|
| R1 | **Constitution Reviewer** | SUGUDASU らしいか · F1–F7 · 人格 |
| R2 | **Line A Guardian** | 既存 Sync（アカウント＋クラウド）を壊していないか |
| R3 | **Product / JTBD** | ユーザーにとって良いか · Pain の特定 |
| R4 | **HCI / Calm UX** | 認知負荷 · Chat/Room UI · 3 分実務 |
| R5 | **Identity & Security** | Identity≠Account · 復旧 · なりすまし |
| R6 | **Monetization** | 収益化できるか · 缶コーヒー · 広告 |
| R7 | **Marketing / Brand Recall** | 想起 · SEO · Hub · SUGU 呼称 |
| R8 | **VC / Scale Advocate** | スケール説明 · Lock-in · LTV（意図的に逆張り） |
| R9 | **Architecture Watchdog** | 技術的に作れるか · 先走り禁止 · WebRTC |

各 ROLE は **礼賛しない**。地図として足りない穴・危険な混同・次に議論すべき点だけを残す。

---

## R1 · Constitution Reviewer

**総評:** 系統 B の問題意識（囲い込み・登録押し付け・滞在水増しの拒否）は憲法・人格と **方向が一致**している。ただし「Zero Server Egress」的な言い回しが滲む箇所は Commentary（入力・成果物の非送信）に寄せて読む必要がある。

| 節 | コメント | 判定 |
|----|----------|------|
| §0 A/B 分離 | 必須。これ無しだと F1 破壊と読まれる | **Keep** |
| §3-1 Session 水増し Reject | 存在様式と整合。正しい | **Keep** |
| §6 Storage 非主戦場 | 「ユーザー既存を尊重」は Domain / Anti と親和。永久不変にしない記述も正しい | **Keep** |
| §7 Identity DECIDED / Account 非必須 LEANING | コア F1 との緊張を正直に書いている。**B を作るなら「別ライン例外」を最初から明示する儀式が必要**（A と同じ作法） | **Flag** |
| §12 缶コーヒー | 人格メタファーとして強い。**ユーザー向けコピーにそのまま出すと押し売り感**になりうる → 内部モデルに留める | **Flag** |
| §16 「ログインを要求しない」行 | コアと B に適用、A は例外——表は良い。読者が一行だけ拾うと誤読する | **Keep**（注意書き維持） |

**次に憲法側で欲しいもの:** B を製品化するなら「なぜ F1/F2 例外か」の Case Law 候補ドラフト（今は書かない）。

---

## R2 · Line A Guardian

**総評:** §0 の分離は合格点。それでも現場 Agent は「Sync」一語で A を書き換えがち。**地図の価値は「A を守る防波堤」にある。**

| 節 | コメント | 判定 |
|----|----------|------|
| §0 誤読表 | Auth / Storage / 基盤未構築の誤読を潰している。必須 | **Keep** |
| §6-5 / §7-2 A との併記 | Auth 方針（メール+パス）を B が否定していないことが読める | **Keep** |
| §8 概念モデル | 「Sync」ツリーが A の Schedule/Timeline 語彙と衝突する。**製品名を仮に `Coordination` / `Room` / `Peer Sync` 等に分けた方が A が死なない** | **Flag** |
| §17 / Journey D | A の実ジャーニー（LP→登録）への誘導が薄い。B を夢見て A の E2E を後回しにするリスク | **Flag** |
| §19 表 | A を「別正本」と書いた一行は役員として支持 | **Keep** |
| 最大の未決定（§22） | 「B を作るべきか」の前に **「A の E2E・収益を先に閉じるか」** を並記してほしい | **Defer**（地図追記候補） |

**役員としての禁止:** 本コメントを理由に A の Auth/価格を再開しない。

---

## R3 · Product / JTBD

**総評:** Chat → Room、Storage → Connection、「今渡す」への収束は **JTBD として筋が良い**。弱いのは「誰のどの現場の、どの頻度の Pain か」の証拠密度。

| 節 | コメント | 判定 |
|----|----------|------|
| §4 Chat 単体弱い | 同意。差別化が「暗号化チャット」だと負ける | **Keep** |
| §5 P2P File JTBD | 最も製品らしい芯。「渡したあと各自 Storage」まで書けている | **Keep** |
| §5-3 閉域ポリシー | 一般化しない、は正しい。**次はペルソナ 1 本（例: 建設協力会社への一時 PDF）に絞った検証質問**が欲しい | **Defer** |
| Journey C | 理想フロー。コアツールからの出口（どのツールのどの CTA で Room へ入るか）が空 | **Flag** |
| §19 P2P > Chat | 優先順位として支持。Room 概念は P2P の箱として十分 | **Keep** |

**提案（仕様化ではない）:** 次の議論アジェンダは「B の全体」ではなく **P2P File 1 JTBD の可否**に閉じる。

---

## R4 · HCI / Calm UX

**総評:** 参考 UI（File Connector）への評価——技術が前面——は的確。Room 再解釈は Calm UX と両立しうる唯一の道に近い。

| 節 | コメント | 判定 |
|----|----------|------|
| §4-2 技術前面 NG | 同意。E2EE・暗号方式を LP 先頭に出さない | **Keep** |
| §4-3 Room | 「共同作業空間の一機能として Chat」は理解コストを下げる | **Keep** |
| §14 Need Retention | Session 水増し拒否とセットで必須。実装誘惑（おすすめ・長文）への防波堤 | **Keep** |
| Device Identity のユーザー表現 | 「この端末を Identity」はまだ抽象。**画面コピー案が無い**と実装時に技術語が漏れる | **Flag** |
| SUGU 呼称（§15） | 口語短縮は UX 上ありうる。正式 UI に SUGU を混ぜると検索・商標・一貫性が崩れる | **Flag**（UI は SUGUDASU 維持推奨） |

---

## R5 · Identity & Security

**総評:** Identity≠Account の分離表は良い。**OPEN の列がそのまま脅威モデルの未着手リスト**になっている——今設計しない、は正しいが、B を「有力」と書くたびに復旧・なりすましが負債として積み上がることを明示せよ。

| 節 | コメント | 判定 |
|----|----------|------|
| §7-1 Identity 必要 | 同意 | **Keep** |
| §7-3 Device/Peer LEANING | 有力だが、**紛失＝Identity 喪失＝Room 資産喪失**のユーザー説明が無いと残酷 | **Flag** |
| §7-5 OPEN 一覧 | 課金と匿名 Identity の紐付けは Monetization と衝突する核。先送りでよいが §12 と相互参照を | **Flag** |
| A のパスワード方針 | フィッシング耐性の文脈を B が「登録不要に戻す」と読むと危険。分離は維持 | **Keep** |
| WebRTC「非送信」表現禁止 | 必須。Signaling がある時点でユーザー向け「通信ゼロ」は嘘になる | **Keep** |

**条件:** B を PoC するなら、最初の脅威は「なりすまし招待」と「端末紛失」の 2 つだけでもシナリオを書く。

---

## R6 · Monetization

**総評:** 「稼働を確保する」課金は人格と矛盾しにくい。一方 **缶コーヒーは価格帯のメタファーであって ARPU 計画ではない**——そこを混同すると経営議論が死ぬ。

| 節 | コメント | 判定 |
|----|----------|------|
| §12-1 マネタイズ常時考慮 | 支持。短時間 UX と運営費の緊張を消さない | **Keep** |
| Donationware Reject | 支持 | **Keep** |
| 稼働確保型 | 方向性は良い。**何のメーターで測るか**（時間・人数・GB・同時 Room）が空 | **Defer** |
| 広告 LEANING（コア） | A は広告なし。コア広告に依存しすぎると Need Retention だけでは足りない可能性——数字なしの LEANING | **Flag** |
| Storage 課金を主軸にしない | B の思想と一致。A の容量課金とは別物として並記できている | **Keep** |
| VC 弱点（§11）との接続 | 「優しさ」だけで収益を閉じない、と §23 ルールは正しい。**次は A の有料が先か、B の micro が先か**の順序議論 | **Defer** |

---

## R7 · Marketing / Brand Recall

**総評:** SEO≠全体想起、Need Retention、Hub 受け皿——マーケ論点として地図の中で最も実装に近い（すでに Hub IA がある）。

| 節 | コメント | 判定 |
|----|----------|------|
| §13 Brand Recall DECIDED | 「課題として扱う」DECISION として妥当。成功 KPI は未定義 | **Flag**（KPI は別途） |
| SEO 入口化 | 現行ツール SEO と矛盾しない | **Keep** |
| Journey A→B | 正しい。Sync（A/B）より **まず想起**がレバレッジ | **Keep** |
| §15 SUGU | 呼称仮説は残してよい。**マーケ先行で SUGU を表に出すな**（資産・検索・混同） | **Flag** |
| Sync を想起の主役にしない | 地図はコア想起が主。B を急ぐと「SUGUDASU＝変なチャット」になる | **Flag** |

---

## R8 · VC / Scale Advocate（意図的逆張り）

**総評:** §11 を消さなかった点を評価する。ただし地図全体は **ユーザー正義に寄っており、VC 席としては「B を主戦場にすると調達・説明が苦しい」**と明言する。

| 節 | コメント | 判定 |
|----|----------|------|
| Storage 非保有 LEANING | データ資産・Switching cost が弱い。説明ストーリーが「思想」頼みになる | **Flag**（事業リスク） |
| Device Identity | アカウントグラフが無いとチーム課金・シート・権限の SaaS 標準が使いにくい | **Flag** |
| Network effect | Room 一時消滅モデルは効果が揮発する。意図的なら「効果を捨てる」と書け | **Flag** |
| 系統 A | すでにアカウント＋クラウドで説明しやすい。**スケール席としては A 完遂が先** | **Keep**（優先提案） |
| トレードオフ OPEN | 決定しないのは正しい。決定するときは「誰の資本で戦うか」を同時に決めること | **Keep** |

**混同禁止の再確認:** この ROLE の「Storage を持て」は憲法・B 思想を自動で上書きしない。経営が資本政策を選ぶときの材料。

---

## R9 · Architecture Watchdog

**総評:** WebRTC を必須化していない点は合格。参考実装を仕様にしない点も合格。**危険なのは「LEANING が並ぶと実装チケットに見える」こと。**

| 節 | コメント | 判定 |
|----|----------|------|
| §5-4 / §9 サーバーレス表現禁止 | 必須。TURN 費用・障害も地図に一行欲しい（後で） | **Defer** |
| §8 State / TTL | 一時状態でもサーバ or クライアントのどこに居るか未定義——今は OPEN でよい | **Keep** |
| secret/file-transfer | リポ内に実験があるなら、**地図から「系統 B の実験コード」と明示リンク**しないと A と混線する | **Flag** |
| Cursor 投入 | 本地図のまま実装 Pacakge を切るな。Architecture Validation または「P2P 1 JTBD の薄い ADR」が先 | **Flag** |
| 技術候補と確定の分離ルール | 守れている | **Keep** |

---

## 1. 役員会 Synhesis（合意に近いもの · 仕様ではない）

### Keep（地図として維持）

1. 系統 A / B の分離と誤読表  
2. 滞在水増し Reject · Need Retention  
3. Chat 単体より Room · P2P「今渡す」優先の議論順  
4. Storage 事業者化への疑問（永久決定化しない）  
5. VC vs ユーザーのトレードオフを消さない  
6. WebRTC＝非送信、の禁止  

### Flag（次ドキュメントで穴埋め · まだ決めない）

1. 「Sync」語の A/B 衝突 → B の仮称検討  
2. Journey C のコアからの出口が空  
3. Device Identity の紛失・復旧をユーザー向けにどう言うか  
4. 缶コーヒーを外部コピーにしない  
5. Brand Recall の KPI 未定義  
6. SUGU を UI/マーケ表層に出さない  
7. 実験コード（file-transfer 等）と地図の明示リンク  
8. 広告 LEANING の根拠（数字）が弱い  

### Defer（今やらない）

1. B の実装・料金メーター設計  
2. Identity フル設計  
3. A の Auth/価格の再オープン  
4. SUGU 商標調査の本実行（仮説のまま可）  
5. 憲法 Case Law 化（B 製品化が視野に入ってから）  

### 順序に関する役員メモ（拘束力は弱い）

```text
1) 系統 A の製品・収益を止めない
2) Brand Recall / Hub（コア）を先に厚くする議論は B と独立に進めてよい
3) 系統 B を進めるなら「P2P File 1 JTBD」に閉じた次アジェンダのみ
4) B 全体基盤・Chat・Vault はまだ切らない
```

---

## 2. Cursor / Agent への指示

- [`SYNC_EXPLORATION_BASE.md`](SYNC_EXPLORATION_BASE.md) の `[LEANING]` を **実装チケット化しない**  
- 系統 A 正本を本議事で変更しない  
- 次に文書を増やすなら: (a) 本 Flag の追記、または (b) P2P 1 JTBD の薄い検証メモ——**どちらか一方**  

---

## 3. 参照

| 文書 | 役割 |
|------|------|
| [`SYNC_EXPLORATION_BASE.md`](SYNC_EXPLORATION_BASE.md) | 議論の地図（対象） |
| [`SUGUDASU_SYNC_LINE.md`](SUGUDASU_SYNC_LINE.md) | 系統 A 正本 |
| [`SYNC_AUTH_POLICY.md`](SYNC_AUTH_POLICY.md) | 系統 A Auth |
| [`../brand/BRAND_CONSTITUTION.md`](../brand/BRAND_CONSTITUTION.md) | 人格・存在様式 |
| [`../prompts/architecture-validation-PROMPT.md`](../prompts/architecture-validation-PROMPT.md) | 設計監査（B 実装前ゲート） |
