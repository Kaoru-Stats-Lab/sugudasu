# SUGUDASU Sync / Product & Business Exploration Base

**Status:** 探索・議論整理用。**最終仕様ではない。**  
**更新:** 2026-08-09  
**Purpose:** Identity / Room / Chat / File Transfer / Storage / Monetization / Brand / Marketing を横断して議論するための基礎資料。  
**作成指示:** [`../prompts/sync-exploration-base-PROMPT.md`](../prompts/sync-exploration-base-PROMPT.md)  
**役員会コメント（ROLE別）:** [`SYNC_EXPLORATION_BOARD_MINUTES.md`](SYNC_EXPLORATION_BOARD_MINUTES.md) — Keep/Flag/Defer · 系統 A 非変更

**重要:** 本書は「現在の正解」を固定するための文書ではない。将来の判断に必要な前提・変遷・論点・未解決事項を保存するための **議論の地図** である。

---

## 0. 既存 Sync 製品ラインとの分離（必読）

本書を読む・議論する・Cursor に入れる前に、次を固定する。

| 系統 | 何か | 正本 | 本書との関係 |
|------|------|------|----------------|
| **A. 既存 Sync 製品ライン** | アカウント必須 · メール+パスワード · クラウド保存 · Schedule / Timeline · `sync.sugudasu.com` · 広告なし・有料想定 | [`SUGUDASU_SYNC_LINE.md`](SUGUDASU_SYNC_LINE.md) · [`SYNC_AUTH_POLICY.md`](SYNC_AUTH_POLICY.md) · [`SYNC_S1_ARCHITECTURE.md`](SYNC_S1_ARCHITECTURE.md) ほか | **上書きしない**。戦略・実装の正は常に A |
| **B. 本探索（Exploration）** | 「人・端末・仕事を一時的につなぐ」別モデル · Device Identity · Room · P2P File · 長期 Storage 非主目的 · Brand Recall · 缶コーヒー型マネタイズ | **本書のみ** | 仮説・変遷・未決定の地図。仕様確定前 |

### 混同しやすい誤読（禁止）

| 誤読 | 正しい読み |
|------|------------|
| 「Sync 基盤は未構築」＝ Timeline/Schedule Sync が無い | **B の Room/P2P/協調基盤**が未構築、の意味に限定する。A はインフラ Done · 製品 E2E は別話 |
| 「Account を必須にしない」＝ Auth 方針を破棄 | A の幹事アカウント方針は **現行正本のまま**。B は **別プロダクト／別レイヤ**を検討している |
| 「長期 Storage を持たない」＝ Sync のクラウド下書きをやめる | A のイベントスコープ保存は現行方針。B は **ストレージ SaaS 化・Vault 主戦場化**への疑問 |
| 参考 UI（File Connector / P2P Drop）＝ 採用決定 | **参考事例**のみ。[LEANING]/[OPEN] を仕様に変換しない |

### タグ凡例

| タグ | 意味 |
|------|------|
| `[DECIDED]` | 本探索内で明確に採用（**≠ 製品ライン A の実装決定**） |
| `[LEANING]` | 有力だが将来変更可能 |
| `[HYPOTHESIS]` | 仮説・検討案 |
| `[REJECTED]` | 本探索では採用しない方向 |
| `[OPEN]` | 未決定 |
| `[CONSTRAINT]` | 憲法・事業条件からの制約 |

**タグのスコープ:** 特記なき限り **系統 B（探索）**。A の決定は「系統 A の正本」と明示する。

---

## 1. 文書の位置付け（再掲）

- 結論だけの仕様書にしない  
- 経緯 → 問題 → 修正 → 現状 を残す  
- 思想と仕様を混ぜない  
- VC 視点とユーザー視点を混ぜない  
- 技術候補と確定アーキテクチャを分ける  

---

## 2. SUGUDASU 全体の前提

### 2-1. コア（系統 Core）の前提 `[CONSTRAINT]`

