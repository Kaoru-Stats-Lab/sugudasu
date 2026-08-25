# Zenn Sticky Room / 暗号 — 執筆メモ

**更新:** 2026-08-10（v3 · 前回 Sync 認証記事との関連を本文化）  
**本文:** [`ZENN_ARTICLE_STICKY_ROOM_CRYPTO_DRAFT.md`](ZENN_ARTICLE_STICKY_ROOM_CRYPTO_DRAFT.md)  
**正本:** Sticky Room 系 · `sticky-room-crypto.js`（AES-GCM · `#k=`）  
**関連公開:** [非送信×ログイン → 1Password](https://zenn.dev/sugudasu/articles/abe874966cf373)  
**注意:** Sync 進行（アカウント+クラウド）の CRDT 記事（#15）とは **別レーン**。SRP / Secret Key / Vault 設計の載せ替えではない。

## 出発点（正本 · 提督）

会議・ブレストのファシリテーターとして、議論を盛り上げるために **盛り上げ役へ指示を出したい** 欲求があった。Slack / LINE / LINE WORKS / Chatwork でもよいが、**導入していない会社ではどうする**か。会議成功の肝は「みんなが萎縮せず話しやすい雰囲気」。ファシリとは別に **口火を切る人** がいるとありがたく、その人への指示は大事。Room は URL 渡しの細い通路。暗号はその上の「本文を預けない」。

## Sync 記事との関係（MECE）

| レーン | 記事 | 問題 |
|--------|------|------|
| Sync 認証 · Vault | [abe874966cf373](https://zenn.dev/sugudasu/articles/abe874966cf373) | ログイン／預ける前の暗号化（SRP · Secret Key） |
| Sticky Room | 本ドラフト | 会議の口火・指示 · ログイン不要の細い共有 · `#k=` |
| Schedule 行同期 | #15 CRDT | 進行表の行が混ざらない |

共通の向き: 本文を平文で預けたくない。仕組みは別。

## 入口フレーズ

誰にURLを渡すか（盛り上げ役／口火）→ `#k=` に鍵 → DataChannel を AES-GCM。前回記事の続きだが SRP の再解説にしない。

## 書かないこと

- 絶対漏洩ゼロ  
- Miro / Zoom 代替  
- #15 進行表 CRDT との混同  
- 「Room = Sync ログインの実装例」  
- チャット製品の誹謗  
