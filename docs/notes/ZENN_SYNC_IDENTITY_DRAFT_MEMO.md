# Zenn Sync Identity — 執筆メモ

**更新:** 2026-08-10  
**本文:** [`ZENN_ARTICLE_SYNC_IDENTITY_DRAFT.md`](ZENN_ARTICLE_SYNC_IDENTITY_DRAFT.md)  
**前提公開:** [abe874966cf373](https://zenn.dev/sugudasu/articles/abe874966cf373)  
**CTA UTM:** `sync_identity`

## 切り口（提督決定）

1Password 的発想から、**Identity は ID/PASS と必ずしもイコールではない**——をエンジニアへの問いとして出す。新規性主張は控えめ。非エンジニアの一次体験（憲法と慣例ログインの衝突）。

## 入れる

- ユーザー: ID/PASS 作成の煩わしさ · コア登録不要とのギャップ  
- 運営: 認証情報を持ちたくない · 問い合わせ・説明責任・負債  

## 出さない（別種）

- ストレージを持たない方針  
- DB 非正規化 · 離脱時保存などのドケチ Storage 話（前回記事後半にあっても、本稿では触らない）

## 混同しない

| レーン | 内容 |
|--------|------|
| 本稿 | Identity の定義 · 慣例ログイン |
| Sticky Room | `#k=` · 口火共有 |
| #15 | 行 CRDT |
| Storage | 別記事 |

## 公開順メモ

前回（認証で詰んだ）→ 本稿（Identity の問い）→ Sticky Room（ログイン不要の細い共有）が読みやすい。Room を先に出すなら本稿への「続きは Identity」リンクでも可。
