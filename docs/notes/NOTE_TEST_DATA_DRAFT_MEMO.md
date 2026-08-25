# note テストデータ — 執筆メモ（事実袋）

**更新:** 2026-08-21  
**媒体:** note「引き算の記録」（1ポスト1プロダクト）  
**キュー:** [`NOTE_PRODUCT_SERIES.md`](NOTE_PRODUCT_SERIES.md) **P11**  
**主ツール:** テストデータ · `https://sugudasu.com/test-data`  
**製品正本:** [`TEST_DATA_TOOL_SPEC.md`](TEST_DATA_TOOL_SPEC.md) · 画面 FAQ（`tools/test-data.html`）  
**本文:** [`NOTE_ARTICLE_TEST_DATA_DRAFT.md`](NOTE_ARTICLE_TEST_DATA_DRAFT.md)  
**Zenn との軸:** [`ZENN_ARTICLE_19_DRAFT.md`](ZENN_ARTICLE_19_DRAFT.md) は閉域SI・Faker・仕組み。note は事務・稟議・実名簿が怖い痛み

## パイプライン

```text
本メモ（事実）
  → NOTE_ARTICLE_TEST_DATA_DRAFT.md（Cursor 初稿）
  → 提督: 実体験1行 · 命名突合 · 任意で Grok 味除去
  → note 貼付
```

## 記事の型

> 「検証やマニュアルに、本物の名簿を使っていないか」を疑う記事。  
> プロダクト紹介は薄く。気づいたところでテストデータへ。

- 読者は社労士事務所 · マニュアル担当 · 稟議を書く非エンジニア。Excel手打ちを主役にしてよい
- Zenn #19（Faker · DevTools · メカニズム）の焼き直し禁止
- 本番マスキング / TDM の代替ではない、と先に言う
- 本物の個人情報・マイナンバー・実口座は作らない
- 給与ソフトにそのまま入る保証はしない（列名は合わせられる、まで）
- 通信ゼロ断定禁止。生成のたびに名簿をサーバーへ送らない、まで
- 隣接 CTA は **全角半角整え** 1本（**500行まで**。大規模CSVとは連携しない）
- 壊れ入力は CTA にしない（IT寄り · キュー外）
- Mockaroo 等の競合名指し禁止

## 命名（必須）

| 使う | 使わない |
|------|----------|
| テストデータ · SUGUDASU テストデータ · 架空の社員マスタ | slug `test-data` を本文の主役に |
| ダミー · インポート検証 · シード（再現） | 「本番の匿名化」「TDM」「個人情報ジェネレータ」 |
| 全角半角整え（隣接のときだけ · 500行） | 「25万件を整える」「JSONも作れる」 |

Hub カードの「個人情報を作成」はユーザー向け本文では使わない。架空データと書く。

## 事実のみ（捏造禁止）

- 社員マスタ風 CSV をブラウザ内で作る。給与明細（社員番号で3ヶ月）· 顧客・取引のプリセットもある
- 郵便番号と住所が揃う。雇用形態に再雇用が混ざる
- 件数は選べる。同じシード・同じ設定なら同じ CSV
- 列名は画面で変えられる（インポート先の1文字差）
- 地雷（外字・長い住所・不正メールなど）を混ぜる選択がある。既定の説明は「境界を試す」
- CSV は BOM 付き UTF-8。プレビューは先頭だけ
- 架空のみ。実在の口座・マイナンバーは出さない
- 登録不要。生成からダウンロードまで端末内。氏名・給与を当社サーバーへ送る処理はない
- 初回のページ読み込みはある。完全オフライン保証ではない。社内で止まるなら情シス。当社は承認代行しない
- 広告は生成に不要。インターネット自体が使えない現場は社内配置が現実解（手順の `docs/` は本文に書かない）
- TDM · 本番コピーのマスキング代替ではない
- 全角半角整えへ渡せるのは 500行以下のサンプルだけ

## 書かないこと

- Faker / Python / DevTools 手順の長文化（約束ページへ）
- 競合 SaaS の名指し
- 給与計算の適法・社保等級の厳密セット
- 班分けの実名簿との混同
- レシートそろえ / HEIC
- JSON 出力（実装の主出力は CSV）

## CTA（固定）

| 役割 | URL |
|------|-----|
| 主 | `https://sugudasu.com/test-data?utm_source=note&utm_medium=social&utm_campaign=test_data` |
| 隣接（1本） | `https://sugudasu.com/normalize?utm_source=note&utm_medium=social&utm_campaign=test_data` |
| 約束 | `https://sugudasu.com/statements?utm_source=note&utm_medium=social&utm_campaign=test_data` |
| 更新 | `https://sugudasu.com/updates` |

**分岐文（1回）:**  
架空の社員マスタが要る → テストデータ / 500行までの列の全半角を整える → 全角半角整え。

## 公開後

- [ ] note URL を本メモと `NOTE_PRODUCT_SERIES.md` P11 に追記
- [ ] 状態を `公開` にする