| 項目 | 内容 |
|------|------|
| 登録不要 | F1 · 隣の同僚は会員登録を要求しない |
| ブラウザ完結 | 実務を端末内で終わらせる |
| 非送信 | ユーザー入力・成果物・業務データの非送信・非保存（字面の「通信ゼロ」ではない · Commentary 準拠） |
| 無料 | コアは広告を主要収益源とする想定 |
| 静的サイト中心 | F3 |
| 実務 3 分 | F5 |
| Copy-First / Print-First | 成果を持ち帰る |
| Calm UX | 技術誇示・囲い込み・長時間滞在を目的にしない |
| PC Native / 現場実務 | ペルソナは前工程を片付ける同僚 |
| 既存環境の尊重 | ユーザーの OS・ファイル・既存 SaaS を奪わない |
| 長期囲い込み非目的 | Brand Constitution「存在様式」 |

ブランド人格の正本: [`../brand/BRAND_CONSTITUTION.md`](../brand/BRAND_CONSTITUTION.md) — 「前工程を黙って片付ける隣の席の同僚」。

### 2-2. コアと Sync は同一ではない `[CONSTRAINT]`

| | コア SUGUDASU | Sync（一般語） |
|--|----------------|----------------|
| 役割 | 一人の前工程をすぐ片付ける | 人・端末・仕事の接続が必要になる層 |
| 憲法 | F1–F7 厳守 | 別ラインとして例外を明示する必要がある |

系統 A は「クラウド共有が Pain の本質」な場面向けの **既存別ライン**。  
系統 B は「接続は必要だが、ストレージ事業者・ID/Password SaaS になるのは避けたい」という **再検討の地図**。

### 2-3. 系統 B の背景一文 `[LEANING]`

Sync を検討するとき、非送信コアを単純に壊すのではなく、**「人・端末・仕事を同期／接続する別レイヤー」**として置く——という問題意識が B の出発点。A の存在は、その問題意識の **ひとつの実装解** であり、B は「別解・修正解があり得るか」を追う。

---

## 3. 議論の出発点

### 3-1. Sync を検討する理由（変遷）

**問題意識（事業）:**

コアの典型フローは次のとおり優秀である。

```text
Google 検索 → SUGUDASU 個別ツール → 3分程度で解決 → 離脱
```

UX としては意図どおり（滞在を伸ばさない）。  
一方、**広告モデル**では 1 セッションあたりのタッチポイント・滞在が短い。

**誤った解（初期に出やすい案）→ `[REJECTED]` 方向:**

- 無駄なページ・おすすめ・強制ログインで Session Time を水増しする  

**修正された問い:**

> ユーザーのタスクを邪魔して滞在を伸ばすのではなく、  
> **より長い共同作業や接続が自然に必要になる場面**を SUGUDASU 内へ広げられないか。

ここから「Sync」という言葉が候補になった。系統 A（進行表の共有）は、この問いへの **旗艦解のひとつ**として既に走っている。系統 B は、同じ問いの別側面（一時接続・ファイル渡し・Room）を探る。

### 3-2. 最初に見えた候補（実装決定ではない）

| 候補 | 当時の見え方 | 現状タグ |
|------|----------------|----------|
| Secure Chat | 暗号化コミュニケーションで差別化？ | 単体は弱い → §4 |
| Sync Room | 共同作業空間 | `[LEANING]` 概念として有力 |
| P2P File Transfer | 「今渡す」 | `[LEANING]` Chat より有望 |
| Screen Sharing | 会議代替？ | `[OPEN]` |
| Collaborative Work | Board / PDF 共同 | `[OPEN]` |

**いずれも系統 B では実装決定ではない。** 系統 A の Timeline/Schedule 実装と混同しない。

---

## 4. Secure Chat / Chat 案の議論

### 参照した実物（参考事例 · 採用決定ではない）

