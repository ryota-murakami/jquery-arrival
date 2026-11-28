import type { LearningPath } from "./types";

export const LEARNING_PATHS: LearningPath[] = [
  {
    id: "ui-vocabulary",
    title: "ルート1：UIパーツの名前と用途をひととおり知る",
    audience: "Web制作を始めたばかりの方・ディレクター・ジュニアエンジニア",
    goal: "「画像を拡大したい＝Lightbox」「保存通知＝Toast」のように、作りたい体験からUI名と標準HTML/プラグインの境界を判断できるようになる。",
    steps: [
      {
        title: "1. 用語集で日本語・英語の対応をざっと眺める",
        href: "/glossary/",
        action: "Toast / Modal / Lightbox / Carousel の違いを確認",
      },
      {
        title: "2. UIパーツ図鑑で「標準HTMLで十分な条件」を学ぶ",
        href: "/ui-parts/",
        action: "パンくず・<details>・<dialog> とプラグインの境界を確認",
      },
      {
        title: "3. 比較ガイドで似た部品の違いを整理する",
        href: "/comparisons/",
        action: "Modal vs Toast、Tooltip vs Popover を読み比べる",
      },
      {
        title: "4. 代表デモを触って「導入前と導入後」を体験する",
        href: "/libraries/select2/",
        action: "標準selectとSelect2の操作感を比較する",
      },
    ],
  },
  {
    id: "corporate-ec-media",
    title: "ルート2：企業サイト・メディア・ECサイトで使う機能を学ぶ",
    audience: "制作会社・フロントエンドマークアップ担当者",
    goal: "カルーセル、ライトボックス、同意バナー、ナビゲーションなど公開サイト定番のUIをアクセシビリティ配慮込みで実装できるようになる。",
    steps: [
      {
        title: "1. Slick Carousel でレスポンシブ＆同期スライダーを学ぶ",
        href: "/libraries/slick/",
        action: "自動再生停止ボタンと prefers-reduced-motion を確認",
      },
      {
        title: "2. Magnific Popup でギャラリー拡大を実装する",
        href: "/libraries/magnific-popup/",
        action: "キーボード（←/→/Esc）操作を確認",
      },
      {
        title: "3. EC商品詳細レシピで複数プラグインを連携させる",
        href: "/recipes/ec-product/",
        action: "クローン要素除外と在庫連動の設計を読む",
      },
      {
        title: "4. Cookie同意設定レシピで同意ゲート制御を学ぶ",
        href: "/recipes/cookie-consent/",
        action: "拒否時に任意機能が発火しないことをログで確認",
      },
    ],
  },
  {
    id: "admin-search-spreadsheet",
    title: "ルート3：管理画面・検索・フォーム・表計算を学ぶ",
    audience: "業務アプリ・SaaS管理画面の開発者",
    goal: "データ一覧・バリデーション・予約カレンダー・高度検索・スプレッドシートといった実務アプリを破綻なく設計できるようになる。",
    steps: [
      {
        title: "1. DataTables + jQuery Validation の基本を押さえる",
        href: "/libraries/datatables/",
        action: "イベント委譲によるページ跨ぎ操作を理解",
      },
      {
        title: "2. 受注・顧客管理画面レシピでCRUD＋一括操作を組む",
        href: "/recipes/order-admin/",
        action: "複合フィルタと集計カード連動を試す",
      },
      {
        title: "3. 最重要レシピA：X風高度検索で共通AST設計を学ぶ",
        href: "/recipes/advanced-search/",
        action: "基本フォーム・QueryBuilder・URL復元の一致を確認",
      },
      {
        title: "4. 最重要レシピB：売上計画表で数式・CSV・グラフ連動を学ぶ",
        href: "/recipes/spreadsheet-app/",
        action: "数式再計算・Undo/Redo・安全なCSV往復を検証",
      },
    ],
  },
  {
    id: "legacy-maintenance",
    title: "ルート4：既存のjQueryアプリを保守し、依存関係や移行を理解する",
    audience: "既存システムの改修・アップグレード・脱jQuery検討担当者",
    goal: "二重初期化やイベントリークを防ぎ、jQuery 3.x→4.xやBootstrap 4→5、Materialize forkなどの互換性リスクを正確に判断できるようになる。",
    steps: [
      {
        title: "1. はじめてのjQuery（中〜上級編）でライフサイクルを固める",
        href: "/getting-started/",
        action: "名前空間イベント・破棄・noConflict・Ajax競合対策を読む",
      },
      {
        title: "2. UI/CSSフレームワークの世代差を整理する",
        href: "/frameworks/",
        action: "Bootstrap 4 vs 5、Dogfalo Materialize vs fork、Bulmaの境界を確認",
      },
      {
        title: "3. 互換性・編集方針で検証手法とjQuery 3 vs 4の注意点を読む",
        href: "/policy/",
        action: "依存宣言と実測互換性の切り分け方を学ぶ",
      },
      {
        title: "4. ライブラリ図鑑で後継・非jQuery代替候補を比較する",
        href: "/libraries/",
        action: "「jQuery非依存」フィルタで移行候補を抽出する",
      },
    ],
  },
];
