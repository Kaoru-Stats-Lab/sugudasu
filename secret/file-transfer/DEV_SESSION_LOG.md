# file-transfer 開発セッションログ

**更新:** 2026-07-25  
**対象:** `secret/file-transfer` · Pixel 8a × PC ローカル dev

---

## 症状（提督報告）

- Pixel 8a で QR 読取 → 「このサイトにアクセスできません / 127.0.0.1 … ERR_CONNECTION_REFUSED」
- PC 画面の URL も `http://127.0.0.1:8787/s/…#c=…` のまま
- ステータス「接続が閉じました」

---

## ターミナル証拠（`terminals/1.txt` 抜粋）

1. 初回 `npm run dev`（ルート）→ **Missing script: "dev"**（コアに `dev` は無い）
2. `cd secret/file-transfer && npm run dev` → 当初 `Ready on http://127.0.0.1:8787` のみ
3. `--ip 0.0.0.0` 後の Ready 一覧:

```text
Ready on http://0.0.0.0:8787
- http://169.254.83.107:8787
- http://172.17.176.1:8787
- http://192.168.1.17:8787   ← Wi-Fi 向け（正）
- http://127.0.0.1:8787
```

4. `GET /s/…/ws` が一度 **404**（古い部屋 / DO 未初期化）→ 新規部屋では **101 Switching Protocols**
5. `secret/file-transfer` 内で `npm run dev:file-transfer` → Missing（そのスクリプトは**リポジトリルート**用）

---

## 根因（判定）

| # | 内容 |
|---|------|
| R1 | QR / コピーURLが **loopback** を載せる → スマホは自端末の 8787 に接続して拒否 |
| R2 | WebRTC だけで LAN 推定すると、**169.254 / 172.17（仮想）を先に掴む**か、候補ゼロで 127 のまま |
| R3 | 待ち受けを 0.0.0.0 にしても、**ブラウザの location が 127 のまま**だと共有URLも 127 |

**正しい共有先（この端末ログ時点）:** `http://192.168.1.17:8787`

---

## 対策（実装）

1. `scripts/write-dev-lan.mjs` — Node の `os.networkInterfaces()` で **192.168 優先**の IP を `public/dev-lan.json` に書く  
2. `npm run dev` = write-dev-lan → `wrangler dev --ip 0.0.0.0 --port 8787`  
3. `lan-origin.js` — 優先順: `?host=` / localStorage → `dev-lan.json` → WebRTC（スコア付き）  
4. loopback のまま部屋作成を**ブロック**し、LAN URL で開き直すよう案内  
5. セッション画面は LAN に rewrite できたら `location.replace` でアドレスバーも寄せる

---

## 再試行手順

```powershell
cd C:\asl_dev\sugudasu\secret\file-transfer
npm run dev
```

- コンソールに `[dev-lan] share host → 192.168.1.17` が出ること
- ブラウザは **`http://192.168.1.17:8787/`** で開く（127 で開かない）
- 部屋を作り、QR / URL が `192.168.1.17` であること
- Pixel 同一 Wi-Fi で読取

手動フォールバック: `http://127.0.0.1:8787/?host=192.168.1.17`

ファイアウォールで届かない場合は **TCP 8787** 受信許可。

---

## Wi-Fi SSID 疑義（提督質問 · 2026-07-25）

**報告SSID（マスク）:** `****-5G-****-WPA3`  
（5GHz 帯用SSID · 名称に WPA3 を含む）

### 結論（現時点）

| 仮説 | 判定 | 理由 |
|------|------|------|
| **WPA3 だから悪い** | **主因ではない** | WPA3 Personal 自体は同一LAN内の HTTP/WebRTC を禁止しない。今回の `ERR_CONNECTION_REFUSED` on **127.0.0.1** は「スマホが自分自身に接続した」典型で、暗号方式の問題ではない |
| **5GHz（`-5G-`）だから悪い** | **主因ではない** | 帯域差だけでは端末間通信は切れない。PC・Pixel が**同じ SSID / 同じセグメント**なら通常は到達する |
| **SSID名に WPA3 と書いてあること** | **無関係** | 表示名。実際の認証はルータ設定側 |

今回ログで先に確定した主因は **R1（QRが 127.0.0.1）**。SSID/WPA3 を疑う前に、QRが `192.168.1.17` になっているかを見る。

### それでも「同じWi-Fiなのに届かない」ときに疑う設定（SSID/WPA3より優先）

ルータ・AP側の機能。名称に `-5G-` / `WPA3` があっても、**設定項目**が原因になり得る。

1. **AP分離 / クライアント分離 / Guest isolation**  
   → 端末同士の直接通信・同一LANへのアクセスを遮断。仕様書どおり「AP分離だと動かない」ケース。  
2. **ゲストWi-Fi** に片方だけ接続  
3. **PCは有線 or 別SSID（2.4G）、Pixelは 5G SSID** で、帯域間が隔離されている  
4. **WPA3-Enterprise / 会社MDM Wi-Fi**（今回の自宅っぽい名称とは別物）で端末間禁止ポリシー  
5. Windows ファイアウォールが **8787** を拒否（SSID無関係）

### 切り分け（短く）

1. Pixel のブラウザで手動: `http://192.168.1.17:8787/` が開くか  
   - 開く → SSID/WPA3 は問題なし。QRの中身（127）が悪いだけだった  
   - 開かない → 分離・FW・別セグメントを疑う（WPA3ラベル自体ではない）  
2. 両方とも同じ `****-5G-****-WPA3` に接続しているか確認  
3. ルータ管理画面で「APアイソレーション」類がOFFか確認  

### ログ上の扱い

- **「WPA3 / 5G SSID が悪い」は未立証。現証拠では否定寄り。**  
- 再発時は上記切り分け結果を本節に追記する。

---

## 未解決 / 次

- 本番 Workers デプロイ後は loopback 問題は消える（HTTPS 公開ホスト）
- TURN / AP分離は別チケット
- Pixel で `http://192.168.1.17:8787/` 手動到達の可否（SSID切り分け）を未実施