| 名称 | URL |
|------|-----|
| File Connector / Multi Secure Chat Room | https://senzaiichiguunochance-hub.github.io/mine/File_Connector.html |
| P2P Drop | https://p2p-drop-sigma.vercel.app/ |

### 4-1. Secure Chat 案の特徴（参考実装から見えるもの）

一時 Room · 参加者 · E2EE · 有効期限 · チャット · ファイル送信 · ストリーミング · 画面共有 · 自動消滅 等。

ラベルは「チャット」だが、実体は **一時的な暗号化コミュニケーション Room** に近い。

### 4-2. UIUX 評価 `[LEANING]`

**セキュアであること・暗号方式・Room 管理・技術機能が前面**に出すぎる UI は、Calm UX と相性が悪い。

| 問題 | なぜまずいか |
|------|----------------|
| 「今何をする場所か」が不明 | 目的より技術が先 |
| Chat が主役すぎる | 普通のチャット SaaS と差が弱い |
| 技術情報の露出 | 隣の同僚人格と衝突 |

### 4-3. SUGUDASU での再解釈 `[LEANING]`

「SUGUDASU Sync Chat」ではなく **「SUGUDASU Sync Room」**。

```text
Room
├── Chat（補助）
├── File
├── PDF
├── Board
├── Presence
└── 共同作業
```

**「Chat を作る」ではなく、「一時的な共同作業空間を作り、その一機能として Chat がある」。**

### 4-4. Chat の位置付け

| 命題 | タグ |
|------|------|
| Chat 単体を今作る | `[OPEN]` — 理由は弱い |
| Room の補助機能としての Chat | `[LEANING]` — 自然 |

---

## 5. P2P File Transfer / File Drop 案

### 5-1. 基本 JTBD `[LEANING]`

価値は「ファイルを長期保存したい」ではなく、

> **今、このファイルを、この人に渡したい**

### 5-2. 想定シーン（例）

- 現場監督 → 協力会社へ PDF  
- 一時的な機密資料の受け渡し  
- 共有フォルダに置きたくない  
- クラウドにアップしたくない / USB を使いたくない  
- 相手にアカウントを作らせたくない  
- 今この場だけ交換したい  

### 5-3. 「閉域なのに共有フォルダ NG」はあり得るか

**整理:** 「閉域だから共有フォルダ禁止」ではない。  
一方で、ネットワークは閉域でも **特定データをファイルサーバーへ残したくない** · 外部関係者との一時交換 · 保存禁止 · USB 禁止 · クラウド保存禁止——といったポリシーは **組織ごとにあり得る**。

ここに一時 P2P 転送の価値候補がある。  
ただし **「閉域企業では常に P2P が許可される」と一般化しない** `[CONSTRAINT]`。

### 5-4. WebRTC との関係

| 命題 | タグ |
|------|------|
| DataChannel は P2P File と相性が良い | `[LEANING]` |
| WebRTC を使うから Sync | 誤り · 整理し直す |
| 複数端末を一時接続するための Sync が先で、通信候補が WebRTC | `[LEANING]` |
| 完全サーバーレス | **表現しない** · Signaling / STUN / TURN / NAT がある |
| ファイル本体の P2P と接続確立用サーバーを分ける | `[LEANING]` |

### 5-5. 評価 `[LEANING]`

Chat 単体より SUGUDASU らしさが強い候補。

| 理由 | 内容 |
|------|------|
| JTBD が明確 | 「今渡す」 |
| 長期ストレージと競合しにくい | Storage SaaS 化を避けやすい |
| 既存 OneDrive/NAS/Local を尊重 | §6 と整合 |
| 一時処理思想と親和 | コアの「すぐ終わらせる」の延長 |

**実装は未決定** `[OPEN]`。

---

## 6. Storage を持つべきか（思想転換）

### 6-1. 初期に想定され得た方向（過去案 · 消さない）

Sync を「普通の SaaS」として成立させるなら、次が合理的に見える。

- Account · Auth  
- Encrypted Vault · Server-side encrypted blob  
- Long-term history · Storage  

