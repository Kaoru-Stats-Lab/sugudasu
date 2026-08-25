# Zenn PDF画像抽出 — 執筆メモ

**更新:** 2026-08-09（v2 · 出発点を提督口述で差し替え）  
**本文:** [`ZENN_ARTICLE_PDF_IMAGES_DRAFT.md`](ZENN_ARTICLE_PDF_IMAGES_DRAFT.md)  
**正本:** [`PDF_IMAGE_EXTRACT_SPEC.md`](PDF_IMAGE_EXTRACT_SPEC.md) · [`PDF_IMAGE_EXTRACT_TECH.md`](PDF_IMAGE_EXTRACT_TECH.md)

## 出発点（正本 · 提督）

学術論文・他社パンフ・マニュアル・官公庁/シンクタンク白書などのPDF内の図を、ブログやWebの**エビデンス**に使いたかった。文章量が多いPDFでは1ページずつのキャプチャが非効率 → だったら作ろう。コンサル・マーケ・アカデミックでは参照付きで欲しいケースが結構ある、という仮説。

## 入口フレーズ

埋め込み画像だけ取る（ページスクショでもOCRでもない）→ pdf.js operatorList。ただし記事のフックは機能説明ではなく上記の仕事。

## 書かないこと

- 著作権クリアの保証（ツール外）  
- ベクトル図版を必ず抜ける、という約束  
- 競合名指し  
