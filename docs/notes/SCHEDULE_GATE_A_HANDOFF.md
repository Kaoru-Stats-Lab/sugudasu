# Schedule — ゲート A 手渡し（提督）

**更新:** 2026-08-04  
**状態:** PoC 復元済 · payload v1 凍結済 · **提督確認待ち**

## やったこと

| 項目 | 場所 |
|------|------|
| payload 凍結 | [`SCHEDULE_PAYLOAD_V1.md`](SCHEDULE_PAYLOAD_V1.md) |
| typedef / validate | `tmp/schedule-split-pane-poc/lib/payload-types.mjs` |
| OSS 不採用の再確認 | MASTER §5 · DECISION_LOG |
| PoC 復元 | git `148bb7e^` → `tmp/schedule-split-pane-poc/`（gitignore） |
| 任意時刻 | `dates.mjs` · サンプル「コンクリート打設」「ラフター入場」 |

## 起動

```bash
cd C:\asl_dev\sugudasu
npm run poc:schedule-split-pane
```

ブラウザ: http://localhost:8092/tmp/schedule-split-pane-poc/  
（空スタート）· デモ: `?demo=1`

## 確認してほしいこと（Yes / No + 差分）

1. 空画面から「+ 案件を追加」で詳細が開き、名前を付けられるか  
2. 「+ サブ案件を追加」で階層が増えるか  
3. 左表と右タイムラインの縦スクロールが同期するか  
4. 「提出」「現場」切替で ops が隠れるか  
5. 棒をドラッグすると日付が変わるか · 端ハンドルで伸び縮みできるか  
6. 棒クリックで詳細が開くか  
7. 「表を隠す」で左表が消え、ガントが広くなるか  
8. 棒の**上**に名前が見えるか（長い名前は … · ホバーで全文）  
9. **つながり:** デモで曲線が見えるか · 線上の×で消えるか · 右端●から別バーへドラッグで増えるか · 先行を動かすと後続がずれるか（「日付連動」ON）  
10. Ctrl+P / 提出用PDF が黒文字・黒罫線か  

**Yes** → フェーズ B（`schedule-engine.js`）に進む。  
**No** → 足りない点を箇条書きで返す（OSS 再検討はしない）。

### ラベル（決定 · 案A）

- **配置:** バーの**上**（色面の外 · 別要素）— D-17
- 上限 **12 文字**（「B1躯体工事」級は全文）
- 棒が狭いときは幅÷約11px でさらに省略
- 実装: `tmp/.../lib/bar-label.mjs` · `.bar-name`

## カオル向けメモ

- `tmp/` はコミットしない（gitignore）。別マシンでは README の復元手順を使う  
- 週間 PDF · DDL · Sync は今はやらない  