過去には **Supabase Auth と Vault Key を分離し、ブラウザ側で暗号化した blob をサーバーへ保存する**方向も検討され得た。暗号化クラウドストレージを売るなら合理的。

系統 A は、これとは別に **イベントスコープのクラウド下書き・同期**を既に製品方針としている（長期 Vault 主戦場ではないが、**サーバーに状態を持つ**）。

### 6-2. 今回の再検討（系統 B）

`[LEANING]` SUGUDASU が **新しいストレージサービスを提供する必要性は低い**。

ユーザーは既に Local / OneDrive / Google Drive / Dropbox / NAS / 他 SaaS を持ちうる。未知のストレージを増やすと:

- 管理対象が増える  
- どこに何があるか分からなくなる  
- SUGUDASU がストレージ事業者になる  
- 運用・セキュリティ責任が増える  

### 6-3. 有力思想（系統 B）`[LEANING]`

**長期ストレージを主目的としない。** 長期保存はユーザーの既存ストレージへ任せる。

思想:

> SUGUDASU は「保存する場所」ではなく、  
> 「人・端末・仕事・データを一時的につなぐ場所」を担当する。

仕様（もし将来 B を製品化するなら · 未決定）:

> 長期ファイルストレージを持たない（または極小の一時バッファに限定する）。

### 6-4. 概念モデル

```text
User A → SUGUDASU Sync（接続・処理） → User B
                ↓
     必要なら各自の Local / OneDrive / NAS 等へ保存
```

### 6-5. 系統 A との関係（混同防止）

| | 系統 A（現行正本） | 系統 B（本探索） |
|--|-------------------|------------------|
| サーバー上のデータ | イベント／作業のクラウド状態（下書き・同期） | 長期 Storage 事業者化に疑問 |
| 検討の焦点 | 進行・工程の共有 Pain | 「渡す・つなぐ」Pain · Vault 回避 |
| 変更 | 正本どおり運用 | A を破棄する決定ではない |

---

## 7. Identity と Account の分離

### 7-1. 「Sync には Identity が必要」`[DECIDED]`（探索内）

相手の識別・認証・認可は必要。  
しかし **Identity ≠ ID/Password アカウント**。

### 7-2. ID/Password 型の問題（なぜ衝突したか）

| 側 | コスト |
|----|--------|
| ユーザー | 登録 · パスワード · 忘れ · 復旧 |
| サービス | Account DB · Auth · Abuse · Recovery · Support |

コアの「登録不要」と衝突する——ここが議論の出発点のひとつ。

**系統 A の現実:** 幹事向けに **メール+パスワードを意図的に採用**（フィッシング耐性 · [`SYNC_AUTH_POLICY.md`](SYNC_AUTH_POLICY.md)）。これは「コアを人質にしない別ライン」として **A では DECIDED**。B の「必須にしない」は A の否定ではなく、**別接続モデルの仮説**。

### 7-3. 有力案（系統 B）`[LEANING]`

Account ではなく、暗号鍵を基礎とした **Device / Peer Identity**。

```text
Private Key → Public Key → Peer Identity
```

ユーザー向け抽象: 「このブラウザ／この端末を Sync Identity として扱う」。

### 7-4. 概念の分離（同義にしない）

| 語 | 意味 |
|----|------|
| Identity | これは誰か |
| Authentication | 本当にその Identity か |
| Authorization | この Room に参加してよいか |
| Account | サービス上のユーザー記録 |
| Login ID | メール等 |
| Password | 認証秘密 |
| Storage | 長期データ保存 |

### 7-5. 未解決 `[OPEN]`

複数端末への移行 · 端末紛失 · 復旧 · バックアップ · ペアリング · Room 招待 · なりすまし · 失効 · アカウントなし課金との接続 · 有料ユーザーと匿名 Identity の紐付け。

**今は設計しない**（技術先走り禁止）。

---

## 8. Sync の概念モデル（系統 B · 有力抽象）`[LEANING]`

