# SUGUDASU Secret — ファイル送信（file-transfer）

**判定:** Outside Scope / Secret Product（Hub · ナビ · sitemap 非掲載）  
**id:** `file-transfer` · 概念名: ファイル送信  
**目的:** 同一Wi-Fi内の単発1ファイル転送。自分が使う道具。公開カタログに載せない。

## 決定（2026-07-25）

| 項目 | 値 |
|------|-----|
| シグナリング | Cloudflare Workers + Durable Objects |
| URL | パス型 `/s/{token}` · 使い捨て · 約5分失効 · 1回限り |
| 索引 | **noindex**（全レスポンス `X-Robots-Tag` · `robots.txt` Disallow） |
| ファイル本体 | **サーバ非経由・非保存**（DataChannel のみ） |
| ICE | 既定はローカル候補のみ（STUN/TURN 既定OFF） |
| TURN | 未実装スタブ · 失敗時に同意UIを後続で足す |
| QR | **あり** · `public/vendor/uqr.mjs`（[uqr](https://github.com/unjs/uqr) MIT · CDNなし）· `#c=6桁` 付きURL |

## ガードレール（コードでも守る）

1. シグナリングメッセージは JSON 制御のみ。バイナリ・巨大ペイロードは拒否（例: 16KiB超）
2. DO / Worker ログにファイル名・内容を出さない
3. アカウントなし · 6桁コード + パス token
4. 試行失敗5回で部屋失効

## ローカル起動

リポジトリルートから:

```bash
npm run dev:file-transfer
```

または:

```bash
cd secret/file-transfer
npm install   # 初回のみ
npm run dev
```

→ 表示された URL。起動時に `[dev-lan] share host → 192.168.…` が出る。  
**スマホ:** 必ずその LAN URL（例 `http://192.168.1.17:8787/`）で PC 側を開き、部屋を作る。`127.0.0.1` の QR は届かない。  
障害ログ: [`DEV_SESSION_LOG.md`](./DEV_SESSION_LOG.md)

**2端末テスト:** 同じ Wi-Fi 上で、PC＝送る · Pixel＝QR読取。

## デプロイ（提督依頼時のみ）

```bash
cd secret/file-transfer
npx wrangler deploy
```

コア `release:pages:free` / Hub とは **別経路**。`DEPLOY_LOG` の core エントリに混ぜない。

## 非目標（この骨格ではやらない）

- Hub カード · tool-registry 登録
- AdSense · テレメトリ
- Cropper · 複数ファイル
- 本番 TURN
- カメラでQRをアプリ内読取（OSカメラ／標準リーダーでURLを開く想定）