```text
SUGUDASU Sync（探索上の定義）
= 「保存するクラウド」ではなく
  「人・端末・仕事を一時的につなぐ基盤」

Sync
├── Identity
├── Room
├── Peer Connection
├── Presence
├── Authorization
├── Encryption
├── TTL / Expiration
└── State

（将来載せうるもの · 実装決定ではない）
Sync Room
├── Chat
├── File Transfer
├── Board
├── PDF 共同作業
├── Screen Sharing
└── その他
```

系統 A の「イベント同期・課金・アカウント」モデルとは **抽象が違う**。統合するか並立するかは `[OPEN]`。

---

## 9. WebRTC の位置付け

| 命題 | タグ |
|------|------|
| DataChannel は Chat / Presence / Commands / File chunks / P2P state に適しうる | `[HYPOTHESIS]` |
| 最終通信アーキテクチャ | `[OPEN]` |
| WebRTC だから非送信 / 完全 P2P | **表現禁止** |
| Signaling · STUN/TURN · NAT · relay · 互換性を無視しない | `[CONSTRAINT]`（技術現実） |

---

## 10. SaaS Storage との競合回避 `[LEANING]`（系統 B）

OneDrive / Google Drive / Dropbox 等の **代替を狙わない**。

| 軸 | 誰の仕事か |
|----|------------|
| Storage（長期保存） | ユーザー既存環境 |
| Coordination / Connection / Workflow（一時接続） | SUGUDASU Sync（B の仮説） |

メリット候補: 既存資産尊重 · ストレージ乱立防止 · 運用負担抑制 · 非送信思想との距離維持。

---

## 11. VC / スケール視点との衝突（消さない）

### 11-1. VC から見た弱点

Storage を持たず既存ストレージに寄せるモデルは:

- データ資産が蓄積しにくい  
- Lock-in / Retention が弱い  
- Storage revenue · ARPU 説明が弱い  
- Network effect が弱い  
- 「何が SUGUDASU に蓄積するか」が説明しにくい  

VC は「増えるほどストレージ・チーム・履歴・権限が蓄積し LTV が上がる」モデルを好みやすい。

### 11-2. ユーザー視点のメリット

- 既存ストレージをそのまま使える  
- 囲い込まれない  
- 新しいストレージを覚えなくてよい  
- 長期データを預けない  
- 解約時の移行問題が少ない  

### 11-3. トレードオフ `[OPEN]`（経営判断）

「VC に弱いから Storage を持つ」とも、「ユーザーに優しいから絶対に持たない」とも **決定しない**。矛盾として残す。

系統 A は、すでに **有料・アカウント・クラウド状態**で VC/事業説明しやすい側に寄せた実装解のひとつ、と読める。B はユーザー寄り接続モデルの地図。

---

## 12. マネタイズ思想

### 12-1. なぜ常に考えるか `[DECIDED]`（探索内 · 事業前提）

短時間・目的達成後離脱は UX として正しい。  
広告だけでは Session Time / PV が足りず、**永続運営の収益**を別途設計する必要がある、という問題意識。

### 12-2. Donationware `[REJECTED]`（主軸にしない）

「使う」≠「払い続けたい」。便利だから寄付、を主要モデルにしない方が自然。

### 12-3. 「隣の IT に詳しい控えめな同僚」と缶コーヒー

ブランド人格（憲法）と接続する心理モデル:

| 段階 | 比喩 |
|------|------|
| 無料 | ちょっと手伝ってもらう |
| 小額 | 今日は缶コーヒー |
| 中額 | ちょっと豪華な昼飯 |
| チーム/法人 | 同僚の稼働を継続的に押さえる |

同僚は「金払って」と要求しない。ユーザーが「いつもありがとう」の感覚で価値を返す——**コピーではなくモデルとして保存**。

### 12-4. 課金対象の仮説 `[LEANING]` / 具体は `[OPEN]`

払うのは「データを預けること」ではなく **「SUGUDASU の稼働をもう少し確保すること」**。

例（未決定）: 長時間 Room · 大容量転送 · 大人数 · 高度 Sync · チーム/組織 · 優先リソース。

系統 A の価格・容量正本は別ドキュメント（`SYNC_CAPACITY_AND_PRICING_POLICY.md` 等）。B の缶コーヒーモデルは **A の価格表を置換しない**。

### 12-5. 広告 `[LEANING]`

コア本体の主要収益源候補。系統 A（Sync 製品）は広告なし・有料、が現行正本。

---

## 13. マーケティング課題

### 13-1. SEO だけでは不十分 `[DECIDED]`（探索内）

個別ツールが検索上位になる可能性はある。  
**全カテゴリを SEO 支配する**のは現実的ではない `[REJECTED]`。

SEO = 個別の困りごとを SUGUDASU へ連れてくる **入口**。

### 13-2. 本当に欲しいもの `[LEANING]`

```text
「これできないかな？」→ Google
ではなく
「これ、SUGUDASUにあるんじゃない？」→ SUGUDASU
```

### 13-3. Brand Recall `[DECIDED]`（重要課題として扱う）

「困ったときに思い出す Web サービス」に出るか。  
全ツール名の記憶は不要。「SUGUDASU なら何かあるだろう」。

### 13-4. 想起の構造

| 段階 | フロー |
|------|--------|
| 初回 | Google → 個別ツール → 解決 → 離脱 |
| 再訪 | 「SUGUDASU にありそう」→ Hub「何をしたいですか？」→ 発見 → 解決 |

### 13-5. Hub IA との接続

JTBD 検索は UX であると同時に、**ブランド想起後の受け皿**。ツール名を覚えさせない戦略と整合。

---

## 14. Session Time と Brand Recall

| やってはいけない | やるべき方向 |
|------------------|--------------|
| 滞在水増し（無駄ページ・強制ログイン等） | Need Retention — 困ったときに思い出す |
| Session Retention を目的化 | 必要な滞在は短く保つ |

`[LEANING]` Session Retention ではなく **Need Retention**。

---

## 15. ブランドネーム問題

### 15-1. 強み

「すぐ出す」は、すぐ使える · すぐ終わる · すぐ出力 · 3 分 · Copy/Print First と意味が合う。

### 15-2. 問題

アルファベット `SUGUDASU` は反復すると長く、`SUGUDASU Sync` · `SUGUDASU PDF` … と重くなる。

### 15-3. 口語

「これ SUGUDASU にあるよな」はよい。  
「SUGUDASU でやろう」は言いにくい可能性。「SUGU でやろう」は自然になりうる。

### 15-4. SUGU 案 `[HYPOTHESIS]`

正式: SUGUDASU / 呼称: SUGU。例: SUGUDASU Sync → 口頭 SUGU Sync。

未検討 `[OPEN]`: 商標 · ドメイン · 検索競合 · 混同 · 既存資産 · 完全改名の要否。

### 15-5. 現状 `[LEANING]` / 完全改名 `[REJECTED]`（現時点）

失敗したから改名、とは決めない。  
正式名を維持しつつ短縮呼称を育てられるかを検討する。

---

## 16. 「隣の IT に詳しい同僚」ブランド人格

憲法の人格を、UX · Marketing · Monetization · Sync の共通基盤として扱う。

| 振る舞い | 含意 |
|----------|------|
| 押し売りしない | 課金の出し方 |
| ログインを要求しない | **コア** · B の Identity 仮説。**A は例外として要求する** |
| 大げさに説明しない | Calm UX |
| すぐ片付ける | 3 分実務 |
| 囲い込まない | Storage 非主戦場仮説 |
| 困ったとき思い出せる | Brand Recall |
| もっと手伝ってほしければ有料でもよい | 稼働確保型課金 |

---

## 17. SUGUDASU と Sync の関係（系統 B の言い方）`[LEANING]`

| | |
|--|--|
| SUGUDASU | 一人の仕事をすぐ片付ける — 「これなら自分でできますよ」 |
| SUGUDASU Sync（B） | 人・端末・仕事を一時的につなぐ — 「必要なら一緒にやりますよ」 |

普通の Slack / Dropbox / Drive 化は避ける。  
系統 A は「一緒に（同じ版を）見る」ための既存解。B は「つなぐ・渡す」寄りの別解候補。

---

## 18. 想定プロダクトジャーニー

### Journey A: 初回

困りごと → Google → 個別ツール → 3 分解決 → 離脱

### Journey B: ブランド想起後

困りごと → 「SUGUDASU でできるかも」→ Hub → JTBD 検索 → 解決

### Journey C: 共同作業（B · 仮説）

困りごと → ツール → 「誰かに渡したい／一緒に確認」→ Sync Room → Chat/File/Board → 各自 Storage へ → Room 終了

### Journey D: 有料

無料 → 必要性増 → 「もう少し手伝って」→ Sync 等有料 → 稼働確保

系統 A の実際の有料ジャーニー（LP → 登録 → Schedule/Timeline）は A の正本に従う。

---

## 19. 現時点の全体判断（系統 B）

| 論点 | 現状 |
|------|------|
| 系統 A（既存 Sync 製品） | **別正本** · アカウント+クラウド · 上書きしない |
| 系統 B の Sync 基盤（Room/P2P） | `[OPEN]` 未構築 |
| Sync の目的（B） | `[LEANING]` 人・端末・仕事を一時的につなぐ |
| Account（B） | `[OPEN]` 必須とはしない方向 |
| Identity（B） | `[DECIDED]` 必要 |
| ID/Password（B） | `[LEANING]` 必須にしない（※A では必須） |
| Device/Peer Identity | `[LEANING]` 有力 |
| Long-term Storage（B） | `[LEANING]` 持たない方向 |
| Existing Storage | `[LEANING]` ユーザー側を利用 |
| WebRTC | `[HYPOTHESIS]` 有力技術候補 |
| Chat 単体 | `[OPEN]` 作らない可能性が高い |
| Sync Room | `[LEANING]` 有力な概念 |
| P2P File Transfer | `[LEANING]` Chat より有望 |
| Screen Sharing | `[OPEN]` |
| Collaborative Board | `[OPEN]` |
| Monetization を常に考える | `[DECIDED]` |
| Donationware 主軸 | `[REJECTED]` |
| Advertising（コア） | `[LEANING]` 主要収益源 |
| Sync Paid（B） | `[OPEN]` |
| Storage 課金主軸 | `[LEANING]` しない |
| Brand Recall | `[DECIDED]` 重要マーケ課題 |
| SEO | `[DECIDED]` 個別需要の入口 |
| 全体 SEO 支配 | `[REJECTED]` |
| SUGU 短縮呼称 | `[HYPOTHESIS]` |
| SUGUDASU 完全改名 | `[REJECTED]` 現時点では不要 |
| A と B を統合するか | `[OPEN]` |

---

## 20. 未解決論点一覧（MECE）

### A. Product

Sync は何を解決するか · Room 定義 · Chat · File Transfer · Collaborative 範囲 · **A と B の並立/統合**

### B. Identity / Security

Device/Peer Identity · recovery · multi-device · pairing · authorization · invitation · expiration · key management

### C. Architecture

WebRTC · Signaling · STUN/TURN · Relay · server-side state · persistence · browser limits

### D. Storage

完全非保存 · 一時状態のみ · 暗号化 blob · ユーザー Storage 連携 · Export/Save · **A のクラウド状態との境界**

### E. Monetization

無料範囲 · 広告 · micro-payment · Sync premium · Team · Enterprise · 稼働確保モデル · **A の価格正本との関係**

### F. Marketing

Brand Recall · Direct · Search-to-brand · Hub · Repeat · Need Retention

### G. Brand

SUGUDASU 維持 · SUGU · Sync 命名 · 商標 · 検索競合 · Brand architecture

### H. Business Strategy

VC 整合 · Storage 非保有の事業意味 · LTV · Retention · Lock-in · Network effect · 広告共存

---

## 21. 今後の議論で混ぜない論点

1. ユーザーにとって良いか  
2. 技術的に作れるか  
3. SUGUDASU らしいか  
4. 収益化できるか  
5. VC にスケールを説明できるか  
6. ブランド想起を強めるか  

「ユーザーには良いが VC には弱い」は普通にあり得る。トレードオフとして記録する。  
**加えて:** 「系統 A の現行仕様」と「系統 B の仮説」を同じ文で決めない。

---

## 22. 現時点の仮説 Summary（1 ページ）

### SUGUDASU

「隣にいる IT に詳しい控えめな同僚」

### SUGUDASU 本体

「一人の実務を 3 分程度で片付ける」

### SUGUDASU Sync（系統 B の仮説）

「人・端末・仕事を一時的につなぐ」  
（系統 A は進行・工程のクラウド共有という **既存別解**）

### Identity

Account ではなく Identity を中心にできる可能性（B）。A は幹事 Account 必須。

### Storage

既存 Storage を尊重し、SUGUDASU 自身が長期 Storage を持たない方向が有力（B）。永久不変の決定ではない。

### Chat

単体製品ではなく Room の一機能として検討。

### File

「今、この人に渡す」P2P File Transfer は有力候補。実装未決定。

### Monetization

忠誠心ではなく、「助かった」「もう少し手伝って」に対して稼働を買ってもらう。

### Marketing

SEO で個別需要を取るだけでなく、「これ SUGUDASU にあるかも」という第一想起を作る。

### Brand

SUGUDASU の意味は強いが、反復時の長さが課題。SUGU 短縮は仮説。

### 最大の未決定事項

**系統 B の Sync（Room/P2P）基盤を作るべきか。**  
作る場合、系統 A とどう並立・統合するか。

---

## 23. 参照・関連正本

| 用途 | パス |
|------|------|
| 系統 A ブランドライン | [`SUGUDASU_SYNC_LINE.md`](SUGUDASU_SYNC_LINE.md) |
| 系統 A Auth | [`SYNC_AUTH_POLICY.md`](SYNC_AUTH_POLICY.md) |
| コア憲法 | [`../brand/BRAND_CONSTITUTION.md`](../brand/BRAND_CONSTITUTION.md) |
| 製品採用 | [`../product/PRODUCT_CONSTITUTION.md`](../product/PRODUCT_CONSTITUTION.md) |
| 作成プロンプト | [`../prompts/sync-exploration-base-PROMPT.md`](../prompts/sync-exploration-base-PROMPT.md) |
| 参考 UI | [File Connector](https://senzaiichiguunochance-hub.github.io/mine/File_Connector.html) · [P2P Drop](https://p2p-drop-sigma.vercel.app/) |

---

## 24. 最重要（再掲）

本書の目的は「SUGUDASU Sync はこう作る」と決めることではない。

目的は、次を後から追跡できることにある。

- なぜ Sync を考え始めたのか  
- なぜ Chat が候補になったのか  
- なぜ P2P File Transfer が強くなったのか  
- なぜ Storage を持つことに疑問が生じたのか  
- なぜ Identity と Account を分離する必要が出たのか  
- なぜ VC 視点では弱く見えるのか  
- それでもなぜユーザー視点では魅力があるのか  
- なぜマネタイズを常に考えるのか  
- なぜ Brand Recall が重要なのか  
- なぜ名前の長さが問題として浮上したのか  
- **なぜ既存アカウント＋クラウド Sync（系統 A）と、この探索（系統 B）を分けて読む必要があるのか**

現在の結論だけを綺麗にまとめた仕様書にはしない。  
これは将来の意思決定のための **議論の地図** である。